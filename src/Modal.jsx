import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PR } from './data.js';
import { scroller } from './motion.js';

const clip = r => `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px round 22px)`;
const OPEN = 'inset(0px 0px 0px 0px round 0px)';
const EASE = [0.87, 0, 0.13, 1];
const item = { hidden: { y: 60, opacity: 0 }, show: { y: 0, opacity: 1, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } } };
const list = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.45 } } };

const getImages = img => {
  if (!img) return [];
  const arr = Array.isArray(img) ? img : [img];
  return arr.map((item, idx) =>
    typeof item === 'string'
      ? { src: item, caption: idx === 0 ? 'Platform Overview' : 'Application Interface' }
      : item
  );
};

export default function Modal({ data, onClose }) {
  useEffect(() => {
    if (!data) return;
    scroller.lenis && scroller.lenis.stop();
    const k = e => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => { scroller.lenis && scroller.lenis.start(); removeEventListener('keydown', k); };
  }, [data, onClose]);

  const p = data && PR[data.i];
  const n = data && String(data.i + 1).padStart(2, '0');
  const features = p && p[6];
  const status = p && p[7];
  const liveUrl = p && p[9];

  return (
    <AnimatePresence>
      {data && (
        <motion.div key="modal" className="modal" role="dialog" aria-modal="true" style={{ display: 'block' }}
          initial={{ clipPath: clip(data.rect) }} animate={{ clipPath: OPEN }} exit={{ clipPath: clip(data.rect) }}
          transition={{ duration: 1, ease: EASE }} data-lenis-prevent>
          <motion.div variants={list} initial="hidden" animate="show" style={{ maxWidth: 840, margin: '0 auto' }}>
            <motion.div variants={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span className="eyebrow" style={{ margin: 0 }}>Case study {n} — {p[1]}</span>
              {status && <span className="status-badge">{status}</span>}
              {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="status-badge status-live" title="Open live website in new tab">
                  <span className="live-ping-dot"></span>
                  <span>Live Preview ↗</span>
                </a>
              )}
            </motion.div>
            <motion.h3 variants={item}>{p[0]}</motion.h3>
            {getImages(p[8]).length > 0 && (
              <motion.div variants={item} className="modal-gallery">
                {getImages(p[8]).map((imgObj, idx) => (
                  <div key={idx} className="modal-cover-wrap">
                    <img src={imgObj.src} alt={`${p[0]} preview ${idx + 1}`} className="modal-cover-img" />
                    <span className="modal-img-caption">{imgObj.caption}</span>
                  </div>
                ))}
              </motion.div>
            )}
            <motion.p variants={item}>{p[2]}</motion.p>
            <motion.div variants={item} className="tg">{p[3].map(t => <span key={t}>{t}</span>)}</motion.div>
            {features && features.length > 0 && (
              <motion.div variants={item} className="modal-highlights">
                <h4>Key Features &amp; Technical Highlights</h4>
                <ul>
                  {features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              </motion.div>
            )}
            <motion.div variants={item} style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {liveUrl ? (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-live" style={{ padding: '.8rem 1.9rem', fontSize: '.95rem', display: 'inline-flex', alignItems: 'center', gap: '.6rem' }}>
                  <span>Visit Live Website</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <line x1="10" y1="14" x2="21" y2="3"></line>
                  </svg>
                </a>
              ) : (
                <span className="private-badge">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                  <span>{status === 'GitHub' ? 'Code on GitHub' : 'Internal / Client Confidential'}</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  const el = document.getElementById('contact');
                  if (el) {
                    scroller.lenis ? scroller.lenis.scrollTo(el, { duration: 1.6, easing: t => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView({ behavior: 'smooth' });
                  }
                  if (window.location.pathname !== '/contact') {
                    history.pushState(null, '', '/contact');
                  }
                }}
                className="btn"
                style={{ padding: '.8rem 1.8rem', fontSize: '.92rem' }}
              >
                Discuss this project
              </button>
              <button onClick={onClose} className="ghost" style={{ padding: '.8rem 1.6rem', fontSize: '.92rem' }}>
                Close case study
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
      {data && (
        <motion.button key="close" className="x" style={{ display: 'block' }} aria-label="Close project" onClick={onClose} autoFocus
          initial={{ scale: 0 }} animate={{ scale: 1, transition: { delay: 0.6, duration: 0.6, ease: [0.16, 1, 0.3, 1] } }} exit={{ scale: 0 }}>✕</motion.button>
      )}
    </AnimatePresence>
  );
}
