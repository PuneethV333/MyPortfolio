import { useEffect, useRef } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && contentRef.current) {
            const children = contentRef.current.children;
            for (let i = 0; i < children.length; i++) {
              const child = children[i] as HTMLElement;
              setTimeout(() => {
                child.style.opacity = '1';
                child.style.transform = 'translateY(0)';
              }, i * 200);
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
      id="about"
      ref={sectionRef}
      style={{
        backgroundColor: 'var(--color-bg-dark)',
        paddingTop: 'var(--space-2xl)',
        paddingBottom: 'var(--space-2xl)',
      }}
    >
      <div
        ref={contentRef}
        className="container-brutal flex flex-col items-center text-center"
        style={{ maxWidth: '800px', gap: 'var(--space-md)' }}
      >
        <span
          className="text-caption"
          style={{
            color: 'var(--color-accent)',
            letterSpacing: '0.2em',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
          }}
        >
          ABOUT
        </span>

        <h2
          className="heading-section"
          style={{
            color: 'var(--color-text-inverse)',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
          }}
        >
          I BUILD WEB EXPERIENCES THAT MERGE TECHNICAL PRECISION WITH VISUAL IMPACT
        </h2>

        <p
          style={{
            color: 'var(--color-muted)',
            maxWidth: '600px',
            lineHeight: 1.7,
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
          }}
        >
          With 8+ years in frontend development, I specialize in creating immersive interfaces using React, Three.js, and modern web standards. Previously at Stripe and Vercel, now freelancing for select clients.
        </p>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="text-nav link-underline"
          style={{
            color: 'var(--color-text-inverse)',
            marginTop: 'var(--space-sm)',
            opacity: 0,
            transform: 'translateY(30px)',
            transition: 'opacity 800ms ease-out, transform 800ms ease-out',
          }}
        >
          GET IN TOUCH
        </a>
      </div>
    </section>
  );
}
