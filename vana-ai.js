/* ==========================================================
   VANA v2 — On-Device Reasoning Mini-AI (100% Client-Side)
   Zero API keys, zero network calls, instant offline reasoning:
   - Multi-intent decomposition & constraint-based product scoring
   - Typo-tolerant fuzzy matching (Levenshtein) + synonym graph
   - Side-by-side product comparison engine ("compare X vs Y")
   - Goal / persona planner ("busy morning", "day plan", "gift for parents")
   - Allergy & preference memory ("no peanuts", "prefer quick", "last product")
   - Ingredient knowledge Q&A (millets, semman, moringa, kuppaimeni, dates, curry leaves)
   - Transparent 1-line reasoning note + live site actions + bundle builder
   ========================================================== */
(function () {
  const STOPWORDS = new Set([
    "a","an","the","is","are","was","were","am","be","been","do","does","did",
    "to","of","in","on","at","for","with","from","by","about","into","it","its",
    "this","that","these","those","i","me","my","you","your","we","our","us",
    "can","could","should","would","will","shall","may","might","have","has",
    "had","and","or","but","if","then","so","very","just","like","please","plz",
    "hey","give","want","need","show","get","some","any","what","which",
    "when","bro","man","ya","u","ur","pls","kindly","wat","wats","whats","number",
    "num","info","detail","details","something","anything","really","pretty","much"
  ]);

  const SYNONYMS = {
    breakfast: ["morning","tiffin","brunch","am","bowl","cereal","idli","dosa","start","breaky","wakeup"],
    snack: ["snacks","teatime","evening","bite","bites","munch","munchies","hungry","laddu","ladoo","dessert","4pm"],
    pantry: ["cooking","kitchen","staple","staples","curry","sambar","rasam","dinner","lunch","meal","meals"],
    sweet: ["sugar","sugary","dessert","jaggery","date","dates","sweetener","mithai","craving","sweetened","nosugar"],
    millet: ["millets","flakes","grain","grains","cereal","ragi","fibre","fiber"],
    idli: ["idly","idlis","dosa","dosai","dosas","batter","rice","norice","lentil","premix"],
    curry: ["karuveppilai","curryleaf","curryleaves","flax","green","laddu","ladoo"],
    sesame: ["ellu","til","gingelly","white","black","laddu","ladoo","nutty"],
    chutney: ["dip","side","groundnut","peanut","peanuts","powder","spicy","savoury","savory","water","instant"],
    dal: ["dhal","toor","thuvaram","paruppu","lentil","lentils","sprouted","semman","redsoil","soil","sambar","rasam"],
    salt: ["moringa","murungai","kuppaimeni","herb","herbal","botanical","seasoning","sea","mineral","leaf","leaves"],
    order: ["buy","purchase","shop","checkout","deliver","delivery","ship","shipping","courier","whatsapp","call","phone","contact","reach","bulk"],
    price: ["cost","rate","mrp","rupee","rupees","rs","inr","expensive","cheap","budget","pack","weight","size","grams","kg"],
    fssai: ["license","licence","lic","certified","certification","approved","legal","trust","registration","reg"],
    location: ["address","place","city","town","villupuram","tamilnadu","tamil","india","shop","store","visit","map","where","located","location","branch"],
    founder: ["owner","hema","hemamalini","story","behind","started","mission","purpose","creator","history"],
    health: ["healthy","nutrition","nutrients","protein","fibre","fiber","fat","fats","energy","antioxidant","metabolism","benefit","benefits"],
    medical: ["diabetes","diabetic","sugarpatient","prediabetes","bp","heart","cardiac","weightloss","weight","cure","treat","disease","doctor","medicine"],
    allergy: ["allergen","allergens","allergic","nut","nuts","peanut","peanuts","groundnut","sesame","almond","gluten","dairy","lactose","avoid","without"],
    kids: ["kid","child","children","school","tiffin","baby","elder","elders","old","senior","seniors","parents","grandparents","family","everyone","age"],
    natural: ["organic","chemical","preservative","preservatives","additive","additives","refined","maida","artificial","clean","pure","farmer","farmers"],
    quick: ["fast","instant","busy","rush","lazy","minute","minutes","mins","seconds","easy","simple","no-cook","nocook","ready"],
    compare: ["compare","difference","different","better","versus","vs","between","or"],
    plan: ["plan","routine","combo","bundle","day","week","full","pack","gift","gifting","hamper","starter","try","begin"]
  };

  const WORD_TO_CANON = {};
  Object.entries(SYNONYMS).forEach(([canon, list]) => {
    WORD_TO_CANON[canon] = canon;
    list.forEach(w => { WORD_TO_CANON[w] = canon; });
  });
  const VOCAB = Object.keys(WORD_TO_CANON);

  const PRODUCT_META = {
    "multi-millet-cereal": {
      keys: ["millet", "cereal", "flakes", "grain", "bowl", "dried", "fruits"],
      allergens: ["nuts", "almonds"],
      sweet: "no added sugar (dried fruits)",
      timeScore: 2,
      bestFor: ["breakfast", "quick", "kids", "fibre", "busy", "morning", "energy"],
      pair: "curry-almond-laddu",
      why: "whole-grain millet flakes with nuts, seeds, dried fruits & zero added sugar"
    },
    "idli-dosa-premix": {
      keys: ["idli", "idly", "dosa", "dosai", "norice", "batter", "lentil", "premix"],
      allergens: [],
      sweet: "savoury",
      timeScore: 0,
      bestFor: ["breakfast", "tiffin", "protein", "kids", "family", "seniors", "traditional"],
      pair: "groundnut-chutney-premix",
      why: "lentil-based rice-free alternative for classic fluffy idlis & crisp dosas"
    },
    "curry-almond-laddu": {
      keys: ["curry", "curryleaf", "karuveppilai", "flax", "dates", "green"],
      allergens: ["nuts", "almonds"],
      sweet: "naturally sweetened with dates",
      timeScore: 3,
      bestFor: ["snack", "sweet", "quick", "ready", "tea", "kids", "energy", "botanical"],
      pair: "sesame-almond-laddu",
      why: "curry leaves, almonds & flax seeds sweetened naturally with dates"
    },
    "sesame-almond-laddu": {
      keys: ["sesame", "ellu", "til", "gingelly", "nutty"],
      allergens: ["nuts", "almonds", "sesame"],
      sweet: "traditional nutty laddu",
      timeScore: 3,
      bestFor: ["snack", "sweet", "quick", "ready", "protein", "fats", "tea"],
      pair: "curry-almond-laddu",
      why: "nutty sesame seeds & almonds packed with naturally occurring plant protein & fats"
    },
    "groundnut-chutney-premix": {
      keys: ["chutney", "groundnut", "peanut", "water", "dip", "side"],
      allergens: ["nuts", "peanut", "groundnut"],
      sweet: "savoury",
      timeScore: 2.5,
      bestFor: ["pantry", "quick", "breakfast", "idli", "dosa", "tiffin", "busy"],
      pair: "idli-dosa-premix",
      why: "authentic roasted groundnut chutney ready in seconds — just add water"
    },
    "sprouted-toor-dal": {
      keys: ["dal", "dhal", "toor", "thuvaram", "semman", "sprouted", "redsoil", "sambar"],
      allergens: [],
      sweet: "savoury",
      timeScore: 0,
      bestFor: ["pantry", "protein", "fibre", "traditional", "lunch", "dinner", "family"],
      pair: "moringa-sea-salt",
      why: "naturally sprouted toor dal with heritage Tamil Nadu Semman red-soil processing"
    },
    "moringa-sea-salt": {
      keys: ["salt", "moringa", "murungai", "kuppaimeni", "sea", "herbal", "botanical"],
      allergens: [],
      sweet: "savoury",
      timeScore: 3,
      bestFor: ["pantry", "quick", "ready", "botanical", "traditional", "seasoning"],
      pair: "sprouted-toor-dal",
      why: "botanical sea salt infused with moringa and kuppaimeni leaf extracts"
    }
  };

  // Persistent in-session working memory so Vana remembers preferences & context!
  const memory = {
    lastProductIds: [],
    lastBundleIds: [],
    avoidAllergens: new Set(),
    preferQuick: false,
    preferSweet: false,
    turns: 0
  };

  function levenshtein(a, b) {
    if (a === b) return 0;
    if (Math.abs(a.length - b.length) > 2) return 3;
    const m = a.length, n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function normalizeText(raw) {
    return (raw || "")
      .toLowerCase()
      .replace(/no[\s-]+rice/g, "norice")
      .replace(/red[\s-]+soil/g, "redsoil")
      .replace(/tea[\s-]+time/g, "teatime")
      .replace(/weight[\s-]+loss/g, "weightloss")
      .replace(/tamil[\s-]+nadu/g, "tamilnadu")
      .replace(/curry[\s-]+lea(f|ves)/g, "curryleaf")
      .replace(/no[\s-]+sugar|sugar[\s-]*free|zero[\s-]+sugar/g, "nosugar")
      .replace(/no[\s-]+cook/g, "nocook")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function tokenize(raw) {
    const clean = normalizeText(raw);
    const rawTokens = clean.split(" ").filter(Boolean);
    const tokens = [];
    const concepts = new Set();

    for (const t of rawTokens) {
      if (STOPWORDS.has(t) || t.length < 2) continue;
      tokens.push(t);
      if (WORD_TO_CANON[t]) {
        concepts.add(WORD_TO_CANON[t]);
        continue;
      }
      if (t.length >= 4) {
        let best = null, bestD = 3;
        const maxD = t.length >= 6 ? 2 : 1;
        for (const v of VOCAB) {
          if (v.length < 4 || Math.abs(v.length - t.length) > maxD) continue;
          const d = levenshtein(t, v);
          if (d <= maxD && d < bestD) { bestD = d; best = v; }
        }
        if (best) {
          tokens.push(best);
          concepts.add(WORD_TO_CANON[best]);
        }
      }
    }
    return { clean, rawTokens, tokens: [...new Set(tokens)], concepts };
  }

  function parseQty(raw) {
    const words = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };
    const m = (raw || "").toLowerCase().match(/\b(\d{1,2})\b/);
    if (m) return Math.max(1, Math.min(20, parseInt(m[1], 10)));
    for (const [w, n] of Object.entries(words)) {
      if (new RegExp(`\\b${w}\\b`).test((raw || "").toLowerCase())) return n;
    }
    return 1;
  }

  // Learn user preferences/allergies automatically from conversation
  function updateMemoryFromInput(raw) {
    const lc = raw.toLowerCase();
    if (/(allergic|allergy|avoid|no|hate|can'?t eat|without).*(peanut|groundnut)/.test(lc)) {
      memory.avoidAllergens.add("peanut");
      return "peanut";
    }
    if (/(allergic|allergy|avoid|no|hate|can'?t eat|without).*(sesame|ellu|til)/.test(lc)) {
      memory.avoidAllergens.add("sesame");
      return "sesame";
    }
    if (/(allergic|allergy|avoid|no|hate|can'?t eat|without).*(almond|nuts?\b)/.test(lc)) {
      memory.avoidAllergens.add("nuts");
      return "nuts";
    }
    if (/\b(fast|quick|busy|instant|no time|rush)\b/.test(lc)) memory.preferQuick = true;
    return null;
  }

  function isSafeForUser(p) {
    const meta = PRODUCT_META[p.id];
    if (!meta || !memory.avoidAllergens.size) return true;
    return !meta.allergens.some(a => memory.avoidAllergens.has(a));
  }

  function scoreProducts(raw, tok, api, opts = {}) {
    const list = api.getProducts();
    const lc = raw.toLowerCase();
    const wantQuick = opts.quick || tok.concepts.has("quick") || /under\s*\d|quickest|fastest|ready/.test(lc);
    const wantProtein = /protein|dal|lentil|strength|gym/.test(lc);
    const wantFibre = /fibre|fiber|gut|full|millet|grain/.test(lc);

    return list.map(p => {
      const meta = PRODUCT_META[p.id] || { keys: [], bestFor: [], timeScore: 0, allergens: [] };
      let score = 0;
      const nameL = normalizeText(p.name);
      if (tok.clean && nameL.includes(tok.clean) && tok.clean.length >= 4) score += 10;

      tok.tokens.forEach(t => {
        if (meta.keys.includes(t)) score += 4;
        else if (nameL.includes(t) && t.length >= 3) score += 3;
        else if (p.tags.includes(t)) score += 1.6;
        else if (p.shortDesc.toLowerCase().includes(t)) score += 1;
      });

      if (tok.concepts.has("breakfast") && p.category === "breakfast") score += 2.5;
      if (tok.concepts.has("snack") && p.category === "snacks") score += 2.5;
      if (tok.concepts.has("sweet") && p.category === "snacks") score += 2.4;
      if (tok.concepts.has("pantry") && p.category === "pantry") score += 2.2;
      if (wantQuick) score += meta.timeScore * 1.1;
      if (wantProtein && meta.bestFor.includes("protein")) score += 2.6;
      if (wantFibre && meta.bestFor.includes("fibre")) score += 2.6;
      if (tok.concepts.has("kids") && meta.bestFor.includes("kids")) score += 1.8;
      if (tok.concepts.has("natural") && p.id === "multi-millet-cereal") score += 1.2;

      // Penalize avoided allergens gently
      const safe = isSafeForUser(p);
      if (!safe) score -= 20;
      return { p, score, safe };
    }).sort((a, b) => b.score - a.score);
  }

  function findExplicitProducts(raw, tok, api) {
    const lc = raw.toLowerCase();
    const list = api.getProducts();
    const hits = [];
    for (const p of list) {
      const m = PRODUCT_META[p.id];
      const nameL = normalizeText(p.name);
      if (nameL.includes(tok.clean) && tok.clean.length >= 4) { hits.push({ p, s: 10 }); continue; }
      let s = 0;
      for (const k of m.keys) {
        if (tok.tokens.includes(k)) s += 4;
      }
      if (s === 0 && tok.tokens.some(t => t.length >= 4 && nameL.includes(t))) s = 2.5;
      if (s > 0) hits.push({ p, s });
    }
    if (!hits.length && /\b(laddu|ladoo)\b/.test(lc)) {
      return list.filter(p => p.category === "snacks");
    }
    return hits.sort((a, b) => b.s - a.s).map(x => x.p);
  }

  function pick(arr) {
    return arr[memory.turns % arr.length];
  }

  // Knowledge Q&A on traditional ingredients & care
  const INGREDIENT_QA = [
    {
      re: /\bsemman|red\s*soil|redsoil\b/,
      thought: "Looking up Semman red-soil processing notes.",
      prod: "sprouted-toor-dal",
      text: "Semman is traditional Tamil Nadu red-soil processing! Our Red Soil Sprouted Toor Dal pairs natural sprouting with this heritage method and contains no additives, as stated in our product information."
    },
    {
      re: /\b(moringa|murungai|kuppaimeni)\b/,
      thought: "Checking botanical salt details.",
      prod: "moringa-sea-salt",
      text: "Moringa (murungai) and kuppaimeni are classic South Indian botanicals known for their distinct earthy flavour and naturally occurring plant compounds. AHARVANA infuses both extracts directly into coarse sea salt — ask us on WhatsApp for recommended culinary uses!"
    },
    {
      re: /\b(why\s*sprout|sprouting|sprouted)\b/,
      thought: "Explaining traditional sprouting craft.",
      prod: "sprouted-toor-dal",
      text: "Sprouting is a traditional kitchen step where pulses are gently awakened before drying. Combined with Semman red-soil processing, our Sprouted Toor Dal preserves familiar homemade texture and culinary heritage — with no additives."
    },
    {
      re: /\b(what\s*(are|is)\s*millets?|why\s*millets?)\b/,
      thought: "Explaining whole-grain millet flakes.",
      prod: "multi-millet-cereal",
      text: "Millets are hardy, traditional South Indian whole grains rich in dietary fibre and everyday energy. Our Multi-Millet Cereal turns them into crisp toasted flakes mixed with nuts, seeds, and dried fruits — with no added sugar stated on the label."
    },
    {
      re: /\b(store|storage|shelf\s*life|fresh|expire|expiry|keep)\b/,
      thought: "Checking storage & freshness guidance.",
      text: "Because AHARVANA products are made without synthetic preservatives, store them airtight in a cool, dry place away from moisture — and always check the physical pack label for exact best-before dates and storage notes."
    },
    {
      re: /\b(refined\s*sugar|additives?|preservatives?|artificial|chemicals?)\b/,
      thought: "Checking ingredient purity commitments.",
      text: "AHARVANA uses **no refined sugar, no refined flour, and no artificial additives or preservatives**. Where sweetness belongs — like our laddus — we use natural dates."
    },
    {
      re: /\b(gift|gifting|hamper|bulk|event|wedding|corporate)\b/,
      thought: "Checking custom/bulk enquiry flow.",
      text: "For gifting hampers, family bundles, or bulk orders, add your preferred staples to the Enquiry Bag and mention the quantity/occasion in the note box! We'll confirm availability, pack sizes, and pricing personally on WhatsApp."
    }
  ];

  function generateReply(raw, api) {
    memory.turns++;
    const clean = (raw || "").trim();
    const lc = clean.toLowerCase();
    const tok = tokenize(clean);

    // 0. Check if user stated an allergy or preference to remember
    const notedAllergy = updateMemoryFromInput(clean);
    if (notedAllergy && !/\b(add|compare|recommend|suggest|what|which|show|plan|combo)\b/.test(lc)) {
      const safeList = api.getProducts().filter(isSafeForUser);
      memory.lastProductIds = safeList.slice(0, 3).map(p => p.id);
      return {
        thought: `Saved preference: avoiding ${notedAllergy}. Filtering all 7 products.`,
        text: `Got it — I'll remember to steer clear of **${notedAllergy}** in this chat! Here are the safest picks to explore (always verify your pack label too):`,
        cards: safeList.slice(0, 3),
        chips: ["Add safe bundle", "Allergens info", "How do I order?"]
      };
    }

    // 1. LIVE SITE ACTION COMMANDS
    if (/(clear|empty|reset)\s*(my\s*)?(bag|cart|list)/.test(lc)) {
      api.clearBag();
      return { thought: "Executing action: clear Enquiry Bag.", text: "Cleared your Enquiry Bag! Tell me your mood or goal and I'll help rebuild it.", chips: ["Plan my day", "Breakfast ideas", "Something sweet"] };
    }
    if (/(open|show|view|check|see)\s*(my\s*)?(bag|cart|basket|list|enquiry)|^my bag$|^checkout$/.test(lc)) {
      const items = api.getBag();
      if (!items.length) {
        return { thought: "Checked Enquiry Bag (currently empty).", text: "Your Enquiry Bag is empty right now. Try \"add 2 millet cereal\" or \"plan my day\"!", chips: ["Plan my day", "Add 2 millet cereal"] };
      }
      setTimeout(() => api.openBag(), 280);
      return {
        thought: `Found ${items.length} line item(s) in bag. Opening drawer.`,
        text: `Opening your Enquiry Bag with ${items.map(i => `${i.qty} × ${api.byId(i.id)?.name}`).join(", ")}. Tap "Send enquiry on WhatsApp" whenever you're ready!`,
        chips: ["Clear bag", "Suggest one more"]
      };
    }

    if (/\b(add\s*(that|this|the|safe)?\s*bundle|add\s*all(\s*matches)?|add\s*both)\b/.test(lc) && memory.lastBundleIds.length) {
      let count = 0;
      memory.lastBundleIds.forEach(id => { if (api.byId(id)) { api.addToBag(id, 1); count++; } });
      return {
        thought: `Added remembered bundle (${count} items) to Enquiry Bag.`,
        text: `Added all **${count}** items from my suggestion to your Enquiry Bag! Want me to open your bag for WhatsApp?`,
        chips: ["Open bag", "Clear bag"]
      };
    }

    if (/\b(remove|delete|drop)\b/.test(lc)) {
      const hits = findExplicitProducts(clean, tok, api);
      const target = hits[0] || (memory.lastProductIds[0] ? api.byId(memory.lastProductIds[0]) : null);
      if (target) {
        const removed = api.removeFromBag(target.id);
        return {
          thought: `Executing action: remove ${target.name}.`,
          text: removed ? `Removed **${target.name}** from your Enquiry Bag.` : `${target.name} wasn't in your bag right now.`,
          chips: ["My bag", "Explore products"]
        };
      }
    }

    if (/\b(add|put|include)\b/.test(lc) && !/no added sugar|add water|additive/.test(lc)) {
      const qty = parseQty(clean);
      let hits = findExplicitProducts(clean, tok, api);
      if (!hits.length && /\b(it|that|this|one)\b/.test(lc) && memory.lastProductIds[0]) {
        hits = [api.byId(memory.lastProductIds[0])].filter(Boolean);
      }
      if (hits.length) {
        const target = hits[0];
        api.addToBag(target.id, qty);
        memory.lastProductIds = [target.id];
        const warn = !isSafeForUser(target) ? `\nHeads-up: you mentioned avoiding ${[...memory.avoidAllergens].join(", ")} earlier — check the pack label!` : "";
        return {
          thought: `Parsed qty=${qty}, product="${target.name}". Updated bag & remembered context.`,
          text: `Done! Added **${qty} × ${target.name}** to your Enquiry Bag.${warn}`,
          cards: [target],
          chips: ["Open bag", "What pairs with it?", "Compare with another"]
        };
      }
    }

    // Filter / scroll commands
    if (/(show|filter|scroll|go\s*to|jump\s*to)\b/.test(lc)) {
      if (/breakfast|idli|dosa|cereal/.test(lc)) { api.filterAndScroll("breakfast"); return { thought: "Filtering catalogue to Breakfast & meals.", text: "Filtered to **Breakfast & meals** and scrolled you there!", cards: api.getProducts().filter(p => p.category === "breakfast"), chips: ["Compare them", "Add 1 millet cereal"] }; }
      if (/snack|laddu|sweet/.test(lc)) { api.filterAndScroll("snacks"); return { thought: "Filtering catalogue to Wholesome snacks.", text: "Showing both traditional almond laddus!", cards: api.getProducts().filter(p => p.category === "snacks"), chips: ["Compare both laddus", "Add 1 curry leaf laddu"] }; }
      if (/pantry|dal|salt|chutney/.test(lc)) { api.filterAndScroll("pantry"); return { thought: "Filtering catalogue to Pantry essentials.", text: "Filtered to **Pantry essentials**!", cards: api.getProducts().filter(p => p.category === "pantry"), chips: ["What is Semman?", "Moringa salt uses"] }; }
      if (/story|founder|hema/.test(lc)) { api.scrollTo("#story"); return { thought: "Navigating to Founder Story.", text: "Scrolled straight to S. Hemamalini's story.", chips: ["How do I order?"] }; }
      if (/compass|quiz|match/.test(lc)) { api.scrollTo("#compass"); return { thought: "Navigating to Taste Compass.", text: "Scrolled to the Taste Compass matcher!", chips: ["Plan my day"] }; }
      if (/card|contact|address|download/.test(lc)) { api.scrollTo("#contact"); return { thought: "Navigating to Contact & Business Card.", text: "Scrolled to Orders, Contacts & the official Business Card.", chips: ["FSSAI & location"] }; }
      if (/product|menu|all/.test(lc)) { api.filterAndScroll("all"); return { thought: "Showing full 7-product catalogue.", text: "Showing all 7 active AHARVANA products!", chips: ["Plan my day", "Compare snacks"] }; }
    }

    // 2. SIDE-BY-SIDE COMPARISON ENGINE ("compare X vs Y", "difference between", "which is faster")
    if (tok.concepts.has("compare") || /\bvs\b|faster|quicker|sweeter/.test(lc)) {
      let pair = findExplicitProducts(clean, tok, api);
      if (pair.length < 2 && /laddu|snack/.test(lc)) {
        pair = [api.byId("curry-almond-laddu"), api.byId("sesame-almond-laddu")].filter(Boolean);
      } else if (pair.length < 2 && /breakfast/.test(lc)) {
        pair = [api.byId("multi-millet-cereal"), api.byId("idli-dosa-premix")].filter(Boolean);
      } else if (pair.length < 2 && memory.lastProductIds.length >= 2) {
        pair = memory.lastProductIds.slice(0, 2).map(api.byId).filter(Boolean);
      } else if (pair.length === 1 && memory.lastProductIds[0] && memory.lastProductIds[0] !== pair[0].id) {
        pair = [pair[0], api.byId(memory.lastProductIds[0])].filter(Boolean);
      }
      if (pair.length >= 2) {
        const [a, b] = pair;
        const ma = PRODUCT_META[a.id], mb = PRODUCT_META[b.id];
        const faster = a.prepMins <= b.prepMins ? a : b;
        memory.lastProductIds = [a.id, b.id];
        memory.lastBundleIds = [a.id, b.id];
        return {
          thought: `Comparing prep time, flavour profile & ingredients: ${a.name} vs ${b.name}.`,
          text: `**${a.name}** vs **${b.name}**\n• Prep: ${a.prep} vs ${b.prep}\n• Flavour: ${ma.sweet} vs ${mb.sweet}\n• Standout: ${a.badge} vs ${b.badge}\n\n**Quick verdict:** Pick **${faster.name}** if speed matters most — or grab both for variety!`,
          cards: [a, b],
          chips: ["Add both", `Add 1 ${a.name.split(" ")[0]}`, `Add 1 ${b.name.split(" ")[0]}`]
        };
      }
    }

    // 3. DAY PLAN / GOAL / STARTER BUNDLE REASONING
    if (tok.concepts.has("plan") || /(starter|bundle|plan my|full day|balanced|what should i try|for my parents|for kids|busy)/.test(lc)) {
      const bf = api.getProducts().find(p => p.category === "breakfast" && (memory.preferQuick ? p.prepMins <= 5 : true) && isSafeForUser(p)) || api.byId("multi-millet-cereal");
      const sn = api.getProducts().find(p => p.category === "snacks" && isSafeForUser(p)) || api.byId("curry-almond-laddu");
      const pt = api.getProducts().find(p => p.category === "pantry" && (bf?.id === "idli-dosa-premix" ? p.id === "groundnut-chutney-premix" : p.id === "sprouted-toor-dal") && isSafeForUser(p)) || api.byId("moringa-sea-salt");
      const bundle = [bf, sn, pt].filter(Boolean);
      memory.lastBundleIds = bundle.map(x => x.id);
      memory.lastProductIds = [bundle[0]?.id];
      const angle = /parent|elder|senior|family/.test(lc) ? "family-friendly, comforting"
        : /kid|child|school/.test(lc) ? "kid-friendly, tiffin-ready"
        : /busy|fast|quick/.test(lc) ? "minimal-prep, busy-day"
        : "balanced whole-food";
      return {
        thought: `Assembled a ${angle} 3-item bundle (respecting ${memory.avoidAllergens.size ? "avoiding " + [...memory.avoidAllergens].join(", ") : "all categories"}).`,
        text: `Here's a thoughtful **${angle} trio** from AHARVANA:\n• **Morning:** ${bf.name} (${bf.prep})\n• **Snack:** ${sn.name} (${PRODUCT_META[sn.id].sweet})\n• **Pantry:** ${pt.name} (${pt.badge})\n\nWant me to add this whole bundle to your Enquiry Bag?`,
        cards: bundle,
        chips: ["Add this bundle", "Compare breakfast", "How do I order?"]
      };
    }

    // 4. FOLLOW-UP CONTEXT REASONING ("is it sweet?", "how do I make it?", "what pairs with it?", "tell me more")
    const hasGlobalFactIntent = ["price", "order", "fssai", "location", "founder", "medical"].some(c => tok.concepts.has(c));
    const lastP = memory.lastProductIds[0] ? api.byId(memory.lastProductIds[0]) : null;
    if (!hasGlobalFactIntent && lastP && /\b(it|this|that|more|why|other one|else)\b/.test(lc) && !findExplicitProducts(clean, tok, api).some(x => x.id !== lastP.id)) {
      const m = PRODUCT_META[lastP.id];
      if (/other|else|different|another/.test(lc)) {
        const alt = api.getProducts().find(p => p.category === lastP.category && p.id !== lastP.id) || api.byId(m.pair);
        if (alt) {
          memory.lastProductIds = [alt.id];
          return {
            thought: `Finding another option in the same mood as ${lastP.name}.`,
            text: `For a different take, check out **${alt.name}** — ${PRODUCT_META[alt.id].why}.`,
            cards: [alt],
            chips: ["Compare both", "Add it to bag"]
          };
        }
      }
      if (/pair|with|serve|combo/.test(lc)) {
        const mate = api.byId(m.pair);
        if (mate) {
          memory.lastBundleIds = [lastP.id, mate.id];
          return {
            thought: `Matched complementary flavour/meal pairing for ${lastP.name}.`,
            text: `**${lastP.name}** pairs naturally with **${mate.name}** (${PRODUCT_META[mate.id].why}).`,
            cards: [lastP, mate],
            chips: ["Add both", "Open bag"]
          };
        }
      }
      if (/prep|make|cook|use|how|more/.test(lc)) {
        return {
          thought: `Recalling details for ${lastP.name}.`,
          text: `**${lastP.name}** (${lastP.prep}): ${lastP.desc}\n• ${lastP.bullets.join("\n• ")}\nAsk us on WhatsApp for exact pack-specific instructions.`,
          cards: [lastP],
          chips: ["Add it to bag", "What pairs with it?"]
        };
      }
      if (/sweet|sugar|date/.test(lc)) {
        return {
          thought: `Checking sweetness profile of ${lastP.name}.`,
          text: `**${lastP.name}** is **${m.sweet}** — and remember, AHARVANA never uses refined sugar or flour!`,
          cards: [lastP],
          chips: ["Add it to bag", "Allergens"]
        };
      }
      if (/nut|almond|peanut|allerg|safe/.test(lc)) {
        const alText = m.allergens.length ? `Contains / involves: **${m.allergens.join(", ")}** (always double-check your pack label!).` : "No nuts listed in our headline highlights — still always verify the physical pack label for cross-contact & allergens.";
        return { thought: `Checking allergen highlights for ${lastP.name}.`, text: `**${lastP.name}**: ${alText}`, cards: [lastP], chips: ["Add it to bag", "Other options"] };
      }
    }

    // 5. GREETINGS / THANKS / IDENTITY
    if (/^(hi+|hello+|hey+|vanakkam|namaste|yo+|good\s*(morning|afternoon|evening)|sup)\b/.test(lc)) {
      return {
        thought: "Friendly greeting.",
        text: pick([
          "Vanakkam! I'm Vana — AHARVANA's pantry guide. Tap any question above, ask me to compare two dishes, mention allergies, or say \"plan my day\"!",
          "Hey! Ready to help you pick wholesome South Indian staples. Try asking \"compare both laddus\", \"I'm allergic to peanuts\", or \"add 2 millet cereal\"!"
        ]),
        chips: ["Plan my day", "Compare both laddus", "How do I order?"]
      };
    }
    if (/^(thank|thanks|thx|tq|awesome|nice|cool|great|super|love it|ok|okay|got it)\b/.test(lc)) {
      return { thought: "Acknowledging politely.", text: "Happy to help! Anything else you want to compare, add, or check?", chips: ["Open bag", "Plan my day", "FSSAI & location"] };
    }
    if (/^(bye|goodbye|see ya|cya)\b/.test(lc)) {
      return { thought: "Wrapping up conversation.", text: "Take care and eat well! Your Enquiry Bag is right here whenever you're ready.", chips: ["Open bag"] };
    }
    if (/\b(who are you|what are you|are you ai|how do you work|what can you do)\b/.test(lc)) {
      return {
        thought: "Sharing what I can help with.",
        text: "I'm **Vana**, your AHARVANA pantry guide. I can help you with:\n• Quick recommendations (*\"breakfast ideas\"*)\n• Side-by-side comparisons (*\"compare millet vs idli\"*)\n• Allergy filtering (*\"I'm allergic to peanuts\"*)\n• Curated bundles (*\"plan my day\"*)\n• Enquiry bag actions (*\"add 2 millet cereal\"*, *\"open bag\"*)",
        chips: ["Plan my day", "Compare both laddus", "Add 1 millet cereal"]
      };
    }

    // 6. INGREDIENT & CARE KNOWLEDGE
    for (const qa of INGREDIENT_QA) {
      if (qa.re.test(lc)) {
        const prod = qa.prod ? api.byId(qa.prod) : null;
        if (prod) memory.lastProductIds = [prod.id];
        return {
          thought: qa.thought,
          text: qa.text,
          cards: prod ? [prod] : [],
          chips: prod ? ["Add it to bag", "What pairs with it?", "How do I order?"] : ["Explore products", "How do I order?"]
        };
      }
    }

    // 7. FACTUAL BUSINESS INTENTS (Multi-intent aware!)
    const answers = [];
    const thoughts = [];
    if (tok.concepts.has("medical")) {
      thoughts.push("medical disclaimer");
      answers.push("**Health note:** AHARVANA products are everyday wholesome foods — **not** medical treatments for diabetes, heart conditions, or weight loss. Founder S. Hemamalini's personal experience inspired our minimally processed focus, so always consult your healthcare professional for medical advice.");
    }
    if (tok.concepts.has("fssai") || tok.concepts.has("location")) {
      thoughts.push("FSSAI & Villupuram address");
      answers.push(`**Contact & licensing:** FSSAI Lic. No. **${api.brand.fssai}**\nAddress: ${api.brand.address}\nPhone / WhatsApp: ${api.brand.phones.join(" / ")}`);
    }
    if (tok.concepts.has("founder")) {
      thoughts.push("founder story");
      answers.push(`Founded by **${api.brand.founder}** (Founder & Proprietor) after losing her husband, mother, and father to diabetes and cardiac complications and receiving her own prediabetes diagnosis — turning personal loss into a mission for honest everyday South Indian food.`);
    }
    if (tok.concepts.has("order") || tok.concepts.has("price")) {
      thoughts.push("WhatsApp ordering & live pricing");
      answers.push(`**Ordering & pricing:** Because batches are farm-sourced, we confirm live prices, pack weights, and delivery options personally on WhatsApp or phone (${api.brand.phones.join(" / ")}). Add items to your Enquiry Bag and tap **Send enquiry on WhatsApp**!`);
    }
    if (tok.concepts.has("allergy") && answers.length === 0) {
      thoughts.push("allergen overview");
      answers.push("Several items contain **nuts and seeds** (almonds, groundnuts, sesame, flax). Always check the current physical pack label for complete ingredients and allergens — or tell me what to avoid (e.g. *\"I'm allergic to peanuts\"*) and I'll filter recommendations!");
    }
    if (tok.concepts.has("natural") && answers.length === 0) {
      thoughts.push("4 ingredient commitments");
      answers.push("Our 4 commitments: **100% all-natural**, **no refined sugar or flour** (dates used where sweetness belongs), **no artificial additives**, and **direct from local farmers**.");
    }
    if (tok.concepts.has("kids") && answers.length === 0) {
      thoughts.push("family suitability");
      answers.push("Yes — AHARVANA is made **\"From children to older adults — Tasty, yet healthy!\"** Families love Multi-Millet Cereal, No Rice Idli & Dosa Premix with Groundnut Chutney, and dates-sweetened Curry Leaf Laddus.");
    }
    if (tok.concepts.has("health") && answers.length === 0) {
      thoughts.push("everyday wellbeing pillars");
      answers.push("Across our range, ingredients naturally bring **plant protein, dietary fibre, healthy fats, everyday energy, micronutrients, naturally occurring antioxidants**, and support for a balanced metabolism. Check pack labels for exact values.");
    }
    if (tok.concepts.has("passport")) {
      setTimeout(() => api.openPassport(), 240);
      return { thought: "Opening Explorer Passport.", text: "Opening your Explorer Passport — see the milestones you've unlocked so far!", chips: ["Open bag"] };
    }

    if (answers.length) {
      return {
        thought: `Answered ${answers.length} question${answers.length > 1 ? "s" : ""}: ${thoughts.join(", ")}.`,
        text: answers.join("\n\n"),
        chips: ["Plan my day", "Open bag", "All products"]
      };
    }

    // 8. CONSTRAINT-SCORED PRODUCT SEARCH (fallback smart reasoning!)
    const ranked = scoreProducts(clean, tok, api).filter(x => x.score > 0 && x.safe);
    if (ranked.length) {
      const top = ranked.slice(0, ranked[0].score >= 5 ? 2 : 3).map(x => x.p);
      memory.lastProductIds = top.map(x => x.id);
      memory.lastBundleIds = top.map(x => x.id);
      return {
        thought: `Scored all 7 staples against "${tok.tokens.join(", ") || clean}" → top match: ${top[0].name}.`,
        text: top.length === 1
          ? `**${top[0].name}** (${top[0].badge} • ${top[0].prep})\n${top[0].desc}\n• ${top[0].bullets.join("\n• ")}`
          : `Based on what you asked, these **${top.length} staples** fit best:`,
        cards: top,
        chips: top.length > 1 ? ["Compare both", "Add all matches", "How do I order?"] : ["Add it to bag", "What pairs with it?", "How do I order?"]
      };
    }

    // 9. Smart clarifying reply
    return {
      thought: "Low confidence — asking a focused follow-up.",
      text: "I'm best at helping with AHARVANA foods & info. Try picking one of the questions above, or ask me about:\n• **\"plan my day\"** (builds a 3-item bundle)\n• **\"compare millet vs idli\"**\n• **\"I'm allergic to peanuts\"**\n• **Semman**, **moringa**, **storage**, **FSSAI**, or **ordering**!",
      chips: ["Plan my day", "Compare both laddus", "What is Semman?", "How do I order?"]
    };
  }

  window.VanaAI = {
    generateReply,
    reset: () => {
      memory.lastProductIds = [];
      memory.lastBundleIds = [];
      memory.avoidAllergens.clear();
      memory.preferQuick = false;
      memory.turns = 0;
    }
  };
})();
