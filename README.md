# Almas Bagwan – 3D Interactive Portfolio

React + Vite + Tailwind + Three.js (React Three Fiber / Drei) + GSAP + Framer Motion + Lucide.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the build
```

## Edit your details
Everything (text, links, projects, skills, email, LinkedIn) lives in `src/data/content.js`.

## Add your resume
Replace `public/resume/Almas_Bagwan_Resume.pdf` with your real PDF (keep the file name, or change `profile.resume` in `content.js`).

## Character
- Default: a built-in 3D character (grey blazer, white shirt, long dark-brown hair, big eyes) built with Three.js primitives. Head, eyes and body follow the cursor; she blinks, breathes and her hair sways.
- Your own model: export a rigged character as `public/assets/character.glb` (bones named like `Head`, `Neck`, `Spine`), then set `characterModel: '/assets/character.glb'` in `src/data/content.js`.
- Phones and browsers without WebGL get a lightweight 2D SVG version with the same eye/head tracking (`CharacterFallback.jsx`).

## Project screenshots
Add images to `public/assets/` and set `image: '/assets/your-shot.png'` on a project in `content.js`.

## Structure
```
almas-portfolio/
├─ index.html              SEO meta, Open Graph, JSON-LD
├─ public/ (favicon.svg, resume/, assets/)
└─ src/
   ├─ main.jsx, App.jsx, index.css
   ├─ data/content.js
   ├─ lib/ (gsap.js, smooth.js)
   ├─ hooks/ (usePointer.js, useReveal.js)
   └─ components/
      Loader, Navbar, ScrollProgress, ParticleField, Hero,
      Character3D, CharacterFallback, About, Skills, Experience,
      Projects, Contact, Footer, TiltCard, SectionHeading, BrandIcons
```
