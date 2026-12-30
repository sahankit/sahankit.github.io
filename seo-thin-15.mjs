/** More depth for short tool pages. Tables run the same rules as the tools they describe. */
const f = (x, d = 0) => x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (x) => `$${f(x)}`;
const inrFmt = (x) => `₹${x.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(x) ? 0 : 2, maximumFractionDigits: 2 })}`;
const code = (s) => `<code>${s}</code>`;
const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const rot = (s) => s.replace(/[a-zA-Z]/g, (c) => { const b = c <= "Z" ? 65 : 97; return String.fromCharCode(((c.charCodeAt(0) - b + 13) % 26) + b); });

const caseParts = (s) => (/\s/.test(s) ? s : s.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2").replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")).replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, " ");
const joinCase = (s, sep) => caseParts(s.trim()).split(/[\s_-]+/).filter(Boolean).map((w) => w.toLowerCase()).join(sep);
const kebab = (s) => joinCase(s, "-");
const snake = (s) => joinCase(s, "_");
const slug = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 80).replace(/-+$/, "");

const day = (iso) => new Date(`${iso}T12:00:00Z`);
const plus = (d, k) => new Date(d.getTime() + k * 86400000);
const gap = (a, b) => Math.round((day(b) - day(a)) / 86400000);
const longDate = (d) => d.toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" });
const weekdays = (a, b) => { let c = 0; for (let d = day(a); d <= day(b); d = plus(d, 1)) if (d.getUTCDay() % 6) c++; return c; };
const nthWorkDay = (a, k) => { let d = day(a); let c = 0; for (;;) { if (d.getUTCDay() % 6 && ++c === k) return d; d = plus(d, 1); } };

/* English number words, same output as the converter */
const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const under1000 = (n) => (n < 20 ? ones[n] : n < 100 ? tens[Math.floor(n / 10)] + (n % 10 ? `-${ones[n % 10]}` : "") : `${under1000(Math.floor(n / 100))} hundred${n % 100 ? ` ${under1000(n % 100)}` : ""}`);
const enWords = (n) => { const out = []; for (let i = 0, r = n; r; i++, r = Math.floor(r / 1000)) if (r % 1000) out.unshift(under1000(r % 1000) + ["", " thousand", " million", " billion"][i]); return out.join(" ") || "zero"; };

/* Rupee words, same output as the converter */
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const two = (n) => (n < 20 ? cap(ones[n]) : cap(tens[Math.floor(n / 10)]) + (n % 10 ? ` ${cap(ones[n % 10])}` : ""));
const inBelow = (n) => { let s = ""; for (const [v, l] of [[1e7, "Crore"], [1e5, "Lakh"], [1000, "Thousand"], [100, "Hundred"]]) { const q = Math.floor(n / v); if (q) s += `${inBelow(q)} ${l} `; n %= v; } return (s + two(n)).trim(); };
const inrWords = (x) => { const t = Math.round(x * 100); const ru = Math.floor(t / 100); const pa = t % 100; return `${ru ? inBelow(ru) : "Zero"}${ru === 1 ? " Rupee" : " Rupees"}${pa ? ` and ${two(pa)} Paise` : ""} Only`; };

const roman = (n) => { let s = ""; for (const [v, y] of [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]) while (n >= v) { s += y; n -= v; } return s; };

const ipStr = (n) => [24, 16, 8, 0].map((k) => (n >>> k) & 255).join(".");
const ipNum = (s) => s.split(".").reduce((t, x) => t * 256 + Number(x), 0);
const maskOf = (p) => (0xffffffff << (32 - p)) >>> 0;
const netOf = (ip, p) => ipStr((ipNum(ip) & maskOf(p)) >>> 0);
const prefixFor = (hosts) => { let p = 30; while (2 ** (32 - p) - 2 < hosts) p--; return p; };

const xmlEl = (k, v) => {
  if (Array.isArray(v)) return v.map((x) => xmlEl(k, x)).join("");
  const t = String(k).replace(/[^\p{L}\p{N}_.-]/gu, "_").replace(/^(?![\p{L}_])/u, "_");
  return `<${t}>${v && typeof v === "object" ? Object.entries(v).map(([a, b]) => xmlEl(a, b)).join("") : String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;")}</${t}>`;
};
const toXml = (json) => { const o = JSON.parse(json); const x = xmlEl("root", Array.isArray(o) ? { item: o } : o); return x.slice(6, -7); };
const orderJson = '{"order":{"no":"A-17","lines":[{"sku":"PEN","qty":3},{"sku":"PAD","qty":1}]}}';

const payment = (loan, rate, months) => { const r = rate / 1200; return (loan * r) / (1 - (1 + r) ** -months); };
const cupMl = 236.588;
const tbspMl = 14.787;
const clock = (sec) => { const s = Math.round(sec); const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const r = String(s % 60).padStart(2, "0"); return h ? `${h}:${String(m).padStart(2, "0")}:${r}` : `${m}:${r}`; };
const MI = 1.609344;

const ibanOk = (raw) => { const s = raw.replace(/\s/g, "").toUpperCase(); if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s)) return "Invalid format"; let r = 0; for (const c of s.slice(4) + s.slice(0, 4)) for (const d of String(parseInt(c, 36))) r = (r * 10 + Number(d)) % 97; return r === 1 ? "Valid" : "Checksum failed"; };

const score = (s) => (s.length < 8 ? 0 : [s.length >= 12, /[a-z]/.test(s) && /[A-Z]/.test(s), /\d/.test(s), /[^A-Za-z0-9]/.test(s)].filter(Boolean).length);
const ratings = ["Weak", "Fair", "Good", "Strong", "Very strong"];
const crackTime = (combos) => { const s = combos / 2 / 1e10; const y = s / 31557600; return y >= 1e6 ? `About ${f(Number((y / 1e6).toPrecision(2)))} million years` : y >= 1 ? `About ${f(Number(y.toPrecision(2)))} years` : s >= 86400 ? `About ${f(s / 86400, 1)} days` : s >= 7200 ? `About ${f(s / 3600)} hours` : s >= 60 ? `About ${f(s / 60)} minutes` : `About ${f(s)} seconds`; };

const retained = (rate, months) => (1 - rate) ** months;
const ttCaption = [["Opening", "One-pan lentil soup in 25 minutes, no blender needed."], ["Details", "\n\nYou need red lentils, one onion, two carrots, cumin and a lemon. Fry the onion first, then add everything else."], ["Question", "\n\nWhat should I cook next?"], ["Hashtags", "\n\n#lentilsoup #onepanmeal #weeknightdinner"]];
const ttTotal = ttCaption.reduce((t, [, s]) => t + s.length, 0);
const ytLink = "https://example.com/camera-guide";
const ytLong = `${ytLink}?utm_source=youtube&utm_medium=video&utm_campaign=camera-guide`;
const ytBlock = "00:00 What you need\n01:20 Mount the lens\n03:45 Set the exposure\n07:10 First test shots";
const ebayTitles = [
  ["Phone", "Apple iPhone 13 128GB Blue Unlocked Smartphone A2633 Good Condition"],
  ["Clothing", "Levis 501 Jeans Mens W34 L32 Dark Blue Straight Leg Button Fly"],
  ["Car part", "Front Brake Pads Set for Toyota Corolla 2014-2018 Ceramic New"],
  ["Book", "The Hobbit J.R.R. Tolkien Paperback Illustrated Edition Very Good"],
];
const ebayShort = [["New With Tags", "NWT"], ["Extra Large", "XL"], ["128 Gigabytes", "128GB"], ["Stainless Steel", "SS"], ["Pack of 6", "6 Pack"]];
const lunch = [["Homework", 91, 20], ["Midterm", 84, 30], ["Final exam", null, 50]];
const soFar = (lunch[0][1] * 20 + lunch[1][1] * 30) / 50;
const needFinal = (goal) => (goal * 100 - lunch[0][1] * 20 - lunch[1][1] * 30) / 50;
const xmlIn = '<order id="7"><buyer>Mia</buyer><paid/></order>';
const xmlOut = '<order id="7">\n  <buyer>Mia</buyer>\n  <paid/>\n</order>';

export const thinPageDepth15 = {
  "rot13-encoder.html": {
    sections: [
      { h2: "How to recognize ROT13 text", table: { headers: ["You see", "It means", "Why it helps"], rows: ["the", "and", "you", "that", "is", "a"].map((w, i) => [rot(w), w, ["The most common English word", "Look for it in the middle of sentences", "Common in messages and hints", "Starts and ends with the same letter", "One of the most common two-letter words", "A single letter standing alone"][i]]) }, paragraphs: ["If normal punctuation, spaces and numbers surround unreadable words, ROT13 is a good first guess. The letter e becomes r, so an English text in ROT13 is usually full of the letter r. If the result is still unreadable, the text probably uses another shift or another cipher."] },
      { h2: "Words that turn into other words", table: { headers: ["Word", "ROT13"], rows: ["green", "envy", "fur", "be", "ant"].map((w) => [w, rot(w)]) }, paragraphs: ["A few words become other real words. Such pairs are fun for puzzles, but they can also trick you. A decoded word that looks real is not proof. Decode the whole sentence before you decide."] },
      { h2: "ROT13 without this page", paragraphs: [`On Linux or a Mac, type <code>echo "Hello" | tr 'A-Za-z' 'N-ZA-Mn-za-m'</code> in the terminal. In Python, use <code>codecs.encode("Hello", "rot13")</code> after <code>import codecs</code>. Both print ${rot("Hello")}.`] },
    ],
    faqs: [{ q: "How do I hide the numbers too?", a: `ROT13 leaves digits readable, so "Room 204" becomes "${rot("Room 204")}". Write numbers as words first: "two zero four" becomes "${rot("two zero four")}". A variant called ROT5 shifts digits by five places, but this tool does not include it.` }],
  },
  "weighted-average-calculator.html": {
    sections: [
      { h2: "What do I need on the last exam?", table: { headers: ["Course goal", "Score needed on the final"], rows: [80, 85, 90, 93].map((g) => [String(g), f(needFinal(g), 1)]) }, paragraphs: [`Say homework counts 20 and you have 91, the midterm counts 30 and you have 84, and the final counts 50. Multiply the goal by 100, subtract the points you already have (${f(91 * 20 + 84 * 30)}), and divide by 50. A result above 100 means the goal is out of reach without extra credit. The <a href="/final-grade-calculator/">final grade calculator</a> does the same with fewer steps.`] },
      { h2: "When some scores are still missing", paragraphs: [`Enter only the parts that are graded. With homework and midterm alone, the tool divides by a weight of 50 and shows ${f(soFar, 2)}. That is your average so far.`, `If you add the final with a score of 0 and a weight of 50, the result falls to ${f((91 * 20 + 84 * 30) / 100, 2)}. A zero is a real score. A row with a weight of 0 has no effect, so set the weight to 0 for anything you want to ignore.`] },
      { h2: "Using it for numbers that are not grades", table: { headers: ["Purchase", "Price as score", "Quantity as weight"], rows: [["January", "12", "50"], ["March", "15", "30"], ["June", "10", "20"], ["Average price paid", f((12 * 50 + 15 * 30 + 10 * 20) / 100, 2), "100"]] }, paragraphs: ["The tool always prints a % sign after the result. For prices, credits or ratings, ignore the sign and read only the number."] },
    ],
  },
  "cooking-converter.html": {
    sections: [
      { h2: "Milliliters in a recipe, but only cups in the drawer", table: { headers: ["Recipe says", "US cups", "Tablespoons", "Measure it like this"], rows: [[50, "3 tablespoons plus 1 teaspoon"], [100, "1/3 cup plus 1 1/2 tablespoons"], [150, "2/3 cup, minus 1 1/2 teaspoons"], [200, "3/4 cup plus 1 1/2 tablespoons"], [250, "1 cup plus 1 tablespoon"], [500, "2 cups plus 2 tablespoons"]].map(([ml, how]) => [`${ml} ml`, f(ml / cupMl, 2), f(ml / tbspMl, 1), how]) }, paragraphs: ["The last column is rounded to spoons you own. The error is about one teaspoon at most, which is fine for milk, stock or oil."] },
      { h2: "Changing the number of servings", paragraphs: [`Divide the servings you want by the servings in the recipe. For 6 people from a recipe for 4, the factor is ${6 / 4}. Multiply each amount and convert the odd results here: 3/4 cup × 1.5 = ${0.75 * 1.5} cups, which is 1 cup plus 2 tablespoons.`, "Going down works the same way. Half of 1/4 cup is 2 tablespoons, and half of 1 tablespoon is 1 1/2 teaspoons.", "Do not scale the cooking time by the same factor. A deeper pan needs more time, but not twice as much. Check the food earlier than you expect."] },
      { h2: "Reading the decimal result", list: [`0.25 of a cup is ${f((0.25 * cupMl) / tbspMl)} tablespoons. If a cup result ends in strange decimals, change To into Tablespoon and convert again.`, "0.5 of a teaspoon is a normal spoon size. 0.3 is a little more than a quarter teaspoon.", "Three decimals are more exact than any kitchen spoon. Round to the nearest quarter."] },
    ],
  },
  "decimal-to-percent-converter.html": {
    sections: [
      { h2: "Two changes in a row do not simply add up", table: { headers: ["Changes", "Multiply the decimals", "Total change"], rows: [["20% off, then 10% off", 0.8, 0.9], ["10% up, then 10% down", 1.1, 0.9], ["5% up, then 5% up", 1.05, 1.05], ["50% down, then 50% up", 0.5, 1.5]].map(([t, a, b]) => [t, `${a} × ${b} = ${Number((a * b).toFixed(4))}`, `${Number(((a * b - 1) * 100).toFixed(2))}%`.replace("-", "−")]) }, paragraphs: ["Turn each change into a multiplier, multiply them, subtract 1, and enter that decimal above. An extra 10% off a sale price is therefore less than 10% of the first price."] },
      { h2: "Percent or percentage points?", paragraphs: ["A rate that moves from 0.04 to 0.05 rises by 0.01. That is one percentage point. Compared with the old rate, however, it is 0.01 ÷ 0.04 = 0.25, a rise of 25%. Both statements are true. News reports sometimes choose the one that sounds bigger, so look for the word points."] },
      { h2: "Decimals from other tools", list: ["<strong>Spreadsheet statistics:</strong> a correlation of 0.62 is not 62% of anything. Do not convert it.", "<strong>Probability:</strong> 0.05 is a 5% chance, or 1 in 20.", "<strong>Scores:</strong> 34 correct answers out of 40 is 0.85, so 85%.", `<strong>Tiny shares:</strong> below 0.0000005 the percent field shows 0.0000, because it keeps four decimals. Move the point yourself.`] },
    ],
    faqs: [{ q: "Can the decimal be negative?", a: "Yes. −0.08 becomes −8%. It normally describes a loss or a fall. The minus sign stays in both directions." }],
  },
  "tiktok-caption-counter.html": {
    sections: [
      { h2: "A finished caption, counted part by part", table: { headers: ["Part", "Text", "Characters"], rows: [...ttCaption.map(([p, s]) => [p, s.trim(), String(s.length)]), ["Total", "", String(ttTotal)]] }, paragraphs: [`From the second part on, the numbers include two line breaks, because an empty line between parts costs two characters. The whole caption leaves ${f(2200 - ttTotal)} free. Most cooking, travel or repair videos need no more than this.`] },
      { h2: "Emoji cost more than one", table: { headers: ["Symbol", "Characters in this counter"], rows: [["🔥", "🔥".length], ["👍🏽 (with skin tone)", "👍🏽".length], ["🇮🇳 (flag)", "🇮🇳".length], ["👨‍👩‍👧 (family)", "👨‍👩‍👧".length]].map(([a, b]) => [a, String(b)]) }, paragraphs: ["Many emoji are built from several parts, and each part counts. The app may count them in another way. The difference matters only if you are within a few characters of the limit."] },
      { h2: "Plan a caption in two languages", paragraphs: ["If your viewers speak two languages, write the shorter version of each. Put the language most viewers read first, because only the start is visible. Paste one half, note the number, then paste the other. Keep the hashtags once at the end and do not repeat them for each language.", "For a series, save the fixed part, such as Part 3 of 5, in a note. Count it once and you know how much room each new episode has."] },
    ],
  },
  "guitar-tuner.html": {
    sections: [
      { h2: "Notes for the other instruments in the list", table: { headers: ["Choice", "Strings", "Frequencies at A4 = 440"], rows: [["Drop D guitar, lowest string", [38]], ["Bass", [28, 33, 38, 43]], ["Ukulele", [67, 60, 64, 69]], ["Violin", [55, 62, 69, 76]]].map(([t, l]) => [t, l.map((m) => ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"][m % 12] + (Math.floor(m / 12) - 1)).join(", "), `${l.map((m) => f(440 * 2 ** ((m - 69) / 12), 1)).join(", ")} Hz`]) }, paragraphs: ["The ukulele starts with a high G. Its first string in the list is higher than the next one, and that is correct."] },
      { h2: "Half a step down", paragraphs: [`Many songs use a guitar tuned one semitone lower (E♭ A♭ D♭ G♭ B♭ E♭). The list has no entry for it, but you can set the reference pitch to 415 Hz. One semitone below 440 is ${f(440 * 2 ** (-1 / 12), 1)} Hz, so the difference is about ${f(Math.abs(1200 * Math.log2(415 / (440 * 2 ** (-1 / 12)))), 1)} cents, too little to hear. The tuner then still shows E A D G B E. Set it back to 440 afterwards.`] },
      { h2: "When the needle behaves strangely", list: ["<strong>The wrong string lights up:</strong> the tuner picks the nearest target. After a string change, a new string can be so low that it is closer to its neighbor. Use chromatic mode until it is near the right note.", "<strong>The needle jumps:</strong> mute the other strings with your hand. They ring along.", "<strong>In tune alone, wrong in a chord:</strong> press less hard, or have the bridge checked. Old strings also cause this.", "<strong>Out of tune again after a minute:</strong> pull new strings gently away from the neck, then tune once more."] },
    ],
  },
  "kebab-case-converter.html": {
    sections: [
      { h2: "Kebab case or slug generator?", table: { headers: ["Input", "This converter", "Slug generator"], rows: ["Crème brûlée recipe", "backgroundColor", "50% off: Summer Sale", "नमस्ते दुनिया"].map((s) => [s, kebab(s), slug(s) || "(empty)"]) }, paragraphs: ["The <a href=\"/slug-generator/\">slug generator</a> keeps only plain letters and digits and stops at 80 characters, which suits blog addresses. This converter splits code names and keeps every alphabet, which suits class names and file names."] },
      { h2: "File names: handle the ending separately", paragraphs: [`A dot counts as a gap here. ${code("Team Photo (Final).JPG")} becomes ${code(kebab("Team Photo (Final).JPG"))}, and the file no longer has an extension. Convert only the part before the last dot, then add ${code(".jpg")} by hand: ${code(`${kebab("Team Photo (Final)")}.jpg`)}.`, "For photos and reports, start with the date as year, month and day, for example <code>2026-04-03-roof-repair.jpg</code>. A folder sorted by name is then also sorted by time. Keep one pattern for the whole folder, because a mix of day first and year first cannot be sorted."] },
      { h2: "How the hyphenated name returns in JavaScript", table: { headers: ["In HTML or CSS", "In JavaScript"], rows: [["font-size", "element.style.fontSize"], ["border-top-width", "element.style.borderTopWidth"], ["data-item-price", "element.dataset.itemPrice"], ["class=\"nav-link\"", "element.classList.contains(\"nav-link\")"]].map((r) => r.map(code)) }, paragraphs: ["Style properties and data attributes switch to camelCase. Class names do not. If a script finds nothing, compare the two spellings first."] },
    ],
  },
  "snake-case-converter.html": {
    sections: [
      { h2: "Watch for two headers with the same result", table: { headers: ["Header in the sheet", "Converted", "Better name"], rows: [["Price ($)", "price_usd"], ["Price (€)", "price_eur"], ["Growth %", "growth_pct"], ["Growth #", "growth_count"]].map(([a, b]) => [a, snake(a), b]) }, paragraphs: ["Symbols vanish, so different columns can end up with one name. Many import tools then stop, or one column replaces the other. Before you convert, replace the symbol with a word. Do the same with a plus or minus sign that carries meaning."] },
      { h2: "Going back to camelCase is not always exact", table: { headers: ["Start", "snake_case", "Back to camelCase"], rows: ["userId", "userID", "XMLParser", "htmlToPDF"].map((s) => [s, snake(s), snake(s).replace(/_(\p{L})/gu, (_, c) => c.toUpperCase())]) }, paragraphs: ["Short forms in capitals lose their capitals. This matters when a program written in Python sends data to one written in JavaScript. Agree on one spelling, such as userId, on both sides."] },
      { h2: "Good names after the conversion", list: ["Add the unit: <code>weight_kg</code> says more than <code>weight</code>.", "Start yes or no fields with a verb: <code>is_active</code>, <code>has_paid</code>.", "End dates and times in a fixed way, such as <code>created_at</code> for a time and <code>birth_date</code> for a day.", "Avoid words with a special meaning in SQL, such as <code>order</code>, <code>group</code> and <code>user</code>. Write <code>customer_order</code> instead."] },
    ],
  },
  "paragraph-counter.html": {
    sections: [
      { h2: "When the number is much too low", paragraphs: ["One single blank line changes the method for the whole text. Imagine a title, a blank line, and then six paragraphs with only one line break between them. The counter finds the blank line, splits there, and reports 2 instead of 7.", "To check, look at the box. If some paragraphs touch and others have space between them, the breaks are mixed. Remove the blank line below the title, or add one between all paragraphs. Then the count is right."] },
      { h2: "Read the two numbers together", table: { headers: ["Words", "Paragraphs", "Average", "What it suggests"], rows: [[900, 3, "Blocks are long. Look for hidden topic changes."], [900, 7, "Normal for an essay."], [900, 15, "Good for a web article, short for an essay."], [900, 30, "Close to one sentence each. The text may feel like a list."]].map(([w, p, t]) => [f(w), String(p), `${Math.round(w / p)} words`, t]) }, paragraphs: ["Divide the words by the paragraphs to get the average. An average hides extremes, so also paste your longest paragraph alone and look at its word count."] },
      { h2: "Special kinds of text", list: ["<strong>Dialogue:</strong> each new speaker starts a new paragraph, so stories have far more paragraphs than essays of the same length.", "<strong>Poems:</strong> with blank lines between stanzas, the result is the number of stanzas.", "<strong>Email replies:</strong> greeting, closing and signature each count. Paste only the message.", "<strong>Quotes:</strong> a long quote set apart from the text counts as its own paragraph."] },
    ],
  },
  "work-days.html": {
    sections: [
      { h2: "Work days by quarter and year", table: { headers: ["Year", "Jan to Mar", "Apr to Jun", "Jul to Sep", "Oct to Dec", "Year"], rows: [2026, 2027, 2028, 2029].map((y) => [String(y), ...[["01-01", "03-31"], ["04-01", "06-30"], ["07-01", "09-30"], ["10-01", "12-31"], ["01-01", "12-31"]].map(([a, b]) => String(weekdays(`${y}-${a}`, `${y}-${b}`)))]) }, paragraphs: ["These are weekdays before holidays. A quarter with one or two extra days can explain part of a difference in sales or output."] },
      { h2: "From hours of work to an end date", table: { headers: ["Job", "Work days at 6 focused hours", "Last day, starting Monday, January 4, 2027"], rows: [30, 60, 120, 240].map((h) => [`${h} hours`, String(h / 6), longDate(nthWorkDay("2027-01-04", h / 6))]) }, paragraphs: ["Meetings and messages take part of the day, so six hours on the task is a more careful plan than eight. To test an end date, enter it above and change it until the count fits. Then add one day for every holiday in between."] },
      { h2: "Pay for part of a month", paragraphs: [`Someone starts on Monday, March 15, 2027 with a salary of 4,600 a month. From March 15 to March 31 there are ${weekdays("2027-03-15", "2027-03-31")} weekdays, and the full month has ${weekdays("2027-03-01", "2027-03-31")}. One common method pays 4,600 × ${weekdays("2027-03-15", "2027-03-31")} ÷ ${weekdays("2027-03-01", "2027-03-31")} = ${f((4600 * weekdays("2027-03-15", "2027-03-31")) / weekdays("2027-03-01", "2027-03-31"))}.`, "Other employers divide by calendar days or by a fixed number such as 26 or 30. Ask payroll which rule your contract uses before you compare."] },
    ],
  },
  "webp-to-png-converter.html": {
    sections: [
      { h2: "How large can the PNG become?", table: { headers: ["Picture", "Pixels", "Raw data, 4 bytes per pixel"], rows: [["Small icon", 256, 256], ["Web banner", 1200, 630], ["Full HD screenshot", 1920, 1080], ["12 megapixel photo", 4000, 3000]].map(([t, w, h]) => [t, `${f(w)} × ${f(h)}`, w * h * 4 < 1e6 ? `${f((w * h * 4) / 1000)} KB` : `${f((w * h * 4) / 1e6, 1)} MB`]) }, paragraphs: ["Every pixel needs up to four bytes before packing. PNG packs this raw data without loss. Flat areas, such as a logo or a page with text, shrink to a small part of it. Grass, skin and noise hardly repeat, so a photo stays much closer to the raw size."] },
      { h2: "If the conversion does not work", list: ["<strong>The button stays gray:</strong> no file is chosen yet.", "<strong>\"Could not read this image\":</strong> the file is damaged, or it is not a picture at all. Open it in a browser tab to check.", "<strong>Your file cannot be selected:</strong> the window shows only WebP files. The picture may already be a JPG or PNG.", "<strong>A very large picture gives no download:</strong> the browser may have run out of memory. Close other tabs or use a computer instead of a phone."] },
      { h2: "Check the result before you use it", paragraphs: ["The message under the button shows the width and height. For print at 300 dots per inch, divide the pixels by 300. A picture 1,200 pixels wide prints sharply at 4 inches, or about 10 cm.", "To test transparency, place the PNG on a colored slide or page. A white box around the subject means that the WebP already had a white background. No converter can remove it.", "The new file has the same name with the ending .png, so it does not replace your original."] },
    ],
    faqs: [{ q: "Can I convert several files at once?", a: "No. The tool takes one picture at a time. Choose the next file after the first download." }],
  },
  "youtube-description-counter.html": {
    sections: [
      { h2: "What each block costs", table: { headers: ["Block", "Characters", "Share of 5,000"], rows: [["Short web address", ytLink.length], ["The same address with campaign tags", ytLong.length], ["Four chapters with titles", ytBlock.length], ["Three hashtags, such as #camera #photography #beginners", "#camera #photography #beginners".length], ["Two paragraphs of 80 words", 160 * 6]].map(([t, c]) => [t, f(c), `${f((c / 5000) * 100, 1)}%`]) }, paragraphs: ["The paragraphs are counted at six characters a word, with the space. Long tracking addresses are often the hidden reason for a full description. Ten of them use more room than the whole summary."] },
      { h2: "Write chapter titles that help", paragraphs: ["Give each chapter the name of a result or a step, not a joke only you understand. \"03:45 Set the exposure\" tells a viewer where to jump. \"03:45 Now it gets serious\" does not.", "In a video longer than an hour, write the time as 1:02:30. Put every chapter on its own line, with the time first. If the marks do not appear on the progress bar, look for a missing 00:00 or two times in the wrong order."] },
      { h2: "Make one template for the channel", list: ["Paste only the fixed part here: social links, equipment and contact.", "Note the number. If it is 1,400, every video has 3,600 left for its own text.", "Put the fixed part at the bottom, so it never pushes the summary down.", "Read the template twice a year. Dead links and old discount codes stay there for a long time."] },
    ],
  },
  "english-number-to-words.html": {
    sections: [
      { h2: "Numbers that are often written wrongly", table: { headers: ["Number", "Correct words", "Common mistake"], rows: [[40, "fourty"], [14, "forteen"], [90, "ninty"], [105, "one hundred five zero"], [1015, "one thousand fifteen hundred"], [100001, "one hundred thousand and first"]].map(([n, m]) => [f(n), enWords(n), m]) }, paragraphs: ["There is a u in four and fourteen, but not in forty. Skip a zero inside the number when you write it in words. It has no word of its own."] },
      { h2: "Years, phone numbers and prices are read differently", list: [`<strong>Years:</strong> the converter turns 1998 into "${enWords(1998)}". A person says "nineteen ninety-eight".`, `<strong>Hundreds:</strong> 1,200 becomes "${enWords(1200)}". In speech, "twelve hundred" is also common in the US.`, "<strong>Phone, room and card numbers:</strong> read them digit by digit. Do not convert them.", `<strong>Dates and ranks:</strong> 21 becomes "twenty-one", but the 21st is "twenty-first". Change the last word yourself.`] },
      { h2: "Words or figures in a text?", table: { headers: ["Place", "Usual choice"], rows: [["Start of a sentence", "Words, or change the sentence order"], ["Small numbers in an essay", "Words, often up to nine or up to one hundred, depending on the style guide"], ["Measurements and percentages", "Figures: 5 kg, 12%"], ["Contracts", "Both: thirty (30) days"]] }, paragraphs: ["In a contract, paste the words from this page and then compare them with the figure once more. A missing thousand is easy to overlook in a long line."] },
    ],
  },
  "ebay-title-character-counter.html": {
    sections: [
      { h2: "Title patterns for four kinds of item", table: { headers: ["Item", "Example title", "Used", "Left"], rows: ebayTitles.map(([t, s]) => [t, s, String(s.length), String(80 - s.length)]) }, paragraphs: ["Change the pattern with the item. For a car part, the model years matter most. For clothing it is the size, and for a phone the storage and network lock."] },
      { h2: "Short forms that win space", table: { headers: ["Long", "Short", "Characters saved"], rows: ebayShort.map(([a, b]) => [a, b, String(a.length - b.length)]) }, paragraphs: ["Use only short forms your buyers type themselves. NWT is known among clothing buyers and unclear to somebody looking for a drill. SS can mean stainless steel, but also short sleeve. If you have space left, write the full word."] },
      { h2: "Test the title like a buyer", list: ["Type the first five words into the search box on eBay. If the results show other products, the start is too vague.", "Filter for sold items and read the titles that brought a good price. Note the facts they mention and yours does not.", "Read the title without the photo. Would you know the exact model and size?", "Check that every word is true. A brand name used only for comparison, such as \"like Rolex\", can break the rules on search manipulation."] },
    ],
  },
  "cidr-calculator.html": {
    sections: [
      { h2: "Choose a prefix for your number of devices", table: { headers: ["Devices", "Smallest prefix", "Room for", "Still free"], rows: [10, 25, 50, 120, 400, 1000].map((h) => { const p = prefixFor(h); const u = 2 ** (32 - p) - 2; return [f(h), `/${p}`, f(u), f(u - h)]; }) }, paragraphs: ["The router needs an address too, so count it as a device. Leave room for growth. A network that is 90% full on the first day will need new addresses soon."] },
      { h2: "Split one /24 into four parts", table: { headers: ["Part", "Network", "First host", "Last host", "Broadcast"], rows: ["Office", "Guests", "Cameras", "Servers"].map((t, i) => { const b = ipNum("192.168.10.0") + i * 64; return [t, `${ipStr(b)}/26`, ipStr(b + 1), ipStr(b + 62), ipStr(b + 63)]; }) }, paragraphs: ["Two extra bits give four networks of 64 addresses each. The <a href=\"/subnet-calculator/\">subnet calculator</a> also prints the host range and the broadcast address for a single network."] },
      { h2: "Are two addresses in the same network?", paragraphs: [`Enter each address with the same prefix and compare the Network line. 192.168.10.70/26 gives ${netOf("192.168.10.70", 26)} and 192.168.10.130/26 gives ${netOf("192.168.10.130", 26)}. They differ, so the two devices need a router between them. With /24, both belong to ${netOf("192.168.10.70", 24)} and can talk directly.`, "A wrong mask on one device causes odd faults: some machines answer and others do not. Compare the mask on both sides before you replace a cable."] },
    ],
  },
  "xml-formatter.html": {
    sections: [
      { h2: "Before and after", table: { headers: ["", "Text", "Characters"], rows: [["Input", code(escHtml(xmlIn)), String(xmlIn.length)], ["Output", code(escHtml(xmlOut).replace(/ {2}/g, "&nbsp;&nbsp;").replace(/\n/g, "<br>")), String(xmlOut.length)]] }, paragraphs: ["The extra characters are only line breaks and spaces. In a file with thousands of short elements they add up, so send the original to a server and keep the formatted copy for reading."] },
      { h2: "Small details that can disappear", list: ["<strong>Style sheet lines:</strong> a line such as <code>&lt;?xml-stylesheet ... ?&gt;</code> is not copied. Only the first XML declaration is kept.", "<strong>Character codes:</strong> <code>&amp;#233;</code> comes out as é, and <code>&amp;apos;</code> as a plain apostrophe. The meaning is the same.", "<strong>Quotes around attributes:</strong> single quotes become double quotes.", "<strong>Empty pairs:</strong> <code>&lt;a&gt;&lt;/a&gt;</code> becomes <code>&lt;a/&gt;</code>. XML programs treat them as equal."] },
      { h2: "An error in a copied fragment", paragraphs: ["Part of a longer file often fails although the full file is correct. The usual cause is a prefix. In <code>&lt;soap:Body&gt;</code>, the word soap must be declared with <code>xmlns:soap</code> in this element or in one around it. If you copied only the inner part, add the declaration to the first tag, or paste the whole message.", "The second cause is the size of the selection. Make sure that it starts at an opening tag and ends at the matching closing tag."] },
      { h2: "Find what changed between two files", paragraphs: ["Format both versions here first. Then every element has its own line and the <a href=\"/text-diff/\">text diff tool</a> can show the exact line that changed. Without this step, a file on one long line looks completely different."] },
    ],
  },
  "down-payment-calculator.html": {
    sections: [
      { h2: "Start from your savings instead", table: { headers: ["Down payment", "Highest price with $60,000", "Down payment in dollars", "Closing costs at 3%"], rows: [5, 10, 15, 20].map((p) => { const price = 60000 / ((p + 3) / 100); return [`${p}%`, usd(price), usd((price * p) / 100), usd(price * 0.03)]; }) }, paragraphs: ["Divide the cash you have by the down payment plus closing costs, both as decimals. For 10% down that is 60,000 ÷ 0.13. The 3% is only an example. This is the limit of your cash, not of your income. The lender will also look at the monthly payment."] },
      { h2: "How long until you have it?", table: { headers: ["Target on a $350,000 home", "Amount", "Months at $1,000", "Months at $1,500"], rows: [5, 10, 20].map((p) => { const a = 3500 * p; return [`${p}% down`, usd(a), String(Math.ceil(a / 1000)), String(Math.ceil(a / 1500))]; }) }, paragraphs: ["Interest on the savings is left out. If prices rise while you save, the target moves as well: after a 4% rise, 20% of the same home costs " + usd(350000 * 1.04 * 0.2) + " instead of $70,000."] },
      { h2: "What an extra $10,000 changes", paragraphs: [`On a 30-year loan at 6.5%, each $10,000 less in the loan saves about $${f(payment(10000, 6.5, 360), 2)} a month. That is ${usd(payment(10000, 6.5, 360) * 360 - 10000)} less interest if you keep the loan for all 30 years.`, "The effect is larger if the money lifts you over a limit, such as 20%. Enter a slightly higher percentage and see how many dollars are missing. The <a href=\"/pmi-calculator/\">PMI calculator</a> shows what staying below the limit costs."] },
    ],
  },
  "json-to-xml-converter.html": {
    sections: [
      { h2: "An order with two lines", paragraphs: [`JSON: ${code(orderJson)}`, `Inside the root element you get: ${code(escHtml(toXml(orderJson)))}`, "Notice that the key lines appears twice, once for each product. XML has no sign for a list. The program that reads the file must know that this element can repeat."] },
      { h2: "Cases that can surprise you", table: { headers: ["JSON", "XML inside the root", "What is lost"], rows: [['{"@id":"7"}', "The @ sign, and the idea of an attribute"], ['{"a":"","b":{}}', "The difference between empty text and an empty object"], ['{"grid":[[1,2],[3]]}', "The inner lists, because everything becomes one row of elements"], ['{"net price":5,"net-price":6}', "Nothing here, but the two names are easy to mix up"]].map(([j, t]) => [code(escHtml(j)), code(escHtml(toXml(j))), t]) }, paragraphs: ["Some keys and values lose part of their meaning. Rename or change them in the JSON before you convert. It is easier than repairing the XML afterwards."] },
      { h2: "Before you send the file", list: ["Count the repeated elements and compare with the length of the list in the JSON.", "Search the output for <code>null</code>. Many systems read it as the word null. Remove the key if the value is unknown.", "Check dates. They are copied as text, so 03/04/2026 stays unclear. Write 2026-04-03.", "Paste the result into the <a href=\"/xml-formatter/\">XML formatter</a> and read the structure once from top to bottom."] },
    ],
  },
  "roman-numerals.html": {
    sections: [
      { h2: "Build any number from four parts", table: { headers: ["Digit", "Thousands", "Hundreds", "Tens", "Ones"], rows: [1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => [String(d), d < 4 ? roman(d * 1000) : "", roman(d * 100), roman(d * 10), roman(d)]) }, paragraphs: [`Take one entry from the table for each digit and write them in a row. For 1944 that is ${roman(1000)} + ${roman(900)} + ${roman(40)} + ${roman(4)} = ${roman(1944)}. If a digit is 0, leave that part out, as in ${roman(1905)} for 1905.`] },
      { h2: "Dates for a ring, a tattoo or a certificate", table: { headers: ["Date", "Day.Month.Year", "Month.Day.Year"], rows: [["February 14, 2026", 14, 2, 2026], ["June 9, 2018", 9, 6, 2018], ["December 31, 1999", 31, 12, 1999]].map(([t, d, m, y]) => [t, [d, m, y].map(roman).join("."), [m, d, y].map(roman).join(".")]) }, paragraphs: ["Convert day, month and year one after another. Do not type the date as one number. Choose the order used in your country, because VI.IX can be read as June 9 or as 6 September."] },
      { h2: "Long and short numerals", list: [`The longest numeral up to 3999 is ${roman(3888)} for 3888, with ${roman(3888).length} letters.`, `A larger number can be much shorter: 888 is ${roman(888)}, but 1000 is only ${roman(1000)}.`, "Clock faces often show IIII for 4. It is an old custom, not a mistake, but use IV everywhere else.", "Kings, popes and Super Bowls use capitals. Page numbers at the front of a book use small letters, such as xii."] },
    ],
  },
  "html-to-markdown.html": {
    sections: [
      { h2: "Get the HTML of a web page", list: ["Open the page on a computer, right-click the text and choose Inspect.", "Move up in the tree until the whole article is highlighted, not only one paragraph.", "Right-click that line and choose Copy, then Copy outerHTML or Outer HTML.", "Paste it into the box above. If you copy the visible text instead, there are no tags and nothing to convert."] },
      { h2: "More elements and what you get", table: { headers: ["HTML", "Markdown", "Remark"], rows: [["Line break (br)", "Two spaces at the end of the line", "Some editors delete these spaces when you save"], ["Code block (pre with code)", "Lines indented by four spaces", "The language name is lost. Add ``` marks yourself for colors"], ["snake_case in normal text", "snake\\_case", "The backslash stops it from becoming italic"], ["1. at the start of a paragraph", "1\\.", "The backslash stops it from becoming a list"], ["Link with a title", "[text](address \"title\")", "Delete the title if you do not need it"]] }, paragraphs: ["Backslashes in the output are correct and do not show in the finished page. Remove them only if you will use the result as plain text."] },
      { h2: "Check the result in two minutes", paragraphs: ["Open the <a href=\"/markdown-preview/\">Markdown preview</a>, paste the output and compare it with the original page. Look at the headings first: there should be one main title and no skipped levels. Then click two or three links.", "Search the Markdown for <code>](</code> followed by <code>/</code> or <code>#</code>. Those links only work on the old site. Pictures still load from the old address as well, so save them in your own project before the old site goes offline."] },
    ],
  },
  "password-strength.html": {
    sections: [
      { h2: "How long would guessing take?", table: { headers: ["Password made at random", "Possible combinations", "Average time to guess"], rows: [["8 small letters", 26 ** 8], ["8 letters and digits, mixed case", 62 ** 8], ["12 letters and digits, mixed case", 62 ** 12], ["4 words from a list of 7,776", 7776 ** 4], ["6 words from a list of 7,776", 7776 ** 6]].map(([t, c]) => [t, c.toExponential(1).replace("e+", " × 10^"), crackTime(c)]) }, paragraphs: ["The table assumes 10 billion guesses a second against a stolen, badly protected password file. A website that locks the account after a few tries is far slower to attack, and good storage slows attackers down too. The numbers are only true for random passwords. A name plus a year falls much earlier."] },
      { h2: "Raise a passphrase to the top rating", table: { headers: ["Pattern (do not use it)", "Characters", "Rating here"], rows: ["maple tunnel violet", "maple tunnel violet 38", "Maple tunnel violet 38"].map((s) => [s, String(s.length), ratings[score(s)]]) }, paragraphs: ["A space counts as a symbol in this checker. The capital and the number mainly help you pass the rules of a website. One more random word adds more real protection than both. The <a href=\"/passphrase-generator/\">passphrase generator</a> can pick the words for you."] },
      { h2: "Which accounts to fix first", list: ["Your main email. Anyone who controls it can reset most of your other passwords.", "Your bank and payment apps.", "Your password manager and your phone account.", "Every account that shares a password with one of these."] },
    ],
  },
  "text-to-speech.html": {
    sections: [
      { h2: "How long will it talk?", table: { headers: ["Text", "0.8×", "1.0×", "1.5×", "2.0×"], rows: [150, 500, 1000, 3000].map((w) => [`${f(w)} words`, ...[0.8, 1, 1.5, 2].map((r) => `${f(w / 160 / r, 1)} min`)]) }, paragraphs: ["This assumes a voice that reads 160 words a minute at normal speed. Every voice is a little different. Time one paragraph with yours and adjust. Some voices also stop getting faster before 2.0×."] },
      { h2: "Proofread by listening", paragraphs: ["Your eyes jump over a missing word because you know what you meant. A voice reads exactly what is there. Set the speed to about 0.9× and follow the text with a finger. Press Pause at each problem, fix it in your document, and continue.", "You will notice doubled words, sentences that never end, and names spelled in two ways. The voice will not reveal their instead of there, because both sound the same. Read once with your eyes for those."] },
      { h2: "When the voice reads something wrongly", table: { headers: ["Problem", "Change the text to"], rows: [["An abbreviation is read as a word", "Letters with spaces: N A S D A Q"], ["A name sounds wrong", "A spelling by sound, such as Shiv-awn for Siobhan"], ["No break between two items", "A comma or a full stop after each one"], ["Hindi text is skipped or spelled out", "The same text with a Hindi voice selected"]] } },
      { h2: "Changing speed or voice in the middle", paragraphs: ["The sliders are read when you press Speak. Moving them during playback changes nothing. Press Stop, delete the part you already heard, set the new speed and press Speak again."] },
    ],
  },
  "image-to-text.html": {
    sections: [
      { h2: "Characters that are often confused", table: { headers: ["In the picture", "May be read as", "Where to look"], rows: [["0 (zero)", "O (letter)", "Codes, invoice numbers"], ["1", "l or I", "Phone numbers, passwords"], ["rn", "m", "Email addresses"], ["5", "S", "Serial numbers"], ["8", "B", "License plates"], ["Decimal point", "Nothing, or a comma", "Prices"]] }, paragraphs: ["Check every number against the picture. In a receipt, add up the prices and compare the sum with the printed total. If they differ, one digit is wrong."] },
      { h2: "What the confidence number tells you", paragraphs: ["After reading, the tool shows how many words it found and a confidence in percent. It is the engine's own opinion, not a measured error rate. A high number still needs a check of names and amounts. If it is low, a better picture helps more than fixing the text by hand.", "Compare two attempts with it. Crop the photo, run it again, and keep the version with the higher number."] },
      { h2: "How many pixels are enough?", table: { headers: ["Paper", "Pixels at 300 per inch"], rows: [["A4 page", 210 / 25.4, 297 / 25.4], ["US Letter page", 8.5, 11], ["Business card, 3.5 × 2 in", 3.5, 2]].map(([t, w, h]) => [t, `${f(Math.round(w * 300))} × ${f(Math.round(h * 300))}`]) }, paragraphs: ["The makers of Tesseract recommend at least 300 dots per inch. A small picture from a chat app is often far below that. Ask for the original file, or take the photo again from closer."] },
      { h2: "Tables and columns", paragraphs: ["Lines and boxes confuse the engine, and two columns can be mixed in one line. <a href=\"/image-cropper/\">Crop</a> each column into its own picture and read them one after another. Dark edges of a scan can turn into random letters, so cut those off as well."] },
    ],
  },
  "marathon-pace-calculator.html": {
    sections: [
      { h2: "Split times to write on your wrist", table: { headers: ["Point", "3:30 goal", "4:00 goal", "4:30 goal", "5:00 goal"], rows: [["5 km", 5 / MI], ["10 km", 10 / MI], ["Half", 13.1], ["30 km", 30 / MI], ["20 miles", 20], ["40 km", 40 / MI]].map(([t, mi]) => [t, ...[3.5, 4, 4.5, 5].map((h) => clock(((h * 3600) / 26.2) * mi))]) }, paragraphs: ["The split times assume the same speed all the way. The clock at the course may have started before you crossed the line. Use your own watch or subtract the wait."] },
      { h2: "What a slow finish costs", table: { headers: ["Slower per mile after mile 20", "Time lost by the end"], rows: [15, 30, 60, 90].map((s) => [`${s} seconds`, `${clock(s * 6.2)} minutes`]) }, paragraphs: ["Only 6.2 miles remain after mile 20, but tired legs can lose more than a minute on each. Starting a little slower is usually cheaper. Ten seconds a mile held back over the first ten miles costs just " + clock(100) + " minutes."] },
      { h2: "Use the number in training", list: [`<strong>On a track:</strong> multiply minutes per mile by 0.2485 for one 400 m lap. For a 4:00 marathon that is ${clock(((4 * 3600) / 26.2) * (0.4 / MI))} minutes.`, "<strong>On a treadmill:</strong> divide 60 by the pace in minutes. A pace of 9:10 is 9.17 minutes, so set " + f(60 / (240 / 26.2), 1) + " mph.", "<strong>In a long run:</strong> run most of it slower than race pace. Try the goal pace only for a few miles near the end.", "<strong>As a test:</strong> if you cannot talk in short sentences at this pace on a normal day, the goal may be too fast."] },
    ],
  },
  "iban-validator.html": {
    sections: [
      { h2: "What the parts of an IBAN mean", table: { headers: ["Country", "After the four first characters", "Example"], rows: [["Germany", "8 digits bank code, 10 digits account", "DE89 3704 0044 0532 0130 00"], ["United Kingdom", "4 letters bank, 6 digits sort code, 8 digits account", "GB29 NWBK 6016 1331 9268 19"], ["Netherlands", "4 letters bank, 10 digits account", "NL91 ABNA 0417 1643 00"], ["France", "5 bank, 5 branch, 11 account, 2 control", "FR14 2004 1010 0505 0001 3M02 606"]] }, paragraphs: ["The examples below are public sample numbers, not real customers. All four pass the check. You can compare the bank part with the bank name on the invoice. If the invoice names a German bank but the IBAN starts with another country, ask why."] },
      { h2: "What the messages mean", table: { headers: ["You enter", "Result", "Reason"], rows: [["DE89 3704 0044 0532 0130 00", "Correct"], ["DE89 3704 0044 0532 0103 00", "Two digits changed places"], ["DE89-3704-0044-0532-0130-00", "Hyphens are not removed. Use spaces or nothing"], ["IBAN DE89 3704 0044 0532 0130 00", "The word IBAN is not part of the number"]].map(([s, r]) => [s, ibanOk(s), r]) } },
      { h2: "Finding the wrong character", paragraphs: ["If the checksum fails, first count the characters and compare with the table above. Then read the number aloud in groups of four while another person looks at the original. Typical slips are O for 0, a digit typed twice, and a group left out.", "Do not change digits until the check passes. One in about 97 random changes will pass and point to a different account, or to none. Ask the owner to copy the number from the banking app and send it again."] },
    ],
  },
  "hreflang-tag-generator.html": {
    sections: [
      { h2: "A complete example", paragraphs: ["A shop has a page in English for India, one in Hindi and a general English page for everybody else. Fill in three rows and you get:", ...[["en-in", "in/shoes/"], ["hi", "hi/shoes/"], ["x-default", "shoes/"]].map(([l, u]) => code(escHtml(`<link rel="alternate" hreflang="${l}" href="https://example.com/${u}" />`))), "The same three lines go on all three pages. Nothing changes from page to page, which makes the block easy to put in a template."] },
      { h2: "How quickly the lines add up", table: { headers: ["Versions", "Lines on each page", "Lines for 1 article", "Lines for 100 articles"], rows: [2, 3, 5, 10].map((v) => [String(v), String(v), f(v * v), f(v * v * 100)]) }, paragraphs: ["A new language means a change on every existing version, not only on the new page. If you maintain the pages by hand, forgotten return links are only a question of time. From about five versions on, let your content system or the sitemap do it."] },
      { h2: "Does this page need a separate version?", table: { headers: ["Situation", "Sensible choice"], rows: [["Full translation", "Own address and hreflang"], ["Same language, other prices or shipping", "Own address with a region code"], ["Same language, same text", "One page for all, no hreflang"], ["Article exists in one language only", "Leave the other languages out for this article"]] } },
      { h2: "Check the tags after publishing", list: ["Open each address from the block. It must load without a redirect, with the same http or https and the same ending slash.", "View the page source and search for hreflang. If the lines are missing, a script or plugin may remove them.", "Open the second version and look for the link back to the first."] },
    ],
  },
  "line-numbers.html": {
    sections: [
      { h2: "How much longer the text gets", table: { headers: ["Lines", "Characters added"], rows: [10, 100, 999, 2000].map((n) => [f(n), f(Array.from({ length: n }, (_, i) => String(i + 1).padStart(3, " ").length + 3).reduce((a, b) => a + b, 0))]) }, paragraphs: ["Each line gets six more characters, and seven from line 1,000 on. This matters if you paste into a chat or form with a limit. Number only the part you want to discuss."] },
      { h2: "Find the row behind an import error", paragraphs: ["A database says \"error in line 37\" when it reads your CSV file. Paste the file here and look for 37. If the first line holds the column names, line 37 is record 36.", "Two things can move the count. Some programs start at 0, so also look at the next line. And a field with a line break inside its quotes takes two lines here, although it is one record."] },
      { h2: "Line numbers in the terminal, Vim and Word", table: { headers: ["Program", "Command", "Note"], rows: [["Linux or Mac terminal", code("nl -ba file.txt"), "Counts empty lines too"], ["Start at 100", code("awk '{print NR+99 \" | \" $0}' file.txt"), "Change 99 for another start"], ["Vim", code(":set number"), "Shows numbers and does not change the file"], ["Word", "Layout, then Line Numbers", "Counts the lines on the page, not the line breaks"]] }, paragraphs: ["Most code editors show line numbers in the margin already. Use this page when the numbers must travel with the text, for example in an email, a ticket or a printed handout."] },
    ],
  },
  "churn-rate-calculator.html": {
    sections: [
      { h2: "How many new customers keep you level?", table: { headers: ["Monthly churn", "New customers a month to stay at 1,000", "New customers a month to reach 1,200 in a year"], rows: [2, 3, 5, 8].map((c) => { const r = c / 100; const k = retained(r, 12); return [`${c}%`, f(1000 * r), String(Math.ceil((1200 - 1000 * k) / ((1 - k) / r)))]; }) }, paragraphs: ["The last column assumes the same number of new customers each month, who then leave at the same rate as everybody else."] },
      { h2: "Churn sets a ceiling", paragraphs: [`Divide the new customers per month by the churn rate as a decimal. With 40 new customers and 5% churn, growth stops at ${f(40 / 0.05)} customers, because at that size you lose 40 a month as well. With 4% churn, the same 40 lead to ${f(40 / 0.04)}. A small step in churn moves the ceiling by a quarter.`] },
      { h2: "Small numbers jump", table: { headers: ["Customers at start", "Lost", "Churn", "One more lost"], rows: [[20, 1], [200, 10], [2000, 100]].map(([s, l]) => [f(s), String(l), `${f((l / s) * 100, 1)}%`, `${f(((l + 1) / s) * 100, 2)}%`]) }, paragraphs: ["With 20 customers, one more goodbye doubles the rate. Look at three or six months together before you react."] },
      { h2: "Questions to ask about the people who left", list: ["How old was the account? Losses in the first month point to a wrong promise or a hard start.", "Did the card simply fail? A reminder email may bring these customers back.", "Did they come from one campaign or one price plan? Calculate churn for that group alone."] },
    ],
  },
  "inr-words.html": {
    sections: [
      { h2: "An invoice total with GST", table: { headers: ["Line", "Amount"], rows: [["Design work", inrFmt(45625)], ["GST at 18%", inrFmt(45625 * 0.18)], ["Total", inrFmt(45625 * 1.18)], ["Rounded total", inrFmt(Math.round(45625 * 1.18))]] }, paragraphs: [`Convert the amount the customer really pays. If you round the invoice, enter the rounded total: ${inrWords(Math.round(45625 * 1.18))}. Convert the total only once, after the tax. Words for each line are not needed.`] },
      { h2: "How to type large and small amounts", table: { headers: ["You mean", "Type", "Result"], rows: [["2.5 lakh", 250000], ["1.75 crore", 17500000], ["12 lakh 5 thousand", 1205000], ["75 paise", 0.75], ["One rupee", 1]].map(([t, x]) => [t, String(x), inrWords(x)]) }, paragraphs: ["Type digits without commas. For lakh, multiply by 100,000. For crore, multiply by 10,000,000. If you see Crore where you expected Lakh, there are two zeros too many."] },
      { h2: "Where else the words are used", list: ["<strong>Rent receipts:</strong> write the monthly amount in words next to the figure.", "<strong>Loan and sale agreements:</strong> put the words in brackets after the number, for example ₹5,00,000 (" + inrWords(500000).replace(" Only", " only") + ").", "<strong>Demand draft forms:</strong> the bank form has a line for the amount in words.", "<strong>Hindi documents:</strong> this tool writes English words only. Ask for a Hindi version if the office requires one."] },
    ],
    faqs: [{ q: "Should I write And before the last part?", a: "The tool uses and only before the paise. Some people also say One Hundred and Five. Both are understood, but keep the same style in the whole document." }],
  },
  "days-between-dates-calculator.html": {
    sections: [
      { h2: "Three months are not always 90 days", table: { headers: ["From", "To", "Days"], rows: [["2026-03-15", "2026-06-15"], ["2026-07-01", "2026-10-01"], ["2026-12-15", "2027-03-15"], ["2027-02-01", "2027-05-01"]].map(([a, b]) => [longDate(day(a)), longDate(day(b)), String(gap(a, b))]) }, paragraphs: ["Each row is exactly three calendar months. A return right of 90 days and a guarantee of three months can therefore end on different dates. Read which unit the paper uses, then count in that unit."] },
      { h2: "Interest for a number of days", paragraphs: [`Someone lends 20,000 at 9% simple interest from January 10 to April 25, 2027. The tool shows ${gap("2027-01-10", "2027-04-25")} days. The interest is 20,000 × 0.09 × ${gap("2027-01-10", "2027-04-25")} ÷ 365 = ${f((20000 * 0.09 * gap("2027-01-10", "2027-04-25")) / 365, 2)}.`, "Some banks divide by 360 instead of 365. The same loan then costs " + f((20000 * 0.09 * gap("2027-01-10", "2027-04-25")) / 360, 2) + ". The contract should name the method."] },
      { h2: "Check if a deadline has passed", table: { headers: ["Bought on", "Today", "Days gone", "30-day return"], rows: [["2026-11-28", "2026-12-20"], ["2026-11-28", "2026-12-28"], ["2026-11-28", "2027-01-02"]].map(([a, b]) => { const g = gap(a, b); return [longDate(day(a)), longDate(day(b)), String(g), g < 30 ? `${30 - g} days left` : g === 30 ? "Last day" : `${g - 30} days late`]; }) }, paragraphs: ["If you know the start and the number of days but not the end, use the <a href=\"/date-add-days/\">date calculator</a>. It adds the days for you. Shops may count from delivery and not from the order, so keep both dates."] },
    ],
  },
};
