# Rupesh Maharjan — Portfolio

A developer-portfolio single page app built with React, Vite, Tailwind CSS,
Framer Motion, and React Icons — styled around a "code editor / terminal"
motif that reflects a MERN developer's own tools.

## Design

- **Palette**: dark slate background (`#0F172A`), blue primary accent
  (`#3B82F6`), green secondary accent (`#22C55E`) — as specified in the brief.
- **Type**: Outfit for display/headings, Inter for body text, JetBrains Mono
  for code, labels, and nav items.
- **Signature element**: the hero renders as a VS-Code-style window with a
  live-typed `const developer = {...}` object and a rotating, typewriter-style
  role line. Section eyebrows are styled as code comments (`// 01 — about`)
  to keep the "developer's own environment" idea consistent throughout.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Customizing

- Replace placeholder content (name, email, phone, social links) in
  `src/App.jsx` — it's plain data at the top of each section's component.
- Drop project screenshots into `public/` and swap the placeholder blocks in
  the `ProjectCard` component.
- Add your CV as `public/Rupesh_Maharjan_CV.pdf` so the "Download CV" button
  works.
- The contact form is UI-only. Wire it up to a service like EmailJS,
  Formspree, or your own Express/MongoDB backend to actually receive messages.
- Deploy easily to Netlify, Vercel, or Render — this is a static Vite build.

## Stack

React · Vite · Tailwind CSS · Framer Motion · React Icons
