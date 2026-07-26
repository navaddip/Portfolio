# Spatial AI Laboratory — Portfolio

A scroll-driven 3D portfolio built with **React**, **Three.js**, and **React Three Fiber**. Scroll position drives a camera spline through ten thematic zones while glassmorphism HTML panels reveal professional content over an immersive spatial laboratory scene.

## Features

- **Scroll-driven camera rig** — Catmull-Rom spline path through 10 portfolio zones
- **Glassmorphism UI overlay** — Navy/gold/electric-blue aesthetic with responsive breakpoints
- **Interactive CRT terminal** — CLI-style commands for about, skills, projects, and contact
- **Accessibility** — Respects `prefers-reduced-motion`; static HTML fallback when WebGL is unavailable
- **Mobile optimized** — Dynamic viewport units, touch scroll, reduced 3D fidelity on low-power devices

## Tech Stack

- React 18 + TypeScript
- Vite 5
- @react-three/fiber + @react-three/drei
- Framer Motion
- Zustand

## Getting Started

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:5173](http://127.0.0.1:5173) in your browser.

## Build

```bash
npm run build
npm run preview
```

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_FORMSPREE_ID` | Optional [Formspree](https://formspree.io) form ID for contact form submissions. Without it, the form opens the visitor's email client instead. |

Create a `.env` file in the project root:

```
VITE_FORMSPREE_ID=your_form_id_here
```

## Project Structure

```
src/
├── components/
│   ├── camera/       CameraRig scroll spline
│   ├── overlay/      HTML zone panels
│   ├── scene/        Lazy-loaded R3F Canvas
│   ├── terminal/     CRT CLI component
│   └── fallback/     Static no-WebGL view
├── scenes/           Zone-specific 3D meshes
└── store/            Zustand global state
```

## License

Private portfolio project — all rights reserved.
