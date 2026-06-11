import { useEffect, useRef } from 'react';

const SKILL_CATEGORIES = [
    {
        name: 'FRONTEND',
        skills: [
            'React',
            'TypeScript',
            'Tailwind CSS',
            'React Query',
            'GSAP',
            'Firebase',
        ],
    },
    {
        name: 'BACKEND',
        skills: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'PostgreSQL',
            'Redis',
            'JWT',
        ],
    },
    {
        name: 'TOOLS',
        skills: [
            'Git',
            'Vite',
            'Cloudinary',
            'Qdrant',
            'npm',
            'REST APIs',
        ],
    },
];

class Pendulum {
    g = 9.81;
    length1 = 180;
    length2 = 150;
    mass1 = 8;
    mass2 = 6;
    angle1 = Math.PI * 0.6;
    angle2 = Math.PI * 0.3;
    aVel1 = 0;
    aVel2 = 0;
    aAcc1 = 0;
    aAcc2 = 0;
    damping = 0.998;
    trail: { x: number; y: number }[] = [];
    maxTrail = 150;
    timeScale = 1.0;
    wind = { x: 0, y: 0 };
    originX: number;
    originY: number;
    color: string;
    x1 = 0;
    y1 = 0;
    x2 = 0;
    y2 = 0;

    constructor(x: number, y: number, color: string) {
        this.originX = x;
        this.originY = y;
        this.color = color;
    }

    update(_dt: number) {
        const num1 = -this.g * (2 * this.mass1 + this.mass2) * Math.sin(this.angle1);
        const num2 = -this.mass2 * this.g * Math.sin(this.angle1 - 2 * this.angle2);
        const num3 = -2 * Math.sin(this.angle1 - this.angle2) * this.mass2;
        const num4 =
            this.aVel2 * this.aVel2 * this.length2 +
            this.aVel1 * this.aVel1 * this.length1 * Math.cos(this.angle1 - this.angle2);
        let den =
            this.length1 *
            (2 * this.mass1 + this.mass2 - this.mass2 * Math.cos(2 * this.angle1 - 2 * this.angle2));
        this.aAcc1 = (num1 + num2 + num3 * num4) / den;
        this.aAcc1 += this.wind.x * 0.001;

        const num1b = 2 * Math.sin(this.angle1 - this.angle2);
        const num2b = this.aVel1 * this.aVel1 * this.length1 * (this.mass1 + this.mass2);
        const num3b = (this.mass1 + this.mass2) * this.g * Math.cos(this.angle1);
        const num4b =
            this.aVel2 *
            this.aVel2 *
            this.length2 *
            this.mass2 *
            Math.cos(this.angle1 - this.angle2);
        den =
            this.length2 *
            (2 * this.mass1 + this.mass2 - this.mass2 * Math.cos(2 * this.angle1 - 2 * this.angle2));
        this.aAcc2 = (num1b * (num2b + num3b + num4b)) / den;
        this.aAcc2 += this.wind.y * 0.001;

        this.aVel1 += this.aAcc1 * this.timeScale;
        this.aVel2 += this.aAcc2 * this.timeScale;
        this.aVel1 *= this.damping;
        this.aVel2 *= this.damping;
        this.angle1 += this.aVel1 * this.timeScale;
        this.angle2 += this.aVel2 * this.timeScale;

        this.x1 = this.originX + this.length1 * Math.sin(this.angle1);
        this.y1 = this.originY + this.length1 * Math.cos(this.angle1);
        this.x2 = this.x1 + this.length2 * Math.sin(this.angle2);
        this.y2 = this.y1 + this.length2 * Math.cos(this.angle2);

        this.trail.push({ x: this.x2, y: this.y2 });
        if (this.trail.length > this.maxTrail) {
            this.trail.shift();
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        // Trail
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        for (let i = 1; i < this.trail.length; i++) {
            const alpha = i / this.trail.length;
            const width = 1 + alpha * 3;
            const r = 26 + ((196 - 26) * alpha) | 0;
            const g = 26 + ((30 - 26) * alpha) | 0;
            const b = 26 + ((58 - 26) * alpha) | 0;
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.5})`;
            ctx.lineWidth = width;
            ctx.beginPath();
            ctx.moveTo(this.trail[i - 1].x, this.trail[i - 1].y);
            ctx.lineTo(this.trail[i].x, this.trail[i].y);
            ctx.stroke();
        }

        // First arm
        ctx.strokeStyle = '#1a1a1a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(this.originX, this.originY);
        ctx.lineTo(this.x1, this.y1);
        ctx.stroke();

        // Second arm
        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(this.x1, this.y1);
        ctx.lineTo(this.x2, this.y2);
        ctx.stroke();

        // First bob
        ctx.fillStyle = '#1a1a1a';
        ctx.beginPath();
        ctx.arc(this.x1, this.y1, this.mass1, 0, Math.PI * 2);
        ctx.fill();

        // Second bob
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x2, this.y2, this.mass2, 0, Math.PI * 2);
        ctx.fill();

        // Highlight
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.beginPath();
        ctx.arc(this.x2 - 2, this.y2 - 2, this.mass2 * 0.4, 0, Math.PI * 2);
        ctx.fill();
    }
}

export default function Skills() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const leftColRef = useRef<HTMLDivElement>(null);
    const pendulumsRef = useRef<Pendulum[]>([]);
    const animIdRef = useRef<number>(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resizeCanvas = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const dpr = Math.min(window.devicePixelRatio, 2);
            canvas.width = parent.clientWidth * dpr;
            canvas.height = parent.clientHeight * dpr;
            canvas.style.width = `${parent.clientWidth}px`;
            canvas.style.height = `${parent.clientHeight}px`;
            ctx.scale(dpr, dpr);
        };

        resizeCanvas();

        const originX = canvas.parentElement!.clientWidth / 2;
        const originY = 60;

        const pendulum1 = new Pendulum(originX, originY, '#c41e3a');
        const pendulum2 = new Pendulum(originX, originY, '#8b0000');
        pendulum2.angle1 += 0.05;
        pendulum2.angle2 -= 0.05;

        pendulumsRef.current = [pendulum1, pendulum2];

        const onMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            const dx = (e.clientX - rect.left) - rect.width / 2;
            const dy = (e.clientY - rect.top) - 100;
            pendulum1.wind.x = dx * 0.01;
            pendulum1.wind.y = dy * 0.01;
            pendulum2.wind.x = dx * 0.008;
            pendulum2.wind.y = dy * 0.008;
        };

        canvas.addEventListener('mousemove', onMouseMove);

        const animate = () => {
            const parent = canvas.parentElement;
            if (!parent) return;
            const _w = parent.clientWidth;
            const _h = parent.clientHeight;
            void _w;
            void _h;

            ctx.save();
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.restore();

            pendulumsRef.current.forEach((p) => {
                p.update(1 / 60);
                p.draw(ctx);
            });

            animIdRef.current = requestAnimationFrame(animate);
        };

        animIdRef.current = requestAnimationFrame(animate);

        const onResize = () => {
            resizeCanvas();
            const newOriginX = canvas.parentElement!.clientWidth / 2;
            pendulumsRef.current.forEach((p) => {
                p.originX = newOriginX;
            });
        };

        window.addEventListener('resize', onResize);

        return () => {
            cancelAnimationFrame(animIdRef.current);
            canvas.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('resize', onResize);
        };
    }, []);

    // Entrance animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting && leftColRef.current) {
                        leftColRef.current.style.opacity = '1';
                        leftColRef.current.style.transform = 'translateX(0)';
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="skills"
            ref={sectionRef}
            style={{
                backgroundColor: 'var(--color-bg-primary)',
                paddingTop: 'var(--section-pad-y)',
                paddingBottom: 'var(--section-pad-y)',
            }}
        >
            <div className="container-brutal">
                <div className="flex flex-col md:flex-row" style={{ gap: 'var(--space-lg)' }}>
                    {/* Left column */}
                    <div
                        ref={leftColRef}
                        className="md:w-[50%]"
                        style={{
                            opacity: 0,
                            transform: 'translateX(-40px)',
                            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
                        }}
                    >
                        <h2
                            className="heading-section"
                            style={{
                                color: 'var(--color-text-primary)',
                                borderLeft: '4px solid var(--color-accent)',
                                paddingLeft: '1rem',
                                marginBottom: 'var(--space-md)',
                            }}
                        >
                            SKILLS
                        </h2>
                        <p
                            style={{
                                color: 'var(--color-text-primary)',
                                marginBottom: 'var(--space-lg)',
                                lineHeight: 1.6,
                            }}
                        >
                            Building digital experiences with modern technologies. Focused on performant, accessible, and visually striking web applications.
                        </p>

                        <div className="flex flex-col" style={{ gap: 'var(--space-md)' }}>
                            {SKILL_CATEGORIES.map((cat) => (
                                <div key={cat.name}>
                                    <h4
                                        className="text-caption"
                                        style={{
                                            color: 'var(--color-muted)',
                                            marginBottom: 'var(--space-xs)',
                                        }}
                                    >
                                        {cat.name}
                                    </h4>
                                    <div className="flex flex-wrap" style={{ gap: '0.5rem' }}>
                                        {cat.skills.map((skill) => (
                                            <span key={skill} className="tag-pill">
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right column - pendulum canvas */}
                    <div
                        className="md:w-[50%]"
                        style={{
                            minHeight: '500px',
                            position: 'relative',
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
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
