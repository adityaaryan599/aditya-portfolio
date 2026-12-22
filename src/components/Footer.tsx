import { ArrowUp, Github, Instagram, Linkedin } from 'lucide-react';
import { navItems, siteConfig } from '@/data/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer section-shell">
      <div className="footer-closing">
        <p className="footer-kicker">END OF REEL · {year}</p>
        <p className="footer-line">
          Code in my head.
          <br />
          <span className="gradient-text">Stories in my frames.</span>
        </p>
        <div className="footer-socials">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={siteConfig.socials.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Instagram size={18} />
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a href="#home" className="footer-top">
            Back to top <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-brand">
          <span className="brand-mark">{siteConfig.initials}</span>
          <div>
            <strong>{siteConfig.shortName}</strong>
            <small>Learning. Building. Creating.</small>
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
          {siteConfig.role}
        </div>
      </div>
    </footer>
  );
}
