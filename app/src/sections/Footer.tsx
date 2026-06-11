const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-bg-dark)',
        color: 'var(--color-text-inverse)',
        borderTop: '1px solid #333333',
        padding: 'var(--space-md) var(--container-pad)',
      }}
    >
      <div className="container-brutal">
        <div className="grid grid-cols-1 md:grid-cols-3 items-center" style={{ gap: 'var(--space-md)' }}>
          {/* Left */}
          <div>
            <span
              className="heading-card"
              style={{ color: 'var(--color-text-inverse)', display: 'block' }}
            >
              PUNEETH
            </span>
            <span
              className="text-caption"
              style={{ color: 'var(--color-muted)' }}
            >
              &copy; 2026
            </span>
          </div>

          {/* Center */}
          <nav className="flex items-center justify-center flex-wrap" style={{ gap: 'var(--space-md)' }}>
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-nav"
                style={{ color: 'var(--color-muted)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--color-text-inverse)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--color-muted)';
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right */}
          <div className="text-right">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-nav"
              style={{ color: 'var(--color-muted)' }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = 'var(--color-text-inverse)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = 'var(--color-muted)';
              }}
            >
              BACK TO TOP
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
