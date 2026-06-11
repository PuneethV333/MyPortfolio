import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PROJECT_IMAGES = [
  '/images/project-1.jpg',
  '/images/project-2.jpg',
  '/images/project-3.jpg',
  '/images/project-4.jpg',
  '/images/project-5.jpg',
  '/images/project-6.jpg',
  '/images/project-7.jpg',
  '/images/project-8.jpg',
  '/images/project-9.jpg',
  '/images/project-10.jpg',
];

class RingCarousel {
  images: string[];
  wrapper: HTMLElement;
  scene!: THREE.Scene;
  camera!: THREE.PerspectiveCamera;
  renderer!: THREE.WebGLRenderer;
  imageGroup!: THREE.Group;
  imageTiles: THREE.Mesh[] = [];
  totalImages: number;
  ringRadius = 6.5;
  scrollY = 0;
  targetScrollY = 0;
  maxScroll = 0;
  scrollSpeed = 0.0003;
  prevMouseY: number | null = null;
  animId: number = 0;
  resizeHandler: (() => void) | null = null;
  wheelHandler: ((e: WheelEvent) => void) | null = null;
  mouseHandler: ((e: MouseEvent) => void) | null = null;

  constructor(wrapper: HTMLElement, images: string[]) {
    this.wrapper = wrapper;
    this.images = images;
    this.totalImages = images.length;
    this.setupRenderer();
    this.setupScene();
    this.setupCamera();
    this.setupLights();
    this.createImageObjects();
    this.setupEvents();
    this.animate();
    this.onResize();
  }

  setupRenderer() {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.wrapper.appendChild(this.renderer.domElement);
    this.renderer.domElement.style.position = 'absolute';
    this.renderer.domElement.style.top = '0';
    this.renderer.domElement.style.left = '0';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
  }

  setupScene() {
    this.scene = new THREE.Scene();
  }

  setupCamera() {
    this.camera = new THREE.PerspectiveCamera(
      45,
      this.wrapper.clientWidth / this.wrapper.clientHeight,
      0.1,
      1000
    );
    this.camera.position.z = 10;
    this.camera.position.y = -1;
    this.camera.rotation.x = -0.05;
  }

  setupLights() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(5, 5, 5);
    this.scene.add(ambientLight);
    this.scene.add(directionalLight);
  }

  createImageObjects() {
    this.imageGroup = new THREE.Group();
    this.imageTiles = [];
    const imagePlaneSize = 2.2;
    const angleStep = (Math.PI * 2) / this.totalImages;

    this.images.forEach((image, i) => {
      const textureLoader = new THREE.TextureLoader();
      const texture = textureLoader.load(image);
      const geometry = new THREE.PlaneGeometry(imagePlaneSize, imagePlaneSize);
      const material = new THREE.MeshBasicMaterial({
        map: texture,
        side: THREE.DoubleSide,
      });
      const tile = new THREE.Mesh(geometry, material);
      const angle = i * angleStep;
      tile.position.x = this.ringRadius * Math.cos(angle);
      tile.position.z = this.ringRadius * Math.sin(angle);
      tile.rotation.y = -angle + Math.PI / 2;
      this.imageGroup.add(tile);
      this.imageTiles.push(tile);
    });

    this.scene.add(this.imageGroup);
    this.maxScroll = (this.wrapper.clientHeight / 2) * this.totalImages;
  }

  setupEvents() {
    this.resizeHandler = () => this.onResize();
    this.wheelHandler = (e: WheelEvent) => this.onWheel(e);
    this.mouseHandler = (e: MouseEvent) => this.onMouseMove(e);

    window.addEventListener('resize', this.resizeHandler);
    window.addEventListener('wheel', this.wheelHandler, { passive: true });
    window.addEventListener('mousemove', this.mouseHandler, { passive: true });
  }

  onResize() {
    const w = this.wrapper.clientWidth;
    const h = this.wrapper.clientHeight;
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.maxScroll = (h / 2) * this.totalImages;
  }

  onWheel(e: WheelEvent) {
    this.targetScrollY += e.deltaY;
  }

  onMouseMove(e: MouseEvent) {
    const currentY = e.clientY;
    if (this.prevMouseY !== null) {
      const deltaY = this.prevMouseY - currentY;
      this.targetScrollY += deltaY * 0.05;
    }
    this.prevMouseY = currentY;
  }

  animate() {
    this.animId = requestAnimationFrame(() => this.animate());

    this.scrollY += (this.targetScrollY - this.scrollY) * 0.08;

    const scrollFactor = this.scrollY * this.scrollSpeed;
    const rotationY = scrollFactor % (Math.PI * 2);
    this.imageGroup.rotation.y = rotationY;

    const scrollDelta = (this.targetScrollY - this.scrollY) * 0.01;

    this.imageTiles.forEach((tile, index) => {
      const speed = (index % 2 === 0 ? 1 : -1) * 0.25;
      tile.rotation.z += scrollDelta * speed * 0.01;
      tile.rotation.x = Math.abs(scrollDelta * 0.015);

      const worldPosition = new THREE.Vector3();
      tile.getWorldPosition(worldPosition);
      const depth = worldPosition.z;
      const scale = THREE.MathUtils.mapLinear(depth, -this.ringRadius, this.ringRadius, 0.5, 1);
      tile.scale.setScalar(scale);
      const brightness = THREE.MathUtils.mapLinear(depth, -this.ringRadius, this.ringRadius, 0.3, 1);
      (tile.material as THREE.MeshBasicMaterial).color.setScalar(brightness);
    });

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    cancelAnimationFrame(this.animId);
    if (this.resizeHandler) window.removeEventListener('resize', this.resizeHandler);
    if (this.wheelHandler) window.removeEventListener('wheel', this.wheelHandler);
    if (this.mouseHandler) window.removeEventListener('mousemove', this.mouseHandler);
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}

export default function ProjectShowcase() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<RingCarousel | null>(null);

  useEffect(() => {
    if (!wrapperRef.current) return;

    carouselRef.current = new RingCarousel(wrapperRef.current, PROJECT_IMAGES);

    return () => {
      carouselRef.current?.destroy();
    };
  }, []);

  return (
    <section
      style={{
        backgroundColor: 'var(--color-bg-primary)',
        position: 'relative',
      }}
    >
      <div
        ref={wrapperRef}
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '100vh',
          overflow: 'hidden',
        }}
      />

      {/* Overlay text */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 10,
          pointerEvents: 'none',
          mixBlendMode: 'difference',
        }}
      >
        <h2
          className="heading-hero"
          style={{
            color: '#ffffff',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          EXPLORE<br />PROJECTS
        </h2>
      </div>
    </section>
  );
}
