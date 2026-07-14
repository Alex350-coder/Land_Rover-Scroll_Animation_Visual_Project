# Land Rover Defender - Cinematic Scroll Experience

**English** | **[Español](README.es.md)**

A high-performance, interactive, and visually stunning web experience built to showcase the Land Rover Defender concept. This project features a smooth, scroll-linked cinematic animation rendered on a dynamic HTML5 Canvas, driving engagement through premium micro-interactions, custom scroll-revealing sections, and solid frontend performance engineering.

> [!NOTE]
> **Portfolio Project Showcase**
> This project is created strictly for **portfolio demonstration and educational purposes**. It showcases advanced frontend development techniques, including scroll-bound canvas sequence animations, GSAP integration, next-generation styling, and resource optimization. It is a personal work and is not affiliated with, sponsored by, or endorsed by Jaguar Land Rover.

---

## 🚀 Key Features

* **Scroll-Bound Canvas Animation:** Integrates **GSAP (GreenSock Animation Platform) ScrollTrigger** to render a 300-frame image sequence on a canvas, ensuring butter-smooth visual progression aligned with the user's scroll speed.
* **Intelligent Frame Loader (`FrameSequenceLoader`):**
  * Eager-loads the first 32 frames for near-instant visual feedback (improving First Contentful Paint / Largest Contentful Paint).
  * Streams the remaining 268 frames in the background using idle browser cycles (`requestIdleCallback` / fallback timers) so as not to block critical UI rendering.
  * Dynamically caches images locally in memory to prevent duplicate network requests and flicker.
* **Adaptive Aspect-Ratio Resizing:** Handles canvas painting dynamically, maintaining the images' natural aspect ratio (`16:9`) inside the browser viewport (similar to CSS `object-fit: cover`).
* **Motion Accessibility (Reduced Motion):** Respects user OS accessibility settings. If "Reduce Motion" is enabled, the site transitions to a clean, high-quality static layout, preserving readability and access to information without trigger-inducing scroll-animations.
* **Premium Typography & Aesthetics:** Implements modern aesthetics with custom Google Fonts (Geist/Outfit style), harmonious dark color palettes, subtle hover state scale animations, and elegant gradients.

---

## 🛠️ Tech Stack

* **Framework:** [Next.js](https://nextjs.org/) (App Router, Server-rendered components mixed with interactive Client Components)
* **Library:** [React](https://react.dev/)
* **Animations:** [GSAP](https://gsap.com/) & ScrollTrigger
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with native CSS variables and PostCSS
* **Language:** [TypeScript](https://www.typescriptlang.org/) for strong compile-time safety
* **Linter:** [ESLint](https://eslint.org/) for code style and quality enforcement

---

## 📂 Project Architecture

A quick guide to the primary codebase directories:

* **[src/components/hero](./src/components/hero)**: Contains the scroll hero Canvas components (`ScrollHero.tsx`), overlay text block elements (`HeroContentBlock.tsx`), and the custom visual progress loader (`HeroLoader.tsx`).
* **[src/hooks](./src/hooks)**: Custom hooks for managing scroll rendering (`useScrollFrameRenderer.ts`), background frame loaders (`useFrameSequence.ts`), general scroll reveals (`useScrollReveal.ts`), and system accessibility checks (`useReducedMotion.ts`).
* **[src/lib](./src/lib)**: Pure utility files handling the frame loading sequence logic (`frame-loader.ts`) and math calculations for scroll percentage mapping (`scroll-math.ts`).
* **[src/constants](./src/constants)**: Configuration constants, including frame paths, specifications, dimensions, and stats.
* **[public/frames](./public/frames)**: Contains the optimized JPEG image frames (`frame-001.jpg` to `frame-300.jpg`) driving the main scroll animation sequence.

---

## ⚙️ Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended) and a package manager (npm, yarn, or pnpm).

### Installation

1. Clone or download the repository.
2. Install the project dependencies:

   ```bash
   npm install
   ```

### Running Locally

To launch the project in development mode:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the interactive experience.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

To run the production build locally:

```bash
npm run start
```

---

## 📝 Performance Optimization Notes

To maintain a smooth 60fps scroll experience, the project implements several key optimizations:

1. **Canvas Draw vs. DOM Updates:** The scroll animation draws images directly onto a 2D HTML5 `<canvas>` instead of updating DOM image elements. This avoids continuous layout recalculations and browser paints.
2. **Offscreen Pre-decoding:** The `FrameSequenceLoader` programmatically triggers browser decoding on images before painting them, which prevents drop-frames and stuttering.
3. **Optimized Frame Count:** The 300 sequential frames are highly compressed at a balanced resolution (`1280x720`) to minimize the initial load package to ~6MB while maintaining crisp conceptual details.
