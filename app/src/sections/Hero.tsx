import { useEffect, useRef } from 'react';
import { Renderer, Camera, Transform, Program, Mesh, Vec3, Quat, Geometry } from 'ogl';

const vertex = `
precision highp float;

attribute vec3 position;
attribute vec3 barycentric;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uAmplitude;
uniform vec3 uRotationAxis;
uniform float uRotationAngle;

varying vec3 vBarycentric;

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec2 mod289v2(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec3 permute(vec3 x) {
  return mod289(((x * 34.0) + 1.0) * x);
}

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec3 p = permute(permute(permute(
    i.z + vec3(0.0, i1.z, i2.z))
    + i.y + vec3(0.0, i1.y, i2.y))
    + i.x + vec3(0.0, i1.x, i2.x));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = inversesqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
}

mat3 rotationMatrix3(vec3 axis, float angle) {
  axis = normalize(axis);
  float s = sin(angle);
  float c = cos(angle);
  float oc = 1.0 - c;

  return mat3(
    oc * axis.x * axis.x + c,           oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,
    oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,
    oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c
  );
}

vec3 rotate(vec3 v, vec3 axis, float angle) {
  return rotationMatrix3(axis, angle) * v;
}

vec3 chaosDomain(vec3 pos, float time) {
  vec3 p = pos;
  float noise1 = snoise(p * 2.0 + time * 0.3) * 0.5;
  p += vec3(noise1 * 0.2);
  float noise2 = snoise(p * 4.0 - time * 0.2) * 0.25;
  p += vec3(noise2 * 0.1);
  float noise3 = snoise(p * 8.0 + time * 0.1) * 0.125;
  p += vec3(noise3 * 0.05);
  return p;
}

void main() {
  vec3 pos = position;
  pos = rotate(pos, uRotationAxis, uRotationAngle);
  vec3 displaced = chaosDomain(pos, uTime);
  vec3 direction = normalize(displaced);
  float noise = snoise(displaced * 2.0 + uTime * 0.5);
  float radius = length(pos) + (noise * uAmplitude);
  vec3 newPosition = direction * radius;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
  vBarycentric = barycentric;
}
`;

const fragment = `
precision highp float;

uniform float uLineWidth;
uniform vec3 uColor;

varying vec3 vBarycentric;

float edgeFactor(vec3 bary, float width) {
  vec3 d = fwidth(bary);
  vec3 a3 = smoothstep(vec3(0.0), d * width, bary);
  return min(min(a3.x, a3.y), a3.z);
}

void main() {
  float factor = edgeFactor(vBarycentric, uLineWidth);
  vec3 finalColor = uColor;
  float alpha = (1.0 - factor);
  if (alpha < 0.01) discard;
  gl_FragColor = vec4(finalColor, alpha * 0.9);
}
`;

// Icosahedron geometry helper
function createIcosahedronGeometry(gl: any, radius: number) {
  const phi = (1 + Math.sqrt(5)) / 2;

  const vertices = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
  ];

  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const positions: number[] = [];
  const barycentrics: number[] = [];

  const normalize = (v: number[]) => {
    const len = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]);
    return [v[0] / len * radius, v[1] / len * radius, v[2] / len * radius];
  };

  const addTri = (a: number[], b: number[], c: number[]) => {
    positions.push(...a, ...b, ...c);
    barycentrics.push(1, 0, 0, 0, 1, 0, 0, 0, 1);
  };

  const subdivide = (a: number[], b: number[], c: number[], depth: number) => {
    if (depth === 0) {
      addTri(a, b, c);
      return;
    }
    const ab = normalize([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
    const bc = normalize([(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2]);
    const ca = normalize([(c[0] + a[0]) / 2, (c[1] + a[1]) / 2, (c[2] + a[2]) / 2]);
    subdivide(a, ab, ca, depth - 1);
    subdivide(ab, b, bc, depth - 1);
    subdivide(ca, bc, c, depth - 1);
    subdivide(ab, bc, ca, depth - 1);
  };

  for (const face of faces) {
    const a = normalize(vertices[face[0]]);
    const b = normalize(vertices[face[1]]);
    const c = normalize(vertices[face[2]]);
    subdivide(a, b, c, 2);
  }

  return new Geometry(gl, {
    position: { size: 3, data: new Float32Array(positions) },
    barycentric: { size: 3, data: new Float32Array(barycentrics) },
  });
}

class IcosahedronWireframe {
  renderer: InstanceType<typeof Renderer>;
  gl: any;
  camera: InstanceType<typeof Camera>;
  scene: InstanceType<typeof Transform>;
  geometry: InstanceType<typeof Geometry>;
  program: InstanceType<typeof Program>;
  mesh: InstanceType<typeof Mesh>;
  canvas: HTMLCanvasElement;
  time = { value: 0 };
  amplitude = { value: 0.35 };
  lineWidth = { value: 1.0 };
  color = { value: [0.1, 0.1, 0.1] };
  rotation = new Quat();
  rotationAxis = { value: [0, 1, 0] };
  rotationAngle = { value: 0 };
  mouse = { x: 0, y: 0, px: 0, py: 0 };
  drag = { isDragging: false, q: new Quat(), startQ: new Quat() };
  velocity = { x: 0, y: 0, decay: 0.95, sensitivity: 2.0 };
  dimensions = { width: window.innerWidth, height: window.innerHeight };
  animId: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.renderer = new Renderer({
      canvas,
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio, 2),
    });
    this.gl = this.renderer.gl;
    this.gl.clearColor(0, 0, 0, 0);

    this.camera = new Camera(this.gl, { fov: 45 });
    this.camera.position.z = 5;

    this.scene = new Transform();

    this.geometry = this.createGeometry();
    this.program = this.createProgram();
    this.mesh = new Mesh(this.gl, { geometry: this.geometry, program: this.program });
    this.mesh.setParent(this.scene);

    this.addEvents();
    this.resize();
    this.animId = requestAnimationFrame(this.update.bind(this));
  }

  createGeometry() {
    const radius = 1.6;
    return createIcosahedronGeometry(this.gl, radius);
  }

  createProgram() {
    return new Program(this.gl, {
      vertex,
      fragment,
      uniforms: {
        uTime: this.time,
        uAmplitude: this.amplitude,
        uLineWidth: this.lineWidth,
        uColor: this.color,
        uRotationAxis: this.rotationAxis,
        uRotationAngle: this.rotationAngle,
      },
      transparent: true,
    });
  }

  addEvents() {
    window.addEventListener('resize', () => this.resize());
    this.canvas.addEventListener('mousedown', (e: MouseEvent) => this.onMouseDown(e));
    this.canvas.addEventListener('mousemove', (e: MouseEvent) => this.onMouseMove(e));
    this.canvas.addEventListener('mouseup', () => this.onMouseUp());
    this.canvas.addEventListener('mouseleave', () => this.onMouseUp());
  }

  onMouseDown(e: MouseEvent) {
    this.drag.isDragging = true;
    this.drag.startQ.copy(this.rotation);
    this.velocity.x = 0;
    this.velocity.y = 0;
    this.mouse.px = e.clientX;
    this.mouse.py = e.clientY;
  }

  onMouseMove(e: MouseEvent) {
    const rect = this.canvas.getBoundingClientRect();
    this.mouse.x = (e.clientX - rect.left) / rect.width;
    this.mouse.y = (e.clientY - rect.top) / rect.height;

    if (this.drag.isDragging) {
      const dx = e.clientX - this.mouse.px;
      const dy = e.clientY - this.mouse.py;
      this.velocity.x = dx * this.velocity.sensitivity;
      this.velocity.y = dy * this.velocity.sensitivity;
      const trackballRadius = Math.min(rect.width, rect.height) * 0.4;
      const axisX = -dy / trackballRadius;
      const axisY = dx / trackballRadius;
      const angle = Math.sqrt(axisX * axisX + axisY * axisY);
      const clampedAngle = Math.min(angle, 1.0);
      const rotAxis = new Vec3(axisX / (angle || 1), axisY / (angle || 1), 0);
      this.drag.q.fromAxisAngle(rotAxis, clampedAngle);
      this.rotation.copy(this.drag.startQ);
      this.rotation.multiply(this.drag.q);
    }

    this.mouse.px = e.clientX;
    this.mouse.py = e.clientY;
  }

  onMouseUp() {
    this.drag.isDragging = false;
  }

  update(t: number) {
    if (!this.drag.isDragging) {
      const axis = new Vec3(this.velocity.y * 0.01, this.velocity.x * 0.01, 0);
      const len = Math.sqrt(axis.x * axis.x + axis.y * axis.y);
      if (len > 0.001) {
        const tempQ = new Quat();
        tempQ.fromAxisAngle(axis, len);
        this.rotation.multiply(tempQ);
      }
      this.velocity.x *= this.velocity.decay;
      this.velocity.y *= this.velocity.decay;
    }

    // Convert quaternion to axis-angle
    const q = this.rotation;
    const angle = 2 * Math.acos(Math.min(1, Math.abs(q.w)));
    const s = Math.sqrt(1 - q.w * q.w);
    if (s < 0.001) {
      this.rotationAxis.value = [0, 1, 0];
    } else {
      this.rotationAxis.value = [q.x / s, q.y / s, q.z / s];
    }
    this.rotationAngle.value = angle;

    this.time.value = t * 0.001;
    this.renderer.render({ scene: this.scene, camera: this.camera });
    this.animId = requestAnimationFrame(this.update.bind(this));
  }

  resize() {
    this.dimensions.width = window.innerWidth;
    this.dimensions.height = window.innerHeight;
    this.renderer.setSize(this.dimensions.width, this.dimensions.height);
    this.camera.perspective({
      aspect: this.gl.canvas.width / this.gl.canvas.height,
    });
  }

  destroy() {
    cancelAnimationFrame(this.animId);
    window.removeEventListener('resize', () => this.resize());
  }
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const icosahedronRef = useRef<IcosahedronWireframe | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    icosahedronRef.current = new IcosahedronWireframe(canvasRef.current);

    return () => {
      icosahedronRef.current?.destroy();
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        backgroundColor: 'var(--color-bg-primary)',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
      />

      {/* Text overlay */}
      <div
        style={{
          position: 'absolute',
          bottom: '10vh',
          left: 'var(--container-pad)',
          zIndex: 10,
          pointerEvents: 'none',
        }}
      >
        <h1 className="heading-hero" style={{ color: 'var(--color-text-primary)' }}>
          WEB<br />DEVELOPER
        </h1>
        <p
          className="text-nav"
          style={{
            marginTop: 'var(--space-sm)',
            color: 'var(--color-text-primary)',
            letterSpacing: '0.1em',
          }}
        >
          React / Node / TypeScript
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        className="animate-bounce-scroll"
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <div
          style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            backgroundColor: 'var(--color-accent)',
          }}
        />
        <svg
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          style={{ color: 'var(--color-accent)' }}
        >
          <path
            d="M1 1L6 6L11 1"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      </div>
    </section>
  );
}
