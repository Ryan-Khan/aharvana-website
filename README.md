<!-- rk-archival-hero -->
<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="assets/readme/banner-light.png" />
    <img alt="AHARVANA — Bilingual EN/TA Whole-Foods Storefront" src="assets/readme/banner-light.png" width="100%" />
  </picture>
</p>
<p align="center">
  <a href="https://ryan-khan.github.io/aharvana-website/"><img src="https://img.shields.io/badge/Live-GitHub%20Pages-9b4b22.svg?style=flat-square" alt="Live Storefront" /></a> <img src="https://img.shields.io/badge/Lang-EN%20%E2%86%94%20%E0%AE%A4%E0%AE%AE%E0%AE%BF%E0%AE%B4%E0%AF%8D-254032.svg?style=flat-square" alt="Bilingual" /> <a href="https://github.com/Ryan-Khan/aharvana-website/releases"><img src="https://img.shields.io/github/v/release/Ryan-Khan/aharvana-website?style=flat-square&color=1b2d24" alt="Releases" /></a>
</p>
<p align="center">
  <a href="https://ryan-khan.github.io/"><strong>Portfolio &amp; Live Trials</strong></a> &middot; <a href="https://github.com/Ryan-Khan"><strong>@Ryan-Khan</strong></a> &middot; <a href="https://ryan-khan.github.io/aharvana-website/"><strong>Open Live Site ↗</strong></a>
</p>
<p align="center">
  <img src="assets/readme/preview.webp" alt="AHARVANA brand card and pantry storefront preview" width="92%" style="border-radius:10px;" />
</p>

---

# AHARVANA — Web Redesign (First Client Project)

> **Wholesome food. Rooted in tradition.**  
> A modern, interactive, zero-dependency website redesign built for **AHARVANA**, a South Indian whole-foods brand based in **Villupuram, Tamil Nadu, India** (*FSSAI Lic. No. 22425374000354*).

- **Live Website (GitHub Pages):** https://ryan-khan.github.io/aharvana-website/
- **Fullscreen Map Demo:** https://ryan-khan.github.io/aharvana-website/map-demo.html
- **Full Version History:** [CHANGELOG.md](CHANGELOG.md) & [GitHub Releases](https://github.com/Ryan-Khan/aharvana-website/releases) (`v1.0.0` → `v1.33.0`)

This is my **first client website project** — transforming a static enquiry brochure into an expressive, responsive, editorial storefront experience while keeping every product fact, brand mark, contact detail, and ordering workflow authentic to the business.

---

## ✨ Highlights & Features

- **Authentic Brand Identity (Heritage Forest)**
  - Uses AHARVANA's **original botanical tree emblem, serif wordmark, and official downloadable business card**.
  - Warm cream, deep forest green, terracotta brown & antique gold palette anchored directly to the brand card.
  - Features founder **S. Hemamalini's** story, 4 ingredient commitments, 7 everyday wellbeing pillars, honest allergen/label notes, and Villupuram contact details.

- **60fps Scroll Choreography & Visual Craft (Zero Dependencies)**
  - **Poster Hero** — Bespoke studio cutouts (Multi-Millet Cereal centerpiece, Curry Leaf & Almond Laddus left, crispy Dosa & fluffy Idli right) overlapping a bold **`PURE.`** wordmark with scroll parallax and rotating gold FSSAI stamp.
  - **Scroll-Driven Flavour Stage** — Sticky monochrome mood themes (`peach`, `sage`, `ivory`), strictly scroll-locked progression, and 8 real studio-lit photographic floating ingredient cutouts (`39 KB` total).
  - **Craft Moments Gallery** — Sticky vertical-to-horizontal fanned portrait arc with a curved golden horizon line.
  - **Cinematic India → Tamil Nadu Atlas (`#origins` & `map-demo.html`)** — Built from real open-source TopoJSON (`udit-001/india-maps-data`, **35 states & UTs**, **37 Tamil Nadu districts**). As of **`v1.33.0`**, baked into **3 flat GPU-composited WebP atlas layers** with unscaled native-Retina HTML pins (cutting `index.html` by **`71.1 KB / -53.3%`** and eliminating mobile SVG re-tessellation).
  - **4-Tier Adaptive Device Engine (`device-profile.js`, `scripts/device_audit.py`)** — Dynamically profiles `micro` (2 GB Android Go) → `lite` (iPhone XR) → `balanced` → `ultra` (desktop) with live FPS thermal downshift governor and deferred Three.js loading.
  - **Custom Circle Desktop Cursor**, kinetic scroll-velocity marquee, staggered `clip-path` reveals, top progress bar, circular back-to-top ring, and full `prefers-reduced-motion` support.

- **Bilingual `EN ↔ தமிழ்` Switch & Audio Polish**
  - Complete end-to-end Tamil localization paired with **Anek Tamil** (display), **Noto Serif Tamil** (editorial accents), and **Noto Sans Tamil** (body) plus a spring sliding-pill toggle with crossfade/lift transitions.
  - **Organic Web Audio Soundscape (`sounds.js`)** — Synthesized clicks, ceramic add chimes, bamboo tab detents, language bell swaps, and a mute toggle.
  - **Snappy Branded Preloader (`loader.js`)** — Waits for critical fonts and decoded **808 KB** WebP assets before lifting the curtain.

- **Guided Discovery & Real WhatsApp Ordering**
  - **Taste Compass** — Clean 3-step visual matcher (no clutter text inputs).
  - **Starter Bundles** (`#bundles`) & **Gifting / Bulk Order Builder** (`#bulk`) with live WhatsApp message preview.
  - **Filterable Pantry Catalogue** — All 7 active staples + *More products coming soon*, sorting, global quick search, 3-step **Prep Strip**, Quick-Look modals, and **Print / Save PDF Catalogue**.
  - **Ask Vana (Button-Guided Pantry Assistant)** — Tabbed question picker (`Popular`, `Products`, `Ordering`, `Ingredients`) + 2×2 interactive quick-action dock (`Plan my day`, `Compare laddus`, `How to order`, `Enquiry bag →`), multi-turn memory, inline product cards, and live bag actions.
  - **Upgraded WhatsApp Enquiry Bag** — `AHV-XXXX` reference ID, Indian date, order type & callback time selectors, quantity list, contact number switcher (`+91 73959 93690` / `+91 93605 74386`), live message preview, copy-to-clipboard, and one-click `wa.me` launch.
  - **Journey Passport** — Optional `localStorage` milestone tracker with confetti celebrations.

---

## 📦 Featured AHARVANA Products

| Category | Products |
| --- | --- |
| **Breakfast & meals** | Multi-Millet Cereal · No Rice Idli & Dosa Premix Powder |
| **Wholesome snacks** | Curry Leaves & Almonds Laddu · Sesame & Almonds Laddu |
| **Pantry essentials** | Groundnut Chutney Premix Powder · Red Soil (Semman) Sprouted Toor Dal · Moringa & Kuppaimeni Infused Sea Salt |

---

## 🗂️ Project Structure

```text
aharvana-website/
├── index.html          # Semantic layout, sections, inline TopoJSON atlas, modals & drawers
├── map-demo.html       # Standalone 100vw × 100vh India → Tamil Nadu scroll-zoom demo
├── styles.css          # Theme tokens, bilingual typography, responsive layout & keyframes
├── app.js              # Scroll engine, Taste Compass, catalogue, WhatsApp bag & Passport
├── extras.js           # Bundles, Bulk Builder, 3-act India→TN zoom map, PDF print & EN/Tamil toggle
├── vana-ai.js          # Button-guided client-side pantry guide with multi-turn memory
├── sounds.js           # Organic Web Audio UI soundscape with mute toggle
├── loader.js           # Branded preloader with decoded WebP asset retention
├── images/             # Official AHARVANA logo assets, business card, WebP photos & ingredient cutouts
├── CHANGELOG.md        # Complete version-by-version release history (v1.0.0 → v1.11.0)
├── .gitignore
└── README.md
```

---

## 🚀 Run Locally

No build step or package installation required — pure HTML, CSS, and vanilla JavaScript.

```bash
git clone https://github.com/Ryan-Khan/aharvana-website.git
cd aharvana-website
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:4173/` (or `http://127.0.0.1:4173/map-demo.html` for the standalone map demo).

---

## 🛠️ Tech Stack

- **HTML5**, **CSS3** (Custom Properties, Grid/Flexbox, `clip-path`, `backdrop-filter`, Keyframes)
- **Vanilla JavaScript (ES6+)** (`requestAnimationFrame`, `IntersectionObserver`, `Web Audio API`, `localStorage`)
- **Cartography**: Official-boundary India TopoJSON (`udit-001/india-maps-data`) compiled to inline SVG
- **Typography**: Google Fonts — *Bricolage Grotesque*, *Fraunces*, *Playfair Display*, *DM Sans*, *Anek Tamil*, *Noto Serif Tamil*, *Noto Sans Tamil*
- **Media**: Right-sized WebP photography (`808 KB` total) + extracted ingredient sprites (`39 KB` total)
- **Zero frameworks / zero runtime dependencies**

---

## 📌 Brand & Attribution Note

This repository is a web design & frontend engineering showcase created as a **first client project** for **AHARVANA** (Founder & Proprietor: **S. Hemamalini**, Villupuram, Tamil Nadu). All brand names, official logo marks, product photography, business card, and FSSAI details belong to AHARVANA. Product images are illustrative serving suggestions; always check pack labels for current ingredients, pack sizes, allergens, and pricing.
