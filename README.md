# Basheer Portfolio

A cinematic personal portfolio built with React, Vite, Tailwind CSS v4, and custom interactive UI effects.

This project showcases Muhammed Basheer EK as a MERN stack developer and UI/UX-focused creator through a polished single-page experience with:

- theme switching for dark and light modes
- animated hero background powered by WebGL
- scroll-triggered section reveals
- interactive card hover effects
- fully responsive layouts across mobile, tablet, laptop, and wide screens
- custom favicon and portfolio branding

## Live Sections

The portfolio is structured as a single-page site with these sections:

- `Hero`
- `About Me`
- `Toolkit`
- `Experience`
- `Projects`
- `Education`
- `Contact`
- `Footer`

## Tech Stack

- `React 19`
- `Vite 8`
- `Tailwind CSS 4`
- `lucide-react` for icons
- `ogl` for the animated hero gradient / WebGL background

## Main Features

- Responsive navigation with desktop and mobile menu states
- Animated hero section with custom `Grainient` background
- Interactive portrait card tilt in the hero
- Polished CTA buttons and compact hero tag system
- Shared section heading system for visual consistency
- Reusable `InteractiveCard` component for card hover depth
- Reusable `useScrollReveal` hook for reveal-on-scroll motion
- Glassmorphism-inspired surfaces with layered gradients and blur
- Theme-aware color system using CSS variables

## Project Structure

```text
.
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Grainient.jsx
│   │   ├── Hero.jsx
│   │   ├── InteractiveCard.jsx
│   │   ├── Marquee.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   ├── SectionHeading.jsx
│   │   └── Skills.jsx
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Available Scripts

- `npm run dev`  
  Starts the Vite development server.

- `npm run build`  
  Builds the app for production.

- `npm run preview`  
  Serves the production build locally.

- `npm run lint`  
  Runs ESLint across the project.

## Design System Notes

The site uses CSS custom properties in [`src/index.css`](src/index.css) for both themes. Core design behavior includes:

- theme-based background, text, border, glass, and accent tokens
- responsive spacing and container widths
- motion styling for reveal effects, marquee, hover glow, and card depth
- gradient-driven visual hierarchy in the hero and section titles

## Important Components

- [`src/components/Hero.jsx`](src/components/Hero.jsx)  
  Main landing section with animated background, CTAs, hero tags, and portrait card.

- [`src/components/Grainient.jsx`](src/components/Grainient.jsx)  
  WebGL-based gradient background renderer using `ogl`.

- [`src/components/InteractiveCard.jsx`](src/components/InteractiveCard.jsx)  
  Reusable hover-reactive card surface used across major sections.

- [`src/hooks/useScrollReveal.js`](src/hooks/useScrollReveal.js)  
  Handles intersection-based reveal animations.

- [`src/context/ThemeContext.jsx`](src/context/ThemeContext.jsx)  
  Manages dark/light theme switching with persistence.

## Customization Guide

If you want to personalize or extend the portfolio, the most common places to update are:

- Content text: `Hero.jsx`, `About.jsx`, `Experience.jsx`, `Projects.jsx`, `Education.jsx`, `Contact.jsx`
- Theme colors and global styling: `src/index.css`
- Navbar links: `src/components/Navbar.jsx`
- Favicon / tab icon: `public/favicon.svg`
- Metadata and page title: `index.html`

## Responsive Behavior

The layout has been tuned for:

- small mobile screens
- large mobile devices
- tablets
- laptops
- wide desktop screens

Key responsive work includes:

- stacked hero CTAs on narrow screens
- later activation of some multi-column layouts for tablet comfort
- scaled section headings and editorial titles
- responsive footer and marquee spacing
- mobile overlay navigation for smaller breakpoints

## Performance Notes

- Vite is used for fast local development and production bundling
- the hero background uses WebGL, so performance depends partly on device graphics capability
- hover-heavy visual effects are limited primarily to larger layouts and desktop interactions
- reduced-motion support is included for major animated UI layers

## License

This project is currently private and intended for personal portfolio use unless changed by the owner.
