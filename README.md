# AFOQ — Arabic-First Digital Studio Concept

A bilingual digital-strategy and experience-studio interface designed around Arabic-first UX, honest product boundaries, and performance-conscious motion.

**Live demo:** [afoq-landing-page-alpha.vercel.app](https://afoq-landing-page-alpha.vercel.app/)

## Overview

AFOQ demonstrates how a modern marketing experience can support Arabic and English audiences without compromising directionality, accessibility, or load performance. The project includes a browser-only brief planner and clearly labels its demo content.

## Tech Stack

- React 19 and JavaScript
- Vite 8
- Tailwind CSS 3
- ESLint 10
- Optimized H.264 video and WebP media

## Key Features

- Synchronized Arabic/English content with RTL/LTR switching
- Persisted language preference in local browser storage
- Responsive, semantic navigation and sections
- Lazy-loaded video with optimized poster assets
- Local-only project brief planner with no personal-data collection
- Reduced-motion support, sitemap, and robots metadata

## Project Structure

- `src/App.jsx` composes the page and switches the document language and direction.
- `src/content.js` keeps Arabic and English copy together for review.
- `src/components/BriefPlanner.jsx` computes a brief in the browser; it does not transmit responses.
- `src/components/OptimizedVideo.jsx` controls poster-backed media playback, with media in `public/`.

## Setup

```bash
git clone https://github.com/azizkza99/afoq-landing-page.git
cd afoq-landing-page
npm ci
npm run dev
```

## Quality Checks

```bash
npm run check
npm audit
```

## Scope

This is a portfolio concept, not an operational agency platform. A commercial release would require verified case studies, legal pages, analytics consent, a secure backend, and an approved contact workflow.

## License

[MIT](./LICENSE)
