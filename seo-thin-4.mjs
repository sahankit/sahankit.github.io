/**
 * In-depth guides for thin pages, group 4. Same shape as seo-money-depth.mjs.
 * Tables use the same formulas and constants as the tools.
 */
import { createHash } from "node:crypto";

const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n, d = 0) => `${n < 0 ? "-" : ""}$${f(Math.abs(n), d)}`;
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const emi = (p, rate, n) => {
  const r = rate / 1200;
  return r ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
};
const days = (a, b) => Math.round((Date.UTC(...b) - Date.UTC(...a)) / 86400000);
const PSI = 14.5038;
const navyM = (h, neck, waist) => 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450;
const navyF = (h, neck, waist, hip) => 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.221 * Math.log10(h)) - 450;
const bricks = (sq, face, j) => {
  const h = Math.sqrt((face * 2.25) / 8);
  return Math.ceil(((sq * 144) / ((face / h + j) * (h + j))) * 1.05);
};
const bags = (cuft, yieldCuft) => Math.ceil(cuft / yieldCuft);
const sha = (s) => createHash("sha256").update(s, "utf8").digest("hex");
const grow = (p, r, y) => p * Math.pow(1 + r / 100, y);
const pv = (fv, r, y) => fv / Math.pow(1 + r / 100, y);
const npv = (inv, r, flows) => flows.reduce((s, c, i) => s + pv(c, r, i + 1), -inv);
const epley = (w, r) => (r === 1 ? w : w * (1 + r / 30));
const brzycki = (w, r) => (w * 36) / (37 - r);
const pitch = (rise) => Math.sqrt(1 + (rise / 12) ** 2);
const pace = (min, km) => {
  const s = Math.round((min / km) * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const clock = (min) => {
  const s = Math.round(min * 60), h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
  return `${h ? `${h}:${String(m).padStart(2, "0")}` : m}:${String(s % 60).padStart(2, "0")}`;
};
const stepKcal = (steps, kg) => steps * 0.000762 * kg * 0.74;
const rolls = (sq, cov, waste) => Math.ceil((sq * (1 + waste / 100)) / cov);
const bits = (pool, len) => Math.log2(pool) * len;
const crack = (pool, len) => {
  const s = Math.pow(pool, len) / 2 / 1e12, y = s / 31557600;
  if (y >= 1e6) return `about ${(y / 10 ** Math.floor(Math.log10(y))).toFixed(1)} × 10^${Math.floor(Math.log10(y))} years`;
  if (y >= 1) return `about ${f(Number(y.toPrecision(2)))} years`;
  return s >= 86400 ? `about ${f(s / 86400)} days` : s >= 60 ? `about ${f(s / 60)} minutes` : "under a minute";
};

export const thinPageDepth4 = {
  "age-in-days-calculator.html": {
    meta: { directAnswer: "Your age in days is the number of calendar days from your birth date to today. A person turning 30 is about 10,958 days old." },
    sections: [
      {
        h2: "Age in years converted to days",
        paragraphs: ["The table uses the average year of 365.25 days. Your exact figure can differ by a day, because it depends on how many leap days fall inside your lifetime."],
        table: { headers: ["Age", "Days (average)", "Weeks (whole)"], rows: [1, 5, 10, 18, 21, 30, 40, 50, 65, 80].map((y) => [`${y} ${y === 1 ? "year" : "years"}`, f(Math.round(y * 365.25)), f(Math.floor((y * 365.25) / 7))]) },
      },
      {
        h2: "How the days are counted",
        paragraphs: [
          "The day you were born counts as day 0. The next day is day 1. The time of birth is not used, so the number changes at midnight in your own time zone.",
          `For example, someone born on January 1, 2000 was ${f(days([2000, 0, 1], [2025, 0, 1]))} days old on January 1, 2025. That is 25 × 365 = 9,125 days plus 7 leap days.`,
          "The year figure in brackets is the day count divided by 365.25. It is a decimal, so 26.50 years means 26 and a half years, not 26 years and 50 days.",
        ],
      },
      {
        h2: "Day milestones people look for",
        list: [
          `<strong>1,000 days:</strong> about ${f(1000 / 365.25, 2)} years, or 2 years and 9 months.`,
          `<strong>10,000 days:</strong> about ${f(10000 / 365.25, 2)} years.`,
          `<strong>1 billion seconds:</strong> ${f(Math.floor(1e9 / 86400))} full days, or about ${f(1e9 / 86400 / 365.25, 1)} years.`,
          `<strong>20,000 days:</strong> about ${f(20000 / 365.25, 2)} years.`,
          `<strong>25,000 days:</strong> about ${f(25000 / 365.25, 2)} years.`,
        ],
      },
    ],
    faqs: [
      { q: "How do I find my age in weeks?", a: "Divide the number of days by 7. For example, 10,000 days is 1,428 full weeks and 4 days." },
      { q: "Does the count include today?", a: "No. It counts the days that have passed since the birth date. To count today as well, add 1." },
    ],
  },
  "bar-to-psi-converter.html": {
    meta: { directAnswer: `1 bar = 14.5038 psi. Multiply bar by 14.5038 to get psi, so 2 bar is ${f(2 * PSI, 2)} psi. Divide psi by 14.5038 to get bar.` },
    sections: [
      {
        h2: "Bar to psi table",
        table: { headers: ["Bar", "PSI", "Where you may see it"], rows: [[1, "Close to normal air pressure at sea level"], [1.8, "Low car tire pressure"], [2.2, "Common car tire pressure"], [2.5, "Car tire with a heavy load"], [3, "Safety valve on many home heating systems"], [6, "Road bike tire"], [9, "Espresso machine"], [200, "Full scuba tank"]].map(([b, t]) => [String(b), f(b * PSI, 1), t]) },
      },
      {
        h2: "Common psi values in bar",
        list: [30, 32, 35, 40, 100].map((p) => `<strong>${p} psi:</strong> ${f(p / PSI, 2)} bar`),
      },
      {
        h2: "Gauge pressure and absolute pressure",
        paragraphs: [
          "A tire gauge shows pressure above the air around you. This is gauge pressure, sometimes written psig or barg. Absolute pressure also includes the atmosphere, which adds about 1.013 bar or 14.7 psi.",
          "The conversion factor is the same for both. Do not mix them. A tire at 2.2 bar on the gauge has an absolute pressure of about 3.2 bar.",
          "Check tires when they are cold, and use the value on the car's door label or in the manual. The number on the tire sidewall is a maximum, not the recommended pressure.",
        ],
      },
    ],
    faqs: [
      { q: "Is 1 bar the same as 1 atmosphere?", a: "No, but they are close. One standard atmosphere is 1.01325 bar, or about 14.7 psi." },
      { q: "Can I estimate psi without a calculator?", a: "Multiply bar by 15 and take off about 3%. For 2 bar this gives 30, then about 29 psi." },
    ],
  },
  "base64-encoder.html": {
    meta: { directAnswer: "Base64 writes every 3 bytes of data as 4 text characters, so the result is about 33% longer. The word Hello becomes SGVsbG8=." },
    sections: [
      {
        h2: "Encoding examples",
        paragraphs: ["The equals signs at the end are padding. They appear when the input length is not a multiple of 3 bytes."],
        table: { headers: ["Text", "UTF-8 bytes", "Base64"], rows: ["A", "Hi", "Hello", "user:pass", "é", "नमस्ते"].map((s) => [s, String(Buffer.byteLength(s)), Buffer.from(s, "utf8").toString("base64")]) },
      },
      {
        h2: "Why decoding can fail or look wrong",
        list: [
          "<strong>URL-safe Base64:</strong> some systems, including JWT, use - and _ in place of + and /. Change them back before you decode here.",
          "<strong>Extra text:</strong> remove a prefix such as data:image/png;base64, and keep only the part after the comma.",
          "<strong>Binary content:</strong> an image or a PDF decodes to unreadable characters, because this tool shows the result as text.",
          "<strong>Wrong character set:</strong> the tool reads the bytes as UTF-8. Text saved in an older encoding can show replacement symbols.",
        ],
      },
      {
        h2: "Base64 is not encryption",
        paragraphs: [
          "Anyone can decode Base64 without a key. Do not use it to hide passwords or private data. HTTP Basic authentication uses Base64 only to move the user name and password safely as text. The protection comes from HTTPS.",
          "Use Base64 when a system accepts only text, for example to put a small icon inside a CSS file or to send an attachment by email. For large files the extra size is a real cost: 300 KB becomes 400 KB.",
        ],
      },
    ],
    faqs: [
      { q: "Can I decode Base64 without the = padding?", a: "Usually yes. The browser decoder used here accepts missing padding. SGVsbG8 and SGVsbG8= both give Hello." },
      { q: "Does it work with emoji and Hindi or Arabic text?", a: "Yes. The text is converted to UTF-8 bytes first, so all Unicode text can be encoded and decoded." },
    ],
  },
  "bike-loan-calculator.html": {
    meta: { directAnswer: `For a ₹1,20,000 bike with ₹20,000 down, the loan is ₹1,00,000. At 12% a year for 36 months the EMI is about ${inr(emi(100000, 12, 36))}.` },
    sections: [
      {
        h2: "EMI and interest on a ₹1,00,000 two-wheeler loan at 12%",
        paragraphs: ["A longer tenure lowers the EMI but raises the total interest. Interest is charged on the falling balance each month."],
        table: { headers: ["Tenure", "EMI", "Total interest"], rows: [12, 18, 24, 36, 48].map((n) => [`${n} months`, inr(emi(100000, 12, n)), inr(emi(100000, 12, n) * n - 100000)]) },
      },
      {
        h2: "What a bigger down payment saves",
        paragraphs: [
          `Each extra ₹10,000 paid at the start cuts the EMI by about ${inr(emi(10000, 12, 36))} on a 36-month loan at 12%. It also saves about ${inr(emi(10000, 12, 36) * 36 - 10000)} in interest.`,
          "Many buyers choose the tenure by EMI alone. A better check is the total paid: multiply the EMI by the number of months and add the down payment.",
        ],
      },
      {
        h2: "Before you compare loan offers",
        list: [
          "<strong>Use the on-road price.</strong> It includes registration, road tax and insurance. The showroom price is lower. Some lenders finance only part of the on-road price.",
          "<strong>Ask if the rate is flat or reducing.</strong> This tool uses a reducing balance. A flat rate of the same percentage costs much more.",
          "<strong>Ask about fees.</strong> Processing fees and add-on insurance are not included in the result.",
          "<strong>Check the closing charge.</strong> It matters if you plan to repay early.",
        ],
      },
    ],
    faqs: [
      { q: "What if the dealer offers 0% interest?", a: "Enter 0 as the rate. The EMI is then the loan divided by the months. Compare the bike price with a cash offer, because a discount may be lost under the 0% scheme." },
      { q: "Why is my bank's EMI a few rupees different?", a: "Banks round the EMI and may start interest from the day the loan is paid out. A difference of a few rupees is normal." },
    ],
  },
  "blood-pressure-category.html": {
    meta: { directAnswer: "Normal blood pressure for adults is below 120 systolic and below 80 diastolic. A reading of 130/80 or higher falls in the high range in US guidelines." },
    sections: [
      {
        h2: "The categories this tool uses",
        paragraphs: ["The limits follow the American Heart Association categories for adults. When the two numbers fall in different rows, the higher category applies. A reading of 128/82 is therefore Stage 1, because 82 is in the Stage 1 row."],
        table: {
          headers: ["Result shown", "Systolic (mmHg)", "And / or", "Diastolic (mmHg)"],
          rows: [["Normal", "Below 120", "and", "Below 80"], ["Elevated", "120–129", "and", "Below 80"], ["High (Stage 1)", "130–139", "or", "80–89"], ["High (Stage 2)", "140 or higher", "or", "90 or higher"], ["Crisis", "Above 180", "or", "Above 120"]],
        },
      },
      {
        h2: "How to get a reading you can trust",
        list: [
          "Sit quietly for five minutes with your back supported and feet flat on the floor.",
          "Rest your arm at heart level and put the cuff on bare skin.",
          "Avoid coffee, smoking and exercise for 30 minutes before the test.",
          "Take two readings one minute apart and write down both.",
        ],
      },
      {
        h2: "Limits of a single reading",
        paragraphs: [
          "Blood pressure changes through the day. Stress, pain or a full bladder can raise it. One high reading is not a diagnosis. A clinician looks at several readings, sometimes including readings at home.",
          "If a reading is above 180/120, wait one minute and measure again. If it stays that high and you have chest pain, shortness of breath, weakness, vision changes or trouble speaking, call emergency services at once. Without symptoms, contact your clinician promptly.",
          "This tool has no category for low blood pressure. Very low numbers show as Normal here. Speak to a clinician if low readings come with dizziness or fainting.",
        ],
      },
    ],
    faqs: [
      { q: "Do other countries use the same limits?", a: "Not always. Many guidelines, including those in Europe and India, start high blood pressure at 140/90 when it is measured in a clinic." },
      { q: "Do these categories apply to children or in pregnancy?", a: "No. Children are assessed by age, sex and height, and pregnancy has its own rules. Ask a clinician." },
    ],
  },
  "body-fat-calculator.html": {
    meta: { directAnswer: `The US Navy method estimates body fat from tape measurements. A man 175 cm tall with a 38 cm neck and an 85 cm waist is at about ${f(navyM(175, 38, 85), 1)}%.` },
    sections: [
      {
        h2: "How the waist changes the result",
        paragraphs: ["This table keeps height at 175 cm and neck at 38 cm for a man. It shows how strongly the waist drives the estimate. An error of 1 cm at the waist moves the result by roughly half to one point."],
        table: { headers: ["Waist", "Estimated body fat"], rows: [75, 80, 85, 90, 95, 100, 105].map((w) => [`${w} cm`, `${f(navyM(175, 38, w), 1)}%`]) },
      },
      {
        h2: "Body fat ranges often used in fitness",
        paragraphs: ["These ranges are from the American Council on Exercise. They are general descriptions, not medical limits."],
        table: { headers: ["Group", "Men", "Women"], rows: [["Essential fat", "2–5%", "10–13%"], ["Athletes", "6–13%", "14–20%"], ["Fitness", "14–17%", "21–24%"], ["Average", "18–24%", "25–31%"], ["Obese", "25% and above", "32% and above"]] },
      },
      {
        h2: "Where to place the tape",
        list: [
          "<strong>Neck:</strong> just below the larynx, with the tape sloping slightly down at the front.",
          "<strong>Waist, men:</strong> level with the navel.",
          "<strong>Waist, women:</strong> at the narrowest point. The label on this page says navel, but the original method uses the narrowest point for women.",
          "<strong>Hip, women only:</strong> at the widest point of the buttocks.",
        ],
      },
    ],
    faqs: [
      { q: "How accurate is the Navy method?", a: "It is an estimate. Results are often within about 3 to 4 percentage points of laboratory methods, and the error can be larger for very lean or very muscular people. It is most useful for following your own trend." },
      { q: "Is the hip box used for men?", a: "No. For men the formula uses only height, neck and waist. The hip value is ignored." },
    ],
  },
  "brick-calculator.html": {
    meta: { directAnswer: `A wall of 100 sq ft needs about ${f(bricks(100, 18, 0.375))} standard US bricks with a 3/8 inch mortar joint and 5% waste. That is close to 7 bricks per square foot.` },
    sections: [
      {
        h2: "Bricks by wall area",
        paragraphs: ["The table is for one layer of brick with an 8 × 2.25 inch face (18 sq in), a 3/8 inch joint and 5% waste."],
        table: { headers: ["Wall area", "Bricks to order"], rows: [50, 100, 200, 300, 500, 1000].map((a) => [`${f(a)} sq ft`, f(bricks(a, 18, 0.375))]) },
      },
      {
        h2: "How the estimate works",
        paragraphs: [
          "Mortar takes up part of the wall. Each brick covers its own face plus one joint in length and one joint in height. A standard brick covers 8.375 × 2.625 inches, or about 22 sq in. One square foot is 144 sq in, so it needs about 6.55 bricks before waste.",
          "You enter only the face area, so the tool assumes the shape of a standard brick to add the joints. For square blocks or very long bricks the result can be off by a few percent.",
        ],
      },
      {
        h2: "What to check before ordering",
        list: [
          "<strong>Subtract openings.</strong> Take the area of doors and windows away from the wall area first.",
          "<strong>Multiply for thickness.</strong> A wall two bricks thick needs twice as many bricks.",
          "<strong>Measure the brick.</strong> Use the real face size, not the nominal size. A nominal size already includes the joint.",
          "<strong>Add more waste for cuts.</strong> Arches, corners and patterns can need 10% or more.",
        ],
      },
    ],
    faqs: [
      { q: "What do I enter for a UK brick?", a: `A UK brick face is 215 × 65 mm, or about 21.7 sq in. Enter 21.7 with a 0.39 inch (10 mm) joint. For 100 sq ft the tool gives about ${f(bricks(100, 21.7, 0.39))} bricks with waste.` },
      { q: "Does the result include mortar?", a: "No. It allows for the space that joints take, but it does not estimate bags of mortar. Check the coverage on the mortar bag." },
    ],
  },
  "business-loan-calculator.html": {
    meta: { directAnswer: `A ₹10,00,000 business loan at 16% a year for 48 months has an EMI of about ${inr(emi(1e6, 16, 48))}. Total interest is about ${inr(emi(1e6, 16, 48) * 48 - 1e6)}.` },
    sections: [
      {
        h2: "EMI on ₹10,00,000 at different rates",
        paragraphs: ["Business loan rates vary widely with security, credit record and turnover. The gap between two offers is easy to see in rupees."],
        table: { headers: ["Rate a year", "EMI, 36 months", "EMI, 48 months", "Interest over 48 months"], rows: [10, 12, 14, 16, 18, 22].map((r) => [`${r}%`, inr(emi(1e6, r, 36)), inr(emi(1e6, r, 48)), inr(emi(1e6, r, 48) * 48 - 1e6)]) },
      },
      {
        h2: "Flat rate offers look cheaper than they are",
        paragraphs: [
          "This calculator uses a reducing balance: interest is charged only on the amount you still owe. Some lenders quote a flat rate, where interest is charged on the full loan for the whole term.",
          `A flat 16% on ₹10,00,000 for 48 months adds ₹6,40,000 of interest and gives an EMI of ${inr(1640000 / 48)}. The same 16% on a reducing balance gives ${inr(emi(1e6, 16, 48))}. Always ask which method the quote uses.`,
        ],
      },
      {
        h2: "Can the business carry the EMI?",
        list: [
          "Compare the EMI with the profit left in a slow month, not in an average month.",
          "Many lenders want yearly operating profit to be clearly more than yearly loan payments. A ratio of about 1.25 is a common target.",
          "Working capital limits such as an overdraft or cash credit charge interest only on the amount used. An EMI formula does not describe them.",
          "Processing fees, GST on fees and stamp charges are not in the result.",
        ],
      },
    ],
    faqs: [
      { q: "Is the interest a business expense?", a: "Interest on money borrowed for the business is generally deductible from business income. The principal part of the EMI is not. Confirm your case with a tax professional." },
      { q: "Does a longer tenure make the loan cheaper?", a: `No. The EMI falls but total interest rises. At 16%, going from 36 to 48 months adds about ${inr(emi(1e6, 16, 48) * 48 - emi(1e6, 16, 36) * 36)} of interest on ₹10,00,000.` },
    ],
  },
  "cap-rate-calculator.html": {
    meta: { directAnswer: "Cap rate = net operating income ÷ property value × 100. A property worth $300,000 that earns $24,000 a year after expenses has a cap rate of 8%." },
    sections: [
      {
        h2: "Building the net operating income",
        paragraphs: ["Most wrong cap rates come from using rent in place of net operating income (NOI). This example leads to the default $24,000."],
        table: { headers: ["Item", "Amount a year"], rows: [["Rent for 12 months at $3,000", "$36,000"], ["Vacancy allowance, 5%", "-$1,800"], ["Property tax and insurance", "-$5,000"], ["Repairs and management", "-$5,200"], ["Net operating income", "$24,000"]] },
      },
      {
        h2: "What does not belong in NOI",
        list: [
          "<strong>Mortgage payments:</strong> cap rate ignores how the purchase is financed.",
          "<strong>Income tax and depreciation:</strong> these depend on the owner, not on the building.",
          "<strong>Major replacements:</strong> a new roof is usually treated as capital spending. Some investors still set aside a yearly reserve.",
        ],
      },
      {
        h2: "Using the rate to judge a price",
        paragraphs: [
          `The formula also works in reverse: value = NOI ÷ cap rate. If similar buildings sell at a 6% cap rate, an NOI of $24,000 supports a price of about ${usd(24000 / 0.06)}. At 8% it supports ${usd(24000 / 0.08)}, and at 10% only ${usd(24000 / 0.1)}.`,
          "A higher cap rate means more income for each dollar paid. It often comes with more risk, such as an older building or a weaker location. A lower rate is common in areas where buyers expect stable rent or price growth. Compare only similar properties in the same market.",
        ],
      },
    ],
    faqs: [
      { q: "Is cap rate the same as return on investment?", a: "No. Cap rate assumes the property is bought with cash. If you use a loan, your cash-on-cash return is the yearly cash flow after loan payments divided by the cash you invested." },
      { q: "Should I use the purchase price or the current value?", a: "Use the asking price when you are deciding to buy. Use the current market value when you review a property you already own." },
    ],
  },
  "case-converter.html": {
    meta: { directAnswer: "Uppercase makes every letter a capital, lowercase makes every letter small, and title case makes the first letter of each word a capital." },
    sections: [
      {
        h2: "What each button does to the same text",
        table: { headers: ["Button", "Result for: don't miss the 3rd NASA talk"], rows: [["UPPERCASE", "DON'T MISS THE 3RD NASA TALK"], ["lowercase", "don't miss the 3rd nasa talk"], ["Title Case", "Don't Miss The 3rd Nasa Talk"]] },
      },
      {
        h2: "What to correct after title case",
        paragraphs: ["The title button first changes everything to lowercase. Information about the original capitals is lost, so check these points by hand."],
        list: [
          "<strong>Acronyms:</strong> NASA becomes Nasa and USB becomes Usb.",
          "<strong>Names:</strong> McDonald becomes Mcdonald, O'Brien becomes O'brien and iPhone becomes Iphone.",
          "<strong>Small words:</strong> most style guides keep words such as a, of, the and to in lowercase in the middle of a title. This tool capitalizes every word.",
        ],
      },
      {
        h2: "Which case to use",
        list: [
          "<strong>Sentence case</strong> is easier to read in long headings and buttons. This tool has no button for it. Use lowercase, then correct the first letter and the names.",
          "<strong>Uppercase</strong> works for short labels and codes. Long passages in capitals are slower to read.",
          "<strong>Lowercase</strong> is useful for tags, email addresses and file names.",
        ],
        paragraphs: ["The converted text replaces what you typed. Keep a copy of the original if you need its capitals. Your browser's undo command may not bring it back."],
      },
    ],
    faqs: [
      { q: "Does it work with accented letters?", a: "Yes. é becomes É, and Greek and Cyrillic letters also change. Scripts without capital letters, such as Hindi, Arabic and Chinese, stay the same." },
      { q: "Why does the German letter ß become SS?", a: "That is the standard uppercase form in browsers. Changing the text back to lowercase gives ss, not ß." },
    ],
  },
  "concrete-calculator.html": {
    meta: { directAnswer: "A 10 × 10 ft slab that is 4 inches thick needs 33.3 cubic feet, or 1.23 cubic yards, of concrete. That is about 56 bags of 80 lb mix before waste." },
    sections: [
      {
        h2: "Concrete for common slab sizes",
        paragraphs: ["Volume in cubic yards is length × width × thickness in feet, divided by 27. Divide the thickness in inches by 12 first."],
        table: { headers: ["Slab", "4 in thick", "80-lb bags", "6 in thick", "80-lb bags"], rows: [[4, 8], [10, 10], [12, 12], [10, 20], [20, 20], [24, 24]].map(([a, b]) => { const c4 = (a * b * 4) / 12, c6 = (a * b * 6) / 12; return [`${a} × ${b} ft`, `${f(c4 / 27, 2)} cu yd`, f(bags(c4, 0.6)), `${f(c6 / 27, 2)} cu yd`, f(bags(c6, 0.6))]; }) },
      },
      {
        h2: "Bags or a truck?",
        paragraphs: [
          "Mixing by hand is realistic for small pads, steps and post holes. The default slab needs 56 bags, which is 4,480 lb of dry mix. Above about 1 cubic yard, compare the price of ready-mix delivery. Many suppliers charge extra for a small load.",
          "Bag yield depends on bag size. The tool counts 80-lb bags at 0.6 cubic feet each.",
        ],
        list: [
          `<strong>60-lb bag:</strong> about 0.45 cubic feet, so the default slab needs ${bags(100 / 3, 0.45)} bags.`,
          `<strong>40-lb bag:</strong> about 0.30 cubic feet, so the default slab needs ${bags(100 / 3, 0.3)} bags.`,
        ],
      },
      {
        h2: "Order a little more than the result",
        paragraphs: ["The result is the exact volume with no waste. Uneven ground, spilled mix and forms that bend all use more concrete. Adding 5% to 10% is common. Running out in the middle of a pour leaves a weak joint in the slab."],
      },
    ],
    faqs: [
      { q: "How thick should a slab be?", a: "Four inches is common for patios and paths, and 5 to 6 inches for driveways with heavier vehicles. Local building codes and soil conditions decide the final value." },
      { q: "Can I use this for a round post hole?", a: "Not directly. Volume of a round hole is 3.14 × radius × radius × depth, all in feet. Divide the cubic feet by 0.6 to get 80-lb bags." },
    ],
  },
  "dti-calculator.html": {
    meta: { directAnswer: "DTI = total monthly debt payments ÷ gross monthly income × 100. With $1,800 of debt payments and $6,000 of income, the DTI is 30%." },
    sections: [
      {
        h2: "What counts as debt",
        table: { headers: ["Include", "Leave out"], rows: [["Rent or the new mortgage payment, with tax and insurance", "Electricity, water and phone bills"], ["Car loans and leases", "Food and fuel"], ["Student loan payments", "Health insurance taken from pay"], ["Minimum credit card payments", "The full credit card balance"], ["Child support and alimony you pay", "Retirement contributions"]] },
        paragraphs: ["Use gross income, which is your pay before tax. Using take-home pay makes the ratio look worse than the one a lender calculates."],
      },
      {
        h2: "How lenders read the number",
        paragraphs: [
          "The tool marks 36% or less as strong. That is a traditional guideline, not a legal limit. Many US mortgage programs accept a higher ratio, often up to 43% to 50%, when credit score, savings or down payment are good. Each lender sets its own rule.",
          "Lenders often look at two ratios. The front-end ratio counts only housing costs. The back-end ratio counts all debts and is the one this page calculates.",
        ],
      },
      {
        h2: "How much debt fits a target ratio",
        paragraphs: ["Maximum total monthly debt payments at two ratios:"],
        table: { headers: ["Gross monthly income", "At 36%", "At 43%"], rows: [4000, 5000, 6000, 8000, 10000].map((i) => [usd(i), usd(i * 0.36), usd(i * 0.43)]) },
      },
    ],
    faqs: [
      { q: "What lowers DTI fastest?", a: "Paying off a loan that has a small balance but a large monthly payment. Only the monthly payment counts, so a partial payment on a fixed loan usually does not change the ratio." },
      { q: "Does DTI affect my credit score?", a: "No. Credit scores do not use income. High card balances can lower a score, but through credit use, which is a different measure." },
    ],
  },
  "ebay-title-character-counter.html": {
    meta: { directAnswer: "eBay listing titles can have up to 80 characters, including spaces. The counter shows how many you have used and how many are left." },
    sections: [
      {
        h2: "One title, before and after",
        paragraphs: ["Buyers search for a brand, a model and a size. Words such as look, wow or amazing use space but match few searches."],
        table: {
          headers: ["Title", "Characters"],
          rows: ["WOW! Amazing Nike shoes, L@@K, great condition, must see", "Nike Air Max 90 Mens Running Shoes Size 10 White Black Leather Used"].map((t) => [t, String(t.length)]),
        },
      },
      {
        h2: "What to put in 80 characters",
        list: [
          "<strong>First:</strong> brand, product name and model number.",
          "<strong>Next:</strong> size, color, material or capacity.",
          "<strong>Then:</strong> condition or quantity, such as New, Used or Lot of 5.",
          "<strong>Leave out:</strong> price, shipping terms, repeated words and your shop name.",
        ],
        paragraphs: ["You do not need to repeat facts only to fill the space. Buyers also use filters for size, color and brand. These filters read the item specifics, so complete those fields as well."],
      },
      {
        h2: "When the number is below zero",
        paragraphs: [
          "A negative number under Left of 80 shows how many characters to remove. Cut filler words first, then punctuation. The counter lets you type past 80, so you can edit a long draft down.",
          "Keep the most important words at the start. Search results on a phone may show only the first part of a long title.",
        ],
      },
    ],
    faqs: [
      { q: "Do spaces and punctuation count?", a: "Yes. Each space, comma and hyphen uses one of the 80 characters." },
      { q: "Is the subtitle part of the 80 characters?", a: "No. The subtitle is a separate optional field with its own limit of 55 characters, and eBay usually charges a fee for it." },
    ],
  },
  "education-loan-calculator.html": {
    meta: { directAnswer: `An ₹8,00,000 education loan at 9.5% repaid over 84 months has an EMI of about ${inr(emi(8e5, 9.5, 84))}. The total repaid is about ${inr(emi(8e5, 9.5, 84) * 84)}.` },
    sections: [
      {
        h2: "EMI for ₹8,00,000 at 9.5%",
        table: { headers: ["Repayment period", "EMI", "Total interest"], rows: [60, 84, 120, 144, 180].map((n) => [`${n / 12} years`, inr(emi(8e5, 9.5, n)), inr(emi(8e5, 9.5, n) * n - 8e5)]) },
      },
      {
        h2: "Add the interest from the study period",
        paragraphs: [
          "Most Indian education loans have a moratorium. No EMI is due during the course and for some months after it. Interest usually still builds up in this time, and the tool does not add it for you.",
          `Example: ₹8,00,000 at 9.5% simple interest for a 3-year wait adds ₹2,28,000. If this is added to the loan, repayment starts on ₹10,28,000. The 84-month EMI then becomes ${inr(emi(1028000, 9.5, 84))} and not ${inr(emi(8e5, 9.5, 84))}.`,
          "To plan for this, enter the expected balance at the end of the moratorium as the loan amount. In practice the loan is paid out semester by semester, so the real interest is lower than in this example.",
        ],
      },
      {
        h2: "Ways to lower the cost",
        list: [
          "<strong>Pay the interest while studying.</strong> The balance then stays at the amount borrowed. Some banks give a small rate discount for it.",
          "<strong>Borrow by semester.</strong> Interest is charged only on money already paid out.",
          "<strong>Check for a subsidy.</strong> Government schemes can cover interest for families below an income limit. Ask the bank for the current rules.",
          "<strong>Prepay after you start work.</strong> Extra payments reduce the principal directly.",
        ],
      },
    ],
    faqs: [
      { q: "Is education loan interest tax deductible in India?", a: "Under the old tax regime, interest paid on an eligible education loan can be deducted for up to eight years. Principal is not covered, and the new regime does not offer it. Confirm the current rule before filing." },
      { q: "Is the rate fixed?", a: "Many education loans have a floating rate linked to a benchmark. The EMI or the tenure can change when the benchmark changes." },
    ],
  },
  "emergency-fund-calculator.html": {
    meta: { directAnswer: "Emergency fund target = monthly essential expenses × months of cover. With $3,500 a month and 6 months of cover, the target is $21,000." },
    sections: [
      {
        h2: "Target by monthly expenses",
        table: { headers: ["Monthly expenses", "3 months", "6 months", "9 months", "12 months"], rows: [2000, 2500, 3500, 5000, 7000].map((e) => [usd(e), ...[3, 6, 9, 12].map((m) => usd(e * m))]) },
      },
      {
        h2: "How many months to choose",
        list: [
          "<strong>3 months:</strong> two steady incomes, few debts and good insurance.",
          "<strong>6 months:</strong> one main income, children or a mortgage.",
          "<strong>9 to 12 months:</strong> self-employed or seasonal work, or a job that would take a long time to replace.",
        ],
      },
      {
        h2: "Count expenses, not income",
        paragraphs: [
          "Use what you must pay each month: housing, food, utilities, insurance, transport and minimum debt payments. Leave out holidays, eating out and new savings, because you would pause them in an emergency.",
          "Add one twelfth of yearly bills such as car insurance or school fees. A $1,200 yearly bill adds $100 to the monthly figure.",
          "The tool gives a target, not a plan. To see how long it takes, divide the target by the amount you can save each month. Saving $500 a month reaches $21,000 in 42 months. A first goal of one month of expenses is easier to reach.",
        ],
      },
    ],
    faqs: [
      { q: "Where should the money be kept?", a: "In a place that is safe and quick to reach, such as an insured savings account. Shares can fall in value at the same time as you lose your job." },
      { q: "Should I pay off debt first?", a: "Many people build a small reserve first, then pay down high-interest debt, and complete the fund later. The reserve helps you avoid new card debt when a surprise bill arrives." },
    ],
  },
  "epoch-converter.html": {
    meta: { directAnswer: "Unix time counts the seconds since January 1, 1970, 00:00:00 UTC. The timestamp 1700000000 is November 14, 2023, 22:13:20 UTC." },
    sections: [
      {
        h2: "Reference timestamps",
        paragraphs: ["The table is in UTC. The tool shows your local time, so its result can differ from the table by your time zone offset."],
        table: { headers: ["Timestamp (seconds)", "Date and time in UTC"], rows: [-86400, 0, 1e9, 1.5e9, 1.7e9, 1.8e9, 2e9, 2147483647].map((s) => [String(s), new Date(s * 1000).toISOString().replace("T", " ").replace(".000Z", "")]) },
      },
      {
        h2: "Count the digits first",
        paragraphs: ["Current timestamps have a different length in each unit. The tool handles the first two rows. For the others, remove digits from the end before you convert."],
        table: { headers: ["Digits", "Unit", "What to do"], rows: [["10", "Seconds", "Enter as it is"], ["13", "Milliseconds", "Enter as it is"], ["16", "Microseconds", "Remove the last 3 digits"], ["19", "Nanoseconds", "Remove the last 6 digits"]] },
      },
      {
        h2: "Common mistakes",
        list: [
          "<strong>A date in January 1970:</strong> a program read seconds as milliseconds.",
          "<strong>A year far in the future:</strong> a program read milliseconds as seconds, or the input is in microseconds.",
          "<strong>A result that is off by some hours:</strong> one system shows UTC and the other shows local time. The timestamp itself has no time zone.",
        ],
      },
    ],
    faqs: [
      { q: "What is the year 2038 problem?", a: "Older systems store Unix time in a signed 32-bit number. Its largest value is 2147483647, which is reached on January 19, 2038 at 03:14:07 UTC. Systems that use 64-bit time are not affected." },
      { q: "Can a timestamp be negative?", a: "Yes. Negative values are dates before 1970. For example, -86400 is December 31, 1969, 00:00:00 UTC." },
    ],
  },
  "etsy-title-character-counter.html": {
    meta: { directAnswer: "Etsy listing titles can have up to 140 characters, including spaces. A shorter title that names the item first is easier for shoppers to read." },
    sections: [
      {
        h2: "Titles for handmade items",
        paragraphs: ["Say what the object is in the first few words. Then add the details that help a shopper choose: material, color, size or technique."],
        table: {
          headers: ["Example title", "Characters"],
          rows: ["Handmade Ceramic Mug, Speckled Blue Glaze, 12 oz", "Personalized Leather Dog Collar with Brass Name Plate, Brown", "Hand-Knitted Wool Baby Blanket, Cream, 30 x 40 in"].map((t) => [t, String(t.length)]),
        },
      },
      {
        h2: "Long lists of phrases do not read well",
        paragraphs: [
          "Many older Etsy titles fill all 140 characters with search phrases such as gift for her, birthday gift and wedding gift. Shoppers see a wall of words and may not understand what is for sale.",
          "Occasions and gift ideas fit better in tags. Etsy gives you 13 tags of up to 20 characters each. Categories and attributes also tell the search system what the item is, so the title does not need to repeat them.",
        ],
      },
      {
        h2: "A quick check before you publish",
        list: [
          "Read only the first 40 characters. Do they name the item?",
          "Remove any word that appears twice.",
          "Remove opinions such as beautiful, perfect or best.",
          "Check that color and size match the photo and the variations.",
          "Read the title aloud. If it sounds like a list of keywords, shorten it.",
        ],
      },
    ],
    faqs: [
      { q: "What does a negative number mean?", a: "The title is longer than 140 characters. Remove at least that many characters, or Etsy will not accept the title." },
      { q: "Can I change the title of a live listing?", a: "Yes. You can edit it at any time. Change one or two listings first and compare their visits after a few weeks before you edit the whole shop." },
    ],
  },
  "hash-generator.html": {
    meta: { directAnswer: `SHA-256 turns any text into 64 hexadecimal characters. The hash of abc is ${sha("abc").slice(0, 8)}…${sha("abc").slice(-8)}, and it is the same on every correct system.` },
    sections: [
      {
        h2: "Test values",
        paragraphs: ["Use these to check your own code. A small change in the input gives a completely different result."],
        table: { headers: ["Input", "SHA-256"], rows: [["(empty text)", ""], ["abc", "abc"], ["hello", "hello"], ["Hello", "Hello"], ["hello with a space at the end", "hello "]].map(([l, s]) => [l, sha(s)]) },
      },
      {
        h2: "Why two hashes of the same text differ",
        list: [
          "<strong>A hidden line break.</strong> The command echo hello adds a new line before hashing. Use echo -n or printf instead.",
          "<strong>A space</strong> at the start or end of the text.",
          "<strong>Windows line endings.</strong> A file with CRLF line breaks has different bytes from the same file with LF.",
          "<strong>Text encoding.</strong> This tool hashes UTF-8 bytes. UTF-16 input gives another result.",
          "<strong>Letter case.</strong> hello and Hello are different inputs. The case of the hex output does not matter.",
        ],
      },
      {
        h2: "What the hash can and cannot do",
        paragraphs: [
          "A hash proves that two pieces of data are the same. It cannot be turned back into the text. However, short or common inputs can be guessed: an attacker can hash a list of words and compare the results.",
          "For this reason, plain SHA-256 is not suitable for storing passwords. Use a slow password hash such as Argon2, scrypt or bcrypt. To prove who sent a message, use HMAC with a secret key.",
        ],
      },
    ],
    faqs: [
      { q: "Can this tool hash a file?", a: "No. It hashes the text in the box. For a file, use shasum -a 256 on macOS, sha256sum on Linux, or certutil -hashfile with SHA256 on Windows." },
      { q: "Can two texts have the same SHA-256 hash?", a: "In theory yes, because there are more possible texts than hashes. No such pair has been found in practice." },
    ],
  },
  "hashtag-generator.html": {
    meta: { directAnswer: "Enter a few keywords and the tool returns up to 20 hashtags made from them. The word coffee gives #coffee, #coffees and #coffeetips." },
    sections: [
      {
        h2: "What the tool does with your words",
        paragraphs: ["It takes each different word of three or more characters, in order. For a word in plain English letters it also adds a plural and a version with tips. It does not look up which hashtags are popular, so use the list as a starting point."],
        table: { headers: ["You type", "You get"], rows: [["coffee", "#coffee #coffees #coffeetips"], ["beans", "#beans #beanstips"], ["café", "#café"], ["latte art", "#latte #lattes #lattetips #art #arts #arttips"]] },
      },
      {
        h2: "Choosing from the list",
        list: [
          "<strong>Remove odd words.</strong> An automatic plural is not always a real word.",
          "<strong>Search each tag in the app.</strong> Check that recent posts match your subject.",
          "<strong>Mix wide and narrow tags.</strong> A tag such as #coffee has huge competition. A tag such as #latteartclass reaches fewer people, but they are more interested.",
          "<strong>Add your place.</strong> A local business can join a city name and a service by hand.",
        ],
      },
      {
        h2: "How many hashtags to use",
        paragraphs: [
          "Do not paste all 20. Platforms limit the number of hashtags in a post, and these limits have become lower on some apps. Three to five tags that describe the post are enough in most cases.",
          "Hashtags cannot contain spaces or most punctuation. Join two words into one tag, and capitalize each word, as in #LatteArt. This is easier to read and works better with screen readers. It leads to the same page as #latteart.",
        ],
      },
    ],
    faqs: [
      { q: "Does it work in other languages?", a: "Yes. Words in Hindi, Arabic, Spanish and other languages become one hashtag each. The plural and tips versions are made only for words in plain English letters." },
      { q: "Why is my short word missing?", a: "Words with one or two characters are skipped. This removes words such as of, in and to." },
    ],
  },
  "htaccess-redirect-generator.html": {
    meta: { directAnswer: "Redirect 301 /old-page https://example.com/new-page sends visitors and search engines to the new address permanently. Add the line to the .htaccess file on an Apache server." },
    sections: [
      {
        h2: "301 or 302?",
        table: { headers: ["Code", "Meaning", "Use it for"], rows: [["301", "Moved permanently", "A page with a new address, merged pages, a new domain"], ["302", "Found, temporary", "Short campaigns, tests, a page that will come back"]] },
        paragraphs: ["Browsers can remember a 301 for a long time. Test with 302 first if you are not sure, then change it to 301."],
      },
      {
        h2: "How the Redirect rule matches",
        list: [
          "<strong>It matches the start of the path.</strong> A rule for /old also sends /old/page to the new address with /page added at the end.",
          "<strong>The From path has no domain.</strong> Enter /old-page, not the full address. A full address in this box gives a rule that never matches.",
          "<strong>Query strings are kept.</strong> Anything after the question mark is passed to the new address. The rule cannot match on it. For that you need mod_rewrite.",
          "<strong>The first matching rule applies.</strong> Put the more specific paths above the general ones.",
        ],
      },
      {
        h2: "If the site shows an error",
        paragraphs: [
          "A 500 error after saving usually means a typing mistake in the file. Keep a copy of the old .htaccess so that you can restore it quickly.",
          "A message about too many redirects means a loop. This happens when the new address also matches the old path, for example a redirect from /shop to /shop/new on the same site.",
          "If nothing happens, the server may not be Apache. Nginx does not read .htaccess files. On Apache, the host must also allow overrides for the folder.",
        ],
      },
    ],
    faqs: [
      { q: "Where is the .htaccess file?", a: "Usually in the top folder of the website, often named public_html or www. The name starts with a dot, so turn on hidden files in your file manager." },
      { q: "How long should I keep a 301?", a: "Keep it for at least a year, and longer if other sites still point to the old address." },
    ],
  },
  "jpg-to-pdf.html": {
    meta: { directAnswer: "The tool puts one JPG or PNG image on one PDF page that has the same shape as the image. The file is processed in your browser and is not uploaded." },
    sections: [
      {
        h2: "Page size of the PDF",
        paragraphs: ["The page is not A4 or Letter. Each pixel becomes one PDF point, and 72 points make one inch. A phone photo therefore gives a very large page on paper terms, although it looks normal on a screen."],
        table: { headers: ["Image in pixels", "PDF page in inches", "PDF page in cm"], rows: [[600, 800], [1240, 1754], [1920, 1080], [3024, 4032]].map(([w, h]) => [`${w} × ${h}`, `${f(w / 72, 1)} × ${f(h / 72, 1)}`, `${f((w / 72) * 2.54, 1)} × ${f((h / 72) * 2.54, 1)}`]) },
      },
      {
        h2: "Printing on A4 or Letter",
        paragraphs: [
          "In the print window choose Fit or Scale to fit. The picture is then reduced to the paper size without losing its shape. White edges appear if the image and the paper have different proportions.",
          "For sharp print, aim for about 300 pixels per inch. A full A4 page needs roughly 2480 × 3508 pixels.",
        ],
      },
      {
        h2: "Things to check",
        list: [
          "<strong>Rotation:</strong> some phone photos store the direction as a hidden tag that the PDF ignores. If the page appears sideways, open the photo, rotate it, save it and convert again.",
          "<strong>Quality:</strong> the image is not reduced, so the PDF is about as large as a JPG file. Compress the photo first if you need a small file for a form.",
          "<strong>Format:</strong> only JPG and PNG work. Convert HEIC or WebP photos first.",
          "<strong>Connection:</strong> the page loads its PDF library from the internet, so it needs a connection even though the image stays on your device.",
        ],
      },
    ],
    faqs: [
      { q: "Can I put several images in one PDF?", a: "Not in one step. Convert each image to its own PDF, then combine the files with a PDF merge tool." },
      { q: "Can I search or copy the text in the PDF?", a: "No. The page contains a picture of the text. You need text recognition (OCR) to make it searchable." },
    ],
  },
  "loan-to-value-calculator.html": {
    meta: { directAnswer: "LTV = loan amount ÷ property value × 100. A $360,000 loan on a $450,000 home has an LTV of 80%, which leaves 20% equity." },
    sections: [
      {
        h2: "LTV by down payment on a $450,000 home",
        table: { headers: ["Down payment", "Loan", "LTV"], rows: [3.5, 5, 10, 20, 30, 40].map((d) => [`${usd(450000 * d / 100)} (${d}%)`, usd(450000 * (1 - d / 100)), `${f(100 - d, 2)}%`]) },
      },
      {
        h2: "Why 80% matters in the United States",
        paragraphs: [
          "Conventional loans above 80% LTV usually need private mortgage insurance (PMI). It adds a monthly cost and protects the lender, not you.",
          "For most conventional home loans you can ask the lender to cancel PMI when the balance is scheduled to reach 80% of the original value. The lender must end it automatically at 78% if your payments are up to date.",
          "FHA loans allow a much higher LTV, up to 96.5% for buyers who qualify, and have their own insurance rules.",
        ],
      },
      {
        h2: "Which value to enter",
        list: [
          "<strong>Buying:</strong> lenders use the lower of the purchase price and the appraised value.",
          "<strong>Refinancing:</strong> use the new appraised value and the new loan amount.",
          "<strong>Second loan:</strong> add the balances of both loans. The result is called combined LTV.",
          "<strong>Car loan:</strong> use the current market value. New cars can lose value faster than the loan is repaid, so LTV can go above 100%.",
        ],
      },
    ],
    faqs: [
      { q: "What does an LTV above 100% mean?", a: "You owe more than the property is worth. The equity shown by the tool is then negative. Selling would not repay the whole loan." },
      { q: "How can I lower my LTV?", a: "Pay down the loan or wait for the value to rise. On a $450,000 home, each $4,500 paid off the loan lowers LTV by one percentage point." },
    ],
  },
  "meta-keywords-from-text.html": {
    meta: { directAnswer: "The tool lists up to 15 of the most repeated words in your text. Google does not use the meta keywords tag for ranking, so use the list to check your content." },
    sections: [
      {
        h2: "Do meta keywords still matter?",
        paragraphs: [
          "Google announced in 2009 that it ignores the meta keywords tag for web search. Adding the tag does not improve a page's position in Google.",
          "Some internal site search tools and older content systems still read the field. If yours has a keywords box, a short list from this tool is enough.",
        ],
      },
      {
        h2: "Use the list to review a page",
        list: [
          "<strong>Your main subject is not near the top:</strong> the text may talk about something else.",
          "<strong>A brand or filler word is first:</strong> you may be repeating it too often.",
          "<strong>Words that customers use are missing:</strong> add them where they fit naturally, such as in a heading or a first paragraph.",
          "<strong>Two pages give almost the same list:</strong> they may compete for the same searches. Consider joining them.",
        ],
      },
      {
        h2: "How words are chosen",
        table: { headers: ["Rule", "Effect"], rows: [["Three or more characters", "Short terms such as AI or UK are skipped"], ["Common English words removed", "Words such as the, and, with are left out"], ["Single words only", "Running shoes is counted as running and shoes"], ["No grouping of word forms", "Shoe and shoes are two separate entries"], ["Sorted by count", "Words with the same count keep the order of the text"]] },
        paragraphs: ["The removed words are English only. In other languages, delete common words from the result by hand."],
      },
    ],
    faqs: [
      { q: "How much text should I paste?", a: "At least a few hundred words. In a short text most words appear only once, so the order says little." },
      { q: "Which tags are more useful than keywords?", a: "The title tag and the meta description. The title helps Google understand the page, and the description may appear as the text under your link in search results." },
    ],
  },
  "mutual-fund-returns-calculator.html": {
    meta: { directAnswer: `₹1,00,000 invested once at an assumed 12% a year grows to about ${inr(grow(1e5, 12, 10))} in 10 years. The gain is about ${inr(grow(1e5, 12, 10) - 1e5)}.` },
    sections: [
      {
        h2: "₹1,00,000 lump sum at different returns",
        paragraphs: ["The formula is amount × (1 + rate) to the power of years, with yearly compounding."],
        table: { headers: ["Years", "8%", "10%", "12%", "15%"], rows: [3, 5, 10, 15, 20].map((y) => [String(y), ...[8, 10, 12, 15].map((r) => inr(grow(1e5, r, y)))]) },
      },
      {
        h2: "What the projection leaves out",
        list: [
          "<strong>Ups and downs:</strong> funds do not return the same percentage each year. After a fall of 20% a fund needs a gain of 25% to recover.",
          `<strong>Fund costs:</strong> published NAV returns are already after the expense ratio. If you start from a market index return, subtract the cost. At 11% in place of 12%, the 10-year value falls to ${inr(grow(1e5, 11, 10))}.`,
          "<strong>Tax and exit load:</strong> both reduce what you receive when you sell.",
          `<strong>Inflation:</strong> at 6% inflation, ${inr(grow(1e5, 12, 10))} after 10 years buys what about ${inr(grow(1e5, 12, 10) / Math.pow(1.06, 10))} buys today.`,
        ],
      },
      {
        h2: "Picking a return to enter",
        paragraphs: [
          "Run the tool three times: with a low, a middle and a high return. Plan with the low result. Past returns do not promise future returns, and equity funds can lose money over short periods.",
          "Use a compound annual return (CAGR), not a total return. A fund that doubled in 6 years earned about 12.2% a year, not 16.7%.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use this for a monthly SIP?", a: "No. It assumes one investment at the start. In a SIP each payment is invested for a different time, so a SIP calculator is needed." },
      { q: "How long does it take to double my money?", a: "Divide 72 by the yearly return for a quick estimate. At 12% it takes about 6 years, and at 8% about 9 years." },
    ],
  },
  "npv-calculator.html": {
    meta: { directAnswer: `NPV is the value today of all future cash flows minus the initial investment. A $10,000 investment that returns $3,000, $4,000, $5,000 and $6,000 has an NPV of ${usd(npv(10000, 10, [3000, 4000, 5000, 6000]), 2)} at 10%.` },
    sections: [
      {
        h2: "The default example, year by year",
        table: { headers: ["Year", "Cash flow", "Discount factor at 10%", "Value today"], rows: [["0", "-$10,000", "1.0000", "-$10,000.00"], ...[3000, 4000, 5000, 6000].map((c, i) => [String(i + 1), usd(c), f(1 / Math.pow(1.1, i + 1), 4), usd(pv(c, 10, i + 1), 2)]), ["Total", "", "", usd(npv(10000, 10, [3000, 4000, 5000, 6000]), 2)]] },
      },
      {
        h2: "How to read a positive or negative NPV",
        paragraphs: [
          "Above zero, the project earns more than the discount rate. Below zero, it earns less, even if the total cash received is larger than the investment. At exactly zero it earns the discount rate.",
          `The discount rate has a strong effect. The same project has an NPV of ${usd(npv(10000, 5, [3000, 4000, 5000, 6000]))} at 5%, ${usd(npv(10000, 20, [3000, 4000, 5000, 6000]))} at 20% and ${usd(npv(10000, 30, [3000, 4000, 5000, 6000]))} at 30%. Test more than one rate before you decide.`,
        ],
      },
      {
        h2: "Entering cash flows correctly",
        list: [
          "Write numbers without thousands separators. The entry 3,000 is read as two years: 3 and 0.",
          "Use a minus sign for a year with a net cost, for example -2000.",
          "Enter 0 for a year with no cash flow. Do not skip it, or later years move forward.",
          "Add any sale value of equipment to the last year.",
          "Enter the initial investment as a positive number. The tool subtracts it.",
        ],
      },
    ],
    faqs: [
      { q: "Which discount rate should I use?", a: "Use the return you could earn on another investment with similar risk. Companies often use their average cost of capital." },
      { q: "Is this the same as NPV in Excel?", a: "Excel's NPV function treats every value as a future payment at the end of a period. Leave the initial cost out of the function and subtract it separately to get the same result as this page." },
    ],
  },
  "ohms-law-calculator.html": {
    meta: { directAnswer: "Ohm's law is V = I × R: voltage equals current times resistance. A current of 2 A through 10 Ω needs 20 V." },
    sections: [
      {
        h2: "Three forms of the formula",
        table: { headers: ["To find", "Formula", "Example"], rows: [["Voltage", "V = I × R", "2 A × 10 Ω = 20 V"], ["Current", "I = V ÷ R", "12 V ÷ 48 Ω = 0.25 A"], ["Resistance", "R = V ÷ I", "5 V ÷ 0.02 A = 250 Ω"]] },
        paragraphs: ["The page starts with the current and the resistance filled in, so it solves the voltage. To solve another value, enter the two you know and clear the box you want to find."],
      },
      {
        h2: "Convert small units first",
        list: [
          "<strong>Milliamps to amps:</strong> divide by 1,000. 20 mA is 0.02 A.",
          "<strong>Kilohms to ohms:</strong> multiply by 1,000. 4.7 kΩ is 4,700 Ω.",
          "<strong>Megohms to ohms:</strong> multiply by 1,000,000.",
          "<strong>Millivolts to volts:</strong> divide by 1,000.",
        ],
      },
      {
        h2: "Example: a resistor for an LED",
        paragraphs: [
          "An LED needs about 2 V and 15 mA, and the supply is 5 V. The resistor takes the remaining 3 V. Enter 3 V and 0.015 A, and clear the resistance. The answer is 200 Ω. Choose the next higher standard value, 220 Ω, for a slightly lower current.",
          "Check the heat as well. Power is voltage × current: 3 V × 0.015 A = 0.045 W. A common quarter-watt resistor is enough.",
          "Ohm's law applies to parts with a constant resistance. LEDs, diodes and motors do not follow it by themselves. The resistance of a lamp also rises when it is hot.",
        ],
      },
    ],
    faqs: [
      { q: "Does it work for AC circuits?", a: "Yes for heaters and other purely resistive loads, using RMS values. Circuits with coils or capacitors need impedance in place of resistance." },
      { q: "What happens if I fill in all three boxes?", a: "If you typed all three values, the tool only shows them and does not check them. Clear one box to calculate it from the other two." },
    ],
  },
  "one-rep-max-calculator.html": {
    meta: { directAnswer: `Estimated 1RM = weight × (1 + reps ÷ 30), the Epley formula. Lifting 100 kg for 5 reps gives an estimate of about ${f(epley(100, 5), 1)} kg.` },
    sections: [
      {
        h2: "Estimates for 100 kg by number of reps",
        paragraphs: ["The tool uses Epley. The Brzycki formula is shown for comparison. The two agree at 10 reps and differ at other values, so treat any single figure as approximate."],
        table: { headers: ["Reps", "Epley (this tool)", "Brzycki"], rows: [1, 2, 3, 5, 8, 10, 12].map((r) => [String(r), f(epley(100, r), 1), f(brzycki(100, r), 1)]) },
      },
      {
        h2: "Training weights from the result",
        paragraphs: [`These are common starting points for a 1RM of ${f(epley(100, 5), 1)}, rounded to one decimal. Your own limits can differ from one exercise to another.`],
        table: { headers: ["Share of 1RM", "Weight", "Typical use"], rows: [[90, "Strength, 1 to 3 reps"], [80, "Strength and size, about 6 to 8 reps"], [70, "Size, about 10 to 12 reps"], [60, "Technique and speed work"]].map(([p, u]) => [`${p}%`, f((epley(100, 5) * p) / 100, 1), u]) },
      },
      {
        h2: "Getting a useful estimate",
        list: [
          "Use a set of 2 to 6 reps that was close to your limit, with good form.",
          "Do not count reps where someone helped you.",
          "Use the same unit for input and result. The formula works for kg and lb.",
          "Test again after 4 to 8 weeks, not after every session.",
        ],
      },
    ],
    faqs: [
      { q: "Should beginners test a real one-rep max?", a: "It is usually not necessary. An estimate from a lighter set gives enough information to plan training. If you do test a true maximum, use a spotter or safety bars." },
      { q: "Does it work for pull-ups?", a: "Yes, if you add body weight. At 75 kg with 10 kg added, enter 85 kg. Subtract your body weight from the result to see the added weight." },
    ],
  },
  "open-graph-tag-generator.html": {
    meta: { directAnswer: "Open Graph tags control the title, text and image shown when someone shares your page. The most important ones are og:title, og:description, og:image and og:url." },
    sections: [
      {
        h2: "What each tag controls",
        table: { headers: ["Tag", "Purpose", "Practical advice"], rows: [["og:title", "Headline of the preview", "About 60 characters. Leave out the site name if space is short"], ["og:description", "Text under the headline", "One or two sentences. Some apps do not show it"], ["og:image", "Preview picture", "1200 × 630 pixels, with a full address"], ["og:url", "Main address of the page", "The canonical address without tracking codes"], ["og:type", "Kind of content", "The tool always writes website"], ["twitter:card", "Layout on X", "summary_large_image shows a wide picture"]] },
      },
      {
        h2: "Where the code goes",
        paragraphs: [
          "Paste the tags inside the head section of the page's HTML. They must be in the HTML that the server sends. Most sharing apps do not run JavaScript, so tags added by a script in the browser are often missed.",
          "Each page needs its own tags. If your content system or SEO plugin already writes Open Graph tags, do not add a second set. Search the page source for og:title first.",
        ],
      },
      {
        h2: "When the wrong preview appears",
        list: [
          "<strong>Old picture or text:</strong> the app has saved an earlier version. Use the Facebook Sharing Debugger or LinkedIn Post Inspector to load the page again.",
          "<strong>No picture:</strong> check that the image address starts with https, opens without a login and is not blocked by robots.txt.",
          "<strong>Cropped picture:</strong> keep text and faces near the center, because each app cuts the image in its own way.",
          "<strong>Still the old picture:</strong> save the image under a new file name and update the tag.",
        ],
      },
    ],
    faqs: [
      { q: "Do Open Graph tags improve Google ranking?", a: "Not directly. They change how a shared link looks, which can bring more clicks. Google may use og:title as one of several sources for the title it shows." },
      { q: "Do I need the Twitter tags as well?", a: "X reads Open Graph tags when its own tags are missing. The twitter:card tag is still useful because it sets the large image layout." },
    ],
  },
  "paint-calculator.html": {
    meta: { directAnswer: "Gallons = wall area × coats ÷ coverage. For 400 sq ft with 2 coats at 350 sq ft per gallon you need about 2.29 gallons, so buy 3 gallons." },
    sections: [
      {
        h2: "Gallons for two coats",
        table: { headers: ["Wall area", "At 350 sq ft per gallon", "At 400 sq ft per gallon"], rows: [200, 300, 400, 600, 800, 1200].map((a) => [`${f(a)} sq ft`, `${f((a * 2) / 350, 2)} gal`, `${f((a * 2) / 400, 2)} gal`]) },
      },
      {
        h2: "Working out the wall area",
        paragraphs: [
          "Add the length of all walls and multiply by the ceiling height. A 12 × 14 ft room has a total wall length of 52 ft. With an 8 ft ceiling the walls are 416 sq ft.",
          "Subtract about 20 sq ft for each door and 15 sq ft for each normal window. With one door and two windows, 366 sq ft remain. Paint the ceiling from a separate can: here it is 12 × 14 = 168 sq ft.",
        ],
      },
      {
        h2: "When you need more than the tool says",
        list: [
          "<strong>New drywall or bare wood</strong> absorbs paint. Use a primer first. Primer often covers only 200 to 300 sq ft per gallon.",
          "<strong>Rough walls</strong> such as brick or stucco have more surface. Enter a lower coverage, for example 200 to 250.",
          "<strong>A big color change</strong> can need a third coat, mainly with red and yellow.",
          "<strong>Coverage on the can</strong> is the best number to enter. It is measured on smooth, sealed walls.",
        ],
      },
    ],
    faqs: [
      { q: "Should I buy one larger can or several small ones?", a: "For one color in one room, larger cans usually cost less per gallon. If you use several cans of the same color, mix them in one bucket first, because the color can vary slightly." },
      { q: "How do I convert the result to liters?", a: "Multiply US gallons by 3.785. For example, 2.29 gallons is about 8.7 liters." },
    ],
  },
  "password-generator.html": {
    meta: { directAnswer: "A random password of 16 characters with letters, numbers and symbols is strong enough for almost every account. Use a different one for each site." },
    sections: [
      {
        h2: "Length and strength",
        paragraphs: ["With all four boxes checked, the tool picks each character from a set of 85. The last column assumes an attacker who has stolen a weakly protected password database and tries one trillion guesses per second."],
        table: { headers: ["Length", "Strength in bits", "Average time to guess"], rows: [8, 10, 12, 16, 20].map((n) => [`${n} characters`, f(bits(85, n), 0), crack(85, n)]) },
      },
      {
        h2: "When a site rejects the password",
        list: [
          "<strong>Symbols not allowed:</strong> clear the Symbols box and add two characters. 18 letters and numbers are slightly stronger than 16 characters with symbols.",
          "<strong>A number or capital is required:</strong> each character is random, so a short password can lack one type by chance. Press Generate again.",
          "<strong>Password too long:</strong> some sites cut or refuse long passwords. Use the longest length the site accepts.",
        ],
      },
      {
        h2: "Using generated passwords safely",
        paragraphs: [
          "Save the password in a password manager before you close the page. It cannot be shown again. Clear the clipboard after pasting if other people use the device.",
          "Turn on two-step verification for email, banking and your password manager. A strong password does not help if you type it into a false login page.",
          "For a password that you must remember, such as the main password of a password manager, a passphrase of several random words is easier to type and recall.",
        ],
      },
    ],
    faqs: [
      { q: "Is the password really random?", a: "It uses the browser's cryptographic random generator, not a simple random function. The characters are created on your device." },
      { q: "How often should I change a password?", a: "Change it when there is a sign that it has leaked or that someone else knows it. Regular changes without a reason often lead people to choose weaker passwords." },
    ],
  },
  "present-value-calculator.html": {
    meta: { directAnswer: `Present value = future value ÷ (1 + rate) to the power of years. $10,000 received in 10 years is worth about ${usd(pv(10000, 7, 10), 2)} today at 7%.` },
    sections: [
      {
        h2: "Value today of $10,000 in the future",
        table: { headers: ["Received in", "3%", "5%", "7%", "10%"], rows: [1, 5, 10, 20, 30].map((y) => [`${y} ${y === 1 ? "year" : "years"}`, ...[3, 5, 7, 10].map((r) => usd(pv(10000, r, y)))]) },
      },
      {
        h2: "Three questions this answers",
        list: [
          `<strong>How much must I invest now?</strong> To have $10,000 in 10 years at 7%, invest ${usd(pv(10000, 7, 10))} today.`,
          `<strong>Is a payment now better than a larger one later?</strong> $8,000 today is better than $10,000 in 5 years if you can earn 7%, because the later payment is worth ${usd(pv(10000, 7, 5))} today.`,
          `<strong>What will money buy later?</strong> Enter the inflation rate. At 3% inflation, $10,000 in 20 years has the buying power of about ${usd(pv(10000, 3, 20))} now.`,
        ],
      },
      {
        h2: "Choosing the rate",
        paragraphs: [
          "The rate is the return you give up by waiting. For a safe payment, use the yield of a government bond or an insured deposit. For a risky payment, use a higher rate. A higher rate always gives a lower present value.",
          "Do not mix real and nominal figures. If the future amount already takes inflation into account, use a rate after inflation. The calculator compounds once a year. Monthly compounding gives a slightly lower value.",
        ],
      },
    ],
    faqs: [
      { q: "How is this different from NPV?", a: "Present value here is for one future amount. NPV adds the present values of several cash flows and subtracts the initial cost." },
      { q: "Can I enter months?", a: "Yes, as part of a year. Enter 1.5 for 18 months or 0.25 for 3 months." },
    ],
  },
  "property-tax-calculator.html": {
    meta: { directAnswer: "Yearly property tax = assessed value × tax rate ÷ 100. An assessed value of ₹25,00,000 at 0.2% gives ₹5,000 a year." },
    sections: [
      {
        h2: "Tax by assessed value and rate",
        table: { headers: ["Assessed value", "0.1%", "0.2%", "0.5%", "1%"], rows: [1e6, 2.5e6, 5e6, 1e7].map((v) => [inr(v), ...[0.1, 0.2, 0.5, 1].map((r) => inr((v * r) / 100))]) },
      },
      {
        h2: "Assessed value is not the market price",
        paragraphs: [
          "The assessed value is the figure the local body uses for tax. It is often much lower than the sale price. Take it from your last tax bill or the municipal website. If you enter the market price, the result can be far too high.",
          "Indian cities use different methods, so the same flat can have different tax in two cities:",
        ],
        list: [
          "<strong>Capital value:</strong> a percentage of an official property value. Mumbai uses this method, and this calculator fits it best.",
          "<strong>Unit area value:</strong> a rate per square metre multiplied by area, age, use and other factors. Delhi uses this method.",
          "<strong>Annual rental value:</strong> a percentage of the rent the property could earn in a year. Rates look much higher because the base is one year of rent.",
        ],
      },
      {
        h2: "Reasons the bill can differ",
        list: [
          "Extra charges for water, sewerage, education or fire services.",
          "A discount for early payment, or for senior citizens, women owners or ex-service members in some cities.",
          "Higher rates for shops and offices, or for a home that is rented out.",
          "Interest and penalties on late payment.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use it for a property outside India?", a: "Yes. The formula is the same everywhere. Ignore the ₹ sign and enter the assessed value and total rate from your local tax office. A US rate in mills is divided by 10 to get a percentage." },
      { q: "Who pays the tax on a rented home?", a: "The owner is normally responsible to the municipality. A rent agreement can pass the cost to the tenant, but the bill stays in the owner's name." },
    ],
  },
  "protein-intake-calculator.html": {
    meta: { directAnswer: "Daily protein in grams = body weight in kg × a factor for activity. At 70 kg this gives 56 g for a sedentary adult and 112 g with strength training." },
    sections: [
      {
        h2: "Grams per day by weight",
        table: { headers: ["Body weight", "Sedentary (0.8)", "Active (1.2)", "Strength (1.6)", "High volume (2.0)"], rows: [50, 60, 70, 80, 90, 100].map((k) => [`${k} kg`, ...[0.8, 1.2, 1.6, 2].map((g) => `${Math.round(k * g)} g`)]) },
      },
      {
        h2: "What the levels mean",
        paragraphs: [
          "The 0.8 g/kg level is the recommended daily amount for healthy adults in the United States. It is meant to prevent a shortage. It is not a target for muscle gain.",
          "People who train regularly are often advised to eat between 1.4 and 2.0 g/kg. Older adults may also need more than 0.8. More protein without training does not build muscle by itself.",
        ],
      },
      {
        h2: "Protein in common foods",
        paragraphs: ["Approximate values. Check the label for packaged food."],
        table: { headers: ["Food", "Amount", "Protein"], rows: [["Cooked chicken breast", "100 g", "31 g"], ["Cooked lentils", "100 g", "9 g"], ["Large egg", "1", "6 g"], ["Milk", "1 cup (240 ml)", "8 g"], ["Plain nonfat Greek yogurt", "100 g", "10 g"]] },
      },
    ],
    faqs: [
      { q: "Should I use my current weight or goal weight?", a: "If you have a lot of weight to lose, current weight can give a number that is too high. Many people use a goal weight or lean mass in that case. A dietitian can help you choose." },
      { q: "Who should ask a clinician first?", a: "Anyone with kidney or liver disease, and anyone who is pregnant or has been given a special diet. Protein needs can be lower or higher in these cases." },
    ],
  },
  "px-to-rem-converter.html": {
    meta: { directAnswer: "rem = pixels ÷ root font size. With the browser default of 16 px, 18 px is 1.125rem and 24 px is 1.5rem." },
    sections: [
      {
        h2: "PX to REM table",
        table: { headers: ["Pixels", "Root 16 px", "Root 10 px"], rows: [10, 12, 14, 16, 18, 20, 24, 32, 40, 48, 64].map((p) => [`${p} px`, `${+(p / 16).toFixed(4)}rem`, `${+(p / 10).toFixed(4)}rem`]) },
      },
      {
        h2: "Why use rem for text",
        paragraphs: [
          "Some people set a larger default font size in their browser. Text in rem grows with that setting. Text in px does not. Browser zoom changes both, but the font size setting is a separate choice that many readers with low vision use.",
          "For this to work, do not set the html font size in px. Leave it at the default or use a percentage. The value 100% keeps the user's own setting.",
        ],
      },
      {
        h2: "Where each unit fits",
        list: [
          "<strong>rem:</strong> font sizes, spacing between blocks, maximum line width.",
          "<strong>em:</strong> padding inside a button or label, because it follows the font size of that element.",
          "<strong>px:</strong> thin borders, shadows and small details that should not grow.",
          "<strong>Unitless:</strong> line height, for example 1.5.",
        ],
        paragraphs: ["Some projects set the html font size to 62.5%, so 1rem is 10 px at the default setting. The math is easier, but every text style then needs its own size, and components from other projects can look too small."],
      },
    ],
    faqs: [
      { q: "Does rem in a media query use my root size?", a: "No. In media queries, rem and em use the browser's initial font size, usually 16 px. A changed html font size has no effect there. For 768 px write 48rem." },
      { q: "Is it a problem to have many decimal places?", a: "No. Browsers accept values such as 0.8125rem. Three or four decimals are enough." },
    ],
  },
  "random-string-generator.html": {
    meta: { directAnswer: "The tool makes strings of 4 to 256 random letters and digits. A string of 16 characters has about 95 bits of randomness, which is enough for most IDs and test tokens." },
    sections: [
      {
        h2: "How long should an ID be?",
        paragraphs: ["Random IDs can repeat if they are too short. The last column shows how many strings you can create before there is a 50% chance that at least two are the same."],
        table: { headers: ["Length", "Bits", "Strings for a 50% chance of a repeat"], rows: [[6, "about 280,000"], [8, "about 17 million"], [10, "about 1.1 billion"], [12, "about 67 billion"], [16, "about 260 trillion"]].map(([n, t]) => [String(n), f(bits(62, n), 1), t]) },
      },
      {
        h2: "Choosing the length by purpose",
        list: [
          "<strong>Coupon or invite code:</strong> 8 to 10 characters. Limit the number of attempts on your server.",
          "<strong>File name or test record:</strong> 12 characters.",
          "<strong>Session token or API secret in development:</strong> 32 characters or more. For live systems, create secrets on the server or in a secrets manager.",
        ],
      },
      {
        h2: "Characters that cause trouble",
        paragraphs: [
          "Without symbols the string uses A–Z, a–z and 0–9. This set of 62 characters is safe in web addresses, file names and code.",
          "With symbols the set grows to 74 and includes &, % and =. These have a special meaning in web addresses, and ! and $ have one in many command shells. Use quotes or encoding when you paste such a string.",
          "People can confuse 0 with O and 1 with l or I. If someone must read the code from paper, create a new one until it has none of these characters.",
        ],
      },
    ],
    faqs: [
      { q: "How is this different from the password generator?", a: "This tool makes simple codes for IDs and test data, up to 256 characters. The password generator lets you switch each character type on or off." },
      { q: "Do capital and small letters both count?", a: "Yes, a and A are different characters. If your database ignores case, repeats become more likely, so use a longer string." },
    ],
  },
  "reading-time.html": {
    meta: { directAnswer: "Reading time = words ÷ reading speed. At 200 words per minute, a 1,000-word article takes 5 minutes and a 1,500-word article takes 7.5 minutes." },
    sections: [
      {
        h2: "Minutes by word count",
        table: { headers: ["Words", "150 wpm", "200 wpm", "250 wpm"], rows: [500, 800, 1000, 1500, 2000, 3000, 5000].map((w) => [f(w), ...[150, 200, 250].map((s) => `${f(w / s, 1)} min`)]) },
      },
      {
        h2: "Setting the speed for your text",
        list: [
          "<strong>100 to 150 wpm:</strong> technical guides, legal text, or readers using a second language.",
          "<strong>200 wpm:</strong> a careful default for blog posts.",
          "<strong>240 to 250 wpm:</strong> easy articles and fiction. Research on adults who read silently in English found an average of about 238 wpm for non-fiction.",
          "<strong>130 to 150 wpm:</strong> a rough speed for reading aloud, such as a speech or a video script.",
        ],
      },
      {
        h2: "What the estimate does not see",
        paragraphs: [
          "The tool counts groups of characters separated by spaces. Code, tables and web addresses count as words, but readers handle them in a different way. Images, charts and videos are not counted. Many publishers add about 10 seconds for each important image.",
          "Chinese, Japanese and Thai text has no spaces between words, so the count is much too low for these languages. Use a character count there.",
          "For a label on a post, round to a whole minute. A result of 7.5 can be shown as 8 min read.",
        ],
      },
    ],
    faqs: [
      { q: "How many words is a 5-minute read?", a: "About 1,000 words at 200 wpm, or 1,250 words at 250 wpm." },
      { q: "How long is a 5-minute speech?", a: "About 650 to 750 words at 130 to 150 words per minute. Pauses and audience reactions add time, so practice aloud." },
    ],
  },
  "reddit-title-character-counter.html": {
    meta: { directAnswer: "Reddit post titles can have up to 300 characters. You cannot edit a title after you post it, so check length and spelling first." },
    sections: [
      {
        h2: "300 is the limit, not the target",
        table: { headers: ["Title length", "How it usually works"], rows: [["Up to 60 characters", "Quick to scan, good for links and images"], ["60 to 120 characters", "Room for a clear question with some detail"], ["120 to 300 characters", "Fits communities that allow long titles, but takes several lines on a phone"], ["More than 300 characters", "Reddit does not accept it"]] },
      },
      {
        h2: "Rules of the community come first",
        paragraphs: ["Many subreddits have title rules, and automatic moderation removes posts that break them. Read the sidebar before you write. Common rules are:"],
        list: [
          "A tag in brackets at the start, such as [Question] or [OC].",
          "The exact headline of the article, with no changes.",
          "A fixed format with age, budget, location or device model.",
          "No titles in capitals and no requests for upvotes.",
        ],
      },
      {
        h2: "Writing a title that gets answers",
        paragraphs: [
          "Put the subject and the problem in the title. Compare Need help! with Laptop fan runs at full speed after Windows update, how do I stop it? The second tells readers at once if they can help.",
          "Move the background to the body of the post. Avoid telling only half of the story to make people click. Many communities remove such titles.",
          "If the counter shows a negative number, the title is too long by that many characters.",
        ],
      },
    ],
    faqs: [
      { q: "How do I fix a mistake in a title?", a: "Delete the post and submit it again, or add a correction in the body or a comment. Deleting is better only when the post is new and has no replies." },
      { q: "Does an emoji count as one character?", a: "This counter counts most emoji as two characters or more. Many subreddits also discourage emoji in titles." },
    ],
  },
  "roofing-calculator.html": {
    meta: { directAnswer: "One roofing square is 100 sq ft. A 2,000 sq ft footprint with a pitch factor of 1.15 is 2,300 sq ft of roof, or 23 squares and about 69 bundles of shingles." },
    sections: [
      {
        h2: "Pitch factor table",
        paragraphs: ["Pitch is the rise in inches for each 12 inches of horizontal run. The factor changes the flat area on the ground into the sloped roof area."],
        table: { headers: ["Pitch", "Factor", "Squares for 2,000 sq ft"], rows: [3, 4, 5, 6, 7, 8, 9, 12].map((r) => { const k = Number(pitch(r).toFixed(2)); return [`${r}/12`, f(k, 2), f((2000 * k) / 100, 1)]; }) },
      },
      {
        h2: "Which area to enter",
        paragraphs: [
          "Enter the area the roof covers when seen from above, including the overhang at the edges. A house of 40 × 50 ft with a 1 ft overhang on each side has a footprint of 42 × 52 ft, or 2,184 sq ft.",
          "If you measured the sloped surface on the roof itself, set the factor to 1.0. Using a pitch factor on a sloped measurement counts the slope twice.",
        ],
      },
      {
        h2: "Waste and other materials",
        list: [
          "<strong>Waste is not included.</strong> Add about 10% for a simple gable roof and 15% or more for a roof with hips and valleys. 69 bundles with 10% extra is 76.",
          "<strong>Bundles per square:</strong> three is normal for standard asphalt shingles. Some heavy designer shingles need four or five. Read the package.",
          "<strong>Buy separately:</strong> underlayment, starter strip, ridge caps, flashing and nails.",
        ],
      },
    ],
    faqs: [
      { q: "How do I measure the pitch?", a: "Hold a level flat against a rafter in the attic. Mark 12 inches along the level and measure straight up or down to the rafter at that point. A 6 inch distance means a 6/12 pitch." },
      { q: "Should I climb on the roof to measure?", a: "It is safer to measure the building from the ground and use the pitch factor. A roofing contractor can confirm the final quantity." },
    ],
  },
  "running-pace-calculator.html": {
    meta: { directAnswer: "Pace = time ÷ distance. Running 5 km in 28 minutes is a pace of 5 minutes 36 seconds per km, which is about 10.7 km/h." },
    sections: [
      {
        h2: "Finish times by pace",
        table: { headers: ["Pace per km", "5 km", "10 km", "Half marathon", "Marathon"], rows: [4, 4.5, 5, 5.5, 6, 6.5, 7].map((p) => [clock(p), ...[5, 10, 21.0975, 42.195].map((d) => clock(p * d))]) },
      },
      {
        h2: "Entering time as a decimal",
        paragraphs: ["The time box takes minutes as a decimal number. Divide the seconds by 60 and add them to the minutes."],
        list: [
          `<strong>24 min 30 sec:</strong> enter 24.5. Over 5 km this is ${pace(24.5, 5)} per km.`,
          `<strong>52 min 15 sec:</strong> enter 52.25. Over 10 km this is ${pace(52.25, 10)} per km.`,
          `<strong>1 hour 55 min:</strong> enter 115. Over 21.0975 km this is ${pace(115, 21.0975)} per km.`,
        ],
      },
      {
        h2: "Using your pace in training",
        paragraphs: [
          "The result is an average. Hills, wind, heat and stops at traffic lights change the pace of each kilometer. Compare runs on a similar route.",
          "Easy runs are often 60 to 90 seconds per km slower than 5 km race pace. You should be able to speak in full sentences. If every run is near race pace, your legs do not recover well.",
          "Longer races are slower. Do not multiply your 5 km time to predict a marathon.",
        ],
      },
    ],
    faqs: [
      { q: "How do I change min/km to min/mile?", a: "Multiply by 1.609. A pace of 5:36 per km is 5.6 minutes, so it is about 9.01 minutes, or 9:01, per mile." },
      { q: "How do I get speed in km/h?", a: "Divide 60 by the pace in decimal minutes. At 5.6 min/km the speed is 10.7 km/h. This helps when you set a treadmill." },
    ],
  },
  "salary-slip-generator.html": {
    meta: { directAnswer: "Net salary = basic + HRA − deductions. With basic of ₹30,000, HRA of ₹12,000 and deductions of ₹5,000, the slip shows ₹42,000 gross and ₹37,000 net." },
    sections: [
      {
        h2: "What the template contains",
        paragraphs: [
          "The slip shows the employee name, month, basic pay, HRA, gross pay, one total for deductions and net pay. Choose a range of months to create one slip for each month with the same amounts.",
          "It has no fields for employer name, PAN, UAN, bank account or paid days. Add these in your own document if you need a complete payslip. Each slip also carries the note that it is a template only.",
        ],
      },
      {
        h2: "What usually makes up the deductions",
        paragraphs: ["Add these items first and enter one total."],
        table: { headers: ["Deduction", "Basis"], rows: [["Employee provident fund (EPF)", "12% of PF wages, which is mainly basic pay plus dearness allowance"], ["Professional tax", "Set by the state, at most ₹2,500 a year. Some states do not charge it"], ["Income tax (TDS)", "Depends on yearly income and the chosen tax regime"], ["ESI", "0.75% of wages for employees under the ESI wage limit"], ["Loan or advance recovery", "As agreed with the employer"]] },
      },
      {
        h2: "Example with real items",
        paragraphs: ["Take basic pay of ₹30,000 and HRA of ₹12,000. EPF at 12% of basic is ₹3,600. With professional tax of ₹200 and TDS of ₹1,200, the total deduction is ₹5,000. This matches the default value in the tool. Rates can change, so confirm them before you use the slip for real payroll."],
      },
    ],
    faqs: [
      { q: "Can I use this slip for a loan or visa application?", a: "Only an employer can issue a valid payslip. Banks and visa offices check payslips against bank statements and tax records. Submitting a slip that is not true can be treated as fraud." },
      { q: "Is the employer's PF share a deduction?", a: "No. The employer pays it in addition to gross pay. It is part of CTC, but it is not subtracted from the gross salary on the slip." },
    ],
  },
  "speed-distance-time-calculator.html": {
    meta: { directAnswer: "Speed = distance ÷ time, distance = speed × time, and time = distance ÷ speed. Driving 120 miles at 60 mph takes 2 hours." },
    sections: [
      {
        h2: "Travel time at steady speeds",
        table: { headers: ["Distance", "30 mph", "50 mph", "60 mph", "70 mph"], rows: [10, 50, 100, 200, 300].map((d) => [`${d} miles`, ...[30, 50, 60, 70].map((s) => { const m = Math.round((d / s) * 60); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`; })]) },
      },
      {
        h2: "Hours and minutes",
        paragraphs: ["The time box uses decimal hours. Two and a half hours is 2.5, not 2.30. Divide the minutes by 60:"],
        list: ["10 minutes = 0.167 hours", "15 minutes = 0.25 hours", "20 minutes = 0.333 hours", "45 minutes = 0.75 hours"],
      },
      {
        h2: "Average speed is not the average of two speeds",
        paragraphs: [
          "You drive 60 miles at 60 mph and return at 30 mph. The average is not 45 mph. The first trip takes 1 hour and the second takes 2 hours. You cover 120 miles in 3 hours, so the average is 40 mph.",
          "Always divide the total distance by the total time, including stops. For a real trip, traffic and breaks make the average clearly lower than the speed limit. A trip that is mostly on highways often averages 50 to 55 mph.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use kilometers?", a: "Yes. The formula is the same. Use km for distance and km/h for speed, and ignore the miles and mph labels in the result. Do not mix the two systems." },
      { q: "Why do I get a message to leave one field empty?", a: "The tool solves for the empty box. Fill in two values and clear the third. A zero is treated as empty." },
    ],
  },
  "steps-to-calories-calculator.html": {
    meta: { directAnswer: `10,000 steps burn roughly ${f(stepKcal(10000, 60))} to ${f(stepKcal(10000, 90))} kcal for a person of 60 to 90 kg. At 70 kg the estimate is about ${f(stepKcal(10000, 70))} kcal.` },
    sections: [
      {
        h2: "Calories by steps and body weight",
        table: { headers: ["Steps", "50 kg", "60 kg", "70 kg", "80 kg", "100 kg"], rows: [1000, 3000, 5000, 8000, 10000, 15000].map((s) => [f(s), ...[50, 60, 70, 80, 100].map((k) => `${f(stepKcal(s, k))} kcal`)]) },
      },
      {
        h2: "What is behind the number",
        paragraphs: [
          `The tool uses an average step of 76.2 cm, so 8,000 steps is about ${f(8000 * 0.000762, 1)} km. It then counts 0.74 kcal for each kilogram of body weight and each kilometer. This matches a flat walk at about 5 km/h.`,
          "The figure includes the energy your body would use at rest in the same time. The extra calories from walking are lower, by roughly a quarter to a third.",
        ],
      },
      {
        h2: "Why your own result can differ",
        list: [
          "<strong>Height:</strong> a shorter person covers less distance in the same number of steps.",
          "<strong>Hills and stairs:</strong> walking uphill uses much more energy.",
          "<strong>Speed:</strong> a slow walk around the house burns less in each minute, and running burns more for each kilometer.",
          "<strong>Counting errors:</strong> phones and watches can miss steps or count arm movements.",
        ],
        paragraphs: ["Do not eat back the full number if you want to lose weight. The estimate can easily be 20% too high or too low."],
      },
    ],
    faqs: [
      { q: "How many steps burn 500 calories?", a: `At 70 kg, about ${f(Math.round(500 / stepKcal(1, 70) / 100) * 100)} steps with this formula. At 90 kg, about ${f(Math.round(500 / stepKcal(1, 90) / 100) * 100)} steps.` },
      { q: "Do I need 10,000 steps a day?", a: "No. It is a popular goal, not a medical limit. Going from few steps to a moderate number already helps health. If you have a heart or joint condition, ask a clinician before a large increase." },
    ],
  },
  "tiktok-caption-counter.html": {
    meta: { directAnswer: "This counter uses a TikTok caption guide of 2,200 characters, including spaces, hashtags and mentions. Only the first line or two is visible before a viewer taps more." },
    sections: [
      {
        h2: "How to use 2,200 characters",
        table: { headers: ["Part", "Suggested length", "Content"], rows: [["Opening", "First 80 to 100 characters", "What the video shows or the question it answers"], ["Details", "100 to 500 characters", "Steps, ingredients, places or product names"], ["Action", "One short sentence", "Ask a question or point to the next part"], ["Hashtags", "3 to 5 tags", "Tags that describe the subject"]] },
      },
      {
        h2: "About the limit",
        paragraphs: [
          "TikTok raised the caption limit from 300 to 2,200 characters in 2022. Some newer reports describe a higher limit inside the app. Scheduling tools can have a lower one than the app. If your text is near the limit, paste it in the app and check that nothing is cut.",
          "The counter shows a negative number when you pass 2,200. It does not stop you from typing.",
        ],
      },
      {
        h2: "Captions and search",
        list: [
          "Write the words people would type in the search box, in normal sentences.",
          "Name the thing clearly. Easy lentil soup is better than You need to try this.",
          "Do not hide important information at the end. Most viewers do not open the full caption.",
          "Text on the video and spoken words also help viewers understand the subject, so use the same terms there.",
        ],
      },
    ],
    faqs: [
      { q: "Do hashtags count toward the limit?", a: "Yes. The # sign, the word and the space after it all count. Five tags of 10 letters use about 60 characters." },
      { q: "Can I change a caption after posting?", a: "TikTok has offered caption editing for a limited time after posting in some regions. It is not available for every account, so check the text before you publish." },
    ],
  },
  "tip-calculator.html": {
    meta: { directAnswer: "Tip = bill × tip percentage ÷ 100. On a ₹1,000 bill with a 10% tip, the total is ₹1,100, or ₹550 each for two people." },
    sections: [
      {
        h2: "Tip amounts at a glance",
        table: { headers: ["Bill", "5%", "10%", "15%", "20%"], rows: [500, 1000, 1500, 2500, 5000].map((b) => [inr(b), ...[5, 10, 15, 20].map((t) => inr((b * t) / 100))]) },
      },
      {
        h2: "What is usual in different places",
        list: [
          "<strong>India:</strong> tipping is optional. About 5% to 10% is common in restaurants with table service.",
          "<strong>United States:</strong> 15% to 20% is expected in restaurants with table service.",
          "<strong>United Kingdom:</strong> about 10% to 12.5%, often added to the bill as a service charge.",
          "<strong>Japan:</strong> tipping is not customary and can cause confusion.",
        ],
        paragraphs: ["Look for a service charge before you add a tip. If it is already on the bill, a second tip is your choice."],
      },
      {
        h2: "Before or after tax?",
        paragraphs: [
          "The tool applies the percentage to the amount you enter. To tip on the food only, calculate the tip from the amount before tax, then add it to the final bill. On ₹1,000 of food with 5% GST, 10% before tax is ₹100. After tax it is ₹105.",
          "The split is equal. If one person ordered much more, calculate that share separately and split the rest.",
        ],
      },
    ],
    faqs: [
      { q: "How do I work out a tip in my head?", a: "Move the decimal point one place to the left to get 10%. Half of that is 5%. Add both for 15%. For a bill of ₹840, this is ₹84 plus ₹42, or ₹126." },
      { q: "Can I use it for dollars or other currencies?", a: "Yes. The math does not depend on the currency. Only the ₹ sign in the result stays the same." },
    ],
  },
  "uuid-generator.html": {
    meta: { directAnswer: "A version 4 UUID has 32 hexadecimal digits in groups of 8-4-4-4-12, or 36 characters with hyphens. 122 of its 128 bits are random." },
    sections: [
      {
        h2: "How to read a version 4 UUID",
        paragraphs: ["In 3f2b8c1e-9d47-4a6b-b2c5-7e10f4d98a63, the first digit of the third group is 4. It shows the version. The first digit of the fourth group is always 8, 9, a or b. It shows the variant. All other digits are random."],
        table: { headers: ["Version", "Made from", "Typical use"], rows: [["v1", "Time and a node ID", "Older systems"], ["v4", "Random bits (this tool)", "General IDs"], ["v5", "SHA-1 hash of a namespace and a name", "The same ID for the same input"], ["v7", "Time in milliseconds plus random bits", "Database keys that sort by creation time"]] },
      },
      {
        h2: "Can two UUIDs be the same?",
        paragraphs: ["It is possible but extremely unlikely. You would need to create about 2.7 × 10^18 random UUIDs to reach a 50% chance of one repeat. In practice, repeats come from bugs, such as copied records or a poor random generator."],
      },
      {
        h2: "Using UUIDs in a project",
        list: [
          "<strong>Store them in a UUID or 16-byte type.</strong> Text takes 36 bytes and makes indexes larger.",
          "<strong>Random keys are out of order.</strong> In a very large table this can slow down inserts. Version 7 avoids the problem.",
          "<strong>Compare without case.</strong> Output is in lowercase, but uppercase means the same value.",
          "<strong>Do not use an ID as a password.</strong> IDs appear in links and logs. Check permissions on the server as well.",
        ],
      },
    ],
    faqs: [
      { q: "Is a GUID different from a UUID?", a: "GUID is Microsoft's name for the same kind of identifier. Some Microsoft tools show it in uppercase or inside braces." },
      { q: "How many can I create at once?", a: "Up to 50. Each one appears on its own line, so you can copy the whole list into a spreadsheet or a script." },
    ],
  },
  "waist-to-hip-ratio-calculator.html": {
    meta: { directAnswer: "Waist-to-hip ratio = waist ÷ hip. A waist of 85 cm and a hip of 100 cm gives 0.85. The WHO links higher health risk to 0.90 or more in men and 0.85 or more in women." },
    sections: [
      {
        h2: "The bands on this page",
        table: { headers: ["Result", "Men", "Women"], rows: [["Lower", "Below 0.90", "Below 0.80"], ["Moderate", "0.90 to 0.99", "0.80 to 0.84"], ["Higher", "1.00 or more", "0.85 or more"]] },
        paragraphs: ["The World Health Organization uses one limit for each sex: 0.90 for men and 0.85 for women. For men, the Moderate band here is therefore already at or above the WHO limit."],
      },
      {
        h2: "How to measure",
        list: [
          "<strong>Waist:</strong> halfway between the lowest rib and the top of the hip bone, at the end of a normal breath out.",
          "<strong>Hip:</strong> around the widest part of the buttocks.",
          "Stand with your feet together and keep the tape level. It should touch the skin without pressing into it.",
          "Measure twice. If the results differ by more than 1 cm, measure again.",
        ],
      },
      {
        h2: "What the ratio tells you",
        paragraphs: [
          "Fat around the organs in the belly is more closely linked to heart disease and type 2 diabetes than fat on the hips and thighs. The ratio shows where fat is stored, which BMI cannot do.",
          "It does not show how much fat you have. A slim person and a heavy person can have the same ratio. If you lose weight evenly from waist and hips, the ratio may hardly change, although your health can improve. Follow the waist measurement as well.",
        ],
      },
    ],
    faqs: [
      { q: "Can I enter inches?", a: "Yes, if both numbers are in inches. The ratio has no unit." },
      { q: "Is the result useful during pregnancy or for children?", a: "No. The limits are for adults who are not pregnant. If your result worries you, discuss it with a clinician together with blood pressure and blood tests." },
    ],
  },
  "wallpaper-calculator.html": {
    meta: { directAnswer: `Rolls = (wall area + waste) ÷ coverage of one roll, rounded up. For 400 sq ft with 10% waste and 28 sq ft per roll, order ${rolls(400, 28, 10)} single rolls.` },
    sections: [
      {
        h2: "Rolls for common wall areas",
        table: { headers: ["Wall area", "28 sq ft roll", "56 sq ft roll", "57 sq ft roll (Europe)"], rows: [100, 200, 300, 400, 500].map((a) => [`${a} sq ft`, ...[28, 56, 57].map((c) => String(rolls(a, c, 10)))]) },
        paragraphs: ["All values include 10% waste. American wallpaper is often priced by the single roll but sold as a double roll of about 56 sq ft. A standard European roll is 0.53 × 10.05 m, which is about 57 sq ft."],
      },
      {
        h2: "Pattern repeat changes the waste",
        list: [
          "<strong>Plain or random match:</strong> 10% is usually enough.",
          "<strong>Straight match with a small repeat:</strong> use 15%.",
          "<strong>Large repeat or drop match:</strong> use 20% to 25%, because each strip must be cut longer to align the pattern.",
        ],
      },
      {
        h2: "Check the result by counting strips",
        paragraphs: [
          "The area method can be too low for high walls. A 33 ft roll gives four strips of 8 ft. With a 9 ft wall it gives only three strips, and the rest is waste.",
          "To check, divide the total wall length by the width of the paper to get the number of strips. Then divide by the strips you get from one roll. Use the larger of the two answers.",
        ],
      },
      {
        h2: "Ordering",
        paragraphs: ["Buy all rolls at once and check that the batch number is the same on each label. Colors can differ between batches. Keep one spare roll for repairs."],
      },
    ],
    faqs: [
      { q: "Should I subtract doors and windows?", a: "Subtract large openings only. Small windows save little paper, because the strips above and below still have to match." },
      { q: "How do I get the wall area?", a: "Add the lengths of all walls and multiply by the ceiling height. A 12 × 13 ft room with an 8 ft ceiling has 400 sq ft of wall." },
    ],
  },
  "water-intake-calculator.html": {
    meta: { directAnswer: `This tool estimates 33 ml of water per kg of body weight. At 70 kg that is about ${f(70 * 33)} ml, or ${f((70 * 33) / 29.5735)} fl oz, a day.` },
    sections: [
      {
        h2: "Daily estimate by body weight",
        table: { headers: ["Weight", "Milliliters", "US fl oz", "Cups (8 fl oz)"], rows: [45, 50, 60, 70, 80, 90, 100].map((k) => [`${k} kg`, f(k * 33), f((k * 33) / 29.5735), f((k * 33) / 29.5735 / 8, 1)]) },
      },
      {
        h2: "Food and other drinks count too",
        paragraphs: [
          "US guidance gives a total of about 3.7 liters a day for men and 2.7 liters for women. This total includes the water in food, which provides about one fifth. European guidance is lower: 2.5 liters for men and 2.0 liters for women in total.",
          "Tea, coffee, milk and soup add to your intake. The result is a general guide and not a minimum that you must drink as plain water.",
        ],
      },
      {
        h2: "When needs change",
        list: [
          "<strong>More:</strong> hot weather, long exercise, fever, vomiting or diarrhea, and breastfeeding.",
          "<strong>Less:</strong> some people with heart failure, kidney disease or low sodium must limit fluids. Follow the amount given by your clinician, not this tool.",
        ],
        paragraphs: ["Thirst and urine color are practical signs. Pale yellow usually means that you drink enough. Dark yellow suggests that you need more. Some vitamins and medicines also change the color."],
      },
    ],
    faqs: [
      { q: "Can you drink too much water?", a: "Yes. Drinking a very large amount in a short time can lower blood sodium to a dangerous level. Spread your drinks through the day, and take care during long endurance events." },
      { q: "How do I enter my weight in pounds?", a: "Divide pounds by 2.205. For example, 154 lb is about 70 kg." },
    ],
  },
  "youtube-description-counter.html": {
    meta: { directAnswer: "A YouTube video description can have up to 5,000 characters, which is about 800 words of English. Viewers see only the first lines before they select more." },
    sections: [
      {
        h2: "A practical order for the description",
        table: { headers: ["Position", "Content", "Reason"], rows: [["First 100 to 150 characters", "What the video covers, in plain words", "This part can appear in search results and is visible before the viewer opens the text"], ["Next", "The main link, if you have one", "Viewers who open the text see it at once"], ["Middle", "A short summary and chapters", "Helps viewers jump to the right place"], ["End", "Credits, equipment, social links, hashtags", "Useful, but not needed by most viewers"]] },
      },
      {
        h2: "Chapters use characters too",
        paragraphs: ["Chapters are timestamps in the description. YouTube shows them on the progress bar when these rules are met:"],
        list: [
          "The first timestamp is 00:00.",
          "There are at least three timestamps, in rising order.",
          "Each chapter lasts at least 10 seconds.",
        ],
      },
      {
        h2: "Before you paste the text",
        list: [
          "<strong>Angle brackets:</strong> YouTube does not accept the characters &lt; and &gt; in a description.",
          "<strong>Hashtags:</strong> if there are more than 60, YouTube ignores all of them. A few are enough.",
          "<strong>Repeated blocks:</strong> the same long text under every video tells viewers nothing about this one. Keep the shared part short.",
          "<strong>Keyword lists:</strong> long lists of unrelated words break YouTube's rules on misleading metadata.",
        ],
      },
    ],
    faqs: [
      { q: "Do links and line breaks count?", a: "Yes. Every character counts, including line breaks and the full length of each web address." },
      { q: "Is a longer description better?", a: "Not by itself. Two or three clear paragraphs that describe the video are more useful than 5,000 characters of repeated keywords." },
    ],
  },
  "youtube-title-character-counter.html": {
    meta: { directAnswer: "YouTube titles can have up to 100 characters. Titles of about 60 to 70 characters or less are more likely to be shown in full." },
    sections: [
      {
        h2: "What Good and Long mean here",
        table: { headers: ["Characters", "Tool shows", "What happens"], rows: [["1 to 70", "Good", "Usually shown in full or with a small cut"], ["71 to 100", "Long", "Allowed, but often cut on phones and in suggestions"], ["More than 100", "Long", "YouTube does not accept it"]] },
        paragraphs: ["The visible length depends on the device and on the width of the letters. A title in capitals takes more space than the same title in small letters."],
      },
      {
        h2: "Put the subject first",
        paragraphs: ["A viewer often reads only the first few words beside the thumbnail. Compare these two titles for the same video:"],
        list: [
          `<strong>Weak:</strong> I finally tried it and you will not believe what happened to my old sink (${"I finally tried it and you will not believe what happened to my old sink".length} characters)`,
          `<strong>Better:</strong> Fix a Leaking Kitchen Tap in 10 Minutes (${"Fix a Leaking Kitchen Tap in 10 Minutes".length} characters)`,
        ],
      },
      {
        h2: "Small checks before publishing",
        list: [
          "Let the title and the thumbnail share the work. Do not write the same words in both.",
          "Place the channel name, series name or episode number at the end.",
          "Promise only what the video shows. Viewers who leave early are a bad sign for recommendations.",
          "Use a year only if you plan to update the video or the title.",
        ],
      },
    ],
    faqs: [
      { q: "Can I change a title after publishing?", a: "Yes, in YouTube Studio at any time. The video keeps its address, views and comments. Note the date of the change so you can compare the click rate before and after." },
      { q: "Do emoji count as one character?", a: "Not in this counter. Most emoji count as two, and some family or flag emoji count as four or more." },
    ],
  },
};
