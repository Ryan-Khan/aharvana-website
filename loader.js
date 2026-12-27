/* ============================================================
   AHARVANA — Instant Real-Asset Preloader & Decode Curtain
   Parallel-downloads + decodes every right-sized WebP photo
   into RAM and snaps open the moment assets are ready.
   ============================================================ */
(() => {
  const ASSETS = [
    "images/hero-bowl-cutout.webp?v=23",
    "images/hero-dosa-cutout.webp?v=23",
    "images/hero-laddu-cutout.webp?v=23",
    "images/logo-emblem.png",
    "images/logo-wordmark.png",
    "images/multi-millet-cereal.webp?v=23",
    "images/idli-dosa-premix.webp?v=23",
    "images/curry-almond-laddu.webp?v=23",
    "images/sesame-almond-laddu.webp?v=23",
    "images/groundnut-chutney-premix.webp?v=23",
    "images/sprouted-toor-dal.webp?v=23",
    "images/moringa-sea-salt.webp?v=23",
    "images/pantry-assortment.webp?v=23",
    "images/brand-card.webp",
    "images/logo-wordmark-light.png",
    "images/ing-flake-1.webp?v=24",
    "images/ing-flake-2.webp?v=24",
    "images/ing-almond-1.webp?v=24",
    "images/ing-almond-2.webp?v=24",
    "images/ing-almond-3.webp?v=24",
    "images/ing-leaf-1.webp?v=24",
    "images/ing-leaf-2.webp?v=24",
    "images/ing-laddu-half.webp?v=24"
  ];

  // Strong refs keep decoded bitmaps hot in RAM (zero scroll pop-in!)
  const cache = (window.__aharvanaPreloaded = []);
  const MIN_SHOW_MS = 160;
  const MAX_WAIT_MS = 6000;
  const startAt = performance.now();

  let doneCount = 0;
  const totalCount = ASSETS.length + 1; // +1 for font check (capped at 1.2s)
  let displayedPct = 0;
  let finished = false;
  let rafId = null;

  const getEls = () => ({
    screen: document.getElementById("siteLoader"),
    bar: document.getElementById("loaderBar"),
    pct: document.getElementById("loaderPct"),
    status: document.getElementById("loaderStatus")
  });

  function statusFor(p) {
    if (p < 40) return "Gathering whole grains…";
    if (p < 80) return "Preparing the pantry…";
    return "Ready.";
  }

  function finish() {
    if (finished) return;
    finished = true;
    const wait = Math.max(0, MIN_SHOW_MS - (performance.now() - startAt));
    const { screen, bar, pct, status } = getEls();
    if (bar) bar.style.transform = "scaleX(1)";
    if (pct) pct.textContent = "100%";
    if (status) status.textContent = "Ready.";

    setTimeout(() => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("is-loading");
      document.documentElement.classList.add("site-loaded");
      if (screen) {
        screen.classList.add("is-done");
        setTimeout(() => screen.remove(), 620);
      }
    }, wait);
  }

  function tickProgress() {
    if (finished) return;
    const targetPct = Math.min(100, Math.round((doneCount / totalCount) * 100));
    displayedPct += (targetPct - displayedPct) * 0.42;
    const shown = targetPct === 100 && displayedPct > 96 ? 100 : Math.floor(displayedPct);
    const { bar, pct, status } = getEls();
    if (bar) bar.style.transform = `scaleX(${Math.max(0.05, displayedPct / 100).toFixed(4)})`;
    if (pct) pct.textContent = `${shown}%`;
    if (status) status.textContent = statusFor(shown);

    if (doneCount >= totalCount && shown >= 98) {
      finish();
      return;
    }
    rafId = requestAnimationFrame(tickProgress);
  }

  function markOne() {
    doneCount = Math.min(totalCount, doneCount + 1);
    if (doneCount >= totalCount && !finished) {
      // Nudge UI straight to 100% smoothly
      const { bar, pct, status } = getEls();
      if (bar) bar.style.transform = "scaleX(1)";
      if (pct) pct.textContent = "100%";
      if (status) status.textContent = "Ready.";
      finish();
    }
  }

  // Parallel download + eager bitmap decode
  ASSETS.forEach(src => {
    const img = new Image();
    img.decoding = "sync";
    img.loading = "eager";
    cache.push(img);
    img.src = src;
    if (img.decode) {
      img.decode().then(markOne, () => {
        if (img.complete) markOne();
        else { img.onload = markOne; img.onerror = markOne; }
      });
    } else {
      img.onload = markOne;
      img.onerror = markOne;
    }
  });

  // Quick non-blocking web font check (max 1.2s so display swaps never delay reveal)
  let fontMarked = false;
  const markFont = () => { if (!fontMarked) { fontMarked = true; markOne(); } };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(markFont, markFont);
    setTimeout(markFont, 1200);
  } else {
    markFont();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { rafId = requestAnimationFrame(tickProgress); });
  } else {
    rafId = requestAnimationFrame(tickProgress);
  }

  setTimeout(finish, MAX_WAIT_MS);
})();
