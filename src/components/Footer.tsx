import { navItems, siteConfig } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer section-shell">
      <div className="footer-brand">
        <span className="brand-mark">{siteConfig.initials}</span>
        <div>
          <strong>{siteConfig.shortName}</strong>
          <small>Learning. Building. Innovating.</small>
        </div>
      </div>

      <nav className="footer-links" aria-label="Footer">
        {navItems.slice(0, 6).map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <div className="footer-meta">
        © {year} {siteConfig.name}
        <br />
        {siteConfig.name} — {siteConfig.role}
      </div>
    </footer>
  );
}
