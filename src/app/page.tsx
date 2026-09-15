'use client';

import dynamic from 'next/dynamic';
import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

import {
  education,
  journey,
  siteConfig,
  skills,
} from '@/data/site';

import CreativeStudio from '@/components/CreativeStudio';

const UniverseScene = dynamic(
  () => import('@/components/UniverseScene'),
  { ssr: false }
);

const sectionLabel = (index: string, text: string) => (
  <div className="section-label">
    <span>{index}</span>
    <span>/</span>
    <span>{text}</span>
  </div>
);

export default function Home() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  const { scrollYProgress } = useScroll();

  const heroY = useTransform(
    scrollYProgress,
    [0, 0.25],
    [0, -55]
  );

  useEffect(() => {
    document.documentElement.dataset.theme = dark
      ? 'dark'
      : 'light';
  }, [dark]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSent(true);

    e.currentTarget.reset();

    setTimeout(() => {
      setSent(false);
    }, 4000);
  };

  const navItems = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Projects', '#projects'],
    ['Creative', '#creative'],
    ['Journey', '#journey'],
    ['Contact', '#contact'],
  ] as const;

  return (
    <main>
      <div
        className="noise"
        aria-hidden="true"
      />

      <motion.div
        className="progress"
        style={{ scaleX: scrollYProgress }}
      />

      {/* =====================================================
          NAVIGATION
          ===================================================== */}

      <header className="nav-wrap">
        <nav className="nav glass-panel">

          <a
            href="#home"
            className="brand"
            aria-label="Aditya home"
          >
            <span className="brand-mark">
              AP
            </span>

            <span className="brand-name">
              Aditya.
            </span>
          </a>

          <div
            className={`nav-links ${
              menuOpen ? 'open' : ''
            }`}
          >
            {navItems.map(
              ([label, href], i) => (
                <a
                  className={
                    i === 0 ? 'active' : ''
                  }
                  key={label}
                  href={href}
                  onClick={() =>
                    setMenuOpen(false)
                  }
                >
                  {label}
                </a>
              )
            )}
          </div>

          <div className="nav-actions">

            <button
              className="icon-btn"
              onClick={() =>
                setDark((v) => !v)
              }
              aria-label="Toggle theme"
            >
              {dark ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </button>

            <a
              className="resume-btn"
              href="#contact"
            >
              <Download size={17} />
              Resume
            </a>

            <button
              className="icon-btn menu-toggle"
              onClick={() =>
                setMenuOpen((v) => !v)
              }
              aria-label="Open navigation"
            >
              {menuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>

          </div>
        </nav>
      </header>

      {/* =====================================================
          01 — HERO
          ===================================================== */}

      <section
        id="home"
        className="hero section-shell"
      >
        <div className="hero-copy">

          <motion.div
            initial={{
              opacity: 0,
              y: 12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="eyebrow"
          >
            <span className="dot" />
            DIGITAL UNIVERSE / 01
          </motion.div>

          <motion.h1
            initial={{
              opacity: 0,
              y: 22,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.1,
            }}
          >
            Building ideas
            <br />
            into{' '}
            <span className="gradient-text">
              digital
              <br />
              experiences.
            </span>
          </motion.h1>

          <motion.p
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 0.25,
            }}
          >
            I’m <strong>Aditya Prasad</strong>, a
            CSE student specializing in AI & ML.
            I explore technology, build digital
            projects, and learn in public to turn
            real-world problems into possibilities.
          </motion.p>

          <div className="status-row">
            <span>Currently:</span>
            <strong>CSE Student</strong>
            <span>·</span>
            <span>{siteConfig.session}</span>
          </div>

          <div className="hero-actions">

            <a
              className="primary-btn"
              href="#projects"
            >
              Explore my work
              <ArrowDown size={17} />
            </a>

            <a
              className="secondary-btn"
              href="#contact"
            >
              Let’s connect
              <ArrowUpRight size={17} />
            </a>

          </div>

          <div className="scroll-hint">
            <span className="scroll-line" />
            Scroll to explore
          </div>

        </div>

        <motion.div
          className="hero-visual"
          style={{ y: heroY }}
        >
          <UniverseScene />

          <div className="code-float glass-card">
            <span>
              const future = build();
            </span>

            <small>
              // one idea at a time
            </small>
          </div>

          <div className="online-float">
            <span className="dot green" />
            SYSTEM ONLINE

            <small>
              learning_mode: active
            </small>
          </div>

          <div className="hero-orbit-label">
            03 / CONNECTED IDEAS
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          02 — ABOUT
          ===================================================== */}

      <section
        id="about"
        className="section-shell section-pad"
      >
        {sectionLabel(
          '02',
          'the person behind the pixels'
        )}

        <div className="section-head two-col">

          <div>
            <h2>
              More than a student.
            </h2>

            <p className="lede">
              A curious builder at the
              intersection of technology,
              creativity, and meaningful
              problem solving.
            </p>
          </div>

          <div className="markdown-card glass-card">

            <div className="filebar">
              about_aditya.md
            </div>

            <p>
              I am Aditya Prasad, a Computer
              Science Engineering student
              specializing in Artificial
              Intelligence and Machine Learning
              at Government Engineering College,
              Khagaria.
            </p>

            <p>
              I’m passionate about programming,
              web development, and exploring how
              AI can solve real-world problems.
              My journey is about learning
              continuously, building meaningful
              projects, and transforming ideas
              into digital experiences.
            </p>

            <div className="chip-row">
              <span>curiosity-driven</span>
              <span>always learning</span>
              <span>building in public</span>
            </div>

          </div>
        </div>

        <div className="identity-strip">

          <div className="portrait-wrap">
            <img
              src={siteConfig.profileImage}
              alt="Aditya Prasad"
            />
          </div>

          <div className="identity-name">
            <strong>
              Aditya Prasad
            </strong>

            <span>
              CSE · AI/ML
            </span>
          </div>

          <div className="operating">

            <span>
              My operating system
            </span>

            <strong>
              Stay curious.
            </strong>

            <strong>
              Make it useful.
            </strong>

          </div>
        </div>
      </section>

      {/* =====================================================
          03 — SKILLS
          ===================================================== */}

      <section
        id="skills"
        className="section-shell section-pad"
      >
        {sectionLabel('03', 'toolkit')}

        <div className="section-head">

          <h2>
            My tech stack.
          </h2>

          <p className="lede">
            A growing toolkit for thinking
            clearly, prototyping quickly,
            and making the web feel more human.
          </p>

        </div>

        <div className="skills-grid">

          {Object.entries(skills).map(
            ([group, items], idx) => (

              <motion.article
                key={group}
                className="skill-card glass-card"
                whileHover={{
                  y: -6,
                }}
              >

                <div className="skill-index">
                  0{idx + 1}
                </div>

                <h3>
                  {group}
                </h3>

                <div className="skill-list">

                  {items.map((item) => (
                    <span key={item}>
                      {item}
                    </span>
                  ))}

                </div>

              </motion.article>

            )
          )}

        </div>

        <div
          className="marquee"
          aria-hidden="true"
        >
          <div>
            HTML ✦ CSS ✦ JavaScript ✦
            Python ✦ Git ✦ Machine Learning ✦
            HTML ✦ CSS ✦ JavaScript ✦ Python ✦
          </div>
        </div>
      </section>

      {/* =====================================================
          04 — PROJECTS
          ===================================================== */}

      <section
        id="projects"
        className="section-shell section-pad"
      >
        {sectionLabel(
          '04',
          'selected work'
        )}

        <div className="section-head">

          <h2>
            Things I’ve built.
          </h2>

          <p className="lede">
            Small beginnings, thoughtful
            details, and plenty of room for
            the next version.
          </p>

        </div>

        <motion.article
          className="project-card glass-card"
          whileHover={{
            y: -6,
          }}
        >

          <div className="project-visual">

            <div className="mini-window">

              <div className="mini-top">
                <span />
                <span />
                <span />
              </div>

              <div className="mini-body">

                <div className="mini-pill">
                  SOCIAL IMPACT
                </div>

                <div className="mini-title">
                  Pollution
                  <br />
                  Control
                </div>

                <div className="mini-lines">
                  <i />
                  <i />
                  <i />
                </div>

              </div>
            </div>
          </div>

          <div className="project-content">

            <div className="project-meta">
              FEATURED PROJECT · 2024.01
            </div>

            <div className="project-file">
              pollution-control.html
            </div>

            <div className="project-tag">
              01 / awareness · web
            </div>

            <h3>
              Pollution Control Awareness
              Website
            </h3>

            <p>
              A web-based project created to
              spread awareness about pollution
              control, environmental protection,
              and sustainable practices.
            </p>

            <div className="chip-row">
              <span>HTML</span>
              <span>CSS</span>
              <span>social impact</span>
            </div>

            <div className="project-actions">

              <a
                className="primary-btn"
                href="#contact"
              >
                Live demo
                <ArrowUpRight size={16} />
              </a>

              <a
                className="secondary-btn"
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
                <Github size={16} />
              </a>

            </div>
          </div>
        </motion.article>
      </section>

      {/* =====================================================
          05 — CREATIVE STUDIO
          ===================================================== */}

      <CreativeStudio />

      {/* =====================================================
          06 — JOURNEY
          ===================================================== */}

      <section
        id="journey"
        className="section-shell section-pad"
      >
        {sectionLabel(
          '06',
          'the path so far'
        )}

        <div className="section-head">

          <h2>
            A journey of becoming.
          </h2>

          <p className="lede">
            The destination keeps moving.
            That’s the fun part.
          </p>

        </div>

        <div className="journey-grid">

          {journey.map(
            ([n, title, note]) => (

              <motion.div
                key={n}
                className="journey-card"
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
              >

                <span>{n}</span>

                <strong>
                  {title}
                </strong>

                <small>
                  {note}
                </small>

              </motion.div>

            )
          )}

        </div>
      </section>

      {/* =====================================================
          07 — EDUCATION
          ===================================================== */}

      <section
        id="education"
        className="section-shell section-pad"
      >
        {sectionLabel(
          '07',
          'foundations'
        )}

        <div className="section-head two-col">

          <div>

            <h2>
              Where I’m learning.
            </h2>

            <p className="lede">
              Every chapter adds a new lens
              for seeing what’s possible.
            </p>

          </div>

          <div className="education-list">

            {education.map((ed) => (

              <div
                className="education-item"
                key={ed.title}
              >

                <div>

                  <h3>
                    {ed.title}
                  </h3>

                  <span>
                    {ed.line}
                  </span>

                  <strong>
                    {ed.school}
                  </strong>

                </div>

                <time>
                  {ed.year}
                </time>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* =====================================================
          08 — NOW EXPLORING
          ===================================================== */}

      <section
        className="section-shell section-pad explore-section"
      >
        {sectionLabel(
          '08',
          'now exploring'
        )}

        <div className="section-head">

          <h2>
            Curiosity is my compass.
          </h2>

          <p className="lede">
            The topics currently lighting up
            my browser tabs, notebooks, and
            late-night ideas.
          </p>

        </div>

        <div className="bubble-field">

          {[
            'Artificial Intelligence',
            'Machine Learning',
            'Modern Web Development',
            'Open Source',
            'Git & GitHub',
            'Real-world problem solving',
          ].map((x, i) => (

            <motion.div
              key={x}
              className={`bubble b${i + 1}`}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {x}
            </motion.div>

          ))}

        </div>
      </section>

      {/* =====================================================
          09 — OUTSIDE THE CLASSROOM
          ===================================================== */}

      <section
        className="section-shell section-pad activities"
      >
        {sectionLabel(
          '09',
          'outside the classroom'
        )}

        <div className="section-head">

          <h2>
            Always in motion.
          </h2>

          <p className="lede">
            Spaces where ideas meet people,
            and learning becomes shared momentum.
          </p>

        </div>

        <div className="activity-grid">

          {[
            [
              '01',
              'College activities',
              'Growing through collaboration and campus communities.',
            ],
            [
              '02',
              'Technical events',
              'Showing up curious, asking better questions, learning faster.',
            ],
            [
              '03',
              'Hackathons & workshops',
              'A space to turn a rough idea into something real.',
            ],
          ].map(([n, t, d]) => (

            <div
              className="activity-card glass-card"
              key={n}
            >

              <span>
                {n}
              </span>

              <h3>
                {t}
              </h3>

              <p>
                {d}
              </p>

              <small>
                open to new chapters
              </small>

            </div>

          ))}

        </div>
      </section>

      {/* =====================================================
          10 — CONTACT
          ===================================================== */}

      <section
        id="contact"
        className="section-shell section-pad contact-section"
      >
        {sectionLabel(
          '10',
          'let’s connect'
        )}

        <div className="contact-grid">

          <div>

            <h2>
              Let’s make something meaningful.
            </h2>

            <p className="lede">
              Have an idea, project, or
              opportunity? My inbox is open for
              thoughtful conversations and
              ambitious beginnings.
            </p>

            <div className="social-grid">

              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin />
                LinkedIn
              </a>

              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github />
                GitHub
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram />
                Instagram
              </a>

              <a
                href={
                  siteConfig.email
                    ? `mailto:${siteConfig.email}`
                    : '#'
                }
              >
                <Mail />
                Email
              </a>

            </div>
          </div>

          <form
            className="contact-form glass-card"
            onSubmit={handleSubmit}
          >

            <div className="form-kicker">
              START A CONVERSATION
            </div>

            <label>
              Name

              <input
                name="name"
                required
                placeholder="Your name"
              />
            </label>

            <label>
              Email

              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
              />
            </label>

            <label>
              Subject

              <input
                name="subject"
                placeholder="What are we building?"
              />
            </label>

            <label>
              Message

              <textarea
                name="message"
                required
                rows={5}
                placeholder="Tell me a little about it…"
              />
            </label>

            <button
              className="primary-btn full"
              type="submit"
            >
              {sent
                ? 'Message sent ✓'
                : 'Send message'}

              <ArrowUpRight size={16} />
            </button>

            <small>
              I’ll get back to you soon.
            </small>

          </form>

        </div>
      </section>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer className="footer section-shell">

        <div className="footer-brand">

          <span className="brand-mark">
            AP
          </span>

          <div>

            <strong>
              Aditya.
            </strong>

            <small>
              Learning. Building. Innovating.
            </small>

          </div>

        </div>

        <div className="footer-links">

          {navItems
            .slice(0, 6)
            .map(([label, href]) => (

              <a
                key={label}
                href={href}
              >
                {label}
              </a>

            ))}

        </div>

        <div className="footer-meta">
          © 2026 Aditya Prasad
          <br />
          Aditya Prasad — AI & ML Student |
          Digital Builder
        </div>

      </footer>
    </main>
  );
}