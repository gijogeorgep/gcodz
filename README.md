# GCODZ Portfolio (React + Vite)

Cinematic portfolio: "hello world" intro, GSAP ScrollTrigger storytelling, Lenis smooth scroll, Framer Motion for the project modal and form, canvas particles, custom cursor.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where to edit
- `src/data.js`    skills, projects, timeline, socials (edit your real content here)
- `src/Page.jsx`   page markup (React)
- `src/motion.js`  GSAP / ScrollTrigger / Lenis / cursor / particles engine
- `src/Modal.jsx`  project detail transition (Framer Motion)
- `src/ContactForm.jsx`  form (add your backend call in `submit`)
- `src/index.css`  all styles and CSS keyframes

Ownership rule: GSAP animates the page sections, Framer Motion animates only the modal and form button, so the two never touch the same elements. `prefers-reduced-motion` and touch devices are handled in `motion.js`.
