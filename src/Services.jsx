import { motion } from 'framer-motion';
import { SERVICES, CUSTOM_INDUSTRIES, PROFILE } from './data.js';
import { scroller } from './motion.js';

const handleCardMove = (e) => {
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--gx', `${e.clientX - r.left}px`);
  card.style.setProperty('--gy', `${e.clientY - r.top}px`);
};

const scrollToContact = () => {
  const el = document.getElementById('contact');
  if (!el) return;
  scroller.lenis
    ? scroller.lenis.scrollTo(el, { duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) })
    : el.scrollIntoView({ behavior: 'smooth' });
  if (window.location.pathname !== '/contact') {
    history.pushState(null, '', '/contact');
  }
};

export default function Services() {
  return (
    <section
      id="services"
      className="services"
      data-bg="#060812"
      data-nav="services"
      aria-label="Freelance web development services"
    >
      <div className="sv-head">
        <div>
          <span className="eyebrow">06 — Services</span>
          <h2 className="big" id="sv-h">What I can build for you</h2>
        </div>
        <p className="sv-sub">
          From personal portfolios and landing pages to full-scale business &amp; e-commerce platforms — I build custom websites tailored to your exact needs &amp; budget (Kozhikode, Calicut, Kochi, Kerala &amp; worldwide).
        </p>
      </div>

      <div className="sv-grid">
        {SERVICES.map((srv, idx) => (
          <motion.article
            key={srv.num}
            className="sv-card"
            onMouseMove={handleCardMove}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.65,
              delay: (idx % 2) * 0.08 + Math.floor(idx / 2) * 0.08,
              ease: [0.16, 1, 0.3, 1]
            }}
            whileHover={{ y: -5 }}
            data-cur=""
          >
            <div className="sv-card-glow" aria-hidden="true"></div>
            <div className="sv-card-top">
              <span className="sv-num">{srv.num}</span>
              <span className="sv-dot" aria-hidden="true"></span>
            </div>
            <h3 className="sv-title">{srv.title}</h3>
            <p className="sv-desc">{srv.desc}</p>
            <div className="sv-tags">
              {srv.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>

      <div className="sv-industries">
        <span className="sv-ind-label">Industries &amp; Custom Systems Built to Order:</span>
        <div className="sv-ind-pills">
          {CUSTOM_INDUSTRIES.map((ind) => (
            <span key={ind} className="sv-ind-pill">{ind}</span>
          ))}
        </div>
      </div>

      <div className="sv-cta-bar">
        <div className="sv-cta-copy">
          <strong>Need an affordable, custom website or web app?</strong>
          <span>Let’s discuss your idea and get a clear timeline &amp; quote.</span>
        </div>
        <div className="sv-cta-actions">
          <a
            href={PROFILE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            data-mag
            data-cur="Chat"
          >
            WhatsApp Quote ↗
          </a>
          <button
            type="button"
            onClick={scrollToContact}
            className="ghost"
            data-mag
            data-cur=""
          >
            Send Project Inquiry
          </button>
        </div>
      </div>
    </section>
  );
}
