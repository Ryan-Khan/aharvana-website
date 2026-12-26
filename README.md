# AHARVANA — Web Redesign (First Client Project)

> **Wholesome food. Rooted in tradition.**  
> A modern, interactive website redesign built for **AHARVANA**, a South Indian whole-foods brand based in **Villupuram, Tamil Nadu, India** (*FSSAI Lic. No. 22425374000354*).

This is my **first client website project** — transforming a static enquiry brochure into an expressive, responsive, editorial storefront experience while keeping every product fact, brand mark, contact detail, and ordering workflow authentic to the business.

---

## ✨ Highlights & Features

- **Authentic Brand Identity**
  - Uses AHARVANA's **original botanical tree emblem, serif wordmark, real product photography, and official downloadable business card**.
  - Features founder **S. Hemamalini's** story, the 4 natural ingredient commitments, all 7 everyday wellbeing pillars, honest allergen/label notes, and Villupuram contact details.

- **Signature AHARVANA Identity (Heritage Forest)**
  - Cohesive warm cream, deep forest green, terracotta brown & antique gold palette anchored directly to AHARVANA's brand card.

- **Rich 60fps Scroll & Motion System (Zero Dependencies)**
  - Full-bleed centered poster hero featuring **bespoke isolated studio food renders** (terracotta Multi-Millet Cereal centerpiece, Curry Leaf & Almond Laddus left edge, crispy Dosa & fluffy Idli right edge) overlapping a massive **`PURE.`** wordmark with scroll-exit parallax and spinning gold FSSAI stamp.
  - Sticky top scroll-progress bar & bottom-left circular SVG *Back to top* ring.
  - **Flavour Stage** — 3-slide mood switcher with horizontal ghost-word drift and 3D perspective spotlight.
  - **Craft Moments** — draggable curved photo arc with live parabolic card geometry.
  - **Kinetic Marquee Ribbon** that reacts to scroll velocity.
  - Staggered curtain `clip-path` photo reveals, subtle 3D card tilt on desktop hover, orbital founder emblem ring, and custom desktop `VIEW` cursor.
  - Full `@media (prefers-reduced-motion: reduce)` accessibility support.

- **Interactive Discovery & Real WhatsApp Ordering**
  - **Taste Compass** — 3-step product matcher plus keyword clue search.
  - **Filterable Pantry Catalogue** — all 7 active staples + *More products coming soon*, sorting, global quick search, and spring-bounce circular **Quick-Look** modals.
  - **WhatsApp Enquiry Bag** — multi-item quantity list, contact number selector (`+91 73959 93690` / `+91 93605 74386`), optional name/city/notes, live message preview, copy-to-clipboard, and one-click pre-filled `wa.me` launch (honestly reflecting live pricing & pack-weight confirmation instead of inventing fake prices).
  - **Journey Passport** — optional `localStorage` milestone tracker with confetti celebrations.
  - **FAQ Accordion** & **Mobile Sticky Call / WhatsApp / Bag bar**.

- **Vana — On-Device Mini-AI Guide (`vana-ai.js`)**
  - Runs 100% client-side with zero API keys, zero network requests, and instant offline replies.
  - Includes **Levenshtein typo tolerance**, synonym expansion, weighted intent scoring, **multi-turn follow-up memory** (e.g. *"add 2 milet cereel"* → *"is it sweet?"*), inline clickable product cards (`View` / `+ Add`), and live site actions (add/remove/clear bag, open bag, filter sections).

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
├── index.html          # Semantic layout, sections, modals, drawers & accessibility
├── styles.css          # Dual-theme CSS tokens, responsive layout & 60fps keyframes
├── app.js              # Scroll engine, Taste Compass, catalogue, WhatsApp bag & Passport
├── vana-ai.js          # On-device fuzzy NLP guide with memory & live actions
├── images/             # Official AHARVANA logo assets, business card & product photos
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

Then open `http://127.0.0.1:4173/` in your browser (or open `index.html` directly).

---

## 🛠️ Tech Stack

- **HTML5**, **CSS3** (Custom Properties, Grid/Flexbox, `clip-path`, `backdrop-filter`, Keyframes)
- **Vanilla JavaScript (ES6+)** (`requestAnimationFrame` scroll engine, `IntersectionObserver`, `localStorage`, fuzzy Levenshtein matcher)
- **Typography**: Google Fonts — *Bricolage Grotesque*, *Fraunces* (italic display), *DM Sans*
- **Zero frameworks / zero runtime dependencies**

---

## 📌 Brand & Attribution Note

This repository is a web design & frontend engineering showcase created as a **first client project** for **AHARVANA** (Founder & Proprietor: **S. Hemamalini**, Villupuram, Tamil Nadu). All brand names, official logo marks, product photography, business card, and FSSAI details belong to AHARVANA. Product images are illustrative serving suggestions; always check pack labels for current ingredients, pack sizes, allergens, and pricing.
