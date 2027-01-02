import {
  CvConfig,
  FolderCategory,
  HighlightSnapshot,
  InquiryTopic,
  NavItem,
  ProcessPhoto,
  ProcessStep,
  ProfileInfo,
  ProfileStat,
  SkillShowcaseItem,
  SocialLink,
} from '../models/webfolio.models';

export const PROFILE: ProfileInfo = {
  fullName: 'Andrew Jr. Limpiada',
  shortName: 'Andrew',
  email: 'andrewjrlimpiada34@gmail.com',
  degree: 'BS Computer Engineering',
  universityShort: 'MarSU',
  universityFull: 'Marinduque State University (MarSU)',
  statusPill: 'BS Computer Engineering · MarSU',
  heroLead:
    'Building full-stack web & cross-platform apps, embedded ESP32-S3 / Raspberry Pi hardware, and computer vision systems with clean engineering and smooth motion.',
  aboutSummary:
    'Computer Engineering undergraduate at Marinduque State University (MarSU) with a solid foundation in AI/ML fundamentals, Python, full-stack web and Flutter software development, SDLC, and embedded systems—combining technical capability with clear communication and leadership to build reliable real-world solutions.',
  location: 'Marinduque, Philippines',
  locationShort: 'Marinduque, PH',
  responseNote: 'Usually replies within 24 hours',
  availabilityNote:
    'Open to engineering internships, freelance software development, embedded IoT prototypes, and collaborative builds.',
  copyrightYear: 2026,
};

export const CONTACT_FORM_CONFIG = {
  endpoint: 'https://api.web3forms.com/submit',
  accessKey: '8e99daca-bda0-47eb-980f-75ba80ba2fd7',
  fromName: 'Andrew Jr. Webfolio',
} as const;

export const CV_CONFIG: CvConfig = {
  available: true,
  filePath: 'assets/docs/Andrew-B-Limpiada-Jr-CV.pdf',
  downloadFileName: 'Andrew-B-Limpiada-Jr-CV.pdf',
  buttonLabel: 'Download CV',
  updatedLabel: 'PDF · 2026',
  pendingNotice: 'CV PDF coming soon — request a copy directly via Contact.',
};

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Works' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const PROFILE_STATS: readonly ProfileStat[] = [
  {
    label: 'Degree',
    value: 'BS Computer Eng.',
    logoSrc: 'assets/icons/cpe-degree-icon.svg',
    logoAlt: 'Computer Engineering icon',
  },
  {
    label: 'University',
    value: 'MarSU (2023–Present)',
    logoSrc: 'assets/icons/marsu-logo.png',
    logoAlt: 'Marinduque State University seal',
  },
  {
    label: 'Events',
    value: "ICpEP R4B · MIF '26",
    logoSrc: 'assets/icons/icpep-marsu-logo.png',
    logoAlt: 'ICpEP Student Edition MarSU logo',
  },
  {
    label: 'Base',
    value: 'Marinduque, PH',
    logoSrc: 'assets/icons/marinduque-map.png',
    logoAlt: 'Marinduque island silhouette',
    logoTone: 'map',
  },
];

export const SKILLS_SHOWCASE: readonly SkillShowcaseItem[] = [
  {
    id: 'skill-react',
    name: 'React',
    category: 'Web',
    tone: 'tone-blue',
    logoSrc: 'assets/icons/skills/react.svg',
    summary:
      'Building interactive storefront UIs, component architectures, and responsive productivity web dashboards.',
    projects: ['Severino', 'PLANO App'],
  },
  {
    id: 'skill-flutter',
    name: 'Flutter',
    category: 'Mobile',
    tone: 'tone-blue',
    logoSrc: 'assets/icons/skills/flutter.svg',
    summary:
      'Crafting cross-platform offline-first Android and Windows apps with smooth Material & claymorphic interfaces.',
    projects: ['Kita', 'Playlist', 'PLANO App'],
  },
  {
    id: 'skill-angular',
    name: 'Angular',
    category: 'Web',
    tone: 'tone-red',
    logoSrc: 'assets/icons/skills/angular.svg',
    summary:
      'Engineering modular standalone signal-driven frontends with strict TypeScript and adaptive Material Design 3 systems.',
    projects: ['Formal Webfolio'],
  },
  {
    id: 'skill-python',
    name: 'Python',
    category: 'AI & Core',
    tone: 'tone-yellow',
    logoSrc: 'assets/icons/skills/python.svg',
    summary:
      'Powering computer vision pipelines, FastAPI backends, desktop telemetry apps, and rapid ML prototyping.',
    projects: ['LabCab CV', 'DiscoverEyes', 'PixelPulse', 'Severino'],
  },
  {
    id: 'skill-opencv',
    name: 'OpenCV',
    category: 'AI & Vision',
    tone: 'tone-red',
    logoSrc: 'assets/icons/skills/opencv.svg',
    summary:
      'Running real-time V4L2 multi-camera glassware recognition, frame stabilization, and visual verification workflows.',
    projects: ['Computer Vision for LabCab', 'DiscoverEyes'],
  },
  {
    id: 'skill-mediapipe',
    name: 'MediaPipe',
    category: 'AI & Vision',
    tone: 'tone-green',
    logoSrc: 'assets/icons/skills/mediapipe.svg',
    summary:
      'Real-time hand landmark tracking for hands-free finger air mouse navigation, air-drawn notes, and gesture triggers.',
    projects: ['DiscoverEyes'],
  },
  {
    id: 'skill-esp32',
    name: 'ESP32-S3',
    category: 'Embedded',
    tone: 'tone-green',
    logoSrc: 'assets/icons/skills/esp32.svg',
    summary:
      'Writing IoT firmware for PWM dimming, onboard TFT telemetry, and low-latency BLE hardware control.',
    projects: ['iLamp R05', 'PLANO App'],
  },
  {
    id: 'skill-rpi',
    name: 'Raspberry Pi',
    category: 'Embedded',
    tone: 'tone-red',
    logoSrc: 'assets/icons/skills/raspberrypi.svg',
    summary:
      'Orchestrating smart kiosk cabinets, QR workflows, solenoid lock relays, and live V4L2 edge camera inference.',
    projects: ['LabCab', 'Computer Vision for LabCab'],
  },
  {
    id: 'skill-ble',
    name: 'Bluetooth LE',
    category: 'Embedded',
    tone: 'tone-blue',
    logoSrc: 'assets/icons/skills/ble.svg',
    summary:
      'Designing compact GATT communication links syncing mobile productivity timers with desk hardware.',
    projects: ['iLamp R05', 'PLANO App'],
  },
  {
    id: 'skill-express',
    name: 'Express.js',
    category: 'Backend',
    tone: 'tone-green',
    logoSrc: 'assets/icons/skills/express.svg',
    summary:
      'Structuring REST APIs for storefronts, order management, authentication, and connected IoT dashboards.',
    projects: ['Severino', 'PLANO App'],
  },
  {
    id: 'skill-postgresql',
    name: 'PostgreSQL',
    category: 'Database',
    tone: 'tone-blue',
    logoSrc: 'assets/icons/skills/postgresql.svg',
    summary:
      'Modeling relational schemas for products, orders, inventory tracking, and reporting queries.',
    projects: ['Severino'],
  },
  {
    id: 'skill-sqlite',
    name: 'SQLite',
    category: 'Database',
    tone: 'tone-blue',
    logoSrc: 'assets/icons/skills/sqlite.svg',
    summary:
      'Implementing fast offline-first Drift SQLite ledgers, telemetry histories, and SHA-256 verified local backups.',
    projects: ['Kita', 'PixelPulse'],
  },
  {
    id: 'skill-kotlin',
    name: 'Kotlin',
    category: 'Mobile',
    tone: 'tone-red',
    logoSrc: 'assets/icons/skills/kotlin.svg',
    summary:
      'Building native Android home-screen widgets and foreground media services integrated with Flutter.',
    projects: ['Playlist'],
  },
  {
    id: 'skill-qt',
    name: 'PySide6 (Qt)',
    category: 'Desktop UI',
    tone: 'tone-green',
    logoSrc: 'assets/icons/skills/qt.svg',
    summary:
      'Developing dark-mode Windows desktop monitors with live performance charts and interactive companions.',
    projects: ['PixelPulse'],
  },
  {
    id: 'skill-blender',
    name: 'Blender 3D',
    category: '3D Design',
    tone: 'tone-yellow',
    logoSrc: 'assets/icons/skills/blender.svg',
    summary:
      'Modeling modular multi-part hardware enclosures, articulated hinges, and print-ready STL assemblies.',
    projects: ['Blender layout for iLamp', 'iLamp R05'],
  },
  {
    id: 'skill-kicad',
    name: 'KiCad PCB',
    category: 'Hardware',
    tone: 'tone-blue',
    logoSrc: 'assets/icons/skills/kicad.svg',
    summary:
      'Designing schematics and 2-layer PCB layouts for regulated power delivery and embedded desk prototypes.',
    projects: ['iLamp R05'],
  },
];

/**
 * Curated highlights displayed in the Works · Highlights carousel.
 * Video items autoplay muted when visible and pause while the viewer scrolls.
 */
export const HIGHLIGHTS_DATA: readonly HighlightSnapshot[] = [
  {
    id: 'hl-labcab-video',
    title: 'LabCab — Smart Apparatus Cabinet Reel',
    caption:
      'QR-based and AI-assisted borrowing & return verification cabinet with solenoid lock and web monitoring.',
    badge: 'Video · Thesis',
    year: '2026',
    tone: 'tone-blue',
    imageSrc: 'assets/videos/highlights/labcab-highlights.mp4',
    imageAlt: 'LabCab Smart Apparatus Cabinet hardware and live computer vision highlight video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-severino-video',
    title: 'Severino — Promotional Showcase',
    caption:
      'Full-stack fragrance storefront presentation highlighting Adaptive Scent recommendations and checkout.',
    badge: 'Video · Web App',
    year: '2026',
    tone: 'tone-yellow',
    imageSrc: 'assets/videos/highlights/severino-highlights.mp4',
    imageAlt: 'Severino Fragrance Co. promotional presentation video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-discovereyes-video',
    title: 'DiscoverEyes — Finger Air Mouse Demo',
    caption:
      'Camera-based hand-gesture cursor control, air-drawn PNG notes, and wave-triggered capture on Windows.',
    badge: 'Video · AI Vision',
    year: '2026',
    tone: 'tone-red',
    imageSrc: 'assets/videos/highlights/discovereyes-highlights.mp4',
    imageAlt: 'DiscoverEyes hand-gesture air mouse and onboarding demo video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-pixelpulse',
    title: 'PixelPulse — Desktop System Monitor',
    caption: 'Live CPU, GPU, RAM, storage, and battery telemetry paired with pixel-art alerts.',
    badge: 'Video · Desktop',
    year: '2026',
    tone: 'tone-green',
    imageSrc: 'assets/videos/highlights/pixelpulse-highlights.mp4',
    imageAlt: 'PixelPulse desktop system monitor promotional highlight video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-kita',
    title: 'Kita — Record Your Profit',
    caption: 'Offline-first Light/Dark profit tracker with calculator, analytics, and calendar log.',
    badge: 'Video · Finance App',
    year: '2026',
    tone: 'tone-green',
    imageSrc: 'assets/videos/highlights/kita-highlights.mp4',
    imageAlt: 'Kita offline profit and expense tracker promotional highlight video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-plano',
    title: 'PLANO — Desk Intelligence & BLE App',
    caption: 'Daily planner, Pomodoro focus timer, and wireless ESP32-S3 control for PLANO iLamp.',
    badge: 'Video · IoT App',
    year: '2026',
    tone: 'tone-blue',
    imageSrc: 'assets/videos/highlights/plano-highlights.mp4',
    imageAlt: 'PLANO desk intelligence and BLE companion promotional highlight video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-playlist',
    title: 'Playlist — Minimalist Music Library',
    caption: 'Local-first claymorphic Android audio player with Vinyl, List, and Grid views.',
    badge: 'Video · Mobile App',
    year: '2026',
    tone: 'tone-blue',
    imageSrc: 'assets/videos/highlights/playlist-highlights.mp4',
    imageAlt: 'Playlist minimalist Android music library promotional highlight video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
  {
    id: 'hl-ilamp',
    title: 'iLamp R05 — Smart Desk Lamp Prototype',
    caption: '3D-printed articulated ESP32-S3 lamp with LED array head, TFT display, and dock.',
    badge: 'Video · Hardware',
    year: '2026',
    tone: 'tone-green',
    imageSrc: 'assets/videos/highlights/ilamp-highlights.mp4',
    imageAlt: 'Making of iLamp R05 smart desk lamp prototype documentation video',
    mediaFit: 'framed',
    mediaType: 'video',
  },
];

export const FOLDERS_DATA: readonly FolderCategory[] = [
  {
    id: 'software',
    title: 'Software Development',
    shortLabel: 'Software Dev',
    dotColor: '#4285F4',
    note: 'Web stores, desktop monitors & mobile apps',
    tags: ['React', 'Flutter', 'Python Qt', 'Offline-First'],
    glyph: 'code',
    defaultTopic: 'Web App',
    projects: [
      {
        id: 'severino',
        title: 'Severino',
        category: 'E-commerce Web App',
        filterGroup: 'Web',
        year: '2026',
        role: 'Full-Stack Dev',
        status: 'Completed',
        tone: 'tone-yellow',
        summary:
          'Full-stack fragrance storefront & store management platform with Adaptive Scent recommendations.',
        overview:
          'Full-stack e-commerce storefront and store management platform built for Severino Fragrance Co. with React, Express, PostgreSQL, and FastAPI—featuring weather-aware Adaptive Scent recommendations, cart & cash-on-delivery checkout, order tracking, admin inventory reporting, Cloudinary media handling, and email OTP authentication.',
        highlights: [
          'Adaptive Scent Forecast matching fragrances to live local or Marinduque weather conditions.',
          'Complete storefront flow: product search, cart, cash-on-delivery checkout, and order tracking.',
          'Admin inventory & collection reporting backed by PostgreSQL, FastAPI, Cloudinary, and email OTP.',
        ],
        tags: ['React', 'Express', 'PostgreSQL', 'FastAPI'],
        artworkSrc: 'assets/images/projects/software-dev/severino-storefront.png',
        artworkAlt: 'Severino Fragrance Co. editorial storefront and adaptive scent prompt',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/severino-highlights.mp4',
            alt: 'Severino Fragrance Co. promotional presentation video',
            caption: 'Severino promotional showcase video',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/software-dev/severino-storefront.png',
            alt: 'Severino Fragrance Co. storefront page',
            caption: 'Editorial storefront view with Adaptive Scent trigger and live feed link',
            mediaFit: 'framed',
          },
          {
            src: 'assets/images/projects/software-dev/severino-adaptive-scent.png',
            alt: 'Severino Adaptive Scent Forecast modal',
            caption: 'Adaptive Scent Forecast modal recommending fragrances by weather',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/severino_webapp_shop',
        },
      },
      {
        id: 'pixelpulse',
        title: 'PixelPulse',
        category: 'Desktop System Monitor',
        filterGroup: 'Desktop',
        year: '2026',
        role: 'Software & UI Dev',
        status: 'v0.1.0',
        tone: 'tone-green',
        summary:
          'Windows desktop performance monitor & interactive pixel-art companion tracking live hardware metrics.',
        overview:
          'Windows desktop performance monitor built with Python, PySide6 (Qt), psutil, and SQLite—tracking CPU, GPU, memory, storage, network, and battery metrics with live activity graphs, a process explorer, threshold pixel-art alerts, and local SQLite history with CSV export.',
        highlights: [
          'Real-time telemetry graphs across CPU, GPU VRAM, Memory, Storage, Network, and Battery.',
          'Interactive pixel-art system health banner (e.g., Red Balloon low-disk warning) & process explorer.',
          'Local SQLite telemetry history with CSV export plus companion Themes and Audio views.',
        ],
        tags: ['Python', 'PySide6 (Qt)', 'psutil', 'SQLite'],
        artworkSrc: 'assets/images/projects/software-dev/pixelpulse-overview.png',
        artworkAlt: 'PixelPulse desktop system overview window showing live telemetry and pixel-art alert',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/pixelpulse-highlights.mp4',
            alt: 'PixelPulse desktop system monitor promo video',
            caption: 'PixelPulse live promotional walkthrough',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/software-dev/pixelpulse-overview.png',
            alt: 'PixelPulse desktop system overview window',
            caption: 'System overview with live graphs, process explorer & pixel-art alert',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/PixelPulse',
        },
      },
      {
        id: 'playlist',
        title: 'Playlist',
        category: 'Music Player App',
        filterGroup: 'Mobile',
        year: '2026',
        role: 'Mobile & UI Dev',
        status: 'Active',
        tone: 'tone-blue',
        summary:
          'Local-first matte claymorphic Android music player with offline import, themes, and home widget.',
        overview:
          'Local-first matte claymorphic Android music player crafted with Flutter (Dart) and Kotlin—featuring offline audio import, switchable List/Vinyl/Grid views, custom theme palettes, live queue management, listening history, foreground playback controls, and a native Android home-screen widget.',
        highlights: [
          'Offline audio import with List, Vinyl, and Grid library views plus fast search.',
          'Custom theme palettes, live queue management, and listening history tracking.',
          'Foreground playback controls integrated with a native Kotlin Android home-screen widget.',
        ],
        tags: ['Flutter (Dart)', 'Kotlin (Android)', 'Offline Audio', 'UI Design'],
        artworkSrc: 'assets/images/projects/software-dev/playlist-mobile.png',
        artworkAlt: 'Playlist mobile app Home and Your Library views in dark mode',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/playlist-highlights.mp4',
            alt: 'Playlist music player promotional video',
            caption: 'Playlist promotional walkthrough',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/software-dev/playlist-mobile.png',
            alt: 'Playlist mobile app Home and Your Library views in dark mode',
            caption: 'Home greeting and Your Library with Vinyl, List & Grid views',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/Playlist',
        },
      },
      {
        id: 'kita',
        title: 'Kita',
        category: 'Offline Finance App',
        filterGroup: 'Mobile',
        year: '2026',
        role: 'Full-Stack & UI Dev',
        status: 'Active',
        tone: 'tone-green',
        summary:
          'Offline-first profit tracker for Android & Windows with exact integer accounting, exports, and PIN lock.',
        overview:
          'KITA ("Record Your Profit") is an offline-first profit tracker built with Flutter (Dart) and Drift SQLite for Android and Windows—featuring exact integer minor-unit accounting, daily transaction ledgers, built-in quick calculator, analytics with CSV/PDF export, SHA-256 verified backups, and optional PIN lock.',
        highlights: [
          'Exact integer minor-unit accounting across daily sales, expenses, and net profit ledgers.',
          'Built-in tactile Calculator, Light/Dark themes, and interactive Calendar & Analytics views.',
          'CSV/PDF reporting exports, SHA-256 verified backups, and optional privacy PIN lock.',
        ],
        tags: ['Flutter (Dart)', 'Drift SQLite', 'Offline-First', 'CSV / PDF'],
        artworkSrc: 'assets/images/projects/software-dev/kita-app.png',
        artworkAlt: 'Kita app four-screen showcase: Dashboard, Calculator, Analytics, and Calendar',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/kita-highlights.mp4',
            alt: 'Kita profit tracker promotional video',
            caption: 'KITA — Record Your Profit promotional walkthrough',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/software-dev/kita-app.png',
            alt: 'Kita app four-screen showcase',
            caption: 'Light Dashboard, Calculator, Dark Analytics, and Calendar views',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/Kita-Record-Your-Profit',
        },
      },
      {
        id: 'plano',
        title: 'PLANO App',
        category: 'Productivity & BLE App',
        filterGroup: 'Mobile',
        year: '2026',
        role: 'App & BLE Dev',
        status: 'Active',
        tone: 'tone-blue',
        summary:
          'Integrated productivity workspace connecting Flutter & React apps to ESP32-S3 iLamp R05 over BLE.',
        overview:
          'PLANO Bot & companion workspace integrating a Flutter Android app, React web app, Express/MySQL API, and ESP32-S3 firmware over BLE—uniting daily task planning, Pomodoro-inspired focus sessions, lamp dimming, and TFT sensor telemetry.',
        highlights: [
          'Personal Command Center with progress ring, sticky-note planner, and linked Deep Work timer.',
          'Multi-client architecture spanning Flutter Android, React web app, and Express/MySQL API.',
          'Live BLE link controlling PLANO iLamp R05 dimming and syncing TFT sensor telemetry.',
        ],
        tags: ['Flutter', 'React', 'Express / MySQL', 'BLE'],
        artworkSrc: 'assets/images/projects/software-dev/plano-app.png',
        artworkAlt: 'PLANO mobile app screens showing Overview, Daily Planner, and Focus Session',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/plano-highlights.mp4',
            alt: 'PLANO desk intelligence promotional video',
            caption: 'PLANO App & BLE iLamp promotional walkthrough',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/software-dev/plano-app.png',
            alt: 'PLANO mobile app screens',
            caption: 'Overview command center, Daily Planner, and Focus Session timer',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/planoapp',
        },
      },
    ],
  },
  {
    id: 'embedded',
    title: 'Embedded Systems',
    shortLabel: 'Embedded',
    dotColor: '#34A853',
    note: 'ESP32-S3, Raspberry Pi & smart hardware builds',
    tags: ['ESP32-S3', 'Raspberry Pi', 'BLE', 'Solenoid Lock'],
    glyph: 'chip',
    defaultTopic: 'Embedded / IoT',
    projects: [
      {
        id: 'ilamp',
        title: 'iLamp',
        category: 'Smart IoT Hardware',
        filterGroup: 'ESP32-S3',
        year: '2026',
        role: 'Hardware & Firmware',
        status: 'Prototype (R05)',
        tone: 'tone-green',
        summary:
          'Pomodoro-inspired ESP32-S3 smart desk lamp with BLE dimming, TFT telemetry, and 3D-printed frame.',
        overview:
          'iLamp R05 is a Pomodoro-inspired smart desk lamp built around an ESP32-S3 microcontroller—combining an articulated 3D-printed enclosure, LED illumination array, onboard TFT display for sensor telemetry, phone cradle, tactile base controls, and BLE sync with the PLANO app.',
        highlights: [
          'Articulated 3D-printed chassis housing an LED array head, TFT screen bezel, and phone dock.',
          'ESP32-S3 firmware providing smooth lamp dimming and live TFT sensor telemetry.',
          'Wireless BLE synchronization with the PLANO Flutter Android & React workspace.',
        ],
        tags: ['ESP32-S3', 'BLE', 'TFT Telemetry', '3D Printed'],
        artworkSrc: 'assets/images/projects/embedded-systems/ilamp-hardware.png',
        artworkAlt: 'Physical 3D-printed iLamp R05 smart desk lamp prototype on green cutting mat',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/ilamp-highlights.mp4',
            alt: 'Making of iLamp R05 documentation video',
            caption: 'Making of iLamp R05 hardware documentation video',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/embedded-systems/ilamp-hardware.png',
            alt: 'Physical 3D-printed iLamp R05 smart desk lamp prototype',
            caption: 'Assembled iLamp R05 hardware prototype on workbench',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/planoapp',
        },
      },
      {
        id: 'labcab',
        title: 'LabCab',
        category: 'Thesis Smart Cabinet',
        filterGroup: 'Raspberry Pi',
        year: '2026',
        role: 'Hardware & Lead Dev',
        status: 'Thesis · Live Demo',
        tone: 'tone-blue',
        summary:
          'QR-based & AI-assisted smart chemical apparatus cabinet with solenoid lock, LED indicators, and web monitoring.',
        overview:
          'LabCab replaces manual laboratory paper logbooks with an automated smart cabinet featuring QR borrowing/return verification, solenoid auto-unlock with Green/Red LED indicators, overhead camera bays, and real-time web-based inventory monitoring.',
        highlights: [
          'Touchscreen kiosk terminal with QR checkout and solenoid auto-unlock + Green/Red LED indicators.',
          'Overhead camera bays paired with closed-door AI verification before committing stock updates.',
          'Includes full LabCab highlight demo reel inside this project modal.',
        ],
        tags: ['Raspberry Pi', 'Solenoid Lock', 'QR Kiosk', 'Web Monitoring'],
        artworkSrc: 'assets/images/projects/embedded-systems/labcab-mockup.svg',
        artworkAlt: 'Architectural hardware mockup of the LabCab Smart Apparatus Cabinet and kiosk',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/labcab-highlights.mp4',
            alt: 'LabCab smart apparatus cabinet hardware and verification demo video',
            caption: 'LabCab live demo reel: cabinet hardware, solenoid lock & AI verification',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/embedded-systems/labcab-mockup.svg',
            alt: 'LabCab smart cabinet architectural hardware diagram',
            caption: 'Smart cabinet layout & QR kiosk architecture overview',
            mediaFit: 'framed',
          },
        ],
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI and ML',
    shortLabel: 'AI & ML',
    dotColor: '#EA4335',
    note: 'Real-time computer vision & gesture AI apps',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'V4L2'],
    glyph: 'spark',
    defaultTopic: 'Embedded / IoT',
    projects: [
      {
        id: 'labcab-cv',
        title: 'Computer Vision for LabCab',
        category: 'Real-Time Object Detection',
        filterGroup: 'Detection',
        year: '2026',
        role: 'CV & ML Engineer',
        status: 'Thesis · Live',
        tone: 'tone-red',
        summary:
          'Multi-camera V4L2 computer vision pipeline detecting and counting lab glassware with live bounding boxes.',
        overview:
          'The vision engine powering LabCab—running live V4L2 camera feeds with real-time object detection to identify and count Beakers, Funnels, Stirring Rods, Erlenmeyer Flasks, and Test Tubes, performing closed-door stock reconciliation before updating cabinet availability.',
        highlights: [
          'Live V4L2 detection overlay reporting class labels, confidence scores, and stability status.',
          'Aggregates All-Camera Apparatus Totals across Beaker, Erlenmeyer, Funnel, Stirring Rod, and Test Tube.',
          'Closed-door Stock In and Reconcile Scan verification preventing inaccurate inventory updates.',
        ],
        tags: ['Computer Vision', 'Python', 'OpenCV', 'V4L2'],
        artworkSrc: 'assets/images/projects/ai-ml/labcab-cv.png',
        artworkAlt: 'LabCab live computer vision bounding boxes and All-Camera Apparatus Totals dashboard',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/images/projects/ai-ml/labcab-cv.png',
            alt: 'LabCab live V4L2 bounding box feed and apparatus counts',
            caption: 'Live detection frame (14 detected · 100% stable) and All-Camera Apparatus Totals',
            mediaFit: 'framed',
          },
          {
            src: 'assets/videos/highlights/labcab-highlights.mp4',
            alt: 'LabCab computer vision verification highlight video',
            caption: 'Live LabCab verification demo video',
            mediaFit: 'framed',
            mediaType: 'video',
          },
        ],
      },
      {
        id: 'discovereyes',
        title: 'DiscoverEyes',
        category: 'Hand-Gesture AI App',
        filterGroup: 'Gesture AI',
        year: '2026',
        role: 'AI / ML & Desktop Dev',
        status: 'Completed',
        tone: 'tone-blue',
        summary:
          'Local camera-based finger air mouse & hands-free Windows productivity app using MediaPipe and OpenCV.',
        overview:
          'Local camera-based finger air mouse and hands-free productivity app for Windows built with Python, MediaPipe, OpenCV, Tkinter, and MySQL—supporting real-time hand-gesture cursor control, air-drawn PNG notes, wave-triggered countdown photo capture, and multi-profile MySQL storage.',
        highlights: [
          'Real-time MediaPipe & OpenCV hand landmark tracking for smooth hands-free cursor control.',
          'Air-drawn PNG notes and wave-triggered countdown photo capture without touching peripherals.',
          'Guided username & 5-finger registration flow backed by multi-profile MySQL storage.',
        ],
        tags: ['Python', 'MediaPipe', 'OpenCV', 'Tkinter / MySQL'],
        artworkSrc: 'assets/images/projects/ai-ml/discovereyes-mockup.svg',
        artworkAlt: 'DiscoverEyes computer vision interface preview',
        mediaFit: 'framed',
        gallery: [
          {
            src: 'assets/videos/highlights/discovereyes-highlights.mp4',
            alt: 'DiscoverEyes finger air mouse and hand registration walkthrough video',
            caption: 'DiscoverEyes live walkthrough: onboarding, 5-finger registration & gesture control',
            mediaFit: 'framed',
            mediaType: 'video',
          },
          {
            src: 'assets/images/projects/ai-ml/discovereyes-mockup.svg',
            alt: 'DiscoverEyes AI vision visual overview',
            caption: 'DiscoverEyes computer vision telemetry concept',
            mediaFit: 'framed',
          },
        ],
        links: {
          repoUrl: 'https://github.com/andrewjrlimpiada34-afk/DiscoverEyes',
        },
      },
    ],
  },
  {
    id: 'design',
    title: '3D & UI Designs',
    shortLabel: '3D & UI',
    dotColor: '#FBBC04',
    note: 'Blender 3D hardware modeling & product layouts',
    tags: ['Blender 3D', 'CAD / STL', 'Product Layout', '3D Printing'],
    glyph: 'cube',
    defaultTopic: '3D / UI Design',
    projects: [
      {
        id: 'ilamp-blender',
        title: 'Blender layout for iLamp',
        category: '3D Enclosure & Assembly',
        filterGroup: 'Blender 3D',
        year: '2026',
        role: '3D & Product Designer',
        status: '3D Layout · Mockup',
        tone: 'tone-yellow',
        summary:
          'Complete 3D Blender assembly layout for iLamp—LED head, articulated arm, display bezel, phone dock, and base.',
        overview:
          'Full mechanical and aesthetic 3D layout modeled in Blender for the iLamp R05 smart desk lamp prototype, planning internal clearances, articulated hinge geometry, screen mounting, side phone cradle, and print-ready STL parts. (Showing Blender viewport mockup until final renders are uploaded.)',
        highlights: [
          'Modular multi-part assembly covering LED head, hinged arm, TFT bezel, phone dock, and ESP32 base.',
          'Designed directly for FDM 3D printing tolerances and clean cable routing.',
          'Viewport mockup closely mirrors the physical iLamp R05 hardware silhouette until final renders are added.',
        ],
        tags: ['Blender 3D', '3D Printing', 'Product Design', 'Mockup'],
        artworkSrc: 'assets/images/projects/design-3d/ilamp-blender-mockup.svg',
        artworkAlt: 'Blender 3D viewport mockup showing the iLamp modular assembly layout',
        mediaFit: 'framed',
      },
    ],
  },
];

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: '01',
    label: 'Discover',
    color: 'blue',
    title: '01. Discover — Scope & constraints',
    desc: 'Clarify goals, user flows, target devices, and hardware requirements through consultations before designing UI screens or schematics.',
    tags: ['Requirements', 'User Flows', 'Consultations'],
  },
  {
    number: '02',
    label: 'Architect',
    color: 'red',
    title: '02. Architect — Structure systems cleanly',
    desc: 'Map component hierarchies, REST API contracts, 3D assemblies, and responsive UI tokens that scale without clutter.',
    tags: ['UI Tokens', 'API Schema', '3D / PCB Layout'],
  },
  {
    number: '03',
    label: 'Build',
    color: 'yellow',
    title: '03. Build — Iterate end to end',
    desc: 'Write modular frontend, backend, AI vision, and firmware code—developing desktop, mobile, and hardware side by side.',
    tags: ['Full-Stack Code', 'ESP32 / RPi', 'OpenCV / ML'],
  },
  {
    number: '04',
    label: 'Test',
    color: 'teal',
    title: '04. Test — Validate hardware & software',
    desc: 'Run real-world bench verification, camera inference calibration, edge-case QA, and cross-screen responsiveness checks before release.',
    tags: ['Bench Testing', 'CV Calibration', 'QA Verification'],
  },
  {
    number: '05',
    label: 'Ship',
    color: 'green',
    title: '05. Ship — Polish, document & launch',
    desc: 'Finalize deployment, performance optimization, error handling, and clean documentation so every build feels finished.',
    tags: ['Deployment', 'Performance', 'Docs'],
  },
];

/**
 * Candid behind-the-scenes Process photos stored in `public/assets/images/process/`.
 * Add more entries here anytime—each photo scatters organically around the Process stage.
 */
export const PROCESS_GALLERY: readonly ProcessPhoto[] = [
  {
    id: 'proc-adviser',
    src: 'assets/images/process/discover-adviser-review.jpg',
    alt: 'Reviewing project requirements and technical documentation with faculty adviser',
    tiltDeg: -6.5,
  },
  {
    id: 'proc-interview',
    src: 'assets/images/process/discover-stakeholder-interview.jpg',
    alt: 'Conducting stakeholder consultation for laboratory workflow constraints',
    tiltDeg: 5.5,
  },
  {
    id: 'proc-build',
    src: 'assets/images/process/build-labcab-dev.jpg',
    alt: 'Coding software alongside the physical LabCab smart cabinet build',
    tiltDeg: -5,
  },
  {
    id: 'proc-test',
    src: 'assets/images/process/test-beaker-cv.jpg',
    alt: 'Testing glassware computer vision detection live with a beaker and camera feed',
    tiltDeg: 6.2,
  },
];

export const INQUIRY_TOPICS: readonly InquiryTopic[] = [
  'Web App',
  'Embedded / IoT',
  '3D / UI Design',
  'Part-Time / Collab',
  'Something else',
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    icon: 'github',
    label: 'GitHub',
    href: 'https://github.com/andrewjrlimpiada34-afk',
    toastMessage: 'Opening GitHub profile',
  },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/andrew-limpiada-3299513b7/',
    toastMessage: 'Opening LinkedIn profile',
  },
  {
    icon: 'facebook',
    label: 'Facebook Page',
    href: 'https://www.facebook.com/profile.php?id=61592241719106',
    toastMessage: 'Opening Facebook Page',
  },
];

export const TOTAL_PROJECTS_COUNT = FOLDERS_DATA.reduce(
  (sum, folder) => sum + folder.projects.length,
  0
);
