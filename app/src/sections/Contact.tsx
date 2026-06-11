import { useEffect, useRef } from 'react';

const SOCIAL_LINKS = [
    { label: 'GitHub', href: 'https://github.com/puneethV333' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/puneeth-v-756832366/' },
    { label: 'Instagram', href: 'https://www.instagram.com/333_appu_x/' },
];

export default function Contact() {
    const sectionRef = useRef<HTMLElement>(null);
    const leftRef = useRef<HTMLDivElement>(null);
    const rightRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        if (leftRef.current) {
                            leftRef.current.style.opacity = '1';
                            leftRef.current.style.transform = 'translateX(0)';
                        }
                        if (rightRef.current) {
                            rightRef.current.style.opacity = '1';
                            rightRef.current.style.transform = 'translateX(0)';
                        }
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
            id="contact"
            ref={sectionRef}
            style={{
                backgroundColor: 'var(--color-bg-secondary)',
                paddingTop: 'var(--section-pad-y)',
                paddingBottom: 'var(--section-pad-y)',
            }}
        >
            <div className="container-brutal">
                <div className="flex flex-col md:flex-row" style={{ gap: 'var(--space-lg)' }}>
                    {/* Left column */}
                    <div
                        ref={leftRef}
                        className="md:w-[60%]"
                        style={{
                            opacity: 0,
                            transform: 'translateX(-50px)',
                            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
                        }}
                    >
                        <h2
                            className="heading-section"
                            style={{
                                color: 'var(--color-text-primary)',
                                marginBottom: 'var(--space-md)',
                            }}
                        >
                            LET'S WORK<br />TOGETHER<span style={{ color: 'var(--color-accent)' }}>.</span>
                        </h2>

                        <a
                            href="mailto:puneethvijayakumar333@gmail.com"
                            className="heading-sub link-underline"
                            target='__blank'
                            style={{
                                color: 'var(--color-text-primary)',
                                display: 'block',
                                marginBottom: 'var(--space-md)',
                            }}
                        >
                            puneethvijayakumar333@gmail.com
                        </a>

                        <div className="flex flex-wrap" style={{ gap: 'var(--space-xs)' }}>
                            {SOCIAL_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target='__blank'
                                    className="tag-pill"
                                    style={{
                                        borderColor: 'var(--color-border)',
                                        color: 'var(--color-text-primary)',
                                        transition: 'background-color 200ms, color 200ms',
                                    }}
                                    onMouseEnter={(e) => {
                                        const el = e.currentTarget;
                                        el.style.backgroundColor = 'var(--color-text-primary)';
                                        el.style.color = 'var(--color-text-inverse)';
                                    }}
                                    onMouseLeave={(e) => {
                                        const el = e.currentTarget;
                                        el.style.backgroundColor = 'transparent';
                                        el.style.color = 'var(--color-text-primary)';
                                    }}
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right column */}
                    <div
                        ref={rightRef}
                        className="md:w-[40%] flex flex-col justify-end"
                        style={{
                            gap: 'var(--space-md)',
                            opacity: 0,
                            transform: 'translateX(50px)',
                            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
                        }}
                    >
                        <div>
                            <span
                                className="text-caption"
                                style={{ color: 'var(--color-muted)', display: 'block', marginBottom: '0.25rem' }}
                            >
                                LOCATION
                            </span>
                            <span style={{ color: 'var(--color-text-primary)' }}>Bangalore,Karnataka, India</span>
                        </div>

                        <div>
                            <span
                                className="text-caption"
                                style={{ color: 'var(--color-muted)', display: 'block', marginBottom: '0.25rem' }}
                            >
                                AVAILABILITY
                            </span>
                            <span style={{ color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <span
                                    style={{
                                        width: '8px',
                                        height: '8px',
                                        borderRadius: '50%',
                                        backgroundColor: '#22c55e',
                                        display: 'inline-block',
                                    }}
                                />
                                OPEN FOR PROJECTS
                            </span>
                        </div>

                        <div>
                            <span
                                className="text-caption"
                                style={{ color: 'var(--color-muted)', display: 'block', marginBottom: '0.25rem' }}
                            >
                                RESPONSE TIME
                            </span>
                            <span style={{ color: 'var(--color-text-primary)' }}>WITHIN 24 HOURS</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
