# Changelog

All notable versions of the **AHARVANA** website redesign (`Ryan-Khan/aharvana-website`) are documented here chronologically and published as tagged **GitHub Releases**.

Live site: https://ryan-khan.github.io/aharvana-website/  
Fullscreen map demo: https://ryan-khan.github.io/aharvana-website/map-demo.html

---

## [v1.33.0] — 2026-12-29
### Pure-GPU Baked WebP Map Atlas — 100% Zero-SVG-Lag India → Tamil Nadu Zoom
- **Baked GPU WebP Atlas (`images/map-india.webp`, `images/map-tn-base.webp`, `images/map-tn-districts.webp`, `index.html`, `styles.css`):** Replaced the massive **73 KB inline `#indiaAtlasSvg` (`4,999` vertices, `72` paths, `40` `vector-effect="non-scaling-stroke"`, `2` unused `<filter>` defs)** with **3 razor-sharp transparent WebP textures** baked directly from the exact original SVG paths (soft drop shadows pre-baked for **0 ms runtime GPU cost**!). **`index.html` shrank by `71.1 KB` (`133 KB` → `62 KB`, `-53.3%`)!**
- **Removed All 5 Infinite SMIL `<animateMotion>` Loops (`extras.js`):** Eliminated the 5 hidden `<animateMotion repeatCount="indefinite">` route beads that forced iOS Safari WebKit to continuously repaint the entire 4,999-vertex SVG even at `opacity: 0`.
- **Zero Per-Frame `border-radius` Re-Masking & Visibility Culling (`extras.js`, `styles.css`):** Replaced per-tick `portal.style.borderRadius` mutation with a single-shot `.is-full` toggle at `tExpand >= 0.985`, switched scroll zoom to direct `translate3d(tx, ty, 0) scale(s)` on flat GPU image quads, added `visibility: hidden` culling on hidden layers, and removed 6 nested `will-change: opacity` tiled backing layers.
- **Unscaled Native-Retina HTML Origin Pins (`index.html`, `styles.css`, `extras.js`):** Replaced SVG-scaled pin text with crisp native HTML `<button>` pins projected onto exact GPS screen coordinates (immune to iOS Safari URL-bar height shifts, zero blur at `5.2×` zoom, easier phone tap targets).
- **Snappier Phone Scroll Response (`extras.js`):** Tuned mobile exponential smoothing speed to `15.0` (vs `10.5` desktop) so the dive tracks iOS touch momentum tightly with zero sluggish tail.
- **Flat GPU Quads (`5×` Native TN Backing + `max-width: none`):** Replaced ancestor-scaled parent transform with direct flat-quad transforms (`370×480` backing size for `[74×96]` Tamil Nadu box so scale stays `0.7×–1.3×`), yielding 100% razor-sharp district lines & soft shadows on phones & desktop with zero GPU upscaling blur.
- **Mobile HUD Fit & Cache-Busters:** Added `overflow: hidden` + narrow-phone (`<= 390px`) sizing on `.atlas-hud-bar` so the progress rail never clips on `360px` Android Go screens; bumped `loader.js?v=47`, `styles.css?v=64`, `extras.js?v=55`, `sw.js` `aharvana-pwa-v22`.

---

## [v1.32.0] — 2026-12-29
### Low-Tier Device Rescue — Removed Scaling SVG Drop-Shadows, Fixed Moments Loop & Mobile Flavour Stage
- **Removed Scaling SVG `feDropShadow` Filters (`index.html`, `styles.css`):** Eliminated `filter="url(#inShadow)"` (34 states!) and `filter="url(#tnSpotlightShadow)"` (Tamil Nadu scaling `5.2×`!) — the #1 remaining GPU/CPU killer causing map zoom stutter on **iPhone XR**, budget Androids, and mid-tier phones! Added `contain: strict` on `micro` tier (`contain: layout style` on `lite`/`balanced`) and disabled heavy radar/dash/touch-pointer layers on `micro` for locked smooth FPS even on **1–2 GB RAM** devices.
- **dt-Independent Moments Fan Arc (`app.js`):** Upgraded `momentsCtrl.tick()` from fixed `* 0.14` lerp to true exponential smoothing (`1 - Math.exp(-dt * 9.6)`), matching Apple-style buttery scroll identically across 60 Hz & 120 Hz screens.
- **Mobile Flavour Stage & Floating Button Polish (`styles.css`):** Tightened `.stage-copy`/`.stage-desc` horizontal padding & max-width (`34ch`) so text never clips near narrow phone edges, and tucked `.float-left .top-btn` to a clean `38px` circle on `<= 680px`.
- **Cache-Busters:** `styles.css?v=63`, `app.js?v=55`, `sw.js` `aharvana-pwa-v21`.

---

## [v1.31.0] — 2026-12-29
### Apple.com-Grade Pure-GPU Map Zoom & Smooth Scroll Overhaul
- **Fixed Laggy India → Tamil Nadu Map Zoom (`extras.js`, `styles.css`):**
  - **Eliminated per-frame `svg.setAttribute("viewBox", ...)`** (which forced CPU re-tessellation of hundreds of state/district polygons every scroll frame!). Locked `viewBox="0 0 600 540"` **once** and rewrote the entire zoom & pan to **pure GPU `transform: translate3d(tx, ty, 0) scale(s)`**.
  - **Eliminated fullscreen `clip-path: inset(...)` mask repaints** on `.atlas-portal` and `.atlas-portal-frame` — replaced with silky GPU `transform: translate3d() scale()` + `border-radius` fade.
  - **Removed conflicting `transition: opacity 0.12s linear`** on scroll-driven SVG layers (`labels`, `otherStates`, `districts`, `tnHalo`, `liveLayer`) and skipped DOM writes when delta `< 0.004`.
  - **Eliminated `getBoundingClientRect()` reflow inside `tickMap()`** (now uses cached `mapTop` / `mapTravel` with `stableVh` locked against iOS Safari toolbar bounce).
  - Paused continuous `radar-ping` / `route-dash` SVG animations on mobile `<= 960px` so zoom stays **buttery 60/120 FPS**.
- **Cache-Busters:** `styles.css?v=62`, `extras.js?v=54`, `sw.js` `aharvana-pwa-v20`.

---

## [v1.30.0] — 2026-12-29
### Real Load-Speed Overhaul Across Every Device (`-654 KB` Initial JS, `-225 KB` PNGs, Instant Repeat Loads)
- **Lazy 3D WebGL Loading (`index.html`):** Deferred `three.min.js` (`603 KB`) + `bowl-scene.js` (`51 KB`) until scrolling within `900px` of `#bowl-film` (`IntersectionObserver`) — slashing initial JS download/parse by **`654 KB`** on every phone. Automatically uses the crisp CSS `#flavour-stage` on `micro` / Data-Saver phones for zero lag.
- **Swapped Heavy Legacy PNGs → WebP (`index.html`, `extras.js`):** Replaced `logo-emblem.png` (`296 KB`) with `logo-emblem.webp` (`71 KB` — **`-225 KB`**) and added `fetchpriority="high"` preload for it.
- **Combined Render-Blocking Font Request (`index.html`):** Merged `Fraunces` + `Pixelify Sans` into a single Google Fonts stylesheet request (saving a full mobile DNS/CSS round-trip) and added `defer` on all 4 app scripts.
- **Device-Aware Staggered Preloader (`loader.js`):** Instant **`0 ms`** reveal on same-session repeat visits, capped first-load curtain at **`950–1,100 ms`** (down from `2,400 ms`), skips eager offscreen preloading on `micro` / Data-Saver, and staggers decoding **2-at-a-time** on `lite` (`iPhone XR`) so scrolling never stutters.
- **`content-visibility: auto` (`styles.css`):** Skips off-screen layout/paint for 7 below-the-fold sections until scrolled near (`contain-intrinsic-size: auto 720px`). Cache-busters bumped (`loader.js?v=46`, `styles.css?v=61`, `extras.js?v=53`, `sw.js` `aharvana-pwa-v19`).

---

## [v1.29.0] — 2026-12-29
### Universal 4-Tier Adaptive Engine + Live FPS Thermal Auto-Downshift (Budget → Mid → Flagship)
- **4-Tier Hardware Profiler (`device-profile.js`):** Expanded to **`micro` | `lite` | `balanced` | `ultra`** using viewport/DPR, iOS model heuristics, `deviceMemory`, `hardwareConcurrency`, **`navigator.connection.saveData` / 2G**, and **`WEBGL_debug_renderer_info`** GPU tiering (Mali-4xx, Adreno 2xx–5xx, SwiftShader, mid-range Mali-G/Adreno 61x/62x, flagships, desktops).
- **Zero-Stutter Live Thermal Governor (`bowl-scene.js`):** Monitors rolling 28-frame active scroll speed — if ANY phone drops below **~34 FPS (`avgMs > 29 ms`)**, it smoothly downshifts one tier live (lowering DPR, shadow mode, and glass blur) with zero page reload.
- **Budget `micro` Tier (`styles.css`):** Crisp zero-blur translucent chrome (`backdrop-filter: none`), `256` disabled shadows (`shadows: false`), `192` textures, `DPR 1.0`, `skipIdle` 1/5 throttle, and instant GPU opacity/transform reveals for 1–2 GB Android Go & legacy phones.
- **14-Device Python Auditor (`scripts/device_audit.py`):** Sweeps budget Android Go, mid-range Snapdragon, iPhone SE/XR/13/15 Pro/16 Pro Max, Galaxy S24/Ultra, iPad, MacBook Air & 1080p Desktop — **14/14 PASS, 8/8 checks PASS**. Cache-busters bumped (`device-profile.js?v=2`, `styles.css?v=60`, `bowl-scene.js?v=16`, `sw.js` `aharvana-pwa-v18`).

---

## [v1.28.0] — 2026-12-29
### Adaptive Multi-Device Engine — Tuned Specifically for iPhone XR (`414×896@2x`) & Every Screen Tier
- **New `device-profile.js` Runtime Profiler:** Detects exact viewport dimensions, DPR, orientation, iOS WebKit class (`iphone-xr` `414×896@2`, `iphone-compact`, `iphone-classic-oled`, `iphone-modern`, `iphone-promax`, `ipad`, `android-compact`, `tablet`, `desktop`), and sets `data-device`, `data-tier="lite|balanced|ultra"`, `--stable-vh`, `--blur-ui`, and `--blur-glass`.
- **iPhone XR / A12 3 GB RAM WebGL & Animation Overhaul (`bowl-scene.js`, `styles.css`):**
  - Replaced iOS-WebKit-laggy **`clip-path` product-card photo reveals** with pure GPU `transform` + `opacity` reveals.
  - Tuned `lite` tier (`iPhone XR / 11`, SE, classic OLED): DPR capped at **`1.25` (`518×1120` — 2× fewer pixels)**, **`512×512` `PCFShadowMap`** (vs `1024` soft), **`256×256` procedural textures (4× less VRAM & startup paint!)**, throttled milk-pour normals/tube rebuilds (`64 ms`, `14×7`), **idle WebGL render skip** to eliminate A12 thermal throttling, and capped frosted-glass blur (`22px → 8px` / `18px → 6px`) while keeping **100% identical design and animations**.
- **New Python Dimension & GPU Budget Auditor (`scripts/device_audit.py`):** Accepts any custom `--dims WxH[@DPR]` input or audits all 10 real-world device presets automatically. Cache-busters bumped (`device-profile.js?v=1`, `styles.css?v=59`, `bowl-scene.js?v=15`, `sw.js` `aharvana-pwa-v17`).

---

## [v1.27.1] — 2026-12-29
### iPhone & iOS Safari Animation Polish — ProMotion 120 Hz, Tactile Spring Physics & Stable 3D Scroll
- **Fixed iOS Safari 3D Scroll Jump & GC Stutter (`bowl-scene.js`, `bowl-scene.css`):** Guarded WebGL resize against Safari's collapsing address bar (`< 140px` height bounce ignored), kept crisp mobile DPR (`1.75` max), switched scroll/card smoothing to snappy dt-independent exponential curves (`8.2` / `7.4` for 60 Hz & 120 Hz ProMotion iPhones), guarded `setViewOffset()` rebuilds when idle, throttled mobile milk-pour normal/tube rebuilds (`52–56 ms`) to cut WebKit GC stutter, and added GPU layer compositing (`translateZ(0)`, `backface-visibility: hidden`) on `.f-stage`, canvas, and cards.
- **Silky ProMotion Map Zoom & Touch Pointer (`extras.js`, `app.js`):** Upgraded India → Tamil Nadu map scroll zoom (`1 - Math.exp(-dt * 11)`) and live mobile touch pointer (`1 - Math.exp(-dt * 18)`) to dt-independent smoothing with stable viewport height locking (`stableVh`). Lowered `.reveal` `IntersectionObserver` threshold (`0.12` → `0.06`, `rootMargin: -20px`) so tall mobile cards never stall invisible.
- **Native-App iPhone Micro-Animations & Frosted Glass (`styles.css`):** Added missing `-webkit-backdrop-filter` prefixes across 6 glass components, `-webkit-tap-highlight-color: transparent` + `touch-action: manipulation`, smooth `-webkit-overflow-scrolling: touch` + `overscroll-behavior-y: contain` on sheets/drawers, spring press `:active` scale feedback on buttons/cards/tabs/bottom bar, silky cubic-bezier drawer/modal bottom-sheet entrances, and gentle `0.2s` non-vestibular fades under iOS Reduce Motion / Low Power Mode instead of harsh snaps. Bumped asset versions (`styles.css?v=58`, `bowl-scene.css?v=8`, `app.js?v=53`, `extras.js?v=52`, `bowl-scene.js?v=14`, `sw.js` `aharvana-pwa-v16`).

---

## [v1.27.0] — 2026-12-28
### Polished `v1.26.0` Release — Smooth Micro-Transitions, Restored Sound Toggle, Upgraded Achievement Toast & SEO
- **Fixed Broken Global Animations (`styles.css`):** Replaced the blanket `*, *::before, *::after { animation-duration: .01ms !important }` rule (which killed modal springs, Vana glass overlay, drawer slides & loader feedback) with targeted hiding of loud decorative elements while preserving calm, purposeful UI micro-transitions and full `prefers-reduced-motion` support.
- **Restored Working Sound Toggle (`index.html`, `sounds.js`):** Kept audio calmly **OFF by default** on first visit while restoring the header `#soundToggle` button + `localStorage` persistence so visitors can actually toggle cooking & UI sounds ON/OFF anytime (previously permanently silenced with no toggle!).
- **Upgraded Dark Block-Game Achievement Popup (`styles.css`, `app.js`):** Consolidated duplicate `.ach` CSS blocks into one crisp dark block-game popup with a sharper **pixel millet-and-dates bowl + warm steam wisps** icon, repositioned cleanly **below the sticky header** (`top: 92px` desktop / `74px` mobile — zero overlap with Bag button!), added **click-to-dismiss**, **full Tamil localization** (`சாதனை திறக்கப்பட்டது!` + Tamil milestone names), subtle `badge` chime when unmuted, and removed dead `confettiBurst()` call.
- **Modal Image & SEO Polish (`index.html`):** Switched `#pmImg` inside the hidden Quick-Look modal back to `loading="eager"` (zero blank flash on open), added `readyState === "complete"` guard to the deferred 3D loader, added complete Twitter/OG tags (`og:site_name`, `og:image:alt`, `twitter:title`, `twitter:description`, `twitter:image`, `robots`), and enriched verified `LocalBusiness` JSON-LD (`description`, `servesCuisine`, `founder`). Bumped cache-busters (`styles.css?v=57`, `app.js?v=52`, `sounds.js?v=23`, `sw.js` `aharvana-pwa-v15`).

## [v1.26.0] — 2026-12-28
- Darker block-game achievement popup with pixel food bowl icon.

---

## [v1.25.0] — 2026-12-28
- Block-style "Achievement unlocked!" popup for Journey Passport milestones.

---

## [v1.24.0] — 2026-12-28
- Calmer green and off-white palette; removed orbs, grain, marquee, stamps, confetti and custom cursor; no looping animation; sounds off by default.

---

## [v1.23.0] — 2026-12-28
### Speed, readability, sharing and accessibility
- 3D scripts load after the page; below-hero images lazy-load.
- Raised tiny text to 11px, added skip link.
- Added Open Graph, canonical and LocalBusiness data. `sw.js` cache v11.

---

## [v1.22.1] — 2026-12-28
### Sculpted Artisan Wooden Spoon (`#bowl-film`)
- **Concave Hand-Carved Scoop (`bowl-scene.js`):** Replaced the flat concentric-ring disc & dowel rod with a custom parametric **teardrop concave spoon bowl** (`sbGeo`, hollowed inside, rounded belly underneath, solid rim thickness).
- **Arched Neck & Flared Paddle Handle (`shGeo`):** Lofted a continuous flattened-oval handle along a graceful `CatmullRomCurve3` clearing the terracotta bowl rim cleanly (`r = 1.42, y = 1.15` vs rim crest `1.06` — zero clipping!) and flaring into a rounded ergonomic handle tail.
- **Lengthwise Honey-Teak Grain (`spoonTex`):** Replaced the bullseye/screw texture wrap with longitudinal fine wood fibers and satin hand-oiled `clearcoat: 0.42` sheen, plus a gentle tilt settle when the spoon enters (`0.88–0.96`). Bumped `bowl-scene.js?v=13` and `sw.js` cache to `aharvana-pwa-v10`.

## [v1.22.0] — 2026-12-28
### Completed All Remaining 3 Editorial Studio Photos (WebP)
- **Generated & Matched the Entire Pantry Shoot (`images/`):**
  - `sprouted-toor-dal.webp` (`800×600`, `94 KB`): Matte terracotta bowl of plump golden sprouted toor dal with fresh pale sprouts, scattered dry lentils, and earthy red Semman clay soil mound on textured beige handloom linen.
  - `moringa-sea-salt.webp` (`800×600`, `96 KB`): Matte terracotta bowl of coarse sparkling sea salt crystals infused with bright dried green moringa & kuppaimeni leaf powder, fresh moringa sprig, serrated kuppaimeni leaf, and pure crystal salt pile.
  - `pantry-assortment.webp` (`800×600`, `131 KB`): Overhead 3/4 arrangement of 5 terracotta & carved dark wood bowls filled with golden millet, red ragi, green whole moong, yellow toor dal, glossy dates, toasted almonds, and dried millet/wheat stalks.
- Bumped image cache-busters to `?v=24` (`app.js?v=50`) and `sw.js` cache to `aharvana-pwa-v9`.

## [v1.21.2] — 2026-12-28
### Fixed Dosa Spreading Ladle & Ghee Spoon Clash (`#kitchen-film`)
- **Zero Utensil Overlap (`bowl-scene.js`):** Separated the **gundu karandi** (`0.008–0.124`, exits cleanly **right**), added a clean breathing gap (`0.124–0.130`), then brought the **brass ghee spoon** in from the **opposite left side** (`0.130–0.200`, drizzles `0.136–0.184` at `y = 1.78` so the stream kisses the dosa cleanly). Golden-brown toast (`0.165–0.222`) and spatula fold (`0.222–0.262`) follow with zero overlap.
- Synced `TITLES2` chapter timestamps and bumped `bowl-scene.js?v=12` + `sw.js` cache to `aharvana-pwa-v8`.

## [v1.21.1] — 2026-12-27
### Realistic Multi-Lobed Swirling Kitchen Steam (`#kitchen-film`)
- **Procedural Wispy Steam Texture (`bowl-scene.js`):** Replaced the flat radial dot sprite with a custom `256×256` multi-lobed asymmetric warm-ivory cloud texture (`wisp()`).
- **Spinning, Curling, Sunlit Plumes:** Upgraded `steam()` to **`64` desktop / `42` mobile** rotating sprites tinted with subtle warm ivory/cream tones, dual-frequency S-curve drift, buoyant vertical expansion, and smooth opacity fade-in/out (`0.32`–`0.42` peak).
- **Contextual Steam Physics:** Delicate wisps curl right off the sizzling ghee-dosa (`0.12–0.26`), steam **leaks outward around the closed idli steamer lid rim** (`ringMix: 0.92`), billows sharply upward as the lid lifts (`0.455–0.52`), and settles into gentle comforting trails on the freshly served banana leaf (`0.50–0.61`). Bumped `bowl-scene.js?v=11` and `sw.js` cache to `aharvana-pwa-v7`.

## [v1.21.0] — 2026-12-27
### Gundu Spoon Swirl, Ghee-Then-Golden-Brown Dosa Sequence, Dedicated SFX & Mute Button Removed
- **Authentic South Indian Dosa Choreography (`bowl-scene.js`):**
  1. **Pour (`0.008–0.048`):** Stainless-steel round **gundu karandi** tilts and pours lentil batter onto the hot tawa (`batterPour` SFX).
  2. **Spread (`0.048–0.122`):** The **gundu karandi** presses down and spirals outward round-and-round (`ang = sp * 22`) spreading the dosa wide and thin beneath it (`ladleSwirl` SFX), then lifts off.
  3. **Ghee (`0.122–0.175`):** Gleaming **brass ghee spoon** drizzles a shimmering golden stream of melted ghee over the dosa (`gheeSizzle` SFX), leaving glossy droplets & a rich clearcoat sheen puddle.
  4. **Golden-Brown Toast (`0.15–0.215`):** **After** the ghee hits the hot surface, the dosa toasts into rich crispy golden-brown lace (`dosaToast` SFX).
  5. **Spatula Fold (`0.215–0.258`):** Flat steel **dosai karandi** slides under the edge and folds the dosa cleanly in half (`fold` SFX).
- **Mute Button Removed (`index.html`, `sounds.js`):** Removed `#soundToggle` from the header and cleared any prior mute flag so the organic cooking & UI soundscape stays active cleanly on interaction. Bumped `sounds.js?v=21`, `bowl-scene.js?v=10`, and `sw.js` cache to `aharvana-pwa-v6`.

## [v1.20.0] — 2026-12-27
### Rebuilt PBR 3D Cinema (`MeshPhysicalMaterial` + 3D Instanced Crumb Laddus + Grounded Feast)
- **Integrated Rebuilt PBR Engine (`bowl-scene.js`):** Upgraded both `#bowl-film` and `#kitchen-film` to **`MeshPhysicalMaterial`** with glossy `clearcoat` highlights (banana leaf wax, silky milk, golden ghee dosa crust, chutneys, glazed dates), soft **contact shadows**, organic `lumpy()`/`ellip()` food geometry, a **beveled glass-top gas stove** with 6-arm burner grate & additive glowing blue flames shared permanently across dosa & idli, and **`InstancedMesh` 3D crumbly date-almond-curry dough** (thousands of real 3D crumbs on the mash & **every single laddu**, plus 21 studded almond chips, glossy flax seeds & curry-leaf flakes per ball).
- **Fixed Visual Alignment, Brass Plate & Spacing Bugs:** Restored warm golden **hammered brass** (`0xd4a44a`) on the rimmed uruli plate (replacing cold grey), fixed **`idli` Y-grounding** so fluffy idlis rest cleanly *on top of* the banana leaf (`+0.03`) instead of sinking below it, hid the round uruli plate during the final feast so the 7 laddus + **5-leaf curry-leaf sprig** sit directly on the banana leaf with **zero sambar cup overlap** (`0.68` gap), lifted the top pyramid laddu cleanly (`1.42`), added smooth cookware lift/drop arcs, flame simmering during the swap, and `0.88` feast cup sizing.
- **Ghee Drizzle & Classic Coordinated Leaf Hop (`bowl-scene.js`):** Added a gleaming golden **brass ghee spoon** pouring a shimmering **melted ghee stream** (`gheeSpoon`, `gheeStream`) that spirals over the cooking dosa (`0.095–0.165`) leaving glossy golden droplets and a clearcoat ghee sheen puddle (with new **`Ghee.`** / **`நெய்.`** chapter + `sizzle` SFX, `12` total kitchen chapters). Restored the classic coordinated arc where **dosa hops from the left** and **4 fluffy idlis hop simultaneously from center-right** onto the **same banana leaf** at `0.50–0.565` (and symmetrically at the final feast).
- **Production Safety & Smoothness:** Restored WebGL `try/catch`, `webglcontextlost` guard & automatic `#flavour-stage` fallback, mobile `1024px` shadow map + lighter instanced crumb counts for smooth phone FPS, throttled milk `TubeGeometry` & ripple normal updates, **`smootherstep`** easing, and full `TITLES1`/`TITLES2` Tamil + Web Audio cooking SFX sync. Bumped `bowl-scene.js?v=9` and `sw.js` cache to `aharvana-pwa-v5`.

## [v1.19.0] — 2026-12-27
### Unified `Fraunces` Font, Shared Stove, Upgraded Laddus, Tamil Cinema, Cooking Sounds & Glass Vana Overlay
- **Exact Hero `PURE.` Font Everywhere (`index.html`, `bowl-scene.css`):** Unified `#bowl-film`, `#kitchen-film`, and map SVG labels onto **`Fraunces`** matching the hero's bold `PURE.` display wordmark (`font-weight: 900`, `opsz: 144`, uppercase wordmarks, crisp dot, zero fuzzy glow halo). Removed unused `Bricolage Grotesque` & `DM Sans` downloads.
- **One Shared Gas Stove for Both Dosa & Idli (`bowl-scene.js`):** Mounted a single `sharedStove` permanently on the granite counter (`K2`). Only the cookware swaps on top: the **cast-iron tawa** lifts gently left after folding the dosa (`0.255–0.31`), flames simmer softly during the swap (`0.255–0.335`), and the **steel idli steamer** lowers onto the **exact same glowing burner** (`0.275–0.335`) before both dishes hop onto the same banana leaf together.
- **Silky Scroll & Chapter Transitions (`bowl-scene.js`, `bowl-scene.css`):** Frame-rate-independent exponential damping (`1 - Math.exp(-dt * 6.5)`), **`smootherstep`** easing, smooth fade-and-lift chapter crossfades (`0.36s`), and `1s` mood color transitions.
- **Upgraded Artisanal Laddus & Authentic Leaf Proportions (`bowl-scene.js`):** Replaced the flat brass puck with a **sculpted rimmed brass uruli/thali**, enriched the date-almond-curry dough with glossy date-oil sheen + higher bump detail, studded **every laddu** with **3D roasted almond slivers & emerald curry-leaf bits**, added a **5-leaf fresh curry-leaf sprig**, tightened the 7-laddu jewel pyramid, and tuned leaf-relative scale (`0.40 ≈ 45%` of idli diameter).
- **Full Tamil (`தமிழ்`) Support & Editorial Tamil Fonts (`extras.js`, `styles.css`, `bowl-scene.css`, `bowl-scene.js`):** Upgraded Tamil display typography to **`Noto Serif Tamil`** (`wght 600–900`) paired with `Anek Tamil` & `Noto Sans Tamil`; translated all **6 `#bowl-film` chapters**, all **11 `#kitchen-film` chapters**, `.f-meta-bar` labels, and **`.f-card` spotlight cards** live on `aharvana:lang` switch.
- **Synthesized Cooking Soundscape (`sounds.js`, `bowl-scene.js`):** Added subtle Web Audio cooking SFX triggered cleanly on chapter transitions while scrolling (respecting Mute toggle & cooldown): clay `wheel`, silky `milkPour`, crisp `cerealDrop`, hot cast-iron **`sizzle`**, **`fold`**, `lidClink`, airy **`steamer`**, `leafServe`, `ladduDrop`, `ladduRoll`, and `feast`.
- **Frosted-Glass Vana Overlay (`styles.css`, `app.js`):** Turned `#vanaDrawer` from a solid opaque drawer into a floating translucent frosted-glass overlay (`backdrop-filter: blur(22px)`) with a subtle `14%` tinted backdrop on both desktop and mobile (floating rounded bottom sheet on phones). Bumped cache-busters (`styles.css?v=52`, `bowl-scene.css?v=7`, `app.js?v=49`, `extras.js?v=51`, `sounds.js?v=20`, `bowl-scene.js?v=8`, `sw.js` `aharvana-pwa-v4`).

## [v1.18.2] — 2026-12-27
### Balanced Final Banana-Leaf Feast Proportions (`#kitchen-film`)
- **True-to-Life Dish Scale (`bowl-scene.js`):** Rescaled the final feast (`F = 1`) so the **golden folded dosa** leads on the left (`scale 0.55 → 0.78`, gentle `0.08 rad` plated angle), the **4 fluffy idlis** sit plump center-front (`scale 0.50 → 0.68`), and the **7 dates & curry-leaf laddus** are authentically bite-sized (`scale 0.55 → 0.34`, stack height `1.03 → 0.64`) tucked neatly into the upper-right sweet corner instead of towering over the dosa.
- **Curved Sambar & Chutney Trio:** Positioned the 3 steel cups along the right curve of the banana leaf (sambar `0.80`, chutneys `0.72`) with clean spacing between every dish and balanced centering inside the leaf edges.
- **Lowered Feast Camera Focus:** Retuned final camera keyframe (`dist 10.2`) and `lookAt` (`y: +0.22`) so the entire spread sits dead-center beneath **`Feast.`** and above the caption. Bumped `bowl-scene.js` cache-buster to `?v=7`.

## [v1.18.1] — 2026-12-27
### Unified Banana-Leaf Serving (`Dosa + Idli` Together) + Original Editorial Accent Typography
- **Both Dosa & Idli Cook First, Then Serve Together (`bowl-scene.js`):** Updated `#kitchen-film` so the granite counter (`K2`) stays on stage continuously while **dosa** cooks and folds (`0.00–0.26`), rests warmly aside (`0.26–0.305`), and **idlis** steam & rise (`0.28–0.52`). Both then hop together onto the **same banana leaf** (`0.52–0.585`) alongside the **3 sambar & chutney steel cups** with verified spacing (dosa left, 4 idlis center-right, 3 cups along the right curve) right through the product hold card (`0.598`).
- **Removed Fuzzy Caption Highlight (`bowl-scene.css`):** Stripped the cream `text-shadow` glow halo from `.f-big` and `.f-cap` so every headline and caption renders razor-sharp directly over the scene.
- **Restored Signature AHARVANA Accent System on Both 3D Films (`index.html`, `bowl-scene.css`, `bowl-scene.js`):** Added `Bricolage Grotesque` + `DM Sans` back alongside `Fraunces` so `#bowl-film` and `#kitchen-film` share the site's original editorial pairing — bold geometric display wordmarks with colored accent dots (`Pure.`, `Poured.`, `Served.`), subtle top corner chapter metadata (`.f-meta-bar`), tracked eyebrow labels with colored dots (`.f-eyebrow`), italic `Fraunces` accent endings (`Dosa & idli together on *the leaf.*`), smooth chapter swap transitions, gradient bottom progress rails, and upgraded `.f-card` spotlight cards with slide number pills & button sheen. Bumped `sw.js` cache to `aharvana-pwa-v3`.

## [v1.18.0] — 2026-12-27
### Interactive 3D Three.js Scroll Films (`#bowl-film` & `#kitchen-film`) + All-Fraunces Editorial Typography
- **Local Three.js `r128` Bundle (`three.min.js`):** Bundled locally (`~149 KB` gzipped) for instant load, zero external CDN dependency, and full offline PWA compatibility.
- **3D Muesli Bowl Film (`#bowl-film`, `bowl-scene.js`, `bowl-scene.css`):** Full-screen sticky WebGL PBR scene with wooden table, curved banana leaf, lathe terracotta bowl with cream rim beads, brass jug, animated silky milk stream, rippling milk surface, splash droplets, **500+ procedural 3D millet flakes, oats, puffs, dates, almonds & pumpkin seeds**, golden dust motes, wooden spoon, and slide-in **Multi-Millet Cereal** card.
- **3D South Indian Kitchen Film (`#kitchen-film`):** Granite counter + sage ceramic tile backsplash + flickering gas stove with real-time cooking **dosa** (ladle pour → swirl → golden crust → spatula fold onto banana leaf), steaming **idlis** (scoop fill → lid drop → steam → fluffy lift), rolled **dates & curry-leaf laddus**, and **3 sambar & chutney steel cups**, ending on a full banana-leaf feast with interactive product hold cards.
- **Production Polish & Safety:** Added subtle bottom progress rails (`.f-rail`), frosted shadow polish on `.f-card`, mobile safe-area clearance above `Call | WhatsApp | Bag`, stream `TubeGeometry` & normal-compute throttling for smooth phone FPS, `webglcontextlost` guard, and automatic fallback to `#flavour-stage` if WebGL is unavailable.
- **Unified Fraunces Typography & SW `v2` (`styles.css`, `index.html`, `sw.js`):** Switched `--display`, `--body`, and `--serif` to variable **`Fraunces`** across the site while preserving all `v1.17.x` mobile/PWA/map fixes.

## [v1.17.2] — 2026-12-27
### Mobile-Only Add-to-Home-Screen Popup (`iOS` & `Android` Only)
- **Hidden on PC / Mac Desktops (`extras.js`):** Guarded `setupInstallPrompt()` with `if (!isIOS && !isAndroid) return;` so `#installPopup` only opens on **iOS** and **Android** devices while keeping `sw.js` registered silently for optional desktop PWA installs.

## [v1.17.1] — 2026-12-27
### Fixed Phone & Desktop Map Skipping India Straight to Tamil Nadu
- **Eliminated `+5,214 px` Scroll-Height Drift (`styles.css`, `extras.js`, `app.js`):** Removed `content-visibility: auto` (which caused placeholder `620px` heights above `#origins` to expand by `+5,214 px` on phones and `+316 px` on desktop during scroll, pushing stale `mapTop` past 100% straight onto Tamil Nadu).
- **Live Scroll Geometry While Sleeping at Idle (`extras.js`, `app.js`):** `tickMap()` now reads live `section.getBoundingClientRect()` strictly while scrolling (zero drift even if fonts, images, or accordions resize the page, while still sleeping at `0.0 ms` idle JS CPU), and `kickLoop()` refreshes cached section offsets whenever a scroll burst begins.
- **Fixed Mobile Taste Compass Badge (`styles.css`):** Enlarged `.compass-orbit-wrap` (`176px`) and `.compass-blob` (`118px`), scaled `.compass-needle` (`36px`), and tightened `.compass-blob span` typography (`9px`, `letter-spacing: 0.9px`) so **`PURE MATCH`** sits cleanly centered with generous padding on phones.

## [v1.17.0] — 2026-12-27
### Add-to-Home-Screen Popup (iOS & Android PWA) + Phone Map Web Parity
- **Instant Add-to-Home-Screen Popup (`extras.js`, `styles.css`, `index.html`):** Opens right after entering the site (auto-selects **`iPhone / iPad`** or **`Android`** based on device) with a prominent **`×`** close button, **`Not now` / `Got it`**, `Esc` dismissal, and `sessionStorage` memory for the current visit. Never nags when already installed in standalone mode.
- **Real PWA Support (`manifest.webmanifest`, `sw.js`, icons):** Added web app manifest, network-first service worker (triggers native Android Chrome **`beforeinstallprompt`** while always serving fresh updates), and custom cream-framed icons (`apple-touch-icon.png` `180×180`, `icon-192.png`, `icon-512.png`) plus full iOS web-app attachment meta tags (`apple-mobile-web-app-title`, `apple-touch-icon`, `apple-mobile-web-app-status-bar-style`).
- **Phone Map Parity With Web (`extras.js`, `styles.css`):** Scaled Stage 01 & Stage 02 India views boldly edge-to-edge on phones, restored the sleek zoom progress rail inside mobile `#atlasHudBar`, added the compact compass rose (`34px`) top-right once zoomed in, lifted Stage 01 bottom frame inset to `13%` clear of floating controls, and added `visualViewport` resize tracking for iOS Safari's collapsing address bar.
- **Starter Bundle Cards (`View pack ↗` Only):** Removed the direct `Add X staples +` button from `#bundles` cards so tapping a pack cleanly opens the tabbed `#bundleModal` preview first (Tamil bundle translation selector updated to `data-open-bundle`).
- **Right-Aligned Toast Stack & Single Pack Notification (`app.js`, `extras.js`, `styles.css`):** Pinned all toast notifications cleanly to the top-right on both desktop and mobile with a smooth slide-in animation (clear of bottom bars, floating buttons, and the install popup). Added `{ silent: true }` to `addToBag()` so adding any Starter Bundle fires **one** clean notification (e.g. `"Added Morning Reset Pack to enquiry bag"`) instead of separate per-item toasts; also removed the duplicate toast on single-item modal adds.

## [v1.16.1] — 2026-12-27
### Cleaner Starter Bundle Cards (`View pack ↗` Only)
- **Removed Direct `Add X staples +` Button on Cards (`extras.js`):** Each Starter Bundle card now features a single crisp **`View pack ↗`** primary button (opening the tabbed `#bundleModal` preview where users can inspect items, pairings, and quality notes before adding).
- **Updated Tamil Translation Selector & Note Copy (`extras.js`, `index.html`):** Switched bundle translation lookup from `[data-add-bundle]` to `data-open-bundle` and updated the `#bundles` subtitle copy to match.

## [v1.16.0] — 2026-12-27
### Performance Overhaul: Faster Load & Zero-Jank Scroll
- **Eliminated Idle CPU & Layout Thrashing (`app.js`, `extras.js`):** Replaced the 3 always-on 60–120 FPS `requestAnimationFrame` loops (`renderFrame`, `tickMap`, desktop cursor `tick`) with event-driven, dirty-checked loops that sleep at **`0.0 ms` idle JS CPU**. Cached all section offsets on load/`resize`/`ResizeObserver` so animation frames trigger **zero forced reflows**.
- **GPU-Accelerated Progress, Orbs & Shadows (`styles.css`):** Replaced `filter: blur(56px–70px)` across all 14 giant animated ambient orbs with smooth multi-stop `radial-gradient()` layers (identical look, zero GPU blur passes); collapsed stacked double `drop-shadow` filters on hero & stage cutouts; replaced `progressBar.style.width` with GPU `transform: scaleX(...)`; removed `box-shadow` animation in `@keyframes circle-pulse`; lightened `backdrop-filter`; isolated static below-the-fold sections with `content-visibility: auto`.
- **Skipped Redundant Map Repaints (`extras.js`):** Only writes `portal.style.clipPath` while the portal expands, only updates `svg.viewBox` when scroll zoom moves, and only touches HUD text/classes when values change.
- **5× Leaner Critical Load & Lazy Tamil Fonts (`loader.js`, `index.html`, `images/`):** Added WebP brand logos (`logo-emblem.png` `296 KB` → `logo-emblem.webp` `71 KB`; `logo-wordmark.png` `77 KB` → `logo-wordmark.webp` `16 KB`) and resized `brand-card.webp` (`105 KB` → `56 KB`). Gated initial reveal strictly on the 5 above-the-fold assets (`decoding="async"`) while silently warm-decoding remaining photos in the background. Moved Tamil Google Fonts to lazy-load **only** when switching to `தமிழ்`.
- **Measured Headless Chrome Results:** Idle JS `9.5 ms → 0.0 ms`, avg scroll frame `33.7 ms → 21.7 ms` (**+36% faster**), worst scroll freeze `123.7 ms → 38.0 ms` (**3.3× less jank**), scroll style recalcs `143 → 69` (**-52%**), scroll layouts `85 → 48` (**-44%**).

## [v1.15.1] — 2026-12-27
### Safe-Zone Atlas Framing & Dock Clearance (`360px` → `1280px`+)
- **Exact Safe-Zone Map Framing (`extras.js`):** Replaced fixed zoom boxes in `computeBoxes()` with viewport-aware safe-zone math (`topPx`, `botPx`, `availFrac`, `safeCenterFrac`) so 100% of Tamil Nadu — from Tiruvallur's north tip to Kanyakumari's south tip plus all 6 GPS-locked pins — fits cleanly inside the open window between the top telemetry pill and bottom detail card on phones (`360×740`), tablets (`820×900`), and laptops (`1280×720`+).
- **Unobstructed Location Pills & Back-to-Top Clearance (`styles.css`):** Shifted the desktop `.origins-dock-float` right of the `↑` back-to-top button (`left: 82px; bottom: 22px;`) so all 6 location pills (`Villupuram HQ` → `Groundnuts`) stay completely clear; lifted tablet `.origins-dock-float` (`bottom: +78px`) above floating controls.
- **Clean Telemetry Pill Chrome:** Removed the stray trailing `·` separator on mobile/tablet `#atlasHudBar` (`span:nth-of-type(5)`) and gave the pill crisp spacing below the tablet header progress bar.

## [v1.15.0] — 2026-12-27
### Tabbed Starter Bundle Preview Popup & Wrapped Card Pills
- **Tabbed Bundle Preview Modal (`#bundleModal`):** Clicking any Starter Bundle card (or **`View pack ↗`**) now opens a rich popup (desktop dialog / mobile slide-up bottom sheet) with a pinned header, single clean scroll area, and pinned **`Add all X staples + | Add & open bag →`** footer.
- **3 Interactive Tabs:**
  - **`Included (X)`:** Visual product rows with real WebP photos, prep badges, descriptions, and 1-tap **`View`** (opens that item's Quick-Look modal) + **`+ Add`** buttons.
  - **`How to enjoy`:** Numbered daily pairing routine explaining how the bundle staples fit across mornings, meals, and tea-time.
  - **`Quality & notes`:** Honest natural commitments, allergen reminders, FSSAI details, and WhatsApp pricing confirmation note.
- **Fixed Clipped Bundle Cards:** Replaced the overflowing dot-separated text line with clean wrapped ingredient pill chips and clearer **`View pack ↗`** actions.

## [v1.14.0] — 2026-12-27
### Zero-Overflow Audit Across All 9 Dimensions (`320px` → `1920px`+)
- **Eliminated Horizontal Overflow on Every Phone:** Fixed `.stage-thumb-tabs` (real class name) & `.filter-pills` / `.menu-toolbar` / `.bulk-copy` `min-width: 0` bounds so `320px`–`1920px` all stay locked to exact viewport width with zero horizontal drift (`Call | WhatsApp | Bag (0)` all visible on every phone).
- **Zero Mobile Floating-Button Collisions:** Hid duplicate `.bag-fab` & `.theme-fab` on phones (since `Bag` is pinned in the bottom bar) and lifted `#flavour-stage`, `#craft-moments`, and `#origins` bottom controls cleanly clear of the `↑` / `Ask Vana` buttons so all 6 Tamil Nadu map pills remain fully tappable.
- **Clean Mobile Atlas Chrome:** Removed overlapping compass rose during mobile Stage 01 card view and tightened the top telemetry pill (`TAMIL NADU · CRAFT ATLAS · ALT 95 KM`) so nothing clips at the right edge.
- **Universal Desktop & Laptop Polish:** Added `white-space: nowrap` to `.nav-link` + clean hamburger cutoff at `<= 1040px`, short-laptop `1280×720` `PURE.` clearance, and full `1920×1080` edge-to-edge hero height (`1020px` cap).

## [v1.13.2] — 2026-12-27
### Universal All-Device Dimensions Polish (`320px` → `1920px`+)
- **Zero Wrapped Navigation (`<= 1040px` & `1041px–1180px`):** Added `white-space: nowrap` to `.nav-link`, tightened spacing on compact laptops (`1041px–1180px`), and switched cleanly to the mobile drawer at `<= 1040px` so nav links never stack onto 2 lines.
- **Short Laptop Optimization (`max-height: 760px`):** Lifted `PURE.` and balanced the centerpiece bowl on `1280×720` laptops so flying millet flakes stay crisp below the wordmark.
- **Full HD / Ultrawide Hero (`>= 1600px`):** Raised desktop hero height cap to `1020px` (`100dvh`) and widened container rhythm to `1380px` so `1920×1080` screens fill seamlessly edge-to-edge with zero bottom gap.
- **Compact Laptop Seal Scale (`<= 1080px`):** Scaled `.hero-stamp.poster-stamp` proportionally (`76px`).

## [v1.13.1] — 2026-12-27
### Tablet & Phone Hero Composition Polish
- Scaled left laddu & right dosa side dishes boldly on `681px–900px`, restored the 3-column bottom bar on tablet, and fixed `.hero-stamp.poster-stamp` specificity (`64px` tablet, `46px` phone, `38px` small phone).

## [v1.13.0] — 2026-12-27
### Live Touch Pointer, Tap Ripples & App-Grade Mobile Section Polish
- **Live Touch Pointer & Expanding Ripple (`app.js`, `styles.css`, `map-demo.html`):** Added an organic Heritage Forest circle pointer that glides smoothly under your thumb while touching/dragging (adapting to terracotta/gold accents over buttons, cards, and photos), plus expanding tap ripple bursts and live hero ambient touch glow on phones & tablets.
- **Full-Page Mobile Rhythm (`<= 680px`):** Tightened section paddings across every band (`#compass`, `#bundles`, `#products`, `#story`, `#wellness`, `#craft-strip`, `.promo-banner`, `#bulk`, `#contact`, `#faq`, `#signoff`, `footer`).
- **Native-App Mobile UX:** Made filter pills a smooth swipeable horizontal strip, converted Quick-Look & compact modals into slide-up **bottom sheets** with safe-area padding, enforced ≥40–46px touch targets on buttons, and tuned responsive `2-col` (`441–680px`) / `1-col` (`<= 440px`) product cards.

## [v1.12.0] — 2026-12-27
### Full All-Phone Compatibility & Mobile Scroll Animations
- **Unlocked All 3 Signature Scroll Animations on Phones:** Enabled sticky scroll-driven **Flavour Stage** (with scaled falling real ingredient cutouts), sticky vertical-to-horizontal fanned **Craft Moments** arc gallery, and the **3-act card → fullscreen India → standalone Tamil Nadu zoom dissolve** across all phones (falling back to static only when `prefers-reduced-motion: reduce` is enabled).
- **Responsive Poster Hero Across Every Size (`320px` → `430px` → Landscape):** Rebuilt mobile hero into a balanced centered stack (`PURE.` above centerpiece bowl, floating left laddu & right dosa flanking symmetrically, zero text overlap, clean compact header with `Logo | EN/தமிழ் | Search | Menu`).
- **iOS Safari & Android Notch Polish:** Added `viewport-fit=cover`, `100dvh`/`100svh` fallbacks, `env(safe-area-inset-*)` padding, `font-size: 16px` on form inputs (prevents iOS auto-zoom), `touch-action: pan-y` on sticky runways, and lifted floating buttons/toasts cleanly above the sticky mobile bar.
- **Fullscreen Map Demo Mobile Polish (`map-demo.html`):** Safe-area HUD stacking and repositioned scroll-zoom cue cleanly above the bottom card.

## [v1.11.0] — 2026-12-27 (`299d312`)
### Card-to-Fullscreen India → Tamil Nadu Zoom & Button-Only Vana
- **3-Act Fullscreen Scroll-Zoom Atlas (`#origins`)** — Starts with the real open-source India map framed in a right-side rounded portal card, smoothly expands edge-to-edge (`100vw × 100vh`) as you scroll, dives exponentially into standalone Tamil Nadu (dissolving all other 34 states & UTs), reveals 37 real district borders, and fades in the 6 GPS-projected craft pins only once landed (`299d312`).
- **Streamlined Taste Compass & Vana** — Removed the `"Or type a quick clue"` text box from `#compass`, removed Vana's free-text input (`#vanaForm`), and replaced it with a crisp 2×2 interactive quick-action button dock (`Plan my day`, `Compare laddus`, `How to order`, `Enquiry bag →`) (`3f1d287`).

## [v1.10.0] — 2026-12-27 (`45fda87`)
### Open-Source India TopoJSON Atlas, Standalone TN Dissolve & Map Demo
- **Real Open-Source Cartography** — Replaced hand-drawn map shapes with official-boundary TopoJSON (`udit-001/india-maps-data`, **35 states & UTs**, **37 Tamil Nadu districts**, **no Sri Lanka**), locked pins to real GPS coordinates, and delayed pin/route reveal until zoom completes (`13d1459`).
- **Standalone Tamil Nadu Dissolve** — Separated Tamil Nadu from neighboring states so all other 34 states smoothly fade away into coastal mist while Tamil Nadu stays elevated over an emerald halo (`90c2ba7`).
- **Standalone Fullscreen Demo** — Added [`map-demo.html`](map-demo.html), a dedicated `100vw × 100vh` scroll-zoom demo with altitude telemetry and floating pin dock (`45fda87`).
- **Cursor Polish** — Fixed inline opacity so the small center cursor dot disappears completely when the **`VIEW`** photo circle appears (`459cb4c`).

## [v1.9.0] — 2026-12-27 (`32c9654`)
### 808 KB WebP Optimization, Fast Preloads & Real Ingredient Cutouts
- **WebP Conversion & Image Decode Retention** — Converted all 11 product/hero photos to crisp WebP (`8.2×` smaller) and decoded images in memory before lifting the preloader (`cc56daf`).
- **16.8× Lighter Payload & Snappy Boot** — Right-sized WebPs to **808 KB total**, removed an unused 2.2 MB hero image, added high-priority `<link rel="preload">` tags for hero cutouts, and tuned preloader timings (`4a85bd4`).
- **Photographic Ingredient Cutouts** — Replaced flat vector SVG floating icons around `#flavour-stage` with 8 real studio-lit photographic cutouts (millet flakes, almonds, curry leaves, broken laddu half; **39 KB total**) (`32c9654`).

## [v1.8.0] — 2026-12-27 (`c5909cd`)
### Organic Web Audio Soundscape, Branded Preloader & Craft Atlas
- **Organic Web Audio UI Soundscape (`sounds.js`)** — Added synthesized tactile hover ticks, wood clicks, ceramic add chimes, drawer pops, bamboo tab detents, language bell swaps, Vana reply chimes, and a header mute toggle (`f18503e`).
- **Branded Preloader Curtain (`loader.js`)** — Real-asset loader curtain showing the botanical emblem, rotating ring, progress bar, and percentage until images and fonts finish loading (`f45abc7`).
- **Large Animated Craft Atlas** — Upgraded `#origins` into a larger animated Tamil Nadu editorial atlas with pulsing Villupuram radar rings, flowing route beads, and geographic context (`c5909cd`).

## [v1.7.0] — 2026-12-27 (`1734538`)
### Full Tamil Localization, Display Typography & Smooth Language Switch
- **Flavour Stage Height Lock & Shadow Cleanup** — Locked dish heights so `03 | 03 Dates Laddu` never clips the bottom bar and stripped pale/grey baked studio contact shadow discs beneath dosa and laddu cutouts (`a8fab33`, `be05854`).
- **End-to-End Tamil Mode** — Paired **Anek Tamil** (display), **Noto Serif Tamil** (editorial accents), and **Noto Sans Tamil** (body) to eliminate all tofu glyph boxes and translate the full site end-to-end (`517427f`, `e3c5aab`).
- **Sliding Pill Language Toggle** — Added a spring-animated sliding pill knob and smooth crossfade/lift transition for `EN ↔ தமிழ்` (`1734538`).

## [v1.6.0] — 2026-12-27 (`ea960d9`)
### Starter Bundles, Bulk Builder, Origins Map, Print Catalogue & EN/Tamil Toggle
- Added `extras.js` with curated **Starter Bundles** (`#bundles`), interactive **Gifting & Bulk Order Builder** (`#bulk`), initial **Tamil Nadu Origins Map** (`#origins`), 3-step **Prep Strip** inside Quick-Look modals, **Print / Save PDF Catalogue**, initial **`EN | தமிழ்` toggle**, and brand favicon (`ea960d9`).

## [v1.5.0] — 2026-12-27 (`e348d03`)
### Monochrome Slide Moods, Fanned Arc Menu & Falling Ingredients
- **Monochrome Slide Themes & Closing Manifesto** — Added per-slide mood palettes (`peach`, `sage`, `ivory`) on `#flavour-stage`, full-bleed fanned portrait arc on `#craft-moments`, and the closing `#signoff` manifesto band (*"Eat clean. Stay steady. Feel rooted."*) (`a0d80d3`).
- **Scroll-Linked Ingredient Motion** — Added falling/floating ingredient animations linked to scroll across the Millet, Dosa, and Laddu slides (`e348d03`).

## [v1.4.0] — 2026-12-27 (`8259014`)
### Fresh Studio Photography & Scroll-Locked Flavour Stage
- Remastered product photos & hero cutouts for sharper visuals (`7a6b61e`).
- **Scroll-Locked Slide Order** — Disabled desktop auto-advance timer so `#flavour-stage` never jumps ahead to `03 | 03 Dates Laddu` before scrolling in (`f9fd843`).
- **8 Fresh Studio Photographs** — Generated brand-new hero cutouts (floating Multi-Millet Cereal, steaming Idli & Dosa, broken-half Curry Leaf Laddu) and 5 sunlit sandstone & linen product cards (`2f6404c`).
- Cleaned pale cutout edges and lifted the left hero dish clear of the tagline (`8259014`).

## [v1.3.0] — 2026-12-27 (`8b899fc`)
### Global Circle Cursor, Upgraded WhatsApp Bag & Sticky Flavour Stage
- Replaced native desktop pointer with a global custom circle cursor (`.cursor-follower` + click-shrink) and upgraded WhatsApp enquiry messages with `AHV-XXXX` reference ID, Indian date, order type, and preferred reply window (`ee7ae6c`).
- Converted `#flavour-stage` into a sticky scroll-driven showcase with upgraded ambient aurora BG, circular `Pure Match` badge, and tabbed Ask Vana question picker (`dc9ca7c`).
- Restored balanced container gutters inside `#flavour-stage` (`903108f`).
- Slowed scroll-driven runways and lerps for calmer, silkier pacing (`8b899fc`).

## [v1.2.0] — 2026-12-27 (`453f524`)
### Sticky Scroll Gallery, Smooth Motion Engine & Vana v2
- Polished motion engine, card UX, founder story quote, and craft timeline (`f38b323`).
- Converted **Craft Moments** into a sticky vertical-to-horizontal scroll-driven dish gallery (`c0daf83`).
- Unified transitions site-wide and upgraded **Vana** to v2 client-side reasoning with multi-turn context (`453f524`).

## [v1.1.0] — 2026-12-26 (`685fcb9`)
### Bespoke Hero Cutouts, Ambient BG & Pure Heritage Forest Identity
- Upgraded hero and Flavour Stage with bespoke isolated studio cutouts, live ambient background, kinetic scroll motion, and pure **Heritage Forest** identity (`685fcb9`).

## [v1.0.0] — 2026-12-26 (`5450003`)
### Initial Release — AHARVANA Website Redesign
- First complete responsive editorial storefront for **AHARVANA** (Villupuram, Tamil Nadu, FSSAI Lic. No. `22425374000354`), featuring official logo assets, downloadable business card, 7-product filterable catalogue, Taste Compass matcher, WhatsApp enquiry bag, Journey Passport, FAQ accordion, and initial Vana guide (`5450003`).
