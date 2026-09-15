'use client';

import { useEffect, useRef, useState } from 'react';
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
import { motion } from 'framer-motion';

type CreativeVideo = {
  id: number;
  title: string;
  category: string;
  src: string;
  thumbnail: string;
  instagram: string;
};

const videos: CreativeVideo[] = [
  {
    id: 1,
    title: 'Creative Reel 01',
    category: 'REEL',
    src: '/videos/reel-01.mp4',
    thumbnail: '/videos/reel-01.jpg',
    instagram:
      'https://www.instagram.com/reel/DT1tlsdAS5b/?stkn=emY5czR1Zm41ajh3',
  },
  {
    id: 2,
    title: 'Creative Reel 02',
    category: 'REEL',
    src: '/videos/reel-02.mp4',
    thumbnail: '/videos/reel-02.jpg',
    instagram:
      'https://www.instagram.com/reel/DctYvmMJmVW/?stkn=bnJ0NGtybmNjcGds',
  },
  {
    id: 3,
    title: 'Creative Reel 03',
    category: 'REEL',
    src: '/videos/reel-03.mp4',
    thumbnail: '/videos/reel-03.jpg',
    instagram:
      'https://www.instagram.com/reel/DcbhqU8JvsB/?stkn=MW9xc2N3bHJqM3Bhdw==',
  },
  {
    id: 4,
    title: 'Creative Reel 04',
    category: 'REEL',
    src: '/videos/reel-04.mp4',
    thumbnail: '/videos/reel-04.jpg',
    instagram:
      'https://www.instagram.com/reel/DbsYTUVipPa/?stkn=MjIwZGxhd2Q2dQ==',
  },
  {
    id: 5,
    title: 'Creative Reel 05',
    category: 'REEL',
    src: '/videos/reel-05.mp4',
    thumbnail: '/videos/reel-05.jpg',
    instagram:
      'https://www.instagram.com/reel/DWQIpO8iSd2/?stkn=MTNmYTcyMjRmbWR0cQ==',
  },
  {
    id: 6,
    title: 'Creative Reel 06',
    category: 'REEL',
    src: '/videos/reel-06.mp4',
    thumbnail: '/videos/reel-06.jpg',
    instagram:
      'https://www.instagram.com/reel/DTV39OBDTPZ/?stkn=MWNlZ2IyeGgycGZpeA==',
  },
  {
    id: 7,
    title: 'Creative Reel 07',
    category: 'REEL',
    src: '/videos/reel-07.mp4',
    thumbnail: '/videos/reel-07.jpg',
    instagram:
      'https://www.instagram.com/reel/Daivd44uE1x/?stkn=MWJzYjJjNmZjMTc2cg==',
  },
];

const documentary = {
  title: 'College Documentary',
  category: 'FEATURED DOCUMENTARY',
  teaser: '/videos/documentary-teaser.mp4',
  thumbnail: '/videos/documentary-thumbnail.jpg',
  instagram:
    'https://www.instagram.com/reel/DYh3AB7v5ch/?stkn=MXFnZWgzbnh6Y2x6YQ==',
};

function getPosition(
  index: number,
  active: number,
  total: number
) {
  let difference = index - active;

  if (difference > total / 2) {
    difference -= total;
  }

  if (difference < -total / 2) {
    difference += total;
  }

  return difference;
}

export default function CreativeStudio() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [documentaryPlaying, setDocumentaryPlaying] =
    useState(false);

  const activeVideoRef =
    useRef<HTMLVideoElement | null>(null);

  const documentaryRef =
    useRef<HTMLVideoElement | null>(null);

  const next = () => {
    setActive((current) => (current + 1) % videos.length);
    setPlaying(true);
  };

  const previous = () => {
    setActive(
      (current) =>
        (current - 1 + videos.length) % videos.length
    );
    setPlaying(true);
  };

  const selectVideo = (index: number) => {
    setActive(index);
    setPlaying(true);
  };

  const toggleDocumentary = () => {
    const video = documentaryRef.current;

    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setDocumentaryPlaying(true);
    } else {
      video.pause();
      setDocumentaryPlaying(false);
    }
  };

  useEffect(() => {
    const video = activeVideoRef.current;

    if (!video) return;

    video.currentTime = 0;

    if (playing) {
      video.play().catch(() => {
        setPlaying(false);
      });
    } else {
      video.pause();
    }
  }, [active, playing]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        next();
      }

      if (event.key === 'ArrowLeft') {
        previous();
      }

      if (
        event.key === ' ' &&
        document.activeElement?.tagName !== 'BUTTON'
      ) {
        event.preventDefault();
        setPlaying((current) => !current);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener(
        'keydown',
        handleKeyDown
      );
    };
  }, []);

  const activeVideo = videos[active];

  return (
    <section
      id="creative"
      className="section-shell section-pad creative-section"
    >
      {/* =====================================================
          CREATIVE INTRO
          ===================================================== */}

      <div className="creative-intro">
        <div className="creative-copy">
          <div className="section-label">
            <span>05</span>
            <span>/</span>
            <span>media & creative</span>
          </div>

          <h2>
            Stories
            <br />
            beyond{' '}
            <span className="gradient-text">
              code.
            </span>
          </h2>

          <p className="lede">
            Beyond programming, I explore visual storytelling
            through scripting, shooting, editing, photography,
            videography and digital content creation.
          </p>

          <div className="creative-stats">
            <div>
              <strong>01+</strong>
              <span>year creating</span>
            </div>

            <div>
              <strong>07+</strong>
              <span>featured reels</span>
            </div>

            <div>
              <strong>01</strong>
              <span>documentary</span>
            </div>
          </div>
        </div>

        <div className="creative-side-note glass-card">
          <Film size={22} />

          <div>
            <strong>
              From idea to final frame.
            </strong>

            <p>
              Scripting. Recording. Editing. Designing.
              Publishing. Every frame is another way to tell
              a story.
            </p>
          </div>
        </div>
      </div>

      {/* =====================================================
          REEL CAROUSEL
          ===================================================== */}

      <div className="creative-showcase">
        <div className="creative-stage">
          {videos.map((video, index) => {
            const position = getPosition(
              index,
              active,
              videos.length
            );

            const isActive = position === 0;

            if (Math.abs(position) > 2) {
              return null;
            }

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
              <motion.button
                key={video.id}
                className={`creative-card ${
                  isActive
                    ? 'creative-card-active'
                    : ''
                }`}
                animate={{
                  x,
                  scale,
                  opacity,
                  rotateY,
                }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 25,
                }}
                style={{ zIndex }}
                onClick={() => selectVideo(index)}
                aria-label={`Show ${video.title}`}
              >
                <div
                  className={
                    isActive
                      ? 'creative-active-frame'
                      : 'creative-video-frame'
                  }
                >
                  <video
                    ref={
                      isActive
                        ? activeVideoRef
                        : undefined
                    }
                    src={video.src}
                    poster={video.thumbnail}
                    muted
                    loop
                    playsInline
                    autoPlay={
                      isActive && playing
                    }
                    preload={
                      isActive
                        ? 'auto'
                        : 'metadata'
                    }
                    className={
                      isActive
                        ? 'creative-main-video'
                        : 'creative-side-video'
                    }
                    onPlay={() => {
                      if (isActive) {
                        setPlaying(true);
                      }
                    }}
                    onPause={() => {
                      if (isActive) {
                        setPlaying(false);
                      }
                    }}
                  />

                  {!isActive && (
                    <div className="creative-mini-overlay">
                      <div className="creative-mini-play">
                        <Play
                          size={18}
                          fill="currentColor"
                        />
                      </div>
                    </div>
                  )}

                  {isActive && (
                    <>
                      <div className="creative-video-shade" />

                      <div className="creative-active-top">
                        <span>
                          {video.category}
                        </span>

                        <span>
                          {String(video.id).padStart(
                            2,
                            '0'
                          )}{' '}
                          / 07
                        </span>
                      </div>

                      <button
                        className="creative-play-button"
                        onClick={(event) => {
                          event.stopPropagation();

                          setPlaying(
                            (current) => !current
                          );
                        }}
                        aria-label={
                          playing
                            ? 'Pause video'
                            : 'Play video'
                        }
                      >
                        {playing ? (
                          <Pause size={25} />
                        ) : (
                          <Play
                            size={25}
                            fill="currentColor"
                          />
                        )}
                      </button>

                      <div className="creative-active-bottom">
                        <div>
                          <small>
                            {video.category}
                          </small>

                          <h3>{video.title}</h3>
                        </div>

                        <a
                          className="creative-instagram-link"
                          href={video.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(event) =>
                            event.stopPropagation()
                          }
                          aria-label="Open on Instagram"
                        >
                          <Instagram size={18} />
                        </a>
                      </div>
                    </>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        <button
          className="creative-arrow creative-arrow-left"
          onClick={previous}
          aria-label="Previous video"
        >
          <ArrowLeft size={21} />
        </button>

        <button
          className="creative-arrow creative-arrow-right"
          onClick={next}
          aria-label="Next video"
        >
          <ArrowRight size={21} />
        </button>
      </div>

      {/* =====================================================
          REEL INFO
          ===================================================== */}

      <div className="creative-info-row">
        <div className="creative-info">
          <span className="creative-info-index">
            {String(active + 1).padStart(2, '0')}
          </span>

          <div>
            <small>
              {activeVideo.category}
            </small>

            <h3>{activeVideo.title}</h3>
          </div>
        </div>

        <a
          href={activeVideo.instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="secondary-btn"
        >
          Watch on Instagram
          <ExternalLink size={15} />
        </a>
      </div>

      <div className="creative-dots">
        {videos.map((video, index) => (
          <button
            key={video.id}
            className={`creative-dot ${
              active === index ? 'active' : ''
            }`}
            onClick={() => selectVideo(index)}
            aria-label={`Go to video ${
              index + 1
            }`}
          />
        ))}
      </div>

      {/* =====================================================
          FEATURED DOCUMENTARY
          ===================================================== */}

      <div className="documentary-section">
        <div className="documentary-header">
          <div>
            <div className="documentary-kicker">
              FEATURED WORK · 08
            </div>

            <h3>
              A story worth
              <span> remembering.</span>
            </h3>

            <p>
              A 13-minute horizontal documentary capturing
              campus, people, moments and the story behind
              Government Engineering College, Khagaria.
            </p>
          </div>

          <div className="documentary-duration">
            <strong>13:00</strong>
            <span>FULL DOCUMENTARY</span>
          </div>
        </div>

        <div className="documentary-player">
          <video
            ref={documentaryRef}
            src={documentary.teaser}
            poster={documentary.thumbnail}
            muted
            playsInline
            preload="metadata"
            className="documentary-video"
            onPlay={() =>
              setDocumentaryPlaying(true)
            }
            onPause={() =>
              setDocumentaryPlaying(false)
            }
          />

          <div className="documentary-overlay" />

          {!documentaryPlaying && (
            <button
              className="documentary-play"
              onClick={toggleDocumentary}
              aria-label="Play documentary teaser"
            >
              <Play
                size={32}
                fill="currentColor"
              />
            </button>
          )}

          {documentaryPlaying && (
            <button
              className="documentary-pause"
              onClick={toggleDocumentary}
              aria-label="Pause documentary teaser"
            >
              <Pause size={22} />
            </button>
          )}

          <div className="documentary-top">
            <span>
              {documentary.category}
            </span>

            <span>16 : 09</span>
          </div>

          <div className="documentary-bottom">
            <div>
              <small>13 MIN DOCUMENTARY</small>
              <h4>{documentary.title}</h4>
            </div>

            <a
              href={documentary.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="documentary-instagram"
            >
              <Instagram size={18} />
              View original
            </a>
          </div>
        </div>

        <div className="documentary-note">
          <span>
            TEASER
          </span>

          <p>
            This portfolio preview uses a short teaser.
            The complete 13-minute documentary can be opened
            from the original post.
          </p>

          <a
            href={documentary.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="secondary-btn"
          >
            Watch full documentary
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {/* =====================================================
          CREATIVE PROFILE
          ===================================================== */}

      <div className="creative-lower-grid">
        <div className="creative-club glass-card">
          <div className="creative-club-icon">
            <Camera size={22} />
          </div>

          <div>
            <div className="creative-kicker">
              CAMPUS · CREATIVE · TEAM
            </div>

            <h3>
              Photography & Videography Club
            </h3>

            <p>
              Managing and contributing to the college
              photography and videography ecosystem — covering
              events, creating reels, documenting campus life,
              and turning moments into stories.
            </p>

            <div className="creative-tags">
              <span>Photography</span>
              <span>Videography</span>
              <span>Editing</span>
              <span>Scripting</span>
              <span>Content creation</span>
              <span>Team management</span>
              <span>Event coverage</span>
            </div>
          </div>
        </div>

        <div className="creative-toolkit glass-card">
          <div className="creative-kicker">
            CREATIVE TOOLKIT
          </div>

          <div className="creative-tools">
            <div className="creative-tool">
              <Scissors size={18} />

              <div>
                <strong>CapCut</strong>
                <span>Video editing</span>
              </div>
            </div>

            <div className="creative-tool">
              <Video size={18} />

              <div>
                <strong>DaVinci Resolve</strong>
                <span>Currently learning</span>
              </div>
            </div>

            <div className="creative-tool">
              <Camera size={18} />

              <div>
                <strong>Canva</strong>
                <span>Design & posters</span>
              </div>
            </div>

            <div className="creative-tool">
              <Film size={18} />

              <div>
                <strong>PicsArt</strong>
                <span>Visual design</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}