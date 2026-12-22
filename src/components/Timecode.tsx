'use client';

import { useEffect, useState } from 'react';

/**
 * Signature detail: a film timecode that runs as you scroll,
 * mapping page progress to a 60-second reel at 24fps.
 */
export default function Timecode() {
  const [label, setLabel] = useState('00:00:00:00');

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      const totalFrames = Math.round(progress * 60 * 24);
      const frames = totalFrames % 24;
      const seconds = Math.floor(totalFrames / 24) % 60;
      const minutes = Math.floor(totalFrames / (24 * 60));
      const pad = (n: number) => String(n).padStart(2, '0');
      setLabel(`00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="scroll-timecode" aria-hidden="true">
      <span className="vf-rec" />
      {label}
    </div>
  );
}
