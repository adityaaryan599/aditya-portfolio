'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { siteConfig } from '@/data/site';

const UniverseScene = dynamic(() => import('@/components/UniverseScene'), {
  ssr: false,
});

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -60]);
  const heroScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.96]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.9]);

  return (
    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="eyebrow"
        >
          <span className="dot" aria-hidden="true" />
          CSE STUDENT · VIDEO STORYTELLER
        </motion.div>

        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Code in my head.
          <br />
          <span className="gradient-text">
            Stories in
            <br />
            my frames.
          </span>
        </motion.h1>

        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          I’m <strong>Aditya Prasad</strong>, a CSE (AI &amp; ML) student at{' '}
          {siteConfig.college}, building web projects with code and telling stories with video
          and editing. I explore technology, shoot and edit visual
          stories, and learn in public.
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
          <a className="primary-btn" href="#creative">
            Watch my stories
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
        style={reduceMotion ? undefined : { y: heroY, scale: heroScale, opacity: heroOpacity }}
      >
        <figure className="hero-portrait">
          <Image
            src="/images/aditya-hero.jpg"
            alt="Aditya Prasad standing by prayer flags in the hills"
            width={900}
            height={1125}
            priority
            sizes="(max-width: 900px) 100vw, 320px"
          />
          <figcaption>
            <span className="dot" aria-hidden="true" /> ADITYA PRASAD · REC
          </figcaption>
        </figure>
        <div className="universe-wrap">
        <UniverseScene />
        <div className="code-float glass-card" aria-hidden="true">
          <span>
            <span className="tok-kw">const</span> story ={' '}
            <span className="tok-fn">shoot</span>
            <span className="tok-punc">()</span>
            <span className="tok-punc">.</span>
            <span className="tok-fn">edit</span>
            <span className="tok-punc">()</span>;
          </span>
          <small>{'// code × camera'}</small>
        </div>
        <div className="online-float" aria-hidden="true">
          <span className="dot green" />
          SYSTEM ONLINE
          <small>learning_mode: active</small>
        </div>
        </div>
      </motion.div>
    </section>
  );
}
