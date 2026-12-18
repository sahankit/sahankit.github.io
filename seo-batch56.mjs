/** SEO for batch 56 — HELOC, life insurance need (DIME), dividend yield (US). */

const usd = (n, d = 0) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

const pmt = (p, r, n) => (n <= 0 ? 0 : r ? (p * r) / (1 - Math.pow(1 + r, -n)) : p / n);

/* ---------- HELOC ---------- */
const HELOC_BAL = 200000;
const helocLine = (v, c) => Math.max(0, (v * c) / 100 - HELOC_BAL);
const helocLimitRows = [300000, 400000, 500000, 600000, 700000, 800000].map((v) => [
  usd(v),
  usd(helocLine(v, 80)),
  usd(helocLine(v, 85)),
  usd(helocLine(v, 90)),
]);
const HELOC_RATE = 8;
const helocPaymentRows = [25000, 50000, 100000, 150000].map((amt) => {
  const r = HELOC_RATE / 100 / 12;
  const io = amt * r;
  const rp = pmt(amt, r, 240);
  const totalInt = io * 120 + (rp * 240 - amt);
  return [usd(amt), usd(io, 2), usd(rp, 2), "+" + usd(rp - io, 2), usd(totalInt)];
});

/* ---------- Life insurance (DIME) ---------- */
const dimeNeed = (income) => 15000 + 15000 + income * 10 + 250000 + 2 * 100000;
const lifeRows = [50000, 75000, 100000, 150000].map((inc) => [
  usd(inc),
  usd(dimeNeed(inc)),
  `${usd(inc * 10)}–${usd(inc * 12)}`,
  (dimeNeed(inc) / inc).toFixed(1) + "×",
]);

/* ---------- Dividends ---------- */
const divIncomeRows = [10000, 50000, 100000].map((amt) => [
  usd(amt),
  ...[2, 3, 4, 5].map((y) => `${usd((amt * y) / 100)} (${usd((amt * y) / 100 / 12)}/mo)`),
]);
function dripProject(invest, yieldPct, growthPct, years, drip) {
  const price = 50;
  let shares = invest / price;
  let d = (price * yieldPct) / 100;
  for (let k = 0; k < years; k++) {
    const paid = shares * d;
    if (drip) shares += paid / price;
    d *= 1 + growthPct / 100;
  }
  return shares * d;
}
const dripRows = [5, 10, 15, 20].map((yr) => [
  `${yr} years`,
  usd(dripProject(10000, 4, 5, yr, false)),
  usd(dripProject(10000, 4, 5, yr, true)),
]);

export const batch56PageSeo = {
  "heloc-calculator.html": {
    metaTitle: "HELOC Calculator — Credit Line, Payments & Payment Shock",
    metaDescription:
      "Free HELOC calculator: see your maximum home equity line from home value, mortgage and CLTV, plus interest-only draw payments and the repayment jump.",
    keywords:
      "heloc calculator, home equity line of credit calculator, heloc payment calculator, how much heloc can i get, heloc interest only calculator, heloc vs home equity loan, cltv calculator",
    sitemapPriority: "0.9",
    directAnswer:
      "Your maximum HELOC is home value × the lender's maximum combined loan-to-value (usually 80%–90%) minus your mortgage balance. A $500,000 home with a $300,000 mortgage at 85% CLTV supports a $125,000 line; drawing $50,000 at 8% costs about $333 a month interest-only.",
    related: [
      { href: "/refinance-calculator/", label: "Refinance calculator" },
      { href: "/loan-to-value-calculator/", label: "Loan-to-value (LTV) calculator" },
      { href: "/mortgage-calculator/", label: "Mortgage calculator (PITI)" },
      { href: "/amortization-calculator/", label: "Amortization schedule" },
    ],
    sections: [
      {
        h2: "How much HELOC can I get? Credit line by home value",
        paragraphs: [
          "Lenders cap the total of every loan secured by your home, your first mortgage plus the new line, at a <strong>combined loan-to-value (CLTV)</strong> limit. The formula is <strong>maximum HELOC = home value × CLTV − mortgage balance</strong>. Most banks and credit unions stop at 80% or 85% CLTV; a few go to 90% for borrowers with strong credit. Your appraised value, not the price you paid or an online estimate, sets the starting number.",
          `The table assumes a ${usd(HELOC_BAL)} mortgage balance. Notice how the line grows by $80,000–$90,000 for each extra $100,000 of value, and how a smaller home can leave little or nothing to borrow.`,
        ],
        table: {
          headers: ["Home value", "80% CLTV", "85% CLTV", "90% CLTV"],
          rows: helocLimitRows,
        },
      },
      {
        h2: "HELOC payments: the draw period and the payment shock",
        paragraphs: [
          "A typical HELOC has a <strong>10-year draw period</strong>, when you can borrow, repay and borrow again and often owe only interest, followed by a <strong>20-year repayment period</strong>, when the line closes and the balance is paid off with principal and interest. Interest-only payment = balance × rate ÷ 12. When the draw period ends, the same balance has to be repaid over fewer years, so the payment jumps. Lenders call this <strong>payment shock</strong>, and it catches many borrowers off guard.",
          `The table uses a ${HELOC_RATE}% rate held constant for 30 years: interest-only for 10 years, then amortized over 20. Total interest counts both periods.`,
        ],
        table: {
          headers: ["Balance drawn", "Interest-only payment", "Repayment payment", "Payment jump", "Total interest"],
          rows: helocPaymentRows,
        },
      },
      {
        h2: "HELOC vs home equity loan vs cash-out refinance",
        list: [
          "<strong>HELOC:</strong> a revolving line with a variable rate. You pay interest only on what you draw, which suits ongoing or uncertain costs such as a renovation paid in stages, tuition each semester or an emergency reserve. Closing costs are often low, but some lenders charge annual fees or an early-closure fee.",
          "<strong>Home equity loan:</strong> a lump sum at a fixed rate with a fixed payment from day one. It suits a single known expense and protects you from rising rates, but you pay interest on the full amount immediately.",
          "<strong>Cash-out refinance:</strong> replaces your first mortgage with a larger one and pays you the difference. It can make sense when current mortgage rates are at or below your existing rate. If your current mortgage rate is low, refinancing it away to borrow a small amount usually costs more than a HELOC or home equity loan.",
        ],
      },
      {
        h2: "Variable-rate risk and HELOC tax rules",
        paragraphs: [
          "Most HELOC rates are the <strong>prime rate plus a margin</strong> set by your credit score and CLTV, and they reset when prime moves. Every 1 percentage point increase adds balance × 1% ÷ 12 to the interest-only payment, about $42 a month on $50,000. Check the rate cap in your agreement, ask whether part of the balance can be locked at a fixed rate, and run this calculator at a rate 2–3 points higher to see if the payment still fits your budget.",
          "On taxes, HELOC interest is deductible only when the money buys, builds or substantially improves the home that secures it, within mortgage-interest limits, and only if you itemize. Interest on money used for a car, a vacation or paying off credit cards is not deductible. Keep receipts for improvement spending and confirm your situation with a tax professional.",
          "Remember that the line is secured by your house: missed payments can lead to foreclosure, and a lender can freeze or reduce an unused line if home values fall or your finances change.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is the maximum HELOC amount calculated?",
        a: "Multiply your home's appraised value by the lender's maximum combined loan-to-value, usually 80% to 90%, then subtract what you owe on your mortgage. A $500,000 home at 85% CLTV with a $300,000 balance gives $500,000 × 0.85 − $300,000 = $125,000.",
      },
      {
        q: "What is the monthly payment on a $50,000 HELOC?",
        a: "At 8%, interest-only payments during the draw period are $50,000 × 0.08 ÷ 12 = $333.33 a month. If the balance is then repaid over 20 years at the same rate, the payment rises to about $418.22 a month.",
      },
      {
        q: "Is a HELOC a good idea right now?",
        a: "It can be when you need flexible access to money, have a low-rate first mortgage you do not want to refinance, and can afford the payment if the rate rises. It is a poor fit for everyday spending or if a payment increase would strain your budget, because the line is secured by your home.",
      },
      {
        q: "What credit score do you need for a HELOC?",
        a: "Many lenders look for a score in the high 600s or above, with the best rates and highest CLTV limits reserved for scores in the 700s and up. They also check your debt-to-income ratio, income documentation and the appraisal.",
      },
      {
        q: "What happens when the HELOC draw period ends?",
        a: "You can no longer borrow, and payments switch from interest-only to principal plus interest over the repayment period, often 20 years. The jump can be 25% or more of the interest-only payment. Some borrowers refinance into a new HELOC or a home equity loan before the draw period ends.",
      },
      {
        q: "Is HELOC interest tax deductible?",
        a: "Only when the money is used to buy, build or substantially improve the home that secures the line, within mortgage-interest limits, and only if you itemize deductions. Interest on money used for other purposes is not deductible.",
      },
    ],
  },

  "life-insurance-calculator.html": {
    metaTitle: "Life Insurance Calculator — How Much Do I Need? (DIME)",
    metaDescription:
      "How much life insurance do you need? Free calculator using the DIME method (debt, income, mortgage, education), the 10–12× income rule and term length.",
    keywords:
      "life insurance calculator, how much life insurance do i need, dime method life insurance, term life insurance calculator, life insurance needs calculator, how much term life insurance",
    sitemapPriority: "0.9",
    directAnswer:
      "Most families need life insurance worth roughly 10 to 12 times annual income. The DIME method is more precise: add debts and final expenses, income × years to replace, the mortgage balance and children's education costs, then subtract existing coverage and savings.",
    related: [
      { href: "/net-worth-calculator/", label: "Net worth calculator" },
      { href: "/emergency-fund-calculator/", label: "Emergency fund calculator" },
      { href: "/retirement-calculator/", label: "Retirement calculator" },
      { href: "/mortgage-calculator/", label: "Mortgage calculator" },
    ],
    sections: [
      {
        h2: "The DIME method, step by step",
        paragraphs: [
          "DIME is a simple checklist of what your family would have to pay for if your income stopped. Add the four parts, then subtract money that would already be there.",
        ],
        list: [
          "<strong>D — Debts:</strong> car loans, student loans, credit cards and personal loans, plus final expenses such as a funeral, uncovered medical bills and estate costs.",
          "<strong>I — Income:</strong> your annual income × the number of years your family would need it. Many people choose the years until the youngest child is independent; others replace income until a spouse reaches retirement.",
          "<strong>M — Mortgage:</strong> the payoff balance, so your family can stay in the home without the payment.",
          "<strong>E — Education:</strong> expected college or training costs for each child.",
          "<strong>Subtract:</strong> group life insurance through work, individual policies you already own, and savings or investments your family could realistically spend. Retirement accounts may be left out if your spouse will need them later.",
        ],
        ordered: false,
      },
      {
        h2: "DIME estimate vs the 10–12× income rule",
        paragraphs: [
          "The income-multiple rule is quick but ignores your actual mortgage and number of children. The table applies DIME to a family with a $250,000 mortgage, $15,000 of other debts, $15,000 of final expenses, two children at $100,000 each, and 10 years of income to replace, with no existing coverage.",
        ],
        table: {
          headers: ["Annual income", "DIME need", "10–12× income rule", "DIME as multiple of income"],
          rows: lifeRows,
        },
      },
      {
        h2: "Term vs whole life insurance",
        paragraphs: [
          "<strong>Term life</strong> covers a set period, commonly 10, 15, 20, 25 or 30 years, and pays only if you die during the term. Because most policies never pay a claim, premiums are far lower for the same death benefit. It fits needs that end: a mortgage, children growing up, income your family relies on.",
          "<strong>Whole life</strong> and other permanent policies last for life and build cash value, but premiums for the same death benefit are often many times higher. They can suit lifelong needs such as a dependent with special needs, estate liquidity or business succession. For most households the question is how much coverage the budget can afford, and term usually buys the most protection per dollar.",
          "Life insurance death benefits are generally received free of federal income tax by beneficiaries, which is why the DIME figure does not need to be grossed up for tax.",
        ],
      },
      {
        h2: "How insurers price coverage, laddering, and stay-at-home parents",
        paragraphs: [
          "Premiums depend mainly on <strong>age</strong>, <strong>health</strong> (medical history, blood pressure, cholesterol, build), <strong>tobacco or nicotine use</strong>, sex, family history, dangerous jobs or hobbies, the coverage amount and the term length. Buying younger and healthier locks in a lower rate for the whole term, and smokers commonly pay two to three times as much as non-smokers.",
          "<strong>Laddering</strong> means buying two or three term policies with different lengths instead of one large policy, for example a 30-year policy for long-term income and a 20-year policy that ends when the youngest finishes school. Coverage then falls as your needs fall, and total premiums are usually lower than one big long policy.",
          "A <strong>stay-at-home parent</strong> has no paycheck but would be expensive to replace: childcare, transport, cooking and household management. Enter the yearly cost of paying for those services as the income figure so the calculator values that role too.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much life insurance do I need?",
        a: "A common starting point is 10 to 12 times your annual income. The DIME method gives a more personal number: debts and final expenses, plus income × years to replace, plus your mortgage, plus education costs, minus existing coverage and savings.",
      },
      {
        q: "Is 10 times salary enough life insurance?",
        a: "It is often close for a family with a moderate mortgage and one or two children, but it can be too little if you have a large mortgage, several children or a long time until they are independent, and too much if your debts are small and your savings large. Run the DIME numbers to check.",
      },
      {
        q: "How long should my term life insurance last?",
        a: "Long enough to cover your biggest obligations: usually until your youngest child is about 22 or your mortgage is paid off, whichever is later. If that is 18 years, a 20-year term is a typical choice.",
      },
      {
        q: "Should I count life insurance from work?",
        a: "Yes, subtract it, but be aware it usually ends when you leave the job and is often only one or two times salary. Many people treat it as a bonus and buy enough individual coverage to stand on its own.",
      },
      {
        q: "Do stay-at-home parents need life insurance?",
        a: "Usually yes. Replacing childcare, transport and household work can cost tens of thousands of dollars a year. Use that replacement cost as the income figure in the calculator.",
      },
      {
        q: "Is a life insurance payout taxable?",
        a: "Death benefits paid to a beneficiary are generally not subject to federal income tax. Interest paid on a delayed payout and some estate situations can be taxable, so confirm large or complex cases with a tax professional.",
      },
    ],
  },

  "dividend-yield-calculator.html": {
    metaTitle: "Dividend Yield Calculator — Income, Yield on Cost & DRIP",
    metaDescription:
      "Free dividend yield calculator: annual and monthly dividend income, yield on cost, payout ratio and a DRIP projection with dividend growth over time.",
    keywords:
      "dividend yield calculator, dividend calculator, dividend income calculator, yield on cost calculator, drip calculator, dividend reinvestment calculator, monthly dividend calculator, payout ratio",
    sitemapPriority: "0.9",
    directAnswer:
      "Dividend yield = annual dividend per share ÷ share price × 100. A $50 stock paying $0.50 a quarter ($2.00 a year) yields 4%; 200 shares earn $400 a year, about $33.33 a month.",
    related: [
      { href: "/compound-interest/", label: "Compound interest calculator" },
      { href: "/investment-calculator/", label: "Investment calculator" },
      { href: "/capital-gains-tax-calculator/", label: "Capital gains tax calculator" },
      { href: "/roth-ira-calculator/", label: "Roth IRA calculator" },
    ],
    sections: [
      {
        h2: "Dividend income by amount invested and yield",
        paragraphs: [
          "Annual income = amount invested × dividend yield. The table shows yearly income, with the monthly equivalent in brackets, before taxes. To reach $1,000 a month at a 4% yield you need about $300,000 invested; at 3% it takes $400,000.",
        ],
        table: {
          headers: ["Invested", "2% yield", "3% yield", "4% yield", "5% yield"],
          rows: divIncomeRows,
        },
      },
      {
        h2: "What is a good dividend yield, and what is a yield trap?",
        paragraphs: [
          "There is no single good yield. The broad US large-cap market has yielded well under 2% in recent years, established dividend payers often yield 2%–4%, and utilities, REITs and some energy companies commonly pay more. A yield far above similar companies usually means the share price has fallen because investors expect a cut.",
          "That is a <strong>yield trap</strong>: the yield looks high only because the price dropped, and when the dividend is reduced you lose income and capital. Warning signs include a <strong>payout ratio</strong> (dividends ÷ earnings per share) above roughly 80% for an ordinary company, falling earnings or free cash flow, rising debt, and a dividend that has not grown in years. REITs and partnerships are judged on funds from operations or distributable cash flow instead of EPS, so their payout ratios on earnings look high by design.",
          "<strong>Yield on cost</strong> compares today's dividend with the price you paid. If you bought at $40 and the dividend is now $2.00, your yield on cost is 5% even though new buyers at $50 get 4%. It measures how your income has grown, not what the stock offers today.",
        ],
      },
      {
        h2: "Dividend reinvestment (DRIP): income growth over time",
        paragraphs: [
          "With a DRIP, each dividend buys more shares, which then pay their own dividends. The table starts with $10,000 at a 4% yield, the dividend per share growing 5% a year, and a constant share price so only the dividend effect is shown. Figures are the annual income after each period, before tax.",
        ],
        table: {
          headers: ["After", "Annual income, dividends taken as cash", "Annual income with DRIP"],
          rows: dripRows,
        },
      },
      {
        h2: "How US dividends are taxed, and the ex-dividend date",
        list: [
          "<strong>Qualified dividends</strong> are taxed at the long-term capital gains rates of 0%, 15% or 20%, depending on your taxable income. Most dividends from US companies and many foreign companies qualify.",
          "<strong>Holding-period rule:</strong> you must hold the shares for more than 60 days during the 121-day period that begins 60 days before the ex-dividend date. Shares bought just before the ex-date and sold soon after produce ordinary dividends.",
          "<strong>Ordinary (non-qualified) dividends</strong>, including most REIT dividends and money market fund payouts, are taxed at your regular income tax rate. Higher earners may also owe the 3.8% net investment income tax.",
          "Dividends inside a Roth IRA, traditional IRA or 401(k) are not taxed when paid, which makes those accounts a natural home for high-yield holdings.",
          "<strong>Ex-dividend date:</strong> you must own the shares before this date to receive the next dividend. With US trades now settling in one business day, the ex-date is usually the same day as the record date. The share price typically drops by about the dividend amount on the ex-date, so buying just before it is not free money.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do you calculate dividend yield?",
        a: "Divide the annual dividend per share by the current share price and multiply by 100. If a company pays $0.50 a quarter, the annual dividend is $2.00; at a $50 share price the yield is $2.00 ÷ $50 × 100 = 4%.",
      },
      {
        q: "How much do I need to invest to make $1,000 a month in dividends?",
        a: "Divide the $12,000 annual target by the yield. At 4% you need $300,000; at 3% you need $400,000; at 5% you need $240,000, before taxes.",
      },
      {
        q: "What is a good dividend yield?",
        a: "For established companies, 2% to 4% is common and often sustainable. Yields well above similar stocks, such as 8% or more, deserve a closer look at earnings, cash flow and the payout ratio because they can signal a coming dividend cut.",
      },
      {
        q: "What is the difference between dividend yield and yield on cost?",
        a: "Dividend yield uses today's share price and shows what a new buyer earns. Yield on cost uses the price you originally paid and shows the income return on your own investment, which rises as the dividend grows.",
      },
      {
        q: "Are dividends taxed?",
        a: "Yes, in taxable accounts. Qualified dividends are taxed at 0%, 15% or 20% if you meet the holding-period rule; ordinary dividends are taxed at your regular income tax rate. Dividends in IRAs and 401(k) plans are not taxed when paid.",
      },
      {
        q: "Do I get the dividend if I sell on the ex-dividend date?",
        a: "Yes. If you owned the shares before the ex-dividend date, you receive the dividend even if you sell on or after the ex-date. If you buy on the ex-date or later, the seller gets it.",
      },
      {
        q: "Is it better to reinvest dividends?",
        a: "If you do not need the income now, reinvesting buys more shares and compounds your future income, as the DRIP table shows. Reinvested dividends are still taxable in a taxable account in the year they are paid.",
      },
    ],
  },
};
