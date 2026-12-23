'use client';

/**
 * Interactive aperture figure on the Hairline engine
 * (@lucasmarkes/hairline by Lucas Marques, MIT License).
 * Figure source: public/hairline/aperture.js, engine: public/hairline/kernel.js.
 * Scripts load lazily when the card nears the viewport; the kernel's springs
 * land instantly under prefers-reduced-motion.
 */
import { useEffect, useRef } from 'react';

type HairlineFigure = {
  name: string;
  means: string;
  range: [number, number, number];
  mount: (
    host: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string } },
    value: number,
  ) => { set: (value: number) => void; destroy: () => void };
};

declare global {
  interface Window {
    HL?: {
      inject: (root: Document) => void;
      mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
    };
    hairline?: (figure: HairlineFigure) => void;
  }
}

const loadScript = (src: string) =>
  new Promise<void>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded) resolve();
      else {
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => reject(new Error(src)), { once: true });
      }
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener(
      'load',
      () => {
        script.dataset.loaded = '1';
        resolve();
      },
      { once: true },
    );
    script.addEventListener('error', () => reject(new Error(src)), { once: true });
    document.head.appendChild(script);
  });

export default function ApertureFigure() {
  const stageRef = useRef<HTMLDivElement>(null);
  const readRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    let handle: { destroy: () => void } | undefined;
    let cancelled = false;

    const mount = async () => {
      try {
        await loadScript('/hairline/kernel.js');
        if (cancelled || !window.HL) return;
        const HL = window.HL;
        window.hairline = (figure) => {
          if (cancelled || handle) return;
          HL.inject(document);
          stage.setAttribute('data-hairline', figure.name);
          const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true' }, stage);
          let text = '';
          const read = {
            get textContent() {
              return text;
            },
            set textContent(value: string) {
              text = value == null ? '' : String(value);
              if (readRef.current) {
                readRef.current.textContent = text === 'rest' ? 'f/2.9' : text;
              }
            },
          };
          handle = figure.mount({ stage, svg, read }, figure.range[1]);
        };
        await loadScript('/hairline/aperture.js');
      } catch {
        /* figure is decorative; the card reads fine without it */
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          void mount();
        }
      },
      { rootMargin: '240px' },
    );
    observer.observe(stage);

    return () => {
      cancelled = true;
      observer.disconnect();
      handle?.destroy();
    };
  }, []);

  return (
    <figure
      className="aperture-figure"
      aria-label="Interactive camera lens: move your pointer near it and the aperture iris closes toward f/16; move away and it opens to f/1.8."
    >
      <div ref={stageRef} className="aperture-stage" />
      <figcaption className="aperture-readout" aria-hidden="true">
        <span ref={readRef}>f/2.9</span>
        <span className="aperture-hint">pointer near lens = stop down</span>
      </figcaption>
    </figure>
  );
}
