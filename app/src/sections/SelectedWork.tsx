import { useEffect, useRef } from 'react';
const PROJECTS = [
    {
        title: 'VIMA-CLT',
        tags: ['TypeScript', 'CLI', 'npm'],
        image: '/images/clt.png',
        live: 'https://vima-clt.vercel.app/',
        github: 'https://github.com/PuneethV333/vima-clt',
    },
    {
        title: 'SPARK E-COMMERCE',
        tags: ['MERN', 'Firebase', 'Cloudinary'],
        image: '/images/spark.png',
        live: 'https://spark-gold-seven.vercel.app/', // Add deployed URL if available
        github: 'https://github.com/PuneethV333/E-Commerce', // Add GitHub URL
    },
    {
        title: 'HOMETOWN HUB',
        tags: ['MERN', 'TypeScript', 'Community Platform'],
        image: '/images/homeHub.png',
        live: 'https://hometown-hub-five.vercel.app/',
        github: 'https://github.com/PuneethV333/Hometown_Hub',
    },
    {
        title: 'SCHOOL MANAGEMENT SYSTEM',
        tags: ['MERN', 'React Query', 'TypeScript'],
        image: '/images/sms.png',
        live: '#', // Add deployed URL if available
        github: '#', // Add GitHub URL
    },
];

export default function SelectedWork() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        cardsRef.current.forEach((card, i) => {
                            if (card) {
                                setTimeout(() => {
                                    card.style.opacity = '1';
                                    card.style.transform = 'translateX(0)';
                                }, i * 150);
                            }
                        });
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
            id="work"
            ref={sectionRef}
            style={{
                backgroundColor: 'var(--color-bg-secondary)',
                paddingTop: 'var(--section-pad-y)',
                paddingBottom: 'var(--section-pad-y)',
            }}
        >
            <div className="container-brutal">
                <div className="flex flex-col md:flex-row" style={{ gap: 'var(--space-lg)' }}>
                    {/* Left column - sticky heading */}
                    <div className="md:w-[45%]">
                        <div className="md:sticky md:top-1/3">
                            <h2
                                className="heading-section"
                                style={{ color: 'var(--color-text-primary)' }}
                            >
                                SELECTED<br />WORK
                            </h2>
                        </div>
                    </div>

                    {/* Right column - project cards */}
                    <div className="md:w-[55%] flex flex-col" style={{ gap: 'var(--space-md)' }}>
                        {PROJECTS.map((project, i) => (
                            <div
                                key={project.title}
                                ref={(el) => {
                                    if (el) cardsRef.current[i] = el;
                                }}
                                className="group relative overflow-hidden"
                                style={{
                                    aspectRatio: '4/3',
                                    opacity: 0,
                                    transform: 'translateX(60px)',
                                    transition: 'opacity 600ms ease-out, transform 600ms ease-out',
                                }}
                            >
                                {/* Background image */}
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />

                                {/* Hover overlay */}
                                <div
                                    className="absolute inset-0 flex flex-col justify-end"
                                    style={{
                                        backgroundColor: 'rgba(196, 30, 58, 0.9)',
                                        transform: 'translateY(100%)',
                                        transition: 'transform 400ms ease',
                                        padding: 'var(--space-md)',
                                    }}
                                >
                                    <h3
                                        className="heading-sub"
                                        style={{ color: 'var(--color-text-inverse)', marginBottom: 'var(--space-sm)' }}
                                    >
                                        {project.title}
                                    </h3>
                                    <div className="flex flex-wrap" style={{ gap: 'var(--space-xs)' }}>
                                        {project.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="tag-pill"
                                                style={{
                                                    borderColor: 'rgba(255, 255, 255, 0.5)',
                                                    color: 'var(--color-text-inverse)',
                                                }}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <a
                                        href={project.live}
                                        className="text-nav"
                                        style={{
                                            color: 'var(--color-text-inverse)',
                                            marginTop: 'var(--space-sm)',
                                            display: 'inline-block',
                                        }}
                                    >
                                        VIEW PROJECT
                                    </a>
                                </div>

                                <style>{`
                  .group:hover div[style*="translateY(100%)"] {
                    transform: translateY(0) !important;
                  }
                `}</style>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
