/* ==========================================================
   AHARVANA — Interactive Application Logic
   100% client-side, real AHARVANA product data, WhatsApp Enquiry Bag
   ========================================================== */

const BRAND = {
  name: "AHARVANA",
  founder: "S. Hemamalini",
  fssai: "22425374000354",
  phones: ["+91 73959 93690", "+91 93605 74386"],
  waNumbers: ["917395993690", "919360574386"],
  address: "No. 33, Pillaiyar Koil Street, Thirunandhipuram, Pidaripet Post, Villupuram Taluk – 605651, Tamil Nadu, India.",
};

const PRODUCTS = [
  {
    id: "multi-millet-cereal",
    name: "Multi-Millet Cereal",
    category: "breakfast",
    categoryLabel: "Breakfast & meals",
    badge: "No added sugar",
    prep: "Ready in 2–5 min",
    prepMins: 3,
    image: "images/multi-millet-cereal.webp?v=23",
    shortDesc: "Millet flakes with loads of nuts, seeds and dry fruits.",
    desc: "A satisfying millet flakes breakfast bowl, combining whole-grain goodness with nuts, seeds and dried fruits for a delicious start to the day.",
    bullets: [
      "Millet flakes, nuts, seeds and dried fruits",
      "Designed as an everyday breakfast cereal",
      "No added sugar, as stated on our cereal label"
    ],
    tags: ["breakfast", "millet", "fibre", "ready", "nuts", "morning", "cereal", "sweet"]
  },
  {
    id: "idli-dosa-premix",
    name: "No Rice Idli & Dosa Premix Powder",
    category: "breakfast",
    categoryLabel: "Breakfast & meals",
    badge: "Rice-free",
    prep: "Traditional prep",
    prepMins: 15,
    image: "images/idli-dosa-premix.webp?v=23",
    shortDesc: "A traditional breakfast premix made with lentils, without rice.",
    desc: "Enjoy classic idlis and dosas with a lentil-based alternative to a rice-based batter.",
    bullets: [
      "Made with lentils; no rice",
      "For preparing idli and dosa",
      "Ask us for pack-specific preparation instructions"
    ],
    tags: ["breakfast", "idli", "dosa", "lentil", "protein", "cook", "premix", "morning", "no rice"]
  },
  {
    id: "curry-almond-laddu",
    name: "Curry Leaves & Almonds Laddu",
    category: "snacks",
    categoryLabel: "Wholesome snacks",
    badge: "Dates-sweetened",
    prep: "Ready to eat",
    prepMins: 0,
    image: "images/curry-almond-laddu.webp?v=23",
    shortDesc: "Curry leaves and almonds in a traditional laddu, naturally sweetened with dates.",
    desc: "Traditional laddu made with curry leaves, almonds and flax seeds, with dates for natural sweetness.",
    bullets: [
      "Curry leaves, almonds and flax seeds",
      "Dates for natural sweetness"
    ],
    tags: ["snack", "laddu", "sweet", "dates", "curry", "almonds", "flax", "ready", "tea", "nuts"]
  },
  {
    id: "sesame-almond-laddu",
    name: "Sesame & Almonds Laddu",
    category: "snacks",
    categoryLabel: "Wholesome snacks",
    badge: "Plant protein & fats",
    prep: "Ready to eat",
    prepMins: 0,
    image: "images/sesame-almond-laddu.webp?v=23",
    shortDesc: "The nutty richness of sesame seeds and almonds in every bite.",
    desc: "A traditional sesame and almond laddu that brings together the rich, nutty flavour of these wholesome ingredients.",
    bullets: [
      "Sesame seeds and almonds",
      "Traditional snack with naturally occurring plant protein and fats"
    ],
    tags: ["snack", "laddu", "sesame", "almonds", "sweet", "protein", "nuts", "ready", "tea"]
  },
  {
    id: "groundnut-chutney-premix",
    name: "Groundnut Chutney Premix Powder",
    category: "pantry",
    categoryLabel: "Pantry essentials",
    badge: "Just add water",
    prep: "Ready in seconds",
    prepMins: 1,
    image: "images/groundnut-chutney-premix.webp?v=23",
    shortDesc: "Authentic groundnut chutney, ready in seconds. Just add water.",
    desc: "A convenient groundnut chutney premix inspired by familiar homemade recipes, to accompany traditional meals.",
    bullets: [
      "Groundnut-based chutney premix",
      "Just add water to prepare"
    ],
    tags: ["pantry", "chutney", "groundnut", "peanut", "premix", "quick", "water", "idli", "dosa", "cook"]
  },
  {
    id: "sprouted-toor-dal",
    name: "Red Soil Sprouted Toor Dal",
    category: "pantry",
    categoryLabel: "Pantry essentials",
    badge: "Semman processed",
    prep: "Everyday cooking",
    prepMins: 20,
    image: "images/sprouted-toor-dal.webp?v=24",
    shortDesc: "Naturally sprouted toor dal using traditional Semman processing.",
    desc: "Toor dal prepared with natural sprouting and traditional red-soil (Semman) processing, preserving familiar culinary traditions.",
    bullets: [
      "Sprouted toor dal",
      "Traditional Semman (red soil) processing",
      "No additives, as stated in our product information"
    ],
    tags: ["pantry", "dal", "toor", "semman", "sprouted", "protein", "fibre", "cook", "traditional"]
  },
  {
    id: "moringa-sea-salt",
    name: "Moringa & Kuppaimeni Infused Sea Salt",
    category: "pantry",
    categoryLabel: "Pantry essentials",
    badge: "Herbal infusion",
    prep: "Pinch & serve",
    prepMins: 0,
    image: "images/moringa-sea-salt.webp?v=24",
    shortDesc: "Sea salt infused with moringa and kuppaimeni extracts.",
    desc: "A herbal sea salt combining the distinctive botanical flavours of moringa and kuppaimeni with sea salt.",
    bullets: [
      "Sea salt infused with moringa and kuppaimeni extract",
      "Ask us for recommended culinary uses"
    ],
    tags: ["pantry", "salt", "moringa", "kuppaimeni", "herbal", "botanical", "traditional", "ready"]
  }
];

const FLAVOUR_SLIDES = [
  {
    id: "multi-millet-cereal",
    cutout: "images/hero-bowl-cutout.webp?v=23",
    ghost: "MILLET.",
    mood: "peach",
    num: "01 | 03",
    micro: "THE BOWL THAT STARTED IT ALL",
    title: "Steady mornings.<br />Brighter days.",
    desc: "A satisfying millet flakes breakfast bowl combining whole-grain goodness with roasted nuts, seeds, and dried fruits — with no added sugar.",
    cat: "Breakfast & meals",
    highlight: "No added sugar • Everyday bowl"
  },
  {
    id: "idli-dosa-premix",
    cutout: "images/hero-dosa-cutout.webp?v=23",
    ghost: "LENTIL.",
    mood: "sage",
    num: "02 | 03",
    micro: "CLASSIC TIFFIN, REIMAGINED",
    title: "Classic comfort.<br />Without rice.",
    desc: "Enjoy fluffy idlis and crisp golden dosas made with a thoughtful lentil-based premix — familiar South Indian mornings for everyday balance.",
    cat: "Breakfast & meals",
    highlight: "Rice-free • Lentil-based batter"
  },
  {
    id: "curry-almond-laddu",
    cutout: "images/hero-laddu-cutout.webp?v=23",
    ghost: "DATES.",
    mood: "ivory",
    num: "03 | 03",
    micro: "TEA-TIME WITHOUT REFINED SUGAR",
    title: "Sweetened by nature.<br />Zero shortcuts.",
    desc: "Handmade curry leaves, toasted almonds, and flax seeds rolled with dates for natural sweetness — nourishing for every generation.",
    cat: "Wholesome snacks",
    highlight: "Dates-sweetened • Traditional laddu"
  }
];

const MOMENTS = [
  { id: "multi-millet-cereal", step: "01", title: "Sunlit millet mornings", text: "Whole-grain millet flakes paired with roasted nuts, seeds & dried fruits.", img: "images/multi-millet-cereal.webp?v=23" },
  { id: "idli-dosa-premix", step: "02", title: "Lentil-based classics", text: "No-rice idli & dosa batter rooted in familiar South Indian mornings.", img: "images/idli-dosa-premix.webp?v=23" },
  { id: "curry-almond-laddu", step: "03", title: "Naturally sweetened", text: "Curry leaves, almonds, and flax seeds held together with dates.", img: "images/curry-almond-laddu.webp?v=23" },
  { id: "sesame-almond-laddu", step: "04", title: "Nutty golden warmth", text: "Sesame seeds and almonds bringing traditional plant protein to snack time.", img: "images/sesame-almond-laddu.webp?v=23" },
  { id: "groundnut-chutney-premix", step: "05", title: "Chutney in seconds", text: "Roasted groundnut chutney premix — just add water and serve warm.", img: "images/groundnut-chutney-premix.webp?v=23" },
  { id: "sprouted-toor-dal", step: "06", title: "Semman heritage craft", text: "Naturally sprouted toor dal prepared with traditional red-soil processing.", img: "images/sprouted-toor-dal.webp?v=24" },
  { id: "moringa-sea-salt", step: "07", title: "Herbal botanicals", text: "Sea salt infused with moringa and kuppaimeni leaf extracts.", img: "images/moringa-sea-salt.webp?v=24" }
];

const FAQS = [
  {
    q: "How do I place an order?",
    a: "Add your chosen items and quantities to the Enquiry Bag, enter your name and city (optional), and tap 'Send on WhatsApp'. We'll reply personally on +91 73959 93690 or +91 93605 74386 with current pack sizes, live pricing, and delivery options."
  },
  {
    q: "Why aren't prices or pack weights shown on the website?",
    a: "Because our batches are thoughtfully made with natural farm-sourced ingredients, pack sizes and prices are confirmed directly when you enquire — so you always receive current availability and transparent pricing without guesswork."
  },
  {
    q: "Are your products free of refined sugar and artificial additives?",
    a: "Yes. Our core commitments are 100% all-natural ingredients, no refined sugar or refined flour, and no artificial additives. For example, our Multi-Millet Cereal states no added sugar on its label, and our Curry Leaves & Almonds Laddu uses dates for natural sweetness."
  },
  {
    q: "Where is AHARVANA based and is it FSSAI licensed?",
    a: "We are based at No. 33, Pillaiyar Koil Street, Thirunandhipuram, Pidaripet Post, Villupuram Taluk – 605651, Tamil Nadu, India. FSSAI Lic. No. 22425374000354."
  },
  {
    q: "What about allergens and preparation instructions?",
    a: "Several products contain nuts (almonds, groundnuts) and seeds (sesame, flax). Always check the product pack label for complete ingredients and allergen details, and ask us for pack-specific preparation notes when ordering."
  },
  {
    q: "Are these products medical treatments for diabetes or weight loss?",
    a: "No. While founder S. Hemamalini's personal health journey inspired AHARVANA's focus on minimally processed foods, our products are everyday wholesome foods — not medical treatments or guaranteed outcomes. Please consult your healthcare professional for medical advice."
  }
];

const COMPASS_STEPS = [
  {
    q: "When will you reach for it most?",
    opts: [
      { val: "breakfast", title: "Morning breakfasts", sub: "Warm idlis, dosas, or millet bowls" },
      { val: "snacks", title: "Tea-time & snacks", sub: "Wholesome bite-sized laddus" },
      { val: "pantry", title: "Daily cooking pantry", sub: "Dal, chutney premix & herbal salt" },
      { val: "any", title: "Surprise me", sub: "Balanced picks across the kitchen" }
    ]
  },
  {
    q: "How quick should preparation be?",
    opts: [
      { val: "ready", title: "Ready right away", sub: "Open, scoop, or sprinkle" },
      { val: "quick", title: "Just add water / milk", sub: "Ready in seconds to minutes" },
      { val: "cook", title: "Home-cooked ritual", sub: "Fresh batter or traditional dal" },
      { val: "any", title: "Either works", sub: "Show all textures" }
    ]
  },
  {
    q: "What ingredient note excites you?",
    opts: [
      { val: "nuts", title: "Nuts, seeds & dates", sub: "Rich nutty crunch & natural sweetness" },
      { val: "protein", title: "Lentils & pulses", sub: "Traditional plant protein staples" },
      { val: "botanical", title: "Herbs & botanicals", sub: "Curry leaf, moringa & kuppaimeni" },
      { val: "millet", title: "Whole grains & fibre", sub: "Millet flakes for everyday energy" }
    ]
  }
];

const BADGES = [
  { id: "compass", code: "01", title: "Compass explorer", desc: "Complete the Taste Compass matcher." },
  { id: "pantry", code: "02", title: "Pantry browser", desc: "Filter products or inspect a Quick-Look card." },
  { id: "story", code: "03", title: "Story reader", desc: "Visit S. Hemamalini's Founder Story." },
  { id: "bag", code: "04", title: "Enquiry builder", desc: "Add an item to your WhatsApp Enquiry Bag." }
];

/* LocalStorage helpers */
const readJSON = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const writeJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

let bag = readJSON("aharvana-bag-v1", []);
let unlocked = readJSON("aharvana-badges-v1", []);
let activeFilter = "all";
let activeSort = "featured";
let compassState = { step: 0, answers: {} };
let modalProductId = null;
let modalQty = 1;
let lastFocus = null;
let currentSlide = 0;

/* Utilities */
const $ = (s, ctx = document) => ctx.querySelector(s);
const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];
const byId = id => PRODUCTS.find(p => p.id === id);

function toast(msg) {
  const wrap = $("#toastWrap");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transform = "translateY(8px)"; el.style.transition = "all .25s ease"; setTimeout(() => el.remove(), 260); }, 2500);
}

function confettiBurst(x = window.innerWidth / 2, y = window.innerHeight * 0.45) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = $("#confettiLayer");
  const colors = ["#234c33", "#d7b86e", "#e94b35", "#f6bd45", "#477a52"];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement("i");
    s.className = "spark";
    const angle = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
    const dist = 60 + Math.random() * 90;
    s.style.left = x + "px";
    s.style.top = y + "px";
    s.style.background = colors[i % colors.length];
    s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
    s.style.setProperty("--dy", Math.sin(angle) * dist - 40 + "px");
    layer.appendChild(s);
    setTimeout(() => s.remove(), 1150);
  }
}

let achNext = 0;
const TA_BADGE_TITLES = {
  "Compass explorer": "சுவை வழிகாட்டி",
  "Pantry browser": "பொருட்கள் பார்வையாளர்",
  "Story reader": "கதை வாசகர்",
  "Enquiry builder": "ஆர்டர் தயாரிப்பாளர்"
};
function achievement(title) {
  const wait = Math.max(0, achNext - Date.now());
  achNext = Date.now() + wait + 3700;
  setTimeout(() => {
    const isTa = document.documentElement.classList.contains("lang-ta");
    const el = document.createElement("div");
    el.className = "ach";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.title = isTa ? "மூட கிளிக் செய்க" : "Click to dismiss";
    el.innerHTML = '<span class="ach-icon" aria-hidden="true"></span><span><b></b><span class="ach-sub"></span></span>';
    el.querySelector("b").textContent = isTa ? "சாதனை திறக்கப்பட்டது!" : "Achievement unlocked!";
    el.querySelector(".ach-sub").textContent = (isTa && TA_BADGE_TITLES[title]) || title;
    const dismiss = () => {
      if (el.classList.contains("is-dismissing")) return;
      el.classList.add("is-dismissing");
      setTimeout(() => el.remove(), 230);
    };
    el.addEventListener("click", dismiss);
    document.body.appendChild(el);
    setTimeout(dismiss, 3450);
  }, wait);
}

function unlockBadge(id) {
  if (unlocked.includes(id)) return;
  unlocked.push(id);
  writeJSON("aharvana-badges-v1", unlocked);
  window.AharvanaSounds?.play?.("badge");
  updateBadgeUI();
  const b = BADGES.find(x => x.id === id);
  if (b) {
    achievement(b.title);
  }
}

function updateBadgeUI() {
  $("#badgeCountNav").textContent = `${unlocked.length}/${BADGES.length}`;
  const list = $("#passportList");
  if (!list) return;
  list.innerHTML = BADGES.map(b => {
    const done = unlocked.includes(b.id);
    return `<div class="passport-item ${done ? "unlocked" : ""}">
      <span class="p-badge">${done ? "✓" : b.code}</span>
      <div><strong>${b.title}</strong><small>${b.desc}</small></div>
    </div>`;
  }).join("");
}

/* Always use AHARVANA's signature Heritage Forest theme */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", "heritage");
  try { localStorage.removeItem("aharvana-theme"); } catch {}
  $("#metaThemeColor").setAttribute("content", "#173a27");
}

/* Bag / Enquiry List */
function saveBag() {
  writeJSON("aharvana-bag-v1", bag);
  const total = bag.reduce((s, x) => s + x.qty, 0);
  $("#bagCountNav").textContent = total;
  $("#bagFabCount").textContent = total;
  $("#mobileBagCount").textContent = total;
  $("#bagFabText").textContent = total ? `${total} item${total > 1 ? "s" : ""}` : "Enquiry bag";
  const strip = $("#liveBagStrip");
  if (strip) {
    strip.hidden = total === 0;
    $("#liveBagSummary").textContent = `${total} item${total > 1 ? "s" : ""} in your enquiry bag`;
  }
  renderProducts();
  renderBagDrawer();
}

function addToBag(id, qty = 1, opts = {}) {
  const p = byId(id);
  if (!p) return;
  const hit = bag.find(x => x.id === id);
  if (hit) hit.qty = Math.min(20, hit.qty + qty);
  else bag.push({ id, qty });
  saveBag();
  unlockBadge("bag");
  if (!opts.silent) toast(`Added ${qty} × ${p.name} to enquiry bag`);
}

function updateBagQty(id, delta) {
  const hit = bag.find(x => x.id === id);
  if (!hit) return;
  hit.qty += delta;
  if (hit.qty <= 0) bag = bag.filter(x => x.id !== id);
  saveBag();
}

function getEnquiryRef() {
  let ref = sessionStorage.getItem("aharvana-inq-ref");
  if (!ref) {
    ref = `AHV-${Math.floor(1000 + Math.random() * 9000)}`;
    try { sessionStorage.setItem("aharvana-inq-ref", ref); } catch {}
  }
  return ref;
}

function buildWhatsAppMessage() {
  const name = ($("#inqName")?.value || "").trim();
  const city = ($("#inqCity")?.value || "").trim();
  const mode = ($("#inqMode")?.value || "Home delivery");
  const slot = ($("#inqSlot")?.value || "Anytime");
  const note = ($("#inqNote")?.value || "").trim();
  const totalQty = bag.reduce((s, x) => s + x.qty, 0);
  const dateStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const ref = getEnquiryRef();

  const lines = [
    `🌿 *AHARVANA — Order Enquiry*`,
    `_Ref: ${ref}  •  ${dateStr}_`,
    `━━━━━━━━━━━━━━━━━━━━`,
    `Vanakkam! I'd love to enquire about these wholesome staples:`,
    ``
  ];
  bag.forEach((item, i) => {
    const p = byId(item.id);
    if (p) lines.push(`${i + 1}. *${p.name}* — *Qty: ${item.qty}*`);
  });
  lines.push(``);
  lines.push(`📦 *Total items:* ${totalQty} pack${totalQty > 1 ? "s" : ""} (${bag.length} ${bag.length > 1 ? "varieties" : "variety"})`);
  lines.push(`🚚 *Order type:* ${mode}`);
  lines.push(`🕒 *Best time to reply:* ${slot}`);
  lines.push(`━━━━━━━━━━━━━━━━━━━━`);
  if (name) lines.push(`👤 *Name:* ${name}`);
  if (city) lines.push(`📍 *City / Pincode:* ${city}`);
  if (note) lines.push(`📝 *Note:* ${note}`);
  lines.push(``);
  lines.push(`Could you please share:`);
  lines.push(`• Current pack sizes & live prices`);
  lines.push(`• Availability & delivery timeline`);
  lines.push(`• Allergen / preparation details`);
  lines.push(``);
  lines.push(`Thank you! 🙏`);
  return lines.join("\n");
}

function renderBagDrawer() {
  const body = $("#bagBody");
  if (!bag.length) {
    body.innerHTML = `<div class="bag-empty">
      <strong>Your enquiry bag is empty.</strong>
      <p>Add any AHARVANA staple to build a neat WhatsApp or phone enquiry list — no payment required online.</p>
      <button type="button" class="btn btn-primary btn-sm" id="bagBrowseBtn">Explore the pantry</button>
    </div>`;
    $("#bagBrowseBtn")?.addEventListener("click", () => { closeAllOverlays(); $("#products").scrollIntoView(); });
    return;
  }

  const prevProfile = readJSON("aharvana-profile-v1", {});
  const prevName = $("#inqName")?.value || prevProfile.name || "";
  const prevCity = $("#inqCity")?.value || prevProfile.city || "";
  const prevMode = $("#inqMode")?.value || prevProfile.mode || "Home delivery";
  const prevSlot = $("#inqSlot")?.value || prevProfile.slot || "Anytime";
  const prevNote = $("#inqNote")?.value || "";
  const prevPhone = $("#inqPhone")?.value || "0";

  body.innerHTML = `
    <div id="bagItems">
      ${bag.map(item => {
        const p = byId(item.id);
        if (!p) return "";
        return `<div class="bag-item">
          <img src="${p.image}" alt="${p.name}" />
          <div class="bag-item-info">
            <strong>${p.name}</strong>
            <small>${p.categoryLabel} &middot; Ask for pack price</small>
          </div>
          <div class="stepper">
            <button type="button" data-bag-dec="${p.id}" aria-label="Remove one">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" data-bag-inc="${p.id}" aria-label="Add one">+</button>
          </div>
        </div>`;
      }).join("")}
    </div>
    <div class="bag-form">
      <label>Your name (optional)<input type="text" id="inqName" value="${prevName.replace(/"/g, "&quot;")}" placeholder="e.g. Priya" /></label>
      <label>City / Area &amp; Pincode (optional)<input type="text" id="inqCity" value="${prevCity.replace(/"/g, "&quot;")}" placeholder="e.g. Villupuram 605651" /></label>
      <label>Order type
        <select id="inqMode">
          <option ${prevMode === "Home delivery" ? "selected" : ""}>Home delivery</option>
          <option ${prevMode === "Self pickup (Villupuram)" ? "selected" : ""}>Self pickup (Villupuram)</option>
          <option ${prevMode === "Bulk / Gifting enquiry" ? "selected" : ""}>Bulk / Gifting enquiry</option>
        </select>
      </label>
      <label>Preferred callback / reply time
        <select id="inqSlot">
          <option ${prevSlot === "Anytime" ? "selected" : ""}>Anytime</option>
          <option ${prevSlot === "Morning (9 AM – 12 PM)" ? "selected" : ""}>Morning (9 AM – 12 PM)</option>
          <option ${prevSlot === "Afternoon (12 PM – 5 PM)" ? "selected" : ""}>Afternoon (12 PM – 5 PM)</option>
          <option ${prevSlot === "Evening (5 PM – 8 PM)" ? "selected" : ""}>Evening (5 PM – 8 PM)</option>
        </select>
      </label>
      <label>Preferred WhatsApp number
        <select id="inqPhone">
          <option value="0" ${prevPhone === "0" ? "selected" : ""}>+91 73959 93690</option>
          <option value="1" ${prevPhone === "1" ? "selected" : ""}>+91 93605 74386</option>
        </select>
      </label>
      <label>Note / pack-size preference (optional)<textarea id="inqNote" rows="2" placeholder="Ask about pack weights, prep notes, allergens...">${prevNote}</textarea></label>
      <div class="msg-preview" id="waPreview"></div>
      <a class="btn btn-primary" id="waSendLink" target="_blank" rel="noopener noreferrer">Send enquiry on WhatsApp</a>
      <button type="button" class="btn btn-outline btn-sm" id="copyWaBtn">Copy message text</button>
      <button type="button" class="btn btn-outline btn-sm" id="clearBagBtn">Clear bag</button>
    </div>
  `;

  const syncPreview = () => {
    const msg = buildWhatsAppMessage();
    const idx = Number($("#inqPhone").value || 0);
    $("#waPreview").textContent = msg;
    $("#waSendLink").href = `https://wa.me/${BRAND.waNumbers[idx]}?text=${encodeURIComponent(msg)}`;
    writeJSON("aharvana-profile-v1", {
      name: $("#inqName").value.trim(),
      city: $("#inqCity").value.trim(),
      mode: $("#inqMode").value,
      slot: $("#inqSlot").value
    });
  };
  ["inqName", "inqCity", "inqMode", "inqSlot", "inqNote", "inqPhone"].forEach(id => {
    const el = $("#" + id);
    el.addEventListener("input", syncPreview);
    if (el.tagName === "SELECT") el.addEventListener("change", syncPreview);
  });
  syncPreview();

  $$("[data-bag-inc]", body).forEach(b => b.addEventListener("click", () => updateBagQty(b.dataset.bagInc, 1)));
  $$("[data-bag-dec]", body).forEach(b => b.addEventListener("click", () => updateBagQty(b.dataset.bagDec, -1)));
  $("#copyWaBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(buildWhatsAppMessage()); toast("Enquiry message copied!"); }
    catch { toast("Copy not supported — select the preview text."); }
  });
  $("#clearBagBtn").addEventListener("click", () => { bag = []; saveBag(); toast("Enquiry bag cleared"); });
}

/* Render Catalogue */
function renderProducts() {
  const grid = $("#productGrid");
  let list = PRODUCTS.filter(p => activeFilter === "all" || p.category === activeFilter);
  if (activeSort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
  else if (activeSort === "quick") list = [...list].sort((a, b) => a.prepMins - b.prepMins);

  $("#productCount").textContent = `${list.length} product${list.length !== 1 ? "s" : ""}`;
  grid.innerHTML = list.map((p, i) => {
    const qtyInBag = bag.find(x => x.id === p.id)?.qty || 0;
    return `
    <article class="product-card" style="--stagger:${(i % 4) * 45}ms">
      <div class="product-photo" data-cursor="photo" data-open-product="${p.id}">
        <img src="${p.image}" alt="${p.name}" decoding="sync" />
        <span class="product-badge">${p.badge}</span>
        ${qtyInBag ? `<span class="product-in-bag">In bag: ${qtyInBag}</span>` : ""}
      </div>
      <div class="product-body">
        <span class="product-kicker">${p.categoryLabel}</span>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.shortDesc}</p>
        <div class="product-price-hint">${p.prep} &middot; Ask for pack price</div>
        <div class="product-actions">
          <button type="button" class="btn btn-outline btn-sm" data-open-product="${p.id}">Details</button>
          <button type="button" class="btn btn-primary btn-sm" data-add="${p.id}" data-cursor="action">+ Add</button>
        </div>
      </div>
    </article>
  `;
  }).join("") + (activeFilter === "all" ? `
    <article class="coming-soon-card" style="padding:0;overflow:hidden;border-style:solid;justify-content:flex-start;">
      <img src="images/pantry-assortment.webp?v=24" alt="Whole grains, pulses, nuts and dates assortment" style="width:100%;aspect-ratio:4/3;object-fit:cover;" decoding="sync" />
      <div style="padding:18px 18px 20px;display:flex;flex-direction:column;align-items:center;flex:1;">
        <span>In the kitchen</span>
        <h3>More products coming soon</h3>
        <p style="flex:1;">We're thoughtfully preparing more traditional whole-food staples. Ask us what's fresh next.</p>
        <a href="#contact" class="btn btn-outline btn-sm">Speak with us</a>
      </div>
    </article>
  ` : "");

  $$("[data-add]", grid).forEach(b => b.addEventListener("click", () => addToBag(b.dataset.add, 1)));
  $$("[data-open-product]", grid).forEach(b => b.addEventListener("click", () => openProductModal(b.dataset.openProduct)));

  // Staggered curtain reveal + subtle 3D tilt on hover
  const cardObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add("card-in"); cardObs.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  const finePtr = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  $$(".product-card", grid).forEach(card => {
    cardObs.observe(card);
    if (finePtr && !reduced) {
      card.addEventListener("pointermove", e => {
        const r = card.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty("--mx", `${px}%`);
        card.style.setProperty("--my", `${py}%`);
        const ax = (e.clientX - r.left) / r.width - 0.5;
        const ay = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) translateY(-6px) rotateY(${ax * 7}deg) rotateX(${-ay * 6}deg)`;
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    }
  });
}

/* Flavour Stage Scroll-Linked Falling Ingredients (REAL studio-lit photographic cutouts!) */
const STAGE_INGREDIENTS = [
  // 0: Millet / Muesli — real toasted millet flakes & roasted almond halves tumbling into the bowl
  [
    { x: "20%", y: "4%",  s: 52, rot: -22, dy: 96,  dx: 16,  spin: 78,   dur: 4.8, img: "images/ing-flake-1.webp?v=24" },
    { x: "38%", y: "-2%", s: 46, rot: 16,  dy: 112, dx: -10, spin: -96,  dur: 5.4, img: "images/ing-almond-1.webp?v=24" },
    { x: "66%", y: "2%",  s: 54, rot: -14, dy: 100, dx: -16, spin: 88,   dur: 4.6, img: "images/ing-flake-2.webp?v=24" },
    { x: "82%", y: "18%", s: 40, rot: 32,  dy: 88,  dx: -18, spin: 112,  dur: 5.2, img: "images/ing-almond-2.webp?v=24" },
    { x: "12%", y: "26%", s: 44, rot: -38, dy: 80,  dx: 18,  spin: -82,  dur: 5.0, img: "images/ing-flake-2.webp?v=24" },
    { x: "88%", y: "42%", s: 34, rot: 12,  dy: 72,  dx: -12, spin: 124,  dur: 4.4, img: "images/ing-almond-3.webp?v=24" },
    { x: "29%", y: "16%", s: 36, rot: 18,  dy: 108, dx: 8,   spin: -118, dur: 4.3, img: "images/ing-almond-3.webp?v=24" },
    { x: "75%", y: "10%", s: 42, rot: -20, dy: 92,  dx: -10, spin: 72,   dur: 5.6, img: "images/ing-flake-1.webp?v=24" }
  ],
  // 1: Idli & Dosa — soft rising steam wisps + real dewy emerald curry leaves & roasted flakes
  [
    { x: "55%", y: "26%", s: 58, rot: 0,   dy: -36, dx: 8,   spin: 6,   dur: 4.1, type: "steam", cls: "steam" },
    { x: "66%", y: "22%", s: 50, rot: 6,   dy: -42, dx: -6,  spin: -8,  dur: 4.8, type: "steam", cls: "steam" },
    { x: "74%", y: "28%", s: 44, rot: -4,  dy: -34, dx: 10,  spin: 10,  dur: 3.9, type: "steam", cls: "steam" },
    { x: "22%", y: "8%",  s: 58, rot: -24, dy: 82,  dx: 18,  spin: 48,  dur: 5.2, img: "images/ing-leaf-1.webp?v=24" },
    { x: "78%", y: "6%",  s: 54, rot: 26,  dy: 74,  dx: -16, spin: -56, dur: 5.6, img: "images/ing-leaf-2.webp?v=24" },
    { x: "14%", y: "34%", s: 46, rot: -32, dy: 68,  dx: 16,  spin: -64, dur: 5.0, img: "images/ing-leaf-2.webp?v=24" },
    { x: "86%", y: "34%", s: 48, rot: 22,  dy: 70,  dx: -14, spin: 58,  dur: 4.5, img: "images/ing-leaf-1.webp?v=24" }
  ],
  // 2: Dates Laddu — real glossy broken laddu crumb, roasted almond chunks & dewy curry leaves
  [
    { x: "22%", y: "4%",  s: 48, rot: -22, dy: 102, dx: 16,  spin: -88, dur: 5.1, img: "images/ing-almond-1.webp?v=24" },
    { x: "76%", y: "4%",  s: 46, rot: 24,  dy: 106, dx: -16, spin: 96,  dur: 4.9, img: "images/ing-almond-2.webp?v=24" },
    { x: "16%", y: "24%", s: 54, rot: -28, dy: 84,  dx: 18,  spin: 52,  dur: 5.5, img: "images/ing-leaf-1.webp?v=24" },
    { x: "84%", y: "22%", s: 52, rot: 28,  dy: 84,  dx: -18, spin: -60, dur: 5.3, img: "images/ing-leaf-2.webp?v=24" },
    { x: "30%", y: "14%", s: 38, rot: 20,  dy: 108, dx: 12,  spin: -110, dur: 4.5, img: "images/ing-almond-3.webp?v=24" },
    { x: "68%", y: "16%", s: 40, rot: -16, dy: 100, dx: -10, spin: 102, dur: 4.6, img: "images/ing-almond-3.webp?v=24" },
    { x: "86%", y: "42%", s: 64, rot: 14,  dy: 74,  dx: -14, spin: 64,  dur: 5.4, img: "images/ing-laddu-half.webp?v=24" },
    { x: "14%", y: "44%", s: 38, rot: -14, dy: 70,  dx: 14,  spin: -92, dur: 4.4, img: "images/ing-almond-2.webp?v=24" }
  ]
];

function ingMarkup(it) {
  if (it.img) return `<img src="${it.img}" alt="" decoding="sync" loading="eager" />`;
  if (it.type === "steam") {
    return `<svg viewBox="0 0 48 64" fill="none"><path d="M24 60c-9-11 9-20 0-32s9-16 2-24" stroke="#ffffff" stroke-width="9" stroke-linecap="round" opacity=".78"/></svg>`;
  }
  return "";
}

let stageIngNodes = [];
function renderStageIngredients(idx) {
  const wrap = $("#stageIngredients");
  if (!wrap) return;
  const list = STAGE_INGREDIENTS[idx] || [];
  wrap.classList.add("swapping");
  setTimeout(() => {
    wrap.innerHTML = list.map((it, i) => `
      <span class="ing-piece ${it.cls || ""}" style="--ix:${it.x};--iy:${it.y};--is:${it.s}px;--idur:${it.dur}s;--idelay:${(-i * 0.45).toFixed(2)}s;" data-dy="${it.dy}" data-dx="${it.dx}" data-rot="${it.rot}" data-spin="${it.spin}">
        ${ingMarkup(it)}
      </span>
    `).join("");
    stageIngNodes = $$(".ing-piece", wrap);
    wrap.classList.remove("swapping");
  }, 190);
}

/* Flavour Stage Slider (smooth directional slide transition) */
let stageSwapTimer = null;
function setSlide(idx, dirOverride) {
  const next = (idx + FLAVOUR_SLIDES.length) % FLAVOUR_SLIDES.length;
  const dir = dirOverride ?? (next > currentSlide ? 1 : next < currentSlide ? -1 : 1);
  if (next === currentSlide && dirOverride === undefined) return;
  currentSlide = next;
  const s = FLAVOUR_SLIDES[currentSlide];
  const p = byId(s.id);
  const stage = $("#flavour-stage");
  const copy = $(".stage-copy", stage);
  const ghost = $("#stageGhost");
  const img = $("#stageImg");
  stage.dataset.mood = s.mood;
  clearTimeout(stageSwapTimer);
  const outCls = dir >= 0 ? "slide-out-next" : "slide-out-prev";
  const copyCls = dir >= 0 ? "swapping-next" : "swapping-prev";
  img.classList.remove("slide-out-next", "slide-out-prev");
  copy?.classList.remove("swapping-next", "swapping-prev");
  img.classList.add(outCls);
  copy?.classList.add(copyCls);
  if (ghost) ghost.style.opacity = "0";
  renderStageIngredients(currentSlide);
  stageSwapTimer = setTimeout(() => {
    if (ghost) ghost.textContent = s.ghost;
    if ($("#stageSlideNum")) $("#stageSlideNum").textContent = s.num;
    if ($("#stageMicro")) $("#stageMicro").textContent = s.micro;
    $("#stageTitle").innerHTML = s.title;
    $("#stageDesc").textContent = s.desc;
    $("#stageCategory").textContent = s.cat;
    $("#stageHighlight").textContent = s.highlight;
    img.src = s.cutout || p.image;
    img.alt = p.name;
    window.AharvanaExtras?.applySlideLang?.(currentSlide);
    img.classList.remove("slide-out-next", "slide-out-prev");
    copy?.classList.remove("swapping-next", "swapping-prev");
    if (ghost) ghost.style.opacity = "1";
  }, 320);
  $$(".stage-thumb").forEach((t, i) => {
    t.classList.toggle("active", i === currentSlide);
    t.setAttribute("aria-selected", String(i === currentSlide));
  });
}

/* Sticky Scroll-Driven Craft Moments Arc */
let momentsCtrl = null;
function renderMoments() {
  const section = $("#craft-moments");
  const track = $("#momentsTrack");
  const bgWord = $("#momentsBgWord");
  const progressBar = $("#arcProgress");
  const counterEl = $("#arcCounter");

  track.innerHTML = MOMENTS.map(m => `
    <button type="button" class="moment-card" data-cursor="photo" data-open-product="${m.id}" aria-label="View ${m.title}">
      <img src="${m.img}" alt="${m.title}" decoding="sync" />
      <span class="moment-scrim" aria-hidden="true"></span>
      <span class="moment-top-tag">${m.step} / 0${MOMENTS.length} &middot; The Craft</span>
      <div class="moment-overlay">
        <h3>${m.title}</h3>
        <span class="moment-arrow" aria-hidden="true">&#8599;</span>
      </div>
    </button>
  `).join("");

  const cards = $$(".moment-card", track);
  cards.forEach(c => c.addEventListener("click", () => openProductModal(c.dataset.openProduct)));

  const isDesktopSticky = () =>
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let smoothPct = 0;
  let activeIdx = -1;
  let cachedCardW = 278;
  let cachedTopAbs = 0;
  let cachedTravel = 1;

  const measureMoments = () => {
    const sr = section.getBoundingClientRect();
    const navH = window.innerWidth <= 680 ? 60 : 76;
    cachedTopAbs = window.scrollY + sr.top - navH;
    cachedTravel = Math.max(1, section.offsetHeight - (window.innerHeight - navH));
    const isPhone = window.innerWidth <= 768;
    cachedCardW = cards[0]?.offsetWidth || (isPhone ? Math.round(window.innerWidth * 0.62) : 278);
  };
  const getScrollRange = () => ({ topAbs: cachedTopAbs, travel: cachedTravel });

  const applyArc = (pct) => {
    const vw = window.innerWidth;
    const isPhone = vw <= 768;
    const cardW = cachedCardW;
    const gap = isPhone ? 14 : 24;
    const totalW = cards.length * cardW + (cards.length - 1) * gap;
    const startX = vw / 2 - cardW / 2;
    const endX = vw / 2 - totalW + cardW / 2;
    const x = startX + (endX - startX) * pct;
    track.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0)`;

    if (bgWord) {
      bgWord.style.transform = `translate3d(calc(-50% + ${((0.5 - pct) * (isPhone ? 130 : 260)).toFixed(1)}px), -50%, 0)`;
    }

    const idxFloat = pct * (cards.length - 1);
    const nearest = Math.min(cards.length - 1, Math.max(0, Math.round(idxFloat)));
    progressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, pct)).toFixed(4)})`;
    if (nearest !== activeIdx) {
      activeIdx = nearest;
      counterEl.textContent = `${String(nearest + 1).padStart(2, "0")} / 0${cards.length}`;
      const nameEl = $("#arcCurrentName");
      if (nameEl && MOMENTS[nearest]) nameEl.textContent = MOMENTS[nearest].title;
      cards.forEach((c, i) => c.classList.toggle("is-active", i === nearest));
    }

    cards.forEach((card, i) => {
      const dist = i - idxFloat;
      const clamped = Math.max(-2.6, Math.min(2.6, dist));
      const archY = Math.pow(clamped, 2) * (isPhone ? 13 : 20);
      const rot = clamped * (isPhone ? 3.8 : 4.8);
      const sc = (isPhone ? 1.04 : 1.07) - Math.min(0.14, Math.abs(clamped) * 0.065);
      const op = Math.max(0.55, 1 - Math.abs(clamped) * 0.16);
      card.style.transform = `translate3d(0, ${archY.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
      card.style.opacity = op.toFixed(3);
    });
  };

  measureMoments();
  applyArc(0);
  let momPrev = performance.now();
  momentsCtrl = {
    measure: measureMoments,
    tick: (sy) => {
      if (!isDesktopSticky()) return false;
      const vh = window.innerHeight;
      if (sy + vh < cachedTopAbs - 260 || sy > cachedTopAbs + cachedTravel + vh + 260) { momPrev = performance.now(); return false; }
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - momPrev) * 0.001));
      momPrev = now;
      const targetPct = Math.min(1, Math.max(0, (sy - cachedTopAbs) / cachedTravel));
      smoothPct += (targetPct - smoothPct) * (1 - Math.exp(-dt * 9.6));
      if (Math.abs(targetPct - smoothPct) < 0.0008) {
        if (smoothPct === targetPct) return false;
        smoothPct = targetPct;
      }
      applyArc(smoothPct);
      return Math.abs(targetPct - smoothPct) >= 0.0008;
    },
    jumpTo: (idx) => {
      const clamped = Math.max(0, Math.min(cards.length - 1, idx));
      if (!isDesktopSticky()) {
        cards[clamped]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        return;
      }
      measureMoments();
      const { topAbs, travel } = getScrollRange();
      const targetY = topAbs + (clamped / (cards.length - 1)) * travel;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  // Mobile horizontal fallback counter sync
  const wrap = $(".moments-track-wrap", section);
  wrap?.addEventListener("scroll", () => {
    if (isDesktopSticky()) return;
    const max = Math.max(1, wrap.scrollWidth - wrap.clientWidth);
    const pct = Math.min(1, Math.max(0, wrap.scrollLeft / max));
    const idx = Math.min(cards.length, Math.max(1, Math.round(pct * (cards.length - 1)) + 1));
    progressBar.style.width = `${(pct * 100).toFixed(1)}%`;
    counterEl.textContent = `${String(idx).padStart(2, "0")} / 0${cards.length}`;
    const nameEl = $("#arcCurrentName");
    if (nameEl && MOMENTS[idx - 1]) nameEl.textContent = MOMENTS[idx - 1].title;
  }, { passive: true });

  $("#arcPrev").addEventListener("click", () => momentsCtrl.jumpTo(activeIdx - 1));
  $("#arcNext").addEventListener("click", () => momentsCtrl.jumpTo(activeIdx + 1));
  window.addEventListener("resize", () => { if (isDesktopSticky()) applyArc(smoothPct); }, { passive: true });
  if (isDesktopSticky()) applyArc(0);
}

/* Taste Compass Interactive Matcher */
function kickCompassBlob() {
  const blob = $(".compass-blob");
  if (!blob) return;
  blob.classList.add("kick");
  setTimeout(() => blob.classList.remove("kick"), 380);
}

function renderCompass() {
  const body = $("#compassBody");
  $$(".step-pill").forEach((p, i) => p.classList.toggle("active", i === compassState.step || compassState.step === 3));

  if (compassState.step < 3) {
    const cur = COMPASS_STEPS[compassState.step];
    body.innerHTML = `<div class="compass-step-anim">
      <h3 class="compass-q">${cur.q}</h3>
      <div class="compass-opts">
        ${cur.opts.map(o => `<button type="button" class="opt-btn" data-ans="${o.val}"><strong>${o.title}</strong><small>${o.sub}</small></button>`).join("")}
      </div>
      ${compassState.step > 0 ? `<button type="button" class="btn btn-outline btn-sm" id="compassBack">&larr; Back</button>` : ""}
    </div>`;
    $$("[data-ans]", body).forEach(btn => btn.addEventListener("click", () => {
      compassState.answers[compassState.step] = btn.dataset.ans;
      compassState.step++;
      kickCompassBlob();
      renderCompass();
      if (compassState.step === 3) unlockBadge("compass");
    }));
    $("#compassBack")?.addEventListener("click", () => { compassState.step--; kickCompassBlob(); renderCompass(); });
    return;
  }

  const a = compassState.answers;
  const scored = PRODUCTS.map(p => {
    let score = 0;
    if (a[0] === "any" || p.category === a[0]) score += 3;
    if (a[1] === "ready" && p.prepMins === 0) score += 2;
    if (a[1] === "quick" && p.prepMins > 0 && p.prepMins <= 5) score += 2;
    if (a[1] === "cook" && p.prepMins >= 15) score += 2;
    if (p.tags.includes(a[2])) score += 3;
    return { p, score };
  }).sort((x, y) => y.score - x.score).slice(0, 3);

  const archetype = a[0] === "breakfast" ? "The Steady Morning Ritualist"
    : a[0] === "snacks" ? "The Mindful Snacker"
    : a[0] === "pantry" ? "The Traditional Pantry Builder"
    : "The Balanced All-Rounder";

  showCompassMatches(archetype, scored.map(x => x.p));
}

function showCompassMatches(archetype, matches) {
  const body = $("#compassBody");
  body.innerHTML = `<div class="compass-step-anim">
    <div class="compass-result">
      <span class="compass-archetype">${archetype}</span>
      <h3 class="compass-q" style="margin-bottom:4px">Your matched staples</h3>
      <div class="compass-matches">
        ${matches.map(p => `
          <div class="match-mini">
            <img src="${p.image}" alt="${p.name}" />
            <div>
              <strong>${p.name}</strong>
              <button type="button" data-compass-add="${p.id}">+ Add to bag</button>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
    <button type="button" class="btn btn-primary btn-sm" id="compassAddAll">Add all matches</button>
    <button type="button" class="btn btn-outline btn-sm" id="compassRestart">Retake Taste Compass</button>
  </div>`;
  $$("[data-compass-add]", body).forEach(b => b.addEventListener("click", () => addToBag(b.dataset.compassAdd, 1)));
  $("#compassAddAll")?.addEventListener("click", () => {
    matches.forEach(p => {
      const hit = bag.find(x => x.id === p.id);
      if (hit) hit.qty = Math.min(20, hit.qty + 1);
      else bag.push({ id: p.id, qty: 1 });
    });
    saveBag();
    unlockBadge("bag");
    confettiBurst();
    toast(`Added ${matches.length} matched staples to your bag!`);
  });
  $("#compassRestart").addEventListener("click", () => { compassState = { step: 0, answers: {} }; kickCompassBlob(); renderCompass(); });
}

/* FAQ Accordion */
function renderFAQs() {
  const list = $("#faqList");
  list.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item ${i === 0 ? "open" : ""}">
      <button type="button" class="faq-q" aria-expanded="${i === 0}">
        <span>${f.q}</span>
        <span class="faq-icon" aria-hidden="true">+</span>
      </button>
      <div class="faq-a" style="${i === 0 ? "max-height:240px" : ""}"><p>${f.a}</p></div>
    </div>
  `).join("");
  $$(".faq-q", list).forEach(btn => btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains("open");
    $$(".faq-item", list).forEach(it => {
      it.classList.remove("open");
      $(".faq-q", it).setAttribute("aria-expanded", "false");
      $(".faq-a", it).style.maxHeight = "0";
    });
    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      $(".faq-a", item).style.maxHeight = $(".faq-a p", item).scrollHeight + 24 + "px";
    }
  }));
}

/* Overlays */
function openOverlay(id) {
  lastFocus = document.activeElement;
  closeAllOverlays(false);
  const fol = $(".cursor-follower");
  const lbl = $(".cursor-label");
  if (fol) fol.dataset.kind = "";
  document.body.classList.remove("cursor-hide-dot");
  if (lbl) lbl.textContent = "";
  $("#backdrop").hidden = false;
  $(id).hidden = false;
  document.body.classList.toggle("vana-open", id === "#vanaDrawer");
  document.body.style.overflow = "hidden";
}

function closeAllOverlays(restore = true) {
  $("#backdrop").hidden = true;
  $$(".modal, .drawer").forEach(el => { el.hidden = true; });
  $("#quickPopover").hidden = true;
  $("#quickFab").setAttribute("aria-expanded", "false");
  document.body.classList.remove("vana-open");
  document.body.style.overflow = "";
  if (restore && lastFocus?.focus) lastFocus.focus();
}

function openProductModal(id) {
  const p = byId(id);
  if (!p) return;
  modalProductId = id;
  modalQty = 1;
  $("#pmImg").src = p.image;
  $("#pmImg").alt = p.name;
  $("#pmCat").textContent = p.categoryLabel;
  $("#pmTitle").textContent = p.name;
  $("#pmDesc").textContent = p.desc;
  $("#pmBullets").innerHTML = p.bullets.map(b => `<li>${b}</li>`).join("");
  $("#pmPrep").textContent = `${p.badge} • ${p.prep}`;
  $("#pmQty").textContent = "1";
  unlockBadge("pantry");
  window.AharvanaExtras?.renderPrepStrip(p.id);
  openOverlay("#productModal");
}

/* Vana Rule-Based Pantry Guide */
function vanaReply(raw) {
  const q = raw.toLowerCase();
  if (/bag|cart|list|enquiry/.test(q)) {
    if (!bag.length) return "Your enquiry bag is empty right now. Tap '+ Add' on any product to start building a WhatsApp enquiry!";
    return `You have ${bag.map(i => `${i.qty} × ${byId(i.id)?.name}`).join(", ")} in your bag. Open your Bag to send it straight on WhatsApp.`;
  }
  if (/order|price|cost|buy|ship|deliver|whatsapp|phone|call/.test(q)) {
    return `We take orders personally via WhatsApp or phone so you always get live pricing and pack weights. Reach us at ${BRAND.phones[0]} or ${BRAND.phones[1]} — or use the Enquiry Bag!`;
  }
  if (/fssai|licen|address|where|location|villupuram/.test(q)) {
    return `AHARVANA is FSSAI licensed (Lic. No. ${BRAND.fssai}) and located at ${BRAND.address}`;
  }
  if (/story|founder|hema|who|mission/.test(q)) {
    return `AHARVANA was founded by ${BRAND.founder} after losing close family members to diabetes and cardiac complications and receiving her own prediabetes diagnosis — turning personal loss into a mission for natural, everyday South Indian food.`;
  }
  if (/sweet|date|sugar|laddu/.test(q)) {
    return "For naturally sweet options, try our Curry Leaves & Almonds Laddu (dates-sweetened with flax seeds) or Sesame & Almonds Laddu — both crafted with zero refined sugar.";
  }
  if (/breakfast|morning|idli|dosa|millet|cereal/.test(q)) {
    return "For mornings, try our Multi-Millet Cereal (no added sugar, loaded with nuts & seeds) or our No Rice Idli & Dosa Premix Powder (lentil-based batter). Pair idlis with Groundnut Chutney Premix!";
  }
  if (/salt|moringa|kuppaimeni|dal|semman|chutney/.test(q)) {
    return "Our Pantry Essentials include Groundnut Chutney Premix (just add water), Red Soil (Semman) Sprouted Toor Dal, and Moringa & Kuppaimeni Infused Sea Salt.";
  }
  return "I can help with breakfast ideas, naturally sweet laddus, pantry staples, FSSAI & Villupuram address details, ordering on WhatsApp, or checking your bag!";
}

function appendVanaMsg(content, who) {
  const log = $("#vanaLog");
  const d = document.createElement("div");
  d.className = `vana-msg ${who}`;
  const data = typeof content === "string" ? { text: content } : content;

  if (who === "bot" && data.thought) {
    const th = document.createElement("div");
    th.className = "vana-thought";
    th.innerHTML = `<i></i><span></span>`;
    $("span", th).textContent = data.thought;
    d.appendChild(th);
  }

  const textEl = document.createElement("div");
  // Safe minimal bold (**text**) rendering without raw HTML injection
  const parts = String(data.text || "").split(/\*\*(.+?)\*\*/g);
  parts.forEach((part, idx) => {
    if (idx % 2 === 1) {
      const strong = document.createElement("strong");
      strong.textContent = part;
      textEl.appendChild(strong);
    } else {
      textEl.appendChild(document.createTextNode(part));
    }
  });
  d.appendChild(textEl);

  if (Array.isArray(data.cards) && data.cards.length) {
    const cardsWrap = document.createElement("div");
    cardsWrap.className = "vana-cards";
    data.cards.forEach(p => {
      if (!p) return;
      const card = document.createElement("div");
      card.className = "vana-card";
      card.innerHTML = `<img src="${p.image}" alt="${p.name}" />
        <div class="vana-card-meta"><strong>${p.name}</strong><small>${p.badge} &middot; ${p.prep}</small></div>
        <div class="vana-card-btns">
          <button type="button" class="ghost" data-vc-detail="${p.id}">View</button>
          <button type="button" data-vc-add="${p.id}">+ Add</button>
        </div>`;
      cardsWrap.appendChild(card);
    });
    d.appendChild(cardsWrap);
    $$("[data-vc-add]", cardsWrap).forEach(b => b.addEventListener("click", () => addToBag(b.dataset.vcAdd, 1)));
    $$("[data-vc-detail]", cardsWrap).forEach(b => b.addEventListener("click", () => openProductModal(b.dataset.vcDetail)));
  }

  if (Array.isArray(data.chips) && data.chips.length) {
    const fu = document.createElement("div");
    fu.className = "vana-followups";
    data.chips.forEach((c, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.style.animationDelay = `${Math.min(idx * 55, 220)}ms`;
      btn.textContent = c;
      btn.addEventListener("click", () => askVana(c));
      fu.appendChild(btn);
    });
    d.appendChild(fu);
  }

  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
}

function askVana(raw) {
  const q = (raw || "").trim();
  if (!q) return;
  appendVanaMsg(q, "user");
  const log = $("#vanaLog");
  const typing = document.createElement("div");
  typing.className = "vana-msg bot vana-typing";
  typing.innerHTML = "<i></i><i></i><i></i>";
  log.appendChild(typing);
  log.scrollTop = log.scrollHeight;

  const vanaApi = {
    brand: BRAND,
    getProducts: () => PRODUCTS,
    byId,
    getBag: () => bag,
    addToBag,
    removeFromBag: id => {
      const before = bag.length;
      bag = bag.filter(x => x.id !== id);
      if (bag.length !== before) { saveBag(); return true; }
      return false;
    },
    clearBag: () => { bag = []; saveBag(); toast("Enquiry bag cleared"); },
    openBag: () => openOverlay("#bagDrawer"),
    openPassport: () => openOverlay("#passportModal"),
    setTheme: t => applyTheme(t),
    filterAndScroll: f => {
      activeFilter = f;
      $$(".pill-btn").forEach(b => {
        const on = b.dataset.filter === f;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      $$(".cat-tile").forEach(t => t.classList.toggle("active", t.dataset.catTile === f));
      renderProducts();
      closeAllOverlays();
      $("#products").scrollIntoView({ behavior: "smooth" });
    },
    scrollTo: sel => { closeAllOverlays(); document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" }); }
  };

  setTimeout(() => {
    typing.remove();
    const reply = window.VanaAI ? window.VanaAI.generateReply(q, vanaApi) : { text: vanaReply(q) };
    appendVanaMsg(reply, "bot");
  }, 240);
}

/* Downloadable Business Card PNG via Canvas */
function downloadBusinessCard() {
  const canvas = document.createElement("canvas");
  canvas.width = 1200;
  canvas.height = 680;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1200, 680);
  grad.addColorStop(0, "#173a27");
  grad.addColorStop(1, "#2a563a");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 680);

  ctx.strokeStyle = "#d7b86e";
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, 1132, 612);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(48, 48, 1104, 584);

  ctx.fillStyle = "#d7b86e";
  ctx.font = "700 20px sans-serif";
  ctx.fillText("HIGH PROTEIN  •  HIGH FIBRE  •  100% ALL-NATURAL", 88, 118);

  ctx.fillStyle = "#f6e7c1";
  ctx.font = "800 84px sans-serif";
  ctx.fillText("AHARVANA", 88, 226);

  ctx.fillStyle = "#d7b86e";
  ctx.font = "italic 600 32px Georgia, serif";
  ctx.fillText("Pure ingredients. Timeless recipes.", 88, 276);

  ctx.strokeStyle = "rgba(215,184,110,0.45)";
  ctx.beginPath(); ctx.moveTo(88, 326); ctx.lineTo(1112, 326); ctx.stroke();

  ctx.fillStyle = "#faf7ef";
  ctx.font = "700 34px sans-serif";
  ctx.fillText(BRAND.founder, 88, 396);
  ctx.fillStyle = "#d5ded0";
  ctx.font = "500 22px sans-serif";
  ctx.fillText("Founder & Proprietor", 88, 430);

  ctx.fillStyle = "#f6e7c1";
  ctx.font = "700 30px sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(BRAND.phones[0], 1112, 396);
  ctx.fillText(BRAND.phones[1], 1112, 436);

  ctx.textAlign = "left";
  ctx.fillStyle = "#e1e7dc";
  ctx.font = "500 22px sans-serif";
  ctx.fillText("No. 33, Pillaiyar Koil Street, Thirunandhipuram, Pidaripet Post,", 88, 520);
  ctx.fillText("Villupuram Taluk – 605651, Tamil Nadu, India", 88, 552);

  ctx.fillStyle = "#d7b86e";
  ctx.font = "700 22px sans-serif";
  ctx.fillText(`FSSAI Lic. No. ${BRAND.fssai}`, 88, 600);

  const link = document.createElement("a");
  link.download = "AHARVANA_Business_Card.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
  toast("Business card PNG downloaded!");
}

/* Search */
function renderSearch(q = "") {
  const term = q.trim().toLowerCase();
  const hits = term
    ? PRODUCTS.filter(p => (p.name + " " + p.shortDesc + " " + p.tags.join(" ")).toLowerCase().includes(term))
    : PRODUCTS;
  $("#searchResults").innerHTML = hits.length
    ? hits.map(p => `<button type="button" class="search-hit" data-pick="${p.id}">
        <img src="${p.image}" alt="${p.name}" />
        <div><strong>${p.name}</strong><small>${p.categoryLabel} &middot; ${p.badge}</small></div>
      </button>`).join("")
    : `<p class="disclaimer" style="padding:12px">No products matched "${q}". Try millet, laddu, idli, chutney, or salt.</p>`;
  $$("[data-pick]", $("#searchResults")).forEach(b => b.addEventListener("click", () => openProductModal(b.dataset.pick)));
}

/* Motion: Smooth rAF Scroll Engine, Velocity Marquee, 3D Parallax, Cursor */
function initMotion() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ring = $("#scrollProgressRing");
  const scrollLine = $("#scrollLine");
  const backTop = $("#backTopBtn");
  const heroWord = $("#heroWord");
  const heroMain = $("#heroParallax");
  const heroStamp = $("#heroStamp");
  const posterLeft = $("#posterLeft");
  const posterRight = $("#posterRight");
  const stagePhoto = $("#stagePhotoWrap");
  const stageGhost = $("#stageGhost");
  const marqueeTrack = $(".marquee-track");
  const storyEmblem = $("#storyEmblemStage");
  const storyHalo = $("#storyHaloRing");
  const promoBanner = $(".promo-banner");
  const promoStamp = $(".promo-stamp");
  const bcard = $("#businessCardPreview");
  const circ = 2 * Math.PI * 19;

  // Assign staggered reveal delays to sibling grid items
  [".promise-item", ".nutrient-item", ".order-steps li"].forEach(sel => {
    $$(sel).forEach((el, i) => el.style.setProperty("--delay", `${(i % 4) * 85}ms`));
  });

  let smoothY = window.scrollY;
  let lastY = window.scrollY;
  let vel = 0;
  let stageP = 0;
  let heroMx = 0, heroMy = 0, targetHeroMx = 0, targetHeroMy = 0;
  let loopRunning = false;
  let lastPct = -1;
  let lastBackTop = false;
  let lastFloatShow = false;
  let lastNavCleared = false;
  let lastSkew = 0;

  // Cached layout geometry — zero forced reflow inside animation frames!
  const stageSection = $("#flavour-stage");
  const stageScrollBar = $("#stageScrollBar");
  const storyEl = $("#story");
  const signoffEl = $("#signoff");
  const signoffWm = $("#signoffWatermark");
  const floatRight = $(".float-right");
  const navLinks = $$(".nav-link");
  const heroEl = $("#home");
  let L = { max: 1, vw: window.innerWidth, vh: window.innerHeight, stageTop: 0, stageH: 1, storyTop: 0, storyH: 1, promoTop: 0, promoH: 1, signTop: 0, signH: 1, heroRect: null };
  const measureLayout = () => {
    const sy = window.scrollY;
    L.vw = window.innerWidth;
    L.vh = window.innerHeight;
    L.max = Math.max(1, document.documentElement.scrollHeight - L.vh);
    if (stageSection) { const r = stageSection.getBoundingClientRect(); L.stageTop = sy + r.top; L.stageH = r.height; }
    if (storyEl) { const r = storyEl.getBoundingClientRect(); L.storyTop = sy + r.top; L.storyH = r.height; }
    if (promoBanner) { const r = promoBanner.getBoundingClientRect(); L.promoTop = sy + r.top; L.promoH = r.height; }
    if (signoffEl) { const r = signoffEl.getBoundingClientRect(); L.signTop = sy + r.top; L.signH = r.height; }
    if (heroEl) { L.heroRect = heroEl.getBoundingClientRect(); }
    if (momentsCtrl?.measure) momentsCtrl.measure();
  };
  measureLayout();

  let rfPrev = performance.now();
  const renderFrame = now => {
    const cur = now || performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (cur - rfPrev) * 0.001));
    rfPrev = cur;
    const kS = 1 - Math.exp(-dt * 9.6);
    const kV = 1 - Math.exp(-dt * 14.0);
    const sy = window.scrollY;
    smoothY += (sy - smoothY) * kS;
    if (Math.abs(sy - smoothY) < 0.25) smoothY = sy;
    heroMx += (targetHeroMx - heroMx) * kS;
    if (Math.abs(targetHeroMx - heroMx) < 0.002) heroMx = targetHeroMx;
    heroMy += (targetHeroMy - heroMy) * kS;
    if (Math.abs(targetHeroMy - heroMy) < 0.002) heroMy = targetHeroMy;
    const delta = sy - lastY;
    lastY = sy;
    vel += (delta - vel) * kV;
    if (Math.abs(vel) < 0.06 && delta === 0) vel = 0;

    const pct = Math.min(1, Math.max(0, sy / L.max));
    if (Math.abs(pct - lastPct) > 0.0005) {
      lastPct = pct;
      ring.style.strokeDashoffset = String(circ * (1 - pct));
      if (scrollLine) scrollLine.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    const bt = pct > 0.04;
    if (bt !== lastBackTop) { lastBackTop = bt; backTop.classList.toggle("show", bt); }
    const fs = sy > 240;
    if (fs !== lastFloatShow) { lastFloatShow = fs; floatRight?.classList.toggle("show", fs); }

    let moreWork = (sy !== smoothY) || (heroMx !== targetHeroMx) || (heroMy !== targetHeroMy) || (vel !== 0);

    if (!reduced) {
      // 1. Poster hero depth scrub (only when hero is near viewport!)
      if (smoothY < L.vh * 1.45) {
        const isMobHero = L.vw <= 900;
        const hp = Math.min(1.4, Math.max(0, smoothY / 820));
        if (heroWord) {
          if (isMobHero) {
            heroWord.style.transform = `translate3d(0, ${(-smoothY * 0.16).toFixed(1)}px, 0) scale(${(1 + hp * 0.06).toFixed(3)})`;
          } else {
            heroWord.style.transform = `translate3d(calc(-50% + ${(heroMx * -14).toFixed(1)}px), calc(-50% - ${(smoothY * 0.24).toFixed(1)}px + ${(heroMy * -8).toFixed(1)}px), 0) scale(${(1 + hp * 0.08).toFixed(3)})`;
          }
          heroWord.style.opacity = Math.max(0.22, 1 - hp * 0.65).toFixed(3);
        }
        if (heroMain) {
          if (isMobHero) {
            heroMain.style.transform = `translate3d(0, ${(smoothY * 0.11).toFixed(1)}px, 0) scale(${(1 - hp * 0.06).toFixed(3)})`;
          } else {
            heroMain.style.transform = `translate3d(calc(-50% + ${(heroMx * 20).toFixed(1)}px), ${(smoothY * 0.14 + heroMy * 10).toFixed(1)}px, 0) scale(${(1 - hp * 0.08).toFixed(3)}) rotate(${(heroMx * 2.2).toFixed(2)}deg)`;
          }
        }
        if (heroStamp) heroStamp.style.transform = `rotate(${(smoothY * 0.26).toFixed(1)}deg)`;
        if (posterLeft) posterLeft.style.transform = `translate3d(${(-hp * 72 + heroMx * -18).toFixed(1)}px, ${(-hp * 42 + heroMy * -12).toFixed(1)}px, 0) rotate(${(9 - hp * 16).toFixed(1)}deg)`;
        if (posterRight) posterRight.style.transform = `translate3d(${(hp * 72 + heroMx * 18).toFixed(1)}px, ${(-hp * 48 + heroMy * -10).toFixed(1)}px, 0) rotate(${(-10 + hp * 16).toFixed(1)}deg)`;
      }
      const nc = sy < 320;
      if (nc && !lastNavCleared) { lastNavCleared = true; navLinks.forEach(a => a.classList.remove("active")); }
      else if (!nc && lastNavCleared) { lastNavCleared = false; }

      // 2. Flavour Stage (cached rect + offscreen skip!)
      if (stageSection) {
        const srTop = L.stageTop - sy;
        const srBot = srTop + L.stageH;
        if (srTop < L.vh + 220 && srBot > -220) {
          const isStickyStage = L.stageH > L.vh * 1.15;
          if (isStickyStage) {
            if (!stageSection.classList.contains("scroll-active")) stageSection.classList.add("scroll-active");
            const isPhoneStage = L.vw <= 960;
            const navOffset = L.vw <= 680 ? 58 : 72;
            const travel = Math.max(1, L.stageH - (L.vh - navOffset));
            const rawP = (navOffset - srTop) / travel;
            const p = Math.min(1, Math.max(0, rawP));
            stageP += (p - stageP) * 0.14;
            if (Math.abs(p - stageP) < 0.0008) stageP = p;
            else moreWork = true;
            if (stageScrollBar) stageScrollBar.style.transform = `scaleX(${Math.max(0.06, stageP).toFixed(4)})`;
            const targetIdx = Math.min(FLAVOUR_SLIDES.length - 1, Math.floor(p * FLAVOUR_SLIDES.length));
            if (targetIdx !== currentSlide) setSlide(targetIdx, targetIdx > currentSlide ? 1 : -1);
            if (rawP >= -0.25 && rawP <= 1.25) {
              const shiftX = (0.5 - stageP) * (isPhoneStage ? 115 : 210);
              if (stageGhost) stageGhost.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(1)}px), -50%, 0)`;
              if (stagePhoto) {
                const localPhase = (stageP * FLAVOUR_SLIDES.length) % 1;
                const wave = Math.sin(localPhase * Math.PI);
                const rotZ = (localPhase - 0.5) * (isPhoneStage ? 5 : 7);
                const sc = 0.95 + wave * 0.06;
                const ingScale = isPhoneStage ? 0.62 : 1;
                stagePhoto.style.transform = `translate3d(${((0.5 - localPhase) * (isPhoneStage ? 10 : 18)).toFixed(1)}px, ${((0.5 - stageP) * (isPhoneStage ? 12 : 22)).toFixed(1)}px, 0) rotate(${rotZ.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
                stageIngNodes.forEach(node => {
                  const dy = Number(node.dataset.dy || 80) * localPhase * ingScale;
                  const dx = Number(node.dataset.dx || 0) * localPhase * ingScale;
                  const rot = Number(node.dataset.rot || 0) + Number(node.dataset.spin || 60) * localPhase;
                  const op = node.classList.contains("steam") ? 0.65 : Math.min(1, Math.sin(Math.max(0.05, Math.min(0.95, localPhase)) * Math.PI) * 1.25);
                  node.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg)`;
                  node.style.opacity = op.toFixed(3);
                });
              }
            }
          }
        }
      }

      // 2b. Sticky vertical-to-horizontal Craft Moments scroll runway
      if (momentsCtrl && momentsCtrl.tick(sy)) moreWork = true;

      // 3. Kinetic Scroll-Velocity Marquee skew (only write when changed)
      if (marqueeTrack) {
        const skew = Math.max(-7, Math.min(7, -vel * 0.18));
        if (Math.abs(skew - lastSkew) > 0.04) {
          lastSkew = skew;
          marqueeTrack.parentElement.style.transform = `skewX(${skew.toFixed(2)}deg)`;
        }
      }

      // 4. Story Emblem orbital depth
      if (storyEl) {
        const stTop = L.storyTop - sy;
        if (stTop < L.vh && stTop + L.storyH > 0) {
          const sp = (L.vh - stTop) / (L.vh + L.storyH);
          if (storyEmblem) storyEmblem.style.transform = `translate3d(0, ${((0.5 - sp) * 34).toFixed(1)}px, 0) scale(${(0.92 + Math.sin(sp * Math.PI) * 0.1).toFixed(3)})`;
          if (storyHalo) storyHalo.style.transform = `rotate(${(sp * 140).toFixed(1)}deg)`;
        }
      }

      // 5. Promo banner zoom-settle
      if (promoBanner) {
        const prTop = L.promoTop - sy;
        if (prTop < L.vh && prTop + L.promoH > 0) {
          const pp = Math.min(1, Math.max(0, (L.vh - prTop) / (L.vh * 0.85)));
          promoBanner.style.transform = `scale(${(0.93 + pp * 0.07).toFixed(3)})`;
          if (promoStamp) promoStamp.style.transform = `rotate(${(16 - pp * 8).toFixed(1)}deg) translateY(${((1 - pp) * 18).toFixed(1)}px)`;
        }
      }

      // 6. Closing manifesto watermark drift
      if (signoffEl && signoffWm) {
        const soTop = L.signTop - sy;
        if (soTop < L.vh && soTop + L.signH > 0) {
          const sop = (L.vh - soTop) / (L.vh + L.signH);
          signoffWm.style.transform = `translate3d(calc(-50% + ${((0.5 - sop) * 200).toFixed(1)}px), -50%, 0)`;
        }
      }
    }

    if (moreWork) {
      requestAnimationFrame(renderFrame);
    } else {
      loopRunning = false;
    }
  };

  const kickLoop = () => {
    if (!loopRunning) {
      measureLayout();
      loopRunning = true;
      rfPrev = performance.now();
      requestAnimationFrame(renderFrame);
    }
  };
  window.addEventListener("scroll", kickLoop, { passive: true });
  window.addEventListener("resize", () => { measureLayout(); kickLoop(); }, { passive: true });
  if ("ResizeObserver" in window) {
    let roTimer = null;
    new ResizeObserver(() => {
      clearTimeout(roTimer);
      roTimer = setTimeout(() => { measureLayout(); kickLoop(); }, 120);
    }).observe(document.body);
  }
  window.addEventListener("load", () => { measureLayout(); kickLoop(); }, { once: true });
  kickLoop();

  // Reveal & active nav observer
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add("in-view");
        revObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.06, rootMargin: "0px 0px -20px 0px" });
  $$(".reveal").forEach(el => revObs.observe(el));

  const storyObs = new IntersectionObserver(entries => {
    if (entries.some(e => e.isIntersecting)) unlockBadge("story");
  }, { threshold: 0.35 });
  storyObs.observe($("#story"));

  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        $$(".nav-link").forEach(a => a.classList.toggle("active", a.dataset.section === id));
      }
    });
  }, { rootMargin: "-40% 0px -45% 0px" });
  ["flavour-stage", "compass", "products", "story", "contact"].forEach(id => {
    const el = document.getElementById(id);
    if (el) secObs.observe(el);
  });

  // Hero pointer glow + 3D parallax + Business Card tilt + Custom Cursor
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const hero = $("#home");
    if (hero) {
      hero.addEventListener("pointerenter", () => { L.heroRect = hero.getBoundingClientRect(); }, { passive: true });
      hero.addEventListener("pointermove", e => {
        const r = L.heroRect || (L.heroRect = hero.getBoundingClientRect());
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        hero.style.setProperty("--pointer-x", `${px}%`);
        hero.style.setProperty("--pointer-y", `${py}%`);
        targetHeroMx = (e.clientX - r.left) / r.width - 0.5;
        targetHeroMy = (e.clientY - r.top) / r.height - 0.5;
        kickLoop();
      }, { passive: true });
      hero.addEventListener("pointerleave", () => { targetHeroMx = 0; targetHeroMy = 0; kickLoop(); });
    }

    if (bcard) {
      bcard.addEventListener("pointermove", e => {
        const r = bcard.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        bcard.style.setProperty("--gx", `${px}%`);
        bcard.style.setProperty("--gy", `${py}%`);
        const ax = (e.clientX - r.left) / r.width - 0.5;
        const ay = (e.clientY - r.top) / r.height - 0.5;
        bcard.style.transform = `perspective(900px) rotateY(${ax * 10}deg) rotateX(${-ay * 8}deg) scale(1.02)`;
      });
      bcard.addEventListener("pointerleave", () => { bcard.style.transform = ""; });
    }

    const dot = $(".cursor-dot");
    const fol = $(".cursor-follower");
    const lbl = $(".cursor-label");
    if (dot && fol && lbl) {
      let tx = -100, ty = -100, fx = -100, fy = -100, curRunning = false;
      const tick = () => {
        fx += (tx - fx) * 0.2;
        fy += (ty - fy) * 0.2;
        fol.style.left = fx.toFixed(1) + "px";
        fol.style.top = fy.toFixed(1) + "px";
        if (Math.abs(tx - fx) > 0.25 || Math.abs(ty - fy) > 0.25) {
          requestAnimationFrame(tick);
        } else {
          curRunning = false;
        }
      };
      const wakeCur = () => { if (!curRunning) { curRunning = true; requestAnimationFrame(tick); } };
      window.addEventListener("pointermove", e => {
        if (e.pointerType && e.pointerType !== "mouse") return;
        tx = e.clientX; ty = e.clientY;
        dot.style.left = tx + "px"; dot.style.top = ty + "px";
        const tgt = e.target && e.target.closest ? e.target.closest("[data-cursor], a, button, select, input, textarea") : null;
        const kind = tgt?.dataset?.cursor || (tgt ? "action" : "");
        fol.dataset.kind = kind;
        lbl.textContent = kind === "photo" ? "VIEW" : "";
        const isPhoto = kind === "photo";
        dot.style.opacity = isPhoto ? "0" : "1";
        fol.style.opacity = "1";
        document.body.classList.toggle("cursor-hide-dot", isPhoto);
        wakeCur();
      }, { passive: true });
      window.addEventListener("pointerdown", () => fol.classList.add("pressed"), { passive: true });
      window.addEventListener("pointerup", () => fol.classList.remove("pressed"), { passive: true });
      document.addEventListener("mouseleave", () => { dot.style.opacity = "0"; fol.style.opacity = "0"; });
    }
  }

  // Live organic Touch Pointer + Ripple Ring for phones & tablets (mirrors desktop circle cursor!)
  if (!reduced) {
    const tp = document.createElement("div");
    tp.className = "touch-pointer";
    tp.setAttribute("aria-hidden", "true");
    tp.innerHTML = `<span class="tp-ring"></span><span class="tp-dot"></span>`;
    document.body.appendChild(tp);

    let tpHideTimer = null;
    let tx = -100, ty = -100, fx = -100, fy = -100;
    let tpRunning = false, tpPrev = performance.now();
    const tpLoop = now => {
      const cur = now || performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (cur - tpPrev) * 0.001));
      tpPrev = cur;
      const k = 1 - Math.exp(-dt * 18);
      fx += (tx - fx) * k;
      fy += (ty - fy) * k;
      tp.style.transform = `translate3d(${fx.toFixed(1)}px, ${fy.toFixed(1)}px, 0)`;
      if (tp.classList.contains("active") || Math.abs(tx - fx) > 0.4 || Math.abs(ty - fy) > 0.4) {
        requestAnimationFrame(tpLoop);
      } else {
        tpRunning = false;
      }
    };
    const ensureLoop = () => {
      if (!tpRunning) { tpRunning = true; tpPrev = performance.now(); requestAnimationFrame(tpLoop); }
    };
    const spawnRipple = (x, y, isAction) => {
      const r = document.createElement("span");
      r.className = `touch-ripple${isAction ? " is-action" : ""}`;
      r.style.left = `${x}px`;
      r.style.top = `${y}px`;
      r.setAttribute("aria-hidden", "true");
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 580);
    };
    const syncTouchGlow = (x, y) => {
      const hero = $("#home");
      if (!hero) return;
      const hr = hero.getBoundingClientRect();
      if (y >= hr.top && y <= hr.bottom) {
        hero.style.setProperty("--pointer-x", `${((x - hr.left) / hr.width) * 100}%`);
        hero.style.setProperty("--pointer-y", `${((y - hr.top) / hr.height) * 100}%`);
      }
    };
    const onTouchStart = e => {
      if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
      clearTimeout(tpHideTimer);
      tx = fx = e.clientX; ty = fy = e.clientY;
      tp.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      const tgt = e.target.closest?.("[data-cursor], a, button, select, input, textarea, .moment-card, .product-card, .tn-pin");
      const isPhoto = tgt?.dataset?.cursor === "photo";
      tp.dataset.kind = isPhoto ? "photo" : (tgt ? "action" : "");
      tp.classList.add("active", "pressed");
      spawnRipple(tx, ty, Boolean(tgt));
      syncTouchGlow(tx, ty);
      ensureLoop();
    };
    const onTouchMove = e => {
      if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
      clearTimeout(tpHideTimer);
      tx = e.clientX; ty = e.clientY;
      if (!tp.classList.contains("active")) { fx = tx; fy = ty; tp.classList.add("active"); }
      syncTouchGlow(tx, ty);
      ensureLoop();
    };
    const onTouchEnd = e => {
      if (e.pointerType !== "touch" && e.pointerType !== "pen") return;
      tp.classList.remove("pressed");
      clearTimeout(tpHideTimer);
      tpHideTimer = setTimeout(() => {
        tp.classList.remove("active");
        tp.dataset.kind = "";
      }, 240);
    };
    window.addEventListener("pointerdown", onTouchStart, { passive: true });
    window.addEventListener("pointermove", onTouchMove, { passive: true });
    window.addEventListener("pointerup", onTouchEnd, { passive: true });
    window.addEventListener("pointercancel", onTouchEnd, { passive: true });
  }
}

/* Boot */
document.addEventListener("DOMContentLoaded", () => {
  $("#yearNow").textContent = new Date().getFullYear();
  applyTheme();
  renderProducts();
  renderMoments();
  renderStageIngredients(0);
  renderCompass();
  renderFAQs();
  saveBag();
  updateBadgeUI();
  renderSearch("");
  appendVanaMsg({
    text: "Vanakkam! I'm Vana — AHARVANA's pantry guide. Tap any question above or pick a quick action below for an instant answer!",
    chips: ["Plan my day", "Breakfast ideas", "How do I order?"]
  }, "bot");
  initMotion();

  // Filter & category sync
  const setFilter = f => {
    activeFilter = f;
    $$(".pill-btn").forEach(b => {
      const on = b.dataset.filter === f;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    $$(".cat-tile").forEach(t => t.classList.toggle("active", t.dataset.catTile === f));
    renderProducts();
    unlockBadge("pantry");
  };
  $$(".pill-btn").forEach(b => b.addEventListener("click", () => setFilter(b.dataset.filter)));
  $$(".cat-tile").forEach(t => t.addEventListener("click", () => setFilter(t.dataset.catTile)));
  $("#sortSelect").addEventListener("change", e => { activeSort = e.target.value; renderProducts(); });

  // Flavour Stage (sticky scroll-driven on desktop; auto-advance only on mobile / non-sticky layouts!)
  const stageEl = $("#flavour-stage");
  const isMobileAutoStage = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stagePaused = false;
  let stageTimer = setInterval(() => {
    if (!stagePaused && isMobileAutoStage() && !document.hidden) {
      setSlide(currentSlide + 1, 1);
    }
  }, 9000);
  const restartStageTimer = () => {
    clearInterval(stageTimer);
    stageTimer = setInterval(() => {
      if (!stagePaused && isMobileAutoStage() && !document.hidden) {
        setSlide(currentSlide + 1, 1);
      }
    }, 9000);
  };
  const goToStageSlide = idx => {
    const target = (idx + FLAVOUR_SLIDES.length) % FLAVOUR_SLIDES.length;
    if (!isMobileAutoStage() && stageEl) {
      const navOffset = 72;
      const top = stageEl.offsetTop - navOffset;
      const travel = Math.max(1, stageEl.offsetHeight - (window.innerHeight - navOffset));
      const frac = (target + 0.5) / FLAVOUR_SLIDES.length;
      window.scrollTo({ top: top + frac * travel, behavior: "smooth" });
    } else {
      const dir = target > currentSlide ? 1 : target < currentSlide ? -1 : 1;
      setSlide(target, dir);
    }
    restartStageTimer();
  };
  stageEl?.addEventListener("pointerenter", () => { stagePaused = true; stageEl.classList.add("paused"); });
  stageEl?.addEventListener("pointerleave", () => { stagePaused = false; stageEl.classList.remove("paused"); });
  $$(".stage-thumb").forEach(t => t.addEventListener("click", () => goToStageSlide(Number(t.dataset.slide))));
  $("#stagePrev")?.addEventListener("click", () => goToStageSlide(currentSlide - 1));
  $("#stageNext")?.addEventListener("click", () => goToStageSlide(currentSlide + 1));
  $("#liveBagOpenBtn")?.addEventListener("click", () => openOverlay("#bagDrawer"));
  document.addEventListener("keydown", e => {
    if (e.target.matches("input, textarea, select")) return;
    const sr = stageEl?.getBoundingClientRect();
    if (sr && sr.top < window.innerHeight * 0.6 && sr.bottom > window.innerHeight * 0.4) {
      if (e.key === "ArrowRight") goToStageSlide(currentSlide + 1);
      else if (e.key === "ArrowLeft") goToStageSlide(currentSlide - 1);
    }
  });
  $("#stageAddBtn").addEventListener("click", () => addToBag(FLAVOUR_SLIDES[currentSlide].id, 1));
  $("#stageDetailBtn").addEventListener("click", () => openProductModal(FLAVOUR_SLIDES[currentSlide].id));
  $("#stagePhotoWrap").addEventListener("click", () => openProductModal(FLAVOUR_SLIDES[currentSlide].id));

  // Hero clickable photos
  $$("#home [data-open-product]").forEach(el => el.addEventListener("click", () => openProductModal(el.dataset.openProduct)));

  // Overlays & controls
  $("#searchBtn").addEventListener("click", () => { openOverlay("#searchModal"); setTimeout(() => $("#searchInput").focus(), 40); });
  $("#searchInput").addEventListener("input", e => renderSearch(e.target.value));
  $("#passportBtn").addEventListener("click", () => openOverlay("#passportModal"));
  $("#resetPassportBtn").addEventListener("click", () => { unlocked = []; writeJSON("aharvana-badges-v1", unlocked); updateBadgeUI(); toast("Journey passport reset"); });

  ["bagBtn", "bagFab", "mobileBagBtn", "openBagFromMenu"].forEach(id => $("#" + id)?.addEventListener("click", () => openOverlay("#bagDrawer")));
  ["vanaBtn", "heroAskVana"].forEach(id => $("#" + id)?.addEventListener("click", () => openOverlay("#vanaDrawer")));

  // Quick-Look modal stepper
  $("#pmMinus").addEventListener("click", () => { modalQty = Math.max(1, modalQty - 1); $("#pmQty").textContent = modalQty; });
  $("#pmPlus").addEventListener("click", () => { modalQty = Math.min(20, modalQty + 1); $("#pmQty").textContent = modalQty; });
  $("#pmAddBtn").addEventListener("click", () => { if (modalProductId) addToBag(modalProductId, modalQty); closeAllOverlays(); });

  // Vana guided question picker & chat
  const VANA_QUESTIONS = {
    popular: [
      { label: "Plan my day", q: "Plan my day" },
      { label: "Breakfast ideas", q: "Breakfast ideas" },
      { label: "Naturally sweet", q: "Something naturally sweet" },
      { label: "Compare both laddus", q: "Compare both laddus" },
      { label: "How do I order?", q: "How do I order?" }
    ],
    products: [
      { label: "Millet vs Idli", q: "Compare millet vs idli" },
      { label: "Show breakfast", q: "Show breakfast" },
      { label: "Show snacks", q: "Show snacks" },
      { label: "Pantry essentials", q: "Show pantry essentials" },
      { label: "Kid-friendly picks", q: "Are these good for kids?" }
    ],
    ordering: [
      { label: "How do I order?", q: "How do I order?" },
      { label: "Pack sizes & prices", q: "What are the pack sizes and prices?" },
      { label: "FSSAI & location", q: "FSSAI and location" },
      { label: "Bulk / Gifting", q: "Do you do bulk or gifting orders?" },
      { label: "Founder story", q: "Founder story" }
    ],
    ingredients: [
      { label: "What is Semman?", q: "What is Semman?" },
      { label: "Moringa salt uses", q: "Moringa salt uses" },
      { label: "No refined sugar?", q: "Are there any refined sugars or additives?" },
      { label: "Peanut allergy", q: "I am allergic to peanuts" },
      { label: "Storage & shelf life", q: "How should I store these?" }
    ]
  };
  const vanaAsked = new Set();
  const renderVanaChips = (cat, animateSwap = false) => {
    const wrap = $("#vanaChips");
    if (!wrap) return;
    const list = VANA_QUESTIONS[cat] || VANA_QUESTIONS.popular;
    const paint = () => {
      wrap.innerHTML = "";
      list.forEach((item, idx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = item.label;
        b.dataset.q = item.q;
        b.style.animationDelay = `${Math.min(idx * 42, 200)}ms`;
        if (vanaAsked.has(item.q)) b.classList.add("asked");
        b.addEventListener("click", () => {
          vanaAsked.add(item.q);
          b.classList.add("asked");
          askVana(item.q);
        });
        wrap.appendChild(b);
      });
      wrap.classList.remove("swapping");
    };
    if (animateSwap) {
      wrap.classList.add("swapping");
      setTimeout(paint, 170);
    } else {
      paint();
    }
  };
  renderVanaChips("popular", false);
  $$("#vanaTabs .vana-tab").forEach(tab => tab.addEventListener("click", () => {
    if (tab.classList.contains("active")) return;
    $$("#vanaTabs .vana-tab").forEach(t => {
      const on = t === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", String(on));
    });
    $("#vanaPicker")?.classList.remove("collapsed");
    $("#vanaPickerToggle")?.setAttribute("aria-expanded", "true");
    renderVanaChips(tab.dataset.vcat, true);
  }));
  $("#vanaPickerToggle")?.addEventListener("click", e => {
    const picker = $("#vanaPicker");
    const collapsed = picker.classList.toggle("collapsed");
    e.currentTarget.setAttribute("aria-expanded", String(!collapsed));
  });
  $$("#vanaQuickDock [data-vq]").forEach(btn => btn.addEventListener("click", () => {
    const q = btn.dataset.vq;
    vanaAsked.add(q);
    askVana(q);
  }));
  $("#vanaOpenBagBtn")?.addEventListener("click", () => openOverlay("#bagDrawer"));
  $("#vanaResetBtn")?.addEventListener("click", () => {
    $("#vanaLog").innerHTML = "";
    vanaAsked.clear();
    window.VanaAI?.reset();
    const activeTab = $("#vanaTabs .vana-tab.active");
    renderVanaChips(activeTab?.dataset.vcat || "popular", true);
    appendVanaMsg({
      text: "Fresh start! Tap any question above or quick button below to explore our 7 staples, ingredients, FSSAI & location, or ordering.",
      chips: ["Plan my day", "Show breakfast", "FSSAI & location"]
    }, "bot");
  });

  // Close overlays
  $("#backdrop").addEventListener("click", () => closeAllOverlays());
  $$("[data-close-modal]").forEach(b => b.addEventListener("click", () => closeAllOverlays()));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAllOverlays(); });

  // Mobile nav
  $("#mobileMenuBtn").addEventListener("click", e => {
    const nav = $("#mobileNav");
    const open = nav.hidden;
    nav.hidden = !open;
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  $$("[data-mobile-close]").forEach(a => a.addEventListener("click", () => {
    $("#mobileNav").hidden = true;
    $("#mobileMenuBtn").setAttribute("aria-expanded", "false");
  }));

  // Quick popover
  $("#quickFab").addEventListener("click", e => {
    const pop = $("#quickPopover");
    const open = pop.hidden;
    pop.hidden = !open;
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  $$("[data-pop-action]").forEach(b => b.addEventListener("click", () => {
    const act = b.dataset.popAction;
    $("#quickPopover").hidden = true;
    if (act === "compass") $("#compass").scrollIntoView({ behavior: "smooth" });
    else if (act === "search") { openOverlay("#searchModal"); setTimeout(() => $("#searchInput").focus(), 40); }
    else if (act === "passport") openOverlay("#passportModal");
  }));

  // Misc actions
  $$("[data-scroll]").forEach(b => b.addEventListener("click", () => document.querySelector(b.dataset.scroll)?.scrollIntoView({ behavior: "smooth" })));
  $("#backTopBtn").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  $("#downloadCardBtn").addEventListener("click", () => toast("Downloading official AHARVANA business card!"));
  $("#copyAddressBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(BRAND.address); toast("Address copied!"); }
    catch { toast(BRAND.address); }
  });
  $("#copyPhoneBtn").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(BRAND.phones.join(" / ")); toast("Phone numbers copied!"); }
    catch { toast(BRAND.phones[0]); }
  });
  $("#shareSiteBtn").addEventListener("click", async () => {
    const data = { title: "AHARVANA", text: "Wholesome South Indian whole foods from Villupuram, Tamil Nadu.", url: location.href };
    if (navigator.share) { try { await navigator.share(data); } catch {} }
    else { try { await navigator.clipboard.writeText(location.href); toast("Link copied!"); } catch { toast("Share ready!"); } }
  });

  // Clean public bridge for extras.js
  window.AharvanaBridge = {
    brand: BRAND,
    products: PRODUCTS,
    addToBag: (id, qty = 1, opts) => addToBag(id, qty, opts),
    openBag: () => openOverlay("#bagDrawer"),
    openOverlay: id => openOverlay(id),
    openProduct: id => openProductModal(id),
    syncSlideEn: () => {
      const s = FLAVOUR_SLIDES[currentSlide];
      if (!s) return;
      if ($("#stageGhost")) $("#stageGhost").textContent = s.ghost;
      if ($("#stageMicro")) $("#stageMicro").textContent = s.micro;
      if ($("#stageTitle")) $("#stageTitle").innerHTML = s.title;
      if ($("#stageDesc")) $("#stageDesc").textContent = s.desc;
      if ($("#stageCategory")) $("#stageCategory").textContent = s.cat;
      if ($("#stageHighlight")) $("#stageHighlight").textContent = s.highlight;
    },
    toast
  };
  window.AharvanaExtras?.init?.();
});
