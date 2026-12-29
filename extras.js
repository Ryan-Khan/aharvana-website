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
      longDesc: "Built for calm, unhurried weekday mornings without refined sugar or rice-heavy batters. Rotate between a warm bowl of nutty millet flakes and crisp golden lentil dosas with fresh roasted groundnut chutney in minutes.",
      whoFor: ["Busy mornings", "Family breakfasts", "No added sugar"],
      routine: [
        ["Quick bowl", "Multi-Millet Cereal", "Serve crisp millet flakes with warm milk or curd for a satisfying 2–5 minute start."],
        ["Classic tiffin", "No Rice Idli & Dosa", "Prepare fluffy idlis or crisp golden dosas from our thoughtful lentil-based premix."],
        ["Instant side", "Groundnut Chutney", "Just add water and stir for authentic roasted groundnut chutney in seconds."]
      ],
      notes: [
        "100% all-natural ingredients with zero refined sugar or flour.",
        "Contains nuts & groundnuts (Multi-Millet Cereal & Chutney Premix) — always check pack labels.",
        "Pack sizes, weights & live pricing confirmed personally via WhatsApp from Villupuram."
      ],
      items: ["multi-millet-cereal", "idli-dosa-premix", "groundnut-chutney-premix"],
      accent: "#9b3e1d"
    },
    {
      id: "evening-snack",
      tag: "Tea-time trio",
      title: "Wholesome Snack Box",
      desc: "Dates-sweetened Curry Leaf & Sesame Almond Laddus paired with Moringa & Kuppaimeni infused sea salt.",
      longDesc: "A thoughtful tea-time and tiffin box trio combining traditional Tamil Nadu botanicals with natural dates sweetness and nutty crunch — zero refined sugar or artificial additives, plus our herbal coastal finishing salt.",
      whoFor: ["Tea-time bites", "Kids' tiffin boxes", "Dates-sweetened"],
      routine: [
        ["4 PM pause", "Curry Leaf & Almonds Laddu", "Enjoy with warm tea or coffee — aromatic roasted curry leaves rolled with almonds, flax seeds & dates."],
        ["Crunch boost", "Sesame & Almonds Laddu", "Classic nutty sesame and toasted almond energy bite, ready straight from the pack."],
        ["Daily finish", "Moringa & Kuppaimeni Salt", "Sprinkle lightly over warm meals, soups, or stir-fries for everyday herbal seasoning."]
      ],
      notes: [
        "Naturally sweetened with dates only — zero refined sugar or preservatives.",
        "Contains almonds & sesame seeds — check individual pack labels for allergen details.",
        "Small-batch packed in Villupuram (FSSAI Lic. No. 22425374000354)."
      ],
      items: ["curry-almond-laddu", "sesame-almond-laddu", "moringa-sea-salt"],
      accent: "#1f5534"
    },
    {
      id: "family-pantry",
      tag: "Complete kitchen",
      title: "Complete Family Pantry",
      desc: "All 4 everyday staples across breakfast, lunch dal, tea-time snack, and seasoning — built for every generation.",
      longDesc: "Our flagship starter assortment bringing AHARVANA across the whole day: hearty millet mornings, rice-free lentil tiffins, traditional red-soil (Semman) sprouted toor dal for family meals, and dates-sweetened curry leaf laddus.",
      whoFor: ["Every generation", "First-time buyers", "Full-day pantry"],
      routine: [
        ["Morning", "Millet Cereal or Idli/Dosa", "Alternate between 2–5 min whole-grain millet bowls and classic lentil-based idlis & dosas."],
        ["Lunch / Dinner", "Red Soil Sprouted Toor Dal", "Cook into comforting everyday sambar, rasam dal, or kootu with traditional Semman craft."],
        ["Evening snack", "Curry Leaf & Almonds Laddu", "Reach for a naturally sweet, homemade-style laddu with zero refined shortcuts."]
      ],
      notes: [
        "Covers breakfast, cooked family meals, and wholesome tea-time snacking in one enquiry.",
        "Contains nuts/almonds in cereal and laddus — check current pack labels for allergens.",
        "Send on WhatsApp for personalised pack recommendations, pricing, and dispatch timelines."
      ],
      items: ["multi-millet-cereal", "idli-dosa-premix", "sprouted-toor-dal", "curry-almond-laddu"],
      accent: "#693b1a"
    }
  ];

  const ORIGINS = [
    {
      id: "hq", x: 250.64, y: 442.35, label: "Villupuram HQ", badge: "HQ & Kitchen", isHq: true, align: "start",
      title: "Villupuram, Tamil Nadu",
      desc: "Home of AHARVANA — No. 33, Pillaiyar Koil Street, Thirunandhipuram (605651). Small-batch whole foods, FSSAI Lic. No. 22425374000354.",
      meta: "All 7 staples • Personal WhatsApp dispatch"
    },
    {
      id: "semman", x: 238.66, y: 460.16, label: "Semman Dal", badge: "Traditional Craft", align: "end",
      title: "Red Soil (Semman) Processing",
      desc: "Natural sprouting combined with Tamil Nadu's traditional red-soil Semman method preserves texture and heritage with no additives.",
      meta: "Featured in: Red Soil Sprouted Toor Dal"
    },
    {
      id: "millets", x: 230.18, y: 446.63, label: "Millet Belt", badge: "Whole Grains", align: "end",
      title: "Hardy South Indian Millets",
      desc: "Traditional millet flakes paired with roasted nuts, seeds, and dried fruits — hearty everyday energy with no added sugar.",
      meta: "Featured in: Multi-Millet Cereal"
    },
    {
      id: "curry", x: 229.78, y: 473.51, label: "Curry Leaf", badge: "Botanicals", align: "end",
      title: "Curry Leaves & Dates",
      desc: "Aromatic green curry leaves roasted and blended with almonds, flax seeds, and naturally sweet dates — zero refined sugar.",
      meta: "Featured in: Curry Leaves & Almonds Laddu"
    },
    {
      id: "moringa", x: 255.98, y: 460.52, label: "Sea Salt", badge: "Coastal & Herbal", align: "start",
      title: "Moringa, Kuppaimeni & Sea Salt",
      desc: "Coarse coastal sea salt infused with traditional moringa (murungai) and kuppaimeni extracts for everyday culinary seasoning.",
      meta: "Featured in: Moringa & Kuppaimeni Infused Sea Salt"
    },
    {
      id: "nuts", x: 244.28, y: 437.92, label: "Groundnuts", badge: "Protein & Crunch", align: "end",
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

  // Full end-to-end native Tamil translation map
  const TA_TEXT = {
    ".topbar-center": "பாரம்பரியத்தில் வேரூன்றிய ஆரோக்கிய உணவு. <button type='button' class='topbar-link' data-scroll='#compass'>உங்கள் தேர்வை கண்டறியவும் &#8599;</button>",
    ".topbar-right": "விழுப்புரம், தமிழ்நாடு &middot; FSSAI 22425374000354",
    ".brand-text small": "தூய முழு உணவுகள் &middot; சிற்றுண்டி",
    'a[data-section="flavour-stage"]': "சிறப்புகள்",
    'a[data-section="compass"]': "சுவை தேர்வு",
    'a[data-section="products"]': "பொருட்கள்",
    'a[data-section="story"]': "எங்கள் கதை",
    'a[data-section="contact"]': "ஆர்டர்",
    "#bagBtn > span": "பை",
    ".poster-top-meta": "<span>முழு உணவு. காலம்காலமான சமையல். உங்கள் மேசை.</span><span>100% இயற்கையானது. சுத்திகரிக்கப்பட்ட சர்க்கரை இல்லை.</span>",
    ".poster-wordmark": "<span>தூய்மை</span><i class='poster-dot'>.</i>",
    ".food-tag-left": "<i></i>பேரீச்சம்பழ இனிப்பு",
    ".food-tag-right": "<i></i>அரிசி இல்லா &middot; பருப்பு",
    ".food-tag-bowl": "<i></i>100% முழு சிறுதானியம்",
    ".poster-bl small": "வெறும் உணவு அல்ல. தினசரி ஊட்டச்சத்து.",
    ".poster-tagline": "<strong>பாரம்பரியத்தில்</strong><em class='serif-accent'>வேரூன்றியது.</em>",
    ".poster-cta": "பொருட்களைப் பார்க்க &#8599;",
    ".poster-br small": "பல சிறுதானிய சத்துணவு",
    ".poster-callout": "<strong>தூய்மை</strong><span>/ சர்க்கரை சேர்க்கப்படவில்லை.</span>",
    ".stage-top-head .eyebrow": "<span class='eyebrow-dot'></span>மூன்று சுவைகள் &middot; ஒரு நேர்மையான சமையலறை",
    ".stage-super-title": "சற்று அதிக பாரம்பரியம்.<br />மிக அதிக <em class='serif-accent'>ஆரோக்கியம்.</em>",
    "#stageAddBtn": "பையில் சேர்க்கவும் +",
    "#stageDetailBtn": "விவரங்கள்",
    ".stage-scroll-hint": "&#8595; உருட்டுக",
    ".moments-head .eyebrow": "<span class='eyebrow-dot'></span>சிறிய பழக்கங்களே பெரிய மாற்றம்",
    ".moments-super-title": "வெறும் சிற்றுண்டி அல்ல.<br />ஒரு இடைவேளை. ஒரு பழக்கம்.<br /><span class='moments-accent'>உங்கள் நாளின் சிறந்த நேரம்.</span>",
    ".moments-bg-word": "மரபு.",
    ".moments-caption-strip span": "&mdash; மேலும் பார்க்க கீழே உருட்டவும் &middot; விவரங்களுக்கு அழுத்தவும்",
    ".moments-side-note": "அவசர காலைகளுக்கும், அமைதியான மாலைகளுக்கும்.<br />தினசரி ஆரோக்கியமான சமையலறை.",
    ".moments-side-cta": "உங்கள் தேர்வை கண்டறியவும் &#8599;",
    ".marquee-track": "<span>100% இயற்கையானது <b>&#10035;</b> சர்க்கரை இல்லை <b>&#10035;</b> பாரம்பரிய சமையல் <b>&#10035;</b> விவசாயிகளிடம் நேரடியாக <b>&#10035;</b> அதிக புரதம் &amp; நார்ச்சத்து <b>&#10035;</b> விழுப்புரம், தமிழ்நாடு <b>&#10035;</b></span><span>100% இயற்கையானது <b>&#10035;</b> சர்க்கரை இல்லை <b>&#10035;</b> பாரம்பரிய சமையல் <b>&#10035;</b> விவசாயிகளிடம் நேரடியாக <b>&#10035;</b> அதிக புரதம் &amp; நார்ச்சத்து <b>&#10035;</b> விழுப்புரம், தமிழ்நாடு <b>&#10035;</b></span>",
    "#compass .eyebrow": "<span class='eyebrow-dot'></span>அஹர்வனா சுவை தேர்வு",
    "#compass .section-title": "உங்கள் சமையலறைக்கு <em class='serif-accent'>சரியான தேர்வு.</em>",
    "#compass .section-sub": "மூன்று எளிய குறிப்புகளைத் தேர்ந்தெடுங்கள் — உங்கள் தேவைக்கேற்ற அஹர்வனா பொருட்களை நாங்கள் பரிந்துரைப்போம்.",
    "#bundles .eyebrow": "<span class='eyebrow-dot'></span>தயாரான தொகுப்புகள்",
    "#bundles .section-title": "ஒரு சிறந்த <em class='serif-accent'>தொகுப்புடன்</em> தொடங்குங்கள்.",
    "#bundles .section-note": "ஒரே தட்டலில் அனைத்து பொருட்களையும் உங்கள் ஆர்டர் பையில் சேர்க்கலாம்.",
    "#products .eyebrow": "<span class='eyebrow-dot'></span>தினசரி ஆரோக்கிய உணவு",
    "#products .section-title": "எங்கள் <em class='serif-accent'>பொருட்களை</em> பாருங்கள்.",
    "#products .section-note": "7 பொருட்கள் &middot; விலை, அளவு மற்றும் விவரங்களுக்கு தொடர்பு கொள்ளவும்.",
    ".cat-tile[data-cat-tile='all'] strong": "அனைத்தும்",
    ".cat-tile[data-cat-tile='all'] small": "7 பொருட்கள்",
    ".cat-tile[data-cat-tile='breakfast'] strong": "காலை உணவு",
    ".cat-tile[data-cat-tile='breakfast'] small": "2 பொருட்கள்",
    ".cat-tile[data-cat-tile='snacks'] strong": "சிற்றுண்டி",
    ".cat-tile[data-cat-tile='snacks'] small": "2 லட்டுகள்",
    ".cat-tile[data-cat-tile='pantry'] strong": "சமையல் பொருட்கள்",
    ".cat-tile[data-cat-tile='pantry'] small": "3 பொருட்கள்",
    ".pill-btn[data-filter='all']": "அனைத்து பொருட்கள்",
    ".pill-btn[data-filter='breakfast']": "காலை உணவு",
    ".pill-btn[data-filter='snacks']": "சிற்றுண்டி",
    ".pill-btn[data-filter='pantry']": "சமையல் பொருட்கள்",
    "#printCatalogueBtn": "பட்டியல் PDF அச்சிடு",
    "#openBagFromMenu": "எனது பையைப் பார்க்க &rarr;",
    "#story .eyebrow": "<span class='eyebrow-dot'></span>நிறுவனர் கதை",
    "#story .section-title": "குடும்ப இழப்பில் பிறந்த <em class='serif-accent'>ஒரு இயக்கம்.</em>",
    ".emblem-caption-dark": "இயற்கையில் வேரூன்றியது",
    "#wellness .eyebrow": "<span class='eyebrow-dot'></span>ஊட்டச்சத்து &amp; நலன்",
    "#wellness .section-title": "சுவையானது, அதே நேரம் <em class='serif-accent'>ஆரோக்கியமானது.</em>",
    "#wellness .section-sub": "முழு தானியங்கள், பருப்புகள், விதைகள் மற்றும் பாரம்பரிய மூலிகைகள் — தினசரி சமச்சீரான உணவிற்காக.",
    ".audience-card strong": "அனைத்து தலைமுறைக்கும்",
    ".audience-card span": "குழந்தைகளின் மதிய உணவு முதல் பெரியவர்களின் மாலை தேநீர் வரை — இயற்கையான சுவை.",
    ".craft-strip-head .eyebrow": "<span class='eyebrow-dot'></span>மண்ணிலிருந்து சமையலறை வரை",
    ".craft-strip-head .section-title": "ஒவ்வொரு பொட்டலமும் உருவாகும் <em class='serif-accent'>விதம்.</em>",
    ".promo-banner .eyebrow": "<span class='eyebrow-dot'></span>விழுப்புரத்தில் இருந்து நேரடியாக",
    ".promo-banner h2": "சந்தேகமின்றி,<br /><em class='serif-accent'>நம்பிக்கையோடு உண்ணுங்கள்.</em>",
    ".promo-banner p": "விருப்பமான பொருட்களை பையில் சேர்த்து, நேரடியாக WhatsApp-ல் விலை மற்றும் விவரங்களை அறியுங்கள்.",
    ".promo-actions .btn-primary": "ஆர்டர் பையை உருவாக்கவும்",
    ".promo-actions .btn-outline": "அழைக்க: +91 73959 93690",
    "#origins .eyebrow": "<span class='eyebrow-dot'></span>இந்தியாவில் வேரூன்றியது",
    "#origins .section-title": "<em class='serif-accent'>விழுப்புரத்தில்</em> இருந்து உருவானது.",
    "#origins .section-sub": "இந்தியாவில் இருந்து தமிழ்நாட்டிற்குள் பெரிதாக்க கீழே உருட்டவும் — பின்னர் பாரம்பரிய பொருட்களை அறிய புள்ளிகளை அழுத்தவும்.",
    "#mapTagText": "இந்தியா · பாரம்பரிய வரைபடம்",
    "#bulk .eyebrow": "<span class='eyebrow-dot'></span>பண்டிகை &middot; திருமணம் &middot; நிறுவனங்கள்",
    "#bulk .section-title": "பரிசு &amp; மொத்த <em class='serif-accent'>ஆர்டர்கள்.</em>",
    "#bulk .section-sub": "பரிசுப் பெட்டிகள் அல்லது குடும்ப மொத்த ஆர்டர்களுக்கு கீழே தேர்ந்தெடுத்து WhatsApp-ல் அனுப்புங்கள்.",
    ".bulk-sum-tag": "மொத்த ஆர்டர் முன்னோட்டம்",
    "#bulkWaLink": "மொத்த ஆர்டரை WhatsApp-ல் அனுப்பவும் &#8599;",
    "#contact .eyebrow": "<span class='eyebrow-dot'></span>ஆர்டர்கள் &amp; விசாரணை",
    "#contact .section-title": "பாரம்பரிய உணவுகள், <em class='serif-accent'>உங்கள் வீட்டு வாசலுக்கு.</em>",
    "#downloadCardBtn": "வணிக அட்டையைப் பதிவிறக்கவும்",
    "#copyAddressBtn": "முகவரியை நகலெடுக்கவும்",
    "#faq .eyebrow": "<span class='eyebrow-dot'></span>அடிக்கடி கேட்கப்படும் கேள்விகள்",
    "#faq .section-title": "முக்கிய <em class='serif-accent'>கேள்விகள்.</em>",
    "#signoff .eyebrow": "<span class='eyebrow-dot'></span>ஒரு நேர்மையான வாக்குறுதி &middot; தினமும்",
    "#signoff .signoff-title": "தூய உணவு.<br />சீரான வாழ்வு.<br /><em class='serif-accent'>பாரம்பரிய வேர்.</em>",
    "#signoff .signoff-sub": "முழு தானியங்கள், பேரீச்சம்பழம் மற்றும் தமிழ்நாட்டுப் பாரம்பரியம் — குழந்தைகள் முதல் பெரியவர்கள் வரை அனைவருக்கும்.",
    ".signoff-watermark": "தூய்மை.",
    ".signoff-actions .btn-primary": "பொருட்களைப் பார்க்க &#8599;",
    ".signoff-actions .btn-outline": "WhatsApp-ல் ஆர்டர் செய்க",
    ".footer-brand > p": "தூய பொருட்கள். பாரம்பரிய சமையல். விழுப்புரம், தமிழ்நாட்டில் இருந்து ஆரோக்கிய உணவுகள்.",
    "#shareSiteBtn": "பகிர்க",
    "#copyPhoneBtn": "எண்ணை நகலெடு",
    "#vanaBtn > span": "வானாவிடம் கேளுங்கள்",
    "#bagFabText": "ஆர்டர் பை"
  };

  const TA_PROMISE = [
    ["100% இயற்கையானது", "முழு தானியங்கள், பருப்புகள், விதைகள் மற்றும் மூலிகைகள்."],
    ["சுத்திகரிக்கப்பட்ட சர்க்கரை இல்லை", "தேவையான இடங்களில் இயற்கை பேரீச்சம்பழ இனிப்பு மட்டுமே."],
    ["செயற்கை நிறமிகள் இல்லை", "எவ்வித இரசாயனப் பாதுகாப்பும் இல்லாத தூய தயாரிப்பு."],
    ["விவசாயிகளிடம் நேரடியாக", "பாரம்பரிய செம்மண் மற்றும் கிராமப்புறத் தமிழ்நாடு கொள்முதல்."]
  ];
  const TA_WELLNESS = [
    ["தாவர புரதம்", "பருப்புகள், பாதாம் மற்றும் விதைகளில் இயற்கையாக உள்ளது."],
    ["நார்ச்சத்து", "முழு தானியங்கள் நீண்ட நேரம் நிறைவாக வைத்திருக்கும்."],
    ["ஆரோக்கிய கொழுப்பு", "வறுத்த பாதாம், எள்ளு மற்றும் நிலக்கடலையின் நலன்."],
    ["தினசரி ஆற்றல்", "சிறுதானிய அவல் மற்றும் பருப்புகளிலிருந்து நீடித்த சக்தி."],
    ["நுண்ணூட்டச்சத்துக்கள்", "பாரம்பரிய பொருட்களின் இயற்கை வைட்டமின்கள் & தாதுக்கள்."],
    ["இயற்கை ஆன்டிஆக்சிடன்ட்கள்", "கறிவேப்பிலை, முருங்கை மற்றும் மசாலாக்களில் உள்ள சத்து."],
    ["வளர்சிதை மாற்ற ஆதரவு", "சமச்சீரான தினசரி உணவிற்கு ஏற்ற தூய தேர்வு."]
  ];
  const TA_CRAFT_STEPS = [
    ["உள்ளூர் கொள்முதல்", "தமிழ்நாட்டு விவசாயிகளிடமிருந்து நேரடியாகப் பெறப்பட்ட முழு தானியங்கள் மற்றும் மூலிகைகள்."],
    ["பாரம்பரிய முறை", "இயற்கை முளைகட்டுதல், செம்மண் முறை மற்றும் பேரீச்சம்பழ இனிப்பு."],
    ["நேரடி அனுப்புதல்", "விலை மற்றும் அளவு விவரங்களுக்கு WhatsApp அல்லது தொலைபேசியில் நேரடியாக தொடர்பு கொள்ளுங்கள்."]
  ];
  const TA_SLIDES = [
    { ghost: "தானியம்.", micro: "தொடக்கப் புள்ளி", title: "சீரான காலைகள்.<br />ஒளிரும் நாட்கள்.", desc: "வறுத்த பாதாம், விதைகள், பேரீச்சம்பழம் மற்றும் உலர் பழங்கள் கலந்த சர்க்கரை இல்லா சிறுதானிய காலை உணவு.", cat: "காலை உணவு", hi: "சர்க்கரை சேர்க்கப்படவில்லை" },
    { ghost: "பருப்பு.", micro: "பாரம்பரிய காலை உணவு", title: "அரிசி இல்லாமல்.<br />பழைய அதே சுவை.", desc: "பருப்புகளால் தயாரிக்கப்பட்ட மென்மையான இட்லி மற்றும் மொறுமொறுப்பான தோசைக்கான பாரம்பரிய மாவு.", cat: "காலை உணவு", hi: "அரிசி இல்லா • பருப்பு மாவு" },
    { ghost: "லட்டு.", micro: "சர்க்கரை இல்லா மாலை நேரம்", title: "இயற்கை இனிப்பு.<br />குறுக்குவழி இல்லை.", desc: "கறிவேப்பிலை, வறுத்த பாதாம் மற்றும் ஆளிவிதைகளை பேரீச்சம்பழத்துடன் சேர்த்து செய்த பாரம்பரிய லட்டு.", cat: "சிற்றுண்டி", hi: "பேரீச்சம்பழ இனிப்பு" }
  ];
  const TA_STAGE_THUMBS = ["சிறுதானியம்", "இட்லி & தோசை", "பேரீச்சம்பழ லட்டு"];
  const TA_SIGNOFF_PILLS = ["100% இயற்கையானது", "சர்க்கரை இல்லை", "குறுக்குவழி இல்லை", "விவசாயிகளிடம் நேரடியாக"];

  const TA_PRODUCTS = {
    "multi-millet-cereal": { name: "பல சிறுதானிய சத்துணவு", desc: "பருப்புகள், விதைகள் மற்றும் உலர் பழங்கள் கலந்த சிறுதானிய அவல்." },
    "idli-dosa-premix": { name: "அரிசி இல்லா இட்லி & தோசை மாவு", desc: "அரிசி இல்லாமல் பருப்புகளால் தயாரிக்கப்பட்ட பாரம்பரிய காலை உணவு." },
    "curry-almond-laddu": { name: "கறிவேப்பிலை & பாதாம் லட்டு", desc: "பேரீச்சம்பழ இனிப்புடன் கூடிய கறிவேப்பிலை மற்றும் பாதாம் லட்டு." },
    "sesame-almond-laddu": { name: "எள்ளு & பாதாம் லட்டு", desc: "எள்ளு மற்றும் வறுத்த பாதாமின் சத்தான பாரம்பரிய சுவை." },
    "groundnut-chutney-premix": { name: "நிலக்கடலை சட்னி பொடி", desc: "தண்ணீர் சேர்த்தால் போதும் — நொடிகளில் தயாராகும் சுவையான சட்னி." },
    "sprouted-toor-dal": { name: "செம்மண் முளைகட்டிய துவரம் பருப்பு", desc: "பாரம்பரிய செம்மண் முறையில் தயாரிக்கப்பட்ட முளைகட்டிய பருப்பு." },
    "moringa-sea-salt": { name: "முருங்கை & குப்பைமேனி கடல் உப்பு", desc: "முருங்கை மற்றும் குப்பைமேனி சாறு கலந்த இயற்கை கடல் உப்பு." }
  };
  const TA_BUNDLES = {
    "morning-reset": { title: "காலை ஆரோக்கிய தொகுப்பு", desc: "சிறுதானிய சத்துணவு, அரிசி இல்லா இட்லி-தோசை மாவு மற்றும் நிலக்கடலை சட்னி பொடி." },
    "evening-snack": { title: "மாலை சிற்றுண்டி பெட்டி", desc: "கறிவேப்பிலை மற்றும் எள்ளு பாதாம் லட்டுடன் முருங்கை கடல் உப்பு." },
    "family-pantry": { title: "முழு குடும்பத் தொகுப்பு", desc: "காலை உணவு, பருப்பு, மாலை லட்டு என குடும்பத்திற்கான 4 அடிப்படைப் பொருட்கள்." }
  };
  const TA_MOMENTS = {
    "multi-millet-cereal": "சிறுதானிய காலைகள்",
    "idli-dosa-premix": "பருப்பு வகை சிறப்பு",
    "curry-almond-laddu": "இயற்கை இனிப்பு",
    "sesame-almond-laddu": "எள்ளு பாதாம் சுவை",
    "groundnut-chutney-premix": "நொடிகளில் சட்னி",
    "sprouted-toor-dal": "செம்மண் பாரம்பரியம்",
    "moringa-sea-salt": "மூலிகை கடல் உப்பு"
  };

  function openBundleModal(b, bridge) {
    const body = document.getElementById("bundleModalBody");
    if (!body || !b) return;
    const prods = b.items.map(id => bridge.products.find(p => p.id === id)).filter(Boolean);
    const itemsHtml = prods.map(p => `
      <div class="bm-prod-row">
        <img src="${p.image}" alt="${p.name}" />
        <div class="bm-prod-info">
          <span class="bm-prod-badge">${p.badge} &middot; ${p.prep}</span>
          <h4>${p.name}</h4>
          <p>${p.shortDesc}</p>
        </div>
        <div class="bm-prod-acts">
          <button type="button" class="btn btn-outline btn-xs" data-bm-view="${p.id}">View</button>
          <button type="button" class="btn btn-primary btn-xs" data-bm-add-one="${p.id}">+ Add</button>
        </div>
      </div>`).join("");
    const routineHtml = (b.routine || []).map((r, i) => `
      <div class="bm-step">
        <span class="bm-step-num">0${i + 1}</span>
        <div>
          <small>${r[0]}</small>
          <strong>${r[1]}</strong>
          <p>${r[2]}</p>
        </div>
      </div>`).join("");
    const notesHtml = (b.notes || []).map(n => `<li>${n}</li>`).join("");

    body.innerHTML = `
      <div class="bm-hero" style="--b-accent:${b.accent};">
        <div class="bm-hero-top">
          <span class="bundle-tag">${b.tag}</span>
          <span class="bm-count">${prods.length} staples included</span>
        </div>
        <h3 id="bmTitle">${b.title}</h3>
        <p class="bm-long-desc">${b.longDesc || b.desc}</p>
        <div class="bm-who-row">${(b.whoFor || []).map(w => `<span>${w}</span>`).join("")}</div>
      </div>

      <div class="bm-tabs" role="tablist" aria-label="Bundle details">
        <button type="button" class="bm-tab active" role="tab" aria-selected="true" data-bm-tab="items">Included (${prods.length})</button>
        <button type="button" class="bm-tab" role="tab" aria-selected="false" data-bm-tab="routine">How to enjoy</button>
        <button type="button" class="bm-tab" role="tab" aria-selected="false" data-bm-tab="notes">Quality &amp; notes</button>
      </div>

      <div class="bm-panels">
        <div class="bm-panel active" data-bm-panel="items">${itemsHtml}</div>
        <div class="bm-panel" data-bm-panel="routine">${routineHtml}</div>
        <div class="bm-panel" data-bm-panel="notes">
          <ul class="bm-notes-list">${notesHtml}</ul>
          <p class="disclaimer bm-disclaimer">Illustrative serving images. Check current pack labels for exact ingredient weights, allergen info, and batch details.</p>
        </div>
      </div>

      <div class="bm-footer">
        <button type="button" class="btn btn-primary" data-bm-add-all="${b.id}">Add all ${prods.length} staples +</button>
        <button type="button" class="btn btn-outline" data-bm-buy-all="${b.id}">Add &amp; open bag &rarr;</button>
      </div>
    `;

    body.querySelectorAll("[data-bm-tab]").forEach(tab => {
      tab.addEventListener("click", () => {
        const key = tab.dataset.bmTab;
        body.querySelectorAll("[data-bm-tab]").forEach(t => {
          const on = t === tab;
          t.classList.toggle("active", on);
          t.setAttribute("aria-selected", String(on));
        });
        body.querySelectorAll("[data-bm-panel]").forEach(pn => pn.classList.toggle("active", pn.dataset.bmPanel === key));
      });
    });
    body.querySelectorAll("[data-bm-view]").forEach(btn => {
      btn.addEventListener("click", () => bridge.openProduct?.(btn.dataset.bmView));
    });
    body.querySelectorAll("[data-bm-add-one]").forEach(btn => {
      btn.addEventListener("click", () => {
        bridge.addToBag(btn.dataset.bmAddOne, 1);
      });
    });
    body.querySelector("[data-bm-add-all]")?.addEventListener("click", () => {
      b.items.forEach(id => bridge.addToBag(id, 1, { silent: true }));
      bridge.toast(`Added ${b.title} to enquiry bag`);
    });
    body.querySelector("[data-bm-buy-all]")?.addEventListener("click", () => {
      b.items.forEach(id => bridge.addToBag(id, 1, { silent: true }));
      bridge.toast(`Added ${b.title} to enquiry bag`);
      bridge.openBag();
    });
    bridge.openOverlay?.("#bundleModal");
  }

  function renderBundles(bridge) {
    const grid = document.getElementById("bundleGrid");
    if (!grid) return;
    const shortName = n => n
      .replace("No Rice ", "")
      .replace(" Premix Powder", "")
      .replace(" Powder", "")
      .replace(" & Kuppaimeni Infused", "")
      .replace("Red Soil Sprouted ", "Sprouted ");

    grid.innerHTML = BUNDLES.map(b => {
      const imgs = b.items.slice(0, 3).map(id => {
        const p = bridge.products.find(x => x.id === id);
        return p ? `<img src="${p.image}" alt="${p.name}" />` : "";
      }).join("");
      const chips = b.items.map(id => {
        const p = bridge.products.find(x => x.id === id);
        return p ? `<span>${shortName(p.name)}</span>` : "";
      }).join("");
      return `
        <article class="bundle-card reveal" style="--b-accent:${b.accent};" data-open-bundle="${b.id}" role="button" tabindex="0" aria-label="View details for ${b.title}">
          <div class="bundle-top">
            <span class="bundle-tag">${b.tag}</span>
            <div class="bundle-stack">${imgs}</div>
          </div>
          <h3>${b.title}</h3>
          <p>${b.desc}</p>
          <div class="bundle-chip-row">${chips}</div>
          <div class="bundle-actions">
            <button type="button" class="btn btn-primary btn-sm" data-view-bundle="${b.id}" data-cursor="action">View pack &#8599;</button>
          </div>
        </article>`;
    }).join("");

    grid.querySelectorAll("[data-open-bundle]").forEach(card => {
      card.addEventListener("click", () => {
        const b = BUNDLES.find(x => x.id === card.dataset.openBundle);
        if (b) openBundleModal(b, bridge);
      });
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const b = BUNDLES.find(x => x.id === card.dataset.openBundle);
          if (b) openBundleModal(b, bridge);
        }
      });
    });
    grid.querySelectorAll("[data-view-bundle]").forEach(btn => {
      btn.addEventListener("click", e => {
        e.stopPropagation();
        const b = BUNDLES.find(x => x.id === btn.dataset.viewBundle);
        if (b) openBundleModal(b, bridge);
      });
    });
  }

  function renderOriginsMap() {
    const pinsWrap = document.getElementById("originPins");
    const routesG = document.getElementById("originRoutes");
    const pillsEl = document.getElementById("originPills");
    if (!pinsWrap || !pillsEl) return;
    const hq = ORIGINS[0];

    const card = document.getElementById("originDetailCard");
    const selectOrigin = id => {
      const o = ORIGINS.find(x => x.id === id) || ORIGINS[0];
      if (card) {
        card.classList.add("swapping");
        setTimeout(() => {
          document.getElementById("originBadge").textContent = o.badge;
          document.getElementById("originTitle").textContent = o.title;
          document.getElementById("originDesc").textContent = o.desc;
          document.getElementById("originMeta").textContent = o.meta;
          card.classList.remove("swapping");
        }, 160);
      }
      pinsWrap.querySelectorAll(".tn-pin-btn").forEach(b => b.classList.toggle("active", b.dataset.oid === o.id));
      routesG?.querySelectorAll(".tn-route").forEach(r => r.classList.toggle("active", o.isHq || r.dataset.oid === o.id));
      pillsEl.querySelectorAll("button").forEach(b => b.classList.toggle("active", b.dataset.oid === o.id));
    };

    const NS = "http://www.w3.org/2000/svg";
    if (routesG) {
      routesG.innerHTML = "";
      ORIGINS.filter(o => !o.isHq).forEach((o, idx) => {
        const mx = (o.x + hq.x) / 2 + (idx % 2 === 0 ? -4.5 : 5);
        const my = (o.y + hq.y) / 2 - 4.5;
        const p = document.createElementNS(NS, "path");
        p.setAttribute("class", "tn-route active");
        p.dataset.oid = o.id;
        p.setAttribute("d", `M${o.x} ${o.y} Q${mx.toFixed(2)} ${my.toFixed(2)} ${hq.x} ${hq.y}`);
        routesG.appendChild(p);
      });
    }

    // Crisp unscaled HTML buttons (zero SMIL animateMotion, zero SVG text blur!)
    const pinEls = [];
    pinsWrap.innerHTML = "";
    ORIGINS.forEach(o => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tn-pin-btn${o.isHq ? " is-hq active" : ""}${o.align === "end" ? " align-end" : ""}`;
      btn.dataset.oid = o.id;
      btn.setAttribute("aria-label", o.title);
      btn.innerHTML = `<span class="pin-dot-el"></span><span class="pin-lbl-el">${o.label}</span>`;
      btn.addEventListener("click", () => selectOrigin(o.id));
      pinsWrap.appendChild(btn);
      pinEls.push({ el: btn, o });
    });

    pillsEl.innerHTML = ORIGINS.map(o => `<button type="button" data-oid="${o.id}" class="${o.isHq ? "active" : ""}">${o.label}</button>`).join("");
    pillsEl.querySelectorAll("button").forEach(b => b.addEventListener("click", () => selectOrigin(b.dataset.oid)));

    // 3-Act Pure-GPU Scroll Zoom on baked WebP atlas layers (0 SVG path tessellation, 0 animateMotion, 0 border-radius repaints!)
    const section = document.getElementById("origins");
    const portal = document.getElementById("atlasPortal");
    const portalFrame = document.getElementById("atlasPortalFrame");
    const introFloat = document.getElementById("originsIntroFloat");
    const dockFloat = document.getElementById("originsDockFloat");
    const hudBar = document.getElementById("atlasHudBar");
    const compassEl = document.querySelector(".atlas-compass");
    const stage = document.getElementById("indiaAtlasStage");
    const otherStates = document.getElementById("otherStatesGroup");
    const tnBase = document.getElementById("tnSpotlightPath");
    const tnHalo = document.getElementById("tnSpotlightHalo");
    const labels = document.getElementById("indiaLabels");
    const districts = document.getElementById("tnDistricts");
    const liveLayer = document.getElementById("tnLiveLayer");
    const zoomBar = document.getElementById("atlasZoomBar");
    const tagText = document.getElementById("mapTagText");
    const altText = document.getElementById("mapAltText");
    const coords = document.getElementById("mapCoords");
    const stagePills = [...document.querySelectorAll(".os-pill")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const TN_CX = 232.35, TN_CY = 459.5, TN_W = 62.4, TN_H = 84.91;
    let isPhone = window.innerWidth <= 960;
    let vw = Math.max(1, window.innerWidth);
    let stableVh = Math.max(1, window.innerHeight);
    let portalW = vw, portalH = stableVh;
    let vbCard = [0, 0, 600, 540];
    let vbFull = [0, 0, 600, 540];
    let vbTN = [171, 405, 122, 110];

    const computeBoxes = () => {
      vw = Math.max(1, window.innerWidth);
      const vh = stableVh;
      isPhone = vw <= 960;
      const ar = vw / vh;
      if (isPhone) {
        const fw = Math.max(500, 480 * ar), fh = fw / ar;
        vbFull = [300 - fw / 2, 266 - fh / 2, fw, fh];
        const cardTop = vh * 0.34, cardBot = vh * 0.08;
        const cardCenterFrac = (cardTop + (vh - cardTop - cardBot) / 2) / vh;
        const ch = (520 / 0.56), cw = ch * ar;
        const safeCw = Math.max(cw, 540);
        const safeCh = safeCw / ar;
        vbCard = [300 - safeCw / 2, 268 + (0.5 - cardCenterFrac) * safeCh - safeCh / 2, safeCw, safeCh];
        const topPx = vw <= 680 ? 116 : 142;
        const botPx = vw <= 680 ? 340 : 270;
        const availFrac = Math.max(0.32, (vh - topPx - botPx) / vh);
        const eh = Math.max((TN_H * 1.18) / availFrac, (TN_W * 1.85) / ar);
        const ew = eh * ar;
        const safeCenterFrac = (topPx + (vh - topPx - botPx) / 2) / vh;
        vbTN = [TN_CX - ew / 2, TN_CY + (0.5 - safeCenterFrac) * eh - eh / 2, ew, eh];
      } else {
        const topPx = 128, botPx = 34;
        const availFrac = Math.max(0.65, (vh - topPx - botPx) / vh);
        const fh = Math.max((506 * 1.12) / availFrac, 620 / ar);
        const fw = fh * ar;
        const safeCenterFrac = (topPx + (vh - topPx - botPx) / 2) / vh;
        vbFull = [300 - fw / 2, 270 + (0.5 - safeCenterFrac) * fh - fh / 2, fw, fh];
        const ch = 760, cw = ch * ar;
        const shiftRight = cw * 0.20;
        vbCard = [300 - shiftRight - cw / 2, 272 - ch / 2, cw, ch];
        const eh = Math.max((TN_H * 1.18) / availFrac, (TN_W * 2.1) / ar);
        const ew = eh * ar;
        vbTN = [TN_CX - ew * 0.08 - ew / 2, TN_CY + (0.5 - safeCenterFrac) * eh - eh / 2, ew, eh];
      }
    };

    let lastExpand = -1, lastAlt = "", lastCoord = "", lastTag = "", lastStIdx = -1;
    let lastLiveInteractive = null, lastHudVis = null, lastPortalFull = null;
    let mapTop = 0, mapTravel = 1, mapRunning = false, lastAppliedZ = -1;
    let lastIndiaOp = -1, lastRestOp = -1, lastHaloOp = -1, lastDistOp = -1, lastLiveOp = -1;

    const measureMap = () => {
      if (!section) return;
      const sr = section.getBoundingClientRect();
      mapTop = window.scrollY + sr.top;
      mapTravel = Math.max(1, sr.height - stableVh);
      if (portal) {
        portalW = portal.clientWidth || vw;
        portalH = portal.clientHeight || stableVh;
      }
    };

    const projectPins = (cx, cy, s, portW, portH) => {
      const halfW = portW * 0.5, halfH = portH * 0.5;
      for (let i = 0; i < pinEls.length; i++) {
        const { el, o } = pinEls[i];
        const sx = halfW + (o.x - cx) * s;
        const sy = halfH + (o.y - cy) * s;
        const dotOffset = o.isHq ? 7 : 5.5;
        const tx = o.align === "end" ? `calc(${sx.toFixed(1)}px - 100% + ${dotOffset}px)` : `${(sx - dotOffset).toFixed(1)}px`;
        el.style.transform = `translate3d(${tx}, calc(${sy.toFixed(1)}px - 50%), 0)`;
      }
    };

    computeBoxes();
    measureMap();

    window.addEventListener("resize", () => {
      if (Math.abs(window.innerHeight - stableVh) > 140) stableVh = Math.max(1, window.innerHeight);
      computeBoxes(); measureMap(); lastExpand = -1; lastAppliedZ = -1; applyZoom(smoothZ);
    }, { passive: true });
    window.addEventListener("orientationchange", () => setTimeout(() => {
      stableVh = Math.max(1, window.innerHeight);
      computeBoxes(); measureMap(); lastExpand = -1; lastAppliedZ = -1; applyZoom(smoothZ);
    }, 140), { passive: true });

    const easeIO = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    let smoothZ = 0;

    const lerpBox = (a, b, t, expo = false) => {
      const cax = a[0] + a[2] / 2, cay = a[1] + a[3] / 2;
      const cbx = b[0] + b[2] / 2, cby = b[1] + b[3] / 2;
      const cx = cax + (cbx - cax) * t;
      const cy = cay + (cby - cay) * t;
      const w = expo ? a[2] * Math.pow(b[2] / a[2], Math.pow(t, 1.08)) : a[2] + (b[2] - a[2]) * t;
      const h = expo ? a[3] * Math.pow(b[3] / a[3], Math.pow(t, 1.08)) : a[3] + (b[3] - a[3]) * t;
      return [cx - w / 2, cy - h / 2, w, h];
    };

    const setLayer = (el, val, prev) => {
      if (!el || Math.abs(val - prev) < 0.004) return prev;
      el.style.opacity = val.toFixed(3);
      const vis = val > 0.006 ? "visible" : "hidden";
      if (el.style.visibility !== vis) el.style.visibility = vis;
      return val;
    };

    const applyZoom = p => {
      const tExpand = easeIO(clamp(p / 0.28));
      const tDive = easeIO(clamp((p - 0.28) / 0.54));

      // 1) Pure GPU transform reveal (NO per-frame border-radius re-masking!)
      if (Math.abs(tExpand - lastExpand) > 0.0005) {
        lastExpand = tExpand;
        if (portal) {
          const ps = isPhone ? (0.9 + 0.1 * tExpand) : (0.94 + 0.06 * tExpand);
          const py = isPhone ? (8 * (1 - tExpand)) : 0;
          portal.style.transform = `translate3d(0, ${py.toFixed(2)}%, 0) scale(${ps.toFixed(4)})`;
          const isFull = tExpand >= 0.985;
          if (isFull !== lastPortalFull) {
            lastPortalFull = isFull;
            portal.classList.toggle("is-full", isFull);
          }
        }
        if (portalFrame) {
          portalFrame.style.opacity = Math.max(0, 1 - tExpand * 1.45).toFixed(3);
        }
        if (introFloat) {
          const io = Math.max(0, 1 - tExpand * 1.6);
          introFloat.style.opacity = io.toFixed(3);
          introFloat.style.transform = isPhone
            ? `translate3d(0, ${(-26 * tExpand).toFixed(1)}px, 0)`
            : `translate3d(${(-40 * tExpand).toFixed(1)}px, -48%, 0)`;
          introFloat.style.pointerEvents = io > 0.2 ? "auto" : "none";
        }
      }
      const hv = p > 0.16;
      if (hv !== lastHudVis) {
        lastHudVis = hv;
        if (hudBar) hudBar.classList.toggle("visible", hv);
        if (compassEl) compassEl.classList.toggle("is-zoomed", hv);
      }

      // 2) Pure GPU translate3d + scale directly on each flat quad (5x native TN size = RAZOR-SHARP zoom!)
      const vb = p <= 0.28 ? lerpBox(vbCard, vbFull, tExpand, false) : lerpBox(vbFull, vbTN, tDive, true);
      const vh = stableVh;
      const s = Math.max(0.25, Math.min(8.5, Math.min(vw / vb[2], vh / vb[3])));
      const cx = vb[0] + vb[2] / 2;
      const cy = vb[1] + vb[3] / 2;
      const inTf = `translate3d(${((300 - cx) * s).toFixed(1)}px, ${((270 - cy) * s).toFixed(1)}px, 0) scale(${s.toFixed(4)})`;
      const tnTf = `translate3d(${((233 - cx) * s).toFixed(1)}px, ${((460 - cy) * s).toFixed(1)}px, 0) scale(${(s * 0.2).toFixed(4)})`;
      const haloTf = `translate3d(${((232.35 - cx) * s).toFixed(1)}px, ${((459.5 - cy) * s).toFixed(1)}px, 0) scale(${(s * 0.23).toFixed(4)})`;

      // 3) Smooth layered dissolves with visibility culling (hidden quads skipped by GPU!)
      lastIndiaOp = setLayer(labels, Math.max(0, 1 - tDive * 3.4), lastIndiaOp);
      if (labels && lastIndiaOp > 0.006) labels.style.transform = inTf;

      lastRestOp = setLayer(otherStates, Math.max(0, 1 - clamp((tDive - 0.14) / 0.54)), lastRestOp);
      if (otherStates && lastRestOp > 0.006) otherStates.style.transform = inTf;

      if (tnBase) tnBase.style.transform = tnTf;

      lastHaloOp = setLayer(tnHalo, clamp((tDive - 0.34) / 0.44), lastHaloOp);
      if (tnHalo && lastHaloOp > 0.006) tnHalo.style.transform = haloTf;

      lastDistOp = setLayer(districts, clamp((tDive - 0.36) / 0.42) * 0.85, lastDistOp);
      if (districts && lastDistOp > 0.006) districts.style.transform = tnTf;

      const liveOp = clamp((tDive - 0.86) / 0.13);
      lastLiveOp = setLayer(liveLayer, liveOp, lastLiveOp);
      if (liveLayer && liveOp > 0.006) liveLayer.style.transform = tnTf;
      if (pinsWrap) {
        if (liveOp > 0.006) {
          pinsWrap.style.opacity = liveOp.toFixed(3);
          if (pinsWrap.style.visibility !== "visible") {
            pinsWrap.style.visibility = "visible";
            if (portal) {
              portalW = portal.clientWidth || vw;
              portalH = portal.clientHeight || stableVh;
            }
          }
          projectPins(cx, cy, s, portalW, portalH);
        } else if (pinsWrap.style.visibility !== "hidden") {
          pinsWrap.style.opacity = "0";
          pinsWrap.style.visibility = "hidden";
        }
      }
      const li = liveOp > 0.65;
      if (li !== lastLiveInteractive) {
        lastLiveInteractive = li;
        if (pinsWrap) {
          pinsWrap.classList.toggle("is-interactive", li);
          pinsWrap.style.pointerEvents = li ? "auto" : "none";
        }
        if (dockFloat) dockFloat.classList.toggle("visible", li);
      }

      // 4) Telemetry HUD & stage pills
      if (zoomBar) zoomBar.style.transform = `scaleX(${Math.max(0.06, p).toFixed(4)})`;
      const altTxt = `ALT ${Math.round(2400 * Math.pow(95 / 2400, tDive)).toLocaleString()} KM`;
      if (altText && altTxt !== lastAlt) { lastAlt = altTxt; altText.textContent = altTxt; }
      const coordTxt = `${(20.59 + (11.94 - 20.59) * tDive).toFixed(2)}° N / ${(78.96 + (79.49 - 78.96) * tDive).toFixed(2)}° E`;
      if (coords && coordTxt !== lastCoord) { lastCoord = coordTxt; coords.textContent = coordTxt; }
      const isTa = window.AharvanaExtras?.getLang?.() === "ta";
      const tagTxt = tDive > 0.84
        ? (isTa ? "தமிழ்நாடு · கைவினை வரைபடம்" : "TAMIL NADU · CRAFT ATLAS")
        : (isTa ? "இந்தியா · பாரம்பரிய வரைபடம்" : "INDIA · HERITAGE ATLAS");
      if (tagText && tagTxt !== lastTag) { lastTag = tagTxt; tagText.textContent = tagTxt; }
      const stIdx = p < 0.16 ? 0 : p < 0.72 ? 1 : 2;
      if (stIdx !== lastStIdx) {
        lastStIdx = stIdx;
        stagePills.forEach((sp, i) => sp.classList.toggle("active", i === stIdx));
      }
    };

    if (reduced) {
      if (portal) portal.style.transform = "none";
      const pr = portal?.getBoundingClientRect();
      const pw = pr?.width || 360, ph = pr?.height || 360;
      const rs = Math.min(pw / 82, ph / 106);
      const tnTf = `translate3d(${((233 - TN_CX) * rs).toFixed(1)}px, ${((460 - TN_CY) * rs).toFixed(1)}px, 0) scale(${(rs * 0.2).toFixed(4)})`;
      if (tnBase) tnBase.style.transform = tnTf;
      if (otherStates) { otherStates.style.opacity = "0"; otherStates.style.visibility = "hidden"; }
      if (labels) { labels.style.opacity = "0"; labels.style.visibility = "hidden"; }
      if (districts) { districts.style.opacity = "0.82"; districts.style.visibility = "visible"; districts.style.transform = tnTf; }
      if (tnHalo) { tnHalo.style.opacity = "1"; tnHalo.style.visibility = "visible"; tnHalo.style.transform = `translate3d(0, 0, 0) scale(${(rs * 0.23).toFixed(4)})`; }
      if (liveLayer) { liveLayer.style.opacity = "1"; liveLayer.style.visibility = "visible"; liveLayer.style.transform = tnTf; }
      if (pinsWrap) {
        pinsWrap.style.opacity = "1"; pinsWrap.style.visibility = "visible";
        pinsWrap.style.pointerEvents = "auto"; pinsWrap.classList.add("is-interactive");
        projectPins(TN_CX, TN_CY, rs, pw, ph);
      }
    } else if (section && stage) {
      applyZoom(0);
      lastAppliedZ = 0;
      let mapPrev = performance.now();
      const tickMap = now => {
        const cur = now || performance.now();
        const dt = Math.min(0.05, Math.max(0.001, (cur - mapPrev) * 0.001));
        mapPrev = cur;
        const target = clamp((window.scrollY - mapTop) / mapTravel, 0, 1);
        // Snappier thumb-glued smoothing on phones so iOS momentum scroll never feels sluggish!
        const speed = isPhone ? 15.0 : 10.5;
        const k = 1 - Math.exp(-dt * speed);
        smoothZ += (target - smoothZ) * k;
        if (Math.abs(target - smoothZ) < 0.0005) smoothZ = target;
        if (Math.abs(smoothZ - lastAppliedZ) > 0.0002) {
          lastAppliedZ = smoothZ;
          applyZoom(smoothZ);
        }
        if (Math.abs(smoothZ - target) > 0.0003) {
          requestAnimationFrame(tickMap);
        } else {
          mapRunning = false;
        }
      };
      const wakeMap = () => {
        if (!mapRunning) {
          mapRunning = true;
          mapPrev = performance.now();
          requestAnimationFrame(tickMap);
        }
      };
      window.addEventListener("scroll", wakeMap, { passive: true });
      window.addEventListener("load", () => { stableVh = Math.max(1, window.innerHeight); computeBoxes(); measureMap(); wakeMap(); }, { once: true });
      wakeMap();
    }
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
        <img src="images/logo-emblem.webp?v=45" alt="AHARVANA" class="pc-logo" />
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
    const prodCache = new Map();
    const bundleCache = new Map();
    const momentCache = new Map();
    const promiseEn = [...document.querySelectorAll(".promise-item")].map(el => ({ t: el.querySelector("strong")?.textContent, p: el.querySelector("p")?.textContent }));
    const wellEn = [...document.querySelectorAll(".nutrient-item")].map(el => ({ t: el.querySelector("strong")?.textContent, p: el.querySelector("p")?.textContent }));
    const craftEn = [...document.querySelectorAll(".craft-step")].map(el => ({ t: el.querySelector("h3")?.textContent, p: el.querySelector("p")?.textContent }));
    const thumbEn = [...document.querySelectorAll(".stage-thumb span")].map(sp => sp.textContent);
    const signPillEn = [...document.querySelectorAll(".signoff-pills span")].map(sp => sp.textContent);

    const applySlideLang = (idx, lang) => {
      if (lang !== "ta") return;
      const s = TA_SLIDES[idx] || TA_SLIDES[0];
      const set = (id, html, isText = false) => { const el = document.getElementById(id); if (el) { if (isText) el.textContent = html; else el.innerHTML = html; } };
      set("stageGhost", s.ghost, true);
      set("stageMicro", s.micro, true);
      set("stageTitle", s.title, false);
      set("stageDesc", s.desc, true);
      set("stageCategory", s.cat, true);
      set("stageHighlight", s.hi, true);
    };

    let current = "en";
    let tamilFontsLoaded = false;
    const loadTamilFonts = () => {
      if (tamilFontsLoaded) return;
      tamilFontsLoaded = true;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = "https://fonts.googleapis.com/css2?family=Anek+Tamil:wght@500;700;800&family=Noto+Sans+Tamil:wght@400;600;700;800&family=Noto+Serif+Tamil:wght@600;700;800;900&display=swap";
      document.head.appendChild(link);
    };
    const applyLang = lang => {
      if (lang === "ta") loadTamilFonts();
      current = lang;
      document.documentElement.classList.toggle("lang-ta", lang === "ta");
      btn.classList.toggle("is-ta", lang === "ta");
      btn.querySelectorAll(".lang-opt").forEach(sp => sp.classList.toggle("active", sp.dataset.lang === lang));
      Object.entries(TA_TEXT).forEach(([sel, taHtml]) => {
        const el = document.querySelector(sel);
        if (!el) return;
        el.innerHTML = lang === "ta" ? taHtml : enCache.get(sel);
      });
      document.querySelectorAll(".promise-item").forEach((el, i) => {
        const st = el.querySelector("strong"), p = el.querySelector("p");
        if (st) st.textContent = lang === "ta" ? TA_PROMISE[i][0] : promiseEn[i].t;
        if (p) p.textContent = lang === "ta" ? TA_PROMISE[i][1] : promiseEn[i].p;
      });
      document.querySelectorAll(".nutrient-item").forEach((el, i) => {
        if (!TA_WELLNESS[i]) return;
        const st = el.querySelector("strong"), p = el.querySelector("p");
        if (st) st.textContent = lang === "ta" ? TA_WELLNESS[i][0] : wellEn[i].t;
        if (p) p.textContent = lang === "ta" ? TA_WELLNESS[i][1] : wellEn[i].p;
      });
      document.querySelectorAll(".craft-step").forEach((el, i) => {
        if (!TA_CRAFT_STEPS[i]) return;
        const h3 = el.querySelector("h3"), p = el.querySelector("p");
        if (h3) h3.textContent = lang === "ta" ? TA_CRAFT_STEPS[i][0] : craftEn[i].t;
        if (p) p.textContent = lang === "ta" ? TA_CRAFT_STEPS[i][1] : craftEn[i].p;
      });
      document.querySelectorAll(".stage-thumb span").forEach((sp, i) => {
        sp.textContent = lang === "ta" ? TA_STAGE_THUMBS[i] : thumbEn[i];
      });
      document.querySelectorAll(".signoff-pills span").forEach((sp, i) => {
        sp.textContent = lang === "ta" ? TA_SIGNOFF_PILLS[i] : signPillEn[i];
      });
      document.querySelectorAll(".product-card").forEach(card => {
        const h3 = card.querySelector("h3");
        const desc = card.querySelector(".product-desc");
        const detBtn = card.querySelector("[data-detail]");
        const addBtn = card.querySelector("[data-add]");
        const id = addBtn?.dataset.add;
        if (!h3 || !id) return;
        if (!prodCache.has(id)) prodCache.set(id, { name: h3.textContent, desc: desc?.textContent || "", det: detBtn?.textContent || "Details", add: addBtn?.textContent || "+ Add" });
        const en = prodCache.get(id);
        const ta = TA_PRODUCTS[id];
        h3.textContent = lang === "ta" && ta ? ta.name : en.name;
        if (desc) desc.textContent = lang === "ta" && ta ? ta.desc : en.desc;
        if (detBtn) detBtn.textContent = lang === "ta" ? "விவரங்கள்" : en.det;
        if (addBtn) addBtn.textContent = lang === "ta" ? "+ சேர்" : en.add;
      });
      document.querySelectorAll(".bundle-card").forEach(card => {
        const h3 = card.querySelector("h3");
        const p = card.querySelector("p");
        const id = card.dataset.openBundle;
        if (!h3 || !id) return;
        if (!bundleCache.has(id)) bundleCache.set(id, { title: h3.textContent, desc: p?.textContent || "" });
        const en = bundleCache.get(id);
        const ta = TA_BUNDLES[id];
        h3.textContent = lang === "ta" && ta ? ta.title : en.title;
        if (p) p.textContent = lang === "ta" && ta ? ta.desc : en.desc;
      });
      document.querySelectorAll(".moment-card").forEach(card => {
        const h3 = card.querySelector("h3");
        const id = card.dataset.openProduct;
        if (!h3 || !id) return;
        if (!momentCache.has(id)) momentCache.set(id, h3.textContent);
        h3.textContent = lang === "ta" && TA_MOMENTS[id] ? TA_MOMENTS[id] : momentCache.get(id);
      });
      document.querySelectorAll(".topbar-link[data-scroll]").forEach(el => {
        el.onclick = () => document.querySelector(el.dataset.scroll)?.scrollIntoView({ behavior: "smooth" });
      });
      if (lang === "ta") {
        const activeIdx = Math.max(0, [...document.querySelectorAll(".stage-thumb")].findIndex(t => t.classList.contains("active")));
        applySlideLang(activeIdx, "ta");
      } else {
        bridge.syncSlideEn?.();
      }
      try { localStorage.setItem("aharvana-lang", lang); } catch {}
      window.dispatchEvent(new CustomEvent("aharvana:lang", { detail: lang }));
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    };

    window.AharvanaExtras.applySlideLang = idx => applySlideLang(idx, current);
    window.AharvanaExtras.getLang = () => current;
    window.AharvanaExtras.TA_SLIDES = TA_SLIDES;
    try { current = localStorage.getItem("aharvana-lang") || "en"; } catch {}
    if (current === "ta") applyLang("ta");
    let switchTimer = null;
    btn.addEventListener("click", () => {
      const next = current === "en" ? "ta" : "en";
      clearTimeout(switchTimer);
      // Slide the pill knob immediately while smoothly fading text out
      btn.classList.toggle("is-ta", next === "ta");
      btn.querySelectorAll(".lang-opt").forEach(sp => sp.classList.toggle("active", sp.dataset.lang === next));
      document.documentElement.classList.add("lang-switching");
      switchTimer = setTimeout(() => {
        applyLang(next);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.documentElement.classList.remove("lang-switching");
          });
        });
        bridge.toast(next === "ta" ? "தமிழ் மொழி மாற்றப்பட்டது" : "Switched to English");
      }, 210);
    });
  }

  function setupInstallPrompt(bridge) {
    // Register lightweight service worker so Android Chrome treats site as an installable PWA
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    if (isStandalone) return;
    try { if (sessionStorage.getItem("aharvana-install-dismissed") === "1") return; } catch {}

    const ua = navigator.userAgent || "";
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const isAndroid = /Android/i.test(ua);
    // Only show Add-to-Home-Screen popup on iOS and Android — never on PC/Mac desktops!
    if (!isIOS && !isAndroid) return;
    const initialTab = isIOS ? "ios" : "android";
    let deferredPrompt = null;

    const popup = document.createElement("aside");
    popup.id = "installPopup";
    popup.className = "install-popup";
    popup.setAttribute("role", "dialog");
    popup.setAttribute("aria-label", "Add AHARVANA to Home Screen");
    popup.innerHTML = `
      <button type="button" class="install-close" id="installCloseBtn" aria-label="Close install popup">&times;</button>
      <div class="install-popup-head">
        <img src="images/apple-touch-icon.png" alt="AHARVANA app icon" class="install-app-icon" />
        <div>
          <span class="install-eyebrow">Quick App Access</span>
          <h3 class="install-title">Add AHARVANA to Home Screen</h3>
        </div>
      </div>
      <div class="install-os-tabs" role="tablist" aria-label="Choose device">
        <button type="button" class="install-os-tab${initialTab === "ios" ? " active" : ""}" data-os="ios" role="tab" aria-selected="${initialTab === "ios"}">iPhone / iPad</button>
        <button type="button" class="install-os-tab${initialTab === "android" ? " active" : ""}" data-os="android" role="tab" aria-selected="${initialTab === "android"}">Android</button>
      </div>
      <div class="install-panel${initialTab === "ios" ? " active" : ""}" data-os-panel="ios" role="tabpanel">
        <ol class="install-steps">
          <li>
            <span class="install-step-badge" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>
            </span>
            <span>Tap the <strong>Share</strong> button in Safari&rsquo;s toolbar</span>
          </li>
          <li>
            <span class="install-step-badge" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>
            </span>
            <span>Scroll &amp; tap <strong>Add to Home Screen</strong>, then <strong>Add</strong></span>
          </li>
        </ol>
        <div class="install-actions">
          <button type="button" class="btn btn-outline btn-sm" id="installIosLater">Got it</button>
        </div>
      </div>
      <div class="install-panel${initialTab === "android" ? " active" : ""}" data-os-panel="android" role="tabpanel">
        <ol class="install-steps" id="androidFallbackSteps">
          <li>
            <span class="install-step-badge" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
            </span>
            <span>Tap the browser <strong>&#8942; menu</strong> at the top-right</span>
          </li>
          <li>
            <span class="install-step-badge" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M8 11l4 4 4-4"/><rect x="4" y="17" width="16" height="4" rx="1.5"/></svg>
            </span>
            <span>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong></span>
          </li>
        </ol>
        <div class="install-actions">
          <button type="button" class="btn btn-primary btn-sm" id="installAndroidBtn">Install app +</button>
          <button type="button" class="btn btn-outline btn-sm" id="installAndroidLater">Not now</button>
        </div>
      </div>
      <p class="install-note">Opens full-screen like an app with our custom home-screen icon.</p>
    `;
    document.body.appendChild(popup);

    const dismiss = () => {
      popup.classList.remove("open");
      try { sessionStorage.setItem("aharvana-install-dismissed", "1"); } catch {}
    };
    const show = () => {
      try { if (sessionStorage.getItem("aharvana-install-dismissed") === "1") return; } catch {}
      popup.classList.add("open");
    };

    popup.querySelectorAll(".install-os-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        const os = tab.dataset.os;
        popup.querySelectorAll(".install-os-tab").forEach(t => {
          const act = t.dataset.os === os;
          t.classList.toggle("active", act);
          t.setAttribute("aria-selected", String(act));
        });
        popup.querySelectorAll("[data-os-panel]").forEach(p => p.classList.toggle("active", p.dataset.osPanel === os));
      });
    });

    document.getElementById("installCloseBtn")?.addEventListener("click", dismiss);
    document.getElementById("installIosLater")?.addEventListener("click", dismiss);
    document.getElementById("installAndroidLater")?.addEventListener("click", dismiss);
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && popup.classList.contains("open")) dismiss();
    });

    const androidBtn = document.getElementById("installAndroidBtn");
    window.addEventListener("beforeinstallprompt", e => {
      e.preventDefault();
      deferredPrompt = e;
      if (androidBtn) androidBtn.textContent = "Install AHARVANA +";
      show();
    });
    window.addEventListener("appinstalled", () => {
      deferredPrompt = null;
      dismiss();
      bridge.toast?.("AHARVANA added to your Home Screen!");
    });
    androidBtn?.addEventListener("click", async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice.catch(() => null);
        deferredPrompt = null;
        if (choice?.outcome === "accepted") dismiss();
      } else {
        bridge.toast?.("Use browser menu (⋮) → Install app / Add to Home screen");
      }
    });

    // Show right as the user enters the site (the instant the preloader opens!)
    const waitAndShow = () => {
      if (!document.documentElement.classList.contains("is-loading")) {
        setTimeout(show, 260);
      } else {
        let tries = 0;
        const poll = setInterval(() => {
          tries++;
          if (!document.documentElement.classList.contains("is-loading") || tries > 30) {
            clearInterval(poll);
            setTimeout(show, 220);
          }
        }, 120);
      }
    };
    waitAndShow();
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
      setupInstallPrompt(bridge);
      // Observe newly injected reveal cards
      const obs = new IntersectionObserver(entries => {
        entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in-view"); obs.unobserve(en.target); } });
      }, { threshold: 0.12 });
      document.querySelectorAll(".bundle-card.reveal, .origins-copy.reveal, .origins-map-wrap.reveal, .bulk-card.reveal").forEach(el => obs.observe(el));
    }
  };
})();
