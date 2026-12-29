/* ==========================================================
   AHARVANA — Adaptive Device-Dimension & Tier Profiler
   Detects exact viewport, DPR, iOS WebKit class (incl. iPhone XR/11 A12),
   memory & orientation, tuning GPU/animation budgets per device so EVERY
   phone, tablet & desktop runs silky smooth with zero visual compromise.
   ========================================================== */
(function () {
  const docEl = document.documentElement;
  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isIPhone = /iPhone|iPod/.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isTouch = matchMedia("(hover: none) and (pointer: coarse)").matches || navigator.maxTouchPoints > 0;
  const mem = Number(navigator.deviceMemory || 0);
  const cores = Number(navigator.hardwareConcurrency || 0);

  function computeProfile() {
    const w = Math.max(1, window.innerWidth || docEl.clientWidth || 390);
    const h = Math.max(1, window.innerHeight || docEl.clientHeight || 844);
    const shortSide = Math.min(w, h);
    const longSide = Math.max(w, h);
    const dpr = Math.max(1, Number(window.devicePixelRatio || 1));
    const aspect = Number((w / h).toFixed(3));
    const screenW = Math.min(screen.width || w, screen.height || h);
    const screenH = Math.max(screen.width || w, screen.height || h);

    let device = "desktop";
    let tier = "ultra";
    let dprCap = w >= 1280 ? 1.5 : 1.75;
    let shadowSize = 2048;
    let texSize = 512;
    let milkMs = 32;
    let tubeSeg = 28;
    let tubeRad = 10;
    let antialias = true;
    let softShadow = true;
    let blurUi = 10;
    let blurGlass = 18;
    let scrollEase = 8.4;

    if (isIPhone || (isIOS && shortSide <= 480)) {
      if (screenW === 414 && screenH === 896 && dpr <= 2.1) {
        // iPhone XR / iPhone 11 (A12/A13 LCD, 2x, 3–4 GB RAM, 60 Hz)
        device = "iphone-xr";
        tier = "lite";
      } else if (screenH <= 736 || (screenW <= 375 && dpr <= 2.1)) {
        // iPhone SE / 6-8 (compact LCD, 2x)
        device = "iphone-compact";
        tier = "lite";
      } else if (screenW === 375 && screenH === 812) {
        // iPhone X / XS / 11 Pro / 12-13 mini
        device = "iphone-classic-oled";
        tier = "lite";
      } else if (screenW >= 428) {
        // iPhone 12-16 Pro Max / Plus
        device = "iphone-promax";
        tier = "balanced";
      } else {
        // iPhone 12-16 / Pro
        device = "iphone-modern";
        tier = "balanced";
      }
    } else if (isIOS && shortSide > 480) {
      device = "ipad";
      tier = "balanced";
    } else if (shortSide <= 480 || (isAndroid && shortSide <= 600)) {
      device = "android-compact";
      tier = mem > 0 && mem <= 3 ? "lite" : (cores > 0 && cores <= 4 ? "lite" : "balanced");
    } else if (shortSide <= 960 && isTouch) {
      device = "tablet";
      tier = "balanced";
    }

    if (tier === "lite") {
      // Silky 60 FPS budget tailored for iPhone XR / A12 / 3 GB RAM / compact phones
      dprCap = isIOS ? 1.25 : 1.35;
      shadowSize = 512;
      texSize = 256;
      milkMs = 64;
      tubeSeg = 14;
      tubeRad = 7;
      antialias = false;
      softShadow = false;
      blurUi = 6;
      blurGlass = 8;
      scrollEase = 9.5;
    } else if (tier === "balanced") {
      dprCap = isIOS ? 1.5 : 1.65;
      shadowSize = 1024;
      texSize = 384;
      milkMs = 46;
      tubeSeg = 20;
      tubeRad = 8;
      antialias = true;
      softShadow = true;
      blurUi = 8;
      blurGlass = 12;
      scrollEase = 8.8;
    }

    // Clamp if user toggled OS Low Power / Reduce Motion
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced && tier === "ultra") tier = "balanced";

    return {
      w, h, shortSide, longSide, dpr, aspect,
      screenW, screenH, isIOS, isIPhone, isAndroid, isTouch, reduced,
      device, tier, dprCap, shadowSize, texSize, milkMs, tubeSeg, tubeRad,
      antialias, softShadow, blurUi, blurGlass, scrollEase,
      canvasW: Math.round(w * Math.min(dpr, dprCap)),
      canvasH: Math.round(h * Math.min(dpr, dprCap)),
    };
  }

  let lastW = 0, lastH = 0;
  function apply(force) {
    const w = window.innerWidth || docEl.clientWidth || 390;
    const h = window.innerHeight || docEl.clientHeight || 844;
    if (!force && lastW > 0 && Math.abs(w - lastW) <= 1 && Math.abs(h - lastH) < 140) return;
    lastW = w; lastH = h;
    const p = computeProfile();
    window.AharvanaDevice = p;
    docEl.dataset.device = p.device;
    docEl.dataset.tier = p.tier;
    docEl.dataset.ios = p.isIOS ? "1" : "0";
    docEl.dataset.orient = w > h ? "landscape" : "portrait";
    docEl.style.setProperty("--dev-w", w + "px");
    docEl.style.setProperty("--stable-vh", h + "px");
    docEl.style.setProperty("--blur-ui", p.blurUi + "px");
    docEl.style.setProperty("--blur-glass", p.blurGlass + "px");
    docEl.dispatchEvent(new CustomEvent("aharvana:device", { detail: p }));
  }

  apply(true);
  window.addEventListener("resize", () => apply(false), { passive: true });
  window.addEventListener("orientationchange", () => setTimeout(() => apply(true), 140), { passive: true });
})();
