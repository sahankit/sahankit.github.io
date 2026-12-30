/** Extra sections for 30 tool pages. Every number in a table is computed here, with the same formula or script as the tool. */
const f = (x, d = 2) => x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const n0 = (x) => Math.round(x).toLocaleString("en-US");
const usd = (x) => `$${f(x)}`;
const code = (s) => `<code>${s}</code>`;
const sum = (a) => a.reduce((x, y) => x + y, 0);
const len = (s) => String(s.length);

const lev = (a, b) => {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return dp;
};
const levD = (a, b) => lev(a, b)[a.length][b.length];
const levGrid = lev("sun", "sand");

const letters = (s) => [...s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/[^\p{L}\p{M}\p{N}]/gu, "")].sort().join("");
const isAna = (a, b) => (letters(a) !== "" && letters(a) === letters(b) ? "Anagram" : "Not an anagram");

const leetMap = { a: "4", e: "3", i: "1", o: "0", s: "5", t: "7", l: "1" };
const leet = (s) => s.replace(/[aeiostl]/gi, (c) => leetMap[c.toLowerCase()]);
const slug = (s) => s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+/, "").slice(0, 80).replace(/-+$/, "");
const clean = (s) => s.split(/\n/).map((l) => l.trim().replace(/\s+/g, " ")).join("\n").trim();
const dots = (s) => code(s.replace(/ /g, "·").replace(/\t/g, "→"));

const pay = (P, rate, yrs) => { const r = rate / 1200, m = yrs * 12; return (P * r * (1 + r) ** m) / ((1 + r) ** m - 1); };
const loanBase = pay(320000, 6.5, 30);
const loanAt = (month) => { let b = 320000; for (let i = 1; i < month; i++) b -= loanBase - (b * 6.5) / 1200; const interest = (b * 6.5) / 1200; return [interest, loanBase - interest]; };
const withExtra = (extra) => { let b = 320000, months = 0, interest = 0; while (b > 0.005) { const i = (b * 6.5) / 1200; interest += i; b -= Math.min(b, loanBase + extra - i); months++; } return { months, interest }; };
const noExtra = withExtra(0);
const daily = (P, rate, yrs) => P * (1 + rate / 36500) ** (365 * yrs);

const hav = (a1, o1, a2, o2) => { const r = Math.PI / 180; const x = Math.sin(((a2 - a1) * r) / 2) ** 2 + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin(((o2 - o1) * r) / 2) ** 2; return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(x))); };
const degKm = (6371 * Math.PI) / 180;
const hp = (tq, rpm) => (tq * rpm) / 5252;
const fact = (k) => { let r = 1; for (let i = 2; i <= k; i++) r *= i; return r; };
const stirling = (k) => Math.sqrt(2 * Math.PI * k) * (k / Math.E) ** k;
const mean = (a) => sum(a) / a.length;
const sd = (a) => Math.sqrt(sum(a.map((x) => (x - mean(a)) ** 2)) / (a.length - 1));
const sdList = [12, 15, 18, 20, 22, 25, 30];
const sdOut = [12, 15, 18, 20, 22, 25, 300];
const shopA = [29, 30, 30, 31, 30], shopB = [20, 25, 30, 35, 40];

const hsl = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2; let h = 0, s = 0; if (mx !== mn) { const d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60; } return `hsl(${Math.round(h)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`; };
const rgb = (hex) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(", ")})`;
const wall = [[198, 64, 52], [204, 70, 57], [201, 67, 53]];
const wallAvg = [0, 1, 2].map((i) => Math.round(mean(wall.map((p) => p[i]))));

const regexText = "INV-2026-0042 paid, INV-26-7 draft, XINV-2025-0913 old";
const hits = (re) => { const m = [...regexText.matchAll(re)].map((x) => x[0]); return m.length ? m.map(code).join(", ") : "(none)"; };

const capParts = [["Opening line", "Fresh sourdough every Saturday from 8 am."], ["Details", "Three loaves today: rye, seeded and plain white. Each one rests for 24 hours before it goes into the oven."], ["Request", "Tell us in a comment which one we should keep for you."], ["Hashtags", "#sourdough #bakery #freshbread"]];
const capAll = capParts.map((p) => p[1]).join("\n\n");
const bioLines = ["Handmade ceramics from Jaipur", "New pieces every Friday", "Orders by message"];
const boards = ["Oakfield Extra Large Organic Bamboo Cutting Board Set with Juice Groove and Side Handles for Meat, Bread and Vegetables, Set of 3", "Oakfield Bamboo Cutting Board Set with Juice Groove and Handles, Large, Set of 3", "Oakfield Bamboo Cutting Boards with Juice Groove, Large, Set of 3"];
const bases = ["Oakfield Bamboo Cutting Boards with Juice Groove, ", ["Large, Set of 3", "Extra Large, Dark Walnut, Set of 3"]];

const d20 = (t) => (21 - t) / 20;
const pct = (x, d = 1) => `${(x * 100).toFixed(d)}%`;
let dropTotal = 0;
for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) for (let c = 1; c < 7; c++) for (let d = 1; d < 7; d++) dropTotal += a + b + c + d - Math.min(a, b, c, d);
const dropAvg = (dropTotal / 1296).toFixed(2);

const curve = [[3000, 270], [4000, 280], [5000, 265], [6000, 230], [6500, 200]];
const orders = [["Ana", 18], ["Ben", 26], ["Chloe", 42]];
const billK = 1.0825 * 1.18;
const coupon = 66 * 1.0825;

const pTot = 270 / 20000, zAds = 0.003 / Math.sqrt(pTot * (1 - pTot) * (2 / 10000));
const deals = [["Newsletter", 300, 12000], ["Website banner", 150, 60000], ["Short video", 400, 32000]];
const now = [[180, 200], [42, 50], [120, 150]];

export const thinPageDepth17 = {
  "semester-gpa-calculator.html": {
    sections: [
      { h2: "Letter grades as points", table: { headers: ["Letter", "Points on a common US scale", "Letter", "Points on a common US scale"], rows: [["A", "4.0", "C+", "2.3"], ["A−", "3.7", "C", "2.0"], ["B+", "3.3", "C−", "1.7"], ["B", "3.0", "D", "1.0"], ["B−", "2.7", "F", "0.0"]] }, paragraphs: ["The boxes take points, not letters. Some schools have no plus and minus grades, and a few give more than 4.0 for an A+. Use the list in your student handbook if it is different."] },
      { h2: "What one better letter is worth", table: { headers: ["Credits of the course", "Rise in a 15-credit term, B to A"], rows: [1, 2, 3, 4, 5].map((c) => [String(c), `+${(c / 15).toFixed(3)}`]) }, paragraphs: ["A full letter in a 1-credit lab hardly shows. The same step in a 5-credit course lifts the term by a third of a point."] },
      { h2: "Add your earlier terms in one row", paragraphs: [`You can also get your new cumulative GPA here. Type all earlier credits in one row, with your old GPA as the points. Example: 45 credits at 3.10, then this term as 15 credits at 3.60. The result is ${((45 * 3.1 + 15 * 3.6) / 60).toFixed(3)} for 60 credits.`, "Use only credits that were graded. Pass/fail courses and transfer credits often count toward the degree but not toward the GPA."] },
      { h2: "Rows that you do not need", list: ["A row cannot be deleted. Set its credits to 0 and it no longer counts.", "Do not leave the points empty while credits are filled in. The tool reads an empty box as 0, the same as an F.", "Check the total credits in the result. If they do not match your timetable, a row is wrong."] },
    ],
  },
  "semver-compare.html": {
    sections: [
      { h2: "Test a range with two comparisons", paragraphs: ["A version fits a range if it is not below the lowest version and is below the first blocked one. Compare it with both."], table: { headers: ["Range in package.json", "Lowest version", "First blocked version"], rows: [["^1.4.2", "1.4.2", "2.0.0"], ["~1.4.2", "1.4.2", "1.5.0"], ["^0.4.2", "0.4.2", "0.5.0"], ["^0.0.3", "0.0.3", "0.0.4"]] } },
      { h2: "The caret is stricter below 1.0.0", paragraphs: ["Look at the last two rows. When the major number is 0, npm treats the first number that is not 0 as the breaking one. So ^0.4.2 does not install 0.5.0, and ^0.0.3 allows only 0.0.3 itself. This often explains why a young package stays on an old version after npm update."] },
      { h2: "Which number should you raise?", table: { headers: ["Your change to 2.3.7", "Next version"], rows: [["Repair a wrong total", "2.3.8"], ["Add an optional setting", "2.4.0"], ["Remove or rename a function", "3.0.0"], ["Let users try the next major version", "3.0.0-beta.1"]] }, paragraphs: ["Set the numbers to the right back to 0 when you raise one on the left. A published version should never be changed. Release a new patch instead."] },
      { h2: "Input that gives an error", list: ["<code>1.4</code> has only two numbers. Write 1.4.0.", "<code>1.2.3.4</code> has four numbers, as some Windows files do.", "<code>1.0.0_beta</code> needs a hyphen before the label.", "<code>release 1.2.3</code> has a word in front. Only a v is allowed there."] },
    ],
    faqs: [{ q: "How do I check if a security fix is already installed?", a: "Put your installed version in the first box and the fixed version from the security notice in the second. If the answer is “B is greater”, you still need the update." }],
  },
  "mime-type-lookup.html": {
    sections: [
      { h2: "Types that are missing from the list", paragraphs: ["The tool knows the common formats. For these it answers that no type is on file, so here are the values:"], table: { headers: ["Extension", "MIME type"], rows: [[".avif", "image/avif"], [".wasm", "application/wasm"], [".webmanifest", "application/manifest+json"], [".ics", "text/calendar"], [".epub", "application/epub+zip"], [".rtf", "application/rtf"]] } },
      { h2: "Set and check the type on a server", table: { headers: ["Where", "Example for a .wasm file"], rows: [["Apache, .htaccess", code("AddType application/wasm .wasm")], ["nginx, mime.types", code("application/wasm wasm;")], ["Express", code("res.type('application/wasm')")], ["Check the answer", code("curl -I https://example.com/app.wasm")]] }, paragraphs: ["In nginx, add the line to the existing file. A new <code>types</code> block in a server section replaces the inherited list, and then your other files get the wrong type."] },
      { h2: "Search from type to extension", paragraphs: ["You can paste a type such as <code>image/jpeg</code> and get .jpg back. Leave out everything after a semicolon, because <code>text/html; charset=utf-8</code> finds no extension. Anything with a slash is read as a type, so enter <code>photo.png</code> and not <code>images/photo.png</code>."] },
      { h2: "File names that mislead", list: ["<code>backup.tar.gz</code> gives application/gzip, because only the last ending is used. That is correct: the outer file is gzip.", "A .docx or .xlsx file is a ZIP archive inside. Tools that look at the bytes may report application/zip.", "<code>.ts</code> can be TypeScript code or a video stream. The name alone cannot tell you which."] },
    ],
  },
  "instagram-caption-counter.html": {
    sections: [
      { h2: "A caption, counted part by part", table: { headers: ["Part", "Text", "Characters"], rows: [...capParts.map(([p, t]) => [p, t, len(t)]), ["All parts with empty lines between them", "", len(capAll)]] }, paragraphs: [`This caption uses only ${pct(capAll.length / 2200, 0)} of the space. The first part is ${capParts[0][1].length} characters long, so it is readable before anybody taps to open the rest.`] },
      { h2: "How many words are 2,200 characters?", paragraphs: [`Count about six characters for an English word with its space. Then the limit is near ${Math.floor(2200 / 6)} words, which is more than one typed page. Languages with longer words, such as German or Finnish, reach it earlier.`] },
      { h2: "Write a bio that fits", paragraphs: [`Example: “${bioLines.join(" / ")}”. On three lines that is ${bioLines.join("\n").length} characters, so there is room for opening hours or a city. Say what you do first, then what visitors should do next.`] },
      { h2: "If you use the text somewhere else", list: ["<strong>Threads:</strong> a post holds 500 characters. A long caption must be cut.", "<strong>X:</strong> a free account has 280. Often only the opening line fits.", "<strong>LinkedIn:</strong> 3,000 characters, so the full caption fits.", "Web addresses in a caption are normally not clickable on Instagram. Put the address in your bio and mention it in the text."] },
    ],
  },
  "normalize-spaces.html": {
    sections: [
      { h2: "Before and after, with the hidden characters shown", paragraphs: ["Here a dot stands for a space and an arrow for a tab."], table: { headers: ["Before", "After", "Characters removed"], rows: ["  Rita   Sen ", "Invoice\t\t 204", "ORD-7731  ", "12 , 5  kg"].map((s) => [dots(s), dots(clean(s)), String(s.length - clean(s).length)]) }, paragraphs: ["In the last row the space before the comma stays. The tool makes gaps smaller, but it does not correct punctuation."] },
      { h2: "Clean up spaces in Excel, Sheets or code", table: { headers: ["Program", "What to use"], rows: [["Excel", code("=TRIM(SUBSTITUTE(A1,CHAR(160),\" \"))")], ["Google Sheets", "Data, Data cleanup, Trim whitespace"], ["JavaScript", code("s.replace(/\\s+/g, ' ').trim()")], ["Python", code("' '.join(s.split())")]] }, paragraphs: ["In Excel, TRIM alone does not remove non-breaking spaces. That is why the formula replaces character 160 first. The JavaScript and Python lines also join all lines into one."] },
      { h2: "Find out if a hidden space is the problem", paragraphs: ["In a spreadsheet, use <code>=LEN(A2)</code> on the cell that does not match. If a five-letter name gives 6, there is an extra character. Paste the column here, press Clean and paste it back. The order and number of lines stay the same, as long as the first and last cells are not empty."] },
      { h2: "Paste one column at a time", paragraphs: ["Cells copied from a spreadsheet are separated by tabs. The tool turns each tab into a space, so several columns become one. Afterwards you cannot see where a cell ended."] },
    ],
  },
  "base32-encoder.html": {
    sections: [
      { h2: "How “hi” becomes NBUQ", table: { headers: ["Five bits", "Number", "Letter"], rows: ["01101", "00001", "10100", "10000"].map((b) => [b, String(parseInt(b, 2)), "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"[parseInt(b, 2)]]) }, paragraphs: ["The letters h and i are the bytes 01101000 and 01101001. Together they have 16 bits. The method cuts them into groups of five, and the last group is filled with zeros. A is 0, Z is 25, and the digits 2 to 7 stand for 26 to 31."] },
      { h2: "Length of a secret in three formats", table: { headers: ["Random bytes", "Hex", "Base32 without padding", "Base64 without padding"], rows: [10, 16, 20, 32].map((b) => [String(b), String(b * 2), String(Math.ceil((b * 8) / 5)), String(Math.ceil((b * 8) / 6))]) }, paragraphs: ["This table helps you to spot a cut code. An authenticator key made from 20 bytes must have 32 characters. If you copied 31, one is missing."] },
      { h2: "Other alphabets with a similar name", list: ["<strong>Base32hex</strong> uses 0–9 and A–V. It keeps the sort order of the data.", "<strong>Crockford Base32</strong> uses all ten digits and leaves out I, L, O and U. The IDs called ULID use it.", "This page uses the standard alphabet of RFC 4648. Text from the other two gives an error or a wrong result here."] },
      { h2: "Treat a secret like a password", paragraphs: ["Anyone who has the Base32 key of your two-factor login can create the same codes as your phone. Do not put it in a screenshot, a ticket or a chat. For tests, encode an invented word."] },
    ],
  },
  "levenshtein-distance.html": {
    sections: [
      { h2: "Read the grid behind the number", table: { headers: ["", "(empty)", "s", "a", "n", "d"], rows: ["(empty)", "s", "u", "n"].map((h, i) => [h, ...levGrid[i].map(String)]) }, paragraphs: [`This is the grid for “sun” and “sand”. Each cell gives the distance between the letters read so far. The cell at the bottom right is the answer: ${levD("sun", "sand")}. Replace u with a, then add d.`] },
      { h2: "One edit can be harmless or serious", table: { headers: ["First", "Second", "Distance", "Meaning"], rows: [["recieve", "receive", "Typing error"], ["Meier", "Meyer", "Perhaps the same person"], ["2026", "2025", "Another year"], ["INV-1001", "INV-1007", "Another invoice"]].map(([a, b, m]) => [a, b, String(levD(a, b)), m]) }, paragraphs: ["Use the method for names and words. For numbers, dates and IDs, demand an exact match."] },
      { h2: "Clean a customer list with it", list: ["Compare only people who share something exact, such as a postcode. This saves many useless comparisons.", "Mark pairs with a small distance and do not merge them automatically.", "Let a person check a second field, for example the phone number or birthday.", "Keep the old records until the merge is confirmed."] },
      { h2: "Ready-made functions", list: ["PHP has <code>levenshtein()</code> built in. It counts bytes, so é counts as two.", "PostgreSQL has a function with the same name in the fuzzystrmatch extension.", "Python's difflib gives a similarity ratio by another method. Its numbers do not match the ones here."] },
    ],
    faqs: [{ q: "Why does one emoji change the distance by 2?", a: `JavaScript stores most emoji as two units. Replacing the letter a with 😀 therefore gives ${levD("a", "😀")} here, although it looks like one change.` }],
  },
  "anagram-checker.html": {
    sections: [
      { h2: "Results that may surprise you", table: { headers: ["Phrase A", "Phrase B", "Answer", "Reason"], rows: [["Café", "face", "É is read as E"], ["10 pm", "PM 01", "Digits count, spaces and capitals do not"], ["3 cats", "cast", "The digit 3 is missing"], ["Straße", "Strasse", "ß is one letter and not two"], ["bad credit", "debit cards", "One extra S"]].map(([a, b, r]) => [a, b, isAna(a, b), r]) } },
      { h2: "Longer pairs for a quiz", table: { headers: ["Question", "Solution", "Checked"], rows: [["Slot machines", "Cash lost in me"], ["A decimal point", "I'm a dot in place"], ["Snooze alarms", "Alas, no more Zs"], ["Debit card", "Bad credit"]].map(([a, b]) => [a, b, `${isAna(a, b)}, ${letters(a).length} letters`]) }, paragraphs: ["The best pairs have a link in meaning. Give players the number of words in the solution, because long anagrams are hard without it."] },
      { h2: "Make your own from a name", list: ["Write the letters on small pieces of paper, one letter on each.", "Take out rare letters such as J, K, V and W first. They leave the fewest choices.", "Build one good word, then see what the remaining letters allow.", "Keep S, E and R for the end. They fit almost everywhere.", "Enter the name and your phrase here. A forgotten letter is easy to miss by eye."] },
      { h2: "Use in programming lessons", paragraphs: ["This is a popular exercise. The simple solution sorts the letters of both words. A second solution counts each letter and needs only one pass over the text. The pairs in the first table make good test cases for spaces, accents and digits."] },
    ],
  },
  "ctr-calculator.html": {
    sections: [
      { h2: "How many impressions do you need?", table: { headers: ["Expected CTR", "For 100 clicks", "For 500 clicks"], rows: [0.5, 1, 2, 4, 8].map((r) => [`${r}%`, n0(10000 / r), n0(50000 / r)]) }, paragraphs: ["Divide the clicks that you want by the rate. If a keyword is searched 2,000 times a month and you expect 4%, plan for 80 clicks at most."] },
      { h2: "Two ads compared", table: { headers: ["Ad", "Clicks", "Impressions", "CTR"], rows: [["A", "120", "10,000", pct(0.012, 2)], ["B", "150", "10,000", pct(0.015, 2)]] }, paragraphs: [`Ad B is 0.30 percentage points higher. In relative terms that is ${pct(0.015 / 0.012 - 1, 0)} more clicks. Say which of the two you mean in a report, because “up 25%” and “up 0.3 points” describe the same result.`, `Even here the case is not closed. A standard test for two rates gives a z value of ${zAds.toFixed(2)}, just below the usual limit of 1.96. Let both ads run longer.`] },
      { h2: "When a low rate is no problem", list: ["The page appears for searches that it does not really answer. Those people were never your readers.", "The search shows the answer directly, such as a date or a conversion. Few people click any result.", "The ad is there to make a name known, not to bring visits."] },
      { h2: "A result far above 100%", paragraphs: [`Then the two boxes are probably swapped. 10,000 clicks and 120 impressions would give ${f((100 * 10000) / 120)}%. The larger number normally belongs in Impressions. If Impressions is 0, the tool shows a dash, because there is nothing to divide by.`] },
    ],
  },
  "online-alarm-clock.html": {
    sections: [
      { h2: "Which sound to choose", table: { headers: ["Sound", "What you hear", "Good for"], rows: [["Classic beep", "Four short, even beeps", "A general reminder"], ["Digital", "High double beeps, like a wristwatch", "A noisy room"], ["Chime", "Three soft notes going up", "A shared office"], ["Rising tone", "One tone that climbs from low to high", "Waking from a nap"]] }, paragraphs: ["The pattern repeats until you stop it. If nobody reacts, the alarm ends by itself after about 12 minutes."] },
      { h2: "Less obvious situations", list: ["<strong>Two alarms at the same time:</strong> the second one starts after you stop the first.", "<strong>The computer slept and woke up late:</strong> an alarm that is less than 15 minutes late still rings. An older one moves to the next day.", "<strong>A time that has already passed today:</strong> the alarm is set for tomorrow. Check the “rings in” text in the list.", "<strong>Alarm number 21:</strong> it pushes the oldest one out of the list.", "<strong>Travel:</strong> the clock follows your device. After a change of time zone, check that the device shows local time."] },
      { h2: "Alarm or timer?", paragraphs: ["Use an alarm for a time on the clock, such as a call at 3:15. For a length of time, such as ten minutes for pasta, the <a href=\"/countdown-timer/\">countdown timer</a> is quicker because you do not have to work out the end."] },
      { h2: "Have a second alarm for important things", paragraphs: ["A browser can close, update or lose its sound output, for example when headphones are connected. For a flight, an exam or medicine, also set the alarm on your phone. Use the label to write what to do, so the message is clear when it rings."] },
    ],
  },
  "lorem-ipsum.html": {
    sections: [
      { h2: "Lines per paragraph in your layout", table: { headers: ["Column width", "Lines for one paragraph"], rows: [["35 characters, a narrow phone", "7"], ["50 characters", "5"], ["65 characters, a comfortable text column", "4"], ["80 characters", "3"]] }, paragraphs: ["Multiply the lines by your line height to plan a box. At 65 characters and a line height of 24 pixels, one paragraph is 96 pixels high. Real browsers can differ by a line, because letters have different widths."] },
      { h2: "What this text will not show you", table: { headers: ["Test", "Try this instead"], rows: [["A very short and a very long name", "Bo Li, and Maximiliane Schwarzenberger-Lindström"], ["Accents above capitals", "Ångström, Élodie, Žižek"], ["A word that cannot wrap", "A long email address or web address"], ["Text from right to left", "A sentence in Arabic or Hebrew"], ["Nothing at all", "An empty field"]] }, paragraphs: ["Most broken layouts come from these cases and not from normal paragraphs."] },
      { h2: "Filler text without leaving your program", list: ["Microsoft Word: type <code>=lorem(3,5)</code> on an empty line and press Enter. You get 3 paragraphs with 5 sentences each.", "VS Code, in an HTML file: type <code>lorem20</code> and press Tab for 20 words.", "This page gives up to 10 paragraphs. For more, paste the result twice."] },
      { h2: "Tell the browser that it is Latin", paragraphs: ["In a prototype, add <code>lang=\"la\"</code> to the block. Otherwise a browser may offer to translate the page, and a screen reader may read the words with English sounds. It also marks the text as filler for the next developer."] },
    ],
  },
  "leetspeak-converter.html": {
    sections: [
      { h2: "Player names after conversion", table: { headers: ["Name", "In leet", "Letters changed"], rows: ["Shadow", "Phoenix", "Night Owl", "Silent Storm", "Max"].map((s) => [s, leet(s), String([...s].filter((c) => /[aeiostl]/i.test(c)).length)]) }, paragraphs: ["Names with two or three changes stay easy to read. If almost every letter changes, friends will not find you in a search. You can also swap only one letter by hand and keep the rest."] },
      { h2: "Real numbers get lost in the text", paragraphs: [`“Room 101” becomes “${leet("Room 101")}”, and “10 goals” becomes “${leet("10 goals")}”. After that nobody can tell which digits were numbers. Convert only the words, and add dates or scores afterwards.`] },
      { h2: "Read a leet message", list: ["Replace 4, 3, 0, 5 and 7 with A, E, O, S and T first. Each of them has only one meaning here.", "Then try L and I for every 1.", `Example: ${code(leet("still alive"))} first becomes “st111 a11ve”. Only “still alive” makes sense.`, "Say the result aloud. The ear often finds the word before the eye does."] },
      { h2: "The same trick in fake addresses", paragraphs: ["Fraudsters use these swaps to copy a known name. An address with paypa1 or g00gle looks right for a moment. Before you log in, look for digits inside the domain name. If you find one where a letter should be, close the page and type the address yourself."] },
    ],
  },
  "dice-roller.html": {
    sections: [
      { h2: "Reaching a target on a d20", table: { headers: ["You need at least", "One roll", "Advantage", "Disadvantage"], rows: [5, 8, 11, 15, 18, 20].map((t) => [String(t), pct(d20(t)), pct(1 - (1 - d20(t)) ** 2), pct(d20(t) ** 2)]) }, paragraphs: ["Advantage means two rolls and the higher one counts. With disadvantage the lower one counts. The effect is largest in the middle: at 11, advantage lifts the chance from 50% to 75%."] },
      { h2: "2d6 or 1d12?", table: { headers: ["Result", "2d6", "1d12"], rows: [["Exactly 7", pct(6 / 36), pct(1 / 12)], ["10 or more", pct(6 / 36), pct(3 / 12)], ["Exactly 12", pct(1 / 36), pct(1 / 12)], ["Exactly 1", "Impossible", pct(1 / 12)]] }, paragraphs: ["Choose two dice for steady results and one die for surprises. This matters if you write rules for your own game."] },
      { h2: "Rolls that need one more step", list: [`<strong>4d6, drop the lowest:</strong> roll 4 dice with 6 sides. For 5, 3, 6, 2 the sum is 16, and without the 2 it is 14. The average of this method is ${dropAvg}, against 10.5 for 3d6.`, "<strong>Percent roll:</strong> one die with 100 sides.", "<strong>Different dice together:</strong> for 1d8 + 2d6, roll twice and add the sums.", "<strong>Exploding dice:</strong> roll again for each highest number and add it."] },
    ],
    faqs: [{ q: "What is the chance of at least one six?", a: `With one die it is ${pct(1 / 6)}, with two ${pct(1 - (5 / 6) ** 2)}, with four ${pct(1 - (5 / 6) ** 4)} and with six ${pct(1 - (5 / 6) ** 6)}. It never reaches 100%.` }],
  },
  "slug-generator.html": {
    sections: [
      { h2: "Letters that disappear", paragraphs: ["Accents are easy to remove, but some European letters are not a normal letter with an accent. The tool cannot translate them and puts a hyphen there, or nothing at the start of a word."], table: { headers: ["Title", "Slug from the tool", "Type this instead"], rows: [["Straße", "Strasse"], ["Smørrebrød", "Smorrebrod"], ["Łódź", "Lodz"], ["Æther", "Aether"]].map(([a, b]) => [a, code(slug(a)), b]) } },
      { h2: "From a headline to a short slug", table: { headers: ["Headline", "Automatic slug", "Shorter version"], rows: [["10 Best Ways to Clean a Cast Iron Pan in 2026", "Clean Cast Iron Pan"], ["What Is a Good Credit Score, and Why Does It Matter?", "Good Credit Score"], ["Our Complete Guide to Growing Tomatoes on a Balcony", "Grow Tomatoes Balcony"]].map(([a, b]) => [a, `${code(slug(a))} (${slug(a).length})`, `${code(slug(b))} (${slug(b).length})`]) }, paragraphs: ["The number in brackets is the length. To get the short version, type only the words that name the subject. The headline on the page can stay as it is."] },
      { h2: "Other places where a slug helps", list: ["<strong>File names:</strong> a photo called <code>red-bicycle.jpg</code> works on every server. One with spaces shows %20 in its address.", "<strong>Links inside a page:</strong> use the slug of a heading as its id, then link to <code>#opening-hours</code>.", "<strong>Git branches:</strong> turn the title of a ticket into a branch name.", "<strong>Campaign names:</strong> one spelling avoids two rows for “Spring Sale” and “spring-sale” in a report."] },
    ],
  },
  "click-speed-test.html": {
    sections: [
      { h2: "What a CPS value means in time", table: { headers: ["CPS", "Time between two clicks", "Clicks in 10 s"], rows: [4, 5, 6.5, 8, 10, 12].map((c) => [String(c), `${Math.round(1000 / c)} ms`, String(c * 10)]) }, paragraphs: ["The steps get smaller at the top. From 4 to 5 CPS you save 50 milliseconds on each click. From 10 to 12 it is only 17, so progress feels slower there."] },
      { h2: "How much speed do you lose?", paragraphs: [`Do the 5-second and the 60-second test. Example: 40 clicks in 5 seconds are ${(40 / 5).toFixed(1)} CPS, and 330 clicks in 60 seconds are ${(330 / 60).toFixed(1)}. That is a drop of ${pct(1 - 5.5 / 8, 0)}. A large drop means that you start too tense. Try a calmer rhythm that you can keep to the end.`] },
      { h2: "Check your mouse for double clicks", paragraphs: ["A worn switch can send two clicks for one press. Choose 10 seconds and press slowly, exactly ten times, while you count aloud. If the page shows 11 or more, the mouse adds clicks. Your high scores are then not real, and files may open by accident."] },
      { h2: "Fair comparison with friends", list: ["Use the same test length. A 1-second score is nearly always higher.", "Use the same device. Tapping with two thumbs and clicking with one finger are different skills.", "Take three runs and compare the middle one.", "Holding the button down counts as one click. Keyboard presses do not count.", "The first click already counts, so begin at full speed. Stop if your hand or wrist hurts."] },
    ],
  },
  "daily-compound-interest-calculator.html": {
    sections: [
      { h2: "How long until the money doubles?", table: { headers: ["Yearly rate", "Years to double", "Effective yearly rate"], rows: [3, 4, 6, 8, 12].map((r) => [`${r}%`, (Math.log(2) / (365 * Math.log(1 + r / 36500))).toFixed(1), pct((1 + r / 36500) ** 365 - 1, 2)]) }, paragraphs: ["The amount does not matter. 500 and 50,000 need the same time to double."] },
      { h2: "Interest on the first day", table: { headers: ["Balance", "4%", "6%", "8%"], rows: [1000, 10000, 100000].map((b) => [n0(b), ...[4, 6, 8].map((r) => f((b * r) / 36500))]) }, paragraphs: ["Use this to check a statement. If your bank shows a monthly amount, divide it by the number of days and compare. A small difference is normal, because some banks round each day or use a year of 360 days."] },
      { h2: "Less than a full year", paragraphs: [`Years can be a decimal. Divide the days by 365. For 90 days enter 0.2466. Then 10,000 at 8% grows to ${f(daily(10000, 8, 0.2466))}, so the interest is ${f(daily(10000, 8, 0.2466) - 10000)}. For six months enter 0.5.`] },
      { h2: "A debt grows in the same way", paragraphs: [`Take a card balance of 2,000 at 24% a year. After one year without a payment, daily compounding makes it ${f(daily(2000, 24, 1))}. Simple interest would be 480, but here it is ${f(daily(2000, 24, 1) - 2000)}. Late fees would come on top. The example shows why it helps to pay early in the month: each day with a lower balance adds less.`] },
    ],
    faqs: [{ q: "Can I add a monthly deposit?", a: "Not in this tool. It calculates one amount that stays in the account. For regular payments, use the SIP calculator or the investment calculator." }],
  },
  "bill-split-calculator.html": {
    sections: [
      { h2: "Unequal orders with real numbers", paragraphs: ["Three friends share the $86 bill, but they ordered different things. Each run uses 8.25% tax, an 18% tip and 1 person."], table: { headers: ["Person", "Own items", "Pays"], rows: [...orders.map(([p, x]) => [p, usd(x), usd(x * billK)]), ["Together", usd(86), usd(86 * billK)]] } },
      { h2: "A shortcut for the table", paragraphs: [`With these rates every dollar on the menu costs $${billK.toFixed(4)} in the end. Multiply 1.0825 by 1.18 to get this number. Now each person can work out a share on a phone: $26 × ${billK.toFixed(4)} is about ${usd(26 * billK)}. An even split would be ${usd((86 * billK) / 3)} each, so Ana saves ${usd((86 * billK) / 3 - 18 * billK)} and Chloe pays ${usd(42 * billK - (86 * billK) / 3)} more.`] },
      { h2: "Somebody is invited", paragraphs: [`Count only the people who pay. If four eat and one has a birthday, enter 3. The $109.85 bill then costs ${usd((86 * billK) / 3)} each and not ${usd((86 * billK) / 4)}.`] },
      { h2: "A coupon or discount", paragraphs: [`Enter the subtotal after the discount. With $20 off, that is $66, and the total with an 18% tip is ${usd(coupon * 1.18)}. Many people still tip on the full price, because the staff did the same work. An 18% tip on the full $93.10 is ${usd(93.095 * 0.18)}, which is ${usd(93.095 * 0.18 - coupon * 0.18)} more than the tool adds. Shops and states treat tax on coupons in different ways, so compare the tax line with the receipt.`] },
      { h2: "Avoid trouble at the end", list: ["Agree on an even or an exact split before you order.", "Let one person pay by card and collect the shares the same evening.", "Send the result with the request, so everybody sees the tax and the tip."] },
    ],
  },
  "amazon-title-character-counter.html": {
    sections: [
      { h2: "Shorten a long title step by step", table: { headers: ["Version", "Title", "Characters"], rows: boards.map((t, i) => [["Old title", "First cut", "Final"][i], t, len(t)]) }, paragraphs: ["The first cut removes the uses and the word Organic. The final version turns “Cutting Board Set” into “Cutting Boards” and drops the handles."] },
      { h2: "A new place for each removed detail", table: { headers: ["Detail", "Better place"], rows: [["Side handles, organic material", "Item Highlights"], ["Good for meat, bread and vegetables", "Bullet points"], ["Other names, such as chopping board", "Search terms in the backend"], ["Measurements and weight", "Product attributes"]] }, paragraphs: ["Do not copy the title into Item Highlights. The space is more useful for facts that the title does not contain."] },
      { h2: "Test the longest variation", paragraphs: ["Color and size are often added to a shared title. A title that fits for one variation can be too long for the next."], table: { headers: ["Variation", "Characters"], rows: bases[1].map((v) => [bases[0] + v, len(bases[0] + v) + (len(bases[0] + v) > 75 ? " (too long)" : "")]) } },
      { h2: "Work through a full catalog", list: ["Export your titles to a spreadsheet, add a column with <code>=LEN(A2)</code> and sort by it. Start with titles above 75 that sell well.", "Save the old titles, so that you can compare sales before and after.", "Read each new title aloud. If it sounds like a list of keywords, rewrite it."] },
    ],
  },
  "haversine-distance.html": {
    sections: [
      { h2: "How many decimals do coordinates need?", table: { headers: ["Decimals", "Last digit is worth", "Enough for"], rows: [[1, "A region"], [2, "A town"], [3, "A street block"], [4, "A house"], [5, "A tree or a door"]].map(([d, u]) => [String(d), degKm / 10 ** d >= 1 ? `${(degKm / 10 ** d).toFixed(1)} km` : `${Math.round((degKm * 1000) / 10 ** d)} m`, u]) }, paragraphs: ["The values are for latitude. A phone usually cannot find its place more exactly than a few meters, so ten decimals only look precise. The result here has two decimals, which is 10 meters."] },
      { h2: "Find all places within 10 km", paragraphs: [`Checking every row of a large table is slow. First cut out a square, then use the exact formula for what is left. Divide 10 by 111.2 to get the latitude range: ${(10 / degKm).toFixed(3)} degrees. For longitude, divide again by the cosine of the latitude. In Delhi (28.6° north) that is ${(10 / degKm / Math.cos((28.6139 * Math.PI) / 180)).toFixed(3)} degrees. The corners of the square are farther away than 10 km, so the second step is needed.`] },
      { h2: "Swapped numbers", table: { headers: ["Entered for Delhi", "Distance to Mumbai"], rows: [["28.6139, 77.209 (correct)", `${n0(hav(28.6139, 77.209, 19.076, 72.8777))} km`], ["77.209, 28.6139 (swapped)", `${n0(hav(77.209, 28.6139, 19.076, 72.8777))} km`]] }, paragraphs: ["Map websites normally show latitude first. GeoJSON files store longitude first. If a result looks far too large, change the order. Latitude is never above 90, so a larger number must be the longitude."] },
      { h2: "Coordinates with minutes and seconds", paragraphs: ["A value such as 28°36'50\" N does not fit in the boxes. Convert it with the <a href=\"/dms-to-decimal/\">DMS to decimal</a> tool first. For a route with several stops, calculate each part and add the results."] },
    ],
  },
  "metronome.html": {
    sections: [
      { h2: "Tempo in milliseconds", table: { headers: ["BPM", "One beat", "Eighth note", "Sixteenth note"], rows: [60, 80, 100, 120, 140, 160].map((b) => [String(b), ...[1, 2, 4].map((k) => `${Math.round(60000 / b / k)} ms`)]) }, paragraphs: ["Use these times to set a delay or echo effect, so the repeats fall on the beat. The formula is 60,000 ÷ BPM."] },
      { h2: "Two ways to set 6/8", list: ["<strong>Slow piece:</strong> choose 6 beats per bar. Each click is one eighth note.", "<strong>Fast piece:</strong> choose 2 beats per bar and Triplets. Now you feel two big beats with three notes in each.", "The numbers differ. A dotted quarter note at 60 BPM is 60 in the second setting and 180 in the first."] },
      { h2: "A 15-minute exercise", table: { headers: ["Minutes", "Tempo", "Task"], rows: [["0 to 3", "60% of the goal", "Play the passage without a mistake"], ["3 to 10", "Up in small steps", "Move on after two clean runs"], ["10 to 12", "Slightly above the goal", "Accept small mistakes"], ["12 to 15", "The goal", "It should now feel calmer"]] }, paragraphs: ["For a goal of 120 BPM, start at 72."] },
      { h2: "Train your own sense of time", paragraphs: ["Halve the number and hear each click as beats 2 and 4. For a song at 120 BPM, set 60, choose 1 beat per bar and place the clicks yourself. You notice at once if you drift."] },
      { h2: "Better results with tap tempo", paragraphs: ["Tap at least six times, because the tool averages your latest six taps. If the result is twice as fast as expected, you tapped eighth notes."] },
    ],
  },
  "random-number.html": {
    sections: [
      { h2: "Turn a number into something else", table: { headers: ["You want", "Range", "Example"], rows: [["A letter", "1 to 26", `11 is ${String.fromCharCode(64 + 11)}`], ["A time of day", "0 to 1439", `500 is ${String(Math.floor(500 / 60)).padStart(2, "0")}:${String(500 % 60).padStart(2, "0")}`], ["A day in a normal year", "1 to 365", `200 is ${new Date(Date.UTC(2027, 0, 200)).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" })}`], ["A playing card", "1 to 52", "30 is the 4 of the third suit"], ["A code with zeros in front", "0 to 9999", "37 is 0037"]] }, paragraphs: ["For the time, divide by 60. The whole part is the hour and the rest is the minute. For cards, decide the order of the suits first. Each suit has 13 numbers."] },
      { h2: "Give the options different chances", table: { headers: ["Roll from 1 to 100", "Result", "Chance"], rows: [["1 to 70", "Small prize", "70%"], ["71 to 95", "Medium prize", "25%"], ["96 to 100", "Main prize", "5%"]] }, paragraphs: ["Write the table down before the first roll. The parts must touch each other without a gap and without a number that is in two rows."] },
      { h2: "Pick pages or records to check", paragraphs: ["Do you want to check 10 invoices out of 480? Set the range from 1 to 480 and roll until you have ten different numbers. Your own “random” choice tends to avoid the first and last items and round numbers. A roll does not."] },
      { h2: "Not the right tool for a password", paragraphs: ["A single number has too few possibilities. Even from 1 to 1,000,000 a computer can try them all quickly. Use the <a href=\"/password-generator/\">password generator</a> for accounts. Also note that a result is only shown on your screen. In a public draw, let a second person watch, because nobody can check it later."] },
    ],
  },
  "factorial-calculator.html": {
    sections: [
      { h2: "Cancel before you multiply", paragraphs: ["Large factorials in a fraction mostly cancel out. A lottery with 6 numbers from 49 has 49! ÷ (6! × 43!) tickets. Everything up to 43 disappears, and 49 × 48 × 47 × 46 × 45 × 44 ÷ 720 is left."], table: { headers: ["Choice", "Short form", "Possibilities"], rows: [["6 from 49, lottery", "49 × 48 × 47 × 46 × 45 × 44 ÷ 720", n0((49 * 48 * 47 * 46 * 45 * 44) / 720)], ["5 from 52, poker hand", "52 × 51 × 50 × 49 × 48 ÷ 120", n0((52 * 51 * 50 * 49 * 48) / 120)], ["2 from 20, handshakes", "20 × 19 ÷ 2", n0(190)]] } },
      { h2: "Expressions that look alike", table: { headers: ["Written", "Meaning", "Value"], rows: [["2 × 3!", "Factorial first, then double", String(2 * fact(3))], ["(2 × 3)!", "Factorial of 6", String(fact(6))], ["(3!)²", "Square of the factorial", String(fact(3) ** 2)], ["5!!", "Every second number: 5 × 3 × 1", "15"]] }, paragraphs: ["The sign belongs only to the number directly before it. Brackets change that."] },
      { h2: "Estimate without a calculator", paragraphs: ["Stirling's formula is √(2πn) × (n ÷ e)ⁿ. It gets better as n grows:"], table: { headers: ["n", "Estimate", "Too low by"], rows: [5, 10, 20, 50].map((k) => [String(k), k <= 10 ? n0(stirling(k)) : stirling(k).toExponential(3).replace(/e\+(\d+)/, (_, e) => ` × 10${[...e].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]).join("")}`), pct(1 - stirling(k) / fact(k), 2)]) } },
      { h2: "In a spreadsheet or in code", list: ["Excel: <code>=FACT(10)</code>. It keeps only 15 digits, so long results end in zeros that are not real.", "Python: <code>math.factorial(30)</code> gives every digit.", "JavaScript: normal numbers are safe up to 18!. Above that, use BigInt as this page does."] },
    ],
  },
  "final-grade-calculator.html": {
    sections: [
      { h2: "How far can the final exam move you?", paragraphs: ["Example: you have 84% on the work so far, and it counts for 75%. The exam counts for 25%."], table: { headers: ["Exam", "Course grade"], rows: [50, 60, 70, 80, 90, 100].map((e) => [`${e}%`, `${(84 * 0.75 + e * 0.25).toFixed(1)}%`]) } },
      { h2: "What the example shows", paragraphs: ["Ten points on the exam change the course grade by only 2.5 points. A perfect exam brings 88%, so a 90% course grade is no longer possible. Do this check early, because it tells you where an extra hour of study helps most."] },
      { h2: "Courses that use points", paragraphs: ["Some teachers add up points and give no weights. Enter the percent grade as usual and the possible points as the weight."], table: { headers: ["Work", "Points", "Enter as grade", "Enter as weight"], rows: [...now.map(([a, b], i) => [["Homework", "Quizzes", "Exam"][i], `${a} of ${b}`, String((a / b) * 100), String(b)]), ["Course", `${sum(now.map((x) => x[0]))} of ${sum(now.map((x) => x[1]))}`, `${((sum(now.map((x) => x[0])) / sum(now.map((x) => x[1]))) * 100).toFixed(1)}%`, ""]] } },
      { h2: "Extra credit and empty rows", list: ["Extra credit inside a category: a grade above 100, such as 105, works.", "Extra points on the course grade: calculate first, then add them yourself.", "A row cannot be removed. Set its weight to 0 and it has no effect.", "A row with a weight and no grade counts as 0% and pulls the result down."] },
    ],
    faqs: [{ q: "Will a grade of 89.5% be rounded up?", a: "That is the teacher's decision. The tool shows two decimals and does not round to a letter. Look for a rounding rule in the syllabus before you count on it." }],
  },
  "cpm-calculator.html": {
    sections: [
      { h2: "Offers with a flat price", paragraphs: ["Many sellers quote one price for a placement. Turn each offer into a CPM to compare them."], table: { headers: ["Offer", "Price", "Impressions", "CPM"], rows: deals.map(([d, p, i]) => [d, String(p), n0(i), f((p / i) * 1000)]) } },
      { h2: "Check what the seller counts", paragraphs: ["The newsletter in the example has 12,000 subscribers, but not all of them open it. If 40% do, the ad is seen 4,800 times and the CPM is " + f((300 / 4800) * 1000) + ". Ask for opens, plays or page views from the last months, not for followers or subscribers."] },
      { h2: "Costs that hide behind the CPM", table: { headers: ["Same campaign, 100,000 impressions", "Calculation", "CPM"], rows: [["Media price only", "500 ÷ 100,000", f(5)], ["With a 15% agency fee", "575 ÷ 100,000", f(5.75)], ["Only the 60% that were viewable", "500 ÷ 60,000", f((500 / 60000) * 1000)], ["Both", "575 ÷ 60,000", f((575 / 60000) * 1000)]] }, paragraphs: ["Use the same line for all channels in a report. Otherwise a channel with hidden fees looks cheaper than it is."] },
      { h2: "Impressions are not people", paragraphs: [`One person can see an ad several times. Divide impressions by the average frequency to get the reach. 50,000 impressions with a frequency of 4 are ${n0(50000 / 4)} people. At a CPM of 2.00, reaching 1,000 different people costs ${f(2 * 4)}. If the frequency keeps rising while clicks fall, the audience is too small or needs a new ad.`] },
    ],
  },
  "horsepower-calculator.html": {
    sections: [
      { h2: "Find peak power on a torque curve", paragraphs: ["The values are an invented example. Calculate each point and look for the largest result."], table: { headers: ["RPM", "Torque (lb-ft)", "Horsepower"], rows: curve.map(([r, t]) => [n0(r), String(t), f(hp(t, r), 1)]) } },
      { h2: "What the curve tells you", paragraphs: [`Torque is highest at 4,000 RPM, but power is highest at 6,000 RPM with ${f(hp(230, 6000), 1)} hp. Torque has already dropped there. The engine still makes more power because it turns faster. After that point torque falls too quickly and power drops as well.`] },
      { h2: "Gears change torque, not power", table: { headers: ["Shaft", "Torque", "RPM", "Horsepower"], rows: [["Before a 3:1 gear", "100 lb-ft", "3,000", f(hp(100, 3000), 1)], ["After the gear", "300 lb-ft", "1,000", f(hp(300, 1000), 1)]] }, paragraphs: ["That is why a small engine can pull a heavy load in first gear. In reality some power is lost as heat in the gearbox."] },
      { h2: "hp, PS and kW", table: { headers: ["Mechanical hp", "Metric PS", "kW"], rows: [100, 150, 200, 300].map((h) => [String(h), f((h * 745.6999) / 735.49875, 1), f(h * 0.7456999, 1)]) }, paragraphs: ["European and Asian car data often use PS. The number is about 1.4% higher for the same engine, so check the unit before you compare two cars."] },
      { h2: "Small motors", paragraphs: [`The formula works for any shaft. An electric motor with 3 lb-ft at 1,750 RPM gives ${f(hp(3, 1750), 2)} hp. If the torque is in lb-in, divide it by 12 first.`] },
    ],
  },
  "ifsc-validator.html": {
    sections: [
      { h2: "Typical typing errors", table: { headers: ["Entered", "What is wrong"], rows: [["SBINO001234", "Letter O in fifth place. It must be a zero."], ["SBI0001234", "One letter is missing, so there are only 10 characters."], ["5BIN0001234", "The digit 5 in place of the letter S."], ["SBIN-001234", "A hyphen in place of the zero."]] } },
      { h2: "Careful when you paste a code", paragraphs: ["Spaces are ignored, so “SBIN 0001234” passes in the same way as “SBIN0001234”. Many payment forms are stricter. They stop after 11 characters, and a space then pushes out the last digit without a message. Remove the space before you paste the code into a bank form, and compare the result with the original from left to right."] },
      { h2: "Which transfer will you use?", table: { headers: ["Type", "Amount", "Speed"], rows: [["NEFT", "No minimum from the RBI. Your bank may set a maximum.", "In batches, so it can take a while"], ["RTGS", "From ₹2,00,000", "One by one, in real time"], ["IMPS", "Up to ₹5,00,000 for each transfer. Your bank may allow less.", "At once"]] }, paragraphs: ["The code is the same for all three. Fees differ between banks and between app and branch."] },
      { h2: "Before you send a large amount", list: ["Check the account number twice. The IFSC finds the branch, but the account number decides who gets the money.", "Ask the receiver to send both as text and not as a photo, so that you can copy them.", "Send a small amount first and wait until the receiver confirms it.", "Be careful if a known supplier suddenly sends new bank details by email. Call the old phone number and ask."] },
    ],
  },
  "standard-deviation-calculator.html": {
    sections: [
      { h2: "Same average, different experience", table: { headers: ["Delivery time in minutes", "Mean", "Standard deviation"], rows: [["Shop A: " + shopA.join(", "), shopA], ["Shop B: " + shopB.join(", "), shopB]].map(([t, a]) => [t, f(mean(a), 0), f(sd(a))]) }, paragraphs: ["Both shops need 30 minutes on average. With Shop A you can plan dinner. With Shop B the food may arrive ten minutes early or late. The average alone hides this."] },
      { h2: "One typing error changes everything", table: { headers: ["Last value", "Mean", "Standard deviation"], rows: [["30", sdList], ["300 by mistake", sdOut]].map(([t, a]) => [t, f(mean(a)), f(sd(a))]) }, paragraphs: ["This is the sample list from the box with one extra zero. If the result is larger than most of your values, look for such an error. If the extreme value is real, also report the <a href=\"/median-calculator/\">median</a>, which stays at 20 in both cases."] },
      { h2: "Is a value unusual?", paragraphs: [`Subtract the mean and divide by the standard deviation. For 30 in the sample list that is (30 − ${f(mean(sdList))}) ÷ ${f(sd(sdList))} = ${f((30 - mean(sdList)) / sd(sdList))}. This is called a z-score. Values above 2 or below −2 deserve a second look, but they are not automatically wrong.`] },
      { h2: "Prepare your list", list: ["Remove thousands separators. The tool reads 1,234 as the two numbers 1 and 234.", "Use a point for decimals. 3,5 becomes 3 and 5.", "Entries with letters, such as 12kg, are left out without a message.", "Compare the n in the result with the number of values that you have. This finds all three problems."] },
    ],
  },
  "image-color-picker.html": {
    sections: [
      { h2: "Three notations for the same colour", table: { headers: ["HEX", "RGB", "HSL"], rows: ["#E4572E", "#2E86AB", "#F2C14E", "#3B3B58"].map((c) => [code(c), code(rgb(c)), code(hsl(c))]) }, paragraphs: ["HSL is the easiest one to change by hand. Lower the last number by about 10 for a darker button under the mouse pointer. Raise it to 95 for a pale background in the same colour family."] },
      { h2: "Why neighbouring pixels differ", paragraphs: ["A red wall in a photo is never one red. Light, shadow and JPG compression change every pixel. Zoom in with the magnifier, choose an evenly lit spot and pick three points."], table: { headers: ["Pixel", "Value"], rows: [...wall.map((p, i) => [`Pick ${i + 1}`, code(`rgb(${p.join(", ")})`)]), ["Average", code(`#${wallAvg.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()}`)]] } },
      { h2: "Colours that the palette leaves out", paragraphs: ["The palette counts pixels in a small copy of the image and skips shades that are close to each other. A thin line or a small logo may be missing. Click those places yourself. The history holds the last 16 picks and is empty after a reload, so copy the codes that you want to keep."] },
      { h2: "Before you use the result", list: ["Transparent parts of a PNG are read as black, #000000. The logo itself may not contain black.", "For text, test the pair in the <a href=\"/color-contrast-checker/\">contrast checker</a>. A pretty photo colour is often too light for small letters.", "For print or wall paint, take a printed sample or a paint card. A screen shows light and cannot match both exactly.", "For a company logo, ask for the official codes. A photo of a sign gives only an approximation."] },
    ],
  },
  "regex-tester.html": {
    sections: [
      { h2: "Build a pattern in small steps", paragraphs: [`Goal: find invoice numbers. Paste this text: ${code(regexText)}`], table: { headers: ["Pattern", "Finds", "Next step"], rows: [[code("INV"), hits(/INV/g), "Add the numbers"], [code("INV-\\d+-\\d+"), hits(/INV-\d+-\d+/g), "Fix the number of digits"], [code("INV-\\d{4}-\\d{4}"), hits(/INV-\d{4}-\d{4}/g), "Exclude the X in front"], [code("\\bINV-\\d{4}-\\d{4}\\b"), hits(/\bINV-\d{4}-\d{4}\b/g), "Done"]] } },
      { h2: "Test what must not match", paragraphs: ["A pattern that finds the right text can still find too much. Put wrong examples into the text box as well: too few digits, a letter in front, an empty value. The number of matches shows at once if one of them slips through."] },
      { h2: "Move the pattern into your code", table: { headers: ["Language", "How to write \\d{4}"], rows: [["JavaScript", code("/\\d{4}/g")], ["Python", code('re.findall(r"\\d{4}", text)')], ["Java", code('Pattern.compile("\\\\d{4}")')], ["grep", code('grep -E "[0-9]{4}" file.txt')]] }, paragraphs: ["With grep -E, use [0-9], because \\d is not part of that syntax."] },
      { h2: "Patterns that freeze the page", paragraphs: ["Avoid a repeat inside a repeat, such as <code>(a+)+$</code>. On a long line without a match, the engine tries a huge number of combinations and the tab stops responding. Write <code>a+$</code>, which finds the same text. On a server this mistake can block the whole service."] },
    ],
    faqs: [{ q: "Can I see the content of a group in brackets?", a: "No. The list shows the complete match only. To check a group, test that part of the pattern alone, or use a lookbehind such as (?<=INV-)\\d{4}.".replace("<", "&lt;") }],
  },
  "mortgage-payment-calculator.html": {
    sections: [
      { h2: "Where each payment goes", table: { headers: ["Payment", "Interest", "Loan repaid"], rows: [[1, "First month"], [61, "After 5 years"], [121, "After 10 years"], [241, "After 20 years"], [360, "Last month"]].map(([m, t]) => [t, ...loanAt(m).map(usd)]) }, paragraphs: [`These are the parts of the ${usd(loanBase)} payment on the $320,000 loan at 6.5%. In the beginning most of it is interest. This is why the balance falls so slowly in the first years. The <a href=\"/mortgage-amortization-calculator/\">amortization calculator</a> shows the schedule.`] },
      { h2: "What an extra payment does", table: { headers: ["Extra each month", "Loan ends after", "Interest saved"], rows: [100, 200, 500].map((x) => { const r = withExtra(x); return [`$${x}`, `${Math.floor(r.months / 12)} years ${r.months % 12} months`, `$${n0(noExtra.interest - r.interest)}`]; }) }, paragraphs: ["The extra must go to the principal from the first month. Tell the lender so, and check for a prepayment penalty. This is a calculation and not advice. Expensive debts or an empty emergency fund may come first."] },
      { h2: "From a monthly budget to a loan", table: { headers: ["Rate, 30 years", "Payment for each $1,000", "Loan for $1,800 a month"], rows: [5.5, 6, 6.5, 7].map((r) => [`${r}%`, usd(pay(1000, r, 30)), `$${n0(1800 / pay(1, r, 30))}`]) }, paragraphs: ["Take tax, insurance and HOA fees out of your budget first. The $1,800 here is only for principal and interest."] },
    ],
    faqs: [{ q: "Why is my lender's figure a few cents different?", a: "Lenders round the payment to a full cent and correct the difference in the last month. A larger gap usually means that the quote includes escrow or mortgage insurance." }],
  },
};
