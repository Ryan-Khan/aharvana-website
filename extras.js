/* ============================================================
   AHARVANA — Launch Extras (zero dependencies)
   - One-tap Curated Starter Bundles
   - Gifting & Bulk Order Builder -> WhatsApp
   - Interactive Tamil Nadu Craft & Ingredient Origins Map
   - 3-Step Visual Prep Strip inside Quick-Look Modal
   - Print / Save Branded PDF Catalogue Sheet
   - EN | தமிழ் Bilingual Toggle
   ============================================================ */
(() => {
  const BUNDLES = [
    {
      id: "morning-reset",
      tag: "Most popular",
      title: "Morning Reset Pack",
      desc: "Start steady with whole-grain millet cereal, rice-free idli & dosa batter, and instant groundnut chutney.",
      items: ["multi-millet-cereal", "idli-dosa-premix", "groundnut-chutney-premix"],
      accent: "#9b3e1d"
    },
    {
      id: "evening-snack",
      tag: "Tea-time trio",
      title: "Wholesome Snack Box",
      desc: "Dates-sweetened Curry Leaf & Sesame Almond Laddus paired with Moringa & Kuppaimeni infused sea salt.",
      items: ["curry-almond-laddu", "sesame-almond-laddu", "moringa-sea-salt"],
      accent: "#1f5534"
    },
    {
      id: "family-pantry",
      tag: "Complete kitchen",
      title: "Complete Family Pantry",
      desc: "All 4 everyday staples across breakfast, lunch dal, tea-time snack, and seasoning — built for every generation.",
      items: ["multi-millet-cereal", "idli-dosa-premix", "sprouted-toor-dal", "curry-almond-laddu"],
      accent: "#693b1a"
    }
  ];

  const ORIGINS = [
    {
      id: "hq", x: 222, y: 148, label: "Villupuram", badge: "HQ & Kitchen", isHq: true,
      title: "Villupuram, Tamil Nadu",
      desc: "Home of AHARVANA — No. 33, Pillaiyar Koil Street, Thirunandhipuram (605651). Small-batch whole foods, FSSAI Lic. No. 22425374000354.",
      meta: "All 7 staples • Personal WhatsApp dispatch"
    },
    {
      id: "semman", x: 196, y: 196, label: "Semman Dal", badge: "Traditional Craft",
      title: "Red Soil (Semman) Processing",
      desc: "Natural sprouting combined with Tamil Nadu's traditional red-soil Semman method preserves texture and heritage with no additives.",
      meta: "Featured in: Red Soil Sprouted Toor Dal"
    },
    {
      id: "millets", x: 148, y: 158, label: "Millets", badge: "Whole Grains",
      title: "Hardy South Indian Millets",
      desc: "Traditional millet flakes paired with roasted nuts, seeds, and dried fruits — hearty everyday energy with no added sugar.",
      meta: "Featured in: Multi-Millet Cereal"
    },
    {
      id: "curry", x: 164, y: 274, label: "Curry Leaf", badge: "Botanicals",
      title: "Curry Leaves & Dates",
      desc: "Aromatic green curry leaves roasted and blended with almonds, flax seeds, and naturally sweet dates — zero refined sugar.",
      meta: "Featured in: Curry Leaves & Almonds Laddu"
    },
    {
      id: "moringa", x: 236, y: 214, label: "Moringa Salt", badge: "Coastal & Herbal",
      title: "Moringa, Kuppaimeni & Sea Salt",
      desc: "Coarse coastal sea salt infused with traditional moringa (murungai) and kuppaimeni extracts for everyday culinary seasoning.",
      meta: "Featured in: Moringa & Kuppaimeni Infused Sea Salt"
    },
    {
      id: "nuts", x: 122, y: 226, label: "Groundnuts", badge: "Protein & Crunch",
      title: "Groundnuts & Sesame Seeds",
      desc: "Roasted groundnuts for instant just-add-water chutney and toasted black/white sesame seeds blended into classic almond laddus.",
      meta: "Featured in: Chutney Premix & Sesame Laddu"
    }
  ];

  const PREP_STEPS = {
    "multi-millet-cereal": [
      { n: "01", t: "Scoop", d: "Add cereal flakes to a bowl" },
      { n: "02", t: "Pour", d: "Add warm or chilled milk" },
      { n: "03", t: "Enjoy", d: "Ready in 2–5 minutes" }
    ],
    "idli-dosa-premix": [
      { n: "01", t: "Mix", d: "Combine premix with water" },
      { n: "02", t: "Rest", d: "Follow pack note for batter" },
      { n: "03", t: "Steam / Crisp", d: "Soft idlis or golden dosa" }
    ],
    "curry-almond-laddu": [
      { n: "01", t: "Open", d: "Keep jar sealed airtight" },
      { n: "02", t: "Serve", d: "No cooking needed at all" },
      { n: "03", t: "Pair", d: "Great with evening tea" }
    ],
    "sesame-almond-laddu": [
      { n: "01", t: "Open", d: "Ready straight from the pack" },
      { n: "02", t: "Share", d: "Ideal tiffin or tea-time bite" },
      { n: "03", t: "Store", d: "Cool, dry airtight container" }
    ],
    "groundnut-chutney-premix": [
      { n: "01", t: "Scoop", d: "Measure chutney powder" },
      { n: "02", t: "Stir", d: "Just add water & mix smooth" },
      { n: "03", t: "Serve", d: "Pair with idli, dosa or pongal" }
    ],
    "sprouted-toor-dal": [
      { n: "01", t: "Rinse", d: "Wash dal gently in water" },
      { n: "02", t: "Cook", d: "Boil or pressure cook soft" },
      { n: "03", t: "Temper", d: "Finish into sambar or dal" }
    ],
    "moringa-sea-salt": [
      { n: "01", t: "Pinch", d: "Use sparingly as seasoning" },
      { n: "02", t: "Sprinkle", d: "Rice, dals, buttermilk or salads" },
      { n: "03", t: "Seal", d: "Keep dry away from moisture" }
    ]
  };

  // Concise Tamil translation map for key headings, nav links, CTAs, and product names
  const TA_TEXT = {
    'a[data-section="flavour-stage"]': "சிறப்புகள்",
    'a[data-section="compass"]': "சுவை தேர்வு",
    'a[data-section="products"]': "எங்கள் பொருட்கள்",
    'a[data-section="story"]': "எங்கள் கதை",
    'a[data-section="contact"]': "ஆர்டர்",
    ".stage-super-title": "சற்று அதிக பாரம்பரியம்.<br />மிக அதிக <em class='serif-accent'>ஆரோக்கியம்.</em>",
    ".moments-super-title": "வெறும் சிற்றுண்டி அல்ல.<br />ஒரு இடைவேளை. ஒரு பழக்கம்.<br /><span class='moments-accent'>உங்கள் நாளின் சிறந்த நேரம்.</span>",
    "#bundles .section-title": "தயாராக உள்ள <em class='serif-accent'>தொகுப்புகள்.</em>",
    "#products .section-title": "எங்கள் <em class='serif-accent'>பொருட்களை</em> பாருங்கள்.",
    "#origins .section-title": "<em class='serif-accent'>விழுப்புரத்தில்</em> இருந்து உருவானது.",
    "#bulk .section-title": "பரிசு &amp; மொத்த <em class='serif-accent'>ஆர்டர்கள்.</em>",
    "#signoff .signoff-title": "தூய உணவு.<br />சீரான வாழ்வு.<br /><em class='serif-accent'>பாரம்பரிய வேர்.</em>",
    ".poster-cta": "பொருட்களைப் பார்க்க &#8599;"
  };
  const TA_PRODUCTS = {
    "multi-millet-cereal": "பல சிறுதானிய சத்துணவு",
    "idli-dosa-premix": "அரிசி இல்லா இட்லி & தோசை மாவு",
    "curry-almond-laddu": "கறிவேப்பிலை & பாதாம் லட்டு",
    "sesame-almond-laddu": "எள்ளு & பாதாம் லட்டு",
    "groundnut-chutney-premix": "நிலக்கடலை சட்னி பொடி",
    "sprouted-toor-dal": "செம்மண் முளைகட்டிய துவரம் பருப்பு",
    "moringa-sea-salt": "முருங்கை & குப்பைமேனி கடல் உப்பு"
  };

  function renderBundles(bridge) {
    const grid = document.getElementById("bundleGrid");
    if (!grid) return;
    grid.innerHTML = BUNDLES.map(b => {
      const imgs = b.items.slice(0, 3).map(id => {
        const p = bridge.products.find(x => x.id === id);
        return p ? `<img src="${p.image}" alt="${p.name}" />` : "";
      }).join("");
      const names = b.items.map(id => bridge.products.find(x => x.id === id)?.name).filter(Boolean).join(" · ");
      return `
        <article class="bundle-card reveal" style="--b-accent:${b.accent};">
          <div class="bundle-top">
            <span class="bundle-tag">${b.tag}</span>
            <div class="bundle-stack">${imgs}</div>
          </div>
          <h3>${b.title}</h3>
          <p>${b.desc}</p>
          <small class="bundle-list">${names}</small>
          <div class="bundle-actions">
            <button type="button" class="btn btn-primary btn-sm" data-add-bundle="${b.id}" data-cursor="action">Add ${b.items.length} staples +</button>
            <button type="button" class="btn btn-outline btn-sm" data-buy-bundle="${b.id}" data-cursor="action">Add &amp; open bag</button>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-add-bundle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = BUNDLES.find(x => x.id === btn.dataset.addBundle);
        if (!b) return;
        b.items.forEach(id => bridge.addToBag(id, 1));
        bridge.toast(`${b.title} added to Enquiry Bag!`);
      });
    });
    grid.querySelectorAll("[data-buy-bundle]").forEach(btn => {
      btn.addEventListener("click", () => {
        const b = BUNDLES.find(x => x.id === btn.dataset.buyBundle);
        if (!b) return;
        b.items.forEach(id => bridge.addToBag(id, 1));
        bridge.openBag();
      });
    });
  }

  function renderOriginsMap() {
    const pinsG = document.getElementById("originPins");
    const pillsEl = document.getElementById("originPills");
    if (!pinsG || !pillsEl) return;

    const selectOrigin = id => {
      const o = ORIGINS.find(x => x.id === id) || ORIGINS[0];
      document.getElementById("originBadge").textContent = o.badge;
      document.getElementById("originTitle").textContent = o.title;
      document.getElementById("originDesc").textContent = o.desc;
      document.getElementById("originMeta").textContent = o.meta;
      pinsG.querySelectorAll(".tn-pin").forEach(g => g.classList.toggle("active", g.dataset.oid === o.id));
      pillsEl.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.oid === o.id));
    };

    const NS = "http://www.w3.org/2000/svg";
    pinsG.innerHTML = "";
    ORIGINS.forEach(o => {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", `tn-pin${o.isHq ? " is-hq active" : ""}`);
      g.dataset.oid = o.id;
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "button");
      g.setAttribute("aria-label", o.title);
      g.innerHTML = `
        <circle class="pin-pulse" cx="${o.x}" cy="${o.y}" r="${o.isHq ? 14 : 10}"/>
        <circle class="pin-dot" cx="${o.x}" cy="${o.y}" r="${o.isHq ? 7 : 5.5}"/>
        <text class="pin-label" x="${o.x + (o.x > 210 ? 11 : -11)}" y="${o.y + 4}" text-anchor="${o.x > 210 ? "start" : "end"}">${o.label}</text>
      `;
      g.addEventListener("click", () => selectOrigin(o.id));
      g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectOrigin(o.id); } });
      pinsG.appendChild(g);
    });

    pillsEl.innerHTML = ORIGINS.map(o => `<button type="button" data-oid="${o.id}" class="${o.isHq ? "active" : ""}">${o.label}</button>`).join("");
    pillsEl.querySelectorAll("button").forEach(b => b.addEventListener("click", () => selectOrigin(b.dataset.oid)));
  }

  function renderBulkBuilder(bridge) {
    const checks = document.getElementById("bulkChecks");
    const occ = document.getElementById("bulkOccasion");
    const slider = document.getElementById("bulkCount");
    const out = document.getElementById("bulkCountOut");
    const preview = document.getElementById("bulkPreview");
    const link = document.getElementById("bulkWaLink");
    if (!checks || !slider || !preview || !link) return;

    const defaults = new Set(["curry-almond-laddu", "sesame-almond-laddu", "multi-millet-cereal"]);
    checks.innerHTML = bridge.products.map(p => `
      <label class="bulk-check">
        <input type="checkbox" value="${p.id}" ${defaults.has(p.id) ? "checked" : ""} />
        <span>${p.name.replace(" Powder", "")}</span>
      </label>`).join("");

    const sync = () => {
      const count = Number(slider.value || 25);
      out.textContent = String(count);
      const picked = [...checks.querySelectorAll("input:checked")].map(el => bridge.products.find(p => p.id === el.value)?.name).filter(Boolean);
      const msg = [
        `🎁 *AHARVANA — Bulk / Gifting Enquiry*`,
        `━━━━━━━━━━━━━━━━━━━━`,
        `• *Occasion:* ${occ.value}`,
        `• *Estimated boxes:* ${count} hampers`,
        `• *Preferred items:* ${picked.length ? picked.join(", ") : "Open to recommendations"}`,
        ``,
        `Please share bulk pricing, packaging options, and dispatch timelines. Thank you! 🙏`
      ].join("\n");
      preview.textContent = msg;
      link.href = `https://wa.me/${bridge.brand.waNumbers[0]}?text=${encodeURIComponent(msg)}`;
    };

    occ.addEventListener("change", sync);
    slider.addEventListener("input", sync);
    checks.addEventListener("change", sync);
    sync();
  }

  function renderPrepStrip(productId) {
    const el = document.getElementById("pmPrepStrip");
    if (!el) return;
    const steps = PREP_STEPS[productId] || [];
    el.innerHTML = steps.map((s, i) => `
      <div class="prep-step" style="animation-delay:${i * 75}ms">
        <span class="prep-num">${s.n}</span>
        <strong>${s.t}</strong>
        <small>${s.d}</small>
      </div>`).join("");
  }

  function setupPrintCatalogue(bridge) {
    const sheet = document.getElementById("printCatalogue");
    const btn = document.getElementById("printCatalogueBtn");
    if (!sheet || !btn) return;
    sheet.innerHTML = `
      <div class="pc-head">
        <img src="images/logo-emblem.png" alt="AHARVANA" class="pc-logo" />
        <div>
          <h1>AHARVANA</h1>
          <p>Pure ingredients. Timeless recipes. &bull; Villupuram, Tamil Nadu</p>
          <small>FSSAI Lic. No. ${bridge.brand.fssai} &bull; ${bridge.brand.phones.join(" / ")}</small>
        </div>
      </div>
      <div class="pc-grid">
        ${bridge.products.map(p => `
          <div class="pc-item">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <strong>${p.name}</strong>
              <span class="pc-cat">${p.badge} &bull; ${p.prep}</span>
              <p>${p.shortDesc}</p>
            </div>
          </div>`).join("")}
      </div>
      <div class="pc-foot">
        <span>Founder &amp; Proprietor: ${bridge.brand.founder}</span>
        <span>${bridge.brand.address}</span>
      </div>`;
    btn.addEventListener("click", () => {
      bridge.toast("Opening printable AHARVANA brochure — choose 'Save as PDF'!");
      setTimeout(() => window.print(), 220);
    });
  }

  function setupLangToggle(bridge) {
    const btn = document.getElementById("langToggle");
    if (!btn) return;
    const enCache = new Map();
    Object.keys(TA_TEXT).forEach(sel => {
      const el = document.querySelector(sel);
      if (el) enCache.set(sel, el.innerHTML);
    });
    const prodNameCache = new Map();
    const applyLang = lang => {
      document.documentElement.classList.toggle("lang-ta", lang === "ta");
      btn.querySelectorAll(".lang-opt").forEach(sp => sp.classList.toggle("active", sp.dataset.lang === lang));
      Object.entries(TA_TEXT).forEach(([sel, taHtml]) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.innerHTML = lang === "ta" ? taHtml : enCache.get(sel);
      });
      document.querySelectorAll(".product-card").forEach(card => {
        const h3 = card.querySelector("h3");
        const addBtn = card.querySelector("[data-add]");
        const id = addBtn?.dataset.add;
        if (!h3 || !id) return;
        if (!prodNameCache.has(id)) prodNameCache.set(id, h3.textContent);
        h3.textContent = lang === "ta" ? (TA_PRODUCTS[id] || prodNameCache.get(id)) : prodNameCache.get(id);
      });
      try { localStorage.setItem("aharvana-lang", lang); } catch {}
    };

    let current = "en";
    try { current = localStorage.getItem("aharvana-lang") || "en"; } catch {}
    if (current === "ta") applyLang("ta");
    btn.addEventListener("click", () => {
      current = current === "en" ? "ta" : "en";
      applyLang(current);
      bridge.toast(current === "ta" ? "தமிழ் மொழி மாற்றப்பட்டது" : "Switched to English");
    });
  }

  window.AharvanaExtras = {
    renderPrepStrip,
    init() {
      const bridge = window.AharvanaBridge;
      if (!bridge) return;
      renderBundles(bridge);
      renderOriginsMap();
      renderBulkBuilder(bridge);
      setupPrintCatalogue(bridge);
      setupLangToggle(bridge);
      // Observe newly injected reveal cards
      const obs = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in-view"); obs.unobserve(en.target); } });
      }, { threshold: 0.12 });
      document.querySelectorAll(".bundle-card.reveal, .origins-copy.reveal, .origins-map-wrap.reveal, .bulk-card.reveal").forEach(el => obs.observe(el));
    }
  };
})();
