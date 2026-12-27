/* ============================================================
   AHARVANA — Ultra-Fast Real-Asset Preloader & Warm Cache
   Reveals the page the instant critical above-the-fold hero &
   brand assets are decoded, then silently streams & decodes
   every remaining photo in the background (zero scroll pop-in).
   ============================================================ */
(() => {
  const CRITICAL = [
    "images/hero-bowl-cutout.webp?v=23",
    "images/hero-dosa-cutout.webp?v=23",
    "images/hero-laddu-cutout.webp?v=23",
    "images/logo-emblem.webp?v=45",
    "images/logo-wordmark.webp?v=45"
  ];

  const SECONDARY = [
    "images/multi-millet-cereal.webp?v=23",
    "images/idli-dosa-premix.webp?v=23",
    "images/curry-almond-laddu.webp?v=23",
    "images/sesame-almond-laddu.webp?v=23",
    "images/groundnut-chutney-premix.webp?v=23",
    "images/sprouted-toor-dal.webp?v=23",
    "images/moringa-sea-salt.webp?v=23",
    "images/pantry-assortment.webp?v=23",
    "images/brand-card.webp?v=45",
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

  const cache = (window.__aharvanaPreloaded = []);
  const MAX_WAIT_MS = 2400;

  let doneCount = 0;
  const totalCount = CRITICAL.length + 1; // +1 capped font check
  let displayedPct = 0;
  let finished = false;
  let secondaryStarted = false;
  let rafId = null;

  const getEls = () => ({
    screen: document.getElementById("siteLoader"),
    bar: document.getElementById("loaderBar"),
    pct: document.getElementById("loaderPct"),
    status: document.getElementById("loaderStatus")
  });

  function warmSecondary() {
    if (secondaryStarted) return;
    secondaryStarted = true;
    const run = () => {
      SECONDARY.forEach(src => {
        const img = new Image();
        img.decoding = "async";
        img.loading = "eager";
        cache.push(img);
        img.src = src;
        if (img.decode) img.decode().catch(() => {});
      });
    };
    if ("requestIdleCallback" in window) {
      requestIdleCallback(run, { timeout: 350 });
    } else {
      setTimeout(run, 120);
    }
  }

  function finish() {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    const { screen, bar, pct, status } = getEls();
    if (bar) bar.style.transform = "scaleX(1)";
    if (pct) pct.textContent = "100%";
    if (status) status.textContent = "Ready.";

    document.documentElement.classList.remove("is-loading");
    document.documentElement.classList.add("site-loaded");
    if (screen) {
      screen.classList.add("is-done");
      setTimeout(() => screen.remove(), 380);
    }
    warmSecondary();
  }

  function tickProgress() {
    if (finished) return;
    const targetPct = Math.min(100, Math.round((doneCount / totalCount) * 100));
    displayedPct += (targetPct - displayedPct) * 0.45;
    const shown = targetPct === 100 ? 100 : Math.floor(displayedPct);
    const { bar, pct, status } = getEls();
    if (bar) bar.style.transform = `scaleX(${Math.max(0.08, displayedPct / 100).toFixed(3)})`;
    if (pct) pct.textContent = `${shown}%`;
    if (status) status.textContent = shown < 60 ? "Preparing the kitchen…" : "Ready.";
    if (doneCount >= totalCount) {
      finish();
      return;
    }
    rafId = requestAnimationFrame(tickProgress);
  }

  function markOne() {
    doneCount = Math.min(totalCount, doneCount + 1);
    if (doneCount >= totalCount && !finished) finish();
  }

  CRITICAL.forEach(src => {
    const img = new Image();
    img.decoding = "async";
    img.fetchPriority = "high";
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

  // Short non-blocking font check (swap display ensures zero invisible text)
  let fontMarked = false;
  const markFont = () => { if (!fontMarked) { fontMarked = true; markOne(); } };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(markFont, markFont);
    setTimeout(markFont, 320);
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
