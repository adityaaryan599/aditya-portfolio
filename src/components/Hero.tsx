'use client';

import dynamic from 'next/dynamic';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '@/data/site';

const UniverseScene = dynamic(() => import('@/components/UniverseScene'), {
  ssr: false,
});

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, -55]);

  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow"
        >
          <span className="dot" aria-hidden="true" />
          DIGITAL UNIVERSE / 01
        </motion.div>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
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
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          I’m <strong>Aditya Prasad</strong>, a CSE (AI &amp; ML) student at{' '}
          {siteConfig.college}, building web projects and visual stories. I
          explore technology, build digital projects, and learn in public to
          turn real-world problems into possibilities.
        </motion.p>

        <p className="hero-open-to">
          Open to internships and collaborations.
        </p>

        <div className="status-row">
          <span>Currently:</span>
          <strong>CSE Student</strong>
          <span aria-hidden="true">·</span>
          <span>{siteConfig.session}</span>
        </div>

        <div className="hero-actions">
          <a className="primary-btn" href="#projects">
            Explore my work
            <ArrowDown size={17} />
          </a>
          <a className="secondary-btn" href="#contact">
            Let’s connect
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="scroll-hint" aria-hidden="true">
          <span className="scroll-line" />
          Scroll to explore
        </div>
      </div>

      <motion.div
        className="hero-visual"
        style={reduceMotion ? undefined : { y: heroY }}
      >
        <UniverseScene />
        <div className="code-float glass-card" aria-hidden="true">
          <span>const future = build();</span>
          <small>{'// one idea at a time'}</small>
        </div>
        <div className="online-float" aria-hidden="true">
          <span className="dot green" />
          SYSTEM ONLINE
          <small>learning_mode: active</small>
        </div>
        <div className="hero-orbit-label" aria-hidden="true">
          03 / CONNECTED IDEAS
        </div>
      </motion.div>
    </section>
  );
}
