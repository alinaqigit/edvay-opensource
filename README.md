# EduAI

A Vite + React single-page experience that presents the EduAI product. The site uses React Router for navigation, TailwindCSS for styling, GSAP animations, and EmailJS for sending contact form messages.

## Getting started
1. Install dependencies: `npm ci`
2. Run the dev server: `npm run dev`
3. Build for production: `npm run build`

## Environment variables
Create a `.env` file (values are loaded with the `VITE_` prefix):

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

## Project structure
- `src/App.jsx` – top-level router wiring pages through the `Layout` shell.
- `src/pages/` – route views (`home`, `about`, `features`, `contact`, `auth`).
- `src/components/` – UI building blocks (hero, marquee, features, contact form, layout, etc.).
- `src/services/` – API helpers (e.g., `authService` hits `/api/auth/*` endpoints).
- `src/config/` – shared configuration such as API endpoints and EmailJS keys.
- `src/styles/` and `src/index.css` – Tailwind setup and global styles.

## Available scripts
- `npm run dev` – start the Vite dev server.
- `npm run build` – production bundle.
- `npm run preview` – preview the production build.
- `npm run lint` – run ESLint.
