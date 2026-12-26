/* ==========================================================
   VANA — Lightweight On-Device Mini-AI Engine
   100% client-side (zero API keys, zero network calls):
   - Typo-tolerant fuzzy token matching (Levenshtein distance)
   - Synonym expansion & intent scoring (TF-IDF style weights)
   - Entity extraction (product, quantity, action)
   - Multi-turn context memory (follow-ups like "add it", "is it sweet?")
   - Live site actions (add/remove bag, switch theme, filter & scroll)
   - Rich inline product cards inside chat replies
   ========================================================== */
(function () {
  const STOPWORDS = new Set([
    "a","an","the","is","are","was","were","am","be","been","do","does","did",
    "to","of","in","on","at","for","with","from","by","about","into","it","its",
    "this","that","these","those","i","me","my","you","your","we","our","us",
    "can","could","should","would","will","shall","may","might","have","has",
    "had","and","or","but","if","then","so","very","just","like","please","plz",
    "hey","tell","give","want","need","show","get","some","any","what","which",
    "how","who","where","when","why","bro","man","ya","u","ur","pls","kindly",
    "wat","wats","whats","number","num","tell","info","detail","details"
  ]);

  const SYNONYMS = {
    breakfast: ["morning","tiffin","brunch","am","bowl","cereal","idli","dosa","batter","start"],
    snack: ["snacks","teatime","evening","bite","bites","munch","munchies","hungry","laddu","ladoo","sweet","dessert"],
    sweet: ["sugar","sugary","dessert","jaggery","date","dates","sweetener","mithai","craving","sweetened"],
    millet: ["millets","flakes","grain","grains","cereal","ragi","oats","fibre","fiber","breakfast"],
    idli: ["idly","idlis","dosa","dosai","dosas","batter","rice","norice","lentil","premix","breakfast"],
    curry: ["karuveppilai","curryleaf","curryleaves","flax","almond","almonds","green","laddu","ladoo"],
    sesame: ["ellu","til","gingelly","white","black","laddu","ladoo","nutty","almond","almonds"],
    chutney: ["dip","side","groundnut","peanut","peanuts","powder","spicy","savoury","savory","water","instant"],
    dal: ["dhal","toor","thuvaram","paruppu","lentil","lentils","sprouted","semman","redsoil","soil","sambar","rasam","protein"],
    salt: ["moringa","murungai","kuppaimeni","herb","herbal","botanical","seasoning","sea","mineral","leaf","leaves"],
    order: ["buy","purchase","shop","checkout","get","deliver","delivery","ship","shipping","courier","whatsapp","call","phone","number","contact","reach"],
    price: ["cost","rate","mrp","rupee","rupees","rs","inr","expensive","cheap","budget","pack","weight","size","grams","kg","much"],
    fssai: ["license","licence","lic","certified","certification","approved","legal","trust","safe","registration","reg","number"],
    location: ["address","place","city","town","villupuram","tamilnadu","tamil","india","shop","store","visit","map","where","located","location","branch"],
    founder: ["owner","hema","hemamalini","story","behind","started","start","mission","purpose","who","made","creator","history","family"],
    health: ["healthy","nutrition","nutrients","protein","fibre","fiber","fat","fats","energy","antioxidant","metabolism","benefit","benefits","good"],
    medical: ["diabetes","diabetic","sugarpatient","prediabetes","bp","heart","cardiac","weightloss","weight","diet","cure","treat","disease","doctor","medicine"],
    allergy: ["allergen","allergens","allergic","nut","nuts","peanut","gluten","dairy","lactose","vegan","veg","vegetarian","ingredients","label"],
    kids: ["kid","child","children","baby","elder","elders","old","senior","seniors","parents","grandparents","family","everyone","age"],
    natural: ["organic","chemical","preservative","preservatives","additive","additives","refined","maida","artificial","clean","pure","farmer","farmers"],
    pair: ["combo","combine","together","with","serve","eat","prepare","prep","cook","make","recipe","instructions","use","uses"],
    theme: ["color","colour","look","golden","heritage","forest","green","red","dark","mood","ambience","style"],
    bag: ["cart","basket","list","enquiry","summary","total","items","clear","empty"],
    passport: ["badge","badges","milestone","milestones","journey","progress","points","achievement"]
  };

  // Reverse synonym map for fast expansion
  const WORD_TO_CANON = {};
  Object.entries(SYNONYMS).forEach(([canon, list]) => {
    WORD_TO_CANON[canon] = canon;
    list.forEach(w => { WORD_TO_CANON[w] = canon; });
  });
  const VOCAB = Object.keys(WORD_TO_CANON);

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
      // Fuzzy typo match (only for tokens length >= 4)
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

  // Product matcher using exact + synonym + fuzzy scoring
  const PRODUCT_KEYS = {
    "multi-millet-cereal": ["millet", "cereal", "flakes", "grain", "bowl"],
    "idli-dosa-premix": ["idli", "idly", "dosa", "dosai", "norice", "batter", "lentil"],
    "curry-almond-laddu": ["curry", "curryleaf", "karuveppilai", "flax", "dates", "green"],
    "sesame-almond-laddu": ["sesame", "ellu", "til", "gingelly", "nutty"],
    "groundnut-chutney-premix": ["chutney", "groundnut", "peanut", "water", "dip"],
    "sprouted-toor-dal": ["dal", "dhal", "toor", "thuvaram", "semman", "sprouted", "redsoil", "sambar"],
    "moringa-sea-salt": ["salt", "moringa", "murungai", "kuppaimeni", "sea", "herbal"]
  };

  function findMatchingProducts(raw, ctx, api) {
    const { tokens, concepts, clean } = tokenize(raw);
    const list = api.getProducts();
    const scored = list.map(p => {
      let score = 0;
      const nameL = normalizeText(p.name);
      if (clean && nameL.includes(clean) && clean.length >= 4) score += 10;
      const keys = PRODUCT_KEYS[p.id] || [];
      tokens.forEach(t => {
        if (keys.includes(t)) score += 4;
        else if (nameL.includes(t) && t.length >= 3) score += 3;
        else if (p.tags.includes(t)) score += 1.5;
        else if (p.shortDesc.toLowerCase().includes(t)) score += 1;
      });
      if (concepts.has("millet") && p.id === "multi-millet-cereal") score += 3;
      if (concepts.has("idli") && p.id === "idli-dosa-premix") score += 3;
      if (concepts.has("curry") && p.id === "curry-almond-laddu") score += 3;
      if (concepts.has("sesame") && p.id === "sesame-almond-laddu") score += 3;
      if (concepts.has("chutney") && p.id === "groundnut-chutney-premix") score += 3;
      if (concepts.has("dal") && p.id === "sprouted-toor-dal") score += 3;
      if (concepts.has("salt") && p.id === "moringa-sea-salt") score += 3;
      if (concepts.has("breakfast") && p.category === "breakfast") score += 2;
      if (concepts.has("snack") && p.category === "snacks") score += 2;
      if (concepts.has("sweet") && p.category === "snacks") score += 2.2;
      return { p, score };
    }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);

    // Specific disambiguation for "laddu" without curry/sesame
    if (!scored.length && (clean.includes("laddu") || clean.includes("ladoo"))) {
      return list.filter(p => p.category === "snacks");
    }
    return scored.map(x => x.p);
  }

  // Conversation memory
  const memory = { lastProductId: null, lastTopic: null, turns: 0 };

  // Structured Knowledge Base for weighted intent scoring
  const KB = [
    {
      id: "greet",
      concepts: [],
      regex: /^(hi+|hello+|hey+|vanakkam|namaste|yo+|good\s*(morning|afternoon|evening)|sup)\b/,
      score: 9,
      reply: () => ({
        text: "Vanakkam! I'm Vana — AHARVANA's built-in smart guide. I can recommend foods, answer ingredient/FSSAI/ordering questions, switch themes, or even add items straight to your WhatsApp Enquiry Bag!",
        chips: ["Recommend something", "Breakfast ideas", "Add 2 millet cereal", "How do I order?"]
      })
    },
    {
      id: "thanks",
      concepts: [],
      regex: /\b(thank|thanks|thx|tq|awesome|nice|cool|great|super|love it|ok|okay|got it)\b/,
      score: 7,
      reply: () => ({
        text: "Always happy to help! Let me know if you want to pair items, check ingredients, or send your enquiry on WhatsApp.",
        chips: ["My bag", "Breakfast ideas", "FSSAI & location"]
      })
    },
    {
      id: "bye",
      concepts: [],
      regex: /\b(bye|goodbye|see ya|cya|later)\b/,
      score: 8,
      reply: () => ({
        text: "Take care and eat well! Your Enquiry Bag and Journey Passport stay saved right here on your device whenever you return.",
        chips: ["My bag"]
      })
    },
    {
      id: "who_vana",
      concepts: [],
      regex: /\b(who are you|what are you|are you ai|are you real|what can you do|help)\b/,
      score: 8,
      reply: () => ({
        text: "I'm Vana — a lightweight on-device smart assistant built right into this website (no external API or tracking). I understand typos, follow-up questions, product searches, and live actions like:\n• \"add 2 curry leaf laddu\"\n• \"switch to golden hour\"\n• \"show breakfast\"\n• \"is it vegan / nutty?\"\n• \"how do I order?\"",
        chips: ["Show breakfast", "Switch to Golden Hour", "Add 1 sesame laddu"]
      })
    },
    {
      id: "medical",
      concepts: ["medical"],
      score: 5,
      reply: () => ({
        text: "Important note: AHARVANA products are everyday wholesome foods — NOT medical treatments or guaranteed remedies for diabetes, heart conditions, or weight loss. Founder S. Hemamalini's personal journey inspired our focus on minimally processed ingredients, but please always consult your doctor before changing any medical treatment.",
        chips: ["Founder story", "No added sugar?", "Allergens"]
      })
    },
    {
      id: "semman",
      concepts: [],
      regex: /\b(semman|red\s*soil|redsoil)\b/,
      score: 6,
      reply: (ctx, api) => {
        const dal = api.byId("sprouted-toor-dal");
        if (dal) memory.lastProductId = dal.id;
        return {
          text: "Semman is traditional Tamil Nadu red-soil processing! Our Red Soil Sprouted Toor Dal combines natural sprouting with this heritage method and contains no additives, as stated in our product information.",
          cards: dal ? [dal] : [],
          chips: ["Add it to bag", "How do I order?", "All products"]
        };
      }
    },
    {
      id: "fssai_location",
      concepts: ["fssai", "location"],
      score: 4,
      reply: (ctx, api) => {
        const b = api.brand;
        return {
          text: `AHARVANA is FSSAI licensed (Lic. No. ${b.fssai}) and based at:\n${b.address}\n\nPhone / WhatsApp: ${b.phones.join(" / ")}`,
          chips: ["How do I order?", "Download card", "Founder story"]
        };
      }
    },
    {
      id: "founder",
      concepts: ["founder"],
      score: 4,
      reply: (ctx, api) => ({
        text: `AHARVANA was founded by ${api.brand.founder} (Founder & Proprietor) in Villupuram, Tamil Nadu. After losing her husband, mother, and father to diabetes and cardiac complications and receiving her own prediabetes diagnosis, she turned to mindful nutrition — creating minimally processed South Indian staples that taste great for every generation.`,
        chips: ["Everyday wellbeing", "Explore products", "How do I order?"]
      })
    },
    {
      id: "order_price",
      concepts: ["order", "price"],
      score: 3.5,
      reply: (ctx, api) => {
        const b = api.brand;
        return {
          text: `We keep ordering personal via WhatsApp or phone — no online payment or hidden fees. Because batches are farm-sourced and freshly packed, we confirm current pack weights, live pricing, and delivery options directly when you enquire.\n\nCall / WhatsApp: ${b.phones[0]} or ${b.phones[1]}.\nTip: Say "open bag" after adding items and I'll build your pre-filled WhatsApp message!`,
          chips: ["Open bag", "Add 1 millet cereal", "FSSAI & location"]
        };
      }
    },
    {
      id: "allergens",
      concepts: ["allergy"],
      score: 4,
      reply: () => ({
        text: "Good question! Several AHARVANA items contain nuts and seeds (almonds, groundnuts, sesame seeds, and flax seeds). Always check the current physical pack label for complete ingredients and allergen information, and ask us directly on WhatsApp if you have a specific sensitivity.",
        chips: ["Curry Leaf Laddu", "Multi-Millet Cereal", "How do I order?"]
      })
    },
    {
      id: "natural_clean",
      concepts: ["natural"],
      score: 3.5,
      reply: () => ({
        text: "Our 4 core commitments:\n1. 100% All-Natural ingredients\n2. No Refined Sugar or Refined Flour (dates used for natural sweetness where needed)\n3. No Artificial Additives\n4. Direct from Local Farmers (including traditional Semman red-soil processing).",
        chips: ["Explore products", "Everyday wellbeing", "Naturally sweet"]
      })
    },
    {
      id: "kids_seniors",
      concepts: ["kids"],
      score: 4,
      reply: () => ({
        text: "Yes! Our positioning is \"From children to older adults — Tasty, yet healthy!\" Favorites for families include Multi-Millet Cereal for mornings, No Rice Idli & Dosa Premix with Groundnut Chutney for tiffin, and dates-sweetened Curry Leaves & Almonds Laddu for snack time.",
        chips: ["Breakfast ideas", "Naturally sweet", "Allergens"]
      })
    },
    {
      id: "wellness",
      concepts: ["health"],
      score: 3,
      reply: () => ({
        text: "Across our whole-grain, pulse, nut, seed, and botanical range, our ingredients naturally bring: plant protein, dietary fibre, healthy fats, everyday energy, micronutrients, naturally occurring antioxidants, and support for a healthy metabolism inside a balanced diet. Always check pack labels for exact values.",
        chips: ["Red Soil Toor Dal", "Moringa Sea Salt", "Multi-Millet Cereal"]
      })
    },
    {
      id: "passport",
      concepts: ["passport"],
      score: 4,
      reply: () => ({
        text: "The Explorer Passport tracks 4 fun local milestones stored only in your browser: Compass Explorer, Pantry Browser, Story Reader, and Enquiry Builder. Want me to open it?",
        action: api => api.openPassport(),
        chips: ["Open bag", "Take Taste Compass"]
      })
    }
  ];

  function generateReply(raw, api) {
    memory.turns++;
    const clean = (raw || "").trim();
    const lc = clean.toLowerCase();
    const tok = tokenize(clean);

    // ---- 1. LIVE ACTION COMMANDS ----
    // Theme switching
    if (/(switch|change|set|make|use|turn).*(golden|orange|red|warm|campus)|^golden(\s*hour)?$/.test(lc)) {
      api.setTheme("golden");
      return { text: "Switched the site theme to Golden Hour! Say \"heritage theme\" anytime to switch back to forest green.", chips: ["Heritage theme", "Open bag"] };
    }
    if (/(switch|change|set|make|use|turn).*(heritage|green|forest|original|default)|^heritage(\s*forest)?$/.test(lc)) {
      api.setTheme("heritage");
      return { text: "Back to Heritage Forest — AHARVANA's signature deep green, warm cream & gold!", chips: ["Golden Hour theme", "Show products"] };
    }

    // Bag management
    if (/(clear|empty|reset)\s*(my\s*)?(bag|cart|list)/.test(lc)) {
      api.clearBag();
      return { text: "Cleared your Enquiry Bag! Tell me anytime if you'd like to add fresh items.", chips: ["Recommend something", "Breakfast ideas"] };
    }
    if (/(open|show|view|check|see)\s*(my\s*)?(bag|cart|basket|list|enquiry)|^my bag$|^checkout$/.test(lc)) {
      const items = api.getBag();
      if (!items.length) {
        return { text: "Your Enquiry Bag is empty right now. Say something like \"add 2 millet cereal\" or tap + Add on any card below!", chips: ["Add 2 millet cereal", "Breakfast ideas", "Naturally sweet"] };
      }
      setTimeout(() => api.openBag(), 280);
      return {
        text: `Opening your Enquiry Bag with ${items.map(i => `${i.qty} × ${api.byId(i.id)?.name}`).join(", ")}. You can review and tap "Send enquiry on WhatsApp" right there!`,
        chips: ["Clear bag", "Add something else"]
      };
    }

    // Remove from bag
    if (/\b(remove|delete|drop)\b/.test(lc)) {
      const hits = findMatchingProducts(clean, tok, api);
      const target = hits[0] || (memory.lastProductId ? api.byId(memory.lastProductId) : null);
      if (target) {
        const removed = api.removeFromBag(target.id);
        return {
          text: removed ? `Removed ${target.name} from your Enquiry Bag.` : `${target.name} wasn't in your bag right now.`,
          chips: ["My bag", "Explore products"]
        };
      }
    }

    // Add to bag (supports follow-up "add it" using memory!)
    if (/\b(add|put|include)\b/.test(lc) && !/no added sugar|add water|additive/.test(lc)) {
      const qty = parseQty(clean);
      let hits = findMatchingProducts(clean, tok, api);
      if (!hits.length && /\b(it|that|this|one)\b/.test(lc) && memory.lastProductId) {
        hits = [api.byId(memory.lastProductId)].filter(Boolean);
      }
      if (hits.length) {
        const target = hits[0];
        api.addToBag(target.id, qty);
        memory.lastProductId = target.id;
        return {
          text: `Done! Added ${qty} × ${target.name} to your Enquiry Bag. Want me to open your bag or suggest a pairing?`,
          cards: [target],
          chips: ["Open bag", "What pairs with it?", "Any other snacks?"]
        };
      }
    }

    // Filter & scroll commands
    if (/(show|filter|scroll|go\s*to|jump\s*to|open)\b/.test(lc)) {
      if (/breakfast|idli|dosa|cereal/.test(lc)) {
        api.filterAndScroll("breakfast");
        return { text: "Filtered the pantry to Breakfast & meals and scrolled you right there!", cards: api.getProducts().filter(p => p.category === "breakfast"), chips: ["Add 1 millet cereal", "What pairs with it?"] };
      }
      if (/snack|laddu|sweet/.test(lc)) {
        api.filterAndScroll("snacks");
        return { text: "Showing Wholesome snacks — both traditional almond laddus!", cards: api.getProducts().filter(p => p.category === "snacks"), chips: ["Which has dates?", "Add 1 curry leaf laddu"] };
      }
      if (/pantry|dal|salt|chutney/.test(lc)) {
        api.filterAndScroll("pantry");
        return { text: "Filtered to Pantry essentials!", cards: api.getProducts().filter(p => p.category === "pantry"), chips: ["Tell me about Semman dal", "Moringa salt uses"] };
      }
      if (/story|founder|hema/.test(lc)) { api.scrollTo("#story"); return { text: "Scrolled to S. Hemamalini's Founder Story.", chips: ["How do I order?"] }; }
      if (/compass|quiz|match/.test(lc)) { api.scrollTo("#compass"); return { text: "Scrolled to the Taste Compass matcher!", chips: ["Recommend something"] }; }
      if (/product|menu|all/.test(lc)) { api.filterAndScroll("all"); return { text: "Showing all 7 active AHARVANA products!", chips: ["Breakfast ideas", "Naturally sweet"] }; }
      if (/card|contact|address|download/.test(lc)) { api.scrollTo("#contact"); return { text: "Scrolled to Orders, Contacts & the official AHARVANA Business Card.", chips: ["FSSAI & location"] }; }
    }

    // ---- 2. FOLLOW-UP CONTEXT QUESTIONS ("is it sweet?", "how do I make it?", "what pairs with it?") ----
    const lastP = memory.lastProductId ? api.byId(memory.lastProductId) : null;
    if (lastP && /\b(it|this|that)\b/.test(lc) && !findMatchingProducts(clean, tok, api).some(x => x.id !== lastP.id && tok.tokens.length > 1)) {
      if (/pair|with|serve|go with|combo/.test(lc)) {
        const pairMap = {
          "idli-dosa-premix": "groundnut-chutney-premix",
          "groundnut-chutney-premix": "idli-dosa-premix",
          "multi-millet-cereal": "curry-almond-laddu",
          "curry-almond-laddu": "sesame-almond-laddu",
          "sesame-almond-laddu": "curry-almond-laddu",
          "sprouted-toor-dal": "moringa-sea-salt",
          "moringa-sea-salt": "sprouted-toor-dal"
        };
        const mate = api.byId(pairMap[lastP.id]);
        if (mate) {
          return {
            text: `${lastP.name} pairs brilliantly with ${mate.name}!`,
            cards: [lastP, mate],
            chips: [`Add 1 ${mate.name.split(" ")[0]}`, "Open bag"]
          };
        }
      }
      if (/prep|make|cook|use|how/.test(lc)) {
        return {
          text: `${lastP.name} (${lastP.prep}): ${lastP.desc}\nKey details: ${lastP.bullets.join(" • ")}. Ask us on WhatsApp for exact pack-specific instructions!`,
          cards: [lastP],
          chips: ["Add it to bag", "What pairs with it?"]
        };
      }
      if (/sweet|sugar|date/.test(lc)) {
        const sweetMsg = lastP.id === "curry-almond-laddu"
          ? "Yes, naturally sweetened with dates — no refined sugar!"
          : lastP.id === "sesame-almond-laddu"
          ? "It's a traditional nutty laddu snack — check the pack label or ask us on WhatsApp for the exact sweetener details."
          : lastP.id === "multi-millet-cereal"
          ? "It states \"no added sugar\" on our cereal label, with natural sweetness from dried fruits."
          : "No — this is a savoury/pantry staple, not a sweet item.";
        return { text: `${lastP.name}: ${sweetMsg}`, cards: [lastP], chips: ["Add it to bag", "Allergens"] };
      }
      if (/nut|almond|peanut|allerg/.test(lc)) {
        return { text: `Check the pack label for full allergen info on ${lastP.name}. Its listed highlights: ${lastP.bullets.join(" • ")}.`, cards: [lastP], chips: ["How do I order?", "Add it to bag"] };
      }
    }

    // ---- 3. KNOWLEDGE BASE / INTENT SCORING ----
    let bestKB = null, bestScore = 0;
    for (const entry of KB) {
      let s = 0;
      if (entry.regex && entry.regex.test(lc)) s += entry.score;
      entry.concepts.forEach(c => { if (tok.concepts.has(c)) s += entry.score; });
      if (s > bestScore) { bestScore = s; bestKB = entry; }
    }

    // Product hits
    const prodHits = findMatchingProducts(clean, tok, api);
    const strongProductAsk = prodHits.length > 0 && (
      tok.concepts.has("breakfast") || tok.concepts.has("snack") || tok.concepts.has("sweet") ||
      tok.concepts.has("millet") || tok.concepts.has("idli") || tok.concepts.has("curry") ||
      tok.concepts.has("sesame") || tok.concepts.has("chutney") || tok.concepts.has("dal") ||
      tok.concepts.has("salt") || tok.concepts.has("pair") ||
      /tell me|what is|explain|describe|recommend|suggest|best|popular|which|show|list|all product/.test(lc)
    );

    // Strong factual intents always beat accidental product word matches
    const factualIntent = bestKB && bestScore >= 3 && ["semman", "fssai_location", "founder", "medical", "allergens", "order_price", "kids_seniors", "natural_clean", "greet", "thanks", "bye", "who_vana", "passport"].includes(bestKB.id);
    if (factualIntent && !tok.concepts.has("pair")) {
      const out = bestKB.reply(tok, api);
      if (bestKB.action) bestKB.action(api);
      return out;
    }

    if (strongProductAsk && bestScore < 6) {
      // Check pairing question
      if (tok.concepts.has("pair") && prodHits.length >= 1) {
        const p = prodHits[0];
        memory.lastProductId = p.id;
        return {
          text: `Here's ${p.name} (${p.badge} • ${p.prep}): ${p.desc}\nAsk us on WhatsApp for pack-specific prep & culinary tips!`,
          cards: prodHits.slice(0, 2),
          chips: ["Add it to bag", "Open bag", "How do I order?"]
        };
      }
      if (prodHits.length === 1) {
        const p = prodHits[0];
        memory.lastProductId = p.id;
        return {
          text: `**${p.name}** (${p.categoryLabel} • ${p.prep})\n${p.desc}\n• ${p.bullets.join("\n• ")}`,
          cards: [p],
          chips: ["Add it to bag", "What pairs with it?", "How do I order?"]
        };
      }
      memory.lastProductId = prodHits[0].id;
      const top = prodHits.slice(0, 3);
      return {
        text: `Here are the best matches from AHARVANA (${top.map(x => x.name).join(", ")}):`,
        cards: top,
        chips: ["What pairs with it?", "How do I order?", "Allergens"]
      };
    }

    if (/recommend|suggest|best|popular|favourite|favorite|what should|all product|list/.test(lc)) {
      const picks = [api.byId("multi-millet-cereal"), api.byId("idli-dosa-premix"), api.byId("curry-almond-laddu")].filter(Boolean);
      memory.lastProductId = picks[0]?.id;
      return {
        text: "Our top crowd-pleasing picks to start with are Multi-Millet Cereal (mornings), No Rice Idli & Dosa Premix (classic tiffin), and Curry Leaves & Almonds Laddu (dates-sweetened snack):",
        cards: picks,
        chips: ["Add 1 millet cereal", "All 7 products", "How do I order?"]
      };
    }

    if (bestKB && bestScore >= 3) {
      const out = bestKB.reply(tok, api);
      if (bestKB.action) bestKB.action(api);
      return out;
    }

    // Fallback: if any product matched even weakly, show it!
    if (prodHits.length) {
      memory.lastProductId = prodHits[0].id;
      return {
        text: `I think you're asking about ${prodHits.slice(0, 2).map(p => p.name).join(" or ")} — here's a quick look:`,
        cards: prodHits.slice(0, 2),
        chips: ["Add it to bag", "What pairs with it?", "How do I order?"]
      };
    }

    // Smart clarifying fallback
    return {
      text: "I didn't quite catch that — since I run 100% on-device with no external AI server, try asking about a product (millet, idli, laddu, chutney, dal, salt), ingredients/allergens, FSSAI & location, ordering, or commands like \"add 2 millet cereal\" or \"golden theme\".",
      chips: ["Recommend something", "How do I order?", "FSSAI & location", "Founder story"]
    };
  }

  window.VanaAI = { generateReply, reset: () => { memory.lastProductId = null; memory.lastTopic = null; memory.turns = 0; } };
})();
