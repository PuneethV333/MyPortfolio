import { useEffect, useRef, useState } from 'react';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="fixed top-0 left-0 w-full transition-all duration-300 ease-in-out"
        style={{
          zIndex: 100,
          backgroundColor: scrolled ? 'rgba(240, 237, 232, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(8px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(26, 26, 26, 0.1)' : '1px solid transparent',
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ padding: '1.5rem var(--container-pad)' }}
        >
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-nav"
            style={{ letterSpacing: '0.15em', color: 'var(--color-text-primary)' }}
          >
            PUNEETH
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center" style={{ gap: '2.5rem' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-nav relative group"
                style={{ color: 'var(--color-text-primary)' }}
              >
                {link.label}
                <span
                  className="absolute bottom-0 left-0 w-0 h-px transition-all duration-200 ease-out group-hover:w-full"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                />
              </a>
            ))}
          </nav>

          {/* Resume CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hidden md:block text-caption"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-text-inverse)',
              padding: '0.5rem 1.5rem',
            }}
          >
            RESUME
          </a>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col"
            style={{ gap: '5px' }}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className="block transition-transform duration-300"
              style={{
                width: '20px',
                height: '1px',
                backgroundColor: 'var(--color-text-primary)',
                transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : 'none',
              }}
            />
            <span
              className="block transition-opacity duration-300"
              style={{
                width: '20px',
                height: '1px',
                backgroundColor: 'var(--color-text-primary)',
                opacity: menuOpen ? 0 : 1,
              }}
            />
            <span
              className="block transition-transform duration-300"
              style={{
                width: '20px',
                height: '1px',
                backgroundColor: 'var(--color-text-primary)',
                transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className="fixed inset-0 flex flex-col items-center justify-center transition-all duration-500 md:hidden"
        style={{
          zIndex: 99,
          backgroundColor: 'var(--color-bg-primary)',
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
          transform: menuOpen ? 'translateY(0)' : 'translateY(-100%)',
        }}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            onClick={(e) => handleNavClick(e, link.href)}
            className="heading-sub block"
            style={{
              color: 'var(--color-text-primary)',
              padding: '1rem 0',
              transitionDelay: menuOpen ? `${i * 100}ms` : '0ms',
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 400ms ease, transform 400ms ease',
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
