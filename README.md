# Andrew Jr. Limpiada — Formal Webfolio

A formal, responsive, and screen-adaptive Webfolio built with **Angular 22** (standalone components & signals) and a **Material Design 3 / Google 4-color** design system.

## Key Features

- **Morphing Navigation Header & Adaptive Mobile Dock**:
  - At the top of the page, the rotating 4-color brand mark + name sits at the top-left corner, the Light/Dark theme switcher sits at the top-right corner, and navigation compresses into a centered scroll-down chevron notch.
  - Scrolling smoothly morphs all three into a centered floating glassmorphic pill navbar with a sliding scrollspy indicator (`>= 768px`), paired with a floating Material 3 bottom dock on mobile (`< 768px`).
- **Hero Portrait Stage & Live CV Download**:
  - Transparent formal portrait framed in a subtle Google-accented medallion alongside live **Download CV** PDF actions in both the Hero and Footer.
- **About & Logo-Driven Skills Marquee**:
  - Balanced profile & academic credentials card with right-side institutional icons (BS Computer Engineering, MarSU, ICpEP Student Edition, Marinduque).
  - Continuous drifting marquee of **16 custom SVG skill logos**; tapping any logo opens a scroll-locked, blurred-backdrop Skill Detail Popup with project tags and prev/next navigation.
- **Works Section (Highlights + Organized by Category)**:
  - **Highlights**: Manual-scroll carousel of 8 demo & documentation videos that autoplay muted when visible, automatically pause while scrolling, and enforce **single-video unmute** (at most 1 video unmuted at a time).
  - **Organized by Category**: Four bare floating 5-layer animated "Files by Google" category folders (2×2 grid on desktop/tablet, centered swipe carousel with subtle shadow on mobile), opening into a focused single-folder view with in-folder **Filter** chips and an adaptive Project Detail Modal (supporting video + image galleries and live GitHub repository links).
- **5-Step Engineering Process (`Discover → Architect → Build → Test → Ship`)**:
  - Interactive 5-step card framed by label-free candid Polaroids with staggered scroll-in entrance on desktop; switches to a circular `01–05` step carousel with a scroll-locked detail popup on mobile.
- **Direct Contact**:
  - One-tap Gmail copy, aligned social links (`GitHub`, `LinkedIn`, `Facebook Page`), and a reactive direct message form with a Topic dropdown (including **Something else** with optional custom input) and pre-filled `mailto:` handoff.

## Project Structure

```text
public/
├── favicon.svg / favicon.ico / robots.txt
└── assets/
    ├── docs/                     # Andrew-B-Limpiada-Jr-CV.pdf
    ├── icons/                    # Brand, institutional & 16 SVG skill logos
    ├── images/
    │   ├── process/              # Candid behind-the-scenes workflow photos
    │   ├── profile/              # Transparent formal portrait
    │   └── projects/             # Categorized screenshots, hardware photos & mockups
    └── videos/
        └── highlights/           # 8 highlight demo & documentation MP4 reels
src/
├── styles/                       # M3 tokens, base utilities, animations, scatter/popup rules
└── app/
    ├── core/                     # Typed models, portfolio.data.ts, signal services
    ├── layout/                   # Morphing header, mobile bottom dock, adaptive footer
    ├── features/                 # Hero, About, Works (Highlights, Folders, Modal), Process, Contact
    └── shared/                   # Ripple & scroll-reveal directives, Material snackbar
```

## Development Commands

```bash
npm install    # Install dependencies
npm start      # Run local dev server at http://localhost:4200
npm run build  # Production build (dist/webfolio)
npm test       # Run Vitest unit tests
```
