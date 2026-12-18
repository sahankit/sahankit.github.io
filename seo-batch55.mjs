/** SEO for batch 55 — India money tools (term cover, card EMI, LAP, PO MIS, KVP, crypto tax, stock average). */

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const inr2 = (n) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const lakhCr = (n) => {
  const a = Math.abs(n);
  if (a >= 1e7) return "₹" + (n / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " crore";
  if (a >= 1e5) return "₹" + (n / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 2 }) + " lakh";
  return inr(n);
};
const emiOf = (P, r, n) => (r > 0 ? (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : P / n);

/* ---------- Term insurance (same HLV formula as the tool) ---------- */
function hlv(C, g, d, n) {
  if (Math.abs(d - g) < 1e-9) return (C * n) / (1 + d);
  return (C * (1 - Math.pow((1 + g) / (1 + d), n))) / (d - g);
}
const termRows = [25, 30, 35, 40, 45].map((age) => {
  const n = 60 - age;
  const v = hlv(600000, 0.05, 0.06, n);
  const needs = v + 3000000 + 2500000;
  const rec = Math.ceil((needs - 5000000 - 1000000) / 2500000) * 2500000;
  return [String(age), `${n} years`, lakhCr(v), lakhCr(needs), lakhCr(rec)];
});
const termEx = (() => {
  const v = hlv(600000, 0.05, 0.06, 30);
  const needs = v + 3000000 + 2500000;
  const gap = needs - 6000000;
  return { v, needs, gap, rec: Math.ceil(gap / 2500000) * 2500000 };
})();

/* ---------- Credit card EMI (same schedule logic as the tool) ---------- */
function cardCost(P, rate, n, feePct, gst) {
  const r = rate / 1200;
  const emi = emiOf(P, r, n);
  let bal = P, ti = 0;
  for (let m = 1; m <= n; m++) {
    const i = bal * r;
    ti += i;
    bal -= emi - i;
  }
  const tg = ti * gst;
  const fee = (P * feePct) / 100;
  const extra = ti + tg + fee + fee * gst;
  return { emi, ti, tg, fee, feeG: fee * gst, extra, pct: (extra / P) * 100 };
}
const cardRows = [3, 6, 9, 12].map((n) => {
  const c = cardCost(50000, 16, n, 1, 0.18);
  return [`${n} months`, inr2(c.emi), inr2(c.ti), inr2(c.tg), inr2(c.fee + c.feeG), inr2(c.extra), c.pct.toFixed(2) + "%"];
});
const card6 = cardCost(50000, 16, 6, 1, 0.18);

/* ---------- LAP ---------- */
const lapRows = [5, 7, 10, 12, 15].map((y) => {
  const e = emiOf(1000000, 9.5 / 1200, y * 12);
  return [`${y} years`, inr(e), lakhCr(e * y * 12 - 1000000), lakhCr(e * y * 12)];
});
const lapEx = (() => {
  const loan = 5000000, r = 9.5 / 1200, n = 120;
  const e = emiOf(loan, r, n);
  const maxEmi = 150000 * 0.5;
  return { e, ti: e * n - loan, incCap: maxEmi / emiOf(1, r, n), maxEmi };
})();

/* ---------- PO MIS ---------- */
const misRows = [100000, 300000, 500000, 900000, 1500000].map((d) => {
  const m = (d * 7.4) / 1200;
  return [lakhCr(d) + (d === 1500000 ? " (joint)" : ""), inr(m), inr(m * 12), inr(m * 60)];
});

/* ---------- KVP ---------- */
const kvpRows = [];
for (let y = 1; y * 12 < 115; y++) {
  const v = 100000 * Math.pow(1.075, y);
  kvpRows.push([`Year ${y}`, inr(v), inr(v - 100000)]);
}
kvpRows.push(["Maturity (115 months)", inr(200000), inr(100000)]);
const kvpDoubling = [6.9, 7.0, 7.2, 7.5, 7.7].map((r) => {
  const y = Math.log(2) / Math.log(1 + r / 100);
  return [r.toFixed(1) + "%", y.toFixed(2) + " years", Math.round(y * 12) + " months", (72 / r).toFixed(2) + " years"];
});

/* ---------- Crypto tax ---------- */
const cryptoRows = [
  [500000, 300000],
  [100000, 40000],
  [1000000, 1200000],
  [2500000, 1000000],
].map(([s, c]) => {
  const g = s - c;
  const tax = Math.max(0, g) * 0.3 * 1.04;
  const tds = s * 0.01;
  return [inr(s), inr(c), g < 0 ? "Loss " + inr(-g) : inr(g), inr(tax), inr(tds), tax - tds >= 0 ? inr(tax - tds) : "Excess TDS " + inr(tds - tax)];
});

/* ---------- Stock average ---------- */
const stockTarget = [480, 460, 450, 440, 420].map((t) => {
  const q = (100 * (500 - t)) / (t - 400);
  const buy = Math.ceil(q - 1e-9);
  return [inr(t), String(buy), inr(buy * 400), inr2((100 * 500 + buy * 400) / (100 + buy))];
});

export const batch55PageSeo = {
  "term-insurance-calculator.html": {
    metaTitle: "Term Insurance Calculator — How Much Cover Do I Need?",
    metaDescription:
      "Work out how much term insurance you need using Human Life Value, the 10–15× income rule, loans and goals, minus existing cover. Free India calculator.",
    keywords:
      "term insurance calculator, how much term insurance do i need, human life value calculator, life insurance cover calculator india, term plan cover calculator, hlv calculator",
    sitemapPriority: "0.9",
    ogLocale: "en_IN",
    directAnswer:
      "Most families need term cover of roughly 10–15 times annual income plus outstanding loans. A more precise figure is the Human Life Value — the present value of what you spend on your family until retirement — plus loans and goals, minus existing cover and savings.",
    related: [
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/home-loan-calculator/", label: "Home loan calculator" },
      { href: "/emergency-fund-calculator/", label: "Emergency fund calculator" },
      { href: "/retirement-calculator/", label: "Retirement calculator" },
    ],
    sections: [
      {
        h2: "How the cover is calculated",
        paragraphs: [
          "<strong>Human Life Value (HLV)</strong> = present value of the yearly amount your family depends on you for, growing each year, until your retirement age. With yearly contribution C, growth g, discount rate d and n working years left: HLV = C × [1 − ((1+g)/(1+d))<sup>n</sup>] ÷ (d − g). The discount rate is the return the family could safely earn on the payout (for example in a debt fund or FD); when growth and discount rates are equal, the formula becomes C × n ÷ (1 + d).",
          "<strong>Total need</strong> = HLV + outstanding loans + future goals (children’s education, marriage) in today’s money. <strong>Recommended new cover</strong> = total need − existing life cover − savings the family could use, rounded up to the next ₹25 lakh because insurers sell cover in round slabs.",
          `Worked example: a 30-year-old earning ₹12 lakh a year spends ₹6 lakh on the family, expects 5% yearly growth and assumes a 6% discount rate to retirement at 60. HLV ≈ ${lakhCr(termEx.v)}. Adding a ₹30 lakh home loan and ₹25 lakh of goals gives ${lakhCr(termEx.needs)}. Subtracting ₹50 lakh of existing cover and ₹10 lakh of savings leaves a gap of ${lakhCr(termEx.gap)}, so a new policy of ${lakhCr(termEx.rec)} closes it. The 10–15× income rule gives ₹1.5–2.1 crore including the loan — a useful sanity check.`,
        ],
      },
      {
        h2: "Cover needed by age (same inputs, retiring at 60)",
        paragraphs: [
          "The table keeps the worked-example inputs (₹6 lakh a year for the family, 5% growth, 6% discount, ₹30 lakh loans, ₹25 lakh goals, ₹50 lakh existing cover, ₹10 lakh savings) and changes only your current age. Younger buyers need more cover because more earning years are at stake — but they also pay much lower premiums for it.",
        ],
        table: {
          headers: ["Age", "Years to 60", "Human Life Value", "Total need", "New cover (rounded)"],
          rows: termRows,
        },
      },
      {
        h2: "Riders, buying early and claim settlement ratio",
        list: [
          "<strong>Buy early:</strong> premiums are fixed at the age you buy, so a policy bought at 28 costs far less every year than the same cover bought at 38, and health conditions found later may raise premiums or limit cover.",
          "<strong>Policy term:</strong> choose a term that runs until you retire or until the last loan and goal is paid — usually to age 60–65. Cover to 85 or 99 mostly adds cost.",
          "<strong>Useful riders:</strong> accidental death benefit (extra payout on accidental death), critical illness (lump sum on diagnosis of listed illnesses), waiver of premium (future premiums waived on disability or critical illness). Each adds premium; buy only what fills a real gap.",
          "<strong>Claim settlement ratio:</strong> the share of death claims an insurer paid out of claims received in a year. Look at it over several years and alongside the amount-settled ratio, but your own full and honest disclosure (health, smoking, income, other policies) matters more for your claim than a few percentage points of difference.",
          "<strong>Tax:</strong> the Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026 and section numbers changed. If you choose the old tax regime, term premiums count toward the old regime’s ₹1.5 lakh investment deduction (80C under the 1961 Act); the new regime gives no deduction for premiums. The death benefit paid to your nominee is generally tax-free.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much term insurance do I need?",
        a: "A common rule is 10–15 times your annual income plus outstanding loans. A better estimate is the Human Life Value of your contribution to the family until retirement, plus loans and goals, minus existing cover and savings — which is what this calculator does.",
      },
      {
        q: "Is ₹1 crore term insurance enough?",
        a: "It is enough for many people earning up to about ₹7–8 lakh a year with no large loans. With a home loan, young children or higher income, the need is often ₹1.5–3 crore. Run your own numbers above.",
      },
      {
        q: "What is Human Life Value in term insurance?",
        a: "HLV is the present value of the income your family would lose if you died today — the money you would have spent on them each year until retirement, adjusted for growth and discounted to today.",
      },
      {
        q: "Should I count my employer’s group life cover?",
        a: "Count it as existing cover only if you are confident you will stay employed there; group cover usually ends when you leave the job. Many planners ignore it and buy a personal term plan for the full need.",
      },
      {
        q: "Till what age should term insurance cover me?",
        a: "Until your dependants no longer rely on your income and your loans are repaid — typically age 60 to 65. Choosing cover to 85 or 99 raises the premium a lot for little benefit.",
      },
      {
        q: "Is term insurance premium tax deductible?",
        a: "Only under the old tax regime, within its ₹1.5 lakh investment deduction (80C under the 1961 Act; renumbered in the Income-tax Act, 2025). The new regime gives no deduction for life insurance premiums.",
      },
    ],
  },

  "credit-card-emi-calculator.html": {
    metaTitle: "Credit Card EMI Calculator — Interest, GST & Fee",
    metaDescription:
      "Calculate credit card EMI, total interest, 18% GST on monthly interest and processing fee, and the true extra cost of converting a purchase to EMI.",
    keywords:
      "credit card emi calculator, credit card emi interest calculator, credit card emi conversion calculator, emi on credit card calculator, credit card emi gst, credit card emi charges",
    sitemapPriority: "0.9",
    ogLocale: "en_IN",
    directAnswer: `Credit card EMI uses the reducing-balance formula EMI = P × r × (1+r)^n ÷ ((1+r)^n − 1) with r = annual rate ÷ 12. On top of interest you pay 18% GST on each month’s interest and on the processing fee — ₹50,000 at 16% for 6 months costs about ${inr(card6.extra)} extra in all.`,
    related: [
      { href: "/credit-card-no-cost-emi-calculator/", label: "No-cost EMI calculator" },
      { href: "/emi-calculator/", label: "EMI calculator" },
      { href: "/credit-card-payoff-calculator/", label: "Credit card payoff calculator" },
      { href: "/personal-loan-calculator/", label: "Personal loan calculator" },
    ],
    sections: [
      {
        h2: "How credit card EMI is calculated",
        paragraphs: [
          "When you convert a purchase into EMIs, the bank treats it as a small loan at a monthly reducing-balance rate. The EMI is EMI = P × r × (1 + r)<sup>n</sup> ÷ ((1 + r)<sup>n</sup> − 1), where P is the amount, r the annual rate ÷ 12 ÷ 100 and n the number of months. Each month’s interest is the outstanding balance × r; the rest of the EMI repays principal.",
          "Two extra costs are easy to miss. First, <strong>GST at 18%</strong> is charged on the interest part of every instalment, so your statement shows EMI + GST. Second, most banks charge a one-time <strong>processing fee</strong> — often around 1% of the amount or a flat ₹99–₹299 — plus 18% GST on it.",
          `Worked example: ₹50,000 at 16% for 6 months gives an EMI of ${inr2(card6.emi)}. Interest over 6 months is ${inr2(card6.ti)}, GST on it ${inr2(card6.tg)}, and a 1% fee with GST ${inr2(card6.fee + card6.feeG)}. Total extra cost: ${inr2(card6.extra)}, or ${card6.pct.toFixed(2)}% of the purchase.`,
        ],
      },
      {
        h2: "EMI on ₹50,000 at 16% (1% fee, 18% GST)",
        table: {
          headers: ["Tenure", "EMI", "Interest", "GST on interest", "Fee + GST", "Total extra", "Extra %"],
          rows: cardRows,
        },
        paragraphs: [
          "Longer tenures lower the EMI but raise the total cost almost in proportion. Interest rates on card EMIs vary by bank and card — some offers are 13–15%, others above 20% — so enter the rate shown on your EMI conversion screen.",
        ],
      },
      {
        h2: "Card EMI vs no-cost EMI vs paying in full",
        list: [
          "<strong>Pay in full by the due date:</strong> no interest at all thanks to the interest-free period. Best if your cash flow allows it.",
          "<strong>No-cost EMI:</strong> the merchant gives an upfront discount equal to the interest, but you still pay GST on the interest and often a processing fee. Check the real cost with the <a href=\"/credit-card-no-cost-emi-calculator/\">no-cost EMI calculator</a>.",
          "<strong>Regular card EMI:</strong> costs interest + GST + fee, but is far cheaper than carrying a revolving balance, which typically costs 36–45% a year.",
          "<strong>Pitfalls:</strong> the full purchase amount blocks your credit limit and is released only as you repay; foreclosing early usually costs a fee (often 2–3% of the outstanding) plus GST; missing an EMI triggers late fees and revolving interest.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is credit card EMI interest calculated?",
        a: "On a monthly reducing balance: each month’s interest = outstanding principal × annual rate ÷ 12. The EMI stays fixed while the interest part shrinks and the principal part grows.",
      },
      {
        q: "Is GST charged on credit card EMI?",
        a: "Yes. 18% GST is charged on the interest component of each EMI and on the processing fee. It is not charged on the principal you repay.",
      },
      {
        q: "Is it good to convert a credit card bill into EMI?",
        a: "It is better than revolving the balance at 36–45% a year, but costlier than paying in full. Use it for a large purchase you genuinely cannot pay off within the interest-free period.",
      },
      {
        q: "Can I close a credit card EMI early?",
        a: "Usually yes, by paying the outstanding principal plus a foreclosure charge (commonly 2–3% plus GST). Interest for the remaining months is not charged.",
      },
      {
        q: "Does credit card EMI affect my credit score?",
        a: "Paying EMIs on time does not hurt and can help. But the converted amount stays blocked on your card limit, which can raise your credit utilisation until it is repaid.",
      },
    ],
  },

  "loan-against-property-calculator.html": {
    metaTitle: "Loan Against Property Calculator — LAP EMI & Eligibility",
    metaDescription:
      "Calculate loan against property EMI, total interest and eligibility by LTV (50–70% of property value) and by income (FOIR). Free LAP calculator, India.",
    keywords:
      "loan against property calculator, lap emi calculator, loan against property eligibility calculator, mortgage loan calculator india, loan against property interest rate, lap calculator",
    sitemapPriority: "0.9",
    ogLocale: "en_IN",
    directAnswer:
      "You can usually borrow the lower of two limits: 50–70% of the property’s market value (LTV) and the loan your income supports when all EMIs stay within about 50% of monthly income (FOIR). EMI follows the standard reducing-balance formula over up to 15 years.",
    related: [
      { href: "/home-loan-calculator/", label: "Home loan calculator" },
      { href: "/emi-calculator/", label: "EMI calculator" },
      { href: "/home-loan-eligibility-calculator/", label: "Home loan eligibility" },
      { href: "/business-loan-calculator/", label: "Business loan calculator" },
    ],
    sections: [
      {
        h2: "How LAP eligibility and EMI are worked out",
        paragraphs: [
          "<strong>LTV limit:</strong> lenders value the property and lend a percentage of it. Residential property commonly gets 60–70%, commercial property 50–60%, and the percentage often falls for larger loans. Loan by LTV = property value × LTV%.",
          "<strong>Income limit:</strong> lenders cap your total EMIs at a share of net monthly income (FOIR, often 50–60%, sometimes higher for high incomes). Maximum new EMI = income × FOIR − existing EMIs; the maximum loan is that EMI divided by the EMI per rupee for the rate and tenure.",
          `Worked example: a ₹1 crore property at 60% LTV allows ₹60 lakh. A borrower earning ₹1.5 lakh a month with no other EMIs can pay up to ${inr(lapEx.maxEmi)} at 50% FOIR, which supports about ${lakhCr(lapEx.incCap)} over 10 years at 9.5%. A ₹50 lakh loan costs an EMI of ${inr(lapEx.e)} and ${lakhCr(lapEx.ti)} in total interest.`,
        ],
      },
      {
        h2: "EMI per ₹10 lakh of LAP at 9.5%",
        table: {
          headers: ["Tenure", "EMI", "Total interest", "Total repayment"],
          rows: lapRows,
        },
        paragraphs: [
          "Multiply by your loan in lakhs ÷ 10 for a quick estimate. Rates depend on the lender, property type, your credit score and whether you are salaried or self-employed; most LAPs are floating-rate and linked to an external benchmark or the lender’s own rate.",
        ],
      },
      {
        h2: "LAP vs home loan vs personal loan",
        list: [
          "<strong>Home loan:</strong> only for buying or building a home; usually the lowest rate and the longest tenure (up to 30 years).",
          "<strong>Loan against property:</strong> any legal purpose — business, education, medical, wedding, debt consolidation — at rates usually between home-loan and personal-loan levels. Your property is mortgaged and can be sold by the lender if you default.",
          "<strong>Personal loan:</strong> unsecured and quick, but costlier and usually capped at a few years and a smaller amount.",
          "<strong>Documents typically needed:</strong> KYC, income proof (salary slips and Form 16, or ITRs and financials for the self-employed), bank statements, the property’s title chain, approved plan, latest tax receipts and an encumbrance certificate. Expect processing, legal and valuation fees.",
          "<strong>Tax:</strong> interest on LAP has no special deduction of its own. It may be deductible only when the money is used for business (as a business expense) or to buy or build a house (under home-loan interest rules). Keep end-use records and check with a tax adviser.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much loan can I get against my property?",
        a: "Usually 50–70% of the market value assessed by the lender, but never more than your income supports at its FOIR limit. This calculator shows both limits and the smaller one.",
      },
      {
        q: "What is the maximum tenure for a loan against property?",
        a: "Many lenders offer up to 15 years, and some go longer for salaried borrowers. The loan normally has to end before you reach the lender’s retirement or maximum age.",
      },
      {
        q: "Is loan against property cheaper than a personal loan?",
        a: "Usually yes, because it is secured by property. The trade-off is longer processing, legal and valuation costs, and the risk of losing the property if you default.",
      },
      {
        q: "Can I get a loan against a property that has a home loan?",
        a: "Some lenders offer a top-up or a LAP after transferring the existing loan, but you cannot usually mortgage the same property to two lenders. The outstanding loan reduces how much more you can borrow.",
      },
      {
        q: "Is interest on loan against property tax deductible?",
        a: "Only depending on how you use the money — for example as a business expense or under home-loan interest rules if used to buy or build a house. There is no general deduction for LAP interest.",
      },
    ],
  },

  "post-office-mis-calculator.html": {
    metaTitle: "Post Office MIS Calculator 2026 — Monthly Income Scheme",
    metaDescription:
      "Post Office Monthly Income Scheme calculator: monthly interest on ₹9 lakh single or ₹15 lakh joint at 7.4%, 5-year total, early closure penalty and tax.",
    keywords:
      "post office mis calculator, post office monthly income scheme calculator, pomis calculator, mis interest rate 2026, post office monthly income scheme 9 lakh, mis calculator joint account",
    sitemapPriority: "0.9",
    ogLocale: "en_IN",
    directAnswer:
      "Monthly income = deposit × annual rate ÷ 12. At 7.4%, a ₹9 lakh single-account deposit pays ₹5,550 a month and a ₹15 lakh joint deposit ₹9,250 a month for 5 years, after which the full deposit is returned.",
    related: [
      { href: "/scss-calculator/", label: "Senior Citizens Savings Scheme" },
      { href: "/fd-calculator/", label: "FD calculator" },
      { href: "/nsc-calculator/", label: "NSC calculator" },
      { href: "/kvp-calculator/", label: "KVP calculator" },
    ],
    sections: [
      {
        h2: "How Post Office MIS interest works",
        paragraphs: [
          "You deposit a lump sum once. Interest is calculated at the rate fixed on the day you open the account, stays the same for all 5 years, and is paid every month — usually into a post office savings account, from where it can be moved to a bank or a recurring deposit. Formula: monthly interest = deposit × rate ÷ 12 ÷ 100. Total interest over the term = monthly interest × 60. The principal itself does not grow; it is returned at maturity.",
          "Limits: minimum ₹1,000 and multiples of ₹1,000; maximum ₹9 lakh in a single account and ₹15 lakh in a joint account (up to three adults, with each holder’s share counted equally). One person’s total across all MIS accounts, including their share in joint accounts, cannot exceed ₹9 lakh. Accounts can also be opened for a minor aged 10 or above, or by a guardian.",
          "The government reviews small-savings rates every quarter. The 7.4% default here has applied since April 2023 — check India Post for the current quarter’s rate before you invest.",
        ],
      },
      {
        h2: "Monthly income at 7.4%",
        table: {
          headers: ["Deposit", "Monthly interest", "Per year", "Over 5 years"],
          rows: misRows,
        },
      },
      {
        h2: "Premature closure, tax and safety",
        list: [
          "<strong>Before 1 year:</strong> closure is not allowed.",
          "<strong>Between 1 and 3 years:</strong> 2% of the deposit is deducted from the principal returned.",
          "<strong>After 3 years but before 5:</strong> 1% of the deposit is deducted.",
          "<strong>Tax:</strong> MIS interest is fully taxable at your slab rate, and there is no tax deduction for the deposit. The post office does not deduct TDS on MIS interest, so add it to your income when you file and pay advance tax if needed.",
          "<strong>Safety:</strong> MIS is a government small-savings scheme run by India Post, so the deposit is backed by the Government of India rather than by deposit insurance.",
          "<strong>Pitfall:</strong> monthly interest left idle in a savings account earns very little. Many investors pair MIS with a post office RD to reinvest each month’s payout.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the monthly income for ₹9 lakh in Post Office MIS?",
        a: "At 7.4% a year, ₹9,00,000 × 7.4% ÷ 12 = ₹5,550 a month, or ₹3,33,000 over 5 years. The ₹9 lakh is returned at maturity.",
      },
      {
        q: "What is the maximum limit in Post Office MIS?",
        a: "₹9 lakh in a single account and ₹15 lakh in a joint account. An individual’s total across all MIS accounts (including joint shares) is capped at ₹9 lakh.",
      },
      {
        q: "Is Post Office MIS interest taxable?",
        a: "Yes, it is added to your income and taxed at your slab rate. No TDS is deducted by the post office, so you must declare it yourself.",
      },
      {
        q: "Can I withdraw Post Office MIS before 5 years?",
        a: "Yes, after 1 year. A 2% deduction applies if you close between 1 and 3 years, and 1% if you close after 3 years but before maturity.",
      },
      {
        q: "Which is better, Post Office MIS or SCSS?",
        a: "If you are 60 or older, SCSS usually pays a higher rate and pays quarterly. MIS suits younger investors who want a fixed monthly payout. Compare both with current rates.",
      },
      {
        q: "What happens to MIS after 5 years?",
        a: "The account matures and the deposit is paid back. You can open a fresh MIS account at the rate then applicable if you want the monthly income to continue.",
      },
    ],
  },

  "kvp-calculator.html": {
    metaTitle: "KVP Calculator 2026 — Kisan Vikas Patra Maturity Value",
    metaDescription:
      "Kisan Vikas Patra calculator: at 7.5% compounded yearly your money doubles in 115 months. See maturity value, yearly growth, early encashment and tax.",
    keywords:
      "kvp calculator, kisan vikas patra calculator, kvp interest rate 2026, kvp maturity calculator, kisan vikas patra 115 months, post office kvp calculator",
    sitemapPriority: "0.9",
    ogLocale: "en_IN",
    directAnswer:
      "Kisan Vikas Patra doubles your investment: at 7.5% a year compounded annually, ₹1 lakh becomes ₹2 lakh in 115 months (9 years 7 months). Doubling time in years = ln 2 ÷ ln(1 + rate).",
    related: [
      { href: "/nsc-calculator/", label: "NSC calculator" },
      { href: "/ppf-calculator/", label: "PPF calculator" },
      { href: "/fd-calculator/", label: "FD calculator" },
      { href: "/post-office-mis-calculator/", label: "Post Office MIS" },
    ],
    sections: [
      {
        h2: "How KVP maturity is calculated",
        paragraphs: [
          "KVP compounds interest once a year and is designed so the amount exactly doubles at maturity. The maturity period is set from the interest rate: years to double = ln 2 ÷ ln(1 + r). At 7.5%, that is 0.6931 ÷ 0.0723 = 9.58 years ≈ 115 months, matching the official doubling period. Check: 1.075<sup>115/12</sup> ≈ 2.00.",
          "Because the rate is fixed on the day you buy the certificate, later rate changes do not affect it. If the government changes the rate, new certificates get a new doubling period (a higher rate means a shorter period).",
          "Investment rules: minimum ₹1,000, then any amount in multiples of ₹100, with no upper limit. Single, joint (up to three adults) and minor accounts are allowed. KVP can be transferred to another person in certain cases and can be pledged as security for a loan. For deposits above ₹50,000, PAN is required, and large investments need proof of income source under anti-money-laundering rules.",
        ],
      },
      {
        h2: "Year-by-year value of ₹1 lakh at 7.5%",
        table: {
          headers: ["Time", "Value", "Interest so far"],
          rows: kvpRows,
        },
      },
      {
        h2: "Doubling period at different rates",
        paragraphs: [
          "The rule of 72 (72 ÷ rate) gives a quick estimate; the exact formula is shown alongside.",
        ],
        table: {
          headers: ["Rate", "Exact doubling time", "In months", "Rule of 72"],
          rows: kvpDoubling,
        },
      },
      {
        h2: "Early encashment and tax",
        list: [
          "<strong>Lock-in:</strong> KVP can be encashed after 2 years 6 months from the date of issue. Earlier closure is allowed only on the death of a holder, by court order, or on forfeiture by a pledgee.",
          "<strong>Encashment value:</strong> the post office pays according to a published table for each period held; this calculator’s 2.5-year value is an annual-compounding estimate.",
          "<strong>Tax:</strong> KVP interest is taxable at your slab rate. You can declare it every year as it accrues, or in full in the year of maturity — accrual spreads the tax and avoids one large hit. There is no tax deduction for investing in KVP and no TDS on maturity.",
          "<strong>KVP vs NSC vs FD:</strong> NSC has a 5-year term and qualifies for the old regime’s investment deduction; FDs offer flexible tenures but bank FD rates vary; KVP suits someone who wants a sovereign-backed sum to double with no reinvestment decisions.",
        ],
      },
    ],
    faqs: [
      {
        q: "In how many months does KVP double?",
        a: "At the 7.5% rate, KVP doubles in 115 months (9 years 7 months). The period changes when the government changes the KVP rate.",
      },
      {
        q: "What is the maturity value of ₹1 lakh in KVP?",
        a: "₹2,00,000 after 115 months at 7.5% — your ₹1 lakh plus ₹1 lakh of interest.",
      },
      {
        q: "Is KVP interest taxable?",
        a: "Yes. KVP interest is taxable at your slab rate, either each year on accrual or in the year of maturity. There is no tax deduction for the investment.",
      },
      {
        q: "Can I withdraw KVP before maturity?",
        a: "Yes, after 2 years and 6 months, at the value in the post office encashment table. Earlier withdrawal is allowed only in special cases such as the death of the holder.",
      },
      {
        q: "Is there a maximum limit for KVP?",
        a: "No. The minimum is ₹1,000 in multiples of ₹100, with no upper limit, though PAN and income-source documents are needed for larger amounts.",
      },
    ],
  },

  "crypto-tax-calculator.html": {
    metaTitle: "Crypto Tax Calculator India — 30% Tax + 1% TDS on VDA",
    metaDescription:
      "Calculate tax on crypto gains in India: 30% plus 4% cess on virtual digital assets, 1% TDS on sale value, and why fees and losses aren’t deductible.",
    keywords:
      "crypto tax calculator india, crypto tax india, vda tax calculator, bitcoin tax india, 30 percent crypto tax calculator, 1 percent tds crypto, cryptocurrency tax calculator india",
    sitemapPriority: "0.9",
    ogLocale: "en_IN",
    directAnswer:
      "In India, profit on selling crypto (a virtual digital asset) is taxed at a flat 30% plus 4% cess — 31.2% of the gain — whatever your income slab. Only the purchase cost is deductible, losses cannot be set off or carried forward, and 1% TDS on the sale value is credited against the final tax.",
    related: [
      { href: "/capital-gains-tax-calculator/", label: "Capital gains tax calculator" },
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/stock-average-calculator/", label: "Stock average calculator" },
      { href: "/advance-tax-calculator/", label: "Advance tax calculator" },
    ],
    sections: [
      {
        h2: "How crypto is taxed in India",
        paragraphs: [
          "Budget 2022 created a separate regime for virtual digital assets — cryptocurrencies, NFTs and similar tokens. Income from transferring them is taxed at a flat <strong>30%</strong>, plus 4% health and education cess, regardless of your slab or how long you held the asset. There is no distinction between short- and long-term gains and no indexation or holding-period benefit.",
          "<strong>Taxable gain = sale value − cost of acquisition.</strong> Nothing else is deductible: exchange trading fees, network or gas fees, transfer charges and internet or hardware costs are ignored. If you sell at a loss, the tax on that transfer is zero, but the loss cannot reduce your salary, business income, capital gains or even gains on another coin, and it cannot be carried forward.",
          "A <strong>1% TDS</strong> is deducted on the sale consideration of transfers above the yearly threshold (Indian exchanges deduct it automatically). It shows in your Form 26AS / AIS and is adjusted against your final tax; any excess is refunded when you file. Gains are reported in the VDA schedule of your income-tax return, and advance tax applies if your total liability crosses the threshold.",
        ],
      },
      {
        h2: "Worked examples (30% + 4% cess, 1% TDS)",
        table: {
          headers: ["Sale value", "Cost", "Gain", "Tax payable", "TDS (1%)", "Balance after TDS"],
          rows: cryptoRows,
        },
        paragraphs: [
          "Example 1: you bought crypto for ₹3 lakh and sold it for ₹5 lakh. Gain ₹2 lakh; tax ₹60,000 + ₹2,400 cess = ₹62,400. The exchange deducted ₹5,000 TDS, so ₹57,400 remains to pay. In the loss example (sold ₹10 lakh, cost ₹12 lakh) no tax is due, but the ₹10,000 TDS is still deducted and can be claimed back as a refund in your return.",
        ],
      },
      {
        h2: "Common mistakes and points to note",
        list: [
          "<strong>Offsetting losses:</strong> a loss on one coin cannot reduce the gain on another, even in the same year. Each profitable transfer is taxed on its own.",
          "<strong>Crypto-to-crypto swaps:</strong> swapping one token for another is a transfer, so a gain on the token you give up is taxable and TDS rules can apply.",
          "<strong>Gifts and airdrops:</strong> crypto received as a gift above the gift-tax limits (from non-relatives) can be taxed in the recipient’s hands; later sale is then taxed at 30%.",
          "<strong>Surcharge:</strong> if your total income exceeds ₹50 lakh, a surcharge may apply on top of the 30% tax. This calculator flags it but does not compute it.",
          "<strong>Records:</strong> keep exchange statements with dates, quantities and INR values for every buy and sell — you need the cost of acquisition for each transfer.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much tax do I pay on crypto profit in India?",
        a: "A flat 30% of the gain plus 4% cess, i.e. 31.2%, regardless of your income slab. A surcharge may also apply if your total income is above ₹50 lakh.",
      },
      {
        q: "Can I set off crypto losses against gains?",
        a: "No. Losses from virtual digital assets cannot be set off against any other income, including gains from other crypto, and cannot be carried forward to later years.",
      },
      {
        q: "Are exchange and gas fees deductible from crypto gains?",
        a: "No. Only the cost of acquisition is deductible. Trading fees, gas fees and transfer charges are not.",
      },
      {
        q: "What is the 1% TDS on crypto?",
        a: "Exchanges or buyers deduct 1% of the sale value on transfers above the yearly threshold. It is not an extra tax — it is credited against your final tax, and any excess is refunded when you file your return.",
      },
      {
        q: "Do I pay tax if I hold crypto and don’t sell?",
        a: "No tax arises just from holding or price changes. Tax applies when you sell, swap or otherwise transfer the asset.",
      },
      {
        q: "Is crypto taxed when I only lose money?",
        a: "No tax is due on a loss-making transfer, but 1% TDS may still be deducted on the sale value; you can claim it back as a refund.",
      },
    ],
  },

  "stock-average-calculator.html": {
    metaTitle: "Stock Average Calculator — Average Down Share Price",
    metaDescription:
      "Calculate your average share price across purchases, profit or loss at today’s price, and how many shares to buy to reach a target average price.",
    keywords:
      "stock average calculator, share average calculator, average down calculator, stock average price calculator, average cost calculator shares, how many shares to buy to average down",
    sitemapPriority: "0.9",
    directAnswer:
      "Average share price = total amount invested ÷ total shares bought. To reach a target average by buying at price P, buy Q × (current average − target) ÷ (target − P) more shares, where Q is your current quantity.",
    related: [
      { href: "/brokerage-calculator/", label: "Brokerage calculator" },
      { href: "/capital-gains-tax-calculator/", label: "Capital gains tax calculator" },
      { href: "/cagr-calculator/", label: "CAGR calculator" },
      { href: "/mutual-fund-returns-calculator/", label: "Mutual fund returns calculator" },
    ],
    sections: [
      {
        h2: "How the average price is calculated",
        paragraphs: [
          "The average price is a weighted average, not a simple average of prices. Multiply each purchase’s quantity by its price, add those amounts, and divide by the total quantity. Example: 100 shares at ₹500 (₹50,000) and 50 shares at ₹400 (₹20,000) cost ₹70,000 for 150 shares, so the average is ₹466.67 — not ₹450, which a simple average of the two prices would suggest.",
          "Your average price is also your break-even price before costs. Profit or loss = (current price − average price) × total shares. Brokerage, STT, exchange charges, GST and stamp duty slightly raise your true cost per share; add them to the purchase amount if you want an exact figure.",
        ],
      },
      {
        h2: "Shares needed to reach a target average",
        paragraphs: [
          "If you hold Q shares at average A and can buy more at price P, the quantity needed to bring the average down (or up) to a target T is Q × (A − T) ÷ (T − P). The target must lie between P and A: you can never average below the price you are buying at. The table uses 100 shares at an average of ₹500 and a new buy price of ₹400.",
        ],
        table: {
          headers: ["Target average", "Shares to buy", "Money needed", "New average"],
          rows: stockTarget,
        },
      },
      {
        h2: "Averaging down: when it helps and when it hurts",
        list: [
          "<strong>Diminishing effect:</strong> each step closer to the buy price needs much more money — moving from ₹500 to ₹420 in the table above needs 400 more shares, four times the original holding.",
          "<strong>Check the reason for the fall:</strong> averaging works when the business is sound and the price fall is temporary; it deepens losses if the fall reflects real damage to the company.",
          "<strong>Position size:</strong> averaging down raises your exposure to one stock. Set a maximum allocation before you start.",
          "<strong>Averaging up:</strong> buying more as a stock rises raises your average but adds to a position that is working; the same formula applies with a target above your current average.",
          "<strong>Tax:</strong> in India, the exchange tracks your purchases first-in, first-out (FIFO) for capital gains, so your tax cost per share can differ from the blended average shown here.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I calculate the average price of a stock?",
        a: "Add up quantity × price for every purchase and divide by the total number of shares. Example: 100 at ₹500 and 50 at ₹400 = ₹70,000 ÷ 150 = ₹466.67.",
      },
      {
        q: "How many shares should I buy to average down?",
        a: "Use Q × (A − T) ÷ (T − P): current quantity Q, current average A, target average T and new buy price P. For 100 shares at ₹500, buying at ₹400 to reach ₹450 needs 100 more shares.",
      },
      {
        q: "Is averaging down a good strategy?",
        a: "Only for fundamentally strong stocks whose price fall is temporary. For a deteriorating business it increases a losing position, so limit how much you add.",
      },
      {
        q: "Does brokerage change my average price?",
        a: "Yes, slightly. Add brokerage and other charges to each purchase amount to get your true average cost and break-even price.",
      },
      {
        q: "Does selling some shares change my average buy price?",
        a: "Not under the simple weighted-average method this calculator uses — selling reduces quantity but the average of what remains stays the same. For tax, Indian brokers use FIFO, so the shares treated as sold are your oldest ones.",
      },
    ],
  },
};
