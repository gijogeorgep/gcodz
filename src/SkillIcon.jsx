// Lightweight inline SVG marks for skill pill watermarks
const ICONS = {
  'React.js': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="10" ry="4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
    </svg>
  ),
  'Next.js': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M9 16V8l7.5 10" />
      <path d="M15 8v4.5" />
    </svg>
  ),
  'JavaScript (ES6+)': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M10.5 10.5v4.2a1.8 1.8 0 0 1-3 .8" />
      <path d="M17.2 11a1.7 1.7 0 0 0-3 .5c0 1.6 3.2 1.2 3.2 3a1.8 1.8 0 0 1-3.3.8" />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M7.5 10.5h4.5M9.75 10.5v6" />
      <path d="M17.2 11a1.7 1.7 0 0 0-3 .5c0 1.6 3.2 1.2 3.2 3a1.8 1.8 0 0 1-3.3.8" />
    </svg>
  ),
  'Tailwind CSS': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 10c1-3 3.2-4 6-3 1.7.6 2.3 2.3 4 2.6 1.5.3 2.7-.3 3.5-1.6" />
      <path d="M3.5 16c1-3 3.2-4 6-3 1.7.6 2.3 2.3 4 2.6 1.5.3 2.7-.3 3.5-1.6" />
    </svg>
  ),
  'Shadcn UI': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M19 5L5 19" />
      <path d="M19 13l-6 6" />
    </svg>
  ),
  Redux: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
      <path d="M15.5 8.5a4.5 4.5 0 0 0-7.5 3" />
      <path d="M8.5 15.5a4.5 4.5 0 0 0 7.5-3" />
      <circle cx="12" cy="6" r="1.5" fill="currentColor" />
      <circle cx="7" cy="16" r="1.5" fill="currentColor" />
      <circle cx="17" cy="16" r="1.5" fill="currentColor" />
    </svg>
  ),
  Zustand: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="7" r="2.2" />
      <circle cx="16.5" cy="7" r="2.2" />
      <circle cx="12" cy="13.5" r="6" />
      <circle cx="10" cy="12.5" r=".8" fill="currentColor" />
      <circle cx="14" cy="12.5" r=".8" fill="currentColor" />
      <path d="M10.5 15.5h3" />
    </svg>
  ),
  'Figma (UI/UX)': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" />
      <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" />
      <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" />
      <circle cx="15" cy="12" r="3" />
      <path d="M9 15h3v3a3 3 0 1 1-3-3z" />
    </svg>
  ),
  'Framer Motion': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M5 4h14l-7 7h7v7l-7-7-7 7V11l7-7H5z" />
    </svg>
  ),
  GSAP: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M13 3L5 14h6l-1 7 9-11h-6l0-7z" />
    </svg>
  ),
  'Node.js': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <polygon points="12 2.5 20.5 7.2 20.5 16.8 12 21.5 3.5 16.8 3.5 7.2" />
      <path d="M9.5 14.5v-5l5 5v-5" strokeLinecap="round" />
    </svg>
  ),
  'Express.js': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9h6M4 12h4.5M4 15h6" />
      <path d="M13 9l6 6M19 9l-6 6" />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2.5c3.8 4.2 5.2 7.8 5.2 11.2 0 3.3-2.2 5.5-5.2 6.8-3-1.3-5.2-3.5-5.2-6.8 0-3.4 1.4-7 5.2-11.2z" />
      <path d="M12 8v13.5" />
    </svg>
  ),
  Mongoose: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="6" rx="7" ry="2.8" />
      <path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" />
      <path d="M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6" />
    </svg>
  ),
  SQL: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
      <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13" />
      <path d="M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
    </svg>
  ),
  Firebase: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
      <path d="M5.5 18L8 4l4 6.5L15.5 6l3 12L12 21.5 5.5 18z" />
    </svg>
  ),
  'RESTful APIs': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 7l-4 5 4 5" />
      <path d="M16 7l4 5-4 5" />
      <path d="M13.5 5.5l-3 13" />
    </svg>
  ),
  'JWT Auth': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 9.8C8 19.2 5 15.5 5 11V6l7-3z" />
      <path d="M9.5 12l1.8 1.8 3.5-3.6" />
    </svg>
  ),
  'Payment Gateways (Razorpay / Cashfree)': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="M3 10h18" />
      <path d="M7 14.5h4" />
    </svg>
  ),
  Cloudinary: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 18h10a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7 9.5 4.2 4.2 0 0 0 7 18z" />
    </svg>
  ),
  Nodemailer: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  'Git & GitHub': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="2" />
      <circle cx="18" cy="8" r="2" />
      <circle cx="6" cy="18" r="2" />
      <path d="M6 8v8" />
      <path d="M18 10a5 5 0 0 1-5 5H6" />
    </svg>
  ),
  Vercel: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <polygon points="12 4 21 19 3 19" />
    </svg>
  ),
  'SEO Optimization': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10.5" cy="10.5" r="6" />
      <path d="M15 15l5 5" />
      <path d="M8 10.5l1.8 1.8 3.2-3.3" />
    </svg>
  )
};

export default function SkillIcon({ name }) {
  return <span className="badge-wm" aria-hidden="true">{ICONS[name] || null}</span>;
}
