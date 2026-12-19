import { memo } from 'react';
import { SK_GROUPS, BR, PR, TL, SO, CERTS, ACHIEVEMENTS, PROFILE } from './data.js';
import { SOLUTIONS, PROJECT_SOLUTION_MAP } from './solutionsData.js';
import ContactForm from './ContactForm.jsx';
import Testimonials from './Testimonials.jsx';
import Services from './Services.jsx';
import SkillIcon from './SkillIcon.jsx';

const pad = i => String(i + 1).padStart(2, '0');
const open = (onOpen, i, el) => onOpen(i, el.getBoundingClientRect());
const getCover = img => {
  if (!img) return null;
  if (Array.isArray(img)) return typeof img[0] === 'string' ? img[0] : img[0].src;
  return typeof img === 'string' ? img : img.src;
};

const renderIcon = (name) => {
  switch (name) {
    case 'IG':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      );
    case 'WA':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      );
    case 'LI':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      );
    case 'GH':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
        </svg>
      );
    case 'EM':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
          <polyline points="22,6 12,13 2,6"></polyline>
        </svg>
      );
    default:
      return name;
  }
};

function Page({ onOpen, onNavigate }) {
  const goSolution = (e, path) => {
    e.preventDefault();
    e.stopPropagation();
    onNavigate && onNavigate(path);
  };

  return (<>
    <div className="pl" id="pl" aria-hidden="true">
      <div className="pl-hello" id="plHello">hello world</div>
    </div>
    <div className="cur-dot" id="cd"></div><div className="cur-ring" id="cr"><span id="cl"></span></div>
    <div className="glow" id="glow"></div>

    <header className="nav" id="nav">
      <a href="/" className="logo" data-section="top" data-mag data-cur="" aria-label="gcodz Home">
    <img src="/gcodz_nav_logo.png" alt="gcodz" className="logo-img" />
  </a>
      <nav className="links" id="links" aria-label="Primary">
        <i className="pill" id="pill"></i>
        <a href="/about" data-section="about" data-cur="">About</a>
        <a href="/skills" data-section="skills" data-cur="">Skills</a>
        <a href="/work" data-section="work" data-cur="">Work</a>
        <a href="/journey" data-section="journey" data-cur="">Journey</a>
        <a href="/reviews" data-section="reviews" data-cur="">Reviews</a>
        <a href="/services" data-section="services" data-cur="">Services</a>
        <a href="/contact" data-section="contact" data-cur="">Contact</a>
      </nav>
      <div className="nav-actions">
        <a className="cta" href="/contact" data-section="contact" data-mag data-cur="">Let’s talk</a>
      </div>
      <button className="burger" id="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>
    </header>
    <div className="menu" id="menu" aria-hidden="true">
      <a href="/about" data-section="about"><span>About</span></a>
      <a href="/skills" data-section="skills"><span>Skills</span></a>
      <a href="/work" data-section="work"><span>Work</span></a>
      <a href="/journey" data-section="journey"><span>Journey</span></a>
      <a href="/reviews" data-section="reviews"><span>Reviews</span></a>
      <a href="/services" data-section="services"><span>Services</span></a>
      <a href="/contact" data-section="contact"><span>Contact</span></a>
      <a href="/Gijo_George_CV.pdf" download="Gijo_George_CV.pdf" target="_blank" rel="noopener noreferrer" className="menu-cv-link">
        <span>Download CV (PDF) 📄</span>
      </a>
    </div>

    <main>
      <section id="top" className="hero" data-nav="top">
        <div className="hero-bg">
          <div className="hero-profile-wrap">
            <img src="/profilepic.png" alt="Gijo George P" className="hero-profile-img" />
            <div className="hero-profile-gradient"></div>
          </div>
          <div className="gridbg"></div>
          <div className="orb o1"></div>
          <div className="orb o2"></div>
          <div className="orb o3"></div>
          <canvas id="cv"></canvas>
        </div>
        <div>
          <span className="eyebrow" id="eb">Full Stack Developer — UI Designer</span>
          <h1 id="h1" className="grad-wrap">Gijo George P</h1>
          <p className="sub" id="sub">Specializing in MERN stack web applications, high-performance architectures, and intuitive modern interfaces.</p>
          <div className="acts">
            <a className="btn" href="/work" data-section="work" data-mag data-cur="">Explore work</a>
            <a className="ghost cv-hero-btn" href="/Gijo_George_CV.pdf" download="Gijo_George_CV.pdf" target="_blank" rel="noopener noreferrer" data-mag data-cur="PDF">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              <span>Download CV</span>
            </a>
            <a className="ghost-subtle" href="/contact" data-section="contact" data-mag data-cur="">Get in touch</a>
          </div>
        </div>
        <div className="stage" aria-hidden="true">
          <div className="mern-orbit"></div>
          <div className="pw" data-d="28" style={{ right: '12%', top: '10%' }}>
            <div className="mern-node mern-react" style={{ '--fd': '0s' }}>
              <img src="https://img.icons8.com/?id=123603&format=png&size=96" alt="React.js" width="38" height="38" />
              <span>React</span>
            </div>
          </div>
          <div className="pw" data-d="-34" style={{ left: '14%', top: '28%' }}>
            <div className="mern-node mern-mongo" style={{ '--fd': '-1.6s' }}>
              <img src="https://img.icons8.com/?id=bosfpvRzNOG8&format=png&size=96" alt="MongoDB" width="38" height="38" />
              <span>MongoDB</span>
            </div>
          </div>
          <div className="pw" data-d="24" style={{ right: '6%', bottom: '20%' }}>
            <div className="mern-node mern-node-js" style={{ '--fd': '-2.8s' }}>
              <img src="https://img.icons8.com/?id=FQlr_bFSqEdG&format=png&size=96" alt="Node.js" width="38" height="38" />
              <span>Node.js</span>
            </div>
          </div>
          <div className="pw" data-d="-26" style={{ left: '22%', bottom: '12%' }}>
            <div className="mern-node mern-express" style={{ '--fd': '-3.8s' }}>
              <img src="https://img.icons8.com/?id=kg46nzoJrmTR&format=png&size=96" alt="Express.js" width="38" height="38" />
              <span>Express</span>
            </div>
          </div>
        </div>
        <div className="scrollind"><span>SCROLL</span><i></i></div>
      </section>

      <section id="about" className="about" data-bg="#07060f" data-nav="about">
        <div className="stick">
          <svg viewBox="0 0 100 100"><defs><linearGradient id="g1" x1="0" x2="1"><stop offset="0" stopColor="#7c5cff" /><stop offset=".5" stopColor="#00e5ff" /><stop offset="1" stopColor="#ff3d9a" /></linearGradient></defs><circle cx="50" cy="50" r="48" fill="none" stroke="url(#g1)" strokeWidth=".8" strokeDasharray="60 14 6 14" /></svg>
          <div className="avatar" data-tilt>
            <img src="/g_logo.png" alt="GCODZ Logo" className="avatar-logo" />
          </div>
          <i className="deco" style={{ width: 22, height: 22, background: 'var(--c)', right: '6%', top: '10%', filter: 'blur(1px)' }}></i>
          <i className="deco" style={{ width: 14, height: 14, background: 'var(--b)', left: '2%', bottom: '18%', animationDelay: '-2s' }}></i>
        </div>
        <div>
          <span className="eyebrow">01 — About</span>
          <p className="lead" id="lead">Full Stack Developer specializing in the MERN stack with professional experience building scalable, user-focused web applications. Proficient in Next.js, React, Node.js, and modern UI design with a commitment to modern web development standards.</p>
          <div className="stats">
            <div><b data-n="2">0</b><span>Years active</span></div>
            <div><b data-n="11">0</b><span>Projects shipped</span></div>
            <div><b data-n="4" data-suffix="+">0</b><span>Client projects</span></div>
            <div><b data-n="25" data-suffix="+">0</b><span>Skills &amp; tools</span></div>
          </div>
          <div className="about-cv-row">
            <a className="btn cv-about-btn" href="/Gijo_George_CV.pdf" download="Gijo_George_CV.pdf" target="_blank" rel="noopener noreferrer" data-mag data-cur="PDF">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              <span>Download Full Resume (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      <section id="skills" className="skills" data-bg="#050a0e" data-nav="skills">
        <div className="rot" data-speed="14"></div>
        <span className="eyebrow">02 — Skills &amp; Stack</span>
        <h2 className="big" id="sk-h">Tools of the craft</h2>
        <div className="skills-groups" id="badges">
          {SK_GROUPS.map((group, gi) => (
            <div className="skill-group" key={group.title}>
              <span className="skill-group-label">0{gi + 1} / {group.title}</span>
              <div className="badges">
                {group.items.map((s, i) => (
                  <span className="badge" key={s} data-cur="" style={{ '--i': i % 5 }}>
                    <SkillIcon name={s} />
                    <span className="badge-label">{s}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="bars" id="bars">{BR.map(b => <div className="bar-r" key={b[0]}><span>{b[0]}</span><div><b style={{ '--w': b[1] + '%' }}></b></div><span className="mono">{b[1]}%</span></div>)}</div>
      </section>

      <section id="work" className="proj" data-bg="#05060a" data-nav="work">
        <div className="ph">
          <div>
            <span className="eyebrow">03 — Selected Work</span>
            <h2 className="big" id="wk-h">Featured projects</h2>
          </div>
          <div className="ph-side">
            <div className="track-counter" id="trackCounter" aria-label="Project counter">
              <span className="cur-idx" id="curIdx">01</span>
              <span className="sep">/</span>
              <span className="total-idx">{pad(PR.length - 1)}</span>
            </div>
            <div className="track-nav">
              <button type="button" className="nav-btn prev" id="slidePrev" aria-label="Previous project" data-cur="">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
              </button>
              <button type="button" className="nav-btn next" id="slideNext" aria-label="Next project" data-cur="">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
              </button>
            </div>
            <div className="pbar"><b id="pb"></b></div>
          </div>
        </div>

        <div className="track-container" id="trackContainer">
          <button type="button" className="track-arrow track-arrow-prev" id="trackArrowPrev" aria-label="Slide previous project">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button type="button" className="track-arrow track-arrow-next" id="trackArrowNext" aria-label="Slide next project">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>

          <div className="track-wrap" id="trackWrap">
            <div className="track" id="track">
              {PR.map((p, i) => (
                <article className="card" key={p[0]} tabIndex={0} role="button" aria-label={`Open ${p[0]} case study`} data-cur="View" data-i={i}
                  onClick={e => {
                    if (document.body.classList.contains('is-dragging-card')) return;
                    open(onOpen, i, e.currentTarget);
                  }}
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(onOpen, i, e.currentTarget); } }}>
                  <div className="vis">
                    <div className="mask">
                      <div className="art" style={{ '--h1': p[4], '--h2': p[5] }}>
                        {getCover(p[8]) ? (
                          <>
                            <img src={getCover(p[8])} alt={`${p[0]} preview`} className="card-cover-img" loading="lazy" />
                            <div className="art-overlay"></div>
                            <div className="art-badge">{p[0]}</div>
                          </>
                        ) : (
                          <>
                            <span className="bg">{pad(i)}</span>
                            <div className="art-center">
                              <span className="art-sub">{p[1]}</span>
                              <h4 className="art-title">{p[0]}</h4>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="tag" style={{ left: '-1.2rem', top: '12%' }}>{p[3][0]}</span>
                    <span className="tag" style={{ right: '-1rem', top: '46%', animationDelay: '-1.5s' }}>{p[3][1]}</span>
                    <span className="tag" style={{ left: '8%', bottom: '-.9rem', animationDelay: '-3s' }}>{p[3][2]}</span>
                    <div className="shine"></div>
                  </div>
                  <div className="meta">
                    <div className="meta-row">
                      <span className="num">{pad(i)}</span>
                      <span className="cat">{p[1]}</span>
                      {PROJECT_SOLUTION_MAP[p[0]] && (
                        <a
                          href={PROJECT_SOLUTION_MAP[p[0]]}
                          className="card-sol-pill"
                          onClick={(e) => goSolution(e, PROJECT_SOLUTION_MAP[p[0]])}
                          title={`Build a similar ${p[0]} project`}
                        >
                          Build Similar →
                        </a>
                      )}
                      {p[9] ? (
                        <a
                          href={p[9]}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="card-live-pill"
                          onClick={e => e.stopPropagation()}
                          title={`Visit ${p[0]} live website`}
                          aria-label={`Visit ${p[0]} live website`}
                        >
                          <span className="live-ping-dot"></span>
                          <span>Live ↗</span>
                        </a>
                      ) : (
                        <span className="meta-status">{p[7] || 'Internal'}</span>
                      )}
                    </div>
                    <h3 className="card-h3">{p[0]}</h3>
                    <p className="card-p">{p[2]}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="track-hint-bar" id="trackHintBar">
          <div className="track-hint" id="trackHintText">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 16 16 12 12 8"></polyline><line x1="8" y1="12" x2="16" y2="12"></line></svg>
            <span>Scroll down to continue to Journey &bull; Or slide right to view remaining {PR.length - 4} projects</span>
          </div>
          <button type="button" className="slide-cta-pill" id="slideCtaPill" aria-label="Slide to more projects">
            <span>Slide for more</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </section>

      <section id="journey" data-bg="#080610" data-nav="journey">
        <span className="eyebrow">04 — Journey</span>
        <h2 className="big" id="jn-h" style={{ marginBottom: '10vh' }}>Experience &amp; Education</h2>
        <div className="tl" id="tl">
          <div className="tl-line"><div className="tl-fill" id="tf"></div></div>
          {TL.map((t, idx) => (
            <div className="it" key={idx}>
              <span className="yr" data-y={t[0]} data-label={t[3]}>{t[3] || t[0]}</span>
              <h4>{t[1]}</h4>
              <p>{t[2]}</p>
            </div>
          ))}
        </div>

        <div className="creds-wrap">
          {CERTS.map(c => (
            <div className="cred-card" key={c.title}>
              <span className="cred-type">Certification</span>
              <h4>{c.title}</h4>
              <span className="cred-issuer">{c.issuer}</span>
              <p>{c.desc}</p>
            </div>
          ))}
          {ACHIEVEMENTS.map(a => (
            <div className="cred-card" key={a.badge}>
              <span className="cred-type">{a.badge}</span>
              <h4>{a.org}</h4>
              <p>{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />

      <Services />

      <section id="contact" className="contact" data-bg="#0a0510" data-nav="contact">
        <div className="cglow"></div>
        <span className="eyebrow" style={{ position: 'relative' }}>07 — Contact</span>
        <h2 id="ct-h"><span className="grad-wrap">Let’s build something unreal.</span></h2>
        <div className="crow">
          <ContactForm />
          <div className="cinfo">
            <div>
              <span className="cinfo-label">Direct Email</span>
              <a className="mail" href={`mailto:${PROFILE.email}`} data-cur="">{PROFILE.email}</a>
            </div>
            <div>
              <span className="cinfo-label">Direct Phone &amp; WhatsApp</span>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <a className="phone" href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} data-cur="">{PROFILE.phone}</a>
                <a className="wa-pill" href={PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" data-cur="Chat">WhatsApp ↗</a>
              </div>
            </div>
            <div>
              <span className="cinfo-label">Location</span>
              <p className="loc">{PROFILE.address}</p>
            </div>
            <div>
              <span className="cinfo-label">Connect &amp; Socials</span>
              <div className="soc" id="soc">
                {SO.map(s => (
                  <a href={s.url} key={s.name} target="_blank" rel="noopener noreferrer" data-mag data-cur="" aria-label={s.label}>
                    {renderIcon(s.name)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="foot" id="foot">
      <div className="foot-links" aria-label="Solutions">
        {SOLUTIONS.map((s) => (
          <a key={s.slug} href={s.path} onClick={(e) => goSolution(e, s.path)}>
            {s.navLabel}
          </a>
        ))}
        <a href="/services" data-section="services">+ Custom Industry Systems</a>
      </div>
      <div className="foot-brand">
        <img src="/gcodz_nav_logo.png" alt="gcodz" className="foot-logo" loading="lazy" />
      </div>
      <small>© 2026 gcodz — Designed &amp; built with motion in mind.</small>
    </footer>
  </>);
}
export default memo(Page);
