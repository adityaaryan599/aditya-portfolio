'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useScroll } from 'framer-motion';
import { navItems, siteConfig } from '@/data/site';

type Theme = 'dark' | 'light';

export default function Nav() {
  const [theme, setTheme] = useState<Theme>('dark');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const { scrollYProgress } = useScroll();

  // Initialise from the theme the inline script already applied
  // (saved preference, otherwise the system preference).
  useEffect(() => {
    const applied = document.documentElement.dataset.theme;
    if (applied === 'light' || applied === 'dark') {
      setTheme(applied);
    }
  }, []);

  const toggleTheme = () => {
    setTheme((current) => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem('theme', next);
      } catch {
        // Storage may be unavailable; the theme still applies for this visit.
      }
      return next;
    });
  };

  // Highlight the nav item for the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map(([, href]) => document.querySelector(href))
      .filter((el): el is Element => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const dark = theme === 'dark';

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <motion.div
        className="progress"
        style={{ scaleX: scrollYProgress }}
        aria-hidden="true"
      />
      <header className="nav-wrap">
        <nav className="nav glass-panel" aria-label="Primary">
          <a href="#home" className="brand" aria-label="Aditya — back to top">
            <span className="brand-mark">{siteConfig.initials}</span>
            <span className="brand-name">{siteConfig.shortName}</span>
          </a>

          <div
            id="primary-navigation"
            className={`nav-links ${menuOpen ? 'open' : ''}`}
          >
            {navItems.map(([label, href]) => {
              const id = href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={label}
                  href={href}
                  className={isActive ? 'active' : ''}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              );
            })}
            <Link
              className="nav-resume-link"
              href="/resume"
              onClick={() => setMenuOpen(false)}
            >
              Resume
            </Link>
          </div>

          <div className="nav-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
              aria-pressed={!dark}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link className="resume-btn" href="/resume">
              <FileText size={17} />
              Resume
            </Link>

            <button
              type="button"
              className="icon-btn menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
