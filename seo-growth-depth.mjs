/**
 * In-depth guide content for pages that already earn search impressions but sit below page 1
 * (unit converters, UK stamp duty and National Insurance, data usage, acronym generator).
 *
 * Same shape as seo-money-depth.mjs: each entry is merged into the page's existing SEO entry by
 * build-site.mjs: `meta` replaces title/description/direct answer, `sections` are appended after
 * the existing sections and `faqs` go before the existing FAQs (use withGrowthDepth).
 * Section keys used: h2, paragraphs, table { headers, rows }, list (rendered by seo-content.mjs).
 *
 * Every table value is computed below from exact conversion factors or the published tax bands,
 * so the charts cannot drift from the formulas. Worked numbers in prose were checked with the
 * same functions. Tax rates: SDLT from 1 April 2025 (England & NI); NI for 2025/26 and 2026/27.
 */

// Exact factors.
const KM_PER_MILE = 1.609344;
const KG_PER_LB = 0.45359237;
const ML_PER_US_FLOZ = 29.5735295625;
const ML_PER_UK_FLOZ = 28.4130625;
const L_PER_US_GAL = 3.785411784;
const L_PER_UK_GAL = 4.54609;
const CM_PER_INCH = 2.54;

const num = (n, d = 1) =>
  n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const gbp = (n) => "£" + Math.round(n).toLocaleString("en-GB");
const gbp2 = (n) =>
  "£" + n.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const range = (from, to, step) => {
  const out = [];
  for (let v = from; v <= to + 1e-9; v += step) out.push(Math.round(v * 1000) / 1000);
  return out;
};
const ftIn = (inches) => `${Math.floor(inches / 12)}′${inches % 12}″`;
const stoneLb = (kg) => {
  const lb = kg / KG_PER_LB;
  const st = Math.floor(lb / 14);
  return `${st} st ${num(lb - st * 14, 1)} lb`;
};
const pacePerMile = (minPerKm) => {
  const secs = Math.round(minPerKm * 60 * KM_PER_MILE);
  return `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
};
const mmss = (min) => {
  const secs = Math.round(min * 60);
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const ss = String(secs % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
};

// UK SDLT, England & Northern Ireland, residential, from 1 April 2025.
const SDLT_STANDARD = [
  [125000, 0],
  [250000, 0.02],
  [925000, 0.05],
  [1500000, 0.1],
  [Infinity, 0.12],
];
const SDLT_FTB = [
  [300000, 0],
  [500000, 0.05],
];
function sdlt(price, kind = "standard") {
  const bands = kind === "ftb" && price <= 500000 ? SDLT_FTB : SDLT_STANDARD;
  const surcharge = kind === "additional" && price >= 40000 ? 0.05 : 0;
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of bands) {
    if (price > lower) tax += (Math.min(price, upper) - lower) * (rate + surcharge);
    lower = upper;
  }
  return Math.floor(tax);
}

// UK Class 1 / Class 4 NI, annualised (2025/26 and 2026/27 thresholds).
const PT = 12570;
const UEL = 50270;
const ST = 5000;
const employeeNi = (s) => 0.08 * Math.max(0, Math.min(s, UEL) - PT) + 0.02 * Math.max(0, s - UEL);
const employerNi = (s) => 0.15 * Math.max(0, s - ST);
const class4Ni = (p) => 0.06 * Math.max(0, Math.min(p, UEL) - PT) + 0.02 * Math.max(0, p - UEL);

/** Two speed columns side by side; plain numbers, so nothing needs translating. */
const speedRows = (left, right, factor) =>
  left.map((v, i) => [v, right[i]].flatMap((x) => [x.toLocaleString("en-US"), (x * factor).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })]));

export const growthPageDepth = {
  "kph-to-mph-converter.html": {
    meta: {
      metaTitle: "KPH to MPH Converter — km/h to Miles per Hour + Chart",
      metaDescription:
        "Convert km/h to mph instantly: 1 km/h = 0.621371 mph. Speed-limit chart from 20 to 130 km/h, a mental-math shortcut and worked examples.",
      directAnswer:
        "To convert km/h to mph, multiply by 0.621371 (or divide by 1.609344). For example, 100 km/h = 62.14 mph and 120 km/h = 74.56 mph.",
    },
    sections: [
      {
        h2: "Quick table: 1 to 300 km/h in mph",
        paragraphs: [
          "Look up a speed without typing it. For example, 20 kph to mph is 12.43, 30 kph is 18.64 mph and 250 kph is 155.34 mph.",
        ],
        table: {
          headers: ["km/h", "mph", "km/h", "mph"],
          rows: speedRows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 16, 18, 20, 25, 30, 35, 40, 45], [50, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 130, 140, 150, 160, 180, 200, 250, 300], 1 / 1.609344),
        },
      },
      {
        h2: "km/h to mph chart for speed limits",
        paragraphs: [
          "Speed signs across most of Europe, Canada, Australia and India are in kilometres per hour, while the UK and the US post limits in miles per hour. The chart covers the limits you will actually meet on the road, rounded to one decimal place.",
        ],
        table: {
          headers: ["km/h", "mph", "Where you often see it"],
          rows: [
            [20, "Shared streets and play zones"],
            [30, "Residential zones in many European cities"],
            [40, "School zones, Australian local streets"],
            [50, "Default urban limit across most of Europe"],
            [60, "Urban arterials, Australian suburbs"],
            [70, "Suburban fast roads"],
            [80, "Rural roads in France and many other countries"],
            [90, "Rural roads and expressways in several European countries"],
            [100, "Rural roads in Germany and Austria; many Canadian highways"],
            [110, "Some Australian and Canadian highways"],
            [120, "Motorways in Spain, Belgium and Ireland"],
            [130, "Motorways in France and Italy; German autobahn advisory speed"],
          ].map(([k, note]) => [`${k} km/h`, `${num(k / KM_PER_MILE, 1)} mph`, note]),
        },
      },
      {
        h2: "The km/h to mph formula and a mental-math shortcut",
        paragraphs: [
          "A mile is defined as exactly 1.609344 km, so <strong>mph = km/h ÷ 1.609344</strong>, which is the same as <strong>km/h × 0.621371</strong>. Converting the other way, multiply mph by 1.609344.",
          "For a quick answer in your head, <strong>multiply by 6 and drop the last digit</strong>, then add a little: 80 km/h → 48 → about 50 mph (exact: 49.71). An even closer shortcut is <strong>× 5 ÷ 8</strong>, which is 0.625 and only 0.6% high: 120 km/h × 5 ÷ 8 = 75 mph (exact: 74.56).",
          "If you are driving abroad in a UK or US car, the small inner ring on the speedometer is usually km/h. Most satnav and phone map apps can also switch units in their settings.",
        ],
      },
      {
        h2: "Worked examples: cars, sport and weather",
        list: [
          `<strong>Motorway driving:</strong> 130 km/h × 0.621371 = <strong>${num(130 / KM_PER_MILE, 2)} mph</strong>, a little above the UK's 70 mph limit.`,
          `<strong>Top speed figures:</strong> a car rated at 250 km/h reaches ${num(250 / KM_PER_MILE, 1)} mph; 300 km/h is ${num(300 / KM_PER_MILE, 1)} mph.`,
          `<strong>Cricket and tennis:</strong> a 150 km/h fast ball is ${num(150 / KM_PER_MILE, 1)} mph; a 200 km/h serve is ${num(200 / KM_PER_MILE, 1)} mph.`,
          `<strong>Cycling:</strong> 25 km/h, the assist limit for EU and UK e-bikes, is ${num(25 / KM_PER_MILE, 1)} mph.`,
          `<strong>Wind speed:</strong> a 90 km/h gust is ${num(90 / KM_PER_MILE, 1)} mph. Forecasts in knots convert as 1 knot = 1.852 km/h = ${num(1.852 / KM_PER_MILE, 3)} mph.`,
          `<strong>Metres per second:</strong> multiply m/s by 3.6 to get km/h, so 10 m/s = 36 km/h = ${num(36 / KM_PER_MILE, 1)} mph.`,
        ],
      },
      {
        h2: "km/h in mph, m/s and knots",
        paragraphs: [
          "Weather forecasts, aviation and science use other speed units. Use 1 m/s = 3.6 km/h and 1 knot = 1.852 km/h (both exact).",
        ],
        table: {
          headers: ["km/h", "mph", "m/s", "knots"],
          rows: [10, 25, 50, 75, 100, 150, 200, 300].map((k) => [
            `${k} km/h`,
            num(k / KM_PER_MILE, 2),
            num(k / 3.6, 2),
            num(k / 1.852, 2),
          ]),
        },
      },
      {
        h2: "kph, km/h and km/hr: same unit",
        paragraphs: [
          "KPH, kph, km/h and km/hr all mean kilometres per hour. <strong>km/h</strong> is the SI-style symbol used on road signs and in official documents; <strong>kph</strong> is common in everyday English, motorsport and aviation. MPH is miles per hour; road signs in the UK and US show the number alone and the unit is implied.",
          "Ireland switched its road signs from mph to km/h in January 2005, so speeds there are in km/h even though Northern Ireland, across the border, uses mph. Watch for the change when you cross.",
        ],
      },
    ],
    faqs: [
      { q: "How fast is 100 km/h in mph?", a: "100 km/h is 62.14 mph. The quick estimate is 100 × 0.6 = 60, plus a little." },
      { q: "What is 120 km/h in mph?", a: "120 km/h is 74.56 mph, just above the UK motorway limit of 70 mph." },
      { q: "How do I convert km/h to mph without a calculator?", a: "Multiply by 5 and divide by 8. For 80 km/h: 80 × 5 = 400, ÷ 8 = 50 mph (exact 49.71). It is accurate to within 1%." },
      { q: "Is 1 km/h faster than 1 mph?", a: "No. 1 mph equals 1.609 km/h, so 1 mph is about 61% faster than 1 km/h. 1 km/h is only 0.621 mph." },
      { q: "What is 200 km/h in mph?", a: "200 km/h is 124.27 mph." },
      { q: "Do UK cars show km/h?", a: "Yes. UK-market speedometers show mph as the main scale and km/h on a smaller inner scale, and many digital dashboards let you switch the main display to km/h." },
    ],
  },

  "mph-to-kph-converter.html": {
    meta: {
      metaTitle: "MPH to KPH Converter — Miles per Hour to km/h + Chart",
      metaDescription:
        "Convert mph to km/h: multiply by 1.609344. Chart for 10–100 mph, UK and US speed limits in km/h, a quick ×1.6 shortcut and worked examples.",
      directAnswer:
        "To convert mph to km/h, multiply by 1.609344. For example, 60 mph = 96.56 km/h and 70 mph = 112.65 km/h.",
    },
    sections: [
      {
        h2: "Quick table: 1 to 1,000 mph in km/h",
        paragraphs: [
          "Look up a speed without typing it. For example, 20 mph to kph is 32.19, 40 mph is 64.37 km/h and 90 mph is 144.84 km/h.",
        ],
        table: {
          headers: ["mph", "km/h", "mph", "km/h"],
          rows: speedRows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 50], [55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120, 130, 140, 150, 180, 200, 250, 500, 1000], 1.609344),
        },
      },
      {
        h2: "mph to km/h chart",
        paragraphs: [
          "Values are rounded to one decimal place. The UK and US post limits in steps of 5 or 10 mph, so this covers every limit you will meet there.",
        ],
        table: {
          headers: ["mph", "km/h"],
          rows: [...range(10, 80, 5), 90, 100, 120, 150].map((m) => [`${m} mph`, `${num(m * KM_PER_MILE, 1)} km/h`]),
        },
      },
      {
        h2: "The mph to km/h formula, with examples",
        paragraphs: [
          "Because a mile is exactly 1.609344 km, <strong>km/h = mph × 1.609344</strong>. To go back, divide by 1.609344 or multiply by 0.621371.",
          "For mental math, <strong>multiply by 1.6</strong>: 50 mph × 1.6 = 80 km/h (exact 80.47). Another way is to <strong>add half, then add a tenth</strong> of the original: 70 + 35 + 7 = 112 km/h (exact 112.65). Both shortcuts are within 0.6% of the exact answer.",
        ],
        list: [
          `A train timetabled at 125 mph runs at ${num(125 * KM_PER_MILE, 1)} km/h.`,
          `A 100 mph fastball in baseball is ${num(100 * KM_PER_MILE, 1)} km/h.`,
          `A cyclist averaging 15 mph is riding at ${num(15 * KM_PER_MILE, 1)} km/h.`,
          `A treadmill set to 6 mph is ${num(6 * KM_PER_MILE, 2)} km/h, a pace of ${mmss(60 / (6 * KM_PER_MILE))} per km (10:00 per mile).`,
          `A hurricane's 74 mph threshold (Category 1) is ${num(74 * KM_PER_MILE, 1)} km/h.`,
        ],
      },
      {
        h2: "UK and US speed limits in km/h",
        paragraphs: [
          "Visitors used to km/h often find UK and US limits lower than they look on paper. Here are the common ones converted:",
        ],
        list: [
          `<strong>20 mph</strong> (${num(20 * KM_PER_MILE, 1)} km/h): many UK city centres and, since September 2023, most residential roads in Wales.`,
          `<strong>30 mph</strong> (${num(30 * KM_PER_MILE, 1)} km/h): the default limit on UK roads with street lights.`,
          `<strong>60 mph</strong> (${num(60 * KM_PER_MILE, 1)} km/h): the UK national speed limit for cars on single-carriageway roads.`,
          `<strong>70 mph</strong> (${num(70 * KM_PER_MILE, 1)} km/h): the UK limit on dual carriageways and motorways.`,
          `<strong>55–75 mph</strong> (${num(55 * KM_PER_MILE, 0)}–${num(75 * KM_PER_MILE, 0)} km/h): typical US highway and interstate limits, set by each state.`,
          `<strong>85 mph</strong> (${num(85 * KM_PER_MILE, 1)} km/h): the highest posted limit in the US, on a toll road in Texas.`,
        ],
      },
      {
        h2: "Stopping distances at UK speed limits",
        paragraphs: [
          "The UK Highway Code gives typical stopping distances for a car in good conditions: thinking distance plus braking distance. They roughly double on wet roads and can be ten times longer on ice. Because braking distance grows with the square of speed, going from 30 to 60 mph more than triples the distance needed.",
        ],
        table: {
          headers: ["Speed", "km/h", "Typical stopping distance"],
          rows: [
            [20, 12],
            [30, 23],
            [40, 36],
            [50, 53],
            [60, 73],
            [70, 96],
          ].map(([mph, m]) => [`${mph} mph`, `${num(mph * KM_PER_MILE, 0)} km/h`, `${m} m (${num(m / 0.3048, 0)} ft)`]),
        },
      },
      {
        h2: "Driving in a km/h country with an mph car (and back)",
        list: [
          "Most UK and US cars have a smaller km/h scale inside the mph dial; many digital dashboards can switch units in the settings menu, and satnav apps can show limits in either unit.",
          "A handy reference: 50 km/h, the usual town limit in Europe, is about 31 mph; 90 km/h is 56 mph; 130 km/h is 81 mph.",
          "Visitors arriving in the UK or US from km/h countries should remember that a 30 sign means 30 mph, which is 48 km/h, not 30 km/h, and a 70 sign means 113 km/h.",
          "Distance signs switch too: in the UK and US they are in miles (and yards on some UK signs), elsewhere in kilometres and metres.",
        ],
      },
    ],
    faqs: [
      { q: "What is 70 mph in km/h?", a: "70 mph is 112.65 km/h, the UK motorway speed limit." },
      { q: "What is 60 mph in km/h?", a: "60 mph is 96.56 km/h. Car 0–60 mph times are often compared with 0–100 km/h times, but 100 km/h is slightly faster at 62.14 mph." },
      { q: "How do I convert mph to km/h quickly?", a: "Multiply by 1.6. For 40 mph: 40 × 1.6 = 64 km/h (exact 64.37)." },
      { q: "Is mph or km/h bigger?", a: "One mile per hour is bigger: 1 mph = 1.609 km/h. So the same speed is a larger number in km/h." },
      { q: "What is 100 mph in km/h?", a: "100 mph is 160.93 km/h." },
      { q: "Which countries use mph?", a: "The United Kingdom and the United States use mph on road signs, along with a few smaller territories such as some Caribbean islands. Most of the world uses km/h." },
    ],
  },

  "fluid-ounces-to-ml-converter.html": {
    meta: {
      metaTitle: "Fl Oz to ML Converter — US & UK Fluid Ounces + Chart",
      metaDescription:
        "Convert fl oz to ml: 1 US fl oz = 29.57 ml, 1 UK fl oz = 28.41 ml. Chart for drinks, cups and recipes, plus the TSA 3.4 oz rule explained.",
      directAnswer:
        "1 US fluid ounce = 29.5735 ml, so multiply US fl oz by 29.5735 to get millilitres (8 fl oz = 236.59 ml). A UK (imperial) fluid ounce is smaller: 28.4131 ml.",
    },
    sections: [
      {
        h2: "Fluid ounces to ml chart (US and UK)",
        paragraphs: [
          "Most recipes, drink labels and bottles you see online use US fluid ounces. Older British recipes use imperial fluid ounces, about 4% smaller. Both are shown, rounded to two decimals.",
        ],
        table: {
          headers: ["Fluid ounces", "US fl oz → ml", "UK fl oz → ml"],
          rows: [0.5, 1, 1.5, 2, 3, 3.4, 4, 5, 6, 8, 10, 12, 16, 16.9, 20, 24, 32, 64, 128].map((o) => [
            `${o} fl oz`,
            `${num(o * ML_PER_US_FLOZ, 2)} ml`,
            `${num(o * ML_PER_UK_FLOZ, 2)} ml`,
          ]),
        },
      },
      {
        h2: "ml to fluid ounces",
        table: {
          headers: ["Millilitres", "US fl oz", "UK fl oz"],
          rows: [5, 15, 30, 50, 100, 150, 200, 250, 330, 355, 500, 750, 1000].map((ml) => [
            `${ml} ml`,
            num(ml / ML_PER_US_FLOZ, 2),
            num(ml / ML_PER_UK_FLOZ, 2),
          ]),
        },
        paragraphs: [
          "Formula: <strong>ml = US fl oz × 29.5735</strong> and <strong>US fl oz = ml ÷ 29.5735</strong>. For the imperial ounce use 28.4131. In your head, multiplying by 30 is close enough for cooking: 4 fl oz ≈ 120 ml (exact 118.29).",
        ],
      },
      {
        h2: "US vs UK fluid ounces, cups and pints",
        list: [
          "<strong>US fluid ounce:</strong> 29.5735 ml, defined as 1/128 of a US gallon.",
          "<strong>UK (imperial) fluid ounce:</strong> 28.4131 ml, 1/160 of an imperial gallon. A US fl oz is about 1.04 UK fl oz.",
          `<strong>Pints:</strong> a US pint is 16 US fl oz (${num(16 * ML_PER_US_FLOZ, 0)} ml); a UK pint is 20 imperial fl oz (${num(20 * ML_PER_UK_FLOZ, 0)} ml). A British pint of beer is about 20% bigger than an American one.`,
          "<strong>Cups:</strong> a US customary cup is 8 US fl oz (236.6 ml); US nutrition labels round it to 240 ml. Recipes from Australia, Canada and the UK often use a 250 ml metric cup.",
          "<strong>Spoons:</strong> 1 US tablespoon = ½ fl oz = 14.79 ml; 1 teaspoon = 4.93 ml. Metric recipes round these to 15 ml and 5 ml.",
          "<strong>Fluid ounces vs ounces:</strong> a fluid ounce measures volume; an ounce (oz) of weight is 28.35 g. One US fl oz of water weighs about 29.6 g, so they match only for water-like liquids, not for flour, honey or oil.",
        ],
      },
      {
        h2: "Common sizes in ml",
        list: [
          `<strong>Shot:</strong> a US 1.5 fl oz jigger is ${num(1.5 * ML_PER_US_FLOZ, 1)} ml; UK pubs serve 25 ml or 35 ml measures.`,
          `<strong>Soda can:</strong> 12 US fl oz = ${num(12 * ML_PER_US_FLOZ, 1)} ml, labelled 355 ml.`,
          `<strong>Water bottle:</strong> 16.9 US fl oz is the US label for a 500 ml bottle (exact ${num(16.9 * ML_PER_US_FLOZ, 1)} ml).`,
          `<strong>Baby bottles:</strong> 4 fl oz = ${num(4 * ML_PER_US_FLOZ, 0)} ml, 8–9 fl oz = ${num(8 * ML_PER_US_FLOZ, 0)}–${num(9 * ML_PER_US_FLOZ, 0)} ml.`,
          "<strong>Air travel liquids:</strong> the 3.4 oz limit for carry-on liquids is the US rounding of 100 ml (3.4 US fl oz = 100.55 ml).",
          `<strong>Large jugs:</strong> a US quart is 32 fl oz (${num(32 * ML_PER_US_FLOZ, 0)} ml), a half gallon 64 fl oz (${num(64 * ML_PER_US_FLOZ / 1000, 2)} L) and a gallon 128 fl oz (3.79 L).`,
        ],
      },
    ],
    faqs: [
      { q: "How many ml is 1 fl oz?", a: "1 US fluid ounce is 29.57 ml. 1 UK fluid ounce is 28.41 ml." },
      { q: "How many ml is 8 oz?", a: "8 US fl oz is 236.59 ml, one US cup. 8 UK fl oz is 227.30 ml." },
      { q: "How many fl oz are in 1 litre?", a: "1 litre is 33.81 US fl oz or 35.20 UK fl oz." },
      { q: "Is 100 ml the same as 3.4 oz?", a: "Almost. 100 ml is 3.38 US fl oz; 3.4 fl oz is 100.55 ml. Airport liquid rules treat them as the same limit." },
      { q: "Is a fluid ounce the same as an ounce?", a: "No. A fluid ounce is volume and an ounce is weight. They are roughly equal only for water: 1 US fl oz of water weighs about 29.6 g, while 1 oz is 28.35 g." },
      { q: "How many ml is 16 oz?", a: "16 US fl oz is 473.18 ml, one US pint. A UK pint is 20 fl oz, 568.26 ml." },
    ],
  },

  "uk-stamp-duty-calculator.html": {
    meta: {
      metaTitle: "UK Stamp Duty Calculator — SDLT Rates & First-Time Buyers",
      metaDescription:
        "Stamp duty for England and NI at 2025 rates: standard, first-time buyer and second-home SDLT with band-by-band workings and a £150k–£1m price table.",
      directAnswer:
        "In England and Northern Ireland, stamp duty (SDLT) on a home is 0% up to £125,000, 2% to £250,000, 5% to £925,000, 10% to £1.5m and 12% above, charged only on the part of the price in each band. On £425,000 that is £11,250.",
    },
    sections: [
      {
        h2: "Stamp duty rates from 1 April 2025",
        paragraphs: [
          "SDLT is a slice tax, like income tax: each rate applies only to the part of the price inside its band. These rates apply to residential purchases in England and Northern Ireland that complete on or after 1 April 2025, when the temporary higher thresholds from September 2022 ended.",
        ],
        table: {
          headers: ["Part of the price", "Standard rate", "First-time buyer (price up to £500,000)", "Additional property"],
          rows: [
            ["Up to £125,000", "0%", "0% (up to £300,000)", "5%"],
            ["£125,001 – £250,000", "2%", "0%", "7%"],
            ["£250,001 – £925,000", "5%", "0% to £300,000, then 5% to £500,000", "10%"],
            ["£925,001 – £1.5 million", "10%", "No relief over £500,000", "15%"],
            ["Over £1.5 million", "12%", "No relief over £500,000", "17%"],
          ],
        },
      },
      {
        h2: "Stamp duty at common house prices",
        paragraphs: [
          "Computed with the bands above. Buyers who are not UK resident pay a further 2% on the whole price on top of these figures.",
        ],
        table: {
          headers: ["Price", "Standard (home mover)", "First-time buyer", "Additional property / buy-to-let"],
          rows: [150000, 250000, 300000, 400000, 500000, 750000, 1000000].map((p) => [
            gbp(p),
            gbp(sdlt(p)),
            gbp(sdlt(p, "ftb")),
            gbp(sdlt(p, "additional")),
          ]),
        },
      },
      {
        h2: "Worked example: £425,000",
        list: [
          `<strong>Home mover:</strong> 0% on the first £125,000 = £0; 2% on the next £125,000 = £2,500; 5% on the remaining £175,000 = £8,750. Total <strong>${gbp(sdlt(425000))}</strong>.`,
          `<strong>First-time buyer:</strong> 0% on the first £300,000; 5% on the remaining £125,000. Total <strong>${gbp(sdlt(425000, "ftb"))}</strong>, a saving of ${gbp(sdlt(425000) - sdlt(425000, "ftb"))}.`,
          `<strong>Second home or buy-to-let:</strong> 5% on £125,000 = £6,250; 7% on £125,000 = £8,750; 10% on £175,000 = £17,500. Total <strong>${gbp(sdlt(425000, "additional"))}</strong>.`,
          `<strong>Just over £500,000:</strong> first-time buyer relief disappears entirely, so at £510,000 a first-time buyer pays the full standard ${gbp(sdlt(510000))} instead of ${gbp(sdlt(500000, "ftb"))} at £500,000. Negotiating a price to £500,000 or below can save thousands.`,
        ],
      },
      {
        h2: "Who pays which rate",
        list: [
          "<strong>First-time buyer relief:</strong> everyone buying must never have owned a home anywhere in the world (including inherited property), and must intend to live in it as their main residence. If one joint buyer has owned before, standard rates apply.",
          "<strong>Additional property rates:</strong> the 5% surcharge (raised from 3% on 31 October 2024) applies when you will own more than one home after the purchase and are not replacing your main residence, including buy-to-let and holiday homes. Purchases under £40,000 are exempt. Companies buying homes generally pay it too.",
          "<strong>Refund of the surcharge:</strong> if you buy a new home before selling your old main residence, you pay the higher rates but can claim the extra back if you sell the old home within 3 years.",
          "<strong>Non-UK residents:</strong> a 2% surcharge on top of the other rates, so a non-resident buying a second home pays up to 7 percentage points above the standard bands.",
          "<strong>Deadline:</strong> the SDLT return must be filed and the tax paid within 14 days of completion. Your solicitor or conveyancer normally does this and collects the money from you before completion.",
          "<strong>Scotland and Wales:</strong> SDLT does not apply. Scotland charges Land and Buildings Transaction Tax (LBTT) and Wales charges Land Transaction Tax (LTT), each with different bands.",
        ],
      },
    ],
    faqs: [
      { q: "Do first-time buyers pay stamp duty?", a: "Not on homes up to £300,000. Between £300,000 and £500,000 they pay 5% only on the part above £300,000. Above £500,000 there is no relief and standard rates apply to the whole price." },
      { q: "How much is stamp duty on a £250,000 house?", a: "£2,500 for a home mover (2% of the £125,000 above the nil band), £0 for a first-time buyer, and £15,000 for an additional property." },
      { q: "How much is stamp duty on a £300,000 house?", a: "£5,000 at standard rates, £0 for a first-time buyer and £20,000 for a second home or buy-to-let." },
      { q: "When do you pay stamp duty?", a: "Within 14 days of completion. Your conveyancer usually files the SDLT return and pays HMRC on your behalf from funds you send before completion." },
      { q: "Can stamp duty be added to a mortgage?", a: "Not directly; it is paid in cash at completion. Some buyers borrow more by putting down a smaller deposit, but that raises the loan-to-value and often the interest rate." },
      { q: "Is stamp duty paid on the whole price?", a: "No. Each rate applies only to the slice of the price inside its band, so moving into a higher band does not raise the tax on the cheaper slices. The exception is first-time buyer relief, which is lost on the whole price above £500,000." },
      { q: "Did stamp duty change in April 2025?", a: "Yes. From 1 April 2025 the nil-rate band fell from £250,000 to £125,000 and first-time buyer relief went from 0% up to £425,000 (on homes to £625,000) to 0% up to £300,000 (on homes to £500,000)." },
    ],
  },

  "uk-national-insurance-calculator.html": {
    meta: {
      metaTitle: "UK National Insurance Calculator 2026/27 — Employee NI",
      metaDescription:
        "Work out National Insurance for 2025/26 and 2026/27: 8% employee NI, 15% employer NI and 6% Class 4, with a salary table from £20k to £100k.",
      directAnswer:
        "Employees pay Class 1 National Insurance of 8% on earnings between £12,570 and £50,270 a year and 2% above £50,270. On a £30,000 salary that is £1,394.40 a year, about £116 a month.",
    },
    sections: [
      {
        h2: "National Insurance rates and thresholds",
        table: {
          headers: ["", "Threshold", "Rate"],
          rows: [
            ["Employee (Class 1 primary)", "£12,570 – £50,270 a year (£1,048 – £4,189 a month)", "8%"],
            ["Employee above Upper Earnings Limit", "Over £50,270 a year (£4,189 a month)", "2%"],
            ["Employer (Class 1 secondary)", "Over £5,000 a year (£417 a month)", "15%"],
            ["Self-employed (Class 4)", "Profits £12,570 – £50,270", "6%"],
            ["Self-employed above £50,270", "Profits over £50,270", "2%"],
          ],
        },
        paragraphs: [
          "These apply across England, Scotland, Wales and Northern Ireland; unlike income tax, NI has no separate Scottish rates. The employer rate rose from 13.8% to 15% and its threshold fell from £9,100 to £5,000 on 6 April 2025. Thresholds are frozen for 2026/27.",
        ],
      },
      {
        h2: "National Insurance by salary",
        paragraphs: [
          "Annual figures for someone paid the same every month, with no salary sacrifice. Employer NI is shown before the Employment Allowance, which small employers can use to cut their bill.",
        ],
        table: {
          headers: ["Salary", "Employee NI a year", "Employee NI a month", "Employer NI a year", "Class 4 on same profit"],
          rows: [20000, 30000, 40000, 52000, 60000, 80000, 100000].map((s) => [
            gbp(s),
            gbp2(employeeNi(s)),
            gbp2(employeeNi(s) / 12),
            gbp2(employerNi(s)),
            gbp2(class4Ni(s)),
          ]),
        },
      },
      {
        h2: "How the calculation works",
        paragraphs: [
          `Take a £40,000 salary. Earnings between £12,570 and £40,000 are £27,430, and 8% of that is <strong>${gbp2(employeeNi(40000))}</strong>. Nothing is above £50,270, so that is the total. On £60,000, the 8% band is full at £37,700 × 8% = £3,016, plus 2% on the £9,730 above £50,270 = £194.60, giving <strong>${gbp2(employeeNi(60000))}</strong>.`,
          `NI is worked out <strong>each pay period</strong>, not over the year. A monthly-paid employee earning £3,000 in a month pays 8% × (£3,000 − £1,048) = <strong>${gbp2((3000 - 1048) * 0.08)}</strong>. If a bonus pushes one month over £4,189, only 2% is charged on the excess that month, and there is no year-end refund or top-up the way there is with income tax. Company directors are the exception: their NI uses an annual earnings period.`,
        ],
      },
      {
        h2: "Things that change your NI",
        list: [
          "<strong>Salary sacrifice:</strong> pension contributions made by salary sacrifice reduce the pay NI is charged on, for both you and your employer. Contributions taken from net pay or relief-at-source pensions do not.",
          "<strong>State Pension age:</strong> employee NI stops once you reach State Pension age, though your employer keeps paying.",
          "<strong>Employer reliefs:</strong> employers pay 0% up to £50,270 for employees under 21 and apprentices under 25. The Employment Allowance (£10,500 a year from April 2025) reduces many employers' bills.",
          "<strong>Self-employed:</strong> Class 2 is no longer compulsory. If your profits are above the small profits threshold you get a qualifying year without paying it; below that you can pay voluntary Class 2 to protect your record.",
          "<strong>Two jobs:</strong> each job is assessed separately, so you can pay less NI in total than one job with the same combined pay.",
        ],
      },
      {
        h2: "NI and your State Pension",
        paragraphs: [
          "You need <strong>35 qualifying years</strong> on your NI record for the full new State Pension and at least <strong>10 years</strong> to get any. A year qualifies if you earn above the Lower Earnings Limit (£6,708 a year in 2026/27), even when your pay is too low to actually pay NI, or if you get credits, for example while claiming Child Benefit for a child under 12 or certain benefits. You can check your record and fill gaps with voluntary Class 3 contributions through your online HMRC account.",
        ],
      },
    ],
    faqs: [
      { q: "How much National Insurance do I pay on £30,000?", a: "£1,394.40 a year, or £116.20 a month: 8% of the £17,430 between £12,570 and £30,000. Your employer pays a further £3,750." },
      { q: "What is the National Insurance rate for 2026/27?", a: "The employee rate is 8% between £12,570 and £50,270 and 2% above; employers pay 15% above £5,000; the self-employed pay 6% and 2% under Class 4. The thresholds are the same as 2025/26." },
      { q: "Do I pay National Insurance on a salary under £12,570?", a: "No employee NI is due on earnings up to £12,570 a year (£1,048 a month), but earnings above the Lower Earnings Limit (£6,708 in 2026/27) still give you a qualifying year for the State Pension." },
      { q: "Why is my NI different every month?", a: "NI is charged on each pay period on its own. Overtime, bonuses or a pay rise in one month change that month's NI, and nothing is averaged out at the end of the tax year." },
      { q: "Do pensioners pay National Insurance?", a: "Not employee NI: it stops at State Pension age, even if you keep working. Employers still pay their share." },
      { q: "How much National Insurance do I pay on £50,000?", a: "£2,994.40 a year, or about £249.53 a month, all at 8% because £50,000 is below the £50,270 upper limit." },
    ],
  },

  "data-usage-calculator.html": {
    meta: {
      metaTitle: "Data Usage Calculator — Daily GB Left & How Long Data Lasts",
      metaDescription:
        "Find how much data you can use per day for the rest of your cycle and when it will run out. Plus how many GB video, music and video calls use.",
      directAnswer:
        "Data you can use per day = data left ÷ days left in the cycle. For example, 12 GB left with 10 days to go means 1.2 GB a day; at your current pace, data lasts data left ÷ average daily use.",
    },
    sections: [
      {
        h2: "How much data common activities use",
        paragraphs: [
          "These are approximate ranges; real use depends on the app, the quality setting and the screen. Streaming video is by far the biggest user, so its quality setting matters more than anything else.",
        ],
        table: {
          headers: ["Activity", "Approximate data per hour"],
          rows: [
            ["Video streaming, HD (720p–1080p)", "1.5 – 3 GB"],
            ["Video streaming, SD (480p)", "about 0.7 GB"],
            ["Video streaming, 4K", "7 GB or more"],
            ["Short videos (Reels, Shorts, TikTok)", "0.5 – 1 GB, depending on autoplay quality"],
            ["Video calls (WhatsApp, Meet, Zoom)", "0.5 – 1.5 GB"],
            ["Music streaming", "40 – 150 MB"],
            ["Web browsing and social feeds (mostly text and photos)", "100 – 300 MB"],
            ["Voice calls over Wi-Fi or apps", "about 30 – 60 MB"],
            ["Online gaming (excluding downloads)", "40 – 300 MB"],
          ],
        },
      },
      {
        h2: "Daily data plans: what 1.5 GB or 2 GB a day gets you",
        paragraphs: [
          "Many prepaid plans in India give a daily allowance on a 28-day cycle rather than one monthly pool. The table shows the total for a cycle and roughly how much SD video or music the daily amount covers (using 0.7 GB per hour of SD video and 100 MB per hour of music).",
        ],
        table: {
          headers: ["Daily data", "28-day total", "84-day total", "≈ SD video per day", "≈ music per day"],
          rows: [1, 1.5, 2, 2.5, 3].map((d) => [
            `${d} GB/day`,
            `${num(d * 28, 0)} GB`,
            `${num(d * 84, 0)} GB`,
            `${num(d / 0.7, 1)} hours`,
            `${num((d * 1000) / 100, 0)} hours`,
          ]),
        },
      },
      {
        h2: "Worked example: will my data last?",
        paragraphs: [
          "Say your plan gives 30 GB for a 30-day cycle. After 20 days you have used 18 GB. You have <strong>12 GB left for 10 days</strong>, so you can use <strong>1.2 GB a day</strong>. Your pace so far is 18 ÷ 20 = 0.9 GB a day; at that pace the remaining 12 GB lasts 13.3 days, longer than the 10 days left, so you are fine.",
          "Now say you had used 24 GB in those 20 days. Your pace is 1.2 GB a day, the 6 GB left lasts only 5 days, and you would run out <strong>5 days before renewal</strong>. To finish the cycle you need to drop to 0.6 GB a day, which is roughly the difference between watching an hour of HD video a day and switching to SD or Wi-Fi.",
        ],
      },
      {
        h2: "How to make your data last longer",
        list: [
          "<strong>Lower video quality:</strong> set YouTube, Netflix and similar apps to 480p or \"data saver\" on mobile. Going from HD to SD roughly halves video data.",
          "<strong>Turn off autoplay</strong> in social apps, or set them to load videos only on Wi-Fi.",
          "<strong>Download on Wi-Fi:</strong> save playlists, podcasts, maps and shows for offline use before you leave home.",
          "<strong>Stop background use:</strong> restrict background data for apps you rarely open and set app updates and photo backups to Wi-Fi only.",
          "<strong>Watch hotspot use:</strong> a laptop on your hotspot can pull system updates and cloud syncs in the background.",
          "<strong>Check daily caps:</strong> on daily plans, unused data usually does not carry over, so heavy downloads are best spread across days or done just before the daily reset.",
        ],
      },
    ],
    faqs: [
      { q: "How do I calculate how much data I can use per day?", a: "Divide the data you have left by the days left in your billing cycle. 9 GB left with 6 days to go is 1.5 GB a day." },
      { q: "How long will 1.5 GB a day last for video?", a: "About 2 hours of SD video, or 30 minutes to 1 hour of HD video, depending on the app and resolution." },
      { q: "How much data does a 1-hour video call use?", a: "About 0.5 to 1.5 GB for a one-to-one video call, depending on resolution. Audio-only calls use only about 30–60 MB an hour." },
      { q: "Is 2 GB a day enough?", a: "For browsing, messaging, music and an hour or so of SD video, yes. Daily HD streaming or regular hotspot use for a laptop will usually need more." },
      { q: "How much data does Netflix or YouTube use per hour?", a: "Roughly 0.7 GB an hour in SD and 1.5–3 GB an hour in HD; 4K can use 7 GB an hour or more. Mobile apps usually default to lower quality on mobile data, and you can lower it further in the app's settings." },
      { q: "Why does my phone's data count differ from my operator's?", a: "Phones and operators can reset on different dates, some operators count 1 GB as 1,024 MB, and the operator also counts data used by tethering and system services. Use the operator's figure for what you have left." },
    ],
  },

  "feet-inches-to-cm-converter.html": {
    meta: {
      metaTitle: "Feet and Inches to CM — Height Converter + Chart",
      metaDescription:
        "Convert height in feet and inches to cm: (feet × 12 + inches) × 2.54. Chart from 4′10″ to 6′6″, cm to feet table and worked examples.",
      directAnswer:
        "To convert feet and inches to centimetres, multiply feet by 12, add the inches, then multiply by 2.54. For example, 5 ft 9 in = 69 inches × 2.54 = 175.26 cm.",
    },
    sections: [
      {
        h2: "Height chart: feet and inches to cm",
        paragraphs: [
          "Every height from 4′10″ to 6′6″, in centimetres to one decimal place and in metres. Forms usually ask for whole centimetres, so round to the nearest one.",
        ],
        table: {
          headers: ["Height", "Inches", "Centimetres", "Metres"],
          rows: range(58, 78, 1).map((i) => [ftIn(i), `${i} in`, `${num(i * CM_PER_INCH, 1)} cm`, `${num((i * CM_PER_INCH) / 100, 2)} m`]),
        },
      },
      {
        h2: "cm to feet and inches",
        table: {
          headers: ["Centimetres", "Exact", "Rounded height"],
          rows: range(145, 200, 5).map((cm) => {
            const inches = cm / CM_PER_INCH;
            const ft = Math.floor(inches / 12);
            const whole = Math.round(inches);
            return [`${cm} cm`, `${ft} ft ${num(inches - ft * 12, 1)} in`, ftIn(whole)];
          }),
        },
        paragraphs: [
          "To go from cm back to feet and inches, divide by 2.54 to get total inches, then divide by 12: the whole number is feet and the remainder is inches. 170 cm ÷ 2.54 = 66.93 inches = 5 ft 6.93 in, which rounds to 5′7″.",
        ],
      },
      {
        h2: "The formula, step by step",
        list: [
          "<strong>Inches are exact:</strong> since 1959 an inch has been defined as exactly 2.54 cm, so a foot is exactly 30.48 cm. Conversions are only as rough as your rounding.",
          "<strong>Formula:</strong> cm = (feet × 30.48) + (inches × 2.54).",
          "<strong>Example, 5′4″:</strong> 5 × 30.48 = 152.4; 4 × 2.54 = 10.16; total 162.56 cm, so 163 cm.",
          "<strong>Example, 6′0″:</strong> 6 × 30.48 = 182.88 cm, so 183 cm.",
          "<strong>Quick estimate:</strong> each inch is about 2.5 cm and each foot about 30 cm. 5′10″ ≈ 150 + 25 = 175 cm (exact 177.8). For heights, the exact formula is better because the error adds up.",
        ],
      },
      {
        h2: "Decimal feet are not feet and inches",
        paragraphs: [
          "A common mistake is reading 5.6 ft as 5 ft 6 in. A decimal foot is a tenth of a foot, so 5.6 ft is 5 ft 7.2 in (170.69 cm), while 5′6″ is 5.5 ft (167.64 cm). Some forms and spreadsheets store height as decimal feet, so check which one you have before converting.",
        ],
        table: {
          headers: ["Feet and inches", "Decimal feet", "Centimetres"],
          rows: [60, 62, 63, 64, 66, 68, 69, 70, 72, 74].map((i) => [ftIn(i), num(i / 12, 2), `${num(i * CM_PER_INCH, 1)} cm`]),
        },
      },
      {
        h2: "When you need height in cm",
        paragraphs: [
          "Passports, visa forms, medical records and BMI calculators in most countries use centimetres, while people in the US and UK usually state height in feet and inches. Clothing size charts from European and Asian brands also list height in cm. If a form wants metres, divide cm by 100: 175 cm is 1.75 m.",
        ],
      },
    ],
    faqs: [
      { q: "How tall is 5 foot 9 in cm?", a: "5′9″ is 175.26 cm, usually written as 175 cm." },
      { q: "How many cm is 5 feet 6 inches?", a: "5′6″ is 167.64 cm, about 168 cm." },
      { q: "What is 170 cm in feet and inches?", a: "170 cm is 5 ft 6.9 in, which rounds to 5′7″." },
      { q: "How many cm is 6 feet?", a: "6 feet is exactly 182.88 cm, about 183 cm." },
      { q: "What is 160 cm in feet?", a: "160 cm is 5 ft 3.0 in (5′3″), or 5.25 feet as a decimal." },
      { q: "Is 5.6 feet the same as 5 foot 6?", a: "No. 5.6 feet is 5 ft 7.2 in (170.7 cm). 5 foot 6 is 5.5 feet (167.6 cm)." },
      { q: "How tall is 180 cm in feet?", a: "180 cm is 5 ft 10.9 in, which rounds to 5′11″." },
    ],
  },

  "liter-to-gallon-converter.html": {
    meta: {
      metaTitle: "Liter to Gallon Converter — US & UK Gallons + Chart",
      metaDescription:
        "Convert liters to gallons: 1 US gallon = 3.785 L, 1 UK gallon = 4.546 L. Charts both ways, plus fuel economy from L/100 km to mpg.",
      directAnswer:
        "To convert liters to US gallons, divide by 3.785411784 (1 L = 0.264 US gal). For UK (imperial) gallons, divide by 4.54609 (1 L = 0.220 UK gal).",
    },
    sections: [
      {
        h2: "Liters to gallons chart",
        paragraphs: [
          "The converter above shows US and UK gallons side by side. The UK gallon, still used for fuel economy in Britain, is about 20% larger, so the same liters make fewer UK gallons.",
        ],
        table: {
          headers: ["Liters", "US gallons", "UK gallons"],
          rows: [1, 2, 3, 4, 5, 10, 15, 20, 25, 40, 50, 60, 75, 100, 200, 1000].map((l) => [
            `${l} L`,
            num(l / L_PER_US_GAL, 3),
            num(l / L_PER_UK_GAL, 3),
          ]),
        },
      },
      {
        h2: "Gallons to liters",
        table: {
          headers: ["Gallons", "US gallons → liters", "UK gallons → liters"],
          rows: [0.5, 1, 2, 3, 5, 10, 15, 20, 50, 55, 100].map((g) => [
            `${g} gal`,
            `${num(g * L_PER_US_GAL, 2)} L`,
            `${num(g * L_PER_UK_GAL, 2)} L`,
          ]),
        },
        paragraphs: [
          "A 5-gallon water jug in the US holds 18.93 L; a 55-gallon drum holds 208.2 L. For mental math, a US gallon is just under 4 liters, so divide liters by 4 and add about 6%: 40 L ÷ 4 = 10, plus 6% ≈ 10.6 US gallons (exact 10.57).",
        ],
      },
      {
        h2: "US gallon vs UK gallon",
        list: [
          "<strong>US gallon:</strong> exactly 3.785411784 L, or 231 cubic inches, divided into 128 US fluid ounces. Used in the US for fuel, milk and water.",
          "<strong>UK (imperial) gallon:</strong> exactly 4.54609 L, divided into 160 imperial fluid ounces. UK fuel is sold by the liter, but car fuel economy is still quoted in miles per imperial gallon.",
          "<strong>Ratio:</strong> 1 UK gallon = 1.201 US gallons. If a source does not say which gallon, US is likely for American content and imperial for British, Irish or older Canadian content.",
        ],
      },
      {
        h2: "Everyday sizes in liters and gallons",
        list: [
          `<strong>2 L soda bottle:</strong> ${num(2 / L_PER_US_GAL, 3)} US gallons.`,
          `<strong>Car fuel tank:</strong> a 50 L tank holds ${num(50 / L_PER_US_GAL, 1)} US gallons or ${num(50 / L_PER_UK_GAL, 1)} UK gallons; a 15-US-gallon tank holds ${num(15 * L_PER_US_GAL, 1)} L.`,
          `<strong>Aquariums:</strong> a 10-gallon tank is ${num(10 * L_PER_US_GAL, 1)} L, a 20-gallon tank ${num(20 * L_PER_US_GAL, 1)} L and a 55-gallon tank ${num(55 * L_PER_US_GAL, 1)} L (US gallons).`,
          `<strong>Water heater:</strong> a 50-gallon US tank is ${num(50 * L_PER_US_GAL, 0)} L.`,
          `<strong>Drinking water:</strong> 2 L a day is ${num(2 / L_PER_US_GAL, 2)} US gallons; a gallon a day is ${num(L_PER_US_GAL, 2)} L.`,
          `<strong>Paint:</strong> a US gallon can is ${num(L_PER_US_GAL, 2)} L, close to the 4 L or 5 L tins sold in metric countries.`,
        ],
      },
      {
        h2: "Fuel economy and fuel prices: liters vs gallons",
        paragraphs: [
          "Liters per 100 km measures fuel used, so lower is better; miles per gallon measures distance, so higher is better. Convert with <strong>US mpg = 235.215 ÷ L/100 km</strong> and <strong>UK mpg = 282.481 ÷ L/100 km</strong>. The same formulas work in reverse.",
          `To compare fuel prices, multiply the price per liter by 3.785 for a price per US gallon, or by 4.546 for a UK gallon. A price of 1.80 a liter is ${num(1.8 * L_PER_US_GAL, 2)} per US gallon and ${num(1.8 * L_PER_UK_GAL, 2)} per UK gallon. To go from a US gallon price to liters, divide by 3.785: 3.50 a gallon is ${num(3.5 / L_PER_US_GAL, 3)} a liter.`,
        ],
        table: {
          headers: ["L/100 km", "US mpg", "UK mpg"],
          rows: [3, 4, 5, 6, 7, 8, 10, 12, 15].map((x) => [
            `${x} L/100 km`,
            num((100 * L_PER_US_GAL) / KM_PER_MILE / x, 1),
            num((100 * L_PER_UK_GAL) / KM_PER_MILE / x, 1),
          ]),
        },
      },
    ],
    faqs: [
      { q: "How many liters are in a gallon?", a: "3.785 liters in a US gallon and 4.546 liters in a UK (imperial) gallon." },
      { q: "How many gallons is 1 liter?", a: "1 liter is 0.264 US gallons or 0.220 UK gallons." },
      { q: "Is 4 liters a gallon?", a: "Close: 4 liters is 1.057 US gallons, so a gallon is slightly less than 4 liters. It is 0.880 UK gallons." },
      { q: "How many gallons is 20 liters?", a: "20 liters is 5.283 US gallons or 4.399 UK gallons." },
      { q: "Why is a UK gallon bigger than a US gallon?", a: "They come from different historical definitions. The US kept the older wine gallon of 231 cubic inches; Britain redefined its gallon in 1824 as the volume of 10 pounds of water, which is now fixed at exactly 4.54609 L." },
      { q: "How many liters is 5 gallons?", a: "5 US gallons is 18.93 L; 5 UK gallons is 22.73 L." },
      { q: "How do I convert 8 L/100 km to mpg?", a: "Divide 235.215 by 8 for 29.4 US mpg, or 282.481 by 8 for 35.3 UK mpg." },
    ],
  },

  "miles-to-km-converter.html": {
    meta: {
      metaTitle: "Miles to KM Converter — Distance, Running Pace + Chart",
      metaDescription:
        "Convert miles to km: 1 mile = 1.609344 km exactly. Chart from 1 to 500 miles, race distances (5K to marathon) and a min/km to min/mile pace table.",
      directAnswer:
        "To convert miles to kilometres, multiply by 1.609344. For example, 10 miles = 16.09 km and 26.2 miles (a marathon) = 42.16 km.",
    },
    sections: [
      {
        h2: "Miles to km chart",
        table: {
          headers: ["Miles", "Kilometres"],
          rows: [0.5, 1, 2, 3, 5, 10, 13.1, 15, 20, 25, 26.2, 30, 50, 60, 100, 200, 500].map((m) => [
            `${m} mi`,
            `${num(m * KM_PER_MILE, 2)} km`,
          ]),
        },
        paragraphs: [
          "Formula: <strong>km = miles × 1.609344</strong> and <strong>miles = km × 0.621371</strong>. The international mile was fixed at exactly 1,609.344 metres in 1959, so the factor is exact; only rounding introduces error.",
        ],
      },
      {
        h2: "km to miles chart and mental-math shortcuts",
        table: {
          headers: ["Kilometres", "Miles"],
          rows: [1, 2, 3, 5, 8, 10, 15, 20, 25, 30, 40, 50, 80, 100, 150, 200, 500, 1000].map((k) => [
            `${k} km`,
            `${num(k / KM_PER_MILE, 2)} mi`,
          ]),
        },
        list: [
          "<strong>Multiply by 1.6:</strong> 30 miles × 1.6 = 48 km (exact 48.28). Good to within 0.6%.",
          "<strong>The Fibonacci trick:</strong> consecutive Fibonacci numbers are close to miles and km: 3 mi ≈ 5 km, 5 mi ≈ 8 km, 8 mi ≈ 13 km, 13 mi ≈ 21 km, 21 mi ≈ 34 km. It works because the ratio between them (about 1.618) is close to 1.609.",
          "<strong>Km to miles:</strong> multiply by 0.6 and add a little, or multiply by 5 and divide by 8: 50 km × 5 ÷ 8 = 31.25 miles (exact 31.07).",
        ],
      },
      {
        h2: "Race distances in miles and km",
        table: {
          headers: ["Race", "Kilometres", "Miles"],
          rows: [
            ["5K", 5],
            ["10K", 10],
            ["15K", 15],
            ["Half marathon", 21.0975],
            ["Marathon", 42.195],
            ["50K ultra", 50],
            ["100K ultra", 100],
          ].map(([name, km]) => [name, `${km} km`, `${num(km / KM_PER_MILE, 2)} mi`]),
        },
      },
      {
        h2: "Statute, nautical and survey miles",
        list: [
          "<strong>Statute (international) mile:</strong> 1.609344 km, 5,280 feet. This is the mile on road signs, maps and fitness apps.",
          `<strong>Nautical mile:</strong> exactly 1.852 km (${num(1.852 / KM_PER_MILE, 4)} statute miles), used at sea and in aviation. Speed in nautical miles per hour is knots.`,
          "<strong>US survey mile:</strong> about 1.609347 km, 3.2 mm longer. It was used in some US land surveys and was retired at the end of 2022.",
          "<strong>Time and distance:</strong> at 60 mph you cover 1 mile a minute, which is 96.6 km/h. At 100 km/h you cover 1 km every 36 seconds.",
          "<strong>Walking:</strong> a mile takes roughly 15–20 minutes at a normal pace and is around 2,000–2,500 steps, depending on stride length; a kilometre is roughly 1,250–1,500 steps.",
        ],
      },
      {
        h2: "Running pace: min/km to min/mile",
        paragraphs: [
          "Pace converts the opposite way to distance: a mile takes longer than a kilometre, so <strong>pace per mile = pace per km × 1.609344</strong>. Running apps switch between the two, but race plans and treadmills often mix units.",
        ],
        table: {
          headers: ["Pace per km", "Pace per mile", "5K finish", "10K finish"],
          rows: [4, 4.5, 5, 5.5, 6, 6.5, 7].map((p) => [
            `${mmss(p)} /km`,
            `${pacePerMile(p)} /mi`,
            mmss(p * 5),
            mmss(p * 10),
          ]),
        },
      },
    ],
    faqs: [
      { q: "How many km is 1 mile?", a: "Exactly 1.609344 km." },
      { q: "How many miles is 5 km?", a: "5 km is 3.11 miles (3.107), the distance of a 5K race." },
      { q: "How many miles is 10 km?", a: "10 km is 6.21 miles." },
      { q: "How many km is a marathon?", a: "A marathon is 42.195 km, which is 26.22 miles (usually quoted as 26.2). A half marathon is 21.0975 km, or 13.11 miles." },
      { q: "How many km is 100 miles?", a: "100 miles is 160.93 km." },
      { q: "How do you convert km to miles?", a: "Multiply by 0.621371, or divide by 1.609344. 50 km is 31.07 miles." },
      { q: "What is 5:00 per km in minutes per mile?", a: "5:00 per km is 8:03 per mile." },
    ],
  },

  "acronym-generator.html": {
    meta: {
      metaTitle: "Acronym Generator — Make an Acronym From Words or a Name",
      metaDescription:
        "Turn any phrase into an acronym: all words, skip small words like 'of' and 'the', or uppercase. How acronyms work, examples and naming tips.",
      directAnswer:
        "An acronym is made from the first letters of the words in a phrase, usually in capitals: \"portable document format\" becomes PDF. Small words like of, the and and are often skipped, as in NATO (North Atlantic Treaty Organization).",
    },
    sections: [
      {
        h2: "How to make an acronym",
        list: [
          "<strong>Write out the full phrase</strong> you want to shorten, such as a project, team or company name.",
          "<strong>Take the first letter of each main word.</strong> Decide whether to keep small words (of, the, and, for, in, to, a). Skipping them usually gives a shorter, cleaner result: \"Department of Motor Vehicles\" → DMV, not DOMV.",
          "<strong>Capitalise the letters</strong> and drop the full stops; modern style writes BBC, not B.B.C.",
          "<strong>Say it out loud.</strong> If the letters form a pronounceable word (vowels in useful places), people will say it as a word; if not, they will spell it letter by letter.",
          "<strong>Adjust if needed:</strong> use two letters from one word, reorder words, or swap a synonym to get a better result. That is how many memorable acronyms are built.",
        ],
      },
      {
        h2: "Acronym vs initialism vs abbreviation",
        paragraphs: [
          "Every acronym is an abbreviation, but not every abbreviation is an acronym. Strictly, an <strong>acronym</strong> is pronounced as a word (NASA, NATO, scuba), while an <strong>initialism</strong> is read letter by letter (FBI, PDF, CEO). In everyday use most people call both acronyms. An <strong>abbreviation</strong> is any shortened form, including ones that are not made from initials, such as Dr., approx. or Jan.",
        ],
        table: {
          headers: ["Short form", "Stands for", "Type"],
          rows: [
            ["NASA", "National Aeronautics and Space Administration", "Acronym (said as a word; skips \"and\")"],
            ["PDF", "Portable Document Format", "Initialism (P-D-F)"],
            ["FAQ", "Frequently Asked Questions", "Either: \"F-A-Q\" or \"fak\""],
            ["ASAP", "As Soon As Possible", "Either: \"A-S-A-P\" or \"ay-sap\""],
            ["scuba", "Self-Contained Underwater Breathing Apparatus", "Acronym that became an ordinary word"],
            ["laser", "Light Amplification by Stimulated Emission of Radiation", "Acronym that became an ordinary word"],
            ["radar", "Radio Detection And Ranging", "Acronym that became an ordinary word"],
            ["UNESCO", "United Nations Educational, Scientific and Cultural Organization", "Acronym"],
          ],
        },
      },
      {
        h2: "Tips for naming a project, team or business",
        list: [
          "<strong>Aim for 3–5 letters.</strong> Longer acronyms are hard to remember unless they spell a word.",
          "<strong>Make it say something.</strong> A backronym starts with a word you want (for example a team called HERO) and finds a phrase to fit it. It is often more memorable than an acronym of a phrase you started with.",
          "<strong>Check for unfortunate meanings</strong> in slang, other languages and existing organisations; search the letters before you commit.",
          "<strong>Avoid clashes in your field.</strong> If a well-known product, standard or competitor already uses the letters, people will confuse them and you will struggle to rank in search.",
          "<strong>Check availability:</strong> search the domain name and social handles, and for a business name search the trademark registers where you trade (USPTO in the US, the UK IPO, EUIPO in the EU, IP India). In the UK, Companies House shows whether a company name is taken.",
          "<strong>Introduce it properly:</strong> in documents, write the full phrase first with the acronym in brackets, then use the short form.",
        ],
      },
      {
        h2: "Writing acronyms correctly",
        list: [
          "<strong>Plurals:</strong> add a lowercase s with no apostrophe: PDFs, FAQs, CEOs.",
          "<strong>A or an:</strong> follow the sound, not the letter: <em>an</em> FBI agent (\"eff\"), <em>a</em> NASA mission (\"nah\"), <em>an</em> FAQ or <em>a</em> FAQ depending on how you say it.",
          "<strong>Capitals:</strong> keep all capitals for most acronyms; some long word-like ones are written with one capital in British style (Nato, Unesco), and fully absorbed words (laser, scuba) are lowercase.",
          "<strong>Avoid redundancy:</strong> \"PIN number\" and \"ATM machine\" repeat the last word, though both are common in speech.",
        ],
      },
    ],
    faqs: [
      { q: "How do you make an acronym from a phrase?", a: "Take the first letter of each important word and write them in capitals. For example, \"Search Engine Optimisation\" becomes SEO. Leave out small words like of and the if they make the acronym awkward." },
      { q: "What is the difference between an acronym and an initialism?", a: "An acronym is pronounced as a word (NASA, NATO); an initialism is spoken letter by letter (FBI, BBC). Both are made from initial letters." },
      { q: "Should small words like 'of' and 'the' be included in an acronym?", a: "Usually not. Most acronyms skip them (USA keeps \"of\" out of United States of America), but some include them when it helps pronunciation or meaning, such as DoD for Department of Defense." },
      { q: "What does ASAP stand for?", a: "As Soon As Possible." },
      { q: "What is a backronym?", a: "A phrase invented to fit letters that already exist. SOS was chosen as a distress signal because it is easy to send in Morse code; \"Save Our Souls\" was attached later." },
      { q: "How do I check if an acronym is already used?", a: "Search the letters on the web and in acronym dictionaries, check the domain and social handles, and search the trademark register in the countries where you will use it." },
    ],
  },

  "kg-to-lbs-converter.html": {
    meta: {
      metaTitle: "KG to LBS Converter — Kilograms to Pounds + Weight Chart",
      metaDescription:
        "Convert kg to lbs: 1 kg = 2.20462 lb. Body weight chart from 40 to 120 kg with stone, a lbs to kg table, gym plates and luggage limits.",
      directAnswer:
        "To convert kilograms to pounds, multiply by 2.20462 (1 kg = 2.20462 lb). For example, 70 kg = 154.32 lb. To go from pounds to kg, multiply by 0.45359237.",
    },
    sections: [
      {
        h2: "Body weight chart: kg to lbs and stone",
        paragraphs: [
          "Pounds are rounded to one decimal place. Stone is still common for body weight in the UK and Ireland: 1 stone = 14 lb.",
        ],
        table: {
          headers: ["Kilograms", "Pounds", "Stone and pounds"],
          rows: range(40, 120, 5).map((kg) => [`${kg} kg`, `${num(kg / KG_PER_LB, 1)} lb`, stoneLb(kg)]),
        },
      },
      {
        h2: "lbs to kg chart",
        table: {
          headers: ["Pounds", "Kilograms"],
          rows: [1, 5, 10, 25, 45, 50, ...range(100, 250, 10), 300].map((lb) => [`${lb} lb`, `${num(lb * KG_PER_LB, 2)} kg`]),
        },
      },
      {
        h2: "The formula and a mental-math shortcut",
        paragraphs: [
          "The pound is defined as exactly 0.45359237 kg, so <strong>lb = kg ÷ 0.45359237 = kg × 2.20462</strong> and <strong>kg = lb × 0.45359237</strong>.",
          "In your head: <strong>double the kilograms and add 10%</strong> of the result. 70 kg → 140 + 14 = 154 lb (exact 154.32). Going the other way, <strong>halve the pounds and subtract 10%</strong>: 180 lb → 90 − 9 = 81 kg (exact 81.65). Both shortcuts land within about 1%.",
        ],
      },
      {
        h2: "kg to pounds and ounces",
        paragraphs: [
          "Food labels, recipes and baby weights in the US and UK often use pounds and ounces rather than decimal pounds (16 oz to the pound). Do not confuse the two: 2.5 lb is 2 lb 8 oz, not 2 lb 5 oz.",
        ],
        table: {
          headers: ["Kilograms", "Decimal pounds", "Pounds and ounces"],
          rows: [0.1, 0.25, 0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 10].map((kg) => {
            const lb = kg / KG_PER_LB;
            let whole = Math.floor(lb);
            let oz = Math.round((lb - whole) * 16 * 10) / 10;
            if (oz >= 16) {
              whole += 1;
              oz -= 16;
            }
            return [`${kg} kg`, `${num(lb, 2)} lb`, `${whole} lb ${num(oz, 1)} oz`];
          }),
        },
      },
      {
        h2: "Gym plates, luggage and parcels",
        list: [
          `<strong>Barbell plates:</strong> a 20 kg plate is ${num(20 / KG_PER_LB, 1)} lb and a 45 lb plate is ${num(45 * KG_PER_LB, 1)} kg, so they are close but not interchangeable for exact totals. A standard 20 kg Olympic bar is ${num(20 / KG_PER_LB, 1)} lb.`,
          `<strong>Checked baggage:</strong> the common 23 kg allowance is ${num(23 / KG_PER_LB, 1)} lb (airlines usually say 50 lb); 32 kg is ${num(32 / KG_PER_LB, 1)} lb (70 lb).`,
          `<strong>Cabin bags:</strong> 7 kg is ${num(7 / KG_PER_LB, 1)} lb and 10 kg is ${num(10 / KG_PER_LB, 1)} lb.`,
          `<strong>Babies:</strong> a 3.5 kg newborn is ${num(3.5 / KG_PER_LB, 2)} lb, or 7 lb ${num((3.5 / KG_PER_LB - 7) * 16, 1)} oz (16 oz to the pound).`,
          `<strong>Weight change:</strong> losing 5 kg is ${num(5 / KG_PER_LB, 1)} lb; losing 10 lb is ${num(10 * KG_PER_LB, 2)} kg.`,
        ],
      },
    ],
    faqs: [
      { q: "How many lbs is 1 kg?", a: "1 kg is 2.20462 lb, usually rounded to 2.2 lb." },
      { q: "What is 70 kg in lbs?", a: "70 kg is 154.32 lb, or 11 stone 0.3 lb." },
      { q: "How do I convert kg to lbs quickly?", a: "Double the kg and add 10% of that. 60 kg → 120 + 12 = 132 lb (exact 132.28)." },
      { q: "What is 50 kg in lbs?", a: "50 kg is 110.23 lb, or 7 stone 12.2 lb." },
      { q: "What is 80 kg in stone?", a: "80 kg is 12 stone 8.4 lb (176.37 lb)." },
      { q: "Which countries use pounds instead of kilograms?", a: "The US uses pounds for almost everything. The UK uses kilograms officially, but people often give body weight in stone and pounds. Most other countries use kilograms." },
      { q: "How many kg is 150 lbs?", a: "150 lb is 68.04 kg." },
    ],
  },
};

/**
 * Merge depth content into an existing page SEO entry: new meta wins, existing sections stay
 * first, and substantive FAQs come before the existing (often generic) ones.
 */
export function withGrowthDepth(base, depth) {
  if (!depth) return base;
  const seenQ = new Set((depth.faqs || []).map((f) => f.q));
  return {
    ...(base || {}),
    ...(depth.meta || {}),
    sections: [...(base?.sections || []), ...(depth.sections || [])],
    faqs: [...(depth.faqs || []), ...(base?.faqs || []).filter((f) => !seenQ.has(f.q))],
  };
}
