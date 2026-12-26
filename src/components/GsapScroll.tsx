'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * GSAP ScrollTrigger layer on top of the existing framer-motion reveals:
 * section headings rise in, cards stagger per section, and the hero copy
 * plus background lens rings drift gently with scroll (scrub parallax).
 * Everything is gsap.from(), so content stays fully visible if JS or
 * GSAP fails to load, and nothing runs under prefers-reduced-motion.
 */
export default function GsapScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Section heading reveals — clearly noticeable rise + settle.
      gsap.utils.toArray<HTMLElement>('main section h2').forEach((heading) => {
        gsap.from(heading, {
          y: 64,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Card stagger reveals, grouped by their section.
      const cardSelector = [
        '.craft-card',
        '.project-card',
        '.skill-card',
        '.journey-card',
        '.activity-card',
        '.youtube-card',
        '.markdown-card',
        '.creative-side-note',
        '.creative-club',
        '.creative-toolkit',
        '.contact-form',
      ].join(', ');

      gsap.utils.toArray<HTMLElement>('main section').forEach((section) => {
        const cards = section.querySelectorAll(cardSelector);
        if (!cards.length) return;
        gsap.from(cards, {
          y: 56,
          opacity: 0,
          scale: 0.97,
          duration: 0.85,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Gentle hero parallax: copy drifts down slower than the page while
      // the universe panel keeps its existing framer-motion movement.
      gsap.to('.hero-copy', {
        y: 48,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Background lens rings rotate a touch further as you scroll.
      gsap.to('.bg-ring', {
        rotate: '+=24',
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });
    });

    // Videos/3D can change page height after mount; recalc trigger points.
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 1200);

    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, []);

  return null;
}
