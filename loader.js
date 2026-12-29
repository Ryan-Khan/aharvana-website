/* ============================================================
   AHARVANA — Device-Aware Fast Preloader & Staggered Warm Cache
   - Reveals immediately on repeat visits in same session (0ms wait)
   - Caps initial blocking wait at 1,100ms on first load
   - Adapts background warming per device tier (skips eager offscreen
     downloads on micro/Save-Data; staggers 2-at-a-time on lite iPhone XR)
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
    "images/ing-flake-1.webp?v=24",
    "images/ing-flake-2.webp?v=24",
    "images/ing-almond-1.webp?v=24",
    "images/ing-almond-2.webp?v=24",
    "images/ing-almond-3.webp?v=24",
    "images/ing-leaf-1.webp?v=24",
    "images/ing-leaf-2.webp?v=24",
    "images/ing-laddu-half.webp?v=24",
    "images/map-india.webp?v=1",
    "images/map-tn-base.webp?v=1",
    "images/map-tn-districts.webp?v=1"
  ];

  const cache = (window.__aharvanaPreloaded = []);
  const dev = window.AharvanaDevice || {};
  const tier = dev.tier || document.documentElement.dataset.tier || "balanced";
  const skipWarm = tier === "micro" || Boolean(dev.saveData);
  const repeatVisit = (() => { try { return sessionStorage.getItem("aharvana_seen") === "1"; } catch { return false; } })();
  const MAX_WAIT_MS = repeatVisit ? 260 : (tier === "lite" ? 950 : 1100);

  let doneCount = 0;
  const totalCount = CRITICAL.length + 1;
  let displayedPct = repeatVisit ? 85 : 0;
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
    if (secondaryStarted || skipWarm) return;
    secondaryStarted = true;
    const queue = SECONDARY.slice();
    const batch = tier === "lite" ? 2 : (tier === "balanced" ? 4 : 8);
    const step = () => {
      const slice = queue.splice(0, batch);
      if (!slice.length) return;
      slice.forEach(src => {
        const img = new Image();
        img.decoding = "async";
        cache.push(img);
        img.src = src;
        if (img.decode) img.decode().catch(() => {});
      });
      if (queue.length) {
        if ("requestIdleCallback" in window) requestIdleCallback(step, { timeout: 600 });
        else setTimeout(step, 180);
      }
    };
    if ("requestIdleCallback" in window) requestIdleCallback(step, { timeout: 400 });
    else setTimeout(step, 160);
  }

  function finish() {
    if (finished) return;
    finished = true;
    if (rafId) cancelAnimationFrame(rafId);
    try { sessionStorage.setItem("aharvana_seen", "1"); } catch {}
    const { screen, bar, pct, status } = getEls();
    if (bar) bar.style.transform = "scaleX(1)";
    if (pct) pct.textContent = "100%";
    if (status) status.textContent = "Ready.";

    document.documentElement.classList.remove("is-loading");
    document.documentElement.classList.add("site-loaded");
    if (screen) {
      screen.classList.add("is-done");
      setTimeout(() => screen.remove(), repeatVisit ? 180 : 320);
    }
    warmSecondary();
  }

  function tickProgress() {
    if (finished) return;
    const targetPct = Math.min(100, Math.round((doneCount / totalCount) * 100));
    displayedPct += (targetPct - displayedPct) * 0.45;
    const shown = targetPct === 100 ? 100 : Math.floor(displayedPct);
    const { bar, pct, status } = getEls();
    if (bar) bar.style.transform = `scaleX(${Math.max(0.1, displayedPct / 100).toFixed(3)})`;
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

  if (repeatVisit) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", finish, { once: true });
    else finish();
    return;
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

  let fontMarked = false;
  const markFont = () => { if (!fontMarked) { fontMarked = true; markOne(); } };
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(markFont, markFont);
    setTimeout(markFont, 220);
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
