/**
 * In-depth guide content for thin tool pages, group 2.
 * Same shape as seo-demand-depth.mjs. Table values use the same formulas and constants as the tools.
 */
const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const $ = (n, d = 0) => `$${f(n, d)}`;
const inr = (n, d = 0) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d })}`;
const pmt = (p, rate, months) => {
  const r = rate / 1200;
  return r ? (p * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1) : p / months;
};
const half = (n) => String(Math.round(n * 2) / 2);
// Months until a 30-year loan at 6.5% falls to 80% of a $400,000 price.
const pmiMonths = (loan) => {
  const pay = pmt(loan, 6.5, 360);
  let bal = loan, m = 0;
  while (bal > 320000.01) { bal -= pay - (bal * 6.5) / 1200; m++; }
  return m;
};
const debtSim = (rows, extra, order) => {
  let list = rows.map(([b, a, m]) => ({ b, a, m })), mo = 0, paid = 0;
  const budget = extra + rows.reduce((s, r) => s + r[2], 0);
  const cmp = order === "snowball" ? (x, y) => x.b - y.b : (x, y) => y.a - x.a;
  while (list.length && mo < 600) {
    let left = budget;
    for (const d of list) { d.b += (d.b * d.a) / 1200; const u = Math.min(d.m, d.b); d.b -= u; left -= u; paid += u; }
    list.sort(cmp);
    for (const d of list) { const u = Math.min(left, d.b); d.b -= u; left -= u; paid += u; }
    list = list.filter((d) => d.b > 0.005);
    mo++;
  }
  return { mo, paid, interest: paid - rows.reduce((s, r) => s + r[0], 0) };
};
const SNOW = [[4500, 22, 120], [1200, 15, 35], [8000, 12, 160]];
const AVAL = [[8000, 24, 180], [3000, 19, 75], [1500, 12, 40]];
const ltcg = (ord, lt) => {
  const c = (t) => Math.max(0, Math.min(t, 545500) - 49450) * 0.15 + Math.max(0, t - 545500) * 0.2;
  return c(ord + lt) - c(ord);
};
const EITC = { max: [664, 4427, 7316, 8231], full: [8680, 13020, 18290, 18290], start: [10860, 23890, 23890, 23890], end: [19540, 51593, 58629, 62974] };
const eitc = (inc, k) => (inc > EITC.start[k] ? Math.max(0, (EITC.max[k] * (EITC.end[k] - inc)) / (EITC.end[k] - EITC.start[k])) : EITC.max[k] * Math.min(1, inc / EITC.full[k]));
const INDIA_RING = [41, 41.7, 42.9, 43.6, 44.8, 46.1, 47.4, 48, 49.3, 50, 51.2, 51.9, 53.1, 54.4, 55.1, 56.3, 57, 58.3, 58.9, 60.2, 60.8, 62.1, 62.7, 64, 64.6, 65.9, 67.2, 67.8, 69.1, 70, 71, 71.5];
const ringRow = (mm) => {
  const h = Math.round(((mm - 37.8) / 1.25) * 2);
  let k = 0;
  INDIA_RING.forEach((c, i) => { if (Math.abs(c - mm) < Math.abs(INDIA_RING[k] - mm)) k = i; });
  return [`${mm} mm`, `${f(mm / Math.PI, 1)} mm`, half((mm / Math.PI - 11.63) / 0.8128), String.fromCharCode(65 + Math.floor(h / 2)) + (h % 2 ? "½" : ""), String(k + 1)];
};
const eighths = (n) => Math.floor(n / 8) + ["", " 1/8", " 1/4", " 3/8", " 1/2", " 5/8", " 3/4", " 7/8"][n % 8];
const rdQuarterly = (p, r, m) => { let s = 0; for (let k = 1; k <= m; k++) s += p * Math.pow(1 + r / 400, k / 3); return s; };
const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16), c = (x) => (x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4));
  return 0.2126 * c(((n >> 16) & 255) / 255) + 0.7152 * c(((n >> 8) & 255) / 255) + 0.0722 * c((n & 255) / 255);
};
const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const km = (a, b, c, d) => {
  const t = (x) => (x * Math.PI) / 180;
  const h = Math.sin(t(c - a) / 2) ** 2 + Math.cos(t(a)) * Math.cos(t(c)) * Math.sin(t(d - b) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
};
const kmRow = (name, ...c) => [name, `${f(km(...c), 1)} km`, `${f(km(...c) / 1.609344, 1)} mi`];
const at = (iso, tz) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(new Date(iso));
const iso = (s) => new Date(s * 1000).toISOString().replace("T", " ").replace(".000Z", " UTC");

export const thinPageDepth2 = {
  "apy-calculator.html": {
    meta: { directAnswer: "A person who joins Atal Pension Yojana at 25 pays ₹226 a month until age 60 for a pension of ₹3,000 a month. For ₹5,000 a month, the contribution is ₹210 at age 18 and ₹1,454 at age 40." },
    sections: [
      {
        h2: "APY monthly contribution by joining age",
        paragraphs: ["The amount depends on two things only: your age on the day you join and the pension you choose. It is the same for men and women. These are the monthly figures from the scheme chart."],
        table: {
          headers: ["Joining age", "₹1,000 pension", "₹3,000 pension", "₹5,000 pension", "Years you pay"],
          rows: [[18, 42, 126, 210], [20, 50, 150, 248], [25, 76, 226, 376], [30, 116, 347, 577], [35, 181, 543, 902], [40, 291, 873, 1454]].map(([a, x, y, z]) => [String(a), inr(x), inr(y), inr(z), String(60 - a)]),
        },
      },
      {
        h2: "What starting early changes",
        paragraphs: [
          `For the ₹5,000 pension, a person who joins at 18 pays ${inr(210 * 12 * 42)} in total over 42 years. A person who joins at 40 pays ${inr(1454 * 12 * 20)} over 20 years for the same pension. The early contributions have more time to earn returns.`,
          "Quarterly and half-yearly payment is also allowed. The scheme adjusts the amount, so it is not exactly three or six times the monthly figure.",
        ],
      },
      {
        h2: "Rules to check before you join",
        list: [
          "<strong>Age:</strong> you must be between 18 and 40 and have a savings account.",
          "<strong>Income tax:</strong> since 1 October 2022, a person who is or has been an income-tax payer cannot open a new APY account.",
          "<strong>After death:</strong> the spouse receives the same pension. After both die, the nominee receives the saved corpus, about ₹1.7 lakh for the ₹1,000 pension and ₹8.5 lakh for the ₹5,000 pension.",
        ],
      },
    ],
    faqs: [
      { q: "Does the APY pension rise with inflation?", a: "No. The minimum pension you choose is a fixed amount. ₹5,000 will buy less in 30 years than it does now, so treat APY as one part of a retirement plan." },
      { q: "Is APY here the same as annual percentage yield?", a: "No. This page is about Atal Pension Yojana, the Indian pension scheme. Annual percentage yield is a measure of bank interest." },
    ],
  },
  "bra-size-calculator.html": {
    meta: { directAnswer: "Band size comes from the underbust measurement, and cup size comes from bust minus band. A 32 inch underbust and a 36 inch bust give a difference of 4 inches, which is 32D in US and UK sizes." },
    sections: [
      {
        h2: "Cup size by difference",
        paragraphs: ["US and UK labels match up to DD. After that they use different letters, so always check which system a brand prints on the label. US letters above DDD also vary between brands."],
        table: { headers: ["Bust minus band", "US cup", "UK cup"], rows: [["0 in", "AA", "AA"], ["1 in", "A", "A"], ["2 in", "B", "B"], ["3 in", "C", "C"], ["4 in", "D", "D"], ["5 in", "DD", "DD"], ["6 in", "DDD (F)", "E"], ["7 in", "G", "F"], ["8 in", "H", "FF"], ["9 in", "I", "G"]] },
      },
      {
        h2: "How to take the two measurements",
        list: [
          "<strong>Underbust:</strong> put the tape directly under the bust, level all the way around, and keep it snug. Breathe out before you read it.",
          "<strong>Bust:</strong> measure across the fullest part with the tape level and loose. Wear a thin bra without padding.",
          "<strong>Rounding:</strong> the tool rounds the band up to the next even number. An underbust of 33 inches becomes a 34 band.",
        ],
      },
      {
        h2: "Sister sizes",
        paragraphs: [
          "Cup volume depends on the band as well as the letter. If the band is too tight but the cups fit, go up one band and down one cup: 32D becomes 34C. If the band is loose, go the other way: 32D becomes 30DD.",
          "Treat the result as the first size to try on. Breast shape, bra style and brand can move the best fit by one size.",
        ],
      },
    ],
    faqs: [
      { q: "How should the band feel?", a: "Firm and level, on the loosest hook when the bra is new. You should be able to slide two fingers under it. The band gives most of the support, not the straps." },
      { q: "Can I use centimetres?", a: "Yes. Choose centimetres and the tool divides by 2.54. The result is still a US and UK size. European bands use a different scale, for example 70 for a US 32." },
    ],
  },
  "capital-gains-tax-calculator.html": {
    meta: { directAnswer: "For tax year 2026, a single filer pays 0% on long-term gains up to $49,450 of taxable income, 15% up to $545,500 and 20% above that. With $75,000 of ordinary taxable income, a $15,000 long-term gain is taxed at 15%, or $2,250." },
    sections: [
      {
        h2: "2026 long-term capital gains thresholds",
        table: {
          headers: ["Filing status", "0% up to", "15% up to", "20% above"],
          rows: [["Single (used by this tool)", "$49,450", "$545,500", "$545,500"], ["Head of household", "$66,200", "$579,600", "$579,600"], ["Married filing jointly", "$98,900", "$613,700", "$613,700"], ["Married filing separately", "$49,450", "$306,850", "$306,850"]],
        },
        paragraphs: ["The limits apply to total taxable income, including the gain itself. They do not apply to the gain alone."],
      },
      {
        h2: "How the gain is stacked on your income",
        paragraphs: [
          `Ordinary income fills the lower part of the scale first and the long-term gain sits on top. With $40,000 of ordinary taxable income and a $15,000 gain, the first $9,450 is taxed at 0% and the remaining $5,550 at 15%. The tax is ${$(ltcg(40000, 15000))}, an average of 5.5%.`,
          "Short-term gains, from assets held for one year or less, are added to ordinary income and use the normal brackets. A $5,000 short-term gain on top of $75,000 costs $1,100, because it falls in the 22% bracket.",
        ],
      },
      {
        h2: "What the estimate leaves out",
        list: [
          "The 3.8% net investment income tax, which can apply to a single filer with modified adjusted gross income above $200,000.",
          "State income tax, and the higher federal rates for collectibles and some real estate depreciation.",
          "Tax savings from a net loss. A net loss shows $0 here, although up to $3,000 a year can usually reduce other income.",
        ],
      },
    ],
    faqs: [
      { q: "Should I enter my salary or my taxable income?", a: "Enter taxable income, which is income after deductions. For 2026 the single standard deduction is $16,100, so a $91,100 salary with no other adjustments is $75,000 of taxable income." },
      { q: "When does a gain become long-term?", a: "When you hold the asset for more than one year. Count from the day after you bought it to the day you sold it." },
    ],
  },
  "car-lease-calculator.html": {
    meta: { directAnswer: `A $38,000 car with a $22,800 residual, a money factor of 0.00165, 36 months and $2,500 down leases for about ${$((35500 - 22800) / 36 + (35500 + 22800) * 0.00165, 2)} a month before tax.` },
    sections: [
      {
        h2: "The two parts of a lease payment",
        paragraphs: [
          `You pay for the value the car loses, plus a finance charge. With the default figures, the cap cost after the down payment is $35,500. Depreciation is ($35,500 − $22,800) ÷ 36 = ${$(12700 / 36, 2)}. The finance charge is ($35,500 + $22,800) × 0.00165 = ${$(58300 * 0.00165, 2)}.`,
          "The finance charge adds the two values together because the factor is already halved. This is why a money factor is multiplied by 2,400 to get an approximate APR.",
        ],
      },
      {
        h2: "Money factor to APR",
        table: { headers: ["Money factor", "Approximate APR"], rows: [0.0005, 0.001, 0.00165, 0.0025, 0.0035].map((m) => [m.toFixed(5), `${f(m * 2400, 2)}%`]) },
        paragraphs: ["Some dealers quote the factor as 1.65 instead of 0.00165. Divide by 1,000 before you type it in."],
      },
      {
        h2: "Figures to ask the dealer for",
        list: [
          "<strong>Cap cost:</strong> the negotiated price plus any fees rolled into the lease. It can be lower than the MSRP.",
          "<strong>Residual:</strong> set by the leasing company, normally as a percentage of the MSRP. Here $22,800 is 60% of $38,000. It is rarely negotiable.",
          "<strong>Due at signing:</strong> the tool treats this amount as a reduction of the cap cost. If part of it pays the first month or registration fees, enter only the rest.",
        ],
      },
    ],
    faqs: [
      { q: "Should I put money down on a lease?", a: `It lowers the payment but not the total by much. Without the $2,500, this example costs ${$((38000 - 22800) / 36 + 60800 * 0.00165, 2)} a month. If the car is stolen or written off early, a down payment may not be refunded.` },
      { q: "Is tax included?", a: "No. Most states tax the monthly payment, and a few tax the full price. Acquisition, disposition and excess mileage fees are also separate." },
    ],
  },
  "cd-calculator.html": {
    meta: { directAnswer: "A $10,000 CD at 4.5% APY earns $450.00 in 12 months. The formula is deposit × (1 + APY) raised to the number of years." },
    sections: [
      {
        h2: "What $10,000 earns at 4.5% APY",
        table: { headers: ["Term", "Value at maturity", "Interest"], rows: [3, 6, 12, 18, 24, 60].map((m) => [`${m} months`, $(10000 * Math.pow(1.045, m / 12), 2), $(10000 * Math.pow(1.045, m / 12) - 10000, 2)]) },
        paragraphs: ["A 6-month CD does not pay 4.5%. APY is a yearly figure, so half a year pays a little under half of it."],
      },
      {
        h2: "APY and interest rate are different numbers",
        paragraphs: [
          "APY already includes compounding. The interest rate, sometimes called APR, does not. A CD with a 4.41% rate compounded monthly has an APY of about 4.50%. Enter the APY here. If you enter the plain rate, the result will be slightly too low.",
          "Because APY includes compounding, two CDs with the same APY and term pay the same amount, even if one compounds daily and the other monthly.",
        ],
      },
      {
        h2: "Before you lock the money in",
        list: [
          "<strong>Early withdrawal:</strong> many banks charge several months of interest. The penalty can be more than the interest earned so far.",
          "<strong>Automatic renewal:</strong> most CDs renew at the current rate if you do nothing during a short grace period after maturity.",
          "<strong>Insurance:</strong> FDIC and NCUA cover is limited to $250,000 per depositor, per bank, for each ownership category.",
        ],
      },
    ],
    faqs: [
      { q: "Is CD interest taxed?", a: "Yes, in a normal account it is taxed as ordinary income. For CDs longer than one year, interest is usually reported each year, even if you have not withdrawn it." },
      { q: "What if my CD pays interest out every month?", a: "Then the interest does not compound inside the CD. Your total will be lower than the figure shown unless you reinvest each payment at the same rate." },
    ],
  },
  "cgpa-calculator.html": {
    meta: { directAnswer: "With the common 9.5 formula, a CGPA of 8.2 is 77.90%. With the × 10 formula, it is 82.00%. Use the rule printed by your own board or university." },
    sections: [
      {
        h2: "CGPA to percentage under three rules",
        paragraphs: ["The same CGPA gives a different percentage under each rule. The gap is large enough to change whether you pass a cut-off, so state which rule you used."],
        table: { headers: ["CGPA", "× 9.5", "× 10", "(CGPA − 0.75) × 10"], rows: [10, 9, 8.2, 8, 7, 6, 5].map((c) => [String(c), `${f(c * 9.5, 2)}%`, `${f(c * 10, 2)}%`, `${f((c - 0.75) * 10, 2)}%`]) },
      },
      {
        h2: "Where the formulas come from",
        list: [
          "<strong>× 9.5:</strong> became common through CBSE class 10 results. Many schools and forms still use it.",
          "<strong>(CGPA − 0.75) × 10:</strong> associated with AICTE and used by a number of engineering colleges.",
          "<strong>× 10:</strong> used by some universities as a direct conversion of the 10-point scale.",
        ],
      },
      {
        h2: "Using a rule that is not in the list",
        paragraphs: [
          `The custom option multiplies only. It cannot subtract. For a rule such as (CGPA − 0.75) × 10, work out the percentage from the table, or divide it by your CGPA to find the multiplier. For 8.2 the percentage is 74.50, so the multiplier is ${f(74.5 / 8.2, 3)}.`,
          "Do not convert each semester separately and average the percentages if your credits differ. Calculate the CGPA from credits first, then convert once.",
        ],
      },
    ],
    faqs: [
      { q: "Which percentage should I write on a job form?", a: "Follow the conversion note on your transcript. If there is none, ask the examination office for a conversion letter, or write the CGPA with its scale, for example 8.2/10." },
      { q: "Can I convert a 4-point GPA here?", a: "No. The tool expects a 10-point scale. Multiplying a US GPA by 9.5 gives a meaningless number." },
    ],
  },
  "child-tax-credit-calculator.html": {
    meta: { directAnswer: "For tax year 2026 the child tax credit is up to $2,200 for each qualifying child under 17. It starts to shrink above $200,000 of modified AGI, or $400,000 for married couples filing jointly." },
    sections: [
      {
        h2: "When the credit reaches zero",
        paragraphs: ["The credit falls by $50 for each $1,000 of income over the limit. A part of $1,000 counts as a full $1,000. So each child's $2,200 takes $44,000 of extra income to disappear."],
        table: { headers: ["Children", "Full credit", "Zero at (single)", "Zero at (joint)"], rows: [1, 2, 3, 4].map((k) => [String(k), $(k * 2200), $(200000 + k * 44000), $(400000 + k * 44000)]) },
      },
      {
        h2: "Worked example",
        paragraphs: [
          "Two children and $95,000 of income give the full $4,400, because the income is below the limit. If a single parent with two children has $230,500, the excess is $30,500. That counts as 31 steps of $50, or $1,550, and the credit becomes $2,850.",
        ],
      },
      {
        h2: "The part you can receive as a refund",
        paragraphs: [
          "The credit first reduces the income tax you owe. If you owe less than the credit, up to $1,700 per child can be refunded for 2026. That refund is limited to 15% of earned income above $2,500.",
          "This tool shows the credit before that limit. A family with low income and little tax to pay can receive less than the figure shown.",
        ],
        list: ["The child must be under 17 at the end of the year and have a valid Social Security number.", "The child must normally live with you for more than half the year.", "Other dependents, such as a 17-year-old, may qualify for a separate credit of up to $500."],
      },
    ],
    faqs: [
      { q: "Which year do these amounts cover?", a: "Tax year 2026, for returns filed in early 2027. The IRS has announced $2,300 per child for tax year 2027. Confirm the amount for your year at IRS.gov." },
      { q: "What is modified AGI?", a: "For most families it is the same as adjusted gross income on Form 1040. It differs mainly if you exclude foreign earned income." },
    ],
  },
  "closing-cost-calculator.html": {
    meta: { directAnswer: "Buyer closing costs are often 2% to 5% of the purchase price. At 3%, a $400,000 home needs about $12,000 for closing, in addition to the down payment." },
    sections: [
      {
        h2: "Closing costs by price and percentage",
        table: { headers: ["Home price", "2%", "3%", "5%"], rows: [250000, 400000, 600000, 800000].map((p) => [$(p), $(p * 0.02), $(p * 0.03), $(p * 0.05)]) },
      },
      {
        h2: "What the money pays for",
        list: [
          "<strong>Lender fees:</strong> application, underwriting and the appraisal.",
          "<strong>Title and legal:</strong> title search, lender's title insurance, settlement agent and, in some states, an attorney.",
          "<strong>Government charges:</strong> recording fees and transfer taxes. These cause the biggest differences between states.",
          "<strong>Prepaid items:</strong> homeowners insurance, daily interest until the first payment, and money for the tax and insurance escrow account.",
        ],
        paragraphs: ["Prepaid items are not really fees. They are your own future bills paid early. They still need to be in your bank account on closing day."],
      },
      {
        h2: "Points are a choice",
        paragraphs: [
          "One discount point costs 1% of the loan, not 1% of the price. On a $320,000 loan, one point is $3,200. It buys a lower interest rate. Divide the cost by the monthly saving to find how many months you need to keep the loan.",
          "The tool asks for points in dollars. It adds them to the percentage estimate and does not change the interest rate.",
        ],
      },
    ],
    faqs: [
      { q: "When will I know the exact figure?", a: "The lender must send a Loan Estimate within three business days of your application, and a Closing Disclosure at least three business days before closing. Use those figures instead of a percentage." },
      { q: "Does the result include the down payment?", a: "No. Add the down payment to get the total cash you need. With 20% down on $400,000 and 3% costs, that is $80,000 + $12,000 = $92,000." },
    ],
  },
  "color-picker.html": {
    meta: { directAnswer: `WCAG AA needs a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text. The default purple #720e9e on white has a ratio of ${f(contrast("#720e9e", "#ffffff"), 2)}:1, which passes.` },
    sections: [
      {
        h2: "Contrast of common colors",
        table: {
          headers: ["Color", "On white", "On black", "Normal text on white (AA)"],
          rows: [["Black", "#000000"], ["Dark gray", "#595959"], ["Gray", "#767676"], ["Gray", "#777777"], ["Pure red", "#ff0000"], ["Pure blue", "#0000ff"], ["Green", "#008000"], ["Yellow", "#ffff00"]].map(([n, h]) => [`${n} ${h}`, `${f(contrast(h, "#ffffff"), 2)}`, `${f(contrast(h, "#000000"), 2)}`, contrast(h, "#ffffff") >= 4.5 ? "Pass" : "Fail"]),
        },
        paragraphs: ["#767676 is the lightest neutral gray that passes on white. The next shade, #777777, just fails at 4.48."],
      },
      {
        h2: "Which ratio you need",
        list: [
          "<strong>4.5:1</strong> for normal text (level AA).",
          "<strong>3:1</strong> for large text, which means at least 24 px, or about 18.7 px if bold. The same limit applies to icons and input borders.",
          "<strong>7:1</strong> for normal text at the stricter level AAA.",
        ],
      },
      {
        h2: "How HEX and RGB relate",
        paragraphs: [
          "A HEX code holds three pairs of base-16 digits for red, green and blue. In #720e9e, 72 is 114, 0e is 14 and 9e is 158, so the RGB value is 114, 14, 158. The readout shows the code for the foreground color.",
          "The ratio uses brightness, not hue. Red text on a green background can look very different to you and still have low contrast. Color-blind readers may not see the difference at all.",
        ],
      },
    ],
    faqs: [
      { q: "Does transparency affect contrast?", a: "Yes. This tool uses solid colors. For semi-transparent text, first work out the color that appears on screen, then test that color." },
      { q: "Does swapping the two colors change the ratio?", a: "No. Dark text on light and light text on dark give the same ratio for the same pair." },
    ],
  },
  "compound-interest.html": {
    meta: { directAnswer: `₹1,00,000 at 8% a year, compounded quarterly, grows to ${inr(100000 * Math.pow(1.02, 20))} in 5 years. The formula is A = P × (1 + r/n)^(n × t).` },
    sections: [
      {
        h2: "How much compounding frequency matters",
        paragraphs: ["The rate is 8% in every row and the amount is ₹1,00,000 for 5 years. Only the number of times interest is added each year changes."],
        table: { headers: ["Compounding", "Value after 5 years", "Effective yearly rate"], rows: [["Yearly", 1], ["Quarterly", 4], ["Monthly", 12]].map(([n, k]) => [n, inr(100000 * Math.pow(1 + 0.08 / k, k * 5)), `${f((Math.pow(1 + 0.08 / k, k) - 1) * 100, 2)}%`]) },
      },
      {
        h2: "Time has a larger effect",
        table: { headers: ["Years", "Compound (quarterly)", "Simple interest at 8%"], rows: [5, 10, 20, 30].map((y) => [String(y), inr(100000 * Math.pow(1.02, 4 * y)), inr(100000 * (1 + 0.08 * y))]) },
        paragraphs: ["Moving from yearly to monthly compounding adds about ₹2,000 in 5 years. Waiting from year 20 to year 30 adds more than ₹5 lakh, because interest is earned on a much larger balance."],
      },
      {
        h2: "Reading the formula",
        list: ["<strong>P</strong> is the amount you start with.", "<strong>r</strong> is the yearly rate as a decimal, so 8% is 0.08.", "<strong>n</strong> is the number of times interest is added each year.", "<strong>t</strong> is the time in years. For 18 months, enter 1.5."],
      },
    ],
    faqs: [
      { q: "How long does money take to double?", a: "Divide 72 by the rate for a quick estimate. At 8% that is 9 years. With quarterly compounding the exact answer is about 8.75 years." },
      { q: "Does this include monthly deposits, tax or inflation?", a: "No. It models one deposit at a fixed rate. For Indian bank fixed deposits, quarterly compounding is the usual choice, and tax on the interest will reduce what you keep." },
    ],
  },
  "cost-of-living-calculator.html": {
    meta: { directAnswer: "Equivalent salary = current salary × (index of new city ÷ index of current city). A $90,000 salary in a city with index 100 matches $115,200 in a city with index 128." },
    sections: [
      {
        h2: "Equivalent of $90,000 when city A is 100",
        table: { headers: ["City B index", "Salary needed in city B", "Change"], rows: [80, 90, 110, 128, 150].map((i) => [String(i), $(90000 * i / 100), `${i > 100 ? "+" : "−"}${$(Math.abs(90000 * i / 100 - 90000))}`]) },
      },
      {
        h2: "Use one source for both cities",
        paragraphs: [
          "An index has no unit. It only compares places inside the same list. Numbeo sets New York City at 100. Other US sources set the national average at 100. Taking one figure from each list gives a wrong answer.",
          "Check also whether the index includes rent. Many lists publish one index with rent and one without. Rent often makes up most of the difference between two cities, so the version without rent can hide it.",
        ],
      },
      {
        h2: "What an index cannot tell you",
        list: [
          "<strong>Taxes:</strong> state and city income tax are normally not included. Compare take-home pay as a second step.",
          "<strong>Your spending:</strong> the index uses an average basket. If you own your home or work remotely, your real change may be much smaller.",
          "<strong>Neighborhoods:</strong> costs inside one city can differ as much as costs between two cities.",
        ],
      },
    ],
    faqs: [
      { q: "What does the second result mean?", a: "It is the same salary moved in the opposite direction. A person who earns $90,000 in city B needs about $70,313 in city A to have the same buying power." },
      { q: "Is the index difference the same as a percentage difference?", a: "Only when city A is 100. From 128 to 100 the fall is 22%, not 28%, because the starting point is larger." },
    ],
  },
  "cron-helper.html": {
    meta: { directAnswer: "A cron expression has five fields: minute, hour, day of month, month and day of week. 0 9 * * 1-5 means 9:00 AM from Monday to Friday, in the time zone of the server." },
    sections: [
      {
        h2: "Expressions you can copy",
        table: {
          headers: ["Expression", "Runs"],
          rows: [["*/15 * * * *", "Every 15 minutes"], ["0 * * * *", "At the start of every hour"], ["30 2 * * *", "Every day at 02:30"], ["0 9 * * 1-5", "Monday to Friday at 09:00"], ["0 0 1 * *", "The first day of each month at midnight"], ["0 18 * * 0", "Every Sunday at 18:00"], ["0 0 1 1,4,7,10 *", "The first day of each quarter at midnight"]],
        },
      },
      {
        h2: "How to read the IST and UTC columns",
        paragraphs: [
          "The two columns answer different questions. The IST column shows the runs if your server uses Indian time. The UTC column shows the runs if it uses UTC. They are not the same moment written in two ways.",
          "India is 5 hours 30 minutes ahead of UTC. To run a job at 09:00 IST on a UTC server, write 30 3 * * 1-5. Many cloud servers and GitHub Actions use UTC, so this shift is often needed.",
        ],
      },
      {
        h2: "Common mistakes",
        list: [
          "<strong>Both day fields set:</strong> 0 0 13 * 5 runs on every 13th and also on every Friday in standard cron. It does not mean Friday the 13th only.",
          "<strong>* in the minute field:</strong> * 9 * * * runs 60 times, once each minute from 09:00 to 09:59.",
          "<strong>Uneven steps:</strong> */25 runs at minutes 0, 25 and 50, then again at 0. The last gap is only 10 minutes.",
        ],
      },
    ],
    faqs: [
      { q: "Is Sunday 0 or 7?", a: "Most cron versions accept both. 0 is the safer choice because every version supports it. Monday is 1 and Saturday is 6." },
      { q: "Can cron run a job every 30 seconds?", a: "No. One minute is the smallest step with five fields. Some schedulers add a sixth field for seconds, but that is not standard." },
    ],
  },
  "debt-avalanche-calculator.html": {
    meta: { directAnswer: "The avalanche method pays minimums on every debt and sends all extra money to the highest interest rate. With the three default debts and $200 extra a month, you are debt-free in 34 months and pay $16,561 in total." },
    sections: [
      {
        h2: "Avalanche and snowball on the same debts",
        paragraphs: ["The debts are $8,000 at 24%, $3,000 at 19% and $1,500 at 12%, a total of $12,500. The minimums add up to $295. Each cell shows the months to finish and the interest paid."],
        table: {
          headers: ["Extra per month", "Avalanche", "Snowball", "Avalanche saves"],
          rows: [100, 200, 300, 400].map((e) => { const a = debtSim(AVAL, e, "avalanche"), s = debtSim(AVAL, e, "snowball"); return [$(e), `${a.mo} months, ${$(a.interest)}`, `${s.mo} months, ${$(s.interest)}`, $(s.interest - a.interest)]; }),
        },
      },
      {
        h2: "Why the highest rate goes first",
        paragraphs: [
          "At 24% a year, $8,000 costs about $160 in interest in the first month. The $180 minimum reduces the balance by only $20. Extra money here stops the most expensive interest first.",
          "The saving is largest when the biggest balance also has the highest rate, as in this example. If your rates are within one or two points of each other, the order makes little difference.",
        ],
      },
      {
        h2: "What the calculation assumes",
        list: [
          "The monthly budget stays the same. When one debt is finished, its minimum moves to the next debt.",
          "Minimum payments do not fall as the balance falls. On real credit cards they usually do, so keep paying the original amount.",
          "There are no new purchases, no fees and no change in rates.",
        ],
      },
    ],
    faqs: [
      { q: "What is the main weakness of this method?", a: "The first debt can take a long time. In this example with $200 extra, the first debt is cleared in month 28. Some people lose motivation before that." },
      { q: "How should I enter a 0% balance transfer card?", a: "Enter 0 as the APR now. If the offer ends before the payoff date, run the calculation again with the later rate, because that debt may then move to the top of the order." },
    ],
  },
  "debt-snowball-calculator.html": {
    meta: { directAnswer: "The snowball method pays minimums on every debt and sends all extra money to the smallest balance. With the default debts and $200 extra a month, the first debt is gone in month 6 and all three in 33 months." },
    sections: [
      {
        h2: "How the payment grows",
        paragraphs: ["The default debts total $13,700. The minimums are $315 and the extra is $200, so $515 leaves your account every month until the end. Only the target changes."],
        table: { headers: ["Months", "Target debt", "Paid to the target each month"], rows: [["1 to 6", "$1,200 at 15%", "$35 + $200 = $235"], ["7 to 20", "$4,500 at 22%", "$235 + $120 = $355"], ["21 to 33", "$8,000 at 12%", "$355 + $160 = $515"]] },
      },
      {
        h2: "What different extra payments do",
        table: { headers: ["Extra per month", "Months to debt-free", "Total interest"], rows: [0, 100, 200, 300, 400].map((e) => { const r = debtSim(SNOW, e, "snowball"); return [$(e), String(r.mo), $(r.interest)]; }) },
        paragraphs: ["The first $100 has the largest effect. It removes 22 months from the plan. Each further $100 still helps, but by less."],
      },
      {
        h2: "Snowball or highest rate first",
        paragraphs: [
          `Paying the highest rate first is cheaper on paper. For these debts the difference is only ${$(debtSim(SNOW, 200, "snowball").interest - debtSim(SNOW, 200, "avalanche").interest)} and both plans take 33 months. The snowball gives an early success, and that helps many people continue.`,
          "Compare both before you choose. If your largest debt also has a very high rate, the cost of the snowball can be hundreds of dollars.",
        ],
      },
    ],
    faqs: [
      { q: "Should I include my mortgage?", a: "Most people leave it out and use the method for credit cards, car loans and personal loans. A mortgage is usually large and has a lower rate." },
      { q: "Why does the tool say the debts are not paid off?", a: "The payments do not cover the monthly interest, so the balance never reaches zero. Check the minimums, or raise the extra payment." },
    ],
  },
  "down-payment-calculator.html": {
    meta: { directAnswer: "20% down on a $425,000 home is $85,000 and leaves a $340,000 loan. Some conventional loans accept 3% down, which is $12,750 on the same home." },
    sections: [
      {
        h2: "Down payment on a $425,000 home",
        table: { headers: ["Percent", "Down payment", "Loan", "Often linked to"], rows: [[0, "VA and USDA loans"], [3, "Some conventional loans"], [3.5, "FHA minimum"], [5, "Conventional loans"], [10, "Conventional loans"], [20, "No PMI"]].map(([p, n]) => [`${p}%`, $(425000 * p / 100), $(425000 * (1 - p / 100)), n]) },
      },
      {
        h2: "What a smaller down payment costs",
        paragraphs: [
          `At 6.5% for 30 years, the loan with 20% down costs ${$(pmt(340000, 6.5, 360))} a month for principal and interest. With 5% down it costs ${$(pmt(403750, 6.5, 360))}, and mortgage insurance is usually added.`,
          "Waiting to save 20% also has a cost, because rent continues and prices may move. Compare the monthly cost of insurance with the time you would need to save the rest.",
        ],
      },
      {
        h2: "Keep some cash back",
        list: [
          "<strong>Closing costs:</strong> often 2% to 5% of the price, paid on the same day.",
          "<strong>Moving and repairs:</strong> new owners pay for problems that a landlord used to fix.",
          "<strong>Reserves:</strong> some lenders want to see one or more monthly payments left in your account after closing.",
        ],
      },
    ],
    faqs: [
      { q: "Is the percentage based on the price or the appraised value?", a: "Lenders use the lower of the two. If the appraisal is below the price, you need more cash to reach the same percentage." },
      { q: "Can a gift pay for the down payment?", a: "Often yes. Lenders usually ask for a signed letter from the giver that says the money does not need to be repaid." },
    ],
  },
  "eitc-calculator.html": {
    meta: { directAnswer: "For tax year 2026 the largest earned income tax credit is $664 with no children, $4,427 with one child, $7,316 with two and $8,231 with three or more." },
    sections: [
      {
        h2: "2026 EITC limits for single and head of household filers",
        table: {
          headers: ["Children", "Maximum credit", "Full credit from", "Starts to fall at", "Zero at"],
          rows: ["0", "1", "2", "3 or more"].map((n, k) => [n, $(EITC.max[k]), $(EITC.full[k]), $(EITC.start[k]), $(EITC.end[k])]),
        },
        paragraphs: ["Married couples filing jointly have higher limits. Their credit reaches zero at $26,820 with no children, $58,863 with one, $65,899 with two and $70,244 with three or more. This tool uses the single limits, so it can show too little for a couple."],
      },
      {
        h2: "The credit rises, stays level, then falls",
        table: { headers: ["Earned income", "1 child", "3 children"], rows: [5000, 10000, 20000, 32000, 45000, 60000].map((i) => [$(i), $(eitc(i, 1)), $(eitc(i, 3))]) },
        paragraphs: ["A very low income does not give the largest credit. The credit first grows with each dollar you earn."],
      },
      {
        h2: "Who can claim it",
        list: [
          "You need earned income, such as wages or self-employment profit. Pensions and unemployment pay do not count.",
          "Investment income must not be more than $12,200 in 2026.",
          "You, your spouse and any child you count must have valid Social Security numbers.",
          "Without a qualifying child, you must normally be at least 25 and under 65.",
        ],
      },
    ],
    faqs: [
      { q: "Is the EITC refundable?", a: "Yes. If the credit is larger than your tax, the IRS pays you the difference. You must file a return to receive it, even if you owe no tax." },
      { q: "Which income figure does the IRS use?", a: "It compares your earned income with your adjusted gross income. If the adjusted gross income is higher and above the phase-out start, the smaller credit applies. Use the IRS EITC Assistant for a final check." },
    ],
  },
  "eu-to-us-shoe-size.html": {
    meta: { directAnswer: "EU 42 is about US men's 9 or US women's 10.5. EU 38 is about US women's 7.5. Brands differ by up to one size, so check the brand's chart if you can." },
    sections: [
      {
        h2: "EU to US size chart",
        table: { headers: ["EU", "US women", "US men"], rows: [36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46].map((e) => [String(e), e > 43 ? "—" : half(e * 0.8 - 22.9), e < 39 ? "—" : half(e - 33)]) },
        paragraphs: ["A dash marks sizes that are rarely sold for that group. EU sizes 33 to 35 are mostly children's sizes, and the men's result has no practical meaning there."],
      },
      {
        h2: "Why there is no exact conversion",
        paragraphs: [
          "EU sizes go up in steps of two thirds of a centimeter, about 6.7 mm. US sizes go up in steps of one third of an inch, about 8.5 mm. The steps do not line up, so one EU size can fall between two US sizes.",
          "EU sizes are the same for men and women. US sizes are not. In this chart, the US women's number is 1.5 to 2.5 higher than the men's number for the same EU size.",
        ],
      },
      {
        h2: "Get a better match",
        list: [
          "Measure both feet in the evening while standing. Use the longer foot.",
          "Look for a length in centimeters on the label, often marked CM or JP. It is more reliable than any size number.",
          "If you are between sizes, choose the larger one for closed shoes and running shoes.",
        ],
      },
    ],
    faqs: [
      { q: "Why does Nike show a different US size for EU 42?", a: "Each brand sets its own chart. Nike lists EU 42 as US men's 8.5, while other brands print 9 for the same EU number. Follow the chart of the brand you are buying." },
      { q: "Does the EU number tell me the width?", a: "No. It describes length only. Wide or narrow fits are marked separately, often with letters such as EE or H." },
    ],
  },
  "fha-loan-calculator.html": {
    meta: { directAnswer: `A $350,000 home with 3.5% down at 6.5% for 30 years costs about ${$(pmt(337750 * 1.0175, 6.5, 360) + 337750 * 0.0055 / 12, 2)} a month, including FHA mortgage insurance but not property tax or home insurance.` },
    sections: [
      {
        h2: "Where the monthly figure comes from",
        table: {
          headers: ["Step", "Amount"],
          rows: [["Price minus 3.5% down (base loan)", $(337750)], ["Upfront MIP, 1.75% of the base loan", $(337750 * 0.0175, 2)], ["Loan with upfront MIP", $(337750 * 1.0175, 2)], ["Principal and interest", $(pmt(337750 * 1.0175, 6.5, 360), 2)], ["Annual MIP of 0.55%, per month", $(337750 * 0.0055 / 12, 2)]],
        },
        paragraphs: ["Adding the upfront premium to the loan avoids paying it in cash, but you pay interest on it for the full term."],
      },
      {
        h2: "Two kinds of mortgage insurance",
        paragraphs: [
          "The annual premium is charged on the base loan and paid monthly. For most 30-year loans it is 0.55% with less than 5% down and 0.50% with 5% or more down. Larger loans pay more. Confirm the current rate with your lender or HUD.",
          "With less than 10% down, the annual premium normally lasts for the whole loan. With 10% or more down, it ends after 11 years. This is an important difference from private mortgage insurance, which can be removed earlier.",
        ],
      },
      {
        h2: "Limits to check",
        list: [
          "<strong>Credit score:</strong> 580 or higher for 3.5% down. Scores from 500 to 579 need 10% down. Many lenders set a higher minimum.",
          "<strong>Loan limit:</strong> HUD sets a maximum for each county every year.",
          "<strong>Use:</strong> the home must be your main residence, and the FHA appraisal also checks basic safety.",
        ],
      },
    ],
    faqs: [
      { q: "Can I stop paying FHA mortgage insurance?", a: "Many owners refinance into a conventional loan after they reach 20% equity. Compare the new rate and closing costs with the insurance you would save." },
      { q: "Does the estimate get smaller as I repay the loan?", a: "In reality, yes. HUD recalculates the annual premium from the remaining balance each year. The tool shows the first-year amount." },
    ],
  },
  "fuel-cost-calculator.html": {
    meta: { directAnswer: "Fuel cost = distance ÷ mileage × price per litre. A 350 km trip at 15 km/l and ₹100 a litre needs 23.3 litres and costs about ₹2,333." },
    sections: [
      {
        h2: "Cost per 100 km at different mileages",
        table: { headers: ["Mileage", "Litres per 100 km", "Cost at ₹90", "Cost at ₹100", "Cost at ₹110"], rows: [10, 12, 15, 18, 22, 45].map((m) => [`${m} km/l`, f(100 / m, 1), inr(9000 / m), inr(10000 / m), inr(11000 / m)]) },
        paragraphs: ["Better mileage helps most when a vehicle is thirsty. Going from 10 to 12 km/l saves more fuel per kilometre than going from 18 to 22 km/l."],
      },
      {
        h2: "Find your real mileage",
        paragraphs: [
          "The figure in the brochure comes from a laboratory test. To measure your own, fill the tank and note the odometer. Drive normally, fill the tank again, and divide the kilometres driven by the litres added. Do this two or three times and take the average.",
          "City traffic, air conditioning, a roof box, low tyre pressure and speeds above 90 km/h all reduce mileage. For a highway trip, use your highway figure instead of your mixed average.",
        ],
      },
      {
        h2: "Plan the whole trip",
        list: [
          "Enter the total distance. For a return journey, double the one-way distance.",
          "Add tolls, parking and food separately. The tool counts fuel only.",
          "To share the cost, divide the result by the number of people in the car.",
        ],
      },
    ],
    faqs: [
      { q: "How do I use a car that shows litres per 100 km?", a: "Divide 100 by that number. For example, 6.5 L/100 km is 15.4 km/l." },
      { q: "Can I use it for CNG?", a: "Yes. Enter the mileage in km per kg and the price per kg. The number shown as L is then kilograms." },
    ],
  },
  "gradient-generator.html": {
    meta: { directAnswer: "The CSS for a two-color gradient is background: linear-gradient(135deg, #720e9e, #f4f1ec). The angle sets the direction: 0deg goes up, 90deg goes right and 180deg goes down." },
    sections: [
      {
        h2: "Angle and direction",
        table: { headers: ["Angle", "The second color is at", "Keyword form"], rows: [["0deg", "Top", "to top"], ["90deg", "Right", "to right"], ["180deg", "Bottom", "to bottom (default)"], ["270deg", "Left", "to left"], ["135deg", "Bottom right", "Close to: to bottom right"]] },
        paragraphs: ["Angles turn clockwise from the top. On a box that is not square, 135deg and \"to bottom right\" give slightly different results, because the keyword adjusts to the corners."],
      },
      {
        h2: "Changes you can make by hand",
        list: [
          "<strong>Third color:</strong> add it between the two, for example #720e9e, #d946ef, #f4f1ec.",
          "<strong>Color stops:</strong> write #720e9e 30% to keep the first color solid for the first 30%.",
          "<strong>Hard edge:</strong> give two colors the same stop, such as #720e9e 50%, #f4f1ec 50%.",
          "<strong>Fallback:</strong> put a plain background-color line before the gradient. Very old browsers and some email apps show that color instead.",
        ],
      },
      {
        h2: "Problems and fixes",
        paragraphs: [
          "A gradient is an image in CSS. It works with background or background-image, but not with background-color or color. This is the usual reason why copied code shows nothing.",
          "Two strong opposite colors, such as blue and yellow, often make a gray area in the middle. Add a third color at the center to avoid it. If you see visible bands on a large area, use colors that are further apart or a smaller area.",
        ],
      },
    ],
    faqs: [
      { q: "Can I animate a gradient?", a: "Browsers do not smoothly change the colors of a gradient with a normal transition. A common method is to make the background larger than the box and animate background-position." },
      { q: "Is text on a gradient accessible?", a: "Only if the contrast is high enough everywhere behind the text. Test the text color against the lightest and the darkest part, not just one of them." },
    ],
  },
  "gstin-validator.html": {
    meta: { directAnswer: "A GSTIN has 15 characters: a 2-digit state code, the 10-character PAN, an entity number, the letter Z and a check character. This tool checks the pattern and recalculates the last character." },
    sections: [
      {
        h2: "What each part means",
        table: {
          headers: ["Position", "Example", "Meaning"],
          rows: [["1–2", "27", "State code (27 is Maharashtra)"], ["3–12", "AAAAA0000A", "PAN of the business"], ["13", "1", "Number of the registration for the same PAN in that state"], ["14", "Z", "Z by default"], ["15", "C", "Check character calculated from the first 14"]],
        },
        paragraphs: ["Some other state codes are 07 Delhi, 09 Uttar Pradesh, 19 West Bengal, 24 Gujarat, 29 Karnataka, 33 Tamil Nadu and 36 Telangana."],
      },
      {
        h2: "How to read the result",
        list: [
          "<strong>Looks valid:</strong> the pattern is right and the check character matches. The number can still belong to a cancelled registration or another business.",
          "<strong>Invalid pattern or checksum:</strong> there is almost certainly a typing error. Check O and 0, I and 1, S and 5, and B and 8 first.",
          "<strong>Must be exactly 15 characters:</strong> a character is missing, or the text was cut when it was pasted.",
        ],
        paragraphs: ["Example: 22AAAAA0000A1Z5 appears on many sample forms. It has the right pattern but fails here, because the correct check character for those 14 characters is C."],
      },
      {
        h2: "Before you claim input tax credit",
        paragraphs: ["Search the number on the official GST portal. Compare the legal name, the state and the status with the invoice. A format check cannot confirm that a supplier is active or files returns."],
      },
    ],
    faqs: [
      { q: "Can one business have more than one GSTIN?", a: "Yes. A separate registration is needed for each state where it must register. The PAN part stays the same and the state code changes." },
      { q: "Is the number I type sent anywhere?", a: "No. The check is arithmetic that runs in your browser. This also means it cannot look up the business name." },
    ],
  },
  "hat-size-calculator.html": {
    meta: { directAnswer: "US fitted hat size = head circumference in inches ÷ 3.14, rounded to the nearest 1/8. A 57 cm head is US 7 1/8, UK 7." },
    sections: [
      {
        h2: "Hat size chart",
        table: {
          headers: ["Head (cm)", "Head (in)", "US fitted", "UK", "Usual letter size"],
          rows: [[54, "S"], [55, "S"], [56, "M"], [57, "M"], [58, "L"], [59, "L"], [60, "XL"], [61, "XL"], [62, "XXL"]].map(([c, l]) => { const e = Math.round((c / 2.54 / Math.PI) * 8); return [String(c), f(c / 2.54, 1), eighths(e), eighths(e - 1), l]; }),
        },
        paragraphs: ["Letter sizes are not standard. One brand's M can cover 56 to 57 cm and another's 57 to 58 cm."],
      },
      {
        h2: "Measure your head",
        list: [
          "Place a soft tape around the widest part, about 1 cm above the eyebrows and ears.",
          "Keep the tape level at the back. It should touch the skin but not press.",
          "Measure three times and use the largest reading. If you have no tape, use string and a ruler.",
        ],
      },
      {
        h2: "Why the number is so small",
        paragraphs: [
          "The US and UK numbers describe the diameter of a circle with the same circumference as your head, in inches. That is why the result is near 7 and not near 22. The UK number is one eighth smaller than the US number for the same hat.",
          "One step of 1/8 is about 1 cm of circumference. European sizes are simply the circumference in centimetres, so a 57 cm head is EU 57.",
        ],
      },
    ],
    faqs: [
      { q: "What if I am between two sizes?", a: "Choose the larger one. A thin strip of foam tape inside the sweatband makes a hat smaller. A tight hat is much harder to stretch, and it can cause headaches." },
      { q: "Does hair change the size?", a: "Yes, thick or braided hair can add 1 cm or more. Measure with your hair as you will wear it under the hat." },
    ],
  },
  "haversine-distance-calculator.html": {
    meta: { directAnswer: `The haversine formula gives the shortest distance over the Earth's surface between two points. Delhi to Mumbai is about ${f(km(28.6139, 77.209, 19.076, 72.8777), 0)} km, or ${f(km(28.6139, 77.209, 19.076, 72.8777) / 1.609344, 0)} miles.` },
    sections: [
      {
        h2: "Example distances",
        table: {
          headers: ["Between", "Kilometres", "Miles"],
          rows: [kmRow("Delhi (28.6139, 77.2090) and Mumbai (19.0760, 72.8777)", 28.6139, 77.209, 19.076, 72.8777), kmRow("Bengaluru (12.9716, 77.5946) and Chennai (13.0827, 80.2707)", 12.9716, 77.5946, 13.0827, 80.2707), kmRow("London (51.5074, -0.1278) and New York (40.7128, -74.0060)", 51.5074, -0.1278, 40.7128, -74.006), kmRow("Tokyo (35.6762, 139.6503) and Sydney (-33.8688, 151.2093)", 35.6762, 139.6503, -33.8688, 151.2093)],
        },
      },
      {
        h2: "The formula",
        paragraphs: [
          "a = sin²(Δlat ÷ 2) + cos(lat1) × cos(lat2) × sin²(Δlon ÷ 2), and distance = 2 × R × atan2(√a, √(1 − a)). R is the mean radius of the Earth, 6,371 km here. In code, convert degrees to radians first. Forgetting this is the most common bug.",
          "The Earth is slightly flat at the poles, and the formula treats it as a perfect sphere. The error is normally below 0.5%. Surveying needs an ellipsoid method such as Vincenty.",
        ],
      },
      {
        h2: "Check your input",
        list: [
          "<strong>Order:</strong> latitude comes first, then longitude. GeoJSON files store them in the opposite order.",
          "<strong>Sign:</strong> south latitudes and west longitudes are negative.",
          "<strong>Format:</strong> use decimal degrees. 28°36'50\" becomes 28 + 36/60 + 50/3600 = 28.6139.",
          "<strong>Precision:</strong> 0.001 degree of latitude is about 111 m. An empty box counts as 0.",
        ],
      },
    ],
    faqs: [
      { q: "Is this the driving distance?", a: "No. It is a straight path over the surface. Roads are longer, often by 20% or more, and the difference depends on rivers, hills and the road network." },
      { q: "Why is a degree of longitude shorter in the north?", a: `Lines of longitude meet at the poles. One degree is ${f(km(0, 0, 0, 1), 1)} km at the equator but only ${f(km(60, 0, 60, 1), 1)} km at 60° latitude.` },
    ],
  },
  "home-equity-calculator.html": {
    meta: { directAnswer: "Home equity = home value − mortgage balance. A $500,000 home with a $320,000 mortgage has $180,000 of equity, a 64% loan-to-value ratio and about $80,000 available to borrow at an 80% limit." },
    sections: [
      {
        h2: "How the lender's limit changes what you can borrow",
        table: { headers: ["Maximum LTV", "Total loans allowed", "Available to borrow"], rows: [70, 75, 80, 85, 90].map((p) => [`${p}%`, $(5000 * p), $(Math.max(0, 5000 * p - 320000))]) },
        paragraphs: ["The figures use a $500,000 value and a $320,000 mortgage. Equity and borrowing power are different: most of the $180,000 must stay in the home."],
      },
      {
        h2: "Three ways to use equity",
        list: [
          "<strong>Home equity loan:</strong> one payment to you, usually with a fixed rate. It suits a project with a known cost.",
          "<strong>HELOC:</strong> a credit line you use when needed, usually with a variable rate. Payments can rise when the interest-only period ends.",
          "<strong>Cash-out refinance:</strong> a new, larger mortgage replaces the old one. It is a poor choice if your current rate is much lower than today's rates.",
        ],
      },
      {
        h2: "Getting the inputs right",
        paragraphs: [
          "Include every loan secured by the home in the mortgage balance, such as an existing HELOC. Lenders call the total the combined loan-to-value ratio.",
          "Online value estimates can be wrong by several percent. A value that is 5% too high adds $25,000 to the equity in this example. The lender will use its own appraisal, and it will also check income and credit.",
        ],
      },
    ],
    faqs: [
      { q: "What does an LTV above 100% mean?", a: "You owe more than the home is worth. The equity is negative and the tool shows $0 available to borrow." },
      { q: "What is the main risk of borrowing against a home?", a: "The home is the security for the loan. If you cannot make the payments, the lender can foreclose. This matters most if you use equity to pay unsecured debts such as credit cards." },
    ],
  },
  "html-entities.html": {
    meta: { directAnswer: "Three characters must be written as entities when they appear as text in HTML: the less-than sign, the greater-than sign and the ampersand. Inside attribute values, encode quotes too." },
    sections: [
      {
        h2: "Characters and their entities",
        table: {
          headers: ["Character", "Entity", "Encoded by this tool"],
          rows: [["&amp;", "&amp;amp;", "Yes"], ["&lt;", "&amp;lt;", "Yes"], ["&gt;", "&amp;gt;", "Yes"], ["\"", "&amp;quot;", "Yes"], ["'", "&amp;#39;", "Yes"], ["Non-breaking space", "&amp;nbsp;", "Yes"], ["©", "&amp;copy;", "No, decode only"], ["₹", "&amp;#8377;", "No, decode only"]],
        },
        paragraphs: ["Letters such as é and symbols such as © do not need entities on a page saved as UTF-8. The tool leaves them unchanged."],
      },
      {
        h2: "Encode once only",
        paragraphs: [
          "If you encode text that is already encoded, the ampersand is encoded again, and visitors see code such as &amp;amp;lt; on the page. If that happens, press Decode until the text looks normal, then encode it once.",
          "Many templates and frameworks, such as React, encode text for you. Encoding by hand before that step causes the same double result.",
        ],
      },
      {
        h2: "Security limits",
        list: [
          "Encoding is right for text placed between tags or inside a quoted attribute.",
          "It does not make text safe inside a script block, a style block or an event attribute such as onclick.",
          "For comments and other user content, encode in your server or template code each time you display it. A manual tool is for examples and small edits.",
        ],
      },
    ],
    faqs: [
      { q: "Should I use the numeric or the named entity for an apostrophe?", a: "Both &amp;#39; and &amp;apos; show an apostrophe. The numeric form also works in very old HTML 4 browsers, so it is the common choice." },
      { q: "Is this the same as URL encoding?", a: "No. HTML uses entities and web addresses use percent codes. An ampersand is &amp;amp; in HTML and %26 inside a query value." },
    ],
  },
  "ifsc-validator.html": {
    meta: { directAnswer: "An IFSC has 11 characters: 4 letters for the bank, a zero, and 6 letters or digits for the branch. In SBIN0001234, SBIN is the bank and 001234 is the branch." },
    sections: [
      {
        h2: "Bank codes you will see often",
        table: { headers: ["First four letters", "Bank"], rows: [["SBIN", "State Bank of India"], ["HDFC", "HDFC Bank"], ["ICIC", "ICICI Bank"], ["PUNB", "Punjab National Bank"], ["UTIB", "Axis Bank"], ["BARB", "Bank of Baroda"], ["KKBK", "Kotak Mahindra Bank"], ["CNRB", "Canara Bank"]] },
        paragraphs: ["Bank of Baroda codes confuse many people. They begin BARB0, and the 0 is a zero. The fifth character is a zero for every bank and never the letter O."],
      },
      {
        h2: "What the check can and cannot tell you",
        paragraphs: [
          "Format OK means the shape is right. It does not mean that the branch exists, because the tool has no branch list. ABCD0123456 passes even though it is not a real code.",
          "After a bank merger, old codes can stop working even though their format is still correct. If you saved a payee some years ago, confirm the code with the receiving bank or on the RBI website.",
        ],
      },
      {
        h2: "Where to find your code",
        list: [
          "On a cheque leaf, usually near the branch address.",
          "On the first page of the passbook or in the account statement.",
          "In your bank's app, under account details.",
        ],
      },
    ],
    faqs: [
      { q: "Is the IFSC needed for UPI?", a: "Not when you pay to a UPI ID, phone number or QR code. NEFT, RTGS and IMPS transfers to an account number need it." },
      { q: "What is the difference between IFSC and MICR?", a: "The MICR code has 9 digits and is used to process paper cheques. The IFSC has 11 characters and is used for electronic transfers." },
    ],
  },
  "india-invoice.html": {
    meta: { directAnswer: "GST = taxable amount × rate ÷ 100. A ₹1,000 service at 18% has ₹180 of GST and an invoice total of ₹1,180." },
    sections: [
      {
        h2: "GST and total on ₹1,000",
        table: { headers: ["GST rate", "GST", "CGST + SGST (same state)", "Invoice total"], rows: [5, 18, 40].map((r) => [`${r}%`, inr(10 * r), `${inr(5 * r)} + ${inr(5 * r)}`, inr(1000 + 10 * r)]) },
        paragraphs: ["From 22 September 2025, most goods and services moved to 5% or 18%, and a few luxury and harmful goods to 40%. The 12% and 28% options stay in the list mainly for invoices from before that date. Confirm the rate for your HSN or SAC code."],
      },
      {
        h2: "Details to add before you use it as a tax invoice",
        paragraphs: ["This template has one item line and shows GST as a single figure. The GST rules ask for more. Add these in the description, or use billing software if you need them often."],
        list: [
          "Address of the seller and the buyer, and the buyer's GSTIN if registered.",
          "HSN code for goods or SAC code for services, with quantity and unit where relevant.",
          "CGST and SGST shown separately for a sale inside one state, or IGST for a sale to another state.",
          "Place of supply with the state name for a sale to another state.",
          "Signature or digital signature of the supplier.",
        ],
      },
      {
        h2: "Invoice numbers",
        paragraphs: ["Use a series without gaps, unique for the financial year, with at most 16 characters. Letters, digits, hyphen and slash are allowed, for example 26-27/001. The preview always prints today's date, so create the invoice on the day you issue it."],
      },
    ],
    faqs: [
      { q: "My price already includes GST. What do I enter?", a: "Enter the price without GST. Divide the full price by 1 plus the rate. For ₹1,180 at 18%, that is 1,180 ÷ 1.18 = ₹1,000." },
      { q: "Can I use this if I am not registered for GST?", a: "Do not charge GST or call the document a tax invoice. An unregistered seller gives a normal bill without GST. Choose 0% and remember that the heading still says Tax invoice." },
    ],
  },
  "inr-words.html": {
    meta: { directAnswer: "₹1,23,456.78 in words is One Lakh Twenty Three Thousand Four Hundred Fifty Six Rupees and Seventy Eight Paise Only." },
    sections: [
      {
        h2: "Common amounts in words",
        table: {
          headers: ["Amount", "In words", "International name"],
          rows: [["₹1,500", "One Thousand Five Hundred Rupees Only", "1.5 thousand"], ["₹25,000", "Twenty Five Thousand Rupees Only", "25 thousand"], ["₹1,00,000", "One Lakh Rupees Only", "100 thousand"], ["₹10,00,000", "Ten Lakh Rupees Only", "1 million"], ["₹1,00,00,000", "One Crore Rupees Only", "10 million"], ["₹100,00,00,000", "One Hundred Crore Rupees Only", "1 billion"]],
        },
      },
      {
        h2: "Where the commas go",
        paragraphs: [
          "The Indian system puts the first comma after three digits from the right, then after every two digits. So 1234567 is written 12,34,567 and read as twelve lakh thirty-four thousand five hundred sixty-seven.",
          "Bank software from other countries often shows 1,234,567 for the same number. The value is the same. Only the grouping and the names change.",
        ],
      },
      {
        h2: "Writing the amount on a cheque",
        list: [
          "Start at the far left of the line and leave no space before the first word.",
          "End with Only and draw a line through the empty space after it, so nobody can add words.",
          "Make sure the words and the figures match. If they differ, a bank can return the cheque.",
          "The word Rupees is often printed on the cheque already. In that case, leave it out of your text.",
        ],
      },
    ],
    faqs: [
      { q: "Is it Lakh or Lac?", a: "Both spellings are used and mean 1,00,000. RBI and most banks use Lakh, and this tool does the same." },
      { q: "How are paise rounded?", a: "The amount is rounded to two decimals. For example, 1.999 becomes Two Rupees Only." },
    ],
  },
  "json-path-finder.html": {
    meta: { directAnswer: "Use dots for object keys and square brackets for array positions. In {\"items\":[{\"id\":7}]}, the path items[0].id returns 7." },
    sections: [
      {
        h2: "Path examples",
        paragraphs: ["All paths below use this data: {\"user\":{\"name\":\"Ana\",\"tags\":[\"admin\",\"dev\"]},\"orders\":[{\"id\":41},{\"id\":42}]}"],
        table: { headers: ["Path", "Result"], rows: [["user.name", "Ana"], ["user.tags[0]", "admin"], ["orders[1].id", "42"], ["orders.1.id", "42"], ["orders.length", "2"], ["user", "The whole user object as JSON"], ["user.email", "No value at that path."]] },
      },
      {
        h2: "Which syntax is supported",
        list: [
          "<strong>Supported:</strong> plain keys, array positions, and a path that starts with a position, such as [0].id.",
          "<strong>Not supported:</strong> the $ prefix, wildcards such as [*], filters, and quoted keys such as [\"first name\"]. These belong to full JSONPath.",
          "<strong>Keys that contain a dot</strong> cannot be reached, because the dot always starts a new step.",
        ],
      },
      {
        h2: "When the JSON is rejected",
        paragraphs: [
          "The message Invalid JSON normally has one of four causes: a comma after the last item, single quotes instead of double quotes, keys without quotes, or comments. JavaScript accepts all of these, but JSON does not.",
          "Array positions start at 0, so the third item is [2]. Keys are case-sensitive: userId and userid are different. Very large whole numbers, above 9,007,199,254,740,991, can lose their last digits, so keep long IDs as text.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use the same path in my JavaScript code?", a: "Yes, for normal keys. Write data.orders[1].id after parsing. Use data.orders?.[1]?.id if a part can be missing, so the code does not stop with an error." },
      { q: "What is the difference between null and no value?", a: "If the key exists and its value is null, the tool prints null. If the key does not exist, it says that there is no value at that path." },
    ],
  },
  "lorem-ipsum.html": {
    meta: { directAnswer: "Lorem ipsum is placeholder text based on Latin by Cicero from 45 BC. Each paragraph from this generator has 31 words, so 3 paragraphs give 93 words." },
    sections: [
      {
        h2: "How much text you get",
        table: { headers: ["Paragraphs", "Words", "Characters with spaces"], rows: [["1", "31", "204"], ["3", "93", "616"], ["5", "155", "1,028"], ["10", "310", "2,059"]] },
        paragraphs: ["Every paragraph repeats the same three sentences and ends with its number. The equal lengths make it easy to test spacing, but they do not show how a layout handles short and long paragraphs together."],
      },
      {
        h2: "When placeholder text helps",
        list: [
          "Checking font size, line height and column width before the real text exists.",
          "Filling a template so that you can test scrolling and page breaks.",
          "Showing a layout to a client without a discussion about the wording.",
        ],
      },
      {
        h2: "When to use real text instead",
        paragraphs: [
          "Buttons, menus, form labels and headings need real words early, because their length decides the layout. Test with long words too. German text, for example, is often noticeably longer than English.",
          "Do not publish pages with placeholder text. Search the finished site for the word lorem before launch. Visitors see an unfinished page, and search engines can index it.",
        ],
      },
    ],
    faqs: [
      { q: "Does lorem ipsum mean anything?", a: "Not as written. It comes from Cicero's work De finibus bonorum et malorum, but words were removed and changed. The first word is cut from dolorem, which means pain." },
      { q: "Can I use the text freely?", a: "Yes. The source is more than 2,000 years old and is not protected by copyright." },
    ],
  },
  "meeting-planner.html": {
    meta: { directAnswer: "When it is 6:30 PM in India, it is 8:00 AM in New York in winter and 9:00 AM in summer. India does not change its clocks, but the US and Europe do." },
    sections: [
      {
        h2: "6:30 PM India time in other cities",
        table: {
          headers: ["City", "January", "July"],
          rows: [["Los Angeles", "America/Los_Angeles"], ["New York", "America/New_York"], ["London", "Europe/London"], ["Paris", "Europe/Paris"], ["Singapore", "Asia/Singapore"], ["Tokyo", "Asia/Tokyo"], ["Sydney", "Australia/Sydney"]].map(([n, z]) => { const [j, u] = [at("2026-01-15T13:00:00Z", z), at("2026-07-15T13:00:00Z", z)]; return [n, j === "00:00" ? "00:00 (next day)" : j, u]; }),
        },
        paragraphs: ["Late afternoon and early evening in India is the only comfortable overlap with the US East Coast. For the West Coast, one side has to start early or finish late."],
      },
      {
        h2: "The weeks when recurring meetings move",
        paragraphs: [
          "The US changes its clocks on the second Sunday of March and the first Sunday of November. Most of Europe changes on the last Sunday of March and October. Between those dates, the gap between New York and London is 4 hours instead of 5.",
          "Sydney changes in the opposite direction, because its summer is from December to February. Check each recurring call again in March, April, October and November.",
        ],
      },
      {
        h2: "Avoid mix-ups in the invitation",
        list: [
          "The tool reads the time you enter as the time zone of your device. If you are travelling, check the device setting first.",
          "Write the city, not only an abbreviation. IST can mean India, Ireland or Israel, and CST can mean US Central or China.",
          "Include the date. An evening call in New York is already the next morning in Asia.",
        ],
      },
    ],
    faqs: [
      { q: "Does the result include daylight saving time?", a: "Yes. It uses the rules for the date you select, so a July date and a January date can give different gaps." },
      { q: "Why should I use a city zone instead of a UTC offset?", a: "An offset such as UTC−5 is fixed. A zone such as America/New_York contains the clock changes, so future meetings stay correct." },
    ],
  },
  "mime-type-lookup.html": {
    meta: { directAnswer: "A MIME type tells a browser what a file is. A PDF is application/pdf, a JPG is image/jpeg, and an XLSX file is application/vnd.openxmlformats-officedocument.spreadsheetml.sheet." },
    sections: [
      {
        h2: "MIME types used most often",
        table: { headers: ["Extension", "MIME type"], rows: [[".html", "text/html"], [".css", "text/css"], [".js, .mjs", "text/javascript"], [".json", "application/json"], [".csv", "text/csv"], [".png", "image/png"], [".jpg, .jpeg", "image/jpeg"], [".webp", "image/webp"], [".svg", "image/svg+xml"], [".mp3", "audio/mpeg"], [".mp4", "video/mp4"], [".woff2", "font/woff2"], [".zip", "application/zip"]] },
      },
      {
        h2: "What goes wrong with the wrong type",
        list: [
          "<strong>The file downloads instead of opening:</strong> the server sent application/octet-stream, the general type for unknown data.",
          "<strong>A stylesheet or script is ignored:</strong> it was sent as text/plain together with the header X-Content-Type-Options: nosniff.",
          "<strong>An SVG shows as a broken image:</strong> it was sent as text/xml or text/plain instead of image/svg+xml.",
          "<strong>Letters look wrong:</strong> the charset is missing. Send text/html; charset=utf-8.",
        ],
      },
      {
        h2: "Do not trust the type on uploads",
        paragraphs: [
          "The type a browser sends with an upload is usually guessed from the file extension. Anyone can rename a file or change the header. On the server, check the first bytes of the file as well. A real PNG starts with 89 50 4E 47, and a PDF starts with %PDF.",
          "This lookup also uses only the name you type. It does not open or inspect a file.",
        ],
      },
    ],
    faqs: [
      { q: "Is it application/javascript or text/javascript?", a: "Use text/javascript. RFC 9239 made it the standard type in 2022. Browsers still accept the older form." },
      { q: "What is the MIME type of a CSV file?", a: "It is text/csv. Some Windows systems with Excel installed send application/vnd.ms-excel for the same file, so upload checks often need to accept both." },
    ],
  },
  "mortgage-calculator.html": {
    meta: { directAnswer: `A $450,000 home with $90,000 down at 6.75% for 30 years costs about ${$(pmt(360000, 6.75, 360) + 600, 2)} a month: ${$(pmt(360000, 6.75, 360), 2)} for principal and interest, $450 for property tax and $150 for insurance.` },
    sections: [
      {
        h2: "How the rate changes a $360,000 loan",
        table: { headers: ["Rate", "Principal and interest (30 years)", "Total interest"], rows: [5.5, 6, 6.5, 6.75, 7, 7.5].map((r) => { const p = pmt(360000, r, 360); return [`${r}%`, $(p, 2), $(p * 360 - 360000)]; }) },
        paragraphs: [`A 15-year loan at 6.75% costs ${$(pmt(360000, 6.75, 180), 2)} a month, but the total interest falls to ${$(pmt(360000, 6.75, 180) * 180 - 360000)}. Lenders usually also offer a lower rate for 15 years.`],
      },
      {
        h2: "What PITI stands for",
        list: [
          "<strong>Principal:</strong> the part that reduces the loan.",
          `<strong>Interest:</strong> in the first month it is ${$(360000 * 0.0675 / 12, 2)}, which is most of the payment.`,
          "<strong>Taxes:</strong> property tax, divided by 12. It is often paid through an escrow account.",
          "<strong>Insurance:</strong> homeowners insurance, also divided by 12.",
        ],
      },
      {
        h2: "Costs that can surprise you later",
        paragraphs: [
          "A fixed rate fixes only principal and interest. Property tax and insurance can rise every year, so the full payment can grow. After a sale, some counties reassess the home and the tax can be much higher than the seller paid.",
          "The total does not include mortgage insurance. If you put down less than 20%, add it separately. Maintenance is also not part of PITI.",
        ],
      },
    ],
    faqs: [
      { q: "Should I enter the interest rate or the APR?", a: "Enter the interest rate from the loan offer. The APR includes some fees, so it is higher and would overstate the monthly payment." },
      { q: "How much of my income should PITI take?", a: "A common guide is up to 28% of gross monthly income. By that guide, this payment needs about $10,480 a month. Lenders also look at your other debts." },
    ],
  },
  "net-worth-calculator.html": {
    meta: { directAnswer: "Net worth = everything you own − everything you owe. Assets of $560,000 and debts of $318,000 give a net worth of $242,000." },
    sections: [
      {
        h2: "The default example, line by line",
        table: { headers: ["Item", "Amount", "Counts as"], rows: [["Cash and savings", "$25,000", "Asset"], ["Investments and retirement", "$120,000", "Asset"], ["Home value", "$400,000", "Asset"], ["Other assets", "$15,000", "Asset"], ["Mortgage and loans", "−$310,000", "Debt"], ["Credit cards and other debt", "−$8,000", "Debt"], ["Net worth", "$242,000", ""]] },
        paragraphs: ["In this example, $90,000 of the net worth is home equity. That money cannot pay a bill next month. Without the home and its mortgage, the net worth is $152,000."],
      },
      {
        h2: "What value to use",
        list: [
          "<strong>Home and car:</strong> the price you could get today, not the price you paid.",
          "<strong>Retirement accounts:</strong> the current balance. Remember that tax may be due on withdrawals from traditional accounts.",
          "<strong>Furniture and clothes:</strong> leave them out unless an item has a real resale value.",
          "<strong>Debts:</strong> the payoff balance, not the monthly payment.",
        ],
      },
      {
        h2: "Use it as a trend",
        paragraphs: [
          "One result says little. Calculate it on the same day every three or six months and write it down. Paying $500 off a loan and saving $500 raise the number by the same amount.",
          "A fall is not always a mistake. Share prices and home values move without any action from you. Look at the debt total separately to see the part you control.",
        ],
      },
    ],
    faqs: [
      { q: "Is a negative net worth a problem?", a: "It is common after college or soon after buying a home with a small down payment. The direction matters more than the sign, as long as the debts are being paid." },
      { q: "Does income count?", a: "No. Net worth is what you have on one day. Income only changes it if you keep part of it or use it to pay debt." },
    ],
  },
  "pan-card-validator.html": {
    meta: { directAnswer: "A PAN has 10 characters: 5 letters, 4 digits and 1 letter. The fourth letter shows the type of holder, for example P for an individual and C for a company." },
    sections: [
      {
        h2: "Fourth letter of the PAN",
        table: { headers: ["Letter", "Holder"], rows: [["P", "Individual person"], ["C", "Company"], ["H", "Hindu undivided family (HUF)"], ["F", "Firm or LLP"], ["A", "Association of persons"], ["T", "Trust"], ["B", "Body of individuals"], ["L", "Local authority"], ["J", "Artificial juridical person"], ["G", "Government"]] },
      },
      {
        h2: "The other characters",
        list: [
          "<strong>Characters 1 to 3:</strong> a letter series with no personal meaning.",
          "<strong>Character 5:</strong> the first letter of the surname for a person, or of the name for a company, firm or trust.",
          "<strong>Characters 6 to 9:</strong> a running number from 0001 to 9999.",
          "<strong>Character 10:</strong> an alphabetic check letter. The tool does not verify it, because the method is not published.",
        ],
      },
      {
        h2: "Reading the result",
        paragraphs: [
          "If the tool says Unknown type, treat the number as wrong even if the format is OK. The well-known sample ABCDE1234F is one of these: its fourth letter is D, and no holder type uses D.",
          "A correct format does not prove that the PAN was issued or that it belongs to the person who gave it to you. The income tax e-filing portal has a verification service that checks the PAN against the name and date of birth.",
        ],
      },
    ],
    faqs: [
      { q: "Does the PAN change after marriage or a new address?", a: "No. The number stays the same for life. You update the name or address on the card, and the fifth letter does not change with a new surname." },
      { q: "Can a person have two PANs?", a: "No. Holding more than one can lead to a penalty of ₹10,000 under the income tax law. Surrender the extra one." },
    ],
  },
  "pmi-calculator.html": {
    meta: { directAnswer: `With 10% down on a $400,000 home and a 0.6% PMI rate, private mortgage insurance costs about $180 a month. At a 6.5% mortgage rate, the loan reaches 80% of the price after about ${pmiMonths(360000)} months.` },
    sections: [
      {
        h2: "PMI by down payment on a $400,000 home",
        table: { headers: ["Down payment", "Loan", "PMI per month at 0.6%", "Reaches 80% LTV"], rows: [3, 5, 10, 15].map((p) => { const l = 4000 * (100 - p), m = pmiMonths(l); return [`${p}%`, $(l), $(l * 0.006 / 12), `Month ${m} (${f(m / 12, 1)} years)`]; }) },
        paragraphs: ["The rate is kept at 0.6% to show the effect of the loan size. In practice, a smaller down payment and a lower credit score both raise the PMI rate, so the first rows can cost more than shown."],
      },
      {
        h2: "When PMI ends",
        list: [
          "<strong>At 80%:</strong> you can ask in writing for cancellation when the scheduled balance reaches 80% of the original value. A good payment record is needed.",
          "<strong>At 78%:</strong> the lender must end it automatically, if your payments are current.",
          "<strong>Earlier:</strong> extra principal payments, or a new appraisal after the home has gained value, can bring the date forward. Lender rules differ.",
        ],
      },
      {
        h2: "Is it worth avoiding?",
        paragraphs: [
          "PMI protects the lender, not you. Still, it is temporary. In the default case the total is about $17,100 if you follow the normal schedule. Saving another $40,000 to reach 20% down could take longer than the PMI period.",
          "One option is to put any extra cash toward principal in the first years. It lowers the interest and also removes the PMI sooner.",
        ],
      },
    ],
    faqs: [
      { q: "Is PMI the same as FHA mortgage insurance?", a: "No. PMI belongs to conventional loans and can be cancelled. The FHA premium has its own rates and often stays for the life of the loan." },
      { q: "Where do I find my PMI rate?", a: "On page 1 of the Loan Estimate, mortgage insurance is shown in dollars per month. Multiply it by 12 and divide by the loan amount to get the yearly rate." },
    ],
  },
  "rd-calculator.html": {
    meta: { directAnswer: `₹5,000 a month for 36 months at 6.5% grows to about ${inr(rdQuarterly(5000, 6.5, 36))}. You deposit ₹1,80,000 and earn about ${inr(rdQuarterly(5000, 6.5, 36) - 180000)} in interest.` },
    sections: [
      {
        h2: "Maturity of ₹5,000 a month at 6.5%",
        table: { headers: ["Months", "Deposited", "Maturity value", "Interest earned"], rows: [12, 24, 36, 60, 120].map((m) => [String(m), inr(5000 * m), inr(rdQuarterly(5000, 6.5, m)), inr(rdQuarterly(5000, 6.5, m) - 5000 * m)]) },
        paragraphs: ["Indian banks and the post office normally compound recurring deposits every quarter. This calculator does the same. Your bank may differ by a few rupees because of its own rounding rules."],
      },
      {
        h2: "Why the interest looks smaller than 6.5%",
        paragraphs: [
          "Only the first instalment earns interest for the full 36 months. The last one earns interest for one month. On average, your money is in the account for about half of the term.",
          "This is why ₹1,80,000 placed in a fixed deposit on day one earns about twice as much as the same total paid monthly. An RD is for money you do not have yet, and an FD is for money you already have.",
        ],
      },
      {
        h2: "Points to check with the bank",
        list: [
          "Late instalments usually have a small charge for each ₹100 or ₹1,000 of the deposit.",
          "Closing the RD early normally means a lower rate.",
          "The interest is taxable at your slab rate. The bank may deduct TDS when your yearly interest is above the limit.",
          "Senior citizens often get a higher rate. Enter that rate directly.",
        ],
      },
    ],
    faqs: [
      { q: "Can the interest rate change during the RD?", a: "For a normal bank RD, the rate is fixed on the day you open it. A new rate applies only to new deposits." },
      { q: "Is an RD better than a SIP?", a: "They have different risks. An RD pays a known amount. A mutual fund SIP can earn more or lose money. For a goal within two or three years, a known amount is often more useful." },
    ],
  },
  "remove-duplicate-lines.html": {
    meta: { directAnswer: "The tool keeps the first copy of each line, removes later copies and leaves the order unchanged. Five lines with two repeats become three." },
    sections: [
      {
        h2: "Example with the case option",
        table: { headers: ["Input lines", "Case-sensitive on", "Case-sensitive off"], rows: [["Apple", "Kept", "Kept"], ["apple", "Kept", "Removed"], ["Banana", "Kept", "Kept"], ["Apple", "Removed", "Removed"], ["Banana", "Removed", "Removed"]] },
        paragraphs: ["With the option off, the first spelling is the one that stays. Here that is Apple with a capital A. Turn it off for email addresses and domain names. Leave it on for passwords, product codes and file names."],
      },
      {
        h2: "Why a duplicate was not removed",
        list: [
          "<strong>A space at the end:</strong> \"Apple\" and \"Apple \" are different lines. This is the most common cause in text copied from spreadsheets.",
          "<strong>A tab or a special space:</strong> text from web pages can contain a non-breaking space that looks normal.",
          "<strong>Different punctuation:</strong> one line ends with a comma and the other does not.",
          "<strong>Accents:</strong> é can be stored in two ways that look the same on screen.",
        ],
      },
      {
        h2: "Good to know",
        paragraphs: [
          "Empty lines count as lines. The first one stays and the others are removed, so paragraphs that were separated by blank lines move together. For an article, this is probably not what you want.",
          "The whole line is compared. If you paste rows from a table, two rows with the same email but different names are both kept. To compare one column only, paste that column alone.",
        ],
      },
    ],
    faqs: [
      { q: "How do I do the same in a terminal?", a: "On Linux or macOS, awk '!seen[$0]++' file.txt keeps the first copy and the order. The command sort -u also removes duplicates, but it sorts the lines." },
      { q: "Can I see which lines were removed?", a: "No. The tool shows how many lines were kept and removed. Keep your original text if you need to compare the two lists." },
    ],
  },
  "ring-size-calculator.html": {
    meta: { directAnswer: "An inner circumference of 54 mm is about US size 7, UK size N and Indian size 14. The inner diameter is about 17.2 mm." },
    sections: [
      {
        h2: "Ring size chart in millimetres",
        table: { headers: ["Circumference", "Inner diameter", "US", "UK", "India"], rows: [46.8, 49.3, 51.9, 54.4, 57, 59.5, 62.1, 64.6, 67.2].map(ringRow) },
        paragraphs: ["Charts from different jewellers can differ by half a size, especially for UK letters and Indian numbers. Compare with the chart of the shop before you order."],
      },
      {
        h2: "Two ways to measure at home",
        list: [
          "<strong>From a ring that fits:</strong> measure straight across the inside, edge to edge. Multiply by 3.14 and enter the result. A 17.3 mm diameter gives 54.3 mm.",
          "<strong>From your finger:</strong> wrap a narrow strip of paper around the base of the finger, mark where it overlaps and measure the length. Check that the ring can also pass over the knuckle.",
        ],
        paragraphs: ["String can stretch, so paper is more accurate. An error of 2.5 mm is a full US size."],
      },
      {
        h2: "Small things that change the size",
        paragraphs: [
          "Fingers are smaller in the cold and early in the morning, and larger after exercise or salty food. Measure at the end of a normal day, at room temperature. The same finger on your other hand can differ by half a size.",
          "A band wider than about 6 mm feels tighter. Many people choose half a size more for wide bands.",
        ],
      },
    ],
    faqs: [
      { q: "How should a ring fit?", a: "It should slide over the knuckle with slight resistance and turn a little at the base of the finger. If it leaves a deep mark, it is too small." },
      { q: "Can a ring be resized later?", a: "Plain gold and silver rings can usually change by one or two sizes. Tungsten, titanium and rings with stones all the way around are difficult or impossible to resize." },
    ],
  },
  "rmd-calculator.html": {
    meta: { directAnswer: "RMD = account balance on December 31 of last year ÷ the IRS divisor for your age. At 75 the divisor is 24.6, so a $480,000 balance needs a withdrawal of about $19,512." },
    sections: [
      {
        h2: "Divisors and withdrawals on a $480,000 balance",
        table: { headers: ["Age this year", "Divisor", "RMD", "Share of balance"], rows: [[73, 26.5], [75, 24.6], [80, 20.2], [85, 16], [90, 12.2], [95, 8.9], [100, 6.4]].map(([a, d]) => [String(a), d.toFixed(1), $(480000 / d), `${f(100 / d, 1)}%`]) },
        paragraphs: ["Use the age you reach by December 31 of the year of the withdrawal, not your age on the day you take it."],
      },
      {
        h2: "Deadlines and penalty",
        paragraphs: [
          "RMDs start at age 73. For people born in 1960 or later, they start at 75. You can delay the first withdrawal until April 1 of the next year, but then two withdrawals fall in one tax year. After that, the deadline is December 31 each year.",
          "The penalty for a missed amount is 25% of the shortfall. It can fall to 10% if you correct the mistake in time.",
        ],
      },
      {
        h2: "Which accounts to include",
        list: [
          "<strong>Traditional, SEP and SIMPLE IRAs:</strong> calculate each one, then you may take the total from any of them.",
          "<strong>401(k) plans:</strong> calculate and withdraw from each plan separately.",
          "<strong>Roth IRAs and Roth 401(k)s:</strong> no RMD during the owner's lifetime.",
        ],
      },
    ],
    faqs: [
      { q: "When is this table the wrong one?", a: "If your only beneficiary is a spouse who is more than 10 years younger, a different IRS table gives a smaller RMD. Inherited accounts also follow other rules." },
      { q: "Is the withdrawal taxed?", a: "Usually yes, as ordinary income. People aged 70½ or older can send money directly from an IRA to a charity, which can count toward the RMD and is not taxed within a yearly limit." },
    ],
  },
  "screen-ppi-calculator.html": {
    meta: { directAnswer: "PPI = √(width² + height²) ÷ diagonal in inches. A 24 inch 1920 × 1080 monitor has 91.79 PPI." },
    sections: [
      {
        h2: "PPI of common screens",
        table: {
          headers: ["Screen", "PPI", "Pixel size", "Pixels blend together from about"],
          rows: [["24″ 1920 × 1080", 1920, 1080, 24], ["27″ 1920 × 1080", 1920, 1080, 27], ["27″ 2560 × 1440", 2560, 1440, 27], ["27″ 3840 × 2160", 3840, 2160, 27], ["32″ 3840 × 2160", 3840, 2160, 32], ["15.6″ 1920 × 1080", 1920, 1080, 15.6], ["55″ 3840 × 2160", 3840, 2160, 55]].map(([n, w, h, d]) => { const p = Math.hypot(w, h) / d; return [n, f(p, 2), `${f(25.4 / p, 3)} mm`, `${f(3438 / p)} in`]; }),
        },
        paragraphs: ["The last column assumes normal 20/20 vision, which separates details of about one sixtieth of a degree. At a longer distance, more pixels bring little benefit."],
      },
      {
        h2: "Choosing a monitor",
        paragraphs: [
          "At a desk, most people sit 20 to 30 inches away. Around 90 to 110 PPI gives readable text at 100% scaling. Above about 140 PPI, text is sharper but small, so the system has to scale it to 125% or more.",
          "This explains why 1080p looks good at 24 inches and coarse at 27. The number of pixels is the same, but each one is larger.",
        ],
      },
      {
        h2: "PPI, DPI and CSS pixels",
        list: [
          "<strong>PPI</strong> describes the pixels of a screen.",
          "<strong>DPI</strong> describes the ink dots of a printer. Photos are normally printed at 300 pixels per inch.",
          "<strong>CSS pixels</strong> are a web unit. A phone with a pixel ratio of 3 uses 3 × 3 real pixels for each one.",
        ],
      },
    ],
    faqs: [
      { q: "Where do I find the native resolution?", a: "Use the maker's specification page. If the system uses scaling, browser tools can report a smaller size, and that gives a wrong PPI." },
      { q: "Is the diagonal measured with the frame?", a: "No. Measure only the visible picture, corner to corner. A 15.6 inch laptop is 15.6 inches without the frame." },
    ],
  },
  "seller-net-proceeds-calculator.html": {
    meta: { directAnswer: "Net proceeds = sale price − commission − mortgage payoff − closing costs. A $525,000 sale with 5.5% commission, a $298,000 payoff and $3,500 of costs leaves $194,625." },
    sections: [
      {
        h2: "What the commission rate changes",
        table: { headers: ["Commission", "Amount", "Net to seller"], rows: [4, 5, 5.5, 6].map((c) => [`${c}%`, $(5250 * c), $(525000 - 5250 * c - 301500)]) },
        paragraphs: ["Each half point is $2,625 on this price. Commission is negotiable, and the seller does not have to pay the buyer's agent. It is often agreed as part of the offer."],
      },
      {
        h2: "Costs that sellers forget",
        list: [
          "<strong>Payoff amount:</strong> it is higher than the balance on your statement, because it includes interest up to the closing day. Ask the lender for a payoff quote.",
          "<strong>Transfer tax:</strong> some states and cities charge it to the seller, and it can be thousands of dollars.",
          "<strong>Property tax:</strong> you pay for the part of the year when you owned the home.",
          "<strong>Buyer credits:</strong> repairs or closing help agreed after the inspection reduce your cash.",
          "<strong>Second loans:</strong> a HELOC must be repaid at closing too.",
        ],
        paragraphs: ["Add all of these to the seller closing costs field. The default of $3,500 is only an example and can be too low."],
      },
      {
        h2: "Compare two offers",
        paragraphs: ["The highest price is not always the best offer. An offer of $525,000 with a $10,000 credit to the buyer leaves less than a clean offer of $518,000. Run both through the calculator with their own costs."],
      },
    ],
    faqs: [
      { q: "Will I pay tax on the profit?", a: "Often not. If you owned and lived in the home for two of the last five years, up to $250,000 of gain is free of federal tax, or $500,000 for most couples filing jointly. The gain is not the same as the net proceeds." },
      { q: "When do I receive the money?", a: "Usually on the closing day or within a few business days, by wire or check from the settlement agent. The mortgage is paid first." },
    ],
  },
  "social-security-calculator.html": {
    meta: { directAnswer: "Claiming at 62 pays 70% of the full benefit and waiting until 70 pays 124%, when full retirement age is 67. A $2,400 full benefit becomes $1,680 at 62 or $2,976 at 70." },
    sections: [
      {
        h2: "Benefit at each claiming age",
        table: { headers: ["Age", "Share of full benefit", "Monthly", "Yearly"], rows: [[62, 0.7], [63, 0.75], [64, 0.8], [65, 0.867], [66, 0.933], [67, 1], [68, 1.08], [69, 1.16], [70, 1.24]].map(([a, m]) => [String(a), `${f(m * 100, 1)}%`, $(2400 * m), $(2400 * m * 12)]) },
        paragraphs: ["The table uses a full benefit of $2,400. The percentages are for people born in 1960 or later, whose full retirement age is 67. Benefits do not grow after age 70."],
      },
      {
        h2: "Break-even ages",
        paragraphs: [
          "A person who claims at 62 receives $100,800 before age 67. The person who waits receives $720 more each month and catches up after 140 months, at about 78 years and 8 months.",
          "Between 67 and 70, the break-even point is about 82 years and 6 months. These figures ignore yearly cost-of-living increases, tax and investment returns.",
        ],
      },
      {
        h2: "Reasons the best age differs",
        list: [
          "<strong>Health and family history:</strong> a longer life makes waiting more valuable.",
          "<strong>Work:</strong> before full retirement age, part of the benefit is withheld if your earnings are above a yearly limit.",
          "<strong>Marriage:</strong> a widow or widower can receive the larger of the two benefits, so a delay by the higher earner can protect both.",
        ],
      },
    ],
    faqs: [
      { q: "Where do I find my full benefit?", a: "Create or open your my Social Security account at SSA.gov. The statement shows an estimate at full retirement age based on your real earnings record." },
      { q: "Can I change my mind after I claim?", a: "Once, within 12 months of approval, if you repay everything you received. After full retirement age you can also suspend payments to earn delayed credits until 70." },
    ],
  },
  "student-loan-refinance-calculator.html": {
    meta: { directAnswer: "Refinancing $42,000 from 6.8% to 5.2% over 10 years lowers the payment from $483.34 to $449.59 a month and saves about $4,049 in total." },
    sections: [
      {
        h2: "Savings at different new rates",
        paragraphs: ["The loan is $42,000 at 6.8% with 10 years left. The new loan has the same length."],
        table: { headers: ["New rate", "New payment", "Saved per month", "Saved in 10 years"], rows: [6, 5.5, 5.2, 4.5, 4].map((r) => { const o = pmt(42000, 6.8, 120), n = pmt(42000, r, 120); return [`${r}%`, $(n, 2), $(o - n, 2), $((o - n) * 120)]; }) },
      },
      {
        h2: "A lower payment can cost more",
        paragraphs: [
          `The calculator uses the same number of years for both loans. Lenders often advertise a longer one. At 5.2% over 15 years, the payment falls to ${$(pmt(42000, 5.2, 180), 2)}, but the total interest is ${$(pmt(42000, 5.2, 180) * 180 - 42000)}. The old loan would cost ${$(pmt(42000, 6.8, 120) * 120 - 42000)} in interest.`,
          "Compare total interest, not only the monthly payment. If you choose a longer term for safety, extra payments without a penalty can still shorten it.",
        ],
      },
      {
        h2: "What you give up with federal loans",
        list: [
          "Income-driven repayment, which sets the payment from your income.",
          "Public Service Loan Forgiveness and other forgiveness programs.",
          "Federal deferment and forbearance if you lose your job.",
        ],
        paragraphs: ["A private refinance is permanent. You cannot change the loan back to a federal loan. Private loans do not have these benefits, so refinancing them is a simpler decision."],
      },
    ],
    faqs: [
      { q: "Is a variable rate a good idea?", a: "It can start lower and rise later. It is easier to accept if you plan to repay in two or three years. This calculator assumes that the new rate stays fixed." },
      { q: "Is refinancing the same as federal consolidation?", a: "No. Federal consolidation joins federal loans and uses the average of their rates, rounded up slightly. It keeps federal status but does not lower the rate." },
    ],
  },
  "subnet-calculator.html": {
    meta: { directAnswer: "A /24 network has 256 addresses and 254 usable hosts. For 192.168.1.10/24, the network is 192.168.1.0, the broadcast address is 192.168.1.255 and hosts use .1 to .254." },
    sections: [
      {
        h2: "CIDR prefix table",
        table: { headers: ["Prefix", "Subnet mask", "Addresses", "Usable hosts"], rows: [16, 20, 22, 23, 24, 25, 26, 27, 28, 29, 30].map((p) => { const m = (0xffffffff << (32 - p)) >>> 0; return [`/${p}`, [24, 16, 8, 0].map((s) => (m >>> s) & 255).join("."), f(2 ** (32 - p)), f(2 ** (32 - p) - 2)]; }) },
        paragraphs: ["Each step of one in the prefix halves or doubles the network. Two addresses are not usable for hosts: the first is the network itself and the last is the broadcast address."],
      },
      {
        h2: "Find the network by hand",
        paragraphs: [
          "Take 10.0.5.77/26. The mask ends in 192, so blocks have a size of 256 − 192 = 64. The blocks start at 0, 64, 128 and 192. The number 77 is between 64 and 127, so the network is 10.0.5.64 and the broadcast address is 10.0.5.127.",
          "Two devices can talk directly only if they are in the same block. 10.0.5.60/26 and 10.0.5.77/26 look close, but they need a router between them.",
        ],
      },
      {
        h2: "Special cases",
        list: [
          "<strong>/31:</strong> two addresses, both usable, for links between two routers. The broadcast value in the result does not apply.",
          "<strong>/32:</strong> one single address, often used in firewall rules.",
          "<strong>Cloud networks:</strong> AWS and Azure reserve five addresses in each subnet, so a /24 has 251 for you.",
        ],
      },
    ],
    faqs: [
      { q: "Which ranges are private?", a: "10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. They are not routed on the public internet. 172.32.0.1 is outside the private range, which ends at 172.31.255.255." },
      { q: "Which prefix do I need for 50 devices?", a: "A /26, which has 62 usable addresses. A /27 has only 30. Leave space for growth, because changing a subnet later is a lot of work." },
    ],
  },
  "typing-test.html": {
    meta: { directAnswer: "WPM = words typed ÷ minutes. This test shows 35 words and ends when you finish them or after 60 seconds. Finishing in 42 seconds is 50 WPM." },
    sections: [
      {
        h2: "Your speed from the finishing time",
        table: { headers: ["Time for 35 words", "WPM"], rows: [60, 52.5, 42, 35, 30, 26.25, 21].map((s) => [`${s} seconds`, f(35 / (s / 60))]) },
      },
      {
        h2: "How this score is calculated",
        paragraphs: [
          "The test counts every word you type, right or wrong. Accuracy is separate: it is the share of words that match the text in the same position. If you skip one word, all the following words are counted as wrong, because they move by one place.",
          "Many other tests count five characters, including spaces, as one word. The words here average almost six characters with the space. The same typing would score about 15% higher on such a test, so compare results only from the same site.",
        ],
      },
      {
        h2: "Practice that works",
        list: [
          "Slow down until you reach 97% accuracy or more. Correcting one error takes longer than typing the word carefully.",
          "Keep your first fingers on F and J, where most keyboards have small bumps, and look at the screen.",
          "Practice 10 to 15 minutes a day. Short daily sessions help more than one long session a week.",
          "Note the average of three tests. One result can change a lot because the words are random.",
        ],
      },
    ],
    faqs: [
      { q: "Does the test include punctuation and capital letters?", a: "No. It uses a small set of common lowercase words. Real text with numbers, capitals and punctuation is slower, so expect a lower speed at work." },
      { q: "Why does my speed jump at the start?", a: "The score is calculated from the time so far. In the first seconds, one word changes it a lot. It becomes stable after about 15 seconds." },
    ],
  },
  "uk-to-us-shoe-size.html": {
    meta: { directAnswer: "For men, add about 0.5 to the UK size: UK 8 is US 8.5. For women, add about 2: UK 5 is US 7. Some brands add 1 for men, so check the label." },
    sections: [
      {
        h2: "UK to US chart",
        table: { headers: ["UK", "US women", "US men"], rows: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((u) => [String(u), u > 9 ? "—" : half(u + 2), u < 6 ? "—" : half(u + 0.5)]) },
        paragraphs: ["The table leaves out sizes that are rarely sold for that group. UK adult sizes are the same for men and women, so only the US number changes."],
      },
      {
        h2: "Why brands disagree",
        paragraphs: [
          "Both systems use the same step of one third of an inch, about 8.5 mm. They start counting from different points, and shoe makers place the US start differently. Nike, for example, prints UK 8 and US men's 9 on the same shoe. Adidas prints UK 8 and US men's 8.5.",
          "This tool uses the half-size difference for men. If a brand uses a full size, add another 0.5 to the result.",
        ],
      },
      {
        h2: "Before you order from a US shop",
        list: [
          "Look at a pair you own from the same brand. The label often lists UK, US, EU and CM together.",
          "Check if the page shows men's or women's sizes. Unisex shoes are usually listed in men's sizes.",
          "Read the return rules. Sending shoes back to another country can cost more than the difference in price.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert children's sizes?", a: "Not with this tool. Children's sizes run from 0 to 13 and then start again at 1, so a child's UK 10 and an adult's UK 10 are very different shoes." },
      { q: "Are Indian and Australian sizes the same as UK sizes?", a: "Indian shoes normally use UK sizes. Australian men's sizes also follow the UK, but Australian women's sizes usually follow the US." },
    ],
  },
  "unix-timestamp-converter.html": {
    meta: { directAnswer: "A Unix timestamp is the number of seconds since January 1, 1970 at 00:00:00 UTC. For example, 1700000000 is November 14, 2023 at 22:13:20 UTC." },
    sections: [
      {
        h2: "Timestamps to test your code with",
        table: { headers: ["Timestamp", "Date (UTC)"], rows: [0, 946684800, 1000000000, 1500000000, 1700000000, 2000000000, 2147483647].map((s) => [String(s), iso(s)]) },
        paragraphs: ["The last value is the largest that fits in a signed 32-bit number. Older systems that store time this way fail one second later. This is called the year 2038 problem."],
      },
      {
        h2: "Seconds, milliseconds or more",
        table: { headers: ["Digits today", "Unit", "Common source"], rows: [["10", "Seconds", "Linux, PHP, Python time.time(), JWT"], ["13", "Milliseconds", "JavaScript Date.now(), Java"], ["16", "Microseconds", "PostgreSQL and some analytics exports"], ["19", "Nanoseconds", "Go UnixNano, tracing tools"]] },
        paragraphs: ["The converter detects seconds and milliseconds from the size of the number. For microseconds, delete the last 3 digits first. For nanoseconds, delete the last 6."],
      },
      {
        h2: "Time zone mistakes",
        list: [
          "A timestamp has no time zone. It is the same number everywhere, and only the display changes.",
          "The Local value uses the time zone of your device. The ISO value ends in Z and is always UTC.",
          "The date picker also uses your local zone. Two people in different countries who pick the same clock time get different timestamps.",
        ],
      },
    ],
    faqs: [
      { q: "Can a timestamp be negative?", a: "Yes. Negative numbers are dates before 1970. For example, -86400 is December 31, 1969 at 00:00 UTC." },
      { q: "How do I get the current timestamp in code?", a: "In JavaScript use Math.floor(Date.now() / 1000). In Python use int(time.time()). In a Linux or macOS terminal use date +%s." },
    ],
  },
  "url-encoder.html": {
    meta: { directAnswer: "URL encoding replaces special characters with a percent sign and two hexadecimal digits. A space becomes %20, an ampersand becomes %26 and a plus sign becomes %2B." },
    sections: [
      {
        h2: "Characters that cause problems in links",
        table: { headers: ["Character", "Encoded", "Meaning in a URL if not encoded"], rows: [["Space", "%20", "Breaks the link in many apps"], ["&amp;", "%26", "Starts the next parameter"], ["=", "%3D", "Separates name and value"], ["?", "%3F", "Starts the query"], ["#", "%23", "Starts the page anchor; the server never sees the rest"], ["+", "%2B", "Often read as a space"], ["/", "%2F", "Separates path parts"], ["%", "%25", "Starts an encoded character"], ["é", "%C3%A9", "Not allowed in plain form"]] },
      },
      {
        h2: "Encode the value, not the whole address",
        paragraphs: [
          "This tool encodes everything except letters, digits and - _ . ! ~ * ' ( ). If you paste a full address, the colon and slashes are encoded too and the link stops working. Encode only the value that goes after the equals sign.",
          "For example, the search text Tom &amp; Jerry's café becomes Tom%20%26%20Jerry's%20caf%C3%A9. Without encoding, the server would read only \"Tom \" as the value.",
        ],
      },
      {
        h2: "Decoding notes",
        list: [
          "<strong>Plus signs stay:</strong> HTML forms write a space as +. The decoder does not change it, so replace + with a space yourself for such data.",
          "<strong>%2520 in a link:</strong> the text was encoded twice. Decode it two times.",
          "<strong>Invalid encoding:</strong> the text has a percent sign that is not part of a code, for example 50% off, or the code was cut.",
        ],
      },
    ],
    faqs: [
      { q: "Which JavaScript function matches this tool?", a: "encodeURIComponent and decodeURIComponent. The similar encodeURI leaves characters such as &amp;, ? and / unchanged, so it is only for complete addresses." },
      { q: "Is URL encoding a form of security?", a: "No. Anyone can decode it. Do not put passwords or private data in a link, because links are saved in browser history and server logs." },
    ],
  },
  "va-loan-calculator.html": {
    meta: { directAnswer: `A $400,000 VA loan with no down payment, a 2.15% funding fee and a 6.25% rate costs about ${$(pmt(408600, 6.25, 360), 2)} a month for 30 years. There is no monthly mortgage insurance.` },
    sections: [
      {
        h2: "Funding fee for a home purchase",
        table: { headers: ["Down payment", "First use", "Later use"], rows: [["Less than 5%", "2.15%", "3.3%"], ["5% to less than 10%", "1.5%", "1.5%"], ["10% or more", "1.25%", "1.25%"]] },
        paragraphs: ["The fee field does not change by itself. If you enter a down payment, also type the matching percentage. Confirm the current table at VA.gov."],
      },
      {
        h2: "The fee in this example",
        table: {
          headers: ["Case on a $400,000 home", "Loan with fee", "Monthly payment"],
          rows: [["No down payment, first use", 400000, 2.15], ["No down payment, later use", 400000, 3.3], ["5% down ($20,000)", 380000, 1.5], ["10% down ($40,000)", 360000, 1.25], ["No down payment, exempt from the fee", 400000, 0]].map(([n, l, p]) => { const t = l * (1 + p / 100); return [n, $(t), $(pmt(t, 6.25, 360), 2)]; }),
        },
        paragraphs: ["The result is principal and interest only. Add property tax, homeowners insurance and any HOA fee to find the real monthly cost."],
      },
      {
        h2: "Who does not pay the fee",
        list: [
          "Veterans who receive VA compensation for a service-connected disability.",
          "Surviving spouses who receive Dependency and Indemnity Compensation.",
          "Active-duty members who have received a Purple Heart, with proof before closing.",
        ],
        paragraphs: ["If you qualify, set the fee to 0. If you are waiting for a disability decision, ask the lender about a refund. It may be possible when the effective date is before the closing."],
      },
    ],
    faqs: [
      { q: "Is there a maximum VA loan?", a: "With full entitlement, the VA sets no loan limit. The lender still decides how much you can borrow from your income, debts and credit." },
      { q: "Do I need a certificate?", a: "Yes, a Certificate of Eligibility. You can request it at VA.gov, or many lenders can get it for you online. You must also plan to live in the home." },
    ],
  },
};
