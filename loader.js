/* ============================================================
   AHARVANA — Real-Asset Preloader & Decode Curtain
   Downloads AND decodes every site image + web font before
   lifting the curtain so zero images ever pop in after reveal.
   ============================================================ */
(() => {
  const ASSETS = [
    "images/logo-emblem.png",
    "images/logo-wordmark.png",
    "images/logo-wordmark-light.png",
    "images/hero-bowl-cutout.webp?v=22",
    "images/hero-dosa-cutout.webp?v=22",
    "images/hero-laddu-cutout.webp?v=22",
    "images/multi-millet-cereal.webp?v=22",
    "images/idli-dosa-premix.webp?v=22",
    "images/curry-almond-laddu.webp?v=22",
    "images/sesame-almond-laddu.webp?v=22",
    "images/groundnut-chutney-premix.webp?v=22",
    "images/sprouted-toor-dal.webp?v=22",
    "images/moringa-sea-salt.webp?v=22",
    "images/pantry-assortment.webp?v=22",
    "images/brand-card.webp"
  ];

  // Retain strong references so the browser keeps every bitmap decoded in RAM
  const cache = (window.__aharvanaPreloaded = []);
  const MIN_SHOW_MS = 480;
  const MAX_WAIT_MS = 22000;
  const startAt = performance.now();

  let doneCount = 0;
  const totalCount = ASSETS.length + 2; // +1 fonts, +1 window.load + live DOM images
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
    }, wait + 160);
  }

  function tickProgress() {
    if (finished) return;
    const targetPct = Math.min(100, Math.round((doneCount / totalCount) * 100));
    displayedPct += (targetPct - displayedPct) * 0.18;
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

  // Preload AND decode every image into memory before marking done
  function preloadAndDecode(src) {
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
  }
  ASSETS.forEach(preloadAndDecode);

  // Wait for web fonts
  let fontMarked = false;
  const markFont = () => { if (!fontMarked) { fontMarked = true; markOne(); } };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(markFont, markFont);
    setTimeout(markFont, 5000);
  } else {
    markFont();
  }

  // Wait for window.load AND decode any <img> elements rendered dynamically by app.js/extras.js
  let domMarked = false;
  const markDom = () => { if (!domMarked) { domMarked = true; markOne(); } };
  window.addEventListener("load", () => {
    const imgs = [...document.querySelectorAll("img")];
    if (!imgs.length) return markDom();
    Promise.all(imgs.map(el => {
      if (el.complete && el.naturalWidth > 0) {
        return el.decode ? el.decode().catch(() => {}) : Promise.resolve();
      }
      return new Promise(res => {
        el.addEventListener("load", () => (el.decode ? el.decode().catch(() => {}).finally(res) : res()), { once: true });
        el.addEventListener("error", res, { once: true });
      });
    })).finally(markDom);
  }, { once: true });

  // Start progress animation immediately once DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => { rafId = requestAnimationFrame(tickProgress); });
  } else {
    rafId = requestAnimationFrame(tickProgress);
  }

  // Generous fallback cap so broken networks never lock the page
  setTimeout(finish, MAX_WAIT_MS);
})();
