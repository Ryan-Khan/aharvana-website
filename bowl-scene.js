/* ==========================================================
   AHARVANA — Procedural 3D Scroll Cinema (Three.js r128)
   Film 1: #bowl-film (Terracotta bowl, milk pour, millet)
   Film 2: #kitchen-film (Shared beveled stove, dosa, idli, crumbly 3D-instanced laddus & feast)
   ========================================================== */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const getDev = () => window.AharvanaDevice || {
  tier: innerWidth < 460 ? "lite" : innerWidth < 820 ? "balanced" : "ultra",
  dprCap: innerWidth < 820 ? 1.35 : 2,
  shadowSize: innerWidth < 460 ? 512 : innerWidth < 820 ? 1024 : 2048,
  texSize: innerWidth < 460 ? 256 : innerWidth < 820 ? 384 : 512,
  milkMs: innerWidth < 460 ? 64 : innerWidth < 820 ? 46 : 32,
  tubeSeg: innerWidth < 460 ? 14 : innerWidth < 820 ? 20 : 28,
  tubeRad: innerWidth < 460 ? 7 : innerWidth < 820 ? 8 : 10,
  antialias: innerWidth >= 460,
  softShadow: innerWidth >= 460,
  scrollEase: innerWidth < 460 ? 9.5 : 8.2,
};
const DEV = getDev();
const TEX_SIZE = DEV.texSize || 384;

function film(sec, stage, R, S, cam, frame, titles, holds, end, taMetaRight) {
  const q = c => stage.querySelector(c);
  const big = q(".f-big"), capWrap = q(".f-cap-wrap"), eyebrow = q(".f-eyebrow-text"), cap = q(".f-cap"), stepEl = q(".f-step"), metaBar = q(".f-meta-bar"), metaRight = metaBar?.querySelector("span:last-child"), card = q(".f-card");
  const enMetaRight = metaRight?.textContent || "";
  let rail = q(".f-rail i");
  if (!rail) {
    const rw = document.createElement("div");
    rw.className = "f-rail";
    rw.setAttribute("aria-hidden", "true");
    rw.innerHTML = "<i></i>";
    stage.appendChild(rw);
    rail = rw.firstElementChild;
  }
  const total = end + holds.reduce((n, h) => n + h[1], 0);
  let s = 0, a = 0, last, shown = -1, lastBar = -1, swapTimer = 0, lastSfxAt = 0, prevNow = performance.now();
  const isTa = () => document.documentElement.classList.contains("lang-ta") || window.AharvanaExtras?.getLang?.() === "ta";

  const applyTitle = t => {
    const [/* at */, word, kicker, lead, accent, bg, mood, /* sfx */, ta] = t;
    const taOn = isTa() && Array.isArray(ta);
    const wTxt = taOn ? ta[0] : word;
    const kTxt = taOn ? ta[1] : kicker;
    const lTxt = taOn ? ta[2] : lead;
    const aTxt = taOn ? ta[3] : accent;
    big.innerHTML = `${wTxt}<i>.</i>`;
    if (eyebrow) eyebrow.textContent = kTxt;
    if (stepEl) stepEl.textContent = kTxt;
    if (metaRight && taMetaRight) metaRight.textContent = taOn ? taMetaRight : enMetaRight;
    cap.innerHTML = aTxt ? `${lTxt} <em>${aTxt}</em>` : lTxt;
    sec.style.backgroundColor = bg;
    sec.dataset.mood = mood;
  };

  const paintTitle = (t, animate, playSfx = false) => {
    if (playSfx && t[7]) {
      const now = performance.now();
      if (now - lastSfxAt > 420) {
        lastSfxAt = now;
        window.AharvanaSounds?.play?.(t[7]);
      }
    }
    clearTimeout(swapTimer);
    if (!animate || calm) {
      big.classList.remove("is-fading");
      if (capWrap) capWrap.classList.remove("is-fading");
      applyTitle(t);
      return;
    }
    big.classList.add("is-fading");
    if (capWrap) capWrap.classList.add("is-fading");
    swapTimer = setTimeout(() => {
      applyTitle(t);
      requestAnimationFrame(() => {
        big.classList.remove("is-fading");
        if (capWrap) capWrap.classList.remove("is-fading");
      });
    }, 150);
  };

  const map = u => {
    let x = u * total, add = 0;
    for (const [at, len, slide] of holds) {
      if (x <= at + add) break;
      if (x <= at + add + len) return [at, slide];
      add += len;
    }
    return [Math.min(end, x - add), -1];
  };

  function fill(i) {
    const en = (typeof FLAVOUR_SLIDES !== "undefined" && FLAVOUR_SLIDES[i]) || null;
    if (!en) return;
    const taOn = isTa();
    const ta = taOn && window.AharvanaExtras?.TA_SLIDES?.[i];
    card.dataset.mood = i;
    const kicker = taOn ? "மூன்று சுவைகள் · ஒரு தூய சமையலறை" : "Three moods &middot; One honest kitchen";
    const head = taOn ? "கொஞ்சம் பாரம்பரியம்.<br />நிறைய <em>ஆரோக்கியம்.</em>" : "A little more tradition.<br />A lot more <em>you.</em>";
    const micro = ta ? ta.micro : en.micro;
    const title = ta ? ta.title : en.title;
    const desc = ta ? ta.desc : en.desc;
    const cat = ta ? ta.cat : en.cat;
    const hi = ta ? ta.hi : en.highlight;
    const addLbl = taOn ? "பையில் சேர்க்க +" : "Add to enquiry bag +";
    const viewLbl = taOn ? "விவரம் பார்க்க" : "View details";
    card.innerHTML = `<p class="f-kicker"><i></i>${kicker}</p>
      <h2>${head}</h2>
      <div class="f-num-row"><span class="f-num">${en.num}</span><span class="f-micro">${micro}</span></div>
      <h3>${title}</h3>
      <p>${desc}</p>
      <p class="f-meta"><span>${cat}</span>${hi}</p>
      <div class="f-actions">
        <button type="button" class="f-add">${addLbl}</button>
        <button type="button" class="f-view">${viewLbl}</button>
      </div>`;
    card.querySelector(".f-add").onclick = () => window.addToBag?.(en.id, 1);
    card.querySelector(".f-view").onclick = () => window.openProductModal?.(en.id);
  }

  addEventListener("aharvana:lang", () => {
    if (last) applyTitle(last);
    if (shown >= 0) fill(shown);
  });

  let lastW = 0, lastH = 0, lastA = -1, lastS = -1, idleTick = 0;
  function size(force = false) {
    const d = getDev();
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    // Ignore tiny iOS Safari address-bar height bounces during vertical scroll so WebGL never flashes/jumps
    if (!force && lastW > 0 && Math.abs(w - lastW) <= 1 && Math.abs(h - lastH) < 140) return;
    lastW = w; lastH = h;
    R.setPixelRatio(Math.min(devicePixelRatio || 1, d.dprCap || (w < 820 ? 1.35 : 2)));
    R.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    lastS = -1; lastA = -1;
  }
  addEventListener("resize", () => size(false), { passive: true });
  addEventListener("orientationchange", () => setTimeout(() => size(true), 120), { passive: true });
  size(true);
  // Initial frame so canvas is never blank on anchor jumps
  frame(0);
  R.render(S, cam);
  if (titles[0]) {
    last = titles[0];
    paintTitle(last, false);
  }

  (function loop(now) {
    requestAnimationFrame(loop);
    const cur = now || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (cur - prevNow) * 0.001));
    prevNow = cur;
    const b = sec.getBoundingClientRect();
    if (b.bottom < 0 || b.top > innerHeight) return;
    const goal = Math.max(0, Math.min(1, -b.top / Math.max(1, b.height - lastH)));
    const easeRate = getDev().scrollEase || 8.2;
    const kS = calm ? 1 : 1 - Math.exp(-dt * easeRate);
    s += (goal - s) * kS;
    if (Math.abs(goal - s) < 0.00025) s = goal;
    const [p, slide] = map(s);
    if (slide >= 0 && slide !== shown) { shown = slide; fill(slide); }
    const aGoal = slide >= 0 ? 1 : 0;
    const kA = calm ? 1 : 1 - Math.exp(-dt * (easeRate - 0.8));
    a += (aGoal - a) * kA;
    if (Math.abs(aGoal - a) < 0.001) a = aGoal;
    const moved = Math.abs(a - lastA) > 0.0004 || Math.abs(s - lastS) > 0.0002;
    const curDev = getDev();
    // Skip redundant WebGL draws while resting still on micro/lite phones (stops thermal throttling!)
    if (!moved && curDev.skipIdle && ++idleTick % (curDev.tier === "micro" ? 5 : 3) !== 0) return;
    // Live adaptive FPS governor: if sustained active scrolling drops below ~34 FPS, downshift 1 tier smoothly!
    if (moved && !calm && curDev.tier !== "micro") {
      if (!loop._dtBuf) { loop._dtBuf = 0; loop._dtN = 0; loop._downCd = 0; }
      if (loop._downCd > 0) loop._downCd--;
      else if (dt < 0.05) {
        loop._dtBuf += dt; loop._dtN++;
        if (loop._dtN >= 28) {
          const avgMs = (loop._dtBuf / loop._dtN) * 1000;
          loop._dtBuf = 0; loop._dtN = 0;
          if (avgMs > 29 && curDev.downshift?.()) {
            const nd = getDev();
            R.setPixelRatio(Math.min(devicePixelRatio || 1, nd.dprCap || 1.25));
            R.shadowMap.enabled = nd.shadows !== false;
            R.shadowMap.type = nd.softShadow === false ? T.PCFShadowMap : T.PCFSoftShadowMap;
            size(true);
            loop._downCd = 90;
          }
        }
      }
    }
    const w = lastW || stage.clientWidth, h = lastH || stage.clientHeight, wide = w > 820;
    if (moved) {
      cam.zoom = wide ? 0.88 - 0.22 * a : 1 - 0.15 * a;
      if (a > 0.0005 || lastA > 0.0005) {
        cam.setViewOffset(w, h, wide ? -w * 0.24 * a : 0, wide ? 0 : h * 0.22 * a, w, h);
      } else {
        cam.updateProjectionMatrix();
      }
      card.style.opacity = a.toFixed(3);
      card.style.visibility = a > 0.05 ? "visible" : "hidden";
      card.style.transform = `translate3d(0, ${((1 - a) * 32).toFixed(1)}px, 0)`;
      const invA = (1 - a).toFixed(3);
      big.style.opacity = invA;
      if (capWrap) capWrap.style.opacity = invA;
      if (metaBar) metaBar.style.opacity = (0.56 * (1 - a)).toFixed(3);
      lastA = a;
      lastS = s;
    }
    if (rail && Math.abs(s - lastBar) > 0.002) {
      lastBar = s;
      rail.style.transform = `scaleX(${Math.max(0.02, s).toFixed(4)})`;
    }
    frame(p);
    R.render(S, cam);
    const t = titles.filter(v => p >= v[0]).pop();
    if (t && t !== last) {
      last = t;
      paintTitle(last, true, true);
    }
  })();
}

const TITLES1 = [
  [0, "Pure", "01 / 06 · Morning Ritual", "Scroll slowly to begin the", "craft.", "#f9e3d6", 0, "", ["தூய்மை", "01 / 06 · காலை சடங்கு", "மெதுவாக கீழே சுழன்று", "தொடங்குங்கள்."]],
  [0.08, "Thrown", "02 / 06 · Clay & Wheel", "Every morning starts", "somewhere.", "#f9e3d6", 0, "wheel", ["மண்பாண்டம்", "02 / 06 · களிமண் & சக்கரம்", "ஒவ்வொரு காலையும் அழகாகத்", "தொடங்குகிறது."]],
  [0.22, "Rooted", "03 / 06 · Terracotta Bowl", "Spinning down to warm", "stillness.", "#f7ddcd", 0, "wheel", ["வேரூன்றியது", "03 / 06 · சுடுமண் கிண்ணம்", "சுழற்சி அமைதியில் வந்து", "நிற்கிறது."]],
  [0.42, "Poured", "04 / 06 · Fresh Milk", "A silky splash into the", "bowl.", "#fae9dc", 0, "milkPour", ["ஊற்றுதல்", "04 / 06 · சுத்தமான பால்", "கிண்ணத்தில் மிதமாக விழும்", "பால்."]],
  [0.65, "Millet", "05 / 06 · Whole Grains", "Flakes, nuts, seeds and", "dates.", "#f9e3d6", 0, "cerealDrop", ["சிறுதானியம்", "05 / 06 · முழு தானியங்கள்", "பாதாம், விதைகள் மற்றும்", "பேரீச்சம்பழம்."]],
  [0.8, "Soaked", "06 / 06 · Ready to Enjoy", "Every bite settles into the", "milk.", "#f7ddcd", 0, "leafServe", ["ஊறியது", "06 / 06 · சுவைக்கத் தயார்", "ஒவ்வொரு கடியும் பாலோடு", "கலக்கிறது."]]
];
const TITLES2 = [
  [0, "Poured", "01 / 13 · Hot Cast Iron", "Lentil batter meets a", "hot tawa.", "#f2e4d3", 1, "batterPour", ["ஊற்றுதல்", "01 / 13 · சூடான இரும்புக் கல்", "பருப்பு மாவு சூடான கல்லில்", "விழுகிறது."]],
  [0.046, "Spread", "02 / 13 · Gundu Karandi", "Swirled round and round,", "thin and even.", "#f0e2b8", 1, "ladleSwirl", ["பரப்புதல்", "02 / 13 · குண்டு கரண்டி", "வட்டம் வட்டமாக மெல்லிதாகப்", "பரவுகிறது."]],
  [0.130, "Ghee", "03 / 13 · Golden Drizzle", "Warm melted ghee hits the", "hot dosa.", "#f3dec0", 1, "gheeSizzle", ["நெய்", "03 / 13 · பொன்னிற நெய்", "சூடான நெய் தோசையில்", "சிறுசிறுவென."]],
  [0.172, "Golden", "04 / 13 · Toasted Lace", "Turning crisp, deep", "golden-brown.", "#edd0b0", 1, "dosaToast", ["பொன்னிறம்", "04 / 13 · மொறுமொறுப்பு", "நெய்யுடன் பொன்னிறமாக", "வறுபடுகிறது."]],
  [0.222, "Folded", "05 / 13 · Rice-Free Dosa", "Crisp golden edges, cleanly", "folded.", "#f0d9c6", 1, "fold", ["மடிப்பு", "05 / 13 · அரிசி இல்லா தோசை", "மொறுமொறுப்பான ஓரங்கள்,", "அழகிய மடிப்பு."]],
  [0.27, "Filled", "06 / 13 · Steamer Moulds", "Fresh batter scooped into", "the idlis.", "#eee3cd", 1, "lidClink", ["நிரப்புதல்", "06 / 13 · இட்லி தட்டுகள்", "இட்லி குழிகளில் புதிய", "மாவு."]],
  [0.37, "Steamed", "07 / 13 · Warm Steam", "Lid on, rising soft and", "fluffy.", "#e8eddc", 1, "steamer", ["ஆவி", "07 / 13 · சூடான நீராவி", "மூடி மூடி, மென்மையாக", "வேகிறது."]],
  [0.50, "Served", "08 / 13 · Banana Leaf", "Dosa & idli together on", "the leaf.", "#e2ead2", 1, "leafServe", ["பரிமாறல்", "08 / 13 · வாழை இலை", "தோசையும் இட்லியும் ஒரே", "இலையில்."]],
  [0.62, "Gathered", "09 / 13 · Whole Pantry", "Dates, almonds and curry", "leaves.", "#e8eddc", 2, "ladduDrop", ["சேகரிப்பு", "09 / 13 · இயற்கை பொருட்கள்", "பேரீச்சம்பழம், பாதாம் மற்றும்", "கறிவேப்பிலை."]],
  [0.71, "Mashed", "10 / 13 · Naturally Sweet", "Sweetened gently by whole", "dates.", "#eee3cd", 2, "ladduRoll", ["பிசைதல்", "10 / 13 · இயற்கை இனிப்பு", "முழு பேரீச்சம்பழத்தின்", "இனிப்பு."]],
  [0.765, "Rolled", "11 / 13 · Handcrafted", "Shaped softly one by", "one.", "#f0d9c6", 2, "ladduRoll", ["உருட்டுதல்", "11 / 13 · கைவண்ணம்", "ஒவ்வொன்றாக அழகாக", "உருட்டப்படுகிறது."]],
  [0.84, "Laddus", "12 / 13 · AHARVANA Feast", "Stacked golden and", "ready.", "#f0e2b8", 2, "leafServe", ["லட்டு", "12 / 13 · ஆஹர்வன விருந்து", "பொன்னிறமாக அடுக்கப்பட்டுத்", "தயார்."]],
  [0.92, "Feast", "13 / 13 · AHARVANA Table", "Wholesome food. Rooted in", "tradition.", "#e8eddc", 1, "feast", ["விருந்து", "13 / 13 · ஆஹர்வன விருந்து", "ஆரோக்கிய உணவு.", "பாரம்பரிய வேர்."]]
];

if (!window.THREE) {
  ["bowl-film", "kitchen-film"].forEach(id => { const el = document.getElementById(id); if (el) el.hidden = true; });
  const fs = document.getElementById("flavour-stage"); if (fs) fs.hidden = false;
}

const T = window.THREE, V2 = (x, y) => new T.Vector2(x, y);
const col = c => new T.Color(c).convertSRGBToLinear();
const clamp = v => Math.max(0, Math.min(1, v)), span = (p, a, b) => clamp((p - a) / (b - a));
const ease = t => t * t * t * (t * (t * 6 - 15) + 10); // silky smootherstep
const E = (p, a, b) => ease(span(p, a, b)), mix = (a, b, t) => a + (b - a) * t;
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const any = a => a[(rnd() * a.length) | 0];

function paint(base, tones, n, size, extra, w = TEX_SIZE) {
  const c = document.createElement("canvas"); c.width = c.height = w;
  const g = c.getContext("2d"); g.fillStyle = base; g.fillRect(0, 0, w, w);
  for (let i = 0; i < n; i++) {
    g.fillStyle = any(tones); g.globalAlpha = 0.15 + rnd() * 0.55; g.beginPath();
    g.ellipse(rnd() * w, rnd() * w, 0.5 + rnd() ** 3 * size, 0.5 + rnd() ** 3 * size * 0.7, rnd() * 3, 0, 7); g.fill();
  }
  g.globalAlpha = 1; extra?.(g, w);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
}
const M = (c, rough, o = {}) => new T.MeshPhysicalMaterial({ color: col(c), roughness: rough, side: 2, ...o });
const TM = (map, rough, bump = 0.02, o = {}) => M(0xffffff, rough, { map, bumpMap: map, bumpScale: bump, ...o });
function add(g, m, p, x = 0, y = 0, z = 0) { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.position.set(x, y, z); p.add(o); return o; }
const lathe = (pts, m, p) => add(new T.LatheGeometry(pts.map(v => V2(...v)), 96), m, p);
const group = p => { const g = new T.Group(); p.add(g); return g; };

// Irregular, organic food surfaces
function lumpy(g, a, f = 9) {
  const P = g.attributes.position, v = new T.Vector3();
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i);
    const n = Math.sin(v.x * f) * Math.sin(v.y * f * 1.3 + 1) * Math.sin(v.z * f * 0.9 + 2) + 0.5 * Math.sin((v.x + v.y * 2 + v.z) * f * 2.3);
    v.multiplyScalar(1 + n * a); P.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); return g;
}
const ellip = (r, x, y, z, a = 0.08) => lumpy(new T.SphereGeometry(r, 24, 16), a, 2.5 / r).scale(x, y, z);
let softTex;
const soft = () => softTex || (softTex = paint("#000", ["#000"], 0, 1, (g, w) => {
  g.clearRect(0, 0, w, w);
  const q = g.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = q; g.fillRect(0, 0, w, w);
}, 128));
function contact(p, r, y = 0.012) {
  const o = new T.Mesh(new T.PlaneGeometry(r * 2, r * 2), new T.MeshBasicMaterial({ map: soft(), color: 0x000000, transparent: true, opacity: 0.52, depthWrite: false }));
  o.rotation.x = -Math.PI / 2; o.position.y = y; p.add(o); return o;
}
let wispTexCache;
const wisp = () => wispTexCache || (wispTexCache = paint("#000", ["#000"], 0, 1, (g, w) => {
  g.clearRect(0, 0, w, w);
  // Multi-lobed asymmetric curling steam cloud (no hard oval dot look)
  const blobs = [
    [0.5, 0.52, 0.30, 0.42], [0.38, 0.42, 0.24, 0.30], [0.63, 0.46, 0.22, 0.28],
    [0.46, 0.32, 0.21, 0.26], [0.58, 0.64, 0.20, 0.22], [0.34, 0.60, 0.19, 0.20],
    [0.52, 0.24, 0.16, 0.18], [0.66, 0.34, 0.15, 0.16], [0.42, 0.70, 0.15, 0.14],
    [0.28, 0.48, 0.15, 0.15], [0.72, 0.56, 0.14, 0.14], [0.48, 0.48, 0.36, 0.26]
  ];
  for (const [cx, cy, r, a] of blobs) {
    const q = g.createRadialGradient(cx * w, cy * w, 0, cx * w, cy * w, r * w);
    q.addColorStop(0, `rgba(255,250,242,${a})`);
    q.addColorStop(0.5, `rgba(246,240,232,${a * 0.45})`);
    q.addColorStop(1, "rgba(240,236,230,0)");
    g.fillStyle = q;
    g.fillRect(0, 0, w, w);
  }
}, 256));

function steam(p, n, rad) {
  const tex = wisp();
  const list = Array.from({ length: n }, (_, i) => {
    const tint = i % 3 === 0 ? 0xfffaf0 : i % 3 === 1 ? 0xf7f2ea : 0xebe8e2;
    const mat = new T.SpriteMaterial({ map: tex, color: tint, transparent: true, opacity: 0, depthWrite: false });
    const o = new T.Sprite(mat);
    o.visible = false;
    p.add(o);
    return {
      o,
      a: rnd() * 6.283,
      r: Math.sqrt(rnd()) * rad,
      rim: i % 2 === 0,
      t: rnd(),
      spd: 0.22 + rnd() * 0.14,
      spin: (rnd() < 0.5 ? -1 : 1) * (0.35 + rnd() * 0.55),
      phase: rnd() * 6.283,
      lift: 2.3 + rnd() * 1.45,
      size: 0.8 + rnd() * 0.55
    };
  });
  return (time, base, k, ringMix = 0, spread = 1) => {
    const active = k > 0.015;
    list.forEach(q => {
      q.o.visible = active;
      if (!active) return;
      const u = (time * q.spd + q.t) % 1;
      const baseR = mix(q.r, q.rim ? rad * (0.86 + 0.18 * Math.sin(q.phase)) : q.r * 0.72, ringMix) * spread;
      const out = u * (ringMix > 0.4 && q.rim ? 0.82 : 0.42);
      const swX = Math.sin(time * 1.15 + q.phase + u * 5.2) * 0.42 * u + Math.cos(time * 0.65 + q.a) * 0.18 * u;
      const swZ = Math.cos(time * 0.95 + q.phase + u * 4.4) * 0.32 * u;
      const rNow = baseR + out;
      q.o.position.set(
        Math.cos(q.a) * rNow + swX,
        base + Math.pow(u, 0.92) * q.lift,
        Math.sin(q.a) * rNow + swZ
      );
      const sc = (0.48 + u * 1.95) * q.size;
      q.o.scale.set(sc * (0.88 + 0.22 * u), sc * (1.06 + 0.18 * u), 1);
      q.o.material.rotation = q.phase + time * q.spin + u * 0.9;
      const env = Math.pow(Math.sin(u * Math.PI), 0.72);
      q.o.material.opacity = env * Math.min(0.42, 0.32 * k);
    });
  };
}
function leafPlate(p, len, wid) {
  const tex = paint("#3f7a27", ["#2c611d", "#5d9a32", "#76ac3c"], 2500, 9, (g, w) => {
    for (let x = -60; x < w; x += 6) for (const d of [-1, 1]) {
      g.strokeStyle = rnd() < 0.5 ? "rgba(180,215,110,.3)" : "rgba(20,60,10,.3)"; g.lineWidth = 1 + rnd();
      g.beginPath(); g.moveTo(x, w / 2); g.quadraticCurveTo(x + 25, w / 2 + d * 130, x + 60, w / 2 + d * 260); g.stroke();
    }
    g.fillStyle = "#a9c464"; g.fillRect(0, w / 2 - 5, w, 10);
  });
  const g = new T.PlaneGeometry(1, 1, 120, 32), P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const u = P.getX(i) + 0.5, v = P.getY(i) * 2, w = wid * Math.pow(Math.sin(Math.PI * (0.03 + u * 0.93)), 0.45);
    P.setXYZ(i, (u - 0.5) * len, 0.02 + v ** 6 * 0.14 + Math.sin(u * 40) * v * v * 0.025, -v * w);
  }
  g.computeVertexNormals(); add(g, TM(tex, 0.40, 0.022, { clearcoat: 0.38, clearcoatRoughness: 0.28 }), p);
}

function studio(id, fallbackStage = false) {
  const sec = document.getElementById(id);
  if (!sec || !window.THREE) return null;
  const stage = sec.firstElementChild;
  let R;
  try {
    const d = getDev();
    R = new T.WebGLRenderer({ antialias: d.antialias !== false, alpha: true, powerPreference: "high-performance" });
  } catch {
    sec.hidden = true;
    if (fallbackStage) { const fs = document.getElementById("flavour-stage"); if (fs) fs.hidden = false; }
    return null;
  }
  const d = getDev();
  R.setPixelRatio(Math.min(devicePixelRatio || 1, d.dprCap || (innerWidth < 820 ? 1.5 : 2)));
  R.outputEncoding = T.sRGBEncoding; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.06;
  R.shadowMap.enabled = d.shadows !== false; R.shadowMap.type = d.softShadow === false ? T.PCFShadowMap : T.PCFSoftShadowMap;
  R.domElement.addEventListener("webglcontextlost", e => e.preventDefault(), false);
  stage.prepend(R.domElement);

  const S = new T.Scene(), cam = new T.PerspectiveCamera(32, 1, 0.1, 100), env = new T.Scene();
  env.background = col(0x6b5a4a);
  [[-7, 6, 3, 3, 9, 0xffffff], [8, 3, -2, 2, 7, 0xffc890], [0, 9, 1, 9, 5, 0xfff3e2], [2, 2, 9, 7, 2, 0x99887a]].forEach(([x, y, z, w, h, c]) => {
    const m = add(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: c, side: 2 }), env, x, y, z); m.lookAt(0, 0, 0);
  });
  S.environment = new T.PMREMGenerator(R).fromScene(env, 0.03).texture;
  S.add(new T.HemisphereLight(0xfff1e0, 0x6a4a30, 0.28));
  const sun = new T.DirectionalLight(col(0xffdfb8), 2.05); sun.position.set(-6, 8, 3); sun.castShadow = true;
  const sm = d.shadowSize || (innerWidth < 820 ? 1024 : 2048);
  sun.shadow.mapSize.set(sm, sm); sun.shadow.bias = -0.0002; sun.shadow.normalBias = 0.025;
  Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7 }); S.add(sun);
  const rim = new T.DirectionalLight(col(0xffb870), 0.85); rim.position.set(5, 3, -6); S.add(rim);

  const wood = paint("#6e4224", ["#3d200e", "#8a5a33"], 1500, 4, (g, w) => {
    for (let y = 0; y < w; y += 4) { g.strokeStyle = `rgba(35,15,3,${rnd() * 0.45})`; g.lineWidth = 0.5 + rnd() * 2.5; g.beginPath(); for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x / 80 + y / 50) * 7); g.stroke(); }
  });
  const orbit = (az, el, d, ly) => {
    const t = calm ? 0 : performance.now() * 0.0005; d *= Math.max(1, 0.95 / cam.aspect);
    cam.position.set(Math.sin(az) * Math.cos(el) * d + Math.sin(t) * 0.04, ly + Math.sin(el) * d + Math.sin(t * 1.4) * 0.03, Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(0, ly, 0);
  };
  const keys = (K, p) => { let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++; const t = E(p, K[i][0], K[i + 1][0]); orbit(...[1, 2, 3, 4].map(j => mix(K[i][j], K[i + 1][j], t))); };
  return { sec, stage, R, S, cam, wood, keys };
}

const nutMat = () => TM(paint("#c48148", ["#7a4520", "#e3b074"], 900, 5), 0.44, 0.012);
const hash = (x, y, z) => { const v = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return v - Math.floor(v); };
function noise(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z), u = ease(x - X), v = ease(y - Y), w = ease(z - Z);
  const row = (j, k) => mix(hash(X, Y + j, Z + k), hash(X + 1, Y + j, Z + k), u);
  return mix(mix(row(0, 0), row(1, 0), v), mix(row(0, 1), row(1, 1), v), w);
}

// Crumbly date-almond-curry dough: noisy core covered in thousands of real 3D instanced crumbs
function crumbly(p, rad, amp, count, size) {
  const g = new T.SphereGeometry(rad, 64, 48), P = g.attributes.position, v = new T.Vector3(), cols = [], c = new T.Color();
  const lump = d => 1 + (noise(d.x * 3.5 + 9, d.y * 3.5, d.z * 3.5) - 0.5) * amp + (noise(d.x * 9, d.y * 9, d.z * 9) - 0.5) * amp * 0.4;
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i).normalize(); c.copy(col(0x411d08)).lerp(col(0x7c461f), noise(v.x * 14, v.y * 14, v.z * 14)); cols.push(c.r, c.g, c.b);
    v.multiplyScalar(rad * lump(v)); P.setXYZ(i, v.x, v.y, v.z);
  }
  g.setAttribute("color", new T.Float32BufferAttribute(cols, 3)); g.computeVertexNormals();
  const core = add(g, M(0xffffff, 0.56, { vertexColors: true }), p);
  const crumbs = new T.InstancedMesh(new T.DodecahedronGeometry(1, 0), M(0xffffff, 0.46, { flatShading: true, clearcoat: 0.24 }), count), o = new T.Object3D();
  const tones = [0x3b1a06, 0x4e260c, 0x623414, 0x744019, 0x4e260c, 0x623414, 0x945a28, 0xd4a264, 0x325e1e];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i + 0.5) * 2 / count, q = Math.sqrt(1 - y * y), a = i * 2.39996;
    o.position.set(Math.cos(a) * q, y, Math.sin(a) * q); o.position.multiplyScalar(rad * lump(o.position));
    o.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6);
    const k = size * (0.45 + rnd() ** 2 * 1.1); o.scale.set(k, k * 0.7, k * 0.85); o.updateMatrix();
    crumbs.setMatrixAt(i, o.matrix); crumbs.setColorAt(i, col(any(tones)));
  }
  crumbs.castShadow = crumbs.receiveShadow = true; crumbs.frustumCulled = false; core.add(crumbs);
  return core;
}

/* ==========================================================
   FILM 1: #bowl-film (Terracotta bowl, milk pour, millet)
   ========================================================== */
(function () {
  const ctx = studio("bowl-film", true);
  if (!ctx) return;
  const { sec, stage, R, S, cam, wood, keys } = ctx;
  const mobile = innerWidth < 820;

  add(new T.CylinderGeometry(5, 5, 0.3, 96), TM(wood, 0.4, 0.01), S, 0, -0.17);
  leafPlate(S, 8.4, 2.2);
  const bowl = group(S), shade = contact(S, 1.9, 0.05);
  lathe([[0, 0.02], [0.7, 0.02], [0.72, 0.12], [1.15, 0.36], [1.4, 0.75], [1.47, 1], [1.42, 1.06], [1.35, 1], [1.24, 0.72], [1, 0.42], [0.6, 0.23], [0, 0.19]],
    TM(paint("#a4502d", ["#6f2d16", "#c8754a", "#4a1d0c"], 7000, 4), 0.52, 0.016, { clearcoat: 0.28, clearcoatRoughness: 0.38 }), bowl);
  const milkMat = M(0xf4ecda, 0.18, { clearcoat: 1, clearcoatRoughness: 0.05, emissive: col(0x2e281c) });
  const milk = add(new T.RingGeometry(0.001, 1, 96, 40), milkMat, S); milk.rotation.x = -Math.PI / 2; milk.castShadow = false;
  const jug = group(S), brass = M(0xd2a452, 0.22, { metalness: 1 });
  lathe([[0, -0.8], [0.5, -0.8], [0.68, -0.4], [0.45, 0.3], [0.44, 0.55], [0.62, 0.8]], brass, jug);
  add(new T.TorusGeometry(0.4, 0.06, 12, 32, Math.PI), brass, jug, 0.52).rotation.z = -1.571;
  const stream = add(new T.BufferGeometry(), milkMat, S);
  const kinds = [
    [ellip(0.15, 1.1, 0.16, 0.8, 0.22), M(0xd39a45, 0.65), mobile ? 96 : 128],
    [ellip(0.1, 1.2, 0.2, 1, 0.1), M(0xe5cb95, 0.7), mobile ? 64 : 88],
    [ellip(0.11, 1.6, 0.45, 0.8, 0.03), nutMat(), 20],
    [ellip(0.1, 1.5, 0.8, 0.9, 0.2), M(0x4a1c0c, 0.28, { clearcoat: 0.65 }), 18],
    [ellip(0.09, 1.3, 0.3, 0.65, 0.02), M(0x6b8038, 0.48), 24]
  ];
  const bits = [];
  kinds.forEach(([g, m, n]) => { for (let i = 0; i < n; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 1.02; bits.push({ o: add(g, m, S), x: Math.cos(a) * r, z: Math.sin(a) * r, h: (1 - r * r / 1.1) * rnd() * 0.3, t: rnd(), a: rnd() * 6 }); } });
  // Sculpted one-piece artisan teak/mango-wood breakfast spoon (true concave bowl, arched neck, flared handle & lengthwise grain)
  const spoonTex = paint("#8c552b", ["#633617", "#b67c4a", "#4e2810"], 600, 3, (g, w) => {
    // Silky lengthwise wood grain fibers (zero bullseye rings, zero screw stripes)
    for (let y = 0; y < w; y += 2) {
      const wave = Math.sin(y / 26) * 6;
      g.strokeStyle = rnd() < 0.55 ? `rgba(54,26,10,${0.12 + rnd() * 0.26})` : `rgba(218,162,102,${0.08 + rnd() * 0.16})`;
      g.lineWidth = 0.8 + rnd() * 1.8;
      g.beginPath();
      for (let x = 0; x <= w; x += 24) g.lineTo(x, y + Math.sin(x / 110 + y / 40) * 5 + wave * 0.3);
      g.stroke();
    }
  });
  const sw = TM(spoonTex, 0.32, 0.005, { clearcoat: 0.42, clearcoatRoughness: 0.24 });
  const spoon = group(S);
  // 1. Hollowed concave teardrop spoon bowl (smooth parametric inner scoop + rounded outer belly)
  const bowlLen = 0.84, segU = 28, segV = 28, bPos = [], bUv = [], bIdx = [];
  const scoopHalfW = u => Math.max(0.004, 0.33 * Math.pow(Math.sin(Math.PI * u), 0.72) * (1.06 - 0.18 * u));
  const scoopTipY = u => mix(0.09, 0.015, Math.sin(Math.PI * u * 0.65));
  for (let i = 0; i <= segU; i++) {
    const u = i / segU, x = (u - 0.5) * bowlLen, hw = scoopHalfW(u);
    const depth = 0.115 * Math.pow(Math.sin(Math.PI * u), 0.8);
    const thick = 0.026 + 0.01 * (1 - Math.abs(u - 0.5) * 2);
    const baseY = scoopTipY(u);
    for (let j = 0; j <= segV; j++) {
      const th = (j / segV) * Math.PI * 2; // 0..PI = top concave inside, PI..2PI = rounded belly outside
      const side = Math.cos(th); // -1..1 across width
      const z = side * hw;
      const bowlShape = Math.max(0, 1 - side * side);
      const y = Math.sin(th) >= 0
        ? baseY - depth * bowlShape * 0.85 + Math.sin(th) * thick * 0.35
        : baseY - (depth + thick) * Math.sqrt(bowlShape);
      bPos.push(x, y, z);
      bUv.push(u, (side + 1) * 0.5);
    }
  }
  const stride = segV + 1;
  for (let i = 0; i < segU; i++) {
    for (let j = 0; j < segV; j++) {
      const a = i * stride + j, b = a + stride, c = b + 1, d = a + 1;
      bIdx.push(a, c, b, a, d, c);
    }
  }
  const sbGeo = new T.BufferGeometry();
  sbGeo.setAttribute("position", new T.Float32BufferAttribute(bPos, 3));
  sbGeo.setAttribute("uv", new T.Float32BufferAttribute(bUv, 2));
  sbGeo.setIndex(bIdx);
  sbGeo.computeVertexNormals();
  const scoopMesh = add(sbGeo, sw, spoon, 0.54, 0.83, 0);
  scoopMesh.rotation.z = 0.24;

  // 2. Smooth arched neck & gently flared ergonomic paddle handle (clears terracotta rim at r=1.42, y=1.06!)
  const hCurve = new T.CatmullRomCurve3([
    new T.Vector3(0.88, 0.90, 0),
    new T.Vector3(1.16, 1.04, 0),
    new T.Vector3(1.42, 1.15, 0), // clears bowl rim crest (1.06) cleanly with +0.09 gap!
    new T.Vector3(1.96, 1.40, 0),
    new T.Vector3(2.60, 1.72, 0)
  ]);
  const hSegs = 40, hSides = 18, hPos = [], hUv = [], hIdx = [];
  for (let i = 0; i <= hSegs; i++) {
    const t = i / hSegs, pt = hCurve.getPointAt(t), tan = hCurve.getTangentAt(t);
    // Smooth flare from pinched neck -> rounded ergonomic paddle -> soft closed tip
    const tipCap = t > 0.92 ? Math.sqrt(Math.max(0.02, 1 - Math.pow((t - 0.92) / 0.08, 2))) : 1;
    const hw = mix(0.062, 0.118, ease(span(t, 0.12, 0.86))) * tipCap;
    const hh = mix(0.030, 0.024, ease(span(t, 0.08, 0.78))) * tipCap;
    // Exact XY-plane normal prevents any Frenet twist along the handle
    const up = new T.Vector3(-tan.y, tan.x, 0).normalize();
    const side = new T.Vector3(0, 0, 1);
    for (let j = 0; j <= hSides; j++) {
      const th = (j / hSides) * Math.PI * 2;
      const vx = pt.x + up.x * Math.sin(th) * hh;
      const vy = pt.y + up.y * Math.sin(th) * hh;
      const vz = pt.z + side.z * Math.cos(th) * hw;
      hPos.push(vx, vy, vz);
      hUv.push(t, (Math.cos(th) + 1) * 0.5);
    }
  }
  const hStride = hSides + 1;
  for (let i = 0; i < hSegs; i++) {
    for (let j = 0; j < hSides; j++) {
      const a = i * hStride + j, b = a + hStride, c = b + 1, d = a + 1;
      hIdx.push(a, b, c, a, c, d);
    }
  }
  const shGeo = new T.BufferGeometry();
  shGeo.setAttribute("position", new T.Float32BufferAttribute(hPos, 3));
  shGeo.setAttribute("uv", new T.Float32BufferAttribute(hUv, 2));
  shGeo.setIndex(hIdx);
  shGeo.computeVertexNormals();
  add(shGeo, sw, spoon, 0, 0, 0);

  let lastStream = 0, lastNorm = 0;
  function frame(p) {
    const nowMs = performance.now(), now = nowMs * 0.001, land = E(p, 0.04, 0.3);
    bowl.position.set(mix(-7, 0, land), Math.sin(land * Math.PI) * 1.4, 0); bowl.rotation.y = (1 - land) ** 2 * -9;
    shade.position.x = bowl.position.x;
    const inn = E(p, 0.38, 0.45), out = E(p, 0.6, 0.67), tip = E(p, 0.43, 0.49) * (1 - E(p, 0.57, 0.61));
    jug.visible = inn > 0 && out < 1; jug.position.set(mix(7, 1.45, inn) + out * 6, 2.6 + out * 2, 0); jug.rotation.z = tip * 1.1;
    const lv = mix(0.3, 0.76, E(p, 0.48, 0.6)); milk.visible = p > 0.48; milk.position.y = lv;
    const rad = lv < 0.5 ? mix(0.8, 1.08, (lv - 0.3) / 0.2) : mix(1.08, 1.25, (lv - 0.5) / 0.26); milk.scale.set(rad, rad, 1);
    const head = span(p, 0.47, 0.5), tail = span(p, 0.58, 0.61), pour = head > 0 && tail < 1;
    const milkMs = getDev().milkMs || (innerWidth < 820 ? 52 : 32);
    if (milk.visible && nowMs - lastNorm > milkMs) {
      lastNorm = nowMs;
      const P = milk.geometry.attributes.position;
      for (let i = 0; i < P.count; i++) { const d = Math.hypot(P.getX(i), P.getY(i)); P.setZ(i, Math.sin(d * 24 - now * 11) * (1 - d) * (pour ? 0.045 : 0.006)); }
      P.needsUpdate = true; milk.geometry.computeVertexNormals();
    }
    stream.visible = pour;
    if (pour && nowMs - lastStream > milkMs) {
      lastStream = nowMs;
      jug.updateMatrixWorld();
      const a = jug.localToWorld(new T.Vector3(-0.62, 0.8, 0)), c = new T.QuadraticBezierCurve3(a, new T.Vector3(0.1, a.y, 0), new T.Vector3(0, lv, 0));
      const pts = Array.from({ length: 16 }, (_, i) => c.getPoint(mix(tail, head, i / 15)).add(new T.Vector3(Math.sin(i - now * 18) * 0.008, 0, 0)));
      stream.geometry.dispose(); stream.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), getDev().tubeSeg || 20, 0.065, getDev().tubeRad || 8);
    }
    bits.forEach(q => {
      const at = 0.66 + q.t * 0.16, f = span(p, at - 0.06, at), sink = E(p, at, at + 0.1);
      q.o.visible = f > 0;
      if (!q.o.visible) return;
      q.o.position.set(q.x, mix(5, lv + 0.05 + q.h - sink * 0.06, f * f) + Math.sin(now * 2 + q.a) * 0.008 * f, q.z);
      q.o.rotation.set((1 - f) * 4 + Math.sin(q.a) * 0.35, q.a, (1 - f) * 3 + Math.cos(q.a * 2) * 0.35);
    });
    const spIn = E(p, 0.88, 0.96);
    spoon.visible = p > 0.88;
    spoon.position.y = mix(2.8, 0, spIn);
    spoon.rotation.z = (1 - spIn) * -0.18;
    keys([[0, -0.8, 0.25, 11, 1.2], [0.22, 0.4, 0.3, 7, 0.7], [0.45, 0.1, 0.35, 9, 1.4], [0.6, -0.2, 0.6, 6.5, 0.8], [0.8, 0.3, 0.85, 5.6, 0.7], [1, -0.3, 0.7, 6.4, 0.7]], p);
  }
  film(sec, stage, R, S, cam, frame, TITLES1, [[1, 0.3, 0]], 1, "100% இயற்கையானது · சர்க்கரை இல்லை");
})();

/* ==========================================================
   FILM 2: #kitchen-film (Shared beveled stove, dosa, idli, 3D-instanced laddus & feast)
   ========================================================== */
(function () {
  const ctx = studio("kitchen-film", false);
  if (!ctx) return;
  const { sec, stage, R, S, cam, wood, keys } = ctx;
  const mobile = innerWidth < 820;

  const steel = M(0xd5d5d8, 0.24, { metalness: 1 }), iron = TM(paint("#242120", ["#0e0d0c", "#4a4440"], 5000, 3), 0.42, 0.01, { metalness: 0.6 });
  const granite = paint("#2e2b29", ["#0d0c0b", "#756b62", "#a89c8e"], 9000, 4);
  const counter = group(S), table = group(S);
  add(new T.BoxGeometry(18, 0.4, 10), TM(granite, 0.18, 0.003), counter, 0, -0.22);

  // Sleek beveled glass-top gas stove — permanently anchored on counter for BOTH dosa & idli
  const slab = (w, h, d, m, x, y, z) => {
    const c = 0.25, sh = new T.Shape(); sh.moveTo(-w / 2 + c, -d / 2);
    [[w / 2, -d / 2, w / 2, -d / 2 + c], [w / 2, d / 2, w / 2 - c, d / 2], [-w / 2, d / 2, -w / 2, d / 2 - c], [-w / 2, -d / 2, -w / 2 + c, -d / 2]].forEach(([cx, cy, ex, ey], i) => {
      sh.lineTo(i === 0 ? w / 2 - c : i === 1 ? w / 2 : -w / 2 + (i === 2 ? c : 0), i === 0 ? -d / 2 : i === 1 ? d / 2 - c : i === 2 ? d / 2 : -d / 2 + c); sh.quadraticCurveTo(cx, cy, ex, ey);
    });
    return add(new T.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, bevelSegments: 3 }).rotateX(-1.571), m, counter, x, y, z);
  };
  slab(6.2, 0.12, 5.8, steel, 0, -0.02, 0.1);
  slab(5.9, 0.02, 5.5, M(0x0c0c0e, 0.05, { clearcoat: 1 }), 0, 0.14, 0.1);
  lathe([[0, 0.17], [1.15, 0.17], [1.1, 0.24], [0.75, 0.27], [0, 0.27]], steel, counter);
  add(new T.CylinderGeometry(0.62, 0.68, 0.08, 48), iron, counter, 0, 0.29);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 6.283, arm = group(counter); arm.rotation.y = -a;
    add(new T.BoxGeometry(1.3, 0.07, 0.11), iron, arm, 2.15, 0.34);
    add(new T.BoxGeometry(0.1, 0.18, 0.11), iron, arm, 2.76, 0.25);
  }
  for (const x of [-2.35, 2.35]) {
    add(new T.CylinderGeometry(0.24, 0.28, 0.2, 40), steel, counter, x, 0.27, 2.45);
    add(new T.BoxGeometry(0.08, 0.05, 0.4), iron, counter, x, 0.39, 2.45);
  }
  const flames = Array.from({ length: 36 }, (_, i) => {
    const a = i / 36 * 6.283;
    return add(ellip(0.07, 0.8, 2.6, 0.8, 0), new T.MeshBasicMaterial({ color: i % 4 ? 0x2a6cff : 0x8cc8ff, transparent: true, opacity: 0.65, blending: T.AdditiveBlending, depthWrite: false }), counter, Math.cos(a) * 1.12, 0.25, Math.sin(a) * 1.12);
  });

  // Wooden serving table + curved glossy banana leaf
  add(new T.CylinderGeometry(5.2, 5.2, 0.3, 96), TM(wood, 0.4, 0.01), table, 0, -0.17);
  leafPlate(table, 8.8, 2.7);

  // Cast-iron tawa & golden folded lentil dosa
  const tawa = group(S); add(new T.CylinderGeometry(2.4, 2.3, 0.14, 80), iron, tawa, 0, 0.38); add(new T.BoxGeometry(1.8, 0.1, 0.3), iron, tawa, 3.1, 0.38);
  const dosa = group(S), dg = new T.RingGeometry(0.001, 1, 96, 40).rotateX(-1.571), DP = dg.attributes.position, base = Float32Array.from(DP.array);
  const batter = TM(paint("#efe2c0", ["#bfa878", "#fffaea"], 2500, 7), 0.3, 0.03);
  const crust = TM(paint("#c97f26", ["#7d3a08", "#e8ac4c", "#a85a12"], 1200, 26, (g) => {
    const q = g.createRadialGradient(256, 256, 170, 256, 256, 256); q.addColorStop(0, "rgba(240,215,160,0)"); q.addColorStop(1, "rgba(240,215,160,.9)"); g.fillStyle = q; g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3500; i++) { g.fillStyle = rnd() < 0.6 ? "rgba(90,35,3,.5)" : "rgba(255,228,160,.6)"; g.beginPath(); g.arc(rnd() * 512, rnd() * 512, 0.5 + rnd() ** 3 * 3.5, 0, 7); g.fill(); }
  }), 0.28, 0.052, { clearcoat: 0.52, clearcoatRoughness: 0.24, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 });
  const raw = add(dg, batter, dosa), skin = add(dg, crust, dosa); raw.frustumCulled = skin.frustumCulled = false;

  // Stainless-steel round gundu karandi (ladle) that pours & swirls the dosa batter
  const ladle = group(S);
  add(new T.SphereGeometry(0.42, 32, 16, 0, 6.283, 1.57, 1.57), steel, ladle);
  add(new T.CylinderGeometry(0.055, 0.065, 2.2, 14).rotateZ(-1.02), steel, ladle, 1.24, 0.62, 0);
  add(new T.CircleGeometry(0.39, 28).rotateX(-1.571), batter, ladle, 0, -0.05, 0);
  const batterStream = add(new T.CylinderGeometry(0.09, 0.13, 1.15, 16), M(0xf0e3c2, 0.25), ladle, -0.28, -0.68, 0);

  // Flat stainless-steel dosa spatula (dosai karandi) for folding the crispy golden-brown dosa
  const spatula = group(dosa);
  add(new T.BoxGeometry(0.92, 0.035, 0.78), steel, spatula, 0.05, 0, 0);
  add(new T.CylinderGeometry(0.055, 0.055, 1.65, 12).rotateZ(1.571), TM(wood, 0.45), spatula, 1.28, 0.03, 0);

  // Golden melted ghee spoon, shimmering stream & glossy clearcoat sheen puddle over the dosa
  const gheeMat = M(0xf0b22c, 0.08, { clearcoat: 1, clearcoatRoughness: 0.04, transparent: true, opacity: 0.88, emissive: col(0x3a2000) });
  const gheeSheen = add(new T.RingGeometry(0.001, 1.85, 64, 16).rotateX(-1.571), M(0xf4be3c, 0.04, { clearcoat: 1, clearcoatRoughness: 0.02, transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: -4 }), dosa, 0, 0.022, 0);
  gheeSheen.castShadow = false;
  const gheeSpoon = group(S), gBrass = M(0xd8a84e, 0.2, { metalness: 1 });
  add(new T.SphereGeometry(0.28, 24, 14, 0, 6.283, 1.57, 1.57), gBrass, gheeSpoon);
  add(new T.CylinderGeometry(0.045, 0.045, 1.55, 12).rotateZ(1.38), gBrass, gheeSpoon, 0.92, 0.14, 0);
  add(new T.CircleGeometry(0.25, 24).rotateX(-1.571), gheeMat, gheeSpoon, 0, -0.04, 0);
  const gheeStream = add(new T.CylinderGeometry(0.032, 0.048, 1.25, 14), gheeMat, gheeSpoon, -0.22, -0.68, 0);
  const gheeDrops = Array.from({ length: 10 }, (_, i) => ({
    o: add(ellip(0.085, 1.2, 0.35, 1.1, 0.04), gheeMat, dosa),
    a: (i / 10) * 6.283, r: 0.32 + (i % 3) * 0.42
  }));

  // Idli steamer tray, 4 fluffy idlis & domed steel lid
  const idli = group(S), crumb = TM(paint("#f7f3e6", ["#cfc3a2", "#fffdf4"], 3500, 5), 0.85, 0.035);
  add(new T.CylinderGeometry(2.1, 2, 0.16, 72), steel, idli, 0, 0.4);
  const cakes = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => add(lumpy(new T.SphereGeometry(0.72, 64, 40), 0.008, 7), crumb, idli, x * 0.85, 0.6, z * 0.85));
  const lid = add(new T.SphereGeometry(2.15, 64, 24, 0, 6.283, 0, 1.571), steel, idli); lid.scale.y = 0.6;
  const puff = steam(S, mobile ? 42 : 64, 1.95);

  // Sambar & 2 chutneys — curved gracefully along right side of banana leaf
  const cups = group(S);
  [["#b4560f", ["#7c2a08", "#e09a2c"]], ["#eeeacb", ["#c4cf96", "#ffffff"]], ["#a92a14", ["#701405", "#e0622a"]]].forEach(([c, t], i) => {
    const g = group(cups); g.position.set([2.68, 3.10, 2.58][i], 0.04, [-1.18, 0.12, 1.32][i]);
    lathe([[0, 0], [0.42, 0], [0.58, 0.12], [0.66, 0.46], [0.61, 0.47], [0.52, 0.14], [0, 0.1]], steel, g); contact(g, 0.9, 0.005);
    add(new T.CircleGeometry(0.58, 48), TM(paint(c, t, 1400, 14), 0.18, 0.03, { clearcoat: 0.72 }), g, 0, 0.36).rotation.x = -1.571;
    add(ellip(0.11, 1.6, 0.12, 0.7), M(0x29541a, 0.35), g, 0.1, 0.39, -0.05);
  });

  // Artisanal Curry-Leaf & Almond Laddus — warm golden brass uruli + 3D-instanced crumbly dough + studded nuts & leaves
  const sweet = group(S), brassPlate = group(sweet);
  const goldBrass = M(0xd4a44a, 0.22, { metalness: 0.96, envMapIntensity: 1.15 });
  lathe([[0, 0], [1.9, 0], [2.26, 0.16], [2.38, 0.32], [2.26, 0.34], [2.05, 0.20], [1.85, 0.13], [0, 0.12]], goldBrass, brassPlate);
  contact(brassPlate, 2.8, 0.004);

  const leafMat = M(0x2b621c, 0.34, { clearcoat: 0.32 });
  const kinds = [
    [ellip(0.2, 1.6, 0.8, 0.9, 0.14), M(0x4d1d0a, 0.28, { clearcoat: 0.62 })],
    [ellip(0.14, 1.6, 0.5, 0.9, 0.03), nutMat()],
    [ellip(0.2, 1.5, 0.08, 0.65, 0.05), leafMat]
  ];
  const bits = Array.from({ length: 96 }, (_, i) => { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * 1.5; return { o: add(...kinds[i % 3], sweet), x: Math.cos(a) * r, z: Math.sin(a) * r, y: 0.24 + (1.5 - r) * 0.4 * rnd(), t: rnd(), a: rnd() * 6 }; });
  const mash = crumbly(sweet, 1.3, 0.24, mobile ? 1400 : 2400, 0.06); mash.position.y = 0.18;

  const balls = [[-0.55, -0.45], [0.55, -0.45], [0, 0.5], [0, -0.14], [-1.25, 0.45], [1.25, 0.45], [0, -1.3]].map(([x, z], i) => ({
    o: crumbly(sweet, 0.5, 0.08, mobile ? 460 : 760, 0.035),
    x, z, y: i === 3 ? 1.42 : 0.62
  }));

  const studs = [
    [ellip(0.085, 1.5, 0.75, 0.35), nutMat(), 3],
    [ellip(0.036, 1.7, 1, 0.45), M(0xa9742f, 0.25, { clearcoat: 0.8 }), 2],
    [ellip(0.07, 1.4, 0.85, 0.16, 0.18), leafMat, 1]
  ];
  balls.forEach(b => {
    for (let k = 0; k < 21; k++) {
      const y = 1 - (k + 0.5) / 10.5, rr = Math.sqrt(1 - y * y), a = k * 2.4 + rnd() * 0.8;
      const [g, m] = studs[k % 7 === 0 ? 2 : k % 3 === 0 ? 0 : 1];
      const piece = add(g, m, b.o, Math.cos(a) * rr * 0.515, y * 0.515, Math.sin(a) * rr * 0.515);
      piece.lookAt(piece.position.x * 2, piece.position.y * 2, piece.position.z * 2);
      piece.rotateZ(rnd() * 6.28); piece.scale.setScalar(0.7 + rnd() * 0.5);
    }
  });

  // Fresh glossy curry-leaf sprig tucked beside the laddu stack
  const sprig = group(sweet), sprigGeo = ellip(0.22, 1.45, 0.08, 0.62, 0.06);
  for (let i = 0; i < 5; i++) {
    const lf = add(sprigGeo, leafMat, sprig, 1.38 + (i % 2 ? 0.22 : -0.16), 0.18 + i * 0.015, 0.45 - i * 0.26);
    lf.scale.setScalar(1.32 - i * 0.08);
    lf.rotation.set(-0.08, (i % 2 ? -0.55 : 0.6) + i * 0.08, i % 2 ? 0.14 : -0.14);
  }

  function frame(p) {
    sec.classList.toggle("final", p > 0.91);
    const now = performance.now() * 0.001, F = E(p, 0.9, 0.95);
    const serve = E(p, 0.5, 0.565), leave = E(p, 0.605, 0.635);
    const served = p >= 0.5 && p < 0.635, feast = F > 0;
    counter.visible = !feast && serve < 1; counter.position.x = -serve * 16;
    table.visible = feast || serve > 0; table.position.x = feast ? 0 : (1 - serve) * 16;

    // Simmer shared stove flames softly during cookware swap (0.25–0.32), taper off when serving
    const swapDip = Math.sin(span(p, 0.25, 0.32) * Math.PI);
    const flameLevel = (1 - 0.36 * swapDip) * (1 - serve);
    flames.forEach((f, i) => {
      f.visible = flameLevel > 0.02;
      f.scale.y = (0.75 + Math.sin(now * 17 + i * 2) * 0.15 + Math.sin(now * 31 + i * 5) * 0.1) * flameLevel;
      f.material.opacity = 0.65 * flameLevel;
    });

    // Dosa tawa lifts smoothly left off the shared stove
    const gone = E(p, 0.262, 0.296);
    tawa.visible = p < 0.296;
    tawa.position.set(-gone * 10, Math.sin(gone * Math.PI) * 0.5, 0);
    // Cleanly separated utensils — ZERO overlap:
    // Pour (0.008–0.046) -> Spread (0.046–0.106) -> Ladle exit right (0.106–0.124)
    // -> Pause (0.124–0.130) -> Ghee spoon enters left (0.130–0.146), drizzles (0.136–0.184), exits left (0.184–0.200)
    // -> Golden-brown toast (0.165–0.222) -> Spatula fold (0.222–0.262) -> Swap (0.262–0.296)
    const pour = span(p, 0.008, 0.046);
    const spread = E(p, 0.046, 0.106);
    const gIn = E(p, 0.130, 0.146);
    const gheeOn = span(p, 0.136, 0.184);
    const gheeOut = E(p, 0.184, 0.200);
    // Browning happens strictly AFTER the melted ghee starts sizzling on the hot dosa!
    const cook = E(p, 0.165, 0.222);
    const fold = E(p, 0.222, 0.262) * 3.05;
    const rad = mix(0.62 * pour, 2.1, spread);
    dosa.visible = p < 0.296 || served || feast;
    if (dosa.visible) {
      for (let i = 0; i < DP.count; i++) {
        const x0 = base[i * 3], z0 = base[i * 3 + 2], w = rad * (1 + 0.02 * Math.sin(Math.atan2(z0, x0) * 9));
        const x = x0 * w, a = x > 0 ? fold * Math.min(1, x / 0.5) : 0;
        DP.setXYZ(i, x * Math.cos(a), Math.max(0, x) * Math.sin(a) + a * 0.03 + Math.sin(x0 * 9) * Math.sin(z0 * 8) * 0.015 * cook, z0 * w);
      }
      DP.needsUpdate = true; dg.computeVertexNormals();
      raw.visible = pour > 0; skin.visible = cook > 0; skin.material.opacity = cook;

      // Gundu karandi (round ladle): pours batter, swirls outward pressing down, then exits cleanly RIGHT before 0.124
      const ladleOut = E(p, 0.106, 0.124);
      const ladleShow = p < 0.124 && !served && !feast;
      ladle.visible = ladleShow;
      batterStream.visible = ladleShow && pour > 0 && pour < 0.96;
      if (ladleShow) {
        const sp = span(p, 0.046, 0.106);
        const ang = sp * 22;
        const sr = sp * 1.72;
        const pressY = mix(1.78, 0.88, E(p, 0.040, 0.054));
        ladle.position.set(
          tawa.position.x + Math.cos(ang) * sr + ladleOut * 7.0,
          pressY + ladleOut * 3.0,
          Math.sin(ang) * sr
        );
        ladle.rotation.z = pour > 0 && pour < 1 ? 0.48 : 0.05;
        ladle.rotation.y = sp * 3;
      }

      // Flat steel spatula folds the crispy golden-brown dosa cleanly in half (strictly after ghee spoon leaves at 0.200)
      spatula.visible = !served && !feast && fold > 0.05 && fold < 2.98;
      if (spatula.visible) {
        spatula.position.set(Math.cos(fold) * rad * 0.82, Math.sin(fold) * rad * 0.82 - 0.02, 0);
        spatula.rotation.z = fold < 1.57 ? fold * 0.58 : (3.14 - fold) * 0.58;
      }

      // Glistening golden ghee spoon enters cleanly from LEFT (opposite side) after ladle has fully exited
      const gheePour = p >= 0.130 && p < 0.200 && !served && !feast;
      gheeSpoon.visible = gheePour;
      gheeStream.visible = gheePour && gheeOn > 0.06 && gheeOn < 0.94 && gIn > 0.85;
      if (gheePour) {
        const ang = gheeOn * 14, rr = 0.25 + gheeOn * 1.2;
        const gLift = gheeOut * 2.8;
        gheeSpoon.position.set(
          tawa.position.x + Math.cos(ang) * rr - (1 - gIn) * 5.2 - gheeOut * 5.5,
          1.78 + (1 - gIn) * 0.65 + gLift,
          Math.sin(ang) * rr
        );
        gheeSpoon.rotation.z = 0.44 * gIn * (1 - gheeOut);
      }
      gheeSheen.visible = gheeOn > 0 && fold < 2.2;
      gheeSheen.scale.setScalar(0.2 + gheeOn * 0.88);
      gheeSheen.material.opacity = gheeOn * 0.34 * (1 - span(fold, 1.1, 2.2));
      gheeDrops.forEach((gd, i) => {
        const dIn = span(gheeOn, i * 0.08, i * 0.08 + 0.18);
        gd.o.visible = dIn > 0 && fold < 1.8;
        gd.o.position.set(Math.cos(gd.a) * gd.r, 0.025, Math.sin(gd.a) * gd.r);
        gd.o.scale.set(dIn * 1.1, 0.35 + dIn * 0.25, dIn * 1.1);
      });
      if (served || feast) {
        // Classic coordinated hop onto the left side of the banana leaf (matches our earlier serve!)
        dosa.position.set(
          feast ? mix(-10.5, -1.12, F) : mix(-9.5, -1.12, serve) - leave * 14,
          feast ? 0.085 + Math.sin(F * Math.PI) * 1.1 : 0.085 + Math.sin(serve * Math.PI) * 1.3 * (1 - leave),
          0.05 * F
        );
        dosa.scale.setScalar(feast ? mix(0.86, 0.78, F) : mix(1, 0.84, serve));
        dosa.rotation.y = feast ? 0.08 * F : 0;
      } else {
        dosa.position.set(tawa.position.x, 0.46 + tawa.position.y, 0);
        dosa.scale.setScalar(1);
        dosa.rotation.y = 0;
      }
    } else {
      ladle.visible = false;
      gheeSpoon.visible = false;
    }

    // Idli steamer lowers onto the EXACT SAME shared stove; bottoms sit cleanly ON the banana leaf (zero sinking!)
    const come = E(p, 0.27, 0.32), rise = E(p, 0.39, 0.48), shut = E(p, 0.37, 0.41) * (1 - E(p, 0.46, 0.5));
    idli.visible = (p > 0.27 && p < 0.635) || feast;
    const plate = idli.children[0]; plate.visible = !feast && serve < 1;
    plate.position.x = served ? -serve * 16 : 0;
    if (feast) {
      const iSc = mix(0.76, 0.62, F);
      idli.position.set(mix(10.5, 0.55, F), -0.24 * iSc + 0.04 + Math.sin(F * Math.PI) * 1.1, 0.42);
      idli.scale.setScalar(iSc);
    } else if (served) {
      const iSc = mix(1, 0.72, serve);
      idli.position.set(0.62 * serve - leave * 14, -0.24 * iSc * serve + Math.sin(serve * Math.PI) * 1.15 * (1 - leave) + 0.03 * serve, 0);
      idli.scale.setScalar(iSc);
    } else {
      idli.position.set((1 - come) * 10, Math.sin(come * Math.PI) * 0.48, 0);
      idli.scale.setScalar(1);
    }
    cakes.forEach((c, i) => {
      const f = p >= 0.5 || feast ? 1 : span(p, 0.32 + i * 0.012, 0.335 + i * 0.012);
      c.visible = f > 0;
      c.scale.set(f, mix(0.18 + rise * 0.32, 0.5, feast ? 1 : serve), f);
    });
    lid.visible = shut > 0; lid.position.y = mix(6, 0.5, shut);
    // Rich contextual steam: ghee-dosa sizzle wisps -> steamer rim leaks -> lid-lift billow -> warm served wisps
    const dosaSteam = p < 0.26 ? Math.max(gheeOn * 0.75 * (1 - E(p, 0.22, 0.26)), cook * 1.05 * (1 - E(p, 0.23, 0.26))) : 0;
    const lidBillow = p >= 0.37 && p < 0.52 ? (0.85 + 0.55 * E(p, 0.455, 0.49)) * (1 - E(p, 0.505, 0.53)) : 0;
    const leafSteam = served ? 0.42 * (1 - leave) : 0;
    const steamK = Math.max(dosaSteam, lidBillow, leafSteam);
    const steamBase = served ? 0.38 : lidBillow > 0 ? 0.56 : 0.58;
    const ringMix = lidBillow > 0 ? (1 - E(p, 0.46, 0.50)) * 0.92 : 0;
    const steamSpread = served ? 1.18 : lidBillow > 0 ? 1.04 : 0.85;
    puff(now, steamBase, steamK, ringMix, steamSpread);

    // Sambar & chutneys — dainty proportional scale at feast
    cups.visible = served || feast;
    cups.scale.setScalar(feast ? mix(0.95, 0.88, F) * F : 1);
    cups.position.x = feast ? 0 : (1 - serve) * 16 - leave * 14;

    // Laddus — rimmed golden brass plate hides cleanly at feast so laddus rest directly on the banana leaf with ZERO cup overlap
    sweet.visible = p >= 0.61;
    brassPlate.visible = !feast;
    sweet.position.set(mix(0, 0.62, F), mix(0.06, -0.018, F), mix(0, -1.28, F));
    sweet.scale.setScalar(mix(1, 0.42, F));
    const grind = E(p, 0.71, 0.755), used = E(p, 0.77, 0.83);
    bits.forEach(q => {
      const f = span(p, 0.62 + q.t * 0.05, 0.65 + q.t * 0.05), k = 1 - grind * 0.6, a = grind * 6;
      q.o.visible = f > 0 && grind < 1;
      if (!q.o.visible) return;
      q.o.position.set((q.x * Math.cos(a) - q.z * Math.sin(a)) * k, mix(5, q.y, f * f), (q.x * Math.sin(a) + q.z * Math.cos(a)) * k);
      q.o.rotation.set((1 - f) * 4, q.a + a, (1 - f) * 3); q.o.scale.setScalar(1 - grind * 0.7);
    });
    const m = grind * (1 - used); mash.visible = m > 0.01; mash.scale.set(m, m * 0.6, m);
    balls.forEach((b, i) => {
      const e = E(p, 0.765 + i * 0.011, 0.795 + i * 0.011), up = i === 3 ? E(p, 0.84, 0.88) : 1;
      b.o.visible = e > 0 && up > 0;
      if (!b.o.visible) return;
      b.o.scale.setScalar(e);
      b.o.position.set(b.x * e, b.y + (1 - up) * 2, b.z * e); b.o.rotation.y = i * 1.7 + (1 - e) * 4;
    });
    sprig.visible = p > 0.82;

    keys([
      [0, -0.3, 0.75, 9.5, 0.5],
      [0.17, 0.25, 0.95, 9.5, 0.4],
      [0.3, -0.3, 0.7, 10, 0.8],
      [0.45, 0.2, 0.55, 10, 1.2],
      [0.56, 0, 0.8, 10.6, 0.18],
      [0.65, -0.4, 0.8, 8.5, 0.4],
      [0.82, 0.4, 0.6, 7, 0.5],
      [0.89, 0.2, 0.55, 6.5, 0.6],
      [0.95, 0.04, 0.94, 10.4, 0.12],
      [1, 0.02, 0.92, 10.2, 0.12]
    ], p);
  }
  film(sec, stage, R, S, cam, frame, TITLES2, [[0.598, 0.15, 1], [0.89, 0.15, 2]], 1, "விழுப்புரம் சமையலறை · சிறு தொகுப்பு");
})();
