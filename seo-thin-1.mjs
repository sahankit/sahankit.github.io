/**
 * In-depth guide content, thin pages group 1. Same shape as seo-demand-depth.mjs.
 * Tables use the same formulas as the tools. Titles and descriptions are left alone.
 * Keep each text block at 470 characters or fewer: longer blocks are not translated.
 */
import { createHash, createHmac } from "node:crypto";

const usd = (n, d = 0) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const num = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const pmt = (p, annual, yrs) => {
  const r = annual / 1200, n = yrs * 12;
  return r ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
};
/** Loan balance after k monthly payments. */
const balanceAfter = (p, annual, yrs, k) => {
  const r = annual / 1200;
  return p * Math.pow(1 + r, k) - (pmt(p, annual, yrs) * (Math.pow(1 + r, k) - 1)) / r;
};
const k401 = (m, match, yrs, ret, start) => {
  const r = ret / 1200, n = yrs * 12, c = m * (1 + match / 100);
  return start * Math.pow(1 + r, n) + (r ? c * ((Math.pow(1 + r, n) - 1) / r) : c * n);
};
const roth = (a, yrs, ret) => (ret ? a * ((Math.pow(1 + ret / 100, yrs) - 1) / (ret / 100)) : a * yrs);
const boardFeet = (t, w, l) => (t * w * l) / 12;
const up = (x) => Math.ceil(x - 1e-9);
const paceOf = (min, dist) => {
  const s = Math.round((min / dist) * 60);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};
const words = (s) =>
  (/\s/.test(s) ? s : s.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2").replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2"))
    .replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, " ").split(/[\s_-]+/).filter(Boolean).map((w) => w.toLowerCase());
const cap = (w) => w[0].toUpperCase() + w.slice(1);
const kebab = (s) => words(s).join("-");
const snake = (s) => words(s).join("_");
const pascal = (s) => words(s).map(cap).join("");
const camel = (s) => words(s).map((w, i) => (i ? cap(w) : w)).join("");
const md5 = (s) => createHash("md5").update(s).digest("hex");
const hmac = (k, s) => createHmac("sha256", k).update(s).digest("hex");
const minCss = (c) =>
  c.replace(/("(?:\\[^]|[^"\\])*"|'(?:\\[^]|[^'\\])*')|\/\*[^]*?\*\//g, (m, q) => q || "")
    .replace(/("(?:\\[^]|[^"\\])*"|'(?:\\[^]|[^'\\])*')|\s*([{};,])\s*|(:)\s+|\s+/g, (m, q, p, k) => q || p || k || " ").trim();
const addDays = (n) => {
  const d = new Date(Date.UTC(2027, 0, 1 + n));
  return d.toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric" });
};
const irrFlows = [15000, 18000, 22000, 25000, 30000];
const npv = (r) => irrFlows.reduce((s, c, i) => s + c / Math.pow(1 + r, i + 1), -50000);
let irrLo = -0.99, irrHi = 100;
for (let i = 0; i < 80; i++) npv((irrLo + irrHi) / 2) > 0 ? (irrLo = (irrLo + irrHi) / 2) : (irrHi = (irrLo + irrHi) / 2);
const irr = irrLo;

const cssSample = "/* Main button */\n.btn, .btn-large {\n  color: #ffffff;\n  margin: 0 auto;\n}\n";
const cssSmall = minCss(cssSample);

const billTotal = 86 * 1.0825 * 1.18;
const rvbPay = pmt(360000, 6.5, 30);
const rvbBuy = 90000 + rvbPay * 60;
const rvbEquity = 450000 - balanceAfter(360000, 6.5, 30, 60);
const refiOld = pmt(280000, 7.25, 28), refiNew = pmt(280000, 6, 28);
const amPay = pmt(250000, 6.5, 30);
const mortPay = pmt(320000, 6.5, 30);

export const thinPageDepth1 = {
  "401k-calculator.html": {
    meta: { directAnswer: `Saving $500 a month with a 50% employer match and a 7% annual return, starting from $12,000, grows to about ${usd(k401(500, 50, 25, 7, 12000))} in 25 years. Only $150,000 of that is your own new money.` },
    sections: [
      {
        h2: "How time and return change the balance",
        paragraphs: ["This table keeps the default inputs: $500 a month, a 50% match and a $12,000 starting balance. Only the years and the return change."],
        table: {
          headers: ["Years", "5% return", "7% return", "9% return"],
          rows: [10, 20, 25, 30, 35].map((y) => [String(y), ...[5, 7, 9].map((r) => usd(k401(500, 50, y, r, 12000)))]),
        },
      },
      {
        h2: "Entering your employer match correctly",
        paragraphs: [
          "The match field is a percentage of your contribution, not of your salary. A 50% match adds $250 to a $500 contribution.",
          "Many employers match only up to a share of pay, such as 50% of the first 6% of salary. On a $60,000 salary, 6% is $300 a month, so the most the employer adds is $150 a month. If you save $500, enter 30%, because $150 is 30% of $500.",
        ],
      },
      {
        h2: "Contribution limits and what is left out",
        list: [
          "<strong>Employee limit:</strong> $24,500 for 2026 and $25,500 for 2027. Employer matching money does not count toward this limit.",
          "<strong>Catch-up at 50 or older:</strong> an extra $8,000 for 2026 and $8,500 for 2027. Ages 60 to 63 can have a higher amount. Confirm the figures with the IRS.",
          "<strong>Not included:</strong> plan fees, vesting rules, raises, inflation and income tax on withdrawals.",
        ],
      },
    ],
    faqs: [
      { q: "Is the projected balance before or after tax?", a: "Before tax. Withdrawals from a traditional 401(k) are taxed as income. Qualified withdrawals from a Roth 401(k) are tax-free." },
      { q: "What return should I use?", a: "Nobody can know the future return. Run a low, a middle and a high case, such as 5%, 7% and 9%, and plan around the lower one." },
    ],
  },
  "amortization-calculator.html": {
    meta: { directAnswer: `A $250,000 loan at 6.5% for 30 years costs ${usd(amPay, 2)} a month. The first payment is ${usd(250000 * 0.065 / 12, 2)} interest and only ${usd(amPay - 250000 * 0.065 / 12, 2)} principal.` },
    sections: [
      {
        h2: "Why the balance falls slowly at first",
        paragraphs: [
          "Interest is charged on the balance you still owe. The balance is largest at the start, so early payments are mostly interest. As the balance drops, more of the same payment goes to principal.",
          "The tool prints the first 12 months. The table below shows how the default loan develops after that.",
        ],
        table: {
          headers: ["After", "Balance left", "Share of loan repaid"],
          rows: [5, 10, 15, 20, 25].map((y) => { const b = balanceAfter(250000, 6.5, 30, y * 12); return [`${y} years`, usd(b), `${((1 - b / 250000) * 100).toFixed(1)}%`]; }),
        },
      },
      {
        h2: "Check one row by hand",
        list: [
          `Monthly rate: 6.5% ÷ 12 = ${(6.5 / 12).toFixed(4)}%.`,
          `Interest in month 1: $250,000 × 0.065 ÷ 12 = ${usd(250000 * 0.065 / 12, 2)}.`,
          `Principal in month 1: ${usd(amPay, 2)} − ${usd(250000 * 0.065 / 12, 2)} = ${usd(amPay - 250000 * 0.065 / 12, 2)}.`,
          `New balance: ${usd(balanceAfter(250000, 6.5, 30, 1), 2)}. Month 2 interest uses this lower figure.`,
        ],
      },
      {
        h2: "When your lender's schedule differs",
        paragraphs: ["Lenders round every payment to a cent, so the last payment is usually slightly different. Some loans charge interest daily, which moves the split a little. Extra payments shorten the schedule, and this tool does not model them."],
      },
    ],
    faqs: [
      { q: "Can I use this for an adjustable-rate loan?", a: "Only for the fixed period. After a rate reset, enter the balance at that date, the new rate and the years left to get the new payment." },
      { q: "How much total interest does the default loan cost?", a: `${usd(amPay * 360 - 250000)} over 360 months, which is more than the amount borrowed.` },
    ],
  },
  "api-key-generator.html": {
    meta: { directAnswer: "Each character comes from a set of 64, so it adds 6 bits of randomness. The default 32-character key has 192 bits, which is far beyond any brute-force attack." },
    sections: [
      {
        h2: "Key length and strength",
        table: { headers: ["Length", "Random bits", "Typical use"], rows: [["16", "96", "Short-lived internal tokens"], ["22", "132", "About the same randomness as a 128-bit key"], ["32", "192", "General API keys"], ["43", "258", "Secrets that need at least 256 bits"], ["64", "384", "Long signing secrets"]] },
        paragraphs: ["The tool accepts lengths from 16 to 128. Values outside that range are moved to the nearest limit."],
      },
      {
        h2: "What the key is made of",
        paragraphs: [
          "The characters are A–Z, a–z, 0–9, the hyphen and the underscore. All 64 are safe in URLs, HTTP headers and environment files without escaping.",
          "The browser's cryptographic random generator picks each one. Because 64 divides evenly into the range of the random numbers, no character is more likely than another.",
        ],
      },
      {
        h2: "Handling keys on your server",
        list: [
          "<strong>Store a hash:</strong> keep a SHA-256 hash of the key, not the key itself. A leaked database then does not expose working keys.",
          "<strong>Show it once:</strong> display the full key only when it is created.",
          "<strong>Add a prefix:</strong> a short prefix such as live_ or test_ helps people and secret scanners recognize it.",
          "<strong>Keep it out of code:</strong> use environment variables or a secret manager, and never commit a key to a repository.",
          "<strong>Rotate it:</strong> replace a key as soon as it appears in a log, a chat or a screenshot.",
        ],
      },
    ],
    faqs: [
      { q: "Does this create a key for a service such as Google or OpenAI?", a: "No. A service only accepts keys that it issued. Use this tool for keys and secrets in a system that you control." },
      { q: "Could two generated keys be the same?", a: "In practice, no. At 32 characters there are 2 to the power of 192 possible keys." },
    ],
  },
  "bill-split-calculator.html": {
    meta: { directAnswer: `An $86 bill with 8.25% tax and an 18% tip comes to ${usd(billTotal, 2)}. Split four ways, each person pays ${usd(billTotal / 4, 2)}.` },
    sections: [
      {
        h2: "The tip is added after tax here",
        paragraphs: [
          `This calculator applies the tip to the subtotal plus tax. For the default bill, 18% of ${usd(86 * 1.0825, 2)} is ${usd(86 * 1.0825 * 0.18, 2)}. Tipping on the $86 subtotal alone would be ${usd(86 * 0.18, 2)}.`,
          `To tip on the pre-tax amount, enter a slightly lower rate: 18 ÷ 1.0825 = ${(18 / 1.0825).toFixed(2)}%.`,
        ],
      },
      {
        h2: "Cost per person at common tip rates",
        paragraphs: ["Subtotal $86, tax 8.25%."],
        table: { headers: ["Tip", "Total", "2 people", "4 people", "6 people"], rows: [15, 18, 20, 25].map((t) => { const x = 86 * 1.0825 * (1 + t / 100); return [`${t}%`, usd(x, 2), usd(x / 2, 2), usd(x / 4, 2), usd(x / 6, 2)]; }) },
      },
      {
        h2: "Before you divide",
        list: [
          "<strong>Look for a service charge.</strong> Many restaurants add one for large groups. If it is already on the bill, set the tip to 0.",
          "<strong>Mind the last cent.</strong> Four payments of $27.46 make $109.84, one cent short of the total. One person should round up.",
          "<strong>Unequal orders:</strong> run the tool once per person. Enter that person's items as the subtotal and set people to 1. Tax and tip then follow what each person ordered.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find the tax rate from a receipt?", a: "Divide the tax by the subtotal and multiply by 100. For example, $7.10 ÷ $86 × 100 is about 8.26%, which matches an 8.25% rate after rounding." },
      { q: "Can some people skip the tip or drinks?", a: "Not in one calculation, because the split is even. Calculate shared items for everyone, then calculate the extra items only for the people who had them." },
    ],
  },
  "board-feet-calculator.html": {
    meta: { directAnswer: "Board feet = thickness (in) × width (in) × length (ft) ÷ 12. A 2 × 6 that is 10 feet long is exactly 10 board feet." },
    sections: [
      {
        h2: "Board feet in common lumber sizes",
        table: { headers: ["Size", "8 ft", "10 ft", "12 ft", "16 ft"], rows: [[1, 6], [2, 4], [2, 6], [2, 8], [2, 10], [4, 4]].map(([t, w]) => [`${t} × ${w}`, ...[8, 10, 12, 16].map((l) => boardFeet(t, w, l).toFixed(2))]) },
        paragraphs: ["One board foot is a piece 12 inches by 12 inches by 1 inch, or 144 cubic inches. It measures volume, so a thick short board can equal a thin long one."],
      },
      {
        h2: "Nominal size or actual size",
        paragraphs: [
          "Softwood framing lumber is counted by its nominal size. A 2 × 6 really measures about 1.5 × 5.5 inches after drying and planing, but you enter 2 and 6.",
          "Hardwood is sold by rough thickness in quarters of an inch. Enter 1 for 4/4, 1.25 for 5/4, 1.5 for 6/4 and 2 for 8/4. Use the measured width, because hardwood boards come in random widths.",
        ],
      },
      {
        h2: "From board feet to cost",
        list: [
          "Multiply board feet by the price per board foot. At $6, a 10 board foot order costs $60.",
          "Some yards quote a price per thousand board feet, written MBF. Divide that price by 1,000.",
          "Add material for knots, splits and offcuts. Woodworkers often add 15% to 30% for hardwood projects, depending on the grade.",
        ],
      },
    ],
    faqs: [
      { q: "Is a board foot the same as a linear foot?", a: "No. A linear foot measures only length. One linear foot of 2 × 6 contains 1 board foot, but one linear foot of 1 × 6 contains half of that." },
      { q: "How do I add up different sizes?", a: "Run each size separately with its number of pieces and add the results. The tool handles one size at a time." },
    ],
  },
  "break-even-calculator.html": {
    meta: { directAnswer: "Break-even units = fixed costs ÷ (price − variable cost per unit). With $50,000 of fixed costs, a $120 price and a $70 variable cost, you need 1,000 sales to cover your costs." },
    sections: [
      {
        h2: "Reading the default example",
        paragraphs: [
          "Each sale brings in 120 and uses up 70, so 50 is left to pay fixed costs. This is the contribution margin. The first 1,000 sales pay the 50,000 of fixed costs. Every sale after that adds 50 of profit.",
          "In money, break-even is 1,000 × 120 = 120,000 of revenue. If the tool shows a decimal such as 833.33, round up, because you cannot sell a third of a unit.",
        ],
      },
      {
        h2: "Small price changes have a large effect",
        paragraphs: ["Fixed costs stay at 50,000 and the variable cost stays at 70."],
        table: { headers: ["Price", "Margin per unit", "Units to break even"], rows: [100, 110, 120, 130, 140].map((p) => [String(p), String(p - 70), num(Math.ceil(50000 / (p - 70)))]) },
      },
      {
        h2: "Sorting costs into the right box",
        list: [
          "<strong>Fixed:</strong> rent, salaries, insurance and software. They stay the same if you sell nothing.",
          "<strong>Variable:</strong> materials, packaging, shipping, card fees and sales commissions. They grow with each sale.",
          "<strong>Same period:</strong> use monthly fixed costs to get monthly units, or yearly costs to get yearly units.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find the units needed for a profit target?", a: "Add the target profit to the fixed costs. For a profit of 20,000 with the default numbers, enter 70,000. The result is 1,400 units." },
      { q: "Why does it say the margin must be positive?", a: "The variable cost is equal to or higher than the price. You lose money or earn nothing on each sale, so no volume can cover the fixed costs." },
    ],
  },
  "car-payment-calculator.html": {
    meta: { directAnswer: `A $32,000 car with $5,000 down at 6.9% APR for 5 years costs about ${usd(pmt(27000, 6.9, 5), 2)} a month. Total interest is about ${usd(pmt(27000, 6.9, 5) * 60 - 27000)}.` },
    sections: [
      {
        h2: "What a longer term really costs",
        paragraphs: ["The same $27,000 loan at 6.9% APR over different terms:"],
        table: { headers: ["Term", "Monthly payment", "Total interest"], rows: [3, 4, 5, 6, 7].map((y) => { const p = pmt(27000, 6.9, y); return [`${y * 12} months`, usd(p, 2), usd(p * y * 12 - 27000)]; }) },
      },
      {
        h2: "Costs to add to the vehicle price",
        paragraphs: [
          "The tool finances only the price minus the down payment and trade-in. If you will finance sales tax, title, registration or dealer fees, add them to the price first.",
          "If you still owe money on your trade-in, enter only its value minus that loan. If you owe more than it is worth, set the trade-in to 0 and add the shortfall to the price.",
        ],
      },
      {
        h2: "Comparing two offers",
        list: [
          "<strong>Compare the total, not the payment.</strong> A dealer can lower the monthly figure by stretching the term.",
          "<strong>Low APR or cash rebate:</strong> run both. Use the full price with the low rate, then the reduced price with the normal rate.",
          "<strong>Use the APR on the contract.</strong> It includes some finance charges that the interest rate alone leaves out.",
        ],
      },
    ],
    faqs: [
      { q: "How can I avoid owing more than the car is worth?", a: "Make a larger down payment or choose a shorter term. Cars often lose value faster than a long loan is repaid in the first years." },
      { q: "Does the payment include insurance?", a: "No. Insurance, fuel, maintenance and registration are separate. Lenders normally require full coverage insurance while the loan is open." },
    ],
  },
  "date-add-days.html": {
    meta: { directAnswer: `Pick a start date and a number of days to get the exact calendar date and weekday. For example, 90 days after January 1, 2027 is ${addDays(90)}.` },
    sections: [
      {
        h2: "Common day counts",
        paragraphs: ["Counted from January 1, 2027, which is a Friday."],
        table: { headers: ["Days added", "Weeks and days", "Result"], rows: [30, 45, 60, 90, 120, 180, 365].map((n) => [String(n), `${Math.floor(n / 7)} weeks ${n % 7} ${n % 7 === 1 ? "day" : "days"}`, addDays(n)]) },
      },
      {
        h2: "Is the start date counted?",
        paragraphs: [
          "No. Adding 1 day gives tomorrow. This is the usual method for payment terms such as net 30.",
          "Some rules count the first day as day 1. For those, enter one day less. A 10-day rental that starts on Monday and includes Monday ends 9 days later.",
        ],
      },
      {
        h2: "Things that change the answer",
        list: [
          "<strong>Months are not 30 days.</strong> 90 days and 3 months can differ by a day or two. January 31, 2026 plus 30 days is March 2, 2026.",
          "<strong>Leap years are handled.</strong> February 29 is counted when it exists.",
          "<strong>Weekends and holidays are included.</strong> The tool adds calendar days, not business days.",
          "<strong>Going back:</strong> enter a negative number. Use −90 to find the date 90 days before.",
        ],
      },
    ],
    faqs: [
      { q: "How do I get the same weekday again?", a: "Add a multiple of 7. Adding 28 days always lands on the same weekday, four weeks later." },
      { q: "Can I rely on this for a legal deadline?", a: "Use it as a first check only. Courts and contracts have their own rules about the first day, weekends and holidays, so confirm the date with the official rule." },
    ],
  },
  "deck-calculator.html": {
    meta: { directAnswer: `A 200 sq ft deck needs about ${up(220 / 5.5)} boards that are 5.5 inches wide and 12 feet long, including 10% waste.` },
    sections: [
      {
        h2: "Boards needed by deck size",
        paragraphs: ["For boards 5.5 inches wide with 10% waste. A 5/4 × 6 or 2 × 6 board has this actual width."],
        table: { headers: ["Deck area", "8 ft boards", "12 ft boards", "16 ft boards"], rows: [100, 150, 200, 300, 400].map((a) => [`${a} sq ft`, ...[8, 12, 16].map((l) => String(up((a * 1.1) / ((5.5 / 12) * l))))]) },
      },
      {
        h2: "How the count is made",
        paragraphs: [
          "One 12-foot board that is 5.5 inches wide covers 5.5 ÷ 12 × 12 = 5.5 sq ft. The default deck with waste is 220 sq ft, and 220 ÷ 5.5 = 40 boards.",
          "The gaps between boards are not counted. A gap of 1/8 inch means you need about 2% fewer boards, so the result has a small extra margin.",
        ],
      },
      {
        h2: "Choosing board length and waste",
        list: [
          "<strong>Match the length to the deck.</strong> A 12-foot board on a 12-foot deck needs no joints and leaves almost no offcuts.",
          "<strong>10% waste</strong> suits a simple rectangle with straight boards.",
          "<strong>15% or more</strong> is safer for diagonal boards, picture frame borders and decks with many corners.",
          "<strong>Enter the actual width.</strong> A board sold as 6 inches wide is usually 5.5 inches. Using 6 leaves you short.",
        ],
      },
    ],
    faqs: [
      { q: "Does this include joists, beams and railings?", a: "No. It counts surface boards only. The frame, posts, stairs, railings and fasteners need a separate list and must follow your local building code." },
      { q: "What if my deck is not a rectangle?", a: "Divide it into rectangles and triangles, add their areas, and enter the total. Then use a higher waste figure because of the extra cuts." },
    ],
  },
  "discord-character-counter.html": {
    meta: { directAnswer: "A Discord message can have up to 2,000 characters. Nitro subscribers can send up to 4,000. This counter shows how many characters you have left of the standard 2,000." },
    sections: [
      {
        h2: "Discord character limits",
        table: { headers: ["Where", "Limit"], rows: [["Message, standard account", "2,000"], ["Message with Nitro", "4,000"], ["Bot or webhook message", "2,000"], ["Embed title", "256"], ["Embed description", "4,096"], ["Embed field name", "256"], ["Embed field value", "1,024"], ["Embed footer", "2,048"], ["All embed text in one message", "6,000"], ["Channel topic", "1,024"]] },
        paragraphs: ["Discord can change these values, so check its developer documentation if you are building a bot."],
      },
      {
        h2: "Characters that count without being visible",
        list: [
          "<strong>Formatting marks:</strong> the asterisks in bold text and the backticks around code are part of the message.",
          "<strong>Custom emoji:</strong> these are sent as a code with a name and a long ID number. One custom emoji can use more than 20 characters.",
          "<strong>Mentions:</strong> a user mention is sent as an ID in angle brackets, not as the short name you see.",
          "<strong>Line breaks and spaces:</strong> each one counts.",
        ],
      },
      {
        h2: "Posting something longer",
        paragraphs: [
          "Split the text at a paragraph break, so each message reads well alone. If the split falls inside a code block, close the block in the first message and open a new one in the second.",
          "This counter counts most emoji as two characters or more, because that is how browsers store them. Discord may show a slightly different number, so leave a small margin.",
        ],
      },
    ],
    faqs: [
      { q: "What happens if my message is over the limit?", a: "Discord does not send it as a normal message. A bot that sends more than 2,000 characters receives an error from the API." },
      { q: "Do attachments use up the limit?", a: "No. Files and images do not reduce the text limit, but a pasted link counts as text." },
    ],
  },
  "dmarc-record-generator.html": {
    meta: { directAnswer: "The simplest valid DMARC record is v=DMARC1; p=none, published as a TXT record at _dmarc.yourdomain. Add a rua address to receive reports, then move to quarantine and reject." },
    sections: [
      {
        h2: "What each policy does to failing mail",
        table: { headers: ["Policy", "Effect on mail that fails DMARC", "When to use it"], rows: [["p=none", "Delivered as normal, but reported", "First weeks, while you find all your senders"], ["p=quarantine", "Usually sent to spam", "When your real mail passes"], ["p=reject", "Refused by the receiving server", "When reports show no real mail failing"]] },
      },
      {
        h2: "What a pass means",
        paragraphs: [
          "A message passes DMARC when SPF or DKIM passes and the domain it checked matches the visible From domain. This match is called alignment.",
          "Newsletters often fail for this reason. SPF passes for the email provider's domain, not for yours. Set up DKIM with your own domain at every service that sends for you.",
        ],
      },
      {
        h2: "Notes on the tags",
        list: [
          "<strong>rua:</strong> reports arrive as XML files, usually once a day from each large provider. Use a separate mailbox. If it is on another domain, that domain must publish a DNS record that allows it.",
          "<strong>pct:</strong> this applied the policy to a share of failing mail. The updated standard from 2026, RFC 9989, removed it. Leave it at 100. For a gradual start, the new standard has t=y, which asks receivers to apply the next weaker policy.",
          "<strong>One record only:</strong> two DMARC records on the same name make both invalid.",
        ],
      },
    ],
    faqs: [
      { q: "Is DMARC required by Gmail and Yahoo?", a: "Both require bulk senders to publish a DMARC record. A policy of p=none is enough for that rule. Gmail treats about 5,000 messages a day to Gmail accounts as bulk." },
      { q: "Do subdomains need their own record?", a: "Not usually. They inherit the policy of the main domain unless they publish their own record or the main record has an sp tag. This tool does not add sp." },
    ],
  },
  "drywall-calculator.html": {
    meta: { directAnswer: `For 800 sq ft of wall with 10% waste you need ${up(880 / 32)} sheets of 4 × 8 drywall. Each sheet covers 32 sq ft.` },
    sections: [
      {
        h2: "Measuring a room",
        paragraphs: [
          "Add the lengths of all walls and multiply by the ceiling height. Add length × width if you will cover the ceiling too.",
          `Example: a 12 × 14 ft room with 8 ft walls has 52 ft of wall, or 416 sq ft. The ceiling adds 168 sq ft. The total of 584 sq ft plus 10% waste needs ${up(584 * 1.1 / 32)} sheets.`,
          "Do not subtract normal doors and windows. The pieces cut out are rarely useful elsewhere. Subtract only large openings, such as a garage door.",
        ],
      },
      {
        h2: "Sheets by area",
        table: { headers: ["Area", "No waste", "10% waste", "15% waste"], rows: [200, 400, 600, 800, 1000, 1600].map((a) => [`${num(a)} sq ft`, ...[0, 10, 15].map((w) => String(up((a * (1 + w / 100)) / 32)))]) },
      },
      {
        h2: "Picking the sheet",
        list: [
          "<strong>1/2 inch</strong> is the usual thickness for walls.",
          "<strong>5/8 inch</strong> is stiffer and is common on ceilings. Fire-rated Type X board is often required between a garage and a house.",
          "<strong>Moisture-resistant board</strong> suits bathrooms, but tile in a shower needs a proper backer board.",
          "<strong>4 × 12 sheets</strong> cover 48 sq ft and leave fewer joints. To convert, multiply the tool's result by 2/3 and round up.",
        ],
      },
    ],
    faqs: [
      { q: "How many screws will I need?", a: "A common planning figure is about one screw per square foot, or roughly 32 for each 4 × 8 sheet. Ceilings need closer spacing. Follow the board maker's instructions." },
      { q: "Does the count cover both sides of a wall?", a: "Only if you enter both. For a new partition wall, double its area because each face needs its own sheets." },
    ],
  },
  "duplicate-word-finder.html": {
    meta: { directAnswer: "Paste your text to see every word that appears more than once, with its count, most frequent first. Upper and lower case are treated as the same word." },
    sections: [
      {
        h2: "How to read the list",
        paragraphs: [
          "The sample text \"the quick the brown fox\" gives \"2× the\". Every other word appears once, so it is not listed.",
          "In a normal English text, the top of the list is always small words such as the, and, of and to. Ignore them. Look for the first nouns, verbs and adjectives further down. Those are the repeats that readers notice.",
        ],
      },
      {
        h2: "What counts as the same word",
        table: { headers: ["Text", "Result"], rows: [["Apple, apple, APPLE", "Counted as one word, 3 times"], ["don't, don’t", "Same word with either apostrophe style"], ["run, runs, running", "Three separate words"], ["well-known", "Two words: well and known"], ["2026, 50%", "Numbers are not counted"], ["café, नमस्ते", "Accented letters and other alphabets work"]] },
      },
      {
        h2: "Deciding what to change",
        list: [
          "<strong>Typing errors:</strong> a doubled word such as \"the the\" is hard to see at a line break. The tool shows counts but not positions, so use your editor's search to find it.",
          "<strong>Weak repeats:</strong> very, really, just and actually can often be deleted with no loss.",
          "<strong>Useful repeats:</strong> keep technical terms the same. Changing \"invoice\" to \"bill\" and back confuses readers.",
          "<strong>Distance matters:</strong> a word used twice in one sentence stands out more than a word used ten times in a long report.",
        ],
      },
    ],
    faqs: [
      { q: "Can it find repeated phrases?", a: "No. It counts single words. To check a phrase, search for it in your text editor." },
      { q: "Does it work for Chinese or Japanese?", a: "Not well. These languages do not put spaces between words, so a whole phrase is read as one word." },
    ],
  },
  "em-to-px-converter.html": {
    meta: { directAnswer: "Pixels = em × parent font size. With the browser default of 16px, 1em is 16px, 1.125em is 18px and 1.5em is 24px." },
    sections: [
      {
        h2: "Em values at different font sizes",
        table: { headers: ["Em", "Parent 14px", "Parent 16px", "Parent 18px", "Parent 20px"], rows: [0.75, 0.875, 1, 1.125, 1.25, 1.5, 2].map((e) => [String(e), ...[14, 16, 18, 20].map((b) => `${+(e * b).toFixed(2)}px`)]) },
      },
      {
        h2: "Which font size is the base?",
        paragraphs: [
          "It depends on the property. For font-size, em refers to the font size of the parent element. For padding, margin, width and most other properties, em refers to the font size of the element itself.",
          "Example: a button has font-size 1.25em inside a 16px parent, so its text is 20px. Padding of 1em on that button is then 20px, not 16px. Enter 20 as the base when you convert the padding.",
        ],
      },
      {
        h2: "Why nested em text grows",
        paragraphs: ["Em values multiply through the page. With font-size 1.2em on every level and a 16px start:"],
        list: [
          `Level 1: 16 × 1.2 = ${(16 * 1.2).toFixed(2)}px`,
          `Level 2: 19.2 × 1.2 = ${(16 * 1.44).toFixed(2)}px`,
          `Level 3: 23.04 × 1.2 = ${(16 * 1.728).toFixed(2)}px`,
          "Nested lists are the most common place for this problem. Use rem there, because rem always refers to the root element.",
        ],
      },
    ],
    faqs: [
      { q: "When is em better than rem?", a: "Use em when spacing should follow the size of its own text, such as padding in buttons and badges. Use rem for body text, headings and page layout." },
      { q: "What does em mean in a media query?", a: "It uses the browser's default font size, normally 16px. A font size set on the html element in your CSS does not change it. So 48em is usually 768px." },
    ],
  },
  "fence-calculator.html": {
    meta: { directAnswer: "A straight 120 ft fence with posts every 8 ft needs 16 posts and 15 sections. Posts = length ÷ spacing, rounded up, plus 1." },
    sections: [
      {
        h2: "Posts by fence length and spacing",
        table: { headers: ["Fence length", "6 ft spacing", "8 ft spacing", "10 ft spacing"], rows: [50, 100, 120, 150, 200, 300].map((L) => [`${L} ft`, ...[6, 8, 10].map((s) => `${Math.ceil(L / s) + 1} posts`)]) },
        paragraphs: ["If the length does not divide evenly, one section is shorter. You can also make every section slightly narrower. A 100 ft fence at 8 ft spacing has 13 sections of about 7 ft 8 in."],
      },
      {
        h2: "Corners, gates and closed yards",
        list: [
          "<strong>Closed loop:</strong> a fence that returns to its start needs one post less, because the first and last post are the same.",
          "<strong>Corners:</strong> run the tool for each side, add the posts, then subtract one for each shared corner.",
          "<strong>Gates:</strong> subtract the gate opening from the length and treat each side as its own fence. Gate posts carry more load and are often thicker.",
          "<strong>Against a house:</strong> the end post can sometimes be replaced by a rail fixed to the wall.",
        ],
      },
      {
        h2: "Post length and depth",
        paragraphs: [
          "A common rule is to bury about one third of the post. A 6 ft fence then uses 8 ft or 9 ft posts, with 2 to 3 ft in the ground. In cold regions the hole should reach below the frost line.",
          "Before you dig in the US, call 811 to have buried utility lines marked. The service is free.",
        ],
      },
    ],
    faqs: [
      { q: "What spacing should I choose?", a: "Match the panel width. Ready-made panels are usually 6 ft or 8 ft wide. For tall solid fences in windy places, 6 ft is stronger." },
      { q: "Do I need a permit?", a: "Often there is a height limit, commonly lower in front yards than in back yards. Check your city rules, any homeowners association rules and your property line first." },
    ],
  },
  "fuel-efficiency.html": {
    meta: { directAnswer: `Fuel efficiency = distance ÷ fuel used. A 400 km trip on 28 litres is ${(400 / 28).toFixed(2)} km/L, which equals ${(2800 / 400).toFixed(1)} L/100 km or about ${(400 / 28 * 2.352146).toFixed(1)} US mpg.` },
    sections: [
      {
        h2: "km/L compared with other units",
        table: { headers: ["km/L", "L/100 km", "US mpg", "UK mpg"], rows: [8, 10, 12, 15, 18, 20, 25].map((k) => [String(k), (100 / k).toFixed(1), (k * 2.352146).toFixed(1), (k * 2.824809).toFixed(1)]) },
        paragraphs: ["A higher number is better for km/L and mpg. For L/100 km, a lower number is better. UK mpg is higher than US mpg for the same car because the UK gallon is larger."],
      },
      {
        h2: "Measuring with the full tank method",
        list: [
          "Fill the tank until the pump stops by itself, then reset the trip meter.",
          "Drive normally, ideally 300 km or more.",
          "Fill up again, at the same pump if possible.",
          "Enter the trip distance and the litres from the second fill. That amount is the fuel you used.",
        ],
      },
      {
        h2: "From efficiency to trip cost",
        paragraphs: [
          `Fuel needed is distance ÷ km/L. At ${(400 / 28).toFixed(2)} km/L, a 250 km trip needs ${(250 / (400 / 28)).toFixed(1)} litres. Multiply that by the price per litre to get the cost.`,
          "One tank is only a sample. Short city trips, heavy traffic, air conditioning, low tire pressure and high speed all lower the figure. Average three or four fills for a number you can trust.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my result lower than the official figure?", a: "Official figures come from a laboratory test with a fixed driving cycle. Real traffic, hills, load and weather normally use more fuel." },
      { q: "Can I use miles or gallons?", a: "Convert first. One mile is 1.609 km and one US gallon is 3.785 litres. The tool expects kilometres and litres." },
    ],
  },
  "golden-ratio-calculator.html": {
    meta: { directAnswer: "Divide the total by 1.618 to get the long part. A length of 1000 splits into 618.034 and 381.966. The whole is to the long part as the long part is to the short part." },
    sections: [
      {
        h2: "Golden splits of common lengths",
        paragraphs: ["The unit does not matter. Use pixels, inches or centimeters."],
        table: { headers: ["Total", "Long part (61.8%)", "Short part (38.2%)"], rows: [100, 500, 960, 1200, 1440, 1920].map((L) => { const a = L / ((1 + Math.sqrt(5)) / 2); return [String(L), a.toFixed(1), (L - a).toFixed(1)]; }) },
      },
      {
        h2: "Where designers use it",
        list: [
          "<strong>Content and sidebar:</strong> a 1200px layout becomes about 742px and 458px.",
          "<strong>Rectangle:</strong> for a golden rectangle, divide the width by 1.618 to get the height. A width of 800 gives about 494.",
          "<strong>Type sizes:</strong> multiply body text by 1.618 for a strong heading step. 16px gives about 26px.",
          "<strong>Cropping:</strong> place the subject 38% from one edge of the photo instead of in the center.",
        ],
      },
      {
        h2: "The number behind it",
        paragraphs: [
          "The golden ratio is (1 + √5) ÷ 2, or about 1.6180339887. It never ends or repeats. Ratios of neighboring Fibonacci numbers come close to it: 55 ÷ 34 is 1.6176 and 89 ÷ 55 is 1.6182.",
          "It is a proportion, not a rule of beauty. Claims that famous buildings and paintings were based on it are often unproven. Use it as a starting point and adjust by eye.",
        ],
      },
    ],
    faqs: [
      { q: "I know the short part. How do I find the rest?", a: "Multiply the short part by 1.618 to get the long part, and by 2.618 to get the total. A short part of 300 gives about 485 and 785." },
      { q: "Is it the same as the rule of thirds?", a: "No. The rule of thirds splits a length at 33.3% and 66.7%. The golden ratio splits it at 38.2% and 61.8%, a little closer to the center." },
    ],
  },
  "heart-rate-zone-calculator.html": {
    meta: { directAnswer: "At age 35, the estimated maximum heart rate is 220 − 35 = 185 bpm. Zone 2, at 60% to 70% of that, is 111 to 130 bpm." },
    sections: [
      {
        h2: "Zones by age",
        paragraphs: ["Beats per minute, from the same formula as the tool."],
        table: { headers: ["Age", "Max", "Zone 1", "Zone 2", "Zone 3", "Zone 4"], rows: [20, 30, 40, 50, 60, 70].map((a) => { const m = 220 - a; return [String(a), String(m), ...[[0.5, 0.6], [0.6, 0.7], [0.7, 0.8], [0.8, 0.9]].map(([l, h]) => `${Math.round(m * l)}–${Math.round(m * h)}`)]; }) },
      },
      {
        h2: "What each zone feels like",
        list: [
          "<strong>Zone 1:</strong> very easy. Warm-up, cool-down and recovery.",
          "<strong>Zone 2:</strong> you can speak in full sentences. Most endurance training happens here.",
          "<strong>Zone 3:</strong> you can say short sentences. Steady, moderate work.",
          "<strong>Zone 4:</strong> only a few words at a time. Hard intervals.",
          "<strong>Above 90%:</strong> often called zone 5. It is near maximum effort for short periods. The tool does not list it.",
        ],
      },
      {
        h2: "How accurate is 220 minus age?",
        paragraphs: [
          "It is an average for a population. Many people have a true maximum 10 or more beats above or below it. Another published formula, 208 − 0.7 × age, gives 183.5 at age 35 and higher values than 220 − age for people over 40.",
          "If the talk test and the zone disagree, trust how the effort feels. Beta blockers and some other medicines lower heart rate, so these zones may not apply.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to train in zone 4?", a: "For many healthy people, short hard intervals are fine after an easy base. Ask a clinician first if you have a heart condition, chest pain, dizziness or are new to hard exercise." },
      { q: "Why does my watch show different zones?", a: "Many watches use your resting heart rate or a measured maximum as well as age. That moves the zone limits." },
    ],
  },
  "hmac-generator.html": {
    meta: { directAnswer: "HMAC-SHA256 combines a secret key and a message into a 64-character hex signature. Anyone with the same key can check that the message is genuine and unchanged." },
    sections: [
      {
        h2: "Check your own code with a known example",
        paragraphs: ["Enter these values here and in your program. If the results differ, the problem is in how your code builds the key or the message."],
        table: { headers: ["Key", "Message", "HMAC-SHA256 starts with"], rows: [["Jefe", "what do ya want for nothing?", hmac("Jefe", "what do ya want for nothing?").slice(0, 16)], ["secret", "hello", hmac("secret", "hello").slice(0, 16)], ["secret", "Hello", hmac("secret", "Hello").slice(0, 16)]] },
      },
      {
        h2: "Why a webhook signature does not match",
        list: [
          "<strong>The body was changed.</strong> Sign the raw request body, before any JSON parsing. A single extra space gives a completely different result.",
          "<strong>Extra text is part of the message.</strong> Some services sign a timestamp and the body together. Read the exact format in their documentation.",
          "<strong>The key is encoded.</strong> This tool reads the key as plain UTF-8 text. If your secret is hex or Base64 that must be decoded first, the result here will differ.",
          "<strong>Different output format.</strong> The tool shows lowercase hex. Some services send Base64 or add a prefix such as sha256=.",
          "<strong>A hidden line break.</strong> Copying a secret from a file can add one at the end.",
        ],
      },
      {
        h2: "HMAC, hash and encryption",
        paragraphs: ["A plain SHA-256 hash has no key, so an attacker can change a message and create a new hash. HMAC needs the key. It does not hide the message, so use encryption if the content is private."],
      },
    ],
    faqs: [
      { q: "How long should the secret key be?", a: "Use at least 32 random bytes for HMAC-SHA256. A short or guessable word can be found by trying many keys against one signed message." },
      { q: "How should my server compare signatures?", a: "Use a constant-time comparison function from your language's crypto library. A normal string comparison can leak information through its timing." },
    ],
  },
  "horsepower-calculator.html": {
    meta: { directAnswer: `Horsepower = torque (lb-ft) × RPM ÷ 5,252. An engine making 250 lb-ft at 5,500 RPM produces ${(250 * 5500 / 5252).toFixed(1)} hp.` },
    sections: [
      {
        h2: "Horsepower at different torque and RPM",
        table: { headers: ["RPM", "150 lb-ft", "250 lb-ft", "400 lb-ft"], rows: [2000, 3000, 4000, 5252, 6000, 7000].map((r) => [num(r), ...[150, 250, 400].map((t) => `${(t * r / 5252).toFixed(1)} hp`)]) },
        paragraphs: ["At 5,252 RPM, horsepower and torque are the same number. Below that speed torque is the larger number, and above it horsepower is larger. On any dyno chart in hp and lb-ft, the two lines cross at that point."],
      },
      {
        h2: "Where 5,252 comes from",
        paragraphs: ["One horsepower is 33,000 foot-pounds of work per minute. One turn of the shaft is 2π radians. 33,000 ÷ 2π = 5,252. The formula is exact physics, so the result is only as good as your torque figure."],
      },
      {
        h2: "Getting the right inputs",
        list: [
          "<strong>Use torque at that RPM.</strong> Do not combine peak torque with the RPM of peak power. They happen at different speeds, and the result would be too high.",
          "<strong>Torque in Nm:</strong> multiply by 0.7376 to get lb-ft. 340 Nm is about 251 lb-ft.",
          "<strong>Wheel or crank:</strong> a chassis dyno measures at the wheels. The figure is lower than the maker's crank figure, because the drivetrain absorbs some power.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert the result to kilowatts?", a: `Multiply by 0.7457. The default ${(250 * 5500 / 5252).toFixed(1)} hp is about ${(250 * 5500 / 5252 * 0.7457).toFixed(0)} kW.` },
      { q: "Can I calculate torque from horsepower?", a: "Yes. Torque = horsepower × 5,252 ÷ RPM. For 300 hp at 6,000 RPM, torque is 262.6 lb-ft." },
    ],
  },
  "hourly-wage-calculator.html": {
    meta: { directAnswer: "A $65,000 salary is $31.25 an hour at 40 hours a week for 52 weeks. In the other direction, $25 an hour is $52,000 a year." },
    sections: [
      {
        h2: "US salaries as hourly pay",
        paragraphs: ["Based on 2,080 hours a year, before tax."],
        table: { headers: ["Annual salary", "Hourly", "Weekly", "Every two weeks"], rows: [35000, 50000, 65000, 80000, 100000, 150000].map((s) => [usd(s), usd(s / 2080, 2), usd(s / 52, 2), usd(s / 26, 2)]) },
      },
      {
        h2: "A quick check without a calculator",
        paragraphs: [
          "To go from hourly to yearly, double the rate and add three zeros. $25 becomes $50,000. The exact figure is $52,000, because the shortcut uses 2,000 hours instead of 2,080.",
          "To go from yearly to hourly, drop three zeros and divide by two.",
        ],
      },
      {
        h2: "Comparing an hourly job with a salaried job",
        list: [
          "<strong>Paid time off:</strong> with a salary, holidays are paid, so keep 52 weeks. If an hourly job does not pay for time off, enter the weeks you will really work, such as 50.",
          "<strong>Overtime:</strong> in the US, most hourly workers must get 1.5 times their rate after 40 hours in a week. Many salaried workers are exempt from this rule.",
          "<strong>Benefits:</strong> health insurance and a retirement match can be worth thousands of dollars a year and do not appear in the hourly figure.",
        ],
      },
    ],
    faqs: [
      { q: "Is the hourly figure before or after tax?", a: "Before tax. Federal, state, Social Security and Medicare amounts are taken from it, so your paycheck will be lower." },
      { q: "Why do some offices use 2,087 hours?", a: "The US federal government uses 2,087 hours as an average over many years, because the calendar does not contain exactly 52 weeks. The difference is about 0.3%." },
    ],
  },
  "image-resizer.html": {
    meta: { directAnswer: "Set a maximum width and the height follows in proportion. A 4000 × 3000 photo with a maximum width of 800 becomes 800 × 600. The result downloads as a PNG file." },
    sections: [
      {
        h2: "What a new width does to a 4000 × 3000 photo",
        table: { headers: ["Max width", "New size", "Pixels kept", "Good for"], rows: [[1920, "Full-width web banner"], [1200, "Blog image or link preview"], [800, "Article image or email"], [400, "Thumbnail"], [150, "Small avatar"]].map(([w, u]) => [`${w}px`, `${w} × ${Math.round(w * 0.75)}`, `${((w * w * 0.75) / 12e6 * 100).toFixed(1)}%`, u]) },
      },
      {
        h2: "Why the file can be larger than expected",
        paragraphs: [
          "The download is always PNG, also when you start with a JPG. PNG keeps every pixel exactly, so photos in this format are large. A small width change on a JPG can even give a bigger file.",
          "For photos on a website, resize first and then convert the result to JPG or WebP. For logos, icons and screenshots, PNG is the right format and keeps transparent areas.",
        ],
      },
      {
        h2: "Limits to know about",
        list: [
          "<strong>It never enlarges.</strong> If the image is narrower than the maximum, it keeps its size.",
          "<strong>Width only.</strong> To reach a certain height, work out the width first: target height × original width ÷ original height.",
          "<strong>Animated GIFs</strong> become a single still image.",
          "<strong>Photo data is removed.</strong> Camera details and GPS location are not copied to the new file.",
          "<strong>Keep the original.</strong> Removed pixels cannot be restored later.",
        ],
      },
    ],
    faqs: [
      { q: "Is my picture uploaded?", a: "No. The browser on your device draws the smaller image and saves it. The file does not leave your computer or phone." },
      { q: "What width should I use for sharp images on phones?", a: "Use about twice the width at which the image is shown. Many screens have two or more physical pixels per CSS pixel, so a 400px slot looks sharp with an 800px image." },
    ],
  },
  "inflation-calculator.html": {
    meta: { directAnswer: `At 6% inflation a year, something that costs 10,000 today will cost about ${num(10000 * Math.pow(1.06, 10))} in 10 years. That is ${((Math.pow(1.06, 10) - 1) * 100).toFixed(0)}% more.` },
    sections: [
      {
        h2: "What 10,000 today becomes",
        table: { headers: ["Years", "2%", "4%", "6%", "8%"], rows: [5, 10, 15, 20, 30].map((y) => [String(y), ...[2, 4, 6, 8].map((r) => num(10000 * Math.pow(1 + r / 100, y)))]) },
        paragraphs: ["Inflation compounds. Each year's rise is added to a price that has already risen, so 6% for 10 years is more than 60%."],
      },
      {
        h2: "The same result seen from the other side",
        paragraphs: [
          `If you keep 10,000 in cash, its buying power falls. Divide instead of multiplying: 10,000 ÷ ${Math.pow(1.06, 10).toFixed(4)} = ${num(10000 / Math.pow(1.06, 10))}. After 10 years, the cash buys what ${num(10000 / Math.pow(1.06, 10))} buys today.`,
          "For a fast estimate, divide 72 by the rate. At 6%, prices double in about 12 years.",
        ],
      },
      {
        h2: "Using it for a savings goal",
        list: [
          "<strong>Pick the right rate.</strong> School fees and medical costs often rise faster than general prices. Use a higher rate for them.",
          "<strong>Check your real return.</strong> With an 8% return and 6% inflation, the real gain is 1.08 ÷ 1.06 − 1, or about 1.9% a year. It is not exactly 2%.",
          "<strong>Test a range.</strong> Inflation changes each year. Run one low and one high rate.",
        ],
      },
    ],
    faqs: [
      { q: "Does this use official inflation data?", a: "No. It applies the single rate you enter to every year. For past prices, use the consumer price index from your national statistics office." },
      { q: "Which currency does it use?", a: "Any. The formula only scales the amount, so the result is in the same currency you entered." },
    ],
  },
  "irr-calculator.html": {
    meta: { directAnswer: `IRR is the yearly rate at which discounted cash inflows equal the initial investment. Investing $50,000 for inflows of $15,000, $18,000, $22,000, $25,000 and $30,000 gives an IRR of ${(irr * 100).toFixed(2)}%.` },
    sections: [
      {
        h2: "Proof for the default numbers",
        paragraphs: [`Each inflow is divided by (1 + ${(irr * 100).toFixed(2)}%) once for every year. The discounted values add up to the $50,000 that was invested.`],
        table: { headers: ["Year", "Inflow", "Value today at the IRR"], rows: [...irrFlows.map((c, i) => [String(i + 1), usd(c), usd(c / Math.pow(1 + irr, i + 1))]), ["Total", usd(110000), usd(npv(irr) + 50000)]] },
      },
      {
        h2: "Is this IRR good?",
        paragraphs: [
          "Compare it with your cost of capital, or with the return on another investment of similar risk. If the IRR is higher, the project adds value on paper.",
          "Do not choose between projects by IRR alone. A 40% IRR on $1,000 earns less money than 20% on $100,000. Net present value shows the amount in dollars, so look at both.",
        ],
      },
      {
        h2: "Entering cash flows",
        list: [
          "<strong>No thousands separators.</strong> Write 15000, not 15,000. The comma separates years.",
          "<strong>One value for each year, in order.</strong> Use 0 for a year with no cash.",
          "<strong>Include the sale value</strong> in the last year if you plan to sell the asset.",
          "<strong>Losses:</strong> a year with an extra cost can be negative. If the signs change more than once, several IRRs can exist and the tool shows only one.",
        ],
      },
    ],
    faqs: [
      { q: "What does a negative IRR mean?", a: "The inflows add up to less than the investment. You get back only part of your money." },
      { q: "Can I use monthly cash flows?", a: "Yes, but the result is then a monthly rate. Convert it to a yearly rate with (1 + monthly rate) to the power of 12, minus 1." },
    ],
  },
  "kebab-case-converter.html": {
    meta: { directAnswer: "Kebab-case writes words in lower case with hyphens between them. \"Best Running Shoes 2026\" becomes best-running-shoes-2026." },
    sections: [
      {
        h2: "Input and output examples",
        table: { headers: ["Input", "Output"], rows: ["Best Running Shoes 2026", "Hello, World!", "backgroundColor", "user_profile_image", "Don't stop", "Café menu"].map((s) => [s, kebab(s)]) },
        paragraphs: ["A single camelCase name is split at its capital letters. In text with spaces, capitals only become lower case, so a brand name such as iPhone stays one word."],
      },
      {
        h2: "Where hyphens are the standard",
        list: [
          "<strong>Page addresses:</strong> Google recommends hyphens instead of underscores between words in a URL.",
          "<strong>CSS:</strong> property names such as background-color, and most class names.",
          "<strong>HTML:</strong> data attributes, such as data-user-id. Custom element names must contain a hyphen.",
          "<strong>Packages and repositories:</strong> many npm packages and Git repositories are named this way.",
        ],
      },
      {
        h2: "Before you use the result as a URL",
        paragraphs: [
          "Shorten it. Remove small words such as the, a and of when the meaning stays clear. Three to five words are easy to read and share.",
          "Accented letters are kept. They work in modern browsers but turn into percent codes when some apps copy the address. Replace é with e if you want a plain address.",
          "Do not change the address of a page that is already live unless you also add a redirect.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use kebab-case for variable names?", a: "Not in JavaScript, Python, Java or most other languages. They read the hyphen as a minus sign. Use camelCase or snake_case for variables." },
      { q: "Can I convert a list of titles at once?", a: "No. Line breaks are treated like spaces, so the whole list becomes one long name. Convert one title at a time." },
    ],
  },
  "led-resistor-calculator.html": {
    meta: { directAnswer: "Resistor = (supply voltage − LED forward voltage) ÷ LED current. For a 5 V supply and a 2 V red LED at 20 mA, use 150 Ω." },
    sections: [
      {
        h2: "Resistor values for common LEDs",
        paragraphs: ["Calculated for 20 mA. Forward voltages are typical, so check the datasheet of your LED."],
        table: { headers: ["LED color", "Forward voltage", "5 V supply", "9 V supply", "12 V supply"], rows: [["Red", 2.0], ["Yellow", 2.1], ["Blue or white", 3.2]].map(([c, v]) => [c, `${v.toFixed(1)} V`, ...[5, 9, 12].map((s) => `${Math.round((s - v) / 0.02)} Ω`)]) },
      },
      {
        h2: "Choosing a part you can buy",
        paragraphs: [
          "Resistors come in standard values, such as 100, 120, 150, 180, 220, 270, 330, 390 and 470 Ω. If your result is between two values, take the higher one. The LED will be slightly dimmer and will last longer.",
          "The default circuit wastes 0.06 W in the resistor. The tool doubles this to 0.12 W for safety, so a common 1/4 W resistor is fine.",
        ],
      },
      {
        h2: "Several LEDs and other mistakes",
        list: [
          "<strong>In series:</strong> add the forward voltages. Three red LEDs need 6 V. On 12 V at 20 mA, that gives 300 Ω.",
          "<strong>In parallel:</strong> give each LED its own resistor. With a shared one, the LED with the lowest voltage takes most of the current.",
          "<strong>Supply too low:</strong> a blue LED on 3 V has no voltage left for the resistor, and may not light properly.",
          "<strong>Microcontroller pins:</strong> many cannot supply 20 mA safely. Modern LEDs are often bright enough at 2 to 10 mA.",
        ],
      },
    ],
    faqs: [
      { q: "Does the resistor go before or after the LED?", a: "Either side works. The current is the same everywhere in a series circuit. The LED itself must face the right way: the long leg goes toward plus." },
      { q: "Can I use this for high-power LEDs?", a: "Not well. LEDs of 1 W or more change with temperature and waste a lot of heat in a resistor. Use a constant-current driver." },
    ],
  },
  "marathon-pace-calculator.html": {
    meta: { directAnswer: `A 4-hour marathon needs a pace of ${paceOf(240, 26.2)} per mile, or about ${paceOf(240, 42.195)} per kilometer.` },
    sections: [
      {
        h2: "Pace for common marathon goals",
        table: { headers: ["Finish time", "Pace per mile", "Pace per km", "Half marathon split"], rows: [180, 210, 225, 240, 270, 300, 330].map((m) => [`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`, paceOf(m, 26.2), paceOf(m, 42.195), `${Math.floor(m / 120)}:${String(Math.floor((m / 2) % 60)).padStart(2, "0")}${m % 2 ? ":30" : ""}`]) },
      },
      {
        h2: "Why your watch shows a longer distance",
        paragraphs: [
          "The course is measured along the shortest possible line. Runners take wider turns and pass others, so many finish with 26.4 or 26.5 miles on the watch.",
          `Plan for that. To finish 26.5 miles in 4 hours, you need ${paceOf(240, 26.5)} per mile on your watch, not ${paceOf(240, 26.2)}. Enter 26.5 as the distance to get this figure.`,
        ],
      },
      {
        h2: "Using the pace on race day",
        list: [
          "<strong>Start controlled.</strong> The first miles feel easy. Going 20 seconds per mile too fast there often costs much more time at the end.",
          "<strong>Add stops.</strong> Walking through aid stations can take several minutes in total. Set a goal time that is a little faster to allow for it.",
          "<strong>Adjust for heat and hills.</strong> The calculator assumes an even pace on a flat course in cool weather.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use this for a half marathon or a 10K?", a: "Yes. Change the distance to 13.1 miles for a half marathon or 6.2 miles for a 10K, and enter your goal time." },
      { q: "Can I predict my marathon from my half marathon?", a: "Doubling the time is too optimistic for most people. A common rough guide is double the half marathon time plus 10 to 20 minutes, depending on training." },
    ],
  },
  "md5-hash.html": {
    meta: { directAnswer: `MD5 turns any text into a 32-character hex code (128 bits). The MD5 of "hello" is ${md5("hello")}. It is fine for spotting accidental changes but not for security.` },
    sections: [
      {
        h2: "Known MD5 values",
        table: { headers: ["Text", "MD5"], rows: [["(empty)", md5("")], ["hello", md5("hello")], ["Hello", md5("Hello")], ["password", md5("password")]] },
        paragraphs: ["Changing one letter from lower to upper case changes the whole code. The length is always 32 characters, for one word or a full book."],
      },
      {
        h2: "Safe and unsafe uses",
        list: [
          "<strong>Fine:</strong> checking that a copied file was not damaged, finding duplicate records, and building cache keys.",
          "<strong>Needed by old systems:</strong> some older databases and APIs still expect an MD5 value.",
          "<strong>Unsafe for passwords:</strong> modern graphics cards test billions of MD5 guesses per second. Use bcrypt, scrypt or Argon2.",
          "<strong>Unsafe for signatures:</strong> people can create two different files with the same MD5. Use SHA-256 to prove that a file is genuine.",
        ],
      },
      {
        h2: "When your result does not match",
        paragraphs: [
          "The usual cause is an invisible character. The Linux command echo adds a line break at the end, so its MD5 differs from the one shown here. Use echo -n instead.",
          "Text encoding also matters for letters such as é. This tool uses UTF-8. A system that uses an older encoding gives a different code for the same visible text.",
        ],
      },
    ],
    faqs: [
      { q: "Can MD5 be reversed?", a: "There is no way to calculate the text back from the code. But short or common texts can be found in large lists of precomputed hashes, so an MD5 does not hide them." },
      { q: "Can I hash a file here?", a: "No, only text. On a computer, use md5sum on Linux, md5 on a Mac, or certutil -hashfile with the MD5 option on Windows." },
    ],
  },
  "minify-css.html": {
    meta: { directAnswer: `Minifying removes comments, line breaks and extra spaces from CSS without changing how the page looks. The small sample below shrinks from ${cssSample.length} to ${cssSmall.length} characters.` },
    sections: [
      {
        h2: "Before and after",
        paragraphs: ["Input: a comment, a rule for .btn and .btn-large, and two declarations on separate lines with spaces.", `Output: ${cssSmall}`],
      },
      {
        h2: "What is changed and what is kept",
        table: { headers: ["Part of the CSS", "Result"], rows: [["Comments", "Removed, including license comments"], ["Line breaks, tabs, repeated spaces", "Reduced to one space or none"], ["Spaces around braces, commas and semicolons", "Removed"], ["Text in quotes, such as content values", "Not changed"], ["Spaces inside calc()", "Kept, because calc() needs them"], ["Colors, zeros and the last semicolon", "Not shortened"], ["Unused or duplicate rules", "Not removed"]] },
      },
      {
        h2: "Practical advice",
        list: [
          "<strong>Keep the original file.</strong> Edit that version and create the minified copy again after each change.",
          "<strong>Use plain CSS only.</strong> Sass and Less allow comments that start with two slashes. Once the lines are joined, such a comment would hide the code after it. Compile to CSS first.",
          "<strong>Turn on compression too.</strong> Gzip or Brotli on the server usually saves more than minifying. The two work well together.",
          "<strong>Fix errors first.</strong> The tool does not check your code. A missing brace stays missing and is harder to find in one long line.",
        ],
      },
    ],
    faqs: [
      { q: "Will minified CSS work differently?", a: "It should not. Only characters that browsers ignore are removed. Test the page once after you upload the new file." },
      { q: "Can I turn minified CSS back into readable code?", a: "A formatter can restore the line breaks and indentation. The comments are gone for good." },
    ],
  },
  "molarity-calculator.html": {
    meta: { directAnswer: "Molarity (M) = mass ÷ molar mass ÷ liters of solution. 58.44 g of table salt (NaCl) made up to 1 L is exactly 1 M." },
    sections: [
      {
        h2: "Mass needed for common solutions",
        table: { headers: ["Compound", "Molar mass (g/mol)", "1 L of 1 M", "250 mL of 0.5 M"], rows: [["NaCl", 58.44], ["NaOH", 40.0], ["KCl", 74.55], ["CaCl₂ (anhydrous)", 110.98], ["Glucose", 180.16]].map(([c, m]) => [c, m.toFixed(2), `${m.toFixed(2)} g`, `${(m * 0.125 + 1e-9).toFixed(2)} g`]) },
        paragraphs: ["To find the mass yourself, multiply molarity × molar mass × liters. Then enter the mass in the tool to check it."],
      },
      {
        h2: "Volume of solution, not volume of water",
        paragraphs: ["Dissolve the solid in part of the water first. Then add water up to the final volume line in a volumetric flask. If you add the solid to a full liter of water, the total volume changes and the molarity is not exact."],
      },
      {
        h2: "Frequent errors",
        list: [
          "<strong>Milliliters:</strong> the volume field uses liters. Enter 250 mL as 0.25.",
          "<strong>Hydrates:</strong> water in the crystal adds mass. Calcium chloride dihydrate is 147.01 g/mol, not 110.98. Use the molar mass printed on the bottle.",
          "<strong>Molality:</strong> this is moles per kilogram of solvent. It is a different quantity.",
          "<strong>Purity:</strong> if a reagent is 97% pure, divide the mass you need by 0.97.",
        ],
      },
    ],
    faqs: [
      { q: "How do I dilute a stock solution?", a: "Use C1 × V1 = C2 × V2. To make 100 mL of 0.1 M from a 1 M stock, take 10 mL of stock and add water up to 100 mL." },
      { q: "How do I read a result such as 1.711e-6 M?", a: "The tool uses scientific notation below 0.001 M. This value is 1.711 × 10⁻⁶ M, or 1.711 micromolar." },
    ],
  },
  "mortgage-payment-calculator.html": {
    meta: { directAnswer: `A $320,000 mortgage at 6.5% for 30 years costs ${usd(mortPay, 2)} a month in principal and interest. Property tax, insurance and HOA fees come on top.` },
    sections: [
      {
        h2: "Payment on $320,000 by rate and term",
        table: { headers: ["Rate", "15 years", "20 years", "30 years"], rows: [5, 5.5, 6, 6.5, 7, 7.5].map((r) => [`${r}%`, ...[15, 20, 30].map((y) => usd(pmt(320000, r, y), 2))]) },
        paragraphs: [`At 6.5%, the 15-year loan costs ${usd(pmt(320000, 6.5, 15) - mortPay)} more each month, but total interest falls from ${usd(mortPay * 360 - 320000)} to ${usd(pmt(320000, 6.5, 15) * 180 - 320000)}.`],
      },
      {
        h2: "From this figure to your full monthly bill",
        list: [
          "<strong>Property tax:</strong> take the yearly bill and divide by 12. A $4,800 bill adds $400 a month.",
          "<strong>Homeowners insurance:</strong> get a quote for the address, because prices differ widely by area.",
          "<strong>Mortgage insurance:</strong> conventional loans usually require it when the down payment is below 20%.",
          "<strong>HOA fees:</strong> these are paid separately and can rise each year.",
        ],
      },
      {
        h2: "Loan amount, not home price",
        paragraphs: [
          "Enter what you will borrow. For a $400,000 home with 20% down, that is $320,000. If closing costs are added to the loan, include them.",
          "Use the interest rate, not the APR. The APR includes fees, so it gives a payment that is too high.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a quarter point change the payment?", a: `On this loan, going from 6.5% to 6.25% lowers the payment from ${usd(mortPay, 2)} to ${usd(pmt(320000, 6.25, 30), 2)}, which is ${usd(mortPay - pmt(320000, 6.25, 30), 2)} a month.` },
      { q: "Will my payment stay the same for the whole term?", a: "With a fixed-rate loan, principal and interest stay the same. The tax and insurance part normally changes every year." },
    ],
  },
  "refinance-calculator.html": {
    meta: { directAnswer: `Refinancing $280,000 from 7.25% to 6% with 28 years left saves ${usd(refiOld - refiNew, 2)} a month. With $4,000 in closing costs, you break even after about ${Math.ceil(4000 / (refiOld - refiNew))} months.` },
    sections: [
      {
        h2: "Find your break-even month",
        paragraphs: [
          `Divide the closing costs by the monthly saving: $4,000 ÷ ${usd(refiOld - refiNew, 2)} = ${(4000 / (refiOld - refiNew)).toFixed(1)} months. If you plan to sell or refinance again before that, you lose money.`,
          "The table uses the default balance and term, with $4,000 in costs.",
        ],
        table: { headers: ["New rate", "Monthly saving", "Break-even"], rows: [6.75, 6.5, 6.25, 6, 5.75, 5.5].map((r) => { const s = refiOld - pmt(280000, r, 28); return [`${r}%`, usd(s, 2), `${Math.ceil(4000 / s)} months`]; }) },
      },
      {
        h2: "The tool keeps the same payoff date",
        paragraphs: [
          "Both payments are calculated over the years you have left. This gives a fair comparison of the two rates.",
          `Many lenders will offer a new 30-year loan instead. The payment on that is lower, ${usd(pmt(280000, 6, 30), 2)} at 6%, but you pay for two extra years. In this example that adds about ${usd(pmt(280000, 6, 30) * 360 - refiNew * 336)} of interest.`,
        ],
      },
      {
        h2: "Costs people forget",
        list: [
          "Points paid to get the lower rate. Add them to the closing costs.",
          "A prepayment penalty on the old loan, if your contract has one.",
          "Costs rolled into the new loan. They are not free, because you pay interest on them. Add them to the balance.",
          "A cash-out amount. It raises the new balance, so the two payments are no longer directly comparable.",
        ],
      },
    ],
    faqs: [
      { q: "What does a negative saving mean?", a: "The new payment is higher than the old one, or the costs are larger than everything you save. On rate and payment alone, that refinance does not pay off." },
      { q: "Does the life-of-loan figure assume I stay until the end?", a: "Yes. It multiplies the monthly saving by all remaining months. If you move earlier, multiply by the months you expect to stay and subtract the costs." },
    ],
  },
  "rent-vs-buy-calculator.html": {
    meta: { directAnswer: `With $2,200 rent and a $450,000 home (20% down, 6.5%), five years of rent costs $132,000 and buying takes ${usd(rvbBuy)} in cash. But about ${usd(rvbEquity)} of the buying figure is home equity you still own.` },
    sections: [
      {
        h2: "Cash paid is not the same as cost",
        paragraphs: ["The tool adds the down payment and 60 mortgage payments. It does not subtract the equity you build. For the default numbers, with no change in the home's price:"],
        table: { headers: ["Item", "Amount"], rows: [["Down payment", usd(90000)], [`60 payments of ${usd(rvbPay, 2)}`, usd(rvbPay * 60)], ["Total cash out", usd(rvbBuy)], ["Equity after 5 years", `−${usd(rvbEquity)}`], ["Cost after equity", usd(rvbBuy - rvbEquity)], ["Five years of rent", usd(132000)]] },
      },
      {
        h2: "Costs to add yourself",
        paragraphs: ["The cost after equity looks lower than rent, but it leaves out several real expenses:"],
        list: [
          "<strong>Property tax and insurance:</strong> together often 1% to 2% of the home value each year.",
          "<strong>Maintenance:</strong> a common planning figure is 1% of the value a year, or $4,500 here.",
          "<strong>Buying and selling:</strong> closing costs and agent fees can take several percent each time.",
          "<strong>Rent increases:</strong> the tool keeps the rent flat for all 60 months.",
          "<strong>The down payment's lost return:</strong> $90,000 could earn interest if you rent.",
        ],
      },
      {
        h2: "How long you stay matters most",
        paragraphs: ["Transaction costs are paid once, so they weigh heavily on a short stay. Someone who may move within two or three years usually takes more risk by buying. A longer stay spreads those costs and gives more time for equity to grow."],
      },
    ],
    faqs: [
      { q: "What does the difference figure show?", a: "It is the buying cash minus the rent. A positive number means buying needs more cash in the first five years. It does not say which choice is better." },
      { q: "Can I change the five-year period?", a: "No. The period is fixed at 60 months and the mortgage term at 30 years." },
    ],
  },
  "rental-yield-calculator.html": {
    meta: { directAnswer: `Gross rental yield = annual rent ÷ property price × 100. Rent of $24,000 a year on a $350,000 property is a ${(24000 / 350000 * 100).toFixed(2)}% gross yield.` },
    sections: [
      {
        h2: "Yield by monthly rent and price",
        table: { headers: ["Monthly rent", "$200,000", "$300,000", "$400,000", "$500,000"], rows: [1200, 1600, 2000, 2500, 3000].map((m) => [usd(m), ...[200000, 300000, 400000, 500000].map((p) => `${(m * 12 / p * 100).toFixed(2)}%`)]) },
        paragraphs: ["The tool needs annual rent. Multiply a monthly rent by 12, or a weekly rent by 52."],
      },
      {
        h2: "From gross yield to net yield",
        paragraphs: [
          "Gross yield ignores every expense. Net yield subtracts them and is the better figure for a decision.",
          `Example: the default property has $8,400 of yearly costs for tax, insurance, repairs and management. $24,000 − $8,400 = $15,600, and $15,600 ÷ $350,000 = ${(15600 / 350000 * 100).toFixed(2)}%. Enter 15600 as the rent to check it.`,
        ],
      },
      {
        h2: "Comparing two properties fairly",
        list: [
          "<strong>Allow for empty months.</strong> One vacant month a year cuts rent by 8.3%. Use 11 months of rent to be careful.",
          "<strong>Include purchase costs.</strong> Add taxes, legal fees and first repairs to the price.",
          "<strong>Ask why a yield is high.</strong> It can mean a low price caused by weak demand, high repairs or difficult tenants.",
          "<strong>Remember growth.</strong> Yield ignores any rise or fall in the property's value.",
        ],
      },
    ],
    faqs: [
      { q: "Is rental yield the same as cap rate?", a: "Gross yield is not. Cap rate uses net operating income, which is rent after running costs, so it is close to net yield. Neither one includes mortgage payments." },
      { q: "Should I use the purchase price or the current value?", a: "Use the price for a property you may buy. For one you own, the current value shows whether your money would work better elsewhere." },
    ],
  },
  "roth-ira-calculator.html": {
    meta: { directAnswer: `Contributing $7,500 a year for 30 years at a 7% return grows to about ${usd(roth(7500, 30, 7))}. You put in $225,000, and qualified withdrawals of the rest are tax-free.` },
    sections: [
      {
        h2: "Balance after contributing $7,500 a year",
        table: { headers: ["Years", "You put in", "5% return", "7% return", "9% return"], rows: [10, 20, 30, 40].map((y) => [String(y), usd(7500 * y), ...[5, 7, 9].map((r) => usd(roth(7500, y, r)))]) },
        paragraphs: ["The tool assumes one deposit at the end of each year. If you contribute in January instead, each deposit grows for one more year and the balance is higher."],
      },
      {
        h2: "Who can contribute the full amount",
        paragraphs: [
          "The IRA limit is $7,500 for 2026 and 2027, or $8,600 at age 50 or older. It covers all your traditional and Roth IRAs together. You also need at least that much earned income.",
          "High earners can contribute less or nothing. The tool does not check this, so compare your modified adjusted gross income with the IRS range for the year.",
        ],
        table: { headers: ["Filing status", "2026 phase-out", "2027 phase-out"], rows: [["Single or head of household", "$153,000–$168,000", "$158,000–$173,000"], ["Married filing jointly", "$242,000–$252,000", "$250,000–$260,000"]] },
      },
      {
        h2: "Taking money out",
        list: [
          "Your own contributions can be withdrawn at any time without tax or penalty.",
          "Growth is tax-free after age 59½, if your first Roth IRA has been open for at least five tax years.",
          "Earlier withdrawals of growth can be taxed and can carry a 10% penalty, with some exceptions.",
          "The original owner has no required minimum withdrawals.",
        ],
      },
    ],
    faqs: [
      { q: "Is a Roth IRA better than a traditional IRA?", a: "A Roth is often better if you expect a higher tax rate in retirement than today. A traditional IRA may give a deduction now, and withdrawals are taxed later." },
      { q: "Can I have a Roth IRA and a 401(k)?", a: "Yes. The limits are separate, so you can contribute to both in the same year if your income allows the Roth IRA." },
    ],
  },
  "salary-to-hourly.html": {
    meta: { directAnswer: `Divide the annual salary by hours per week × weeks per year. A salary of 1,200,000 at 40 hours for 52 weeks is ${(1200000 / 2080).toFixed(2)} per hour, in whatever currency you entered.` },
    sections: [
      {
        h2: "Your real rate depends on real hours",
        paragraphs: ["The contract may say 40 hours, but unpaid extra time lowers what each hour earns. This is the default salary of 1,200,000 over 52 weeks:"],
        table: { headers: ["Hours a week", "Hours a year", "Pay per hour"], rows: [35, 40, 45, 50, 60].map((h) => [String(h), num(h * 52), (1200000 / (h * 52)).toFixed(2)]) },
      },
      {
        h2: "Paid hours or worked hours",
        paragraphs: [
          "Use 52 weeks to find the rate for each paid hour, including holidays. This is the figure to compare with another salaried job.",
          `Use only the weeks you work to value your time. With four weeks of leave and two weeks of public holidays, enter 46. The rate rises from ${(1200000 / 2080).toFixed(2)} to ${(1200000 / 1840).toFixed(2)}, because the same pay covers fewer working hours.`,
        ],
      },
      {
        h2: "Setting a freelance rate from a salary",
        list: [
          "Start with the hourly figure here, but do not charge only that.",
          "Count billable hours. Finding clients, invoices and admin are unpaid, so 25 to 30 billable hours a week is more realistic than 40.",
          "Add the costs an employer paid for you: insurance, retirement savings, equipment and paid leave.",
          `For example, 1,200,000 over 28 billable hours and 46 weeks is ${(1200000 / (28 * 46)).toFixed(2)} an hour, before those extra costs.`,
        ],
      },
    ],
    faqs: [
      { q: "Should I enter gross salary or take-home pay?", a: "Either works, but do not mix them. Gross is best for comparing job offers. Take-home pay shows what an hour of work puts in your account." },
      { q: "How do I use an Indian CTC figure?", a: "CTC includes employer provident fund, gratuity and sometimes a variable bonus. Subtract these first if you want the hourly value of your fixed pay." },
    ],
  },
  "sample-size-calculator.html": {
    meta: { directAnswer: "For 95% confidence and a ±5% margin of error, you need 385 responses. This assumes an unknown proportion (0.5) and a large population." },
    sections: [
      {
        h2: "Responses needed by confidence and margin",
        paragraphs: ["With an expected proportion of 0.5, which gives the largest and safest sample."],
        table: { headers: ["Margin of error", "90% (z = 1.645)", "95% (z = 1.96)", "99% (z = 2.576)"], rows: [0.1, 0.05, 0.04, 0.03, 0.02, 0.01].map((e) => [`±${(e * 100).toFixed(0)}%`, ...[1.645, 1.96, 2.576].map((z) => num(up((z * z * 0.25) / (e * e))))]) },
      },
      {
        h2: "What drives the number",
        list: [
          "<strong>Margin of error:</strong> it has the strongest effect. Cutting it in half needs four times as many people.",
          "<strong>Confidence:</strong> going from 95% to 99% needs about 73% more responses.",
          "<strong>Expected proportion:</strong> if earlier data suggests 10%, enter 0.1. At ±5% and 95% confidence, you then need 139 instead of 385.",
        ],
      },
      {
        h2: "Small groups and people who do not answer",
        paragraphs: [
          "Population size matters only when the group is small. Divide n by 1 + (n − 1) ÷ N. For 385 and a school of 1,000 students, the result is about 278.",
          "The result counts completed answers, not invitations. If you expect 20% of people to reply, invite 385 ÷ 0.2 = 1,925.",
          "The formula also assumes a random sample. A large online poll of volunteers can still be wrong, because the people who choose to answer may differ from the rest.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use this for an average, such as height or income?", a: "No. This formula is for a proportion, such as the share of people who say yes. An average needs an estimate of the standard deviation." },
      { q: "Is it right for an A/B test?", a: "No. Comparing two groups needs a power calculation, which includes the smallest difference you want to detect. That normally gives a larger sample." },
    ],
  },
  "shoe-size-converter.html": {
    meta: { directAnswer: "A US men's 10 is about a UK 9 and an EU 43. This tool subtracts 1 from the US size for UK and adds 33 for EU." },
    sections: [
      {
        h2: "Men's size chart",
        paragraphs: ["The foot length comes from the standard US measuring device used in shoe stores. Brands can differ from it."],
        table: { headers: ["US men's", "UK", "EU (approx.)", "Foot length"], rows: [7, 8, 9, 10, 11, 12, 13].map((s) => [String(s), String(s - 1), String(s + 33), `${((s + 22) / 3).toFixed(1)} in / ${((s + 22) / 3 * 2.54).toFixed(1)} cm`]) },
      },
      {
        h2: "Why the systems do not line up",
        paragraphs: [
          "One US or UK size is one third of an inch, or about 8.5 mm. One EU size is two thirds of a centimeter, or about 6.7 mm. The steps are different, so a simple rule is exact only near the middle of the range.",
          "The tool rounds EU sizes to a whole number. US 9.5 and US 10 therefore both show 43. Many sports brands list a half or a third size in between.",
        ],
      },
      {
        h2: "Getting a better fit online",
        list: [
          "Measure in the evening, when feet are slightly larger.",
          "Stand on paper with your heel against a wall and mark the longest toe. Measure both feet and use the longer one.",
          "Compare the centimeters with the brand's own chart. This is more reliable than any size conversion.",
          "Width is not covered here. A longer shoe is a poor fix for a wide foot.",
        ],
      },
    ],
    faqs: [
      { q: "Does this work for women's shoes?", a: "Not directly. US women's sizes are about 1.5 higher than men's for the same foot. Subtract 1.5 first, so a women's 8.5 is entered as 7." },
      { q: "Can I use it for children's sizes?", a: "No. Children's sizes use a separate scale that starts again at 1. Use a children's chart and a foot measurement." },
    ],
  },
  "snake-case-converter.html": {
    meta: { directAnswer: "Snake_case writes words in lower case with underscores between them. \"First Name\" becomes first_name, and the variable userAccountId becomes user_account_id." },
    sections: [
      {
        h2: "Conversions to compare with yours",
        table: { headers: ["You enter", "You get"], rows: ["First Name", "userAccountId", "XMLHttpRequest", "total-price", "Order #1042 (paid)", "Q3 sales report"].map((s) => [s, snake(s)]) },
        paragraphs: ["Punctuation and symbols are treated as gaps. Several gaps in a row become one underscore, and there is never an underscore at the start or end."],
      },
      {
        h2: "Languages and tools that expect it",
        list: [
          "<strong>Python:</strong> the PEP 8 style guide uses it for functions, variables and module file names.",
          "<strong>Ruby and Rust:</strong> the normal style for methods, functions and variables.",
          "<strong>SQL:</strong> a common choice for tables and columns. PostgreSQL turns unquoted names into lower case, so orderDate becomes orderdate, while order_date stays readable.",
          "<strong>Constants:</strong> many languages write them in capitals, such as MAX_RETRY_COUNT. Convert here, then change the text to upper case.",
        ],
      },
      {
        h2: "Cleaning up spreadsheet headers",
        paragraphs: [
          "Column names with spaces or symbols cause errors when you import a file into a database or a data tool. Convert each header here before the import.",
          "Do one header at a time, because line breaks are treated as spaces. Also check for names that start with a digit, such as 2026_sales. Most languages do not accept these as variable names, so write sales_2026.",
        ],
      },
    ],
    faqs: [
      { q: "Is snake_case good for web addresses?", a: "Hyphens are the better choice in URLs. Underscores can disappear visually under a link's underline, and Google recommends hyphens." },
      { q: "Should I rename existing camelCase variables?", a: "Follow the style already used in the project. Mixed styles in one codebase are harder to read than either style alone." },
    ],
  },
  "spf-record-generator.html": {
    meta: { directAnswer: "An SPF record is one TXT record on your domain that lists who may send its email. For Google Workspace it is v=spf1 include:_spf.google.com ~all." },
    sections: [
      {
        h2: "Parts of the record",
        table: { headers: ["Part", "Meaning"], rows: [["v=spf1", "Marks the text as an SPF record. It must come first."], ["include:_spf.google.com", "Allows Google's mail servers"], ["include:spf.protection.outlook.com", "Allows Microsoft 365 mail servers"], ["ip4:203.0.113.10", "Allows one server address of your own"], ["~all", "Soft fail: other senders are suspicious"], ["-all", "Hard fail: other senders are not allowed"]] },
        paragraphs: ["This tool ends the record with ~all. Change it to -all by hand only when you are sure that every sender is listed."],
      },
      {
        h2: "Rules that break SPF",
        list: [
          "<strong>One record per domain.</strong> Two records that start with v=spf1 cause an error. Merge all senders into one.",
          "<strong>At most 10 DNS lookups.</strong> Each include uses at least one, and includes inside it count too. Plain ip4 entries use none.",
          "<strong>Subdomains are separate.</strong> A record on example.com does not cover mail.example.com.",
          "<strong>Forgotten senders.</strong> List your newsletter service, help desk, web shop and website contact form.",
        ],
      },
      {
        h2: "Where to publish it",
        paragraphs: [
          "Add a TXT record at the root of the domain. Many DNS panels use @ for this name. The domain you type in the tool is not part of the record text.",
          "The tool adds one IPv4 address. For more, write another ip4: entry before ~all, separated by a space. A range such as ip4:203.0.113.0/24 also works.",
        ],
      },
    ],
    faqs: [
      { q: "Is SPF enough to stop fake emails?", a: "No. SPF checks a hidden return address, not the From line that people see. Add DKIM and a DMARC record to protect the visible address." },
      { q: "Why does SPF fail for forwarded mail?", a: "The forwarding server is not on your list. DKIM usually survives forwarding, which is a good reason to use both." },
    ],
  },
  "stair-calculator.html": {
    meta: { directAnswer: `A total rise of 108 inches with a 7.5 inch target gives 14 risers of ${(108 / 14).toFixed(2)} inches and 13 treads.` },
    sections: [
      {
        h2: "Risers for common floor heights",
        paragraphs: ["Target riser height 7.5 inches. Total rise is measured from finished floor to finished floor, including the thickness of the upper floor."],
        table: { headers: ["Total rise", "Risers", "Actual riser", "Treads"], rows: [36, 48, 96, 102, 108, 114, 120].map((t) => { const n = Math.round(t / 7.5); return [`${t} in`, String(n), `${(t / n).toFixed(2)} in`, String(n - 1)]; }) },
      },
      {
        h2: "Check the result against the code",
        paragraphs: [
          "The US model code for houses (IRC) allows a riser of up to 7 3/4 inches and asks for treads at least 10 inches deep. Your city can have different rules, so confirm before you build.",
          "The tool rounds to the nearest whole number of risers, so the actual height can be above your target. The 48-inch row in the table comes out at 8 inches, which is over the IRC limit. In that case, lower the target a little to get one more riser.",
        ],
      },
      {
        h2: "Planning the rest of the staircase",
        list: [
          "<strong>Total run:</strong> multiply treads by tread depth. 13 treads of 10 inches need 130 inches of floor, or 10 ft 10 in.",
          "<strong>Comfort check:</strong> two risers plus one tread should be about 24 to 25 inches. Here, 2 × 7.71 + 10 = 25.4, which is slightly above that range.",
          "<strong>Equal steps:</strong> the IRC allows at most 3/8 inch between the tallest and shortest riser. Uneven steps make people trip.",
          "<strong>Headroom:</strong> the IRC minimum is 6 ft 8 in above the stairs.",
        ],
      },
    ],
    faqs: [
      { q: "Why is there one tread less than risers?", a: "The upper floor acts as the last step. If your stair ends with a tread level with the floor or deck, add one." },
      { q: "Do I change the bottom riser on the stringer?", a: "Yes. Cut the bottom of the stringer shorter by the thickness of one tread. Otherwise the first step is too high and the last is too low." },
    ],
  },
  "string-case-converter.html": {
    meta: { directAnswer: "\"hello world example\" becomes helloWorldExample in camelCase, HelloWorldExample in PascalCase, hello_world_example in snake_case and hello-world-example in kebab-case." },
    sections: [
      {
        h2: "One name in four styles",
        table: { headers: ["Input", "camelCase", "PascalCase", "snake_case", "kebab-case"], rows: ["hello world example", "order_total", "main-nav-item", "parseHTMLString"].map((s) => [s, camel(s), pascal(s), snake(s), kebab(s)]) },
        paragraphs: ["You can start from any of these styles. A name without spaces is split where a capital letter follows a small one."],
      },
      {
        h2: "Which style belongs where",
        list: [
          "<strong>camelCase:</strong> variables and functions in JavaScript, Java and Swift, and many JSON fields.",
          "<strong>PascalCase:</strong> classes in most languages, React components, and public methods in C#.",
          "<strong>snake_case:</strong> Python and Ruby code, and database columns.",
          "<strong>kebab-case:</strong> CSS classes, URLs and command-line options.",
        ],
      },
      {
        h2: "Abbreviations lose their capitals",
        paragraphs: [
          "Every word is changed to lower case first, so parseHTMLString becomes parseHtmlString. Many style guides prefer this form because the word boundaries stay clear. If your project writes HTML or ID in capitals, correct those parts by hand.",
          "A common use is moving data between systems. A Python API may send created_at while the JavaScript side expects createdAt. Convert each field name once and keep a fixed list, so that both sides always agree.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between camelCase and PascalCase?", a: "Only the first letter. camelCase starts with a small letter and PascalCase starts with a capital." },
      { q: "Are numbers and punctuation kept?", a: "Numbers are kept. Punctuation is removed and treated as a gap between words, because it is not allowed in most code names." },
    ],
  },
  "student-loan-calculator.html": {
    meta: { directAnswer: `A $32,000 student loan at 5.5% over 10 years costs ${usd(pmt(32000, 5.5, 10), 2)} a month. Total interest is ${usd(pmt(32000, 5.5, 10) * 120 - 32000)}.` },
    sections: [
      {
        h2: "Shorter or longer repayment",
        paragraphs: ["The same $32,000 at 5.5%:"],
        table: { headers: ["Years", "Monthly payment", "Total interest"], rows: [5, 7, 10, 15, 20, 25].map((y) => { const p = pmt(32000, 5.5, y); return [String(y), usd(p, 2), usd(p * y * 12 - 32000)]; }) },
      },
      {
        h2: "Several loans with different rates",
        paragraphs: [
          "Most borrowers have one loan for each school year. You can run each loan separately and add the payments. You can also use one weighted average rate.",
          `For $10,000 at 5% and $22,000 at 6%, the average is (10,000 × 5 + 22,000 × 6) ÷ 32,000 = ${((50000 + 132000) / 32000).toFixed(2)}%.`,
        ],
      },
      {
        h2: "Where the real bill can differ",
        list: [
          "<strong>Interest while you study:</strong> unsubsidized and private loans grow before the first payment. Enter the balance on the day repayment starts.",
          "<strong>Income-driven plans:</strong> these set the payment from your income and family size, so this fixed formula does not apply.",
          "<strong>New federal loans:</strong> for loans made from July 1, 2026, the standard plan has a term of 10 to 25 years that depends on the amount. Check your term with your loan servicer.",
          "<strong>Autopay:</strong> many lenders lower the rate a little if you pay automatically.",
        ],
      },
    ],
    faqs: [
      { q: "How much does paying extra help?", a: `Interest in the first month is ${usd(32000 * 0.055 / 12, 2)}. Any extra money goes to the balance and stops future interest. Ask the servicer to apply it to principal and not to the next payment.` },
      { q: "Should I refinance federal loans?", a: "A private loan can have a lower rate, but you permanently lose federal benefits such as income-driven plans and forgiveness programs. Compare both sides first." },
    ],
  },
  "time-difference.html": {
    meta: { directAnswer: "From 9:00 AM to 5:30 PM is 8 hours 30 minutes. If the end time is earlier than the start time, the tool assumes it is on the next day." },
    sections: [
      {
        h2: "Converting minutes for a timesheet",
        paragraphs: ["Payroll systems often want decimal hours. Divide the minutes by 60 and add the result to the hours. 8 h 30 min is 8.5 hours, not 8.30."],
        table: { headers: ["Minutes", "Decimal hours", "Minutes", "Decimal hours"], rows: [[5, 35], [10, 40], [15, 45], [20, 50], [25, 55], [30, 60]].map(([a, b]) => [String(a), (a / 60).toFixed(2), String(b), (b / 60).toFixed(2)]) },
      },
      {
        h2: "Night shifts and breaks",
        paragraphs: [
          "A shift from 22:00 to 06:15 gives 8 h 15 min, because the tool adds 24 hours when the end is before the start.",
          "Breaks are not subtracted. For 9:00 to 17:30 with a 45-minute lunch, the working time is 8 h 30 min minus 45 min, or 7 h 45 min. That is 7.75 decimal hours.",
        ],
      },
      {
        h2: "What this tool cannot see",
        list: [
          "<strong>More than one day:</strong> the longest result is 23 h 59 min. Add 24 hours yourself for each full extra day.",
          "<strong>The same time twice:</strong> 08:00 to 08:00 gives 0, not 24 hours.",
          "<strong>Time zones:</strong> both times must be in the same zone. Convert a flight's arrival time first.",
          "<strong>Clock changes:</strong> on the night when clocks move for daylight saving time, the real duration is one hour longer or shorter.",
        ],
      },
    ],
    faqs: [
      { q: "How do I add up a full week?", a: "Calculate each day, change it to decimal hours, and add the seven numbers. Decimals are easier to add than hours and minutes." },
      { q: "How do I subtract times by hand?", a: "If the end minutes are smaller, borrow an hour. For 9:45 to 14:20, read 14:20 as 13:80. Then 13 − 9 = 4 hours and 80 − 45 = 35 minutes." },
    ],
  },
  "unit-price-calculator.html": {
    meta: { directAnswer: `Unit price = price ÷ quantity. 12 items for $4.99 cost ${usd(4.99 / 12, 4)} each and 24 items for $7.49 cost ${usd(7.49 / 24, 4)} each, so the larger pack is ${((1 - (7.49 / 24) / (4.99 / 12)) * 100).toFixed(1)}% cheaper per unit.` },
    sections: [
      {
        h2: "Use the same unit for both options",
        paragraphs: ["The tool divides by the number you type and cannot see the unit. If one label shows ounces and the other shows pounds, convert one of them first."],
        table: { headers: ["From", "To"], rows: [["1 lb", "16 oz (weight) or 453.6 g"], ["1 kg", "2.205 lb or 1,000 g"], ["1 US gallon", "128 fl oz or 3.785 L"], ["1 US quart", "32 fl oz"], ["1 L", "33.8 fl oz"]] },
      },
      {
        h2: "Choosing a useful quantity",
        list: [
          "<strong>Toilet paper:</strong> compare sheets or square feet. Roll sizes differ too much.",
          "<strong>Laundry detergent:</strong> compare the number of loads, because some products are concentrated.",
          "<strong>Canned food:</strong> compare the drained weight.",
          "<strong>Multipacks:</strong> multiply first. Six bottles of 500 mL are 3,000 mL.",
        ],
      },
      {
        h2: "When the cheaper unit price is not the better deal",
        paragraphs: [
          "Food that you throw away has no value. If you use only half of the 24-pack at $7.49, each used item costs about 62 cents, which is more than the 42 cents in the small pack.",
          "Also check for a coupon or a sale on the smaller size. A discount on two small packs can beat the family size. Enter the price after the discount.",
        ],
      },
    ],
    faqs: [
      { q: "How is the percentage calculated?", a: "It is the difference between the two unit prices divided by the higher one. It tells you how much less you pay per unit with the cheaper option." },
      { q: "Can I compare three products?", a: "Compare two at a time. Keep the winner as option A and enter the next product as option B." },
    ],
  },
  "voltage-divider-calculator.html": {
    meta: { directAnswer: "Vout = Vin × R2 ÷ (R1 + R2). With 12 V in and two 10 kΩ resistors, the output is 6 V. R2 is the resistor between the output and ground." },
    sections: [
      {
        h2: "Resistor pairs for common voltages",
        table: { headers: ["Vin", "R1", "R2", "Vout"], rows: [[5, 10000, 20000], [5, 1000, 2000], [9, 10000, 12000], [12, 10000, 3300], [12, 22000, 10000], [24, 47000, 10000]].map(([v, a, b]) => [`${v} V`, `${num(a)} Ω`, `${num(b)} Ω`, `${(v * b / (a + b)).toFixed(2)} V`]) },
        paragraphs: ["Only the ratio sets the voltage. 1 kΩ with 2 kΩ gives the same output as 10 kΩ with 20 kΩ, but uses ten times the current."],
      },
      {
        h2: "The load changes the result",
        paragraphs: [
          "Anything you connect to the output sits in parallel with R2 and pulls the voltage down. The calculator assumes nothing is connected.",
          "Example: with the default 12 V and 10 kΩ resistors, a 10 kΩ load turns R2 into 5 kΩ. The output falls from 6 V to 4 V. As a rule, the load should have at least 10 times the resistance of R2.",
        ],
      },
      {
        h2: "Good and bad uses",
        list: [
          "<strong>Good:</strong> reading a battery voltage with an analog input, lowering a slow 5 V signal for a 3.3 V input, and reading a thermistor or light sensor.",
          "<strong>Bad:</strong> powering a motor, an LED strip or a circuit board. The voltage moves with the load, so use a voltage regulator.",
          "<strong>Power check:</strong> heat in the pair is Vin² ÷ (R1 + R2). The default uses 7.2 mW, far below the limit of a 1/4 W resistor.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find R2 for a voltage I need?", a: "R2 = R1 × Vout ÷ (Vin − Vout). For 3.3 V from 5 V with R1 = 10 kΩ, R2 is about 19.4 kΩ. A standard 20 kΩ gives 3.33 V." },
      { q: "How accurate is the output in practice?", a: "Resistors with 5% tolerance can move the default output by about 0.3 V. Use 1% parts when you need a precise voltage." },
    ],
  },
  "wifi-qr-generator.html": {
    meta: { directAnswer: "A WiFi QR code stores your network name, password and security type. A guest points the phone camera at it and joins without typing anything." },
    sections: [
      {
        h2: "Which security type to choose",
        table: { headers: ["Option", "Use it for"], rows: [["WPA", "Nearly all home and office networks, including WPA2 with a shared password"], ["WEP", "Very old routers only. WEP is easy to break, so change the router setting if you can"], ["NOPASS", "Open networks without a password. The password field is ignored"]] },
        paragraphs: ["Networks that ask for a username as well as a password, such as many school and company networks, cannot be joined with this kind of code."],
      },
      {
        h2: "If the phone does not connect",
        list: [
          "<strong>Check the spelling.</strong> Network names and passwords are case-sensitive, and a space at the end counts.",
          "<strong>Hidden networks:</strong> the code does not mark the network as hidden, so some phones will not find it.",
          "<strong>WPA3-only routers:</strong> older phones cannot join these. Many routers have a mixed WPA2 and WPA3 mode.",
          "<strong>Print size:</strong> make the code at least 2 cm wide and keep the white border. Test the print before you display it.",
        ],
      },
      {
        h2: "Think about who can see it",
        paragraphs: [
          "The password is stored in the code as readable text. Anyone who scans or photographs it can read the password and share it.",
          "In a cafe, office or rental home, create a guest network and make a code for that one. Your own computers and printers then stay on a separate network. When you change the password, make a new code, because the old one stops working.",
        ],
      },
    ],
    faqs: [
      { q: "Does the code expire?", a: "No. It works as long as the network name and password stay the same. No website or service is involved when someone scans it." },
      { q: "Is my password sent anywhere?", a: "No. The code is drawn in your browser. The password is not sent to a server." },
    ],
  },
};
