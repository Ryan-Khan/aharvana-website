/* ============================================================
   AHARVANA — Real-Asset Preloader Curtain
   Preloads all site images + fonts before smoothly revealing
   the Hero, with a generous safety cap so visitors never wait forever.
   ============================================================ */
(() => {
  const ASSETS = [
    "images/logo-emblem.png",
    "images/logo-wordmark.png",
    "images/logo-wordmark-light.png",
    "images/hero-bowl-cutout.png?v=11",
    "images/hero-dosa-cutout.png?v=16",
    "images/hero-laddu-cutout.png?v=16",
    "images/multi-millet-cereal.png?v=10",
    "images/idli-dosa-premix.png?v=10",
    "images/curry-almond-laddu.png?v=10",
    "images/sesame-almond-laddu.png?v=10",
    "images/groundnut-chutney-premix.png?v=10",
    "images/sprouted-toor-dal.png?v=10",
    "images/moringa-sea-salt.png?v=10",
    "images/pantry-assortment.png?v=10",
    "images/brand-card.webp"
  ];

  const MIN_SHOW_MS = 520;
  const MAX_WAIT_MS = 8500;
  const startAt = performance.now();

  let doneCount = 0;
  let totalCount = ASSETS.length + 1; // +1 for fonts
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
    if (p < 32) return "Gathering whole grains & herbs…";
    if (p < 68) return "Preparing the pantry…";
    if (p < 96) return "Setting the table…";
    return "Ready.";
  }

  function finish() {
    if (finished) return;
    finished = true;
    const elapsed = performance.now() - startAt;
    const wait = Math.max(0, MIN_SHOW_MS - elapsed);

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
        setTimeout(() => screen.remove(), 950);
      }
    }, wait + 180);
  }

  function tickProgress() {
    if (finished) return;
    const targetPct = Math.min(100, Math.round((doneCount / totalCount) * 100));
    displayedPct += (targetPct - displayedPct) * 0.16;
    const shown = targetPct === 100 && displayedPct > 98.5 ? 100 : Math.floor(displayedPct);
    const { bar, pct, status } = getEls();
    if (bar) bar.style.transform = `scaleX(${Math.max(0.03, displayedPct / 100).toFixed(4)})`;
    if (pct) pct.textContent = `${shown}%`;
    if (status) status.textContent = statusFor(shown);

    if (doneCount >= totalCount && shown >= 99) {
      finish();
      return;
    }
    rafId = requestAnimationFrame(tickProgress);
  }

  function markOne() {
    doneCount = Math.min(totalCount, doneCount + 1);
  }

  // Kick off real image preloading immediately
  ASSETS.forEach(src => {
    const img = new Image();
    img.decoding = "async";
    img.onload = markOne;
    img.onerror = markOne;
    img.src = src;
  });

  // Also wait for web fonts (with quick timeout so offline still finishes cleanly)
  let fontMarked = false;
  const markFont = () => { if (!fontMarked) { fontMarked = true; markOne(); } };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(markFont, markFont);
    setTimeout(markFont, 3200);
  } else {
    markFont();
  }

  // Start smooth progress bar animation as soon as DOM exists
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { rafId = requestAnimationFrame(tickProgress); });
  } else {
    rafId = requestAnimationFrame(tickProgress);
  }

  // Safety cap so slow networks never trap the user
  setTimeout(finish, MAX_WAIT_MS);
})();
