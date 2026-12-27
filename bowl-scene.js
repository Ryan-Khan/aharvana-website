/* ==========================================================
   AHARVANA — Procedural 3D Scroll Cinema (Three.js r128)
   Film 1: #bowl-film (Terracotta bowl, milk pour, millet)
   Film 2: #kitchen-film (Dosa, Idli, Laddu & full feast)
   ========================================================== */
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
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
    if (!animate || still) {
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

  function size() {
    const w = Math.max(1, stage.clientWidth);
    const h = Math.max(1, stage.clientHeight);
    R.setPixelRatio(Math.min(devicePixelRatio || 1, w < 820 ? 1.5 : 2));
    R.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  addEventListener("resize", size, { passive: true });
  size();
  // Initial frame so canvas is never blank on anchor jumps
  frame(0);
  R.render(S, cam);
  if (titles[0]) {
    last = titles[0];
    paintTitle(last, false);
  }

  (function loop(now) {
    requestAnimationFrame(loop);
    const dt = Math.min(0.05, Math.max(0.001, ((now || performance.now()) - prevNow) * 0.001));
    prevNow = now || performance.now();
    const b = sec.getBoundingClientRect();
    if (b.bottom < 0 || b.top > innerHeight) return;
    const goal = Math.max(0, Math.min(1, -b.top / Math.max(1, b.height - stage.clientHeight)));
    const kS = still ? 1 : 1 - Math.exp(-dt * 6.5);
    s += (goal - s) * kS;
    if (Math.abs(goal - s) < 0.00025) s = goal;
    const [p, slide] = map(s);
    if (slide >= 0 && slide !== shown) { shown = slide; fill(slide); }
    const kA = still ? 1 : 1 - Math.exp(-dt * 5.8);
    a += ((slide >= 0 ? 1 : 0) - a) * kA;
    if (Math.abs((slide >= 0 ? 1 : 0) - a) < 0.001) a = slide >= 0 ? 1 : 0;
    const w = stage.clientWidth, h = stage.clientHeight, wide = w > 820;
    cam.zoom = wide ? 0.88 - 0.22 * a : 1 - 0.15 * a;
    cam.setViewOffset(w, h, wide ? -w * 0.24 * a : 0, wide ? 0 : h * 0.22 * a, w, h);
    card.style.opacity = a.toFixed(3);
    card.style.visibility = a > 0.05 ? "visible" : "hidden";
    card.style.transform = `translate3d(0, ${((1 - a) * 36).toFixed(1)}px, 0)`;
    const invA = (1 - a).toFixed(3);
    big.style.opacity = invA;
    if (capWrap) capWrap.style.opacity = invA;
    if (metaBar) metaBar.style.opacity = (0.56 * (1 - a)).toFixed(3);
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

// ==========================================================
// FILM 1: #bowl-film (Terracotta Bowl, Milk Pour & Millet)
// ==========================================================
(function () {
  const sec = document.getElementById("bowl-film");
  if (!sec || !window.THREE) return;
  const stage = sec.firstElementChild;
  const T = THREE;
  let R;
  try {
    R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    sec.hidden = true;
    const fs = document.getElementById("flavour-stage");
    if (fs) fs.hidden = false;
    return;
  }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 820 ? 1.5 : 2));
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  R.outputEncoding = T.sRGBEncoding;
  R.toneMapping = T.ACESFilmicToneMapping;
  R.domElement.addEventListener("webglcontextlost", e => e.preventDefault(), false);
  stage.prepend(R.domElement);

  const S = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 100);
  const col = c => new T.Color(c).convertSRGBToLinear();
  const env = new T.Scene(); env.background = col(0x4a4038);
  [[-8, 6, 4, 0xffffff], [8, 4, -3, 0xffc98a], [0, 10, 0, 0xfff4e0]].forEach(([x, y, z, c]) => {
    const m = new T.Mesh(new T.PlaneGeometry(6, 6), new T.MeshBasicMaterial({ color: c, side: 2 }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  });
  S.environment = new T.PMREMGenerator(R).fromScene(env, 0.04).texture;
  S.add(new T.HemisphereLight(0xfff0dc, 0xcdbb96, 0.4));
  const rimA = new T.SpotLight(col(0xffc98a), 1.2, 40, 0.6, 0.8); rimA.position.set(6, 4, -7); S.add(rimA);
  const rimB = new T.SpotLight(col(0xdfeeff), 0.6, 40, 0.6, 0.8); rimB.position.set(-7, 3, -5); S.add(rimB);
  const key = new T.SpotLight(col(0xfff0d8), 1.4, 40, 0.42, 1); key.position.set(1, 11, 4); S.add(key);
  const sun = new T.DirectionalLight(col(0xffe9c8), 1.2); sun.position.set(-5, 8, 3); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  S.add(sun);

  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  };
  const speck = (base, n) => tex(512, 512, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < n; i++) {
      g.fillStyle = Math.random() < 0.5 ? "rgba(0,0,0,.14)" : "rgba(255,235,200,.12)";
      g.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 3, 2);
    }
  });
  const mat = (c, r = 0.6, o = {}) => new T.MeshStandardMaterial({ color: col(c), roughness: r, side: 2, ...o });
  const mesh = (g, m, p = S) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const lathe = (a, m, p) => mesh(new T.LatheGeometry(a.map(v => new T.Vector2(...v)), 72), m, p);

  // Round wood table & banana leaf
  const wd = tex(512, 512, (g, w, h) => {
    g.fillStyle = "#6b3f22"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) {
      g.strokeStyle = `rgba(30,12,0,${Math.random() * 0.5})`;
      g.lineWidth = 1 + Math.random() * 3;
      g.beginPath();
      for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x / 70 + y / 40) * 6);
      g.stroke();
    }
  });
  mesh(new T.CylinderGeometry(5, 5, 0.35, 96), mat(0xd8c2a8, 0.34, { map: wd, envMapIntensity: 0.7 })).position.y = -0.2;

  const leaf = tex(1024, 512, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h);
    q.addColorStop(0, "#2f6a24"); q.addColorStop(0.5, "#5c9c33"); q.addColorStop(1, "#2a5f20");
    g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let x = -200; x < w; x += 7) {
      const a = Math.random();
      g.strokeStyle = a < 0.5 ? `rgba(190,225,110,${0.08 + a * 0.5})` : "rgba(15,55,10,.22)";
      g.lineWidth = a < 0.08 ? 3 : 1.2;
      for (const d of [-1, 1]) {
        g.beginPath(); g.moveTo(x, h / 2);
        g.quadraticCurveTo(x + 55, h / 2 + d * h * 0.22, x + 125, h / 2 + d * h * 0.52);
        g.stroke();
      }
    }
  });
  const lg = new T.PlaneGeometry(1, 1, 160, 30), lp = lg.attributes.position;
  for (let i = 0; i < lp.count; i++) {
    const u = lp.getX(i) + 0.5, v = lp.getY(i) * 2;
    let w = 2.2 * Math.pow(Math.sin(Math.PI * Math.min(0.985, u * 0.93 + 0.04)), 0.55) * (1 + 0.025 * Math.sin(u * 47));
    for (const [c, side, dp] of [[0.22, 1, 0.45], [0.63, -1, 0.55], [0.78, 1, 0.3]]) {
      if (v * side > 0) w *= 1 - dp * Math.max(0, 1 - Math.abs(u - c) / 0.014) * Math.abs(v);
    }
    lp.setXYZ(i, (u - 0.5) * 8.8, 0.015 + Math.pow(Math.abs(v), 3) * (0.22 + 0.09 * Math.sin(u * 31 + v * 2)), -v * w);
  }
  lg.computeVertexNormals();
  const lfg = new T.Group(); lfg.rotation.y = 0.3; lfg.position.y = -0.02; S.add(lfg);
  mesh(lg, mat(0xffffff, 0.36, { map: leaf, bumpMap: leaf, bumpScale: 0.025 }), lfg);
  mesh(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(-4.85, 0.02, 0), new T.Vector3(4.2, 0.012, 0)), 40, 0.045, 10), mat(0x9dbb52, 0.4), lfg);

  // Terracotta bowl
  const clay = speck("#a8502c", 5000), bowl = new T.Group(); S.add(bowl);
  lathe([[0, 0], [0.65, 0], [0.66, 0.1], [1.1, 0.34], [1.36, 0.72], [1.44, 0.98], [1.36, 1.02], [1.28, 0.94], [1.2, 0.72], [0.98, 0.42], [0.6, 0.2], [0, 0.17]], mat(0xffffff, 0.34, { map: clay, bumpMap: clay, bumpScale: 0.014 }), bowl);
  const band = mat(0xf0e2c4, 0.6);
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * 6.283, d = mesh(new T.SphereGeometry(i ? 0.055 : 0.11, 10, 8), band, bowl);
    d.position.set(Math.cos(a) * 1.32, 0.72, Math.sin(a) * 1.32);
  }

  const white = mat(0xf4ecd8, 0.18);
  const milk = mesh(new T.RingGeometry(0.001, 1, 72, 28), white);
  milk.rotation.x = -Math.PI / 2; milk.castShadow = false;
  milk.material = white.clone(); milk.material.transparent = true; milk.material.opacity = 0.86;
  const brass = mat(0xc99b45, 0.25, { metalness: 1 }), jug = new T.Group(); S.add(jug);
  lathe([[0, -0.8], [0.45, -0.8], [0.68, -0.35], [0.45, 0.3], [0.42, 0.55], [0.62, 0.8]], brass, jug);
  const hd = mesh(new T.TorusGeometry(0.38, 0.07, 10, 32, Math.PI), brass, jug);
  hd.position.x = 0.5; hd.rotation.z = -Math.PI / 2;
  const stream = mesh(new T.BufferGeometry(), white);
  let lastStreamP = -1;

  // Cereal flakes, oats, millet puffs, dates, almonds, pumpkin seeds
  let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const rough = (g, a, bend = 0) => {
    const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      const n = s => Math.sin(x * 41 + s) * Math.sin(y * 53 + s * 2) + Math.sin(z * 47 + s * 3);
      P.setXYZ(i, x + n(1) * a, y + n(4) * a + bend * x * x, z + n(7) * a);
    }
    g.computeVertexNormals(); return g;
  };
  const grain = speck("#eeeeee", 9000), bits = [];
  [
    [rough(new T.SphereGeometry(0.15, 16, 10).scale(1, 0.14, 0.8), 0.012, 2.4), 0xd59a3c, 170],
    [rough(new T.CylinderGeometry(0.11, 0.1, 0.028, 14, 2), 0.011), 0xe2c48a, 110],
    [new T.SphereGeometry(0.035, 8, 6), 0xe8c65a, 150],
    [rough(new T.IcosahedronGeometry(0.1, 3).scale(1.7, 0.8, 0.9), 0.012), 0x4a200f, 22],
    [rough(new T.SphereGeometry(0.11, 14, 10).scale(1.5, 0.4, 0.8), 0.004), 0xa96b3b, 30],
    [new T.SphereGeometry(0.09, 14, 8).scale(1.3, 0.3, 0.65), 0x647a34, 30]
  ].forEach(([g, c, n], k) => {
    const ms = [1, 0.8, 0.65].map(s => {
      const m = mat(c, k === 3 ? 0.3 : 0.7, { map: grain, bumpMap: grain, bumpScale: 0.008 });
      m.color.multiplyScalar(s); return m;
    });
    for (let i = 0; i < n; i++) {
      const o = mesh(g, ms[i % 3]), a = rnd() * 6.283, r = Math.sqrt(rnd());
      o.scale.setScalar(0.8 + rnd() * 0.4);
      bits.push({ o, heavy: k > 1 && k < 5, x: Math.cos(a) * r * 1.08, z: Math.sin(a) * r * 1.08, y: 0.72 + (1 - r * r) * 0.36 * rnd() + (k > 2 ? 0.08 : 0), t: rnd(), rx: rnd() * 6, ry: rnd() * 6 });
    }
  });

  const dot = tex(64, 64, g => {
    const q = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    q.addColorStop(0, "rgba(255,230,180,1)"); q.addColorStop(1, "rgba(255,230,180,0)");
    g.fillStyle = q; g.fillRect(0, 0, 64, 64);
  });
  const dust = [];
  for (let i = 0; i < 70; i++) {
    const o = new T.Sprite(new T.SpriteMaterial({ map: dot, transparent: true, color: 0xa67936, opacity: 0.08 + rnd() * 0.2, depthWrite: false }));
    o.scale.setScalar(0.03 + rnd() * rnd() * 0.35);
    o.position.set(rnd() * 16 - 8, rnd() * 6, rnd() * 10 - 7);
    o.userData.y = o.position.y; S.add(o); dust.push(o);
  }
  const drops = [];
  for (let i = 0; i < 60; i++) {
    const o = mesh(new T.SphereGeometry(0.02 + rnd() * 0.035, 8, 6), white);
    drops.push({ o, a: rnd() * 6.283, v: 0.3 + rnd() * 1.1, h: 0.4 + rnd() * 1.1, t: rnd() });
  }
  const spoon = new T.Group(); spoon.rotation.y = -0.6; S.add(spoon); const sw = mat(0xb47a43, 0.4);
  const head = mesh(new T.SphereGeometry(0.26, 24, 16), sw, spoon);
  head.scale.set(1.35, 0.35, 1); head.position.set(0.5, 0.8, 0); head.rotation.z = 0.4;
  mesh(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(0.72, 0.86, 0), new T.Vector3(2.5, 1.7, 0)), 20, 0.065, 12), sw, spoon);

  const clamp = v => Math.max(0, Math.min(1, v));
  const span = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => t * t * (3 - 2 * t);
  const mix = (a, b, t) => a + (b - a) * t;
  const K = [[0, -1.1, 0.08, 12, 1.4], [0.1, -0.8, 0.1, 8, 1.6], [0.17, -0.3, 0.12, 6.5, 0.6], [0.28, 0.7, 0.2, 5.2, 0.6], [0.38, 1.3, 0.55, 7, 0.5], [0.45, 0.1, 0.22, 9, 1.4], [0.54, -0.25, 0.2, 5, 0.9], [0.62, 0.3, 0.5, 6.5, 0.8], [0.72, 0.9, 0.55, 7, 1], [0.82, 0.2, 0.62, 4.3, 0.8], [0.89, 0.1, 1.1, 5.6, 0.7], [1, -0.3, 0.72, 6, 0.75]];

  function frame(p) {
    const fly = span(p, 0.02, 0.16), spin = span(p, 0.02, 0.38), left = 1 - spin, b = span(p, 0.16, 0.25);
    const tilt = 0.45 * Math.pow(1 - span(p, 0.04, 0.38), 1.6), ph = left * left * 38;
    bowl.position.set(mix(-8, 0, 1 - (1 - fly) ** 2), (fly < 1 ? 4 * (1 - fly * fly) + Math.sin(fly * Math.PI) : 0) + Math.abs(Math.sin(b * Math.PI * 2)) * (1 - b) * 0.8 + Math.sin(tilt) * 0.85, mix(1, 0, fly));
    bowl.rotation.set(tilt * Math.cos(ph), -(left ** 3) * 30, tilt * Math.sin(ph));

    const inn = ease(span(p, 0.39, 0.46)), out = ease(span(p, 0.61, 0.67));
    const tip = ease(span(p, 0.44, 0.49)) * (1 - ease(span(p, 0.58, 0.62)));
    jug.position.set(mix(7, 1.5, inn) + out * 6, 2.7 + out * 2, 0);
    jug.rotation.z = tip * 1.1; jug.visible = inn > 0 && out < 1;

    const lv = mix(0.2, 0.72, span(p, 0.49, 0.61)) + 0.06 * span(p, 0.7, 0.95);
    milk.visible = p > 0.49;
    if (milk.visible) {
      milk.position.y = lv;
      const rad = lv < 0.42 ? mix(0.62, 0.97, (lv - 0.2) / 0.22) : mix(0.97, 1.2, (lv - 0.42) / 0.3);
      milk.scale.set(rad, rad, 1);
      const amp = 0.045 * tip + 0.018 * span(p, 0.68, 0.76) + 0.012 * span(p, 0.76, 0.8) * (1 - span(p, 0.95, 1));
      const P = milk.geometry.attributes.position, now = performance.now() * 0.012;
      for (let i = 0; i < P.count; i++) {
        const d = Math.hypot(P.getX(i), P.getY(i));
        P.setZ(i, Math.sin(d * 26 - now) * amp * (1 - d));
      }
      P.needsUpdate = true; milk.geometry.computeVertexNormals();
    }

    const headP = span(p, 0.48, 0.51), tailP = span(p, 0.59, 0.62);
    stream.visible = headP > 0 && tailP < 1;
    if (stream.visible && Math.abs(p - lastStreamP) > 0.002) {
      lastStreamP = p;
      jug.updateMatrixWorld();
      const a = jug.localToWorld(new T.Vector3(-0.62, 0.8, 0));
      const c = new T.QuadraticBezierCurve3(a, new T.Vector3(0.05, a.y, 0), new T.Vector3(0, lv, 0)), pts = [];
      for (let i = 0; i <= 20; i++) pts.push(c.getPoint(mix(tailP, headP, i / 20)));
      stream.geometry.dispose();
      stream.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(pts), 28, 0.085 * Math.max(0.35, tip), 10);
    }

    spoon.visible = p > 0.92;
    spoon.position.y = mix(3, 0, ease(span(p, 0.92, 0.97)));
    const now2 = performance.now() * 0.002;
    bits.forEach(q => {
      const land = 0.71 + q.t * 0.2, t = span(p, land - 0.06, land), k = ease(span(p, land, land + 0.08));
      q.o.visible = t > 0;
      if (!q.o.visible) return;
      const top = lv + 0.14 + (q.y - 0.72), deep = lv - 0.055 + (q.y - 0.72) * (q.heavy ? 0.7 : 0.9);
      const bob = t >= 1 ? Math.sin(now2 * 2 + q.ry * 3) * 0.014 * (1 - k * 0.7) : 0;
      const y = mix(6, mix(top, deep, k), t * t) + bob;
      const wall = y < 0.42 ? 0.55 + Math.max(0, y - 0.2) * 1.8 : 0.95 + Math.min(0.3, y - 0.42) * 0.85;
      const f = Math.min(1 - 0.1 * t, wall / (Math.hypot(q.x, q.z) + 0.001));
      q.o.position.set(q.x * f, y, q.z * f);
      q.o.rotation.set((1 - t) * q.rx * 2 + q.rx * 0.08 + k * Math.sin(q.ry) * 0.5, q.ry + k * 0.4, (1 - t) * q.ry + k * Math.cos(q.rx) * 0.4);
    });

    let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
    const t = ease(span(p, K[i][0], K[i + 1][0]));
    const [az, el, dist, ly] = [1, 2, 3, 4].map(j => mix(K[i][j], K[i + 1][j], t));
    const d = dist * Math.max(1, (dist < 6 ? 0.85 : 1.05) / cam.aspect);
    const s = performance.now() * 0.001;
    dust.forEach((o, j) => (o.position.y = o.userData.y + Math.sin(s * 0.4 + j) * 0.25));
    drops.forEach(q => {
      const u = (s * 1.6 + q.t) % 1, on = (p > 0.505 && p < 0.605) || (p > 0.69 && p < 0.9 && q.t < 0.4);
      q.o.visible = on;
      if (on) q.o.position.set(Math.cos(q.a) * q.v * u, lv + 4 * q.h * u * (1 - u) * 0.6, Math.sin(q.a) * q.v * u);
    });
    cam.position.set(Math.sin(az) * Math.cos(el) * d, ly + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(0, ly, 0);
  }

  film(sec, stage, R, S, cam, frame, [
    [0, "Pure", "01 / 06 · Morning Ritual", "Scroll slowly to begin the", "craft.", "#f9e3d6", 0, "", ["தூய்மை", "01 / 06 · காலை சடங்கு", "மெதுவாக கீழே சுழன்று", "தொடங்குங்கள்."]],
    [0.08, "Thrown", "02 / 06 · Clay & Wheel", "Every morning starts", "somewhere.", "#f9e3d6", 0, "wheel", ["மண்பாண்டம்", "02 / 06 · களிமண் & சக்கரம்", "ஒவ்வொரு காலையும் அழகாகத்", "தொடங்குகிறது."]],
    [0.22, "Rooted", "03 / 06 · Terracotta Bowl", "Spinning down to warm", "stillness.", "#f7ddcd", 0, "wheel", ["வேரூன்றியது", "03 / 06 · சுடுமண் கிண்ணம்", "சுழற்சி அமைதியில் வந்து", "நிற்கிறது."]],
    [0.42, "Poured", "04 / 06 · Fresh Milk", "A silky splash into the", "bowl.", "#fae9dc", 0, "milkPour", ["ஊற்றுதல்", "04 / 06 · சுத்தமான பால்", "கிண்ணத்தில் மிதமாக விழும்", "பால்."]],
    [0.65, "Millet", "05 / 06 · Whole Grains", "Flakes, nuts, seeds and", "dates.", "#f9e3d6", 0, "cerealDrop", ["சிறுதானியம்", "05 / 06 · முழு தானியங்கள்", "பாதாம், விதைகள் மற்றும்", "பேரீச்சம்பழம்."]],
    [0.8, "Soaked", "06 / 06 · Ready to Enjoy", "Every bite settles into the", "milk.", "#f7ddcd", 0, "leafServe", ["ஊறியது", "06 / 06 · சுவைக்கத் தயார்", "ஒவ்வொரு கடியும் பாலோடு", "கலக்கிறது."]]
  ], [[1, 0.3, 0]], 1, "100% இயற்கையானது · சர்க்கரை இல்லை");
})();

// ==========================================================
// FILM 2: #kitchen-film (Dosa, Idli, Laddu & Full Feast)
// ==========================================================
(function () {
  const sec = document.getElementById("kitchen-film");
  if (!sec || !window.THREE) return;
  const stage = sec.firstElementChild;
  const T = THREE;
  let R;
  try {
    R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch {
    sec.hidden = true;
    return;
  }
  R.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 820 ? 1.5 : 2));
  R.shadowMap.enabled = true;
  R.shadowMap.type = T.PCFSoftShadowMap;
  R.outputEncoding = T.sRGBEncoding;
  R.toneMapping = T.ACESFilmicToneMapping;
  R.domElement.addEventListener("webglcontextlost", e => e.preventDefault(), false);
  stage.prepend(R.domElement);

  const S = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 0.1, 100);
  const col = c => new T.Color(c).convertSRGBToLinear();
  const env = new T.Scene(); env.background = col(0x4a4038);
  [[-8, 6, 4, 0xffffff], [8, 4, -3, 0xffc98a], [0, 10, 0, 0xfff4e0]].forEach(([x, y, z, c]) => {
    const m = new T.Mesh(new T.PlaneGeometry(6, 6), new T.MeshBasicMaterial({ color: c, side: 2 }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); env.add(m);
  });
  S.environment = new T.PMREMGenerator(R).fromScene(env, 0.04).texture;
  S.add(new T.HemisphereLight(0xfff0dc, 0xcdbb96, 0.4));
  const rimA = new T.SpotLight(col(0xffc98a), 1.2, 40, 0.6, 0.8); rimA.position.set(6, 4, -7); S.add(rimA);
  const rimB = new T.SpotLight(col(0xdfeeff), 0.6, 40, 0.6, 0.8); rimB.position.set(-7, 3, -5); S.add(rimB);
  const key = new T.SpotLight(col(0xfff0d8), 1.4, 40, 0.42, 1); key.position.set(1, 11, 4); S.add(key);
  const sun = new T.DirectionalLight(col(0xffe9c8), 1.2); sun.position.set(-5, 8, 3); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 });
  S.add(sun);

  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t;
  };
  const mat = (c, r = 0.6, o = {}) => new T.MeshStandardMaterial({ color: col(c), roughness: r, side: 2, ...o });
  const mesh = (g, m, p = S) => { const o = new T.Mesh(g, m); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const lathe = (a, m, p) => mesh(new T.LatheGeometry(a.map(v => new T.Vector2(...v)), 72), m, p);

  const wd = tex(512, 512, (g, w, h) => {
    g.fillStyle = "#6b3f22"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) {
      g.strokeStyle = `rgba(30,12,0,${Math.random() * 0.5})`;
      g.lineWidth = 1 + Math.random() * 3;
      g.beginPath();
      for (let x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x / 70 + y / 40) * 6);
      g.stroke();
    }
  });
  const TB = new T.Group(); S.add(TB);
  mesh(new T.CylinderGeometry(5.2, 5.2, 0.35, 96), mat(0xd8c2a8, 0.42, { map: wd, envMapIntensity: 0.6 }), TB).position.y = -0.2;
  const leaf = tex(1024, 512, (g, w, h) => {
    const q = g.createLinearGradient(0, 0, 0, h);
    q.addColorStop(0, "#2f6a24"); q.addColorStop(0.5, "#5c9c33"); q.addColorStop(1, "#2a5f20");
    g.fillStyle = q; g.fillRect(0, 0, w, h);
    for (let x = -200; x < w; x += 7) {
      const a = Math.random();
      g.strokeStyle = a < 0.5 ? `rgba(190,225,110,${0.08 + a * 0.5})` : "rgba(15,55,10,.22)";
      g.lineWidth = a < 0.08 ? 3 : 1.2;
      for (const d of [-1, 1]) {
        g.beginPath(); g.moveTo(x, h / 2);
        g.quadraticCurveTo(x + 55, h / 2 + d * h * 0.22, x + 125, h / 2 + d * h * 0.52);
        g.stroke();
      }
    }
  });
  const lg = new T.PlaneGeometry(1, 1, 160, 30), lp = lg.attributes.position;
  for (let i = 0; i < lp.count; i++) {
    const u = lp.getX(i) + 0.5, v = lp.getY(i) * 2;
    let w = 2.75 * Math.pow(Math.sin(Math.PI * Math.min(0.985, u * 0.93 + 0.04)), 0.55) * (1 + 0.025 * Math.sin(u * 47));
    for (const [c, side, dp] of [[0.22, 1, 0.45], [0.63, -1, 0.55], [0.78, 1, 0.3]]) {
      if (v * side > 0) w *= 1 - dp * Math.max(0, 1 - Math.abs(u - c) / 0.014) * Math.abs(v);
    }
    lp.setXYZ(i, (u - 0.5) * 8.8, 0.015 + Math.pow(Math.abs(v), 7) * (0.14 + 0.05 * Math.sin(u * 31 + v * 2)), -v * w);
  }
  lg.computeVertexNormals();
  const lfg = new T.Group(); lfg.position.y = -0.005; TB.add(lfg);
  mesh(lg, mat(0xffffff, 0.36, { map: leaf, bumpMap: leaf, bumpScale: 0.025 }), lfg);
  mesh(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(-4.85, 0.02, 0), new T.Vector3(4.2, 0.012, 0)), 40, 0.045, 10), mat(0x9dbb52, 0.4), lfg);

  let seed = 5; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const clamp = v => Math.max(0, Math.min(1, v)), span = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t * t * t * (t * (t * 6 - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  const rough = (g, a) => {
    const P = g.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      const n = s => Math.sin(x * 23 + s) * Math.sin(y * 31 + s * 2) + Math.sin(z * 27 + s * 3);
      P.setXYZ(i, x + n(1) * a, y + n(4) * a, z + n(7) * a);
    }
    g.computeVertexNormals(); return g;
  };
  const grain = tex(256, 256, (g, w, h) => {
    g.fillStyle = "#ddd"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { g.fillStyle = Math.random() < 0.5 ? "#999" : "#fff"; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
  });
  const group = () => { const g = new T.Group(); S.add(g); return g; };

  // Granite counter (K2) holds ONE shared gas stove for BOTH dosa & idli cooking
  const K2 = group();
  const iron = mat(0x1c1a19, 0.38, { metalness: 0.7, bumpMap: grain, bumpScale: 0.008 });
  const flames = [], glass = mat(0x141414, 0.08, { metalness: 0.4 }), chrome = mat(0xbfbfbf, 0.22, { metalness: 1 });
  const sharedStove = new T.Group(); K2.add(sharedStove);
  function stove(g) {
    mesh(new T.BoxGeometry(6.4, 0.14, 5.8), chrome, g).position.y = 0.03;
    mesh(new T.BoxGeometry(6.1, 0.08, 5.5), glass, g).position.y = 0.12;
    for (const x of [-2.5, 2.5]) { const k = mesh(new T.CylinderGeometry(0.22, 0.25, 0.22, 24), chrome, g); k.position.set(x, 0.25, 2.4); }
    mesh(new T.CylinderGeometry(1, 1.1, 0.18, 40), iron, g).position.y = 0.22;
    for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.785, b = mesh(new T.BoxGeometry(1.9, 0.12, 0.16), iron, g); b.position.set(Math.cos(a) * 1.9, 0.3, Math.sin(a) * 1.9); b.rotation.y = -a; }
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * 6.283, f = mesh(new T.ConeGeometry(0.1, 0.45, 8), new T.MeshBasicMaterial({ color: i % 3 ? 0x2f7dff : 0x8fd0ff, transparent: true, opacity: 0.9 }), g);
      f.position.set(Math.cos(a) * 2.52, 0.38, Math.sin(a) * 2.52); f.castShadow = false; flames.push(f);
    }
  }
  stove(sharedStove);

  // Cast-iron tawa & dosa (swaps onto the shared stove first)
  const D = group(), DS = new T.Group(); D.add(DS);
  mesh(new T.CylinderGeometry(2.45, 2.3, 0.16, 72), iron, DS).position.y = 0.45;
  mesh(new T.BoxGeometry(1.8, 0.12, 0.3), iron, DS).position.set(3.2, 0.45, 0);

  const dg = new T.RingGeometry(0.001, 1, 90, 40); dg.rotateX(-Math.PI / 2);
  const DP = dg.attributes.position, base = Float32Array.from(DP.array);
  const blot = (g, x, y, r, c) => {
    const q = g.createRadialGradient(x, y, 0, x, y, r);
    q.addColorStop(0, `rgba(${c})`); q.addColorStop(1, `rgba(${c.replace(/[^,]+$/, "0")})`);
    g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  };
  const pores = (g, n, c, max) => {
    g.fillStyle = c;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 252; g.beginPath(); g.arc(256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 0.6 + Math.random() ** 3 * max, 0, 7); g.fill(); }
  };
  const crust = tex(512, 512, (g, w) => {
    const q = g.createRadialGradient(256, 256, 0, 256, 256, 256);
    q.addColorStop(0, "#b8661c"); q.addColorStop(0.55, "#cf8526"); q.addColorStop(0.86, "#e0a447"); q.addColorStop(1, "#efd29a");
    g.fillStyle = q; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 90; i++) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * 210; blot(g, 256 + Math.cos(a) * r, 256 + Math.sin(a) * r, 12 + Math.random() * 34, Math.random() < 0.65 ? "120,52,8,.5" : "244,190,90,.55"); }
    g.strokeStyle = "rgba(255,214,130,.28)"; g.lineWidth = 5; g.beginPath();
    for (let a = 0; a < 60; a += 0.1) { const r = a * 4 + Math.sin(a * 7) * 2; g.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r); }
    g.stroke();
    pores(g, 2200, "rgba(92,36,4,.55)", 3.4); pores(g, 900, "rgba(255,232,170,.6)", 2.4);
  });
  const batter = tex(512, 512, (g, w) => { g.fillStyle = "#f1e5c4"; g.fillRect(0, 0, w, w); pores(g, 1400, "rgba(176,146,92,.45)", 5); pores(g, 500, "rgba(255,252,235,.9)", 3); });
  const raw = mesh(dg, mat(0xffffff, 0.3, { map: batter, bumpMap: batter, bumpScale: 0.03 }), D);
  const skin = mesh(dg, mat(0xffffff, 0.34, { map: crust, bumpMap: crust, bumpScale: 0.045, transparent: true, polygonOffset: true, polygonOffsetFactor: -2 }), D);
  raw.position.y = skin.position.y = 0.545; raw.frustumCulled = skin.frustumCulled = false;

  const steel = mat(0xd8d8d8, 0.2, { metalness: 1 }), ladle = group();
  mesh(new T.SphereGeometry(0.4, 32, 16, 0, 6.283, 1.57, 1.57), steel, ladle);
  mesh(new T.TubeGeometry(new T.LineCurve3(new T.Vector3(0.38, 0, 0), new T.Vector3(2, 1.2, 0)), 12, 0.06, 10), steel, ladle);
  const stream = mesh(new T.CylinderGeometry(0.09, 0.11, 1, 16), mat(0xeadfba, 0.3), ladle); stream.position.x = -0.3;
  const soft = tex(64, 64, g => { const q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, "rgba(255,255,255,1)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
  const steam = []; for (let i = 0; i < 30; i++) { const o = new T.Sprite(new T.SpriteMaterial({ map: soft, transparent: true, depthWrite: false })); D.add(o); steam.push({ o, a: rnd() * 6.283, r: Math.sqrt(rnd()) * 1.7, t: rnd() }); }

  // Laddus — rimmed hammered brass uruli, glossy date-almond-curry dough & embedded 3D nuts/leaves
  const L = group(), bits = [], leafGeo = new T.SphereGeometry(0.22, 14, 8).scale(1.45, 0.08, 0.62);
  const brassMat = mat(0xd4a44a, 0.22, { metalness: 0.96, envMapIntensity: 1.15 });
  const brassPlate = lathe([
    [0, 0], [1.85, 0], [2.18, 0.10], [2.36, 0.28], [2.40, 0.34],
    [2.30, 0.36], [2.10, 0.20], [1.82, 0.14], [0, 0.14]
  ], brassMat, L);
  brassPlate.position.y = 0.02;
  const dateGeo = rough(new T.SphereGeometry(0.2, 20, 14).scale(1.65, 0.85, 0.92), 0.016);
  const almondGeo = rough(new T.SphereGeometry(0.14, 16, 12).scale(1.65, 0.52, 0.9), 0.005);
  const flaxGeo = new T.SphereGeometry(0.065, 10, 8).scale(1.7, 0.45, 0.8);
  [[dateGeo, 0x52210e, 34, 0.26], [almondGeo, 0xc98a4a, 34, 0.42], [leafGeo, 0x2e6b21, 30, 0.34], [flaxGeo, 0xb88644, 28, 0.38]].forEach(([g, c, n, ro]) => {
    const m = mat(c, ro, { bumpMap: grain, bumpScale: 0.012 });
    for (let i = 0; i < n; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * 1.48; bits.push({ o: mesh(g, m, L), x: Math.cos(a) * r, z: Math.sin(a) * r, y: 0.30 + (1.5 - r) * 0.42 * rnd(), t: rnd(), a: rnd() * 6 }); }
  });
  const flecks = tex(512, 512, (g, w) => {
    g.fillStyle = "#6c3a19"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 6500; i++) {
      const v = Math.random();
      g.fillStyle = v < 0.34 ? "#47220d" : v < 0.62 ? "#844b22" : v < 0.77 ? "#2f641f" : v < 0.85 ? "#43842d" : v < 0.94 ? "#c99552" : "#edd19e";
      g.beginPath(); g.ellipse(Math.random() * w, Math.random() * w, 2.5 + Math.random() * 5, 1.8 + Math.random() * 3.5, Math.random() * 3, 0, 7); g.fill();
    }
  });
  const dough = mat(0xffffff, 0.28, { map: flecks, bumpMap: flecks, bumpScale: 0.058, envMapIntensity: 0.75 });
  const mash = mesh(rough(new T.SphereGeometry(1.42, 64, 32, 0, 6.283, 0, 1.57), 0.045), dough, L); mash.position.y = 0.2;
  const ball = rough(new T.SphereGeometry(0.52, 64, 48), 0.018);
  const nut = rough(new T.SphereGeometry(0.15, 18, 12).scale(1.42, 0.42, 0.78), 0.004);
  const chip = rough(new T.SphereGeometry(0.085, 10, 8).scale(1.45, 0.45, 0.75), 0.003);
  const curryBit = new T.SphereGeometry(0.12, 10, 6).scale(1.5, 0.14, 0.65);
  const nm = mat(0xe6be82, 0.36, { map: grain, bumpMap: grain, bumpScale: 0.01 });
  const cm = mat(0x2f6d21, 0.32, { bumpMap: grain, bumpScale: 0.008 });
  // Tighter, jewel-like traditional laddu pyramid
  const balls = [[0, 1.48], [-0.94, 0.56], [0, 0.56], [0.94, 0.56], [-0.47, -0.26], [0.47, -0.26], [0, -1.08]].map(([x, z], i) => {
    const o = mesh(ball, dough, L);
    const n = mesh(nut, nm, o); n.position.y = 0.51; n.rotation.y = i * 1.3;
    // Studded roasted almond slivers & emerald curry-leaf flecks hugging each laddu surface
    [[0.40, 0.24, 0.20, 0.5], [-0.36, 0.28, -0.22, -0.6], [0.16, 0.34, -0.34, 1.1], [-0.18, 0.32, 0.36, -0.8]].forEach(([sx, sy, sz, ry], k) => {
      const m = mesh(k % 2 ? curryBit : chip, k % 2 ? cm : nm, o);
      m.position.set(sx, sy, sz);
      m.lookAt(sx * 2, sy * 2, sz * 2);
      m.rotation.z += ry + i * 0.4;
    });
    return { o, x, z, n };
  });
  // Fresh glossy curry-leaf sprig tucked beside the laddu stack
  const sprig = new T.Group(); L.add(sprig);
  for (let i = 0; i < 5; i++) {
    const lf = mesh(leafGeo, cm, sprig);
    lf.scale.setScalar(1.35 - i * 0.08);
    lf.position.set(1.38 + (i % 2 ? 0.24 : -0.18), 0.20 + i * 0.015, 0.55 - i * 0.28);
    lf.rotation.set(-0.08, (i % 2 ? -0.55 : 0.6) + i * 0.08, i % 2 ? 0.14 : -0.14);
  }
  const LS = new T.Group(); L.add(LS); LS.add(brassPlate);

  // Sambar & chutneys
  const C = group(), cups = [["#a94a0c", ["#c96a14", "#8f2a0c", "#d98a22"]], ["#f3f0dc", ["#dfe4c0", "#ffffff", "#cfd8a8"]], ["#b92f17", ["#d9521f", "#8f1f0e", "#e8702c"]]].map(([baseC, tones], i) => {
    const g = new T.Group(); C.add(g);
    lathe([[0, 0], [0.42, 0], [0.57, 0.1], [0.65, 0.43], [0.67, 0.47], [0.61, 0.47], [0.54, 0.2], [0, 0.12]], steel, g);
    const t = tex(256, 256, (c, w) => { c.fillStyle = baseC; c.fillRect(0, 0, w, w); for (let n = 0; n < 500; n++) { c.globalAlpha = 0.5; c.fillStyle = tones[n % 3]; c.beginPath(); c.arc(Math.random() * w, Math.random() * w, 1 + Math.random() * 6, 0, 7); c.fill(); } });
    const f = mesh(new T.CircleGeometry(0.59, 48), mat(0xffffff, 0.22, { map: t, bumpMap: t, bumpScale: 0.025 }), g); f.rotation.x = -1.571; f.position.y = 0.38;
    const bit = (geo, c, x, z, ry = 0) => { const m = mesh(geo, mat(c, 0.4), g); m.position.set(x, 0.39, z); m.rotation.y = ry; return m; };
    for (let n = 0; n < 16; n++) { const an = n * 2.4, r = 0.1 + (n % 5) * 0.07; bit(new T.SphereGeometry(0.018, 8, 6), 0x241206, Math.cos(an) * r, Math.sin(an) * r); }
    for (const [x, z, ry] of [[0.1, -0.12, 0.4], [-0.18, 0.14, 2]]) bit(new T.SphereGeometry(0.1, 12, 8).scale(1.5, 0.12, 0.6), 0x2c5c1c, x, z, ry).position.y = 0.41;
    if (!i) {
      for (const [x, z, ry] of [[-0.22, -0.18, 0.7], [0.2, 0.2, -0.5]]) bit(new T.CylinderGeometry(0.06, 0.06, 0.32, 10).rotateZ(1.571), 0x5d7a2a, x, z, ry);
      for (const [x, z] of [[0.28, -0.12], [-0.08, 0.28], [-0.28, 0.06]]) bit(new T.SphereGeometry(0.09, 12, 10).scale(1, 0.55, 1), 0xd9906a, x, z);
    }
    return g;
  });

  // Idli steamer tray, moulds & lid (swaps onto the EXACT SAME shared stove)
  const I = group(), IS = new T.Group(); I.add(IS);
  const white = mat(0xf6f1e2, 0.55, { bumpMap: grain, bumpScale: 0.025 });
  mesh(new T.CylinderGeometry(2.3, 2.1, 0.4, 64), steel, IS).position.y = 0.54;
  const idlis = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => {
    const cup = mesh(new T.TorusGeometry(0.72, 0.07, 12, 48), steel, IS); cup.rotation.x = 1.571; cup.position.set(x * 0.9, 0.74, z * 0.9);
    return { o: mesh(rough(new T.SphereGeometry(0.68, 48, 32), 0.008), white, I), x, z };
  });
  const lid = new T.Group(); IS.add(lid);
  mesh(new T.SphereGeometry(2.35, 48, 20, 0, 6.283, 0, 1.571), steel, lid).scale.y = 0.6;
  mesh(new T.SphereGeometry(0.22, 20, 12), iron, lid).position.y = 1.5;
  const scoop = new T.Group(); IS.add(scoop);
  mesh(new T.SphereGeometry(0.35, 24, 12, 0, 6.283, 1.57, 1.57), steel, scoop);
  mesh(new T.CylinderGeometry(0.08, 0.09, 1, 12), white, scoop).position.set(0, -0.55, 0);
  const puffs = steam.map(q => { const o = new T.Sprite(q.o.material.clone()); I.add(o); return { o, a: q.a, r: q.r, t: q.t }; });

  // Granite counter slab & sage tile backsplash (added to K2 alongside sharedStove)
  const granite = tex(512, 512, (g, w) => {
    g.fillStyle = "#35312e"; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9000; i++) { g.fillStyle = ["#14110f", "#6a625a", "#9c9084", "#4a2f25"][i % 4]; g.fillRect(Math.random() * w, Math.random() * w, 1 + Math.random() * 3, 1 + Math.random() * 3); }
  });
  granite.wrapS = granite.wrapT = T.RepeatWrapping; granite.repeat.set(3, 2);
  mesh(new T.BoxGeometry(18, 0.5, 10), mat(0xffffff, 0.16, { map: granite, envMapIntensity: 0.8 }), K2).position.set(0, -0.29, 0);
  const tiles = tex(1024, 256, (g, w, h) => {
    g.fillStyle = "#d8d0c0"; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 64) for (let x = -64; x < w; x += 128) {
      const o = (y / 64) % 2 ? 64 : 0;
      g.fillStyle = ["#2f6b5b", "#357563", "#2a6253"][(Math.abs(x + y) / 64) % 3 | 0];
      g.fillRect(x + o + 3, y + 3, 122, 58);
      g.fillStyle = "rgba(255,255,255,.14)"; g.fillRect(x + o + 8, y + 8, 112, 8);
    }
  });
  mesh(new T.BoxGeometry(18, 4.2, 0.3), mat(0xffffff, 0.22, { map: tiles }), K2).position.set(0, 2.05, -5.1);
  const pot = (x, z, r, h, c, metal) => {
    const m = mat(c, 0.28, { metalness: metal });
    lathe([[0, 0], [r * 0.8, 0], [r, h * 0.2], [r, h * 0.8], [r * 0.8, h], [r * 0.86, h + 0.06], [0, h + 0.06]], m, K2).position.set(x, -0.04, z);
  };
  pot(-5, -3.4, 0.8, 1.3, 0xd8d8d8, 1); pot(-3.4, -4, 0.45, 1.1, 0xc99b45, 1);
  pot(4.2, -3.8, 0.55, 1.5, 0x8a4a26, 0); pot(5.5, -3.3, 0.5, 1, 0xc99b45, 1);
  const spatula = new T.Group(); D.add(spatula);
  mesh(new T.BoxGeometry(0.9, 0.04, 0.8), steel, spatula).position.x = 0.1;
  mesh(new T.CylinderGeometry(0.07, 0.07, 1.6, 12).rotateZ(1.571), mat(0x5a3418, 0.5), spatula).position.x = 1.3;

  const K = [
    [0, -0.6, 0.6, 11, 0.8],
    [0.08, -0.3, 0.8, 9.5, 0.6],
    [0.17, 0.3, 1.15, 9.5, 0.5],
    [0.25, 0.5, 0.6, 9, 0.7],
    [0.31, -0.35, 0.78, 10.6, 0.65],
    [0.38, -0.1, 0.68, 11.2, 1.15],
    [0.46, 0.28, 0.58, 10.8, 1.2],
    [0.52, 0.05, 0.72, 10.6, 0.45],
    [0.59, -0.08, 0.76, 11.0, 0.2],
    [0.64, -0.45, 0.88, 9.2, 0.45],
    [0.72, -0.35, 0.82, 8.6, 0.5],
    [0.78, 0.4, 0.62, 7.2, 0.55],
    [0.83, 0.9, 0.65, 7.5, 0.5],
    [0.89, 0.3, 0.6, 6.5, 0.5],
    [1, 0.04, 0.94, 10.2, 0.16]
  ];
  const CH = [
    [0, "Poured", "01 / 11 · Hot Cast Iron", "Lentil batter meets a", "hot tawa.", "#f2e4d3", 1, "sizzle", ["ஊற்றுதல்", "01 / 11 · சூடான இரும்புக் கல்", "பருப்பு மாவு சூடான கல்லில்", "விழுகிறது."]],
    [0.07, "Spread", "02 / 11 · Even Swirl", "Round and round, thin and", "crisp.", "#f0e2b8", 1, "sizzle", ["பரப்புதல்", "02 / 11 · சீரான சுற்று", "வட்டம் வட்டமாக மெல்லிதாகப்", "பரவுகிறது."]],
    [0.14, "Golden", "03 / 11 · Rice-Free Dosa", "Crisp golden edges, then the", "fold.", "#f0d9c6", 1, "fold", ["பொன்னிறம்", "03 / 11 · அரிசி இல்லா தோசை", "மொறுமொறுப்பான ஓரங்கள், பிறகு", "மடிப்பு."]],
    [0.27, "Filled", "04 / 11 · Steamer Moulds", "Fresh batter scooped into", "the idlis.", "#eee3cd", 1, "lidClink", ["நிரப்புதல்", "04 / 11 · இட்லி தட்டுகள்", "இட்லி குழிகளில் புதிய", "மாவு."]],
    [0.38, "Steamed", "05 / 11 · Warm Steam", "Lid on, rising soft and", "fluffy.", "#e8eddc", 1, "steamer", ["ஆவி", "05 / 11 · சூடான நீராவி", "மூடி மூடி, மென்மையாக", "வேகிறது."]],
    [0.52, "Served", "06 / 11 · Banana Leaf", "Dosa & idli together on", "the leaf.", "#e2ead2", 1, "leafServe", ["பரிமாறல்", "06 / 11 · வாழை இலை", "தோசையும் இட்லியும் ஒரே", "இலையில்."]],
    [0.63, "Gathered", "07 / 11 · Whole Pantry", "Dates, almonds and curry", "leaves.", "#e8eddc", 2, "ladduDrop", ["சேகரிப்பு", "07 / 11 · இயற்கை பொருட்கள்", "பேரீச்சம்பழம், பாதாம் மற்றும்", "கறிவேப்பிலை."]],
    [0.72, "Mashed", "08 / 11 · Naturally Sweet", "Sweetened gently by whole", "dates.", "#eee3cd", 2, "ladduRoll", ["பிசைதல்", "08 / 11 · இயற்கை இனிப்பு", "முழு பேரீச்சம்பழத்தின்", "இனிப்பு."]],
    [0.77, "Rolled", "09 / 11 · Handcrafted", "Shaped softly one by", "one.", "#f0d9c6", 2, "ladduRoll", ["உருட்டுதல்", "09 / 11 · கைவண்ணம்", "ஒவ்வொன்றாக அழகாக", "உருட்டப்படுகிறது."]],
    [0.86, "Laddus", "10 / 11 · Tea-Time Trio", "Stacked golden and", "ready.", "#f0e2b8", 2, "leafServe", ["லட்டு", "10 / 11 · மாலை சிற்றுண்டி", "பொன்னிறமாக அடுக்கப்பட்டுத்", "தயார்."]],
    [0.93, "Feast", "11 / 11 · AHARVANA Table", "Wholesome food. Rooted in", "tradition.", "#e8eddc", 1, "feast", ["விருந்து", "11 / 11 · ஆஹர்வன விருந்து", "ஆரோக்கிய உணவு.", "பாரம்பரிய வேர்."]]
  ];

  function frame(all) {
    sec.classList.toggle("final", all > 0.92);
    const t = performance.now() * 0.001, E = (a, b) => ease(span(all, a, b));
    const parkD = E(0.255, 0.31), inI = E(0.275, 0.335), serve = E(0.52, 0.585), leafOut = E(0.602, 0.645), sL = E(0.83, 0.88), F = E(0.9, 0.95);
    const hop = v => Math.sin(v * Math.PI) * 1.35, arc = Math.sin(F * Math.PI) * 1.8;
    // Keep granite counter & ONE shared stove anchored for BOTH dosa & idli cooking; swap only the cookware on top
    const tbVis = all < 0.60 ? serve : 1;
    const ck = 1 - tbVis;
    TB.position.z = ck * 15; TB.visible = tbVis > 0.001;
    K2.position.z = -tbVis * 15; K2.visible = ck > 0.001;
    // Simmer flames softly during the cookware swap, taper off smoothly when serving
    const swapDip = Math.sin(span(all, 0.255, 0.335) * Math.PI);
    const flameLevel = (1 - 0.38 * swapDip) * (1 - serve);
    flames.forEach((f, i) => {
      f.visible = flameLevel > 0.02;
      f.scale.y = (0.72 + Math.sin(t * 14 + i * 2) * 0.24) * flameLevel;
      f.material.opacity = 0.9 * flameLevel;
    });

    // Dosa tawa (lifts gently left off the shared stove when folded; hops onto leaf WITH the idlis)
    const p = Math.min(all * 1.85, 0.47), pour = span(p, 0.03, 0.1), spread = ease(span(p, 0.11, 0.23));
    const cook = span(p, 0.23, 0.37), fold = ease(span(p, 0.39, 0.46)) * 3.08, rad = mix(mix(0, 0.55, pour), 2.1, spread);
    const onLeafD = all >= 0.52 && all < 0.645;
    D.visible = all < 0.31 || onLeafD || F > 0;
    if (D.visible) {
      if (F > 0) {
        D.position.set(mix(-12, -1.05, F), arc * 0.65, 0.06 * F);
        D.scale.setScalar(mix(0.92, 0.78, F));
        D.rotation.y = 0.08 * F;
      } else if (onLeafD) {
        D.position.set(mix(-10, -1.05, serve) - leafOut * 12, hop(serve) * (1 - leafOut), 0.08);
        D.scale.setScalar(mix(1, 0.80, serve));
        D.rotation.y = 0;
      } else {
        D.position.set(-parkD * 10.5, Math.sin(parkD * Math.PI) * 0.65, 0);
        D.scale.setScalar(1);
        D.rotation.y = 0;
      }
      DS.visible = all < 0.31;
      DS.position.z = 0;
      const flatOnLeaf = onLeafD || F > 0 ? 1 : 0;
      for (let i = 0; i < DP.count; i++) {
        const x0 = base[i * 3], z0 = base[i * 3 + 2], w = rad * (1 + 0.018 * Math.sin(Math.atan2(z0, x0) * 9));
        const x = x0 * w, z = z0 * w, a = x > 0 ? fold * Math.min(1, x / 0.45) : 0;
        DP.setXYZ(i, x * Math.cos(a), (x > 0 ? x * Math.sin(a) : 0) + (x > 0 ? (0.07 * a) / 3.14 : 0) + (1 - spread) * 0.12 * (1 - x0 * x0 - z0 * z0) + Math.max(0, x0 * x0 + z0 * z0 - 0.85) * 0.25 * cook * (1 - flatOnLeaf), z);
      }
      DP.needsUpdate = true; dg.computeVertexNormals();
      raw.visible = pour > 0; skin.visible = cook > 0; skin.material.opacity = cook;
      raw.position.set(0, flatOnLeaf ? 0.16 : 0.545, 0);
      skin.position.copy(raw.position);
      spatula.visible = !flatOnLeaf && fold > 0.05 && fold < 3;
      spatula.position.set(Math.cos(fold) * rad * 0.85, raw.position.y + Math.sin(fold) * rad * 0.85 - 0.05, 0);
      spatula.rotation.z = fold < 1.57 ? fold * 0.6 : (3.14 - fold) * 0.6;
      const sp = span(p, 0.11, 0.23), ang = sp * 25, sr = sp * 1.7, leave = ease(span(p, 0.23, 0.28));
      ladle.visible = p < 0.28;
      ladle.position.set(Math.cos(ang) * sr + 0.3 * (1 - spread) + leave * 6, mix(1.9, 0.85, ease(span(p, 0.1, 0.12))) + leave * 3, Math.sin(ang) * sr);
      ladle.rotation.z = pour > 0 && pour < 1 ? 0.5 : 0;
      stream.visible = pour > 0 && pour < 1; stream.scale.y = 1.2; stream.position.y = -0.7;
      steam.forEach(q => {
        const v = (t * 0.3 + q.t) % 1;
        q.o.position.set(Math.cos(q.a) * q.r, 0.7 + v * 2.2, Math.sin(q.a) * q.r);
        q.o.scale.setScalar(0.3 + v);
        q.o.material.opacity = Math.sin(v * 3.14) * 0.3 * clamp(rad - 0.3) * (1 - 0.7 * flatOnLeaf);
      });
    } else {
      ladle.visible = false;
    }

    // Idli steamer (lowers gently onto the EXACT SAME shared stove, then hops onto the SAME banana leaf with the dosa)
    I.visible = (all > 0.27 && all < 0.645) || F > 0;
    if (I.visible) {
      if (F > 0) {
        I.position.set(mix(12, 0.38, F), 0.04 * F + arc * 0.6, 0.52 * F);
        I.scale.setScalar(mix(0.84, 0.68, F));
      } else {
        I.position.set((1 - inI) * 10.5 - leafOut * 12, Math.sin(inI * Math.PI) * 0.55 * (1 - serve) + 0.05 * serve, 0);
        I.scale.setScalar(mix(1, 0.80, serve));
      }
      IS.visible = serve < 1 && F === 0;
      IS.position.z = -serve * 15;
      const u = span(all, 0.30, 0.52), fill = span(u, 0.02, 0.3), shut = ease(span(u, 0.32, 0.42)) * (1 - ease(span(u, 0.66, 0.76)));
      const cur = idlis[Math.min(3, Math.floor(fill * 4))];
      scoop.visible = fill > 0 && fill < 1; scoop.position.set(cur.x * 0.9, 1.9, cur.z * 0.9);
      idlis.forEach((q, i) => {
        const f = clamp(fill * 4 - i), rise = ease(span(u, 0.45, 0.65)), lift = ease(span(u, 0.78 + i * 0.03, 0.92 + i * 0.02));
        q.o.visible = f > 0; q.o.scale.set(f, (0.18 + rise * 0.34) * f, f);
        q.o.position.set(
          F > 0 ? q.x * 0.78 : mix(q.x * 0.9, 1.0 + q.x * 0.78, serve),
          mix(0.75 + lift * (0.5 + i * 0.05), 0.354, F > 0 ? 1 : serve) + hop(serve) * (F > 0 ? 0 : 1 - leafOut),
          F > 0 ? q.z * 0.78 : mix(q.z * 0.9, -0.04 + q.z * 0.78, serve)
        );
      });
      lid.visible = u > 0.3 && u < 0.77; lid.position.y = mix(5, 0.78, shut);
      puffs.forEach(q => {
        const v = (t * 0.35 + q.t) % 1;
        q.o.position.set(Math.cos(q.a) * q.r * 1.2, 1 + v * 2.6, Math.sin(q.a) * q.r * 1.2);
        q.o.scale.setScalar(0.4 + v);
        q.o.material.opacity = Math.sin(v * 3.14) * 0.4 * span(u, 0.42, 0.5) * (1 - span(u, 0.9, 1));
      });
    }

    // Laddus
    const lIn = E(0.605, 0.655), drop = span(all, 0.63, 0.71), grind = E(0.71, 0.76), roll = span(all, 0.76, 0.83), used = E(0.76, 0.82);
    L.visible = lIn > 0;
    if (L.visible) {
      L.position.set(mix((1 - lIn) * 12, 0.52, F), mix(0.075 * sL, 0.04, F) + arc * 0.45, -1.32 * F);
      // Realistic sweet-corner scale relative to banana leaf (0.40 ≈ 45% of idli diameter)
      L.scale.setScalar(mix(1, 0.40, F)); LS.visible = sL < 1; LS.position.z = -sL * 14;
      sprig.visible = all > 0.83;
      bits.forEach(q => {
        const f = span(drop, q.t * 0.6, q.t * 0.6 + 0.4), an = grind * 7, k = 1 - grind * 0.65;
        q.o.visible = f > 0 && grind < 1;
        if (!q.o.visible) return;
        q.o.position.set((q.x * Math.cos(an) - q.z * Math.sin(an)) * k, mix(5, q.y, f * f), (q.x * Math.sin(an) + q.z * Math.cos(an)) * k);
        q.o.rotation.set((1 - f) * 4, q.a + an, (1 - f) * 3);
        q.o.scale.setScalar(1 - grind * 0.8);
      });
      mash.visible = grind > 0 && used < 1;
      mash.scale.set(grind * (1 - used), grind * 0.75 * (1 - used), grind * (1 - used));
      balls.forEach((b, i) => {
        const e = ease(clamp(roll * 1.9 - (i || 7) * 0.12)), w = (1 - e) * e * 4, sq = 1 - 0.35 * (1 - e);
        b.o.visible = e > 0;
        if (!b.o.visible) return;
        const bz = i ? b.z : mix(b.z, 0, sL);
        b.o.position.set(b.x * e + Math.cos(e * 12 + i) * w * 0.2, mix(0.74, 0.5 + (i ? 0 : 0.849), sL) + hop(sL) * (i ? 0.5 : 1), bz * e + Math.sin(e * 12 + i) * w * 0.2);
        b.o.scale.set((0.4 + 0.6 * e) / Math.sqrt(sq), (0.4 + 0.6 * e) * sq, (0.4 + 0.6 * e) / Math.sqrt(sq));
        b.o.rotation.set((1 - e) * 14, (1 - e) * 9, 0);
        b.n.visible = all > 0.83;
      });
    }

    // Sambar & chutneys — appear only once BOTH dosa & idli are served together on the banana leaf (and on the final feast)
    cups.forEach((c, i) => {
      const from = [[2.88, -1.05], [3.18, 0.15], [2.82, 1.32]][i], to = [[2.58, -0.95], [2.98, 0.18], [2.52, 1.25]][i], z = [0.80, 0.72, 0.72][i];
      c.visible = (serve > 0 && all < 0.645) || F > 0;
      c.position.set(
        F > 0 ? mix(from[0], to[0], F) : from[0] - leafOut * 12,
        0.04,
        F > 0 ? mix(from[1], to[1], F) : from[1] + ck * 15
      );
      c.scale.setScalar((F > 0 ? F : serve * (1 - leafOut)) * mix(0.86, z, F));
    });

    let i = 0; while (i < K.length - 2 && all > K[i + 1][0]) i++;
    const k = E(K[i][0], K[i + 1][0]);
    const [az, el, dist, ly] = [1, 2, 3, 4].map(j => mix(K[i][j], K[i + 1][j], k));
    const d = dist * Math.max(1, 0.95 / cam.aspect);
    cam.position.set(Math.sin(az) * Math.cos(el) * d, ly + Math.sin(el) * d, Math.cos(az) * Math.cos(el) * d);
    cam.lookAt(0.28 * F, ly + 0.22 * F, -0.06 * F);
  }

  film(sec, stage, R, S, cam, frame, CH, [[0.598, 0.15, 1], [0.89, 0.15, 2]], 1, "விழுப்புரம் சமையலறை · சிறு தொகுப்பு");
})();
