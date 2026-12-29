/* ==========================================================
   AHARVANA — 4-Tier Adaptive Device, GPU & FPS Profiler
   Tiers: micro (ultra-budget) | lite (old flagship / low-mid)
          balanced (modern mid-range / flagship phone) | ultra (desktop / pro)
   Also provides live downshift hook (`window.AharvanaDevice.downshift()`)
   when a phone hits thermal throttling or Low Power Mode.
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
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const saveData = Boolean(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || "")));
  const TIERS = ["micro", "lite", "balanced", "ultra"];

  let cachedGpu = null;
  function detectGpu() {
    if (cachedGpu !== null) return cachedGpu;
    cachedGpu = "";
    try {
      const c = document.createElement("canvas");
      const gl = c.getContext("webgl", { failIfMajorPerformanceCaveat: false }) || c.getContext("experimental-webgl");
      if (!gl) { cachedGpu = "none"; return cachedGpu; }
      const ext = gl.getExtension("WEBGL_debug_renderer_info");
      if (ext) cachedGpu = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "");
      gl.getExtension("WEBGL_lose_context")?.loseContext?.();
    } catch { cachedGpu = ""; }
    return cachedGpu;
  }

  function tierBudget(tier, isIosFlag, w) {
    if (tier === "micro") {
      return {
        dprCap: 1.0, shadowSize: 256, texSize: 192, milkMs: 96,
        tubeSeg: 10, tubeRad: 6, antialias: false, softShadow: false,
        shadows: false, blurUi: 0, blurGlass: 0, scrollEase: 11.5, skipIdle: true,
      };
    }
    if (tier === "lite") {
      return {
        dprCap: isIosFlag ? 1.25 : 1.30, shadowSize: 512, texSize: 256, milkMs: 64,
        tubeSeg: 14, tubeRad: 7, antialias: false, softShadow: false,
        shadows: true, blurUi: 6, blurGlass: 8, scrollEase: 9.5, skipIdle: true,
      };
    }
    if (tier === "balanced") {
      return {
        dprCap: isIosFlag ? 1.50 : 1.55, shadowSize: 1024, texSize: 384, milkMs: 46,
        tubeSeg: 20, tubeRad: 8, antialias: true, softShadow: true,
        shadows: true, blurUi: 8, blurGlass: 12, scrollEase: 8.8, skipIdle: false,
      };
    }
    return {
      dprCap: w >= 1280 ? 1.50 : 1.75, shadowSize: 2048, texSize: 512, milkMs: 32,
      tubeSeg: 28, tubeRad: 10, antialias: true, softShadow: true,
      shadows: true, blurUi: 10, blurGlass: 18, scrollEase: 8.4, skipIdle: false,
    };
  }

  let forcedDownshift = null;
  function computeProfile() {
    const w = Math.max(1, window.innerWidth || docEl.clientWidth || 390);
    const h = Math.max(1, window.innerHeight || docEl.clientHeight || 844);
    const shortSide = Math.min(w, h);
    const longSide = Math.max(w, h);
    const dpr = Math.max(1, Number(window.devicePixelRatio || 1));
    const aspect = Number((w / h).toFixed(3));
    const screenW = Math.min(screen.width || w, screen.height || h);
    const screenH = Math.max(screen.width || w, screen.height || h);
    const gpu = detectGpu();
    const lowGpu = /mali-4|mali-t|adreno \(?tm\)? [2345]|powervr|swiftshader|llvmpipe|software|none/i.test(gpu);
    const midGpu = /mali-g[357]|adreno \(?tm\)? 6[12]|dimensity 6|helio g|unisoc|exynos [789]/i.test(gpu);

    let device = "desktop";
    let tier = "ultra";

    if (isIPhone || (isIOS && shortSide <= 480)) {
      if (screenW === 414 && screenH === 896 && dpr <= 2.1) {
        device = "iphone-xr"; tier = "lite";
      } else if (screenH <= 736 || (screenW <= 375 && dpr <= 2.1)) {
        device = "iphone-compact"; tier = "lite";
      } else if (screenW === 375 && screenH === 812) {
        device = "iphone-classic-oled"; tier = "lite";
      } else if (screenW >= 428) {
        device = "iphone-promax"; tier = "balanced";
      } else {
        device = "iphone-modern"; tier = "balanced";
      }
    } else if (isIOS && shortSide > 480) {
      device = "ipad"; tier = "balanced";
    } else if (shortSide <= 480 || (isAndroid && shortSide <= 600)) {
      if (saveData || lowGpu || (mem > 0 && mem <= 2.1) || (cores > 0 && cores <= 2)) {
        device = "android-budget"; tier = "micro";
      } else if (midGpu || (mem > 0 && mem <= 4.1) || (cores > 0 && cores <= 4) || dpr <= 2.1) {
        device = "android-mid"; tier = "lite";
      } else {
        device = "android-flagship"; tier = "balanced";
      }
    } else if (shortSide <= 960 && isTouch) {
      device = "tablet";
      tier = (lowGpu || (mem > 0 && mem <= 3)) ? "lite" : "balanced";
    } else if (lowGpu || (mem > 0 && mem <= 3)) {
      device = "laptop-lite"; tier = "lite";
    }

    if (saveData && TIERS.indexOf(tier) > 0) tier = TIERS[TIERS.indexOf(tier) - 1];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced && tier === "ultra") tier = "balanced";
    if (forcedDownshift && TIERS.indexOf(forcedDownshift) < TIERS.indexOf(tier)) tier = forcedDownshift;

    const b = tierBudget(tier, isIOS, w);
    const effDpr = Math.min(dpr, b.dprCap);
    return {
      w, h, shortSide, longSide, dpr, aspect, screenW, screenH,
      mem, cores, saveData, gpu, isIOS, isIPhone, isAndroid, isTouch, reduced,
      device, tier, ...b,
      canvasW: Math.round(w * effDpr),
      canvasH: Math.round(h * effDpr),
      downshift() {
        const idx = TIERS.indexOf(this.tier);
        if (idx <= 0) return false;
        forcedDownshift = TIERS[idx - 1];
        apply(true);
        return true;
      },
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
