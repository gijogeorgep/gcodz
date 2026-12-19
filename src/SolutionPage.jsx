import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SOLUTIONS, SOLUTION_BY_SLUG } from './solutionsData.js';
import { PROFILE } from './data.js';

function setMetaTag(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Scope',
    desc: 'We map your exact user roles, workflows, payment/integration needs, and budget—with a clear milestone plan.'
  },
  {
    step: '02',
    title: 'Custom Build & UI',
    desc: 'Clean, mobile-first React/Next.js frontend, secure Node.js + MongoDB APIs, and weekly live preview links.'
  },
  {
    step: '03',
    title: 'Launch & Support',
    desc: 'Full deployment with custom domain, SSL, Search Console SEO setup, and ongoing post-launch support.'
  }
];

export default function SolutionPage({ slug, onNavigate }) {
  const sol = SOLUTION_BY_SLUG[slug] || SOLUTIONS[0];
  const [activeTab, setActiveTab] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const dropRef = useRef(null);

  // Reset tab & FAQ when switching between solution pages
  useEffect(() => {
    setActiveTab(0);
    setOpenFaq(0);
    setDropOpen(false);
    setMobileMenu(false);
    window.scrollTo(0, 0);
  }, [sol.slug]);

  // Close dropdown on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  // Update document head SEO & JSON-LD per solution page
  useEffect(() => {
    document.title = sol.seo.title;
    setMetaTag('name', 'description', sol.seo.description);
    setMetaTag('name', 'keywords', sol.seo.keywords);
    setMetaTag('property', 'og:title', sol.seo.title);
    setMetaTag('property', 'og:description', sol.seo.description);
    setMetaTag('property', 'og:url', sol.seo.canonical);
    setMetaTag('property', 'og:image', sol.seo.ogImage);
    setMetaTag('name', 'twitter:title', sol.seo.title);
    setMetaTag('name', 'twitter:description', sol.seo.description);
    setMetaTag('name', 'twitter:image', sol.seo.ogImage);
    setCanonical(sol.seo.canonical);

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: sol.hero.h1,
          description: sol.seo.description,
          url: sol.seo.canonical,
          provider: {
            '@type': 'ProfessionalService',
            name: 'gcodz — Gijo George P',
            url: 'https://www.gcodz.in/',
            email: PROFILE.email,
            telephone: PROFILE.phone
          },
          areaServed: ['Kozhikode', 'Calicut', 'Kochi', 'Kerala', 'India']
        },
        {
          '@type': 'FAQPage',
          mainEntity: sol.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a
            }
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: 'https://www.gcodz.in/'
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'Solutions',
              item: 'https://www.gcodz.in/services'
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: sol.navLabel,
              item: sol.seo.canonical
            }
          ]
        }
      ]
    };

    let script = document.getElementById('solution-jsonld');
    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'solution-jsonld';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);

    return () => {
      const existing = document.getElementById('solution-jsonld');
      if (existing) existing.remove();
    };
  }, [sol]);

  const currentMod = sol.modules[activeTab] || sol.modules[0];

  const handleLink = (e, path) => {
    e.preventDefault();
    setDropOpen(false);
    setMobileMenu(false);
    onNavigate(path);
  };

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="sol-shell">
      {/* Shared-look Navbar */}
      <header className="nav sol-nav">
        <a href="/" className="logo" onClick={(e) => handleLink(e, '/')} aria-label="gcodz Home">
          <img src="/gcodz_nav_logo.png" alt="gcodz" className="logo-img" />
        </a>

        <nav className="links" aria-label="Primary">
          <a href="/" onClick={(e) => handleLink(e, '/')}>Home</a>
          <div className="nav-dd" ref={dropRef}>
            <button
              type="button"
              className="nav-dd-btn act"
              aria-expanded={dropOpen}
              onClick={() => setDropOpen((v) => !v)}
            >
              <span>Solutions</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            {dropOpen && (
              <div className="nav-dd-menu" role="menu">
                {SOLUTIONS.map((s) => (
                  <a
                    key={s.slug}
                    href={s.path}
                    role="menuitem"
                    className={`nav-dd-item${s.slug === sol.slug ? ' is-current' : ''}`}
                    onClick={(e) => handleLink(e, s.path)}
                  >
                    <strong>{s.navLabel}</strong>
                    <span>{s.shortDesc}</span>
                  </a>
                ))}
              </div>
            )}
          </div>
          <a href="/work" onClick={(e) => handleLink(e, '/work')}>Work</a>
          <a href="/reviews" onClick={(e) => handleLink(e, '/reviews')}>Reviews</a>
          <a href="/contact" onClick={(e) => handleLink(e, '/contact')}>Contact</a>
        </nav>

        <div className="nav-actions">
          <a className="cv-btn" href="/Gijo_George_CV.pdf" download="Gijo_George_CV.pdf" target="_blank" rel="noopener noreferrer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
            <span>CV</span>
          </a>
          <a className="cta" href="/contact" onClick={(e) => handleLink(e, '/contact')}>Let’s talk</a>
        </div>

        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={mobileMenu}
          onClick={() => setMobileMenu((v) => !v)}
        >
          <span></span><span></span>
        </button>
      </header>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="sol-mobile-menu">
          <a href="/" onClick={(e) => handleLink(e, '/')}>Home</a>
          <div className="sol-mobile-group">
            <span className="eyebrow" style={{ marginBottom: '.6rem' }}>Solutions</span>
            {SOLUTIONS.map((s) => (
              <a key={s.slug} href={s.path} onClick={(e) => handleLink(e, s.path)}>
                {s.navLabel}
              </a>
            ))}
          </div>
          <a href="/work" onClick={(e) => handleLink(e, '/work')}>Work</a>
          <a href="/contact" onClick={(e) => handleLink(e, '/contact')}>Contact</a>
        </div>
      )}

      <main className="sol-main">
        {/* Breadcrumb */}
        <nav className="sol-crumb" aria-label="Breadcrumb">
          <a href="/" onClick={(e) => handleLink(e, '/')}>Home</a>
          <span>/</span>
          <a href="/services" onClick={(e) => handleLink(e, '/services')}>Solutions</a>
          <span>/</span>
          <span className="sol-crumb-cur">{sol.navLabel}</span>
        </nav>

        {/* 1. Hero */}
        <section className="sol-hero">
          <div className="sol-hero-copy">
            <span className="eyebrow">{sol.hero.eyebrow}</span>
            <h1 className="sol-h1">{sol.hero.h1}</h1>
            <p className="sol-lead">{sol.hero.valueProp}</p>
            <div className="acts">
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                Book a Demo / Get a Quote ↗
              </a>
              <button
                type="button"
                className="ghost"
                onClick={() => scrollToId('sol-modules')}
              >
                View Features
              </button>
              {sol.hero.liveDemoUrl && (
                <a
                  href={sol.hero.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ghost-subtle"
                >
                  {sol.hero.liveDemoLabel} ↗
                </a>
              )}
            </div>
          </div>

          <div className="sol-mockup-card">
            <div className="sol-mockup-bar">
              <i></i><i></i><i></i>
              <span>{sol.hero.mockupCaption}</span>
            </div>
            {sol.hero.mockupImage ? (
              <div className="sol-mockup-img-wrap">
                <img src={sol.hero.mockupImage} alt={sol.hero.h1} />
              </div>
            ) : (
              <div className="sol-mockup-placeholder">
                <span className="eyebrow" style={{ marginBottom: '.6rem' }}>Live Architecture Preview</span>
                <strong>{sol.navLabel}</strong>
                <p>{sol.modules[0].summary}</p>
                <div className="sol-mini-bars">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* 2. Problems Solved / Use Cases */}
        <section className="sol-sec">
          <span className="eyebrow">01 — Why Custom Build</span>
          <h2 className="sol-h2">Problems we solve for your business</h2>
          <div className="sol-prob-grid">
            {sol.problems.map((p, idx) => (
              <motion.article
                key={p.title}
                className="sol-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
              >
                <span className="sv-num">0{idx + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 3. Core Modules & Interactive Preview */}
        <section className="sol-sec" id="sol-modules">
          <span className="eyebrow">02 — Core Modules</span>
          <h2 className="sol-h2">Interactive platform breakdown</h2>

          <div className="sol-tabs" role="tablist" aria-label="Solution modules">
            {sol.modules.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={activeTab === idx}
                className={`sol-tab${activeTab === idx ? ' is-active' : ''}`}
                onClick={() => setActiveTab(idx)}
              >
                {m.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentMod.id}
              className="sol-mod-panel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
            >
              <div className="sol-mod-info">
                <h3>{currentMod.label}</h3>
                <p className="sol-mod-summary">{currentMod.summary}</p>
                <ul className="sol-mod-list">
                  {currentMod.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div className="sol-mod-vis">
                {currentMod.image ? (
                  <div className="sol-mockup-img-wrap">
                    <img src={currentMod.image} alt={currentMod.caption} />
                    <span className="modal-img-caption">{currentMod.caption}</span>
                  </div>
                ) : (
                  <div className="sol-mockup-placeholder">
                    <span className="eyebrow" style={{ marginBottom: '.5rem' }}>{currentMod.label}</span>
                    <strong>{currentMod.caption}</strong>
                    <p>{currentMod.summary}</p>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* 4. Tech Stack & Trust Bar */}
        <section className="sol-sec sol-trust-wrap">
          <span className="eyebrow">03 — Tech Stack &amp; Standards</span>
          <div className="sol-trust-pills">
            {sol.trustStack.map((t) => (
              <span key={t} className="sol-trust-pill">{t}</span>
            ))}
          </div>
        </section>

        {/* 5. 3-Step Delivery Process */}
        <section className="sol-sec">
          <span className="eyebrow">04 — Delivery Process</span>
          <h2 className="sol-h2">From idea to production</h2>
          <div className="sol-proc-grid">
            {PROCESS_STEPS.map((st) => (
              <div key={st.step} className="sol-card">
                <span className="sv-num">{st.step}</span>
                <h3>{st.title}</h3>
                <p>{st.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. FAQ Accordion */}
        <section className="sol-sec">
          <span className="eyebrow">05 — Frequently Asked Questions</span>
          <h2 className="sol-h2">Common questions</h2>
          <div className="sol-faq-list">
            {sol.faqs.map((f, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={f.q} className={`sol-faq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="sol-faq-q"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{f.q}</span>
                    <span className="sol-faq-plus">{isOpen ? '−' : '+'}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <p className="sol-faq-a">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* 7. Bottom CTA Banner */}
        <section className="sol-sec">
          <div className="sv-cta-bar">
            <div className="sv-cta-copy">
              <strong>{sol.cta.title}</strong>
              <span>{sol.cta.subtitle}</span>
            </div>
            <div className="sv-cta-actions">
              <a href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn">
                WhatsApp Quote ↗
              </a>
              <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="ghost">
                Open Contact Form
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer with Internal Solution Links */}
      <footer className="foot sol-foot">
        <div className="foot-links">
          {SOLUTIONS.map((s) => (
            <a key={s.slug} href={s.path} onClick={(e) => handleLink(e, s.path)}>
              {s.navLabel}
            </a>
          ))}
          <a href="/services" onClick={(e) => handleLink(e, '/services')}>
            + Custom Industry Systems
          </a>
        </div>
        <b>gcodz</b>
        <small>© 2026 gcodz — Custom Web Apps &amp; Digital Solutions by Gijo George P.</small>
      </footer>
    </div>
  );
}
