import { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TESTIMONIALS } from './data.js';

const AUTO_DELAY = 6000;
const pad = (i) => String(i + 1).padStart(2, '0');

const handleCardMove = (e) => {
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--gx', `${e.clientX - r.left}px`);
  card.style.setProperty('--gy', `${e.clientY - r.top}px`);
};

const slideVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 72 : -72,
    filter: 'blur(4px)'
  }),
  center: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)'
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -72 : 72,
    filter: 'blur(4px)'
  })
};

export default function Testimonials() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  );
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const onChange = (e) => {
      setIsMobile(e.matches);
      setPage(0);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const perSlide = isMobile ? 1 : 2;
  const slides = useMemo(() => {
    const groups = [];
    for (let i = 0; i < TESTIMONIALS.length; i += perSlide) {
      groups.push(
        TESTIMONIALS.slice(i, i + perSlide).map((item, offset) => ({
          item,
          globalIdx: i + offset
        }))
      );
    }
    return groups;
  }, [perSlide]);

  const totalPages = slides.length;
  const safePage = page % totalPages;

  const handleNext = useCallback(() => {
    setDirection(1);
    setPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  const goToPage = useCallback(
    (idx) => {
      if (idx === safePage) return;
      setDirection(idx > safePage ? 1 : -1);
      setPage(idx);
    },
    [safePage]
  );

  useEffect(() => {
    if (paused || totalPages <= 1) return;
    const timer = setInterval(handleNext, AUTO_DELAY);
    return () => clearInterval(timer);
  }, [paused, safePage, totalPages, handleNext]);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  return (
    <section
      id="reviews"
      className="reviews"
      data-bg="#070512"
      data-nav="reviews"
      aria-label="Client testimonials"
      onKeyDown={handleKeyDown}
    >
      <div className="rv-orb rv-orb-1" aria-hidden="true"></div>
      <div className="rv-orb rv-orb-2" aria-hidden="true"></div>

      <div className="rv-head">
        <div>
          <span className="eyebrow">05 — Testimonials</span>
          <h2 className="big" id="rv-h">Words from clients</h2>
        </div>

        <div className="rv-head-right">
          <div className="rv-summary">
            <div className="rv-stars" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="rv-summary-text">5.0 ({TESTIMONIALS.length} clients)</span>
          </div>

          <div className="rv-controls">
            <div className="track-counter" aria-label="Testimonial slide counter">
              <span className="cur-idx">{pad(safePage)}</span>
              <span className="sep">/</span>
              <span className="total-idx">{pad(totalPages - 1)}</span>
            </div>
            <div className="track-nav">
              <button
                type="button"
                className="nav-btn"
                onClick={handlePrev}
                aria-label="Previous testimonials"
                data-cur=""
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                type="button"
                className="nav-btn"
                onClick={handleNext}
                aria-label="Next testimonials"
                data-cur=""
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        className="rv-carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        <div className="rv-progress" aria-hidden="true">
          <motion.div
            key={`${safePage}-${paused}-${perSlide}`}
            className="rv-progress-fill"
            initial={{ scaleX: 0 }}
            animate={paused ? { scaleX: 0 } : { scaleX: 1 }}
            transition={
              paused
                ? { duration: 0.2 }
                : { duration: AUTO_DELAY / 1000, ease: 'linear' }
            }
          />
        </div>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={`${perSlide}-${safePage}`}
            className="rv-bento"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            {slides[safePage].map(({ item, globalIdx }) => (
              <motion.article
                key={`${item.name}-${globalIdx}`}
                className="rv-card"
                onMouseMove={handleCardMove}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                data-cur=""
              >
                <div className="rv-card-glow" aria-hidden="true"></div>
                <span className="rv-card-qmark" aria-hidden="true">“</span>

                <div className="rv-card-top">
                  <div className="rv-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <span className="rv-card-idx">{pad(globalIdx)}</span>
                </div>

                <blockquote className="rv-card-quote">“{item.quote}”</blockquote>

                <div className="rv-card-author">
                  <div className="rv-card-avatar">
                    <div className="rv-card-avatar-ring" aria-hidden="true"></div>
                    <img
                      src={item.image}
                      alt={`${item.name}, ${item.role} at ${item.company}`}
                      loading="lazy"
                    />
                  </div>
                  <div className="rv-card-meta">
                    <h3 className="rv-card-name">{item.name}</h3>
                    <p className="rv-card-role">
                      <span>{item.role}</span>
                      <span className="rv-meta-sep" aria-hidden="true">•</span>
                      <span className="rv-company">{item.company}</span>
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination dots */}
        <div className="rv-dots" role="tablist" aria-label="Testimonial slides">
          {slides.map((_, idx) => {
            const isActive = idx === safePage;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show slide ${idx + 1} of ${totalPages}`}
                className={`rv-dot-btn${isActive ? ' is-active' : ''}`}
                onClick={() => goToPage(idx)}
                data-cur=""
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
