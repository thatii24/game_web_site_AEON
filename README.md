# AEON Game Website

A cinematic, multi-page game marketing website inspired by the AEON concept design.
Built with React, Vite, Tailwind CSS, and Framer Motion for smooth transitions and interactive hero effects.

## Overview

This project is a game-promo website with a cinematic home hero, animated transitions, and supporting pages for story, worlds, media, editions, news, and contact.

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- Framer Motion
- Tailwind CSS 3
- ESLint

## Routes

- `/` - Home
- `/story` - Story
- `/worlds` - Worlds
- `/media` - Media
- `/editions` - Editions
- `/news` - News
- `/contact` - Contact

## Features

- Fullscreen cinematic hero section
- Overlay headline styling (`ENTER THE UNKNOWN`)
- Floating particle animation in hero
- Branded navbar with custom AEON and SHADOW styling
- Steam CTA integration with custom icon
- Reusable motion and UI components
- Route transition animations using Framer Motion
- Responsive layout optimized for desktop and 1920x1080 displays

## Project Structure

```text
game_web_site/
├─ public/
│  └─ assets/
├─ src/
│  ├─ components/
│  │  ├─ layout/
│  │  ├─ motion/
│  │  └─ ui/
│  ├─ data/
│  ├─ pages/
│  ├─ App.jsx
│  ├─ index.css
│  └─ main.jsx
├─ tailwind.config.js
├─ postcss.config.js
└─ package.json
```

## Getting Started

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

### Create production build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Scripts

- `npm run dev` - Start local dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run lint checks

## Main Assets

- `public/assets/aeon-design-shot.png` - Hero background
- `public/assets/steam-logo.png` - Steam icon
- `public/assets/shadow-logo.png` - Shadow branding logo

## Customization

- Update page content in `src/data/content.js`
- Replace branding/media assets in `public/assets/`
- Adjust animation behavior in `src/components/motion/` and `src/pages/Home.jsx`

## License

This project is currently intended for portfolio/demo usage unless stated otherwise by the repository owner.
