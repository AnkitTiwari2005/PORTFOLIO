# Ankit Kumar Tiwari — Portfolio

Personal developer portfolio built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS v4**, live at [ankit-ships.vercel.app](https://ankit-ships.vercel.app).

## Highlights

- **Split Sticky Layout & Scroll-Spy Navigation:** Sticky sidebar with active section tracking across About, Experience, Projects, and Tech Stack.
- **Interactive Cursor Spotlight & Card Focus:** Smooth pointer-tracking radial spotlight (`requestAnimationFrame`), full-card click targets, and sibling dimming.
- **Categorized Tech Stack Logos:** 40+ technologies across Languages, Frontend, Backend & Data, Mobile & Cloud, and AI & ML rendered as crisp dark-mode SVG icons via `simple-icons`.
- **Single-File Content Config:** Update bio, work history, projects, skills, and social links in [`src/data/portfolio.ts`](src/data/portfolio.ts), project previews in [`public/images/projects`](public/images/projects), and résumé PDF at [`public/resume.pdf`](public/resume.pdf).

## Local Development

```bash
npm install
npm run dev
```

Run checks and production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deployment

Linked to Vercel (`ankit-ships`) for production deployments:

```bash
npx vercel --prod
```
