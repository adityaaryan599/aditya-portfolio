'use client';

import Image from 'next/image';

import {
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Camera,
  ExternalLink,
  Film,
  Instagram,
  Pause,
  Play,
  Scissors,
  Video,
} from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  creativeRoles,
  creativeTools,
  creativeWorks,
  documentary,
} from '@/data/site';

const toolIcons = {
  scissors: Scissors,
  video: Video,
  camera: Camera,
  film: Film,
} as const;

function getPosition(index: number, active: number, total: number) {
  let difference = index - active;
  if (difference > total / 2) difference -= total;
  if (difference < -total / 2) difference += total;
  return difference;
}

export default function CreativeStudio() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [documentaryPlaying, setDocumentaryPlaying] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [carouselInView, setCarouselInView] = useState(false);
  const [documentaryInView, setDocumentaryInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const sectionRef = useRef<HTMLElement | null>(null);
  const showcaseRef = useRef<HTMLDivElement | null>(null);
  const documentaryPlayerRef = useRef<HTMLDivElement | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const documentaryRef = useRef<HTMLVideoElement | null>(null);

  const next = useCallback(() => {
    setActive((current) => (current + 1) % creativeWorks.length);
    setPlaying(true);
  }, []);

  const previous = useCallback(() => {
    setActive(
      (current) =>
        (current - 1 + creativeWorks.length) % creativeWorks.length,
    );
    setPlaying(true);
  }, []);

  const selectVideo = useCallback((index: number) => {
    setActive(index);
    setPlaying(true);
  }, []);

  // Respect reduced-motion: don't autoplay reels for those visitors.
  useEffect(() => {
    if (reduceMotion) setPlaying(false);
  }, [reduceMotion]);

  // Start loading video files only when the section approaches the viewport.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Track whether the carousel / documentary are on screen so off-screen
  // videos can pause instead of playing (and downloading) unseen.
  useEffect(() => {
    const showcase = showcaseRef.current;
    const player = documentaryPlayerRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === showcase) {
            setCarouselInView(entry.isIntersecting);
          }
          if (entry.target === player) {
            setDocumentaryInView(entry.isIntersecting);
          }
        }
      },
      { threshold: 0.2 },
    );
    if (showcase) observer.observe(showcase);
    if (player) observer.observe(player);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibilityChange = () =>
      setTabVisible(document.visibilityState === 'visible');
    onVisibilityChange();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange);
  }, []);

  // Restart the newly selected reel from the beginning.
  useEffect(() => {
    const video = activeVideoRef.current;
    if (video) video.currentTime = 0;
  }, [active]);

  // Play/pause the active reel based on intent + visibility.
  useEffect(() => {
    const video = activeVideoRef.current;
    if (!video) return;
    if (playing && carouselInView && tabVisible && shouldLoad) {
      video.play().catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  }, [active, playing, carouselInView, tabVisible, shouldLoad]);

  // Pause the documentary teaser when it leaves the screen or tab hides.
  useEffect(() => {
    const video = documentaryRef.current;
    if (!video) return;
    if (!documentaryInView || !tabVisible) {
      video.pause();
    }
  }, [documentaryInView, tabVisible]);

  const toggleDocumentary = () => {
    const video = documentaryRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => setDocumentaryPlaying(false));
    } else {
      video.pause();
    }
  };

  /**
   * Keyboard controls scoped to the carousel region only.
   * Keys are ignored when focus is in a form field or on another
   * interactive element, so typing elsewhere on the page (for example
   * in the contact form) is never intercepted.
   */
  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (
      target.closest('input, textarea, select, button, a, [contenteditable]')
    ) {
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      previous();
    } else if (event.key === ' ') {
      event.preventDefault();
      setPlaying((current) => !current);
    }
  };

  const activeVideo = creativeWorks[active];

  return (
    <section
      id="creative"
      className="section-shell section-pad creative-section"
      ref={sectionRef}
    >
      <div className="creative-intro">
        <div className="creative-copy">
          <div className="section-label">
            <span>SCENE 03</span>
            <span aria-hidden="true">/</span>
            <span>media &amp; creative · REC ●</span>
          </div>
          <h2>
            Stories
            <br />
            beyond <span className="gradient-text">code.</span>
          </h2>
          <p className="lede">
            Beyond programming, I explore visual storytelling through
            scripting, shooting, editing, photography, videography and
            digital content creation.
          </p>
          <div className="creative-stats">
            <div>
              <strong>01+</strong>
              <span>year creating</span>
            </div>
            <div>
              <strong>
                {String(creativeWorks.length).padStart(2, '0')}+
              </strong>
              <span>featured reels</span>
            </div>
            <div>
              <strong>01</strong>
              <span>documentary</span>
            </div>
          </div>
        </div>

        <div className="creative-side-note glass-card">
          <Film size={22} aria-hidden="true" />
          <div>
            <strong>From idea to final frame.</strong>
            <p>
              Scripting. Recording. Editing. Designing. Publishing. Every
              frame is another way to tell a story.
            </p>
          </div>
        </div>
      </div>

      <div
        className="creative-showcase"
        ref={showcaseRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Creative reels. Use the left and right arrow keys to change reel, and space to play or pause."
        tabIndex={0}
        onKeyDown={handleCarouselKeyDown}
      >
        <div className="creative-stage">
          {creativeWorks.map((video, index) => {
            const position = getPosition(
              index,
              active,
              creativeWorks.length,
            );
            const isActive = position === 0;
            if (Math.abs(position) > 2) return null;

            let x = 0;
            let scale = 1;
            let opacity = 1;
            let rotateY = 0;
            let zIndex = 10;
            if (position === -1) {
              x = -330;
              scale = 0.78;
              opacity = 0.72;
              rotateY = 13;
              zIndex = 6;
            }
            if (position === 1) {
              x = 330;
              scale = 0.78;
              opacity = 0.72;
              rotateY = -13;
              zIndex = 6;
            }
            if (position === -2) {
              x = -510;
              scale = 0.58;
              opacity = 0.3;
              rotateY = 18;
              zIndex = 3;
            }
            if (position === 2) {
              x = 510;
              scale = 0.58;
              opacity = 0.3;
              rotateY = -18;
              zIndex = 3;
            }

            return (
              <motion.div
                key={video.id}
                className={`creative-card ${
                  isActive ? 'creative-card-active' : ''
                }`}
                animate={{ x, scale, opacity, rotateY }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 260, damping: 25 }
                }
                style={{ zIndex }}
                aria-hidden={!isActive}
              >
                <div
                  className={
                    isActive
                      ? 'creative-active-frame'
                      : 'creative-video-frame'
                  }
                >
                  <video
                    ref={isActive ? activeVideoRef : undefined}
                    src={shouldLoad ? video.src : undefined}
                    poster={video.poster}
                    muted
                    loop
                    playsInline
                    preload={isActive ? 'metadata' : 'none'}
                    className={
                      isActive
                        ? 'creative-main-video'
                        : 'creative-side-video'
                    }
                    aria-label={`${video.title}: ${video.description}`}
                    onPlay={() => {
                      if (isActive) setPlaying(true);
                    }}
                  />

                  {!isActive && (
                    <>
                      <div
                        className="creative-mini-overlay"
                        aria-hidden="true"
                      >
                        <div className="creative-mini-play">
                          <Play size={18} fill="currentColor" />
                        </div>
                      </div>
                      <button
                        type="button"
                        className="creative-card-select"
                        onClick={() => selectVideo(index)}
                        aria-label={`Show ${video.title}`}
                        tabIndex={-1}
                      />
                    </>
                  )}

                  {isActive && (
                    <>
                      <div
                        className="creative-video-shade"
                        aria-hidden="true"
                      />
                      <div className="creative-active-top">
                        <span>{video.category}</span>
                        <span className="creative-duration">{video.duration}</span>
                        <span>
                          {String(video.id).padStart(2, '0')} /{' '}
                          {String(creativeWorks.length).padStart(2, '0')}
                        </span>
                      </div>
                      <button
                        type="button"
                        className={`creative-play-button ${
                          playing ? '' : 'is-paused'
                        }`}
                        onClick={() =>
                          setPlaying((current) => !current)
                        }
                        aria-label={playing ? 'Pause video' : 'Play video'}
                        aria-pressed={playing}
                      >
                        {playing ? (
                          <Pause size={25} aria-hidden="true" />
                        ) : (
                          <Play
                            size={25}
                            fill="currentColor"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                      <div className="creative-active-bottom">
                        <div>
                          <small>{video.category}</small>
                          <h3>{video.title}</h3>
                        </div>
                        <a
                          className="creative-instagram-link"
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${video.title} on Instagram`}
                        >
                          <Instagram size={18} aria-hidden="true" />
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        <button
          type="button"
          className="creative-arrow creative-arrow-left"
          onClick={previous}
          aria-label="Previous video"
        >
          <ArrowLeft size={21} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="creative-arrow creative-arrow-right"
          onClick={next}
          aria-label="Next video"
        >
          <ArrowRight size={21} aria-hidden="true" />
        </button>
      </div>

      <div className="creative-info-row">
        <div className="creative-info">
          <span className="creative-info-index">
            {String(active + 1).padStart(2, '0')}
          </span>
          <div>
            <small>{activeVideo.category}</small>
            <h3>{activeVideo.title}</h3>
            <p className="creative-info-description">
              {activeVideo.description}
            </p>
          </div>
        </div>
        <a
          href={activeVideo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-btn"
        >
          Watch on Instagram
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      </div>

      <div className="creative-dots">
        {creativeWorks.map((video, index) => (
          <button
            type="button"
            key={video.id}
            className={`creative-dot ${active === index ? 'active' : ''}`}
            onClick={() => selectVideo(index)}
            aria-label={`Go to video ${index + 1}: ${video.title}`}
            aria-current={active === index ? 'true' : undefined}
          />
        ))}
      </div>

      <div className="documentary-section">
        <div className="documentary-header">
          <div>
            <div className="documentary-kicker">FEATURED WORKS · 08</div>
            <h3>
              Stories worth <span>remembering.</span>
            </h3>
            <p>{documentary.description}</p>
          </div>
          <div className="documentary-duration">
            <strong>03</strong>
            <span>FEATURED FILMS</span>
          </div>
        </div>

        <div className="documentary-player" ref={documentaryPlayerRef}>
          <video
            ref={documentaryRef}
            src={shouldLoad ? documentary.teaser : undefined}
            poster={documentary.thumbnail}
            muted
            playsInline
            preload="none"
            className="documentary-video"
            aria-label={`${documentary.title} teaser`}
            onPlay={() => setDocumentaryPlaying(true)}
            onPause={() => setDocumentaryPlaying(false)}
          />
          <div className="documentary-overlay" aria-hidden="true" />
          {!documentaryPlaying && (
            <button
              type="button"
              className="documentary-play"
              onClick={toggleDocumentary}
              aria-label="Play documentary teaser"
            >
              <Play size={32} fill="currentColor" aria-hidden="true" />
            </button>
          )}
          {documentaryPlaying && (
            <button
              type="button"
              className="documentary-pause"
              onClick={toggleDocumentary}
              aria-label="Pause documentary teaser"
            >
              <Pause size={22} aria-hidden="true" />
            </button>
          )}
          <div className="documentary-top">
            <span>{documentary.category}</span>
            <span>16 : 09</span>
          </div>
          <div className="documentary-bottom">
            <div>
              <small>13 MIN DOCUMENTARY</small>
              <h4>{documentary.title}</h4>
            </div>
            <a
              href={documentary.url}
              target="_blank"
              rel="noopener noreferrer"
              className="documentary-instagram"
            >
              <Instagram size={18} aria-hidden="true" />
              <span>View original</span>
            </a>
          </div>
        </div>

        <div className="documentary-note">
          <span>TEASER</span>
          <p>
            This portfolio preview uses a short teaser. The complete
            13-minute documentary can be opened from the original post.
          </p>
          <a
            href={documentary.url}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            Watch full documentary
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="youtube-grid">
        {[
          {
            id: 'T5uKIdIxwEg',
            title: 'Campus Tour || GEC Khagaria || BEU Patna || DSTTE Bihar',
            label: 'DOCUMENTARY · YOUTUBE',
          },
          {
            id: '03UKl9Tx-Fs',
            title:
              'Introducing TRIKSHA - Photography and Social Media Club - GEC Khagaria (BEU-Patna)',
            label: 'CLUB INTRO FILM · YOUTUBE',
          },
        ].map((video) => (
          <article className="youtube-card" key={video.id}>
            <div className="youtube-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="youtube-meta">
              <span>{video.label}</span>
              <h4>{video.title}</h4>
            </div>
          </article>
        ))}
      </div>

      <div className="photo-strip">
        <figure>
          <Image
            src="/images/aditya-flags-wide.jpg"
            alt="Aditya Prasad leaning on a railing under colourful prayer flags"
            width={1100}
            height={825}
            sizes="(max-width: 800px) 100vw, 560px"
          />
          <figcaption>BEHIND THE FRAMES · 01</figcaption>
        </figure>
        <figure>
          <Image
            src="/images/aditya-flags-profile.jpg"
            alt="Aditya Prasad looking over green hills and prayer flags"
            width={1100}
            height={618}
            sizes="(max-width: 800px) 100vw, 560px"
          />
          <figcaption>BEHIND THE FRAMES · 02</figcaption>
        </figure>
      </div>

      <div className="creative-lower-grid">
        <div className="creative-club glass-card">
          <div className="creative-club-icon">
            <Camera size={22} aria-hidden="true" />
          </div>
          <div>
            <div className="creative-kicker">PHOTOGRAPHY & SOCIAL MEDIA CLUB</div>
            <h3>TRIKSHA</h3>
            <p>
              Managing and contributing to the college photography and
              videography ecosystem — covering events, creating reels,
              documenting campus life, and turning moments into stories.
            </p>
            <div className="creative-tags">
              {creativeRoles.map((role) => (
                <span key={role}>{role}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="creative-toolkit glass-card">
          <div className="creative-kicker">CREATIVE TOOLKIT</div>
          <div className="creative-tools">
            {creativeTools.map((tool) => {
              const Icon = toolIcons[tool.icon];
              return (
                <div className="creative-tool" key={tool.name}>
                  <Icon size={18} aria-hidden="true" />
                  <div>
                    <strong>{tool.name}</strong>
                    <span>{tool.type}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
