/**
 * In-depth guide content for India money pages that had only a short tool and template text.
 *
 * Same shape as seo-money-depth.mjs, merged by build-site.mjs with withMoneyDepth. Titles are left
 * alone on purpose: a changed title needs a new translation, and copies without a translated title
 * are noindex. Every table is computed here with the formula the page's calculator uses.
 */
import { calcRegime } from "./india-tax-calc.mjs";
import { INDIA_INCOME_TAX_FY } from "./india-tax-fy.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const fv = (p, r, y) => p * Math.pow(1 + r / 100, y);
const emi = (P, rate, n) => {
  const r = rate / 1200;
  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
};
/** Same loop as the SWP calculator: growth first, then the withdrawal, for up to 600 months. */
export function swpMonths(corpus, wd, rate) {
  let bal = corpus;
  let m = 0;
  while (bal > wd && m < 600) {
    bal = bal * (1 + rate / 1200) - wd;
    m += 1;
  }
  return m;
}
const swpLabel = (m) => (m >= 600 ? "50 years or more" : `${(m / 12).toFixed(1)} years`);
const ltcg = (gain) => Math.max(0, gain - 125000) * 0.125;
const newTax = (gross) => calcRegime(gross, "new").total;

export const indiaPageDepth = {
  "lumpsum-investment-calculator.html": {
    meta: {
      directAnswer: `A lumpsum grows by compounding: future value = amount × (1 + annual return)^years. ₹1 lakh at 12% a year becomes about ${inr(fv(100000, 12, 10))} in 10 years, before tax and without any guarantee.`,
    },
    sections: [
      {
        h2: "What ₹1 lakh grows to",
        paragraphs: ["Each figure assumes the same return every year. Real equity returns swing widely, so read a row as a range of outcomes rather than a forecast."],
        table: {
          headers: ["Years", "At 8%", "At 10%", "At 12%"],
          rows: [5, 10, 15, 20].map((y) => [`${y} years`, ...[8, 10, 12].map((r) => inr(fv(100000, r, y)))]),
        },
      },
      {
        h2: "Lumpsum or SIP?",
        paragraphs: [
          "A lumpsum puts all your money to work from the first day, so it usually ends higher when markets rise steadily. The risk is timing: a sharp fall soon after you invest hits the whole amount. A SIP spreads purchases over many months, which softens a bad start but leaves later instalments less time to grow.",
          "If you receive a bonus or a maturity payment and are nervous about timing, a common middle route is to park it in a liquid fund and move a fixed sum into an equity fund every month through a systematic transfer plan.",
        ],
      },
      {
        h2: "Inflation and tax",
        paragraphs: [
          `${inr(fv(100000, 12, 10))} in 10 years does not buy what it buys today. With 6% inflation it is worth about ${inr(fv(100000, 12, 10) / Math.pow(1.06, 10))} in today's money. To see growth after inflation directly, enter a return about 6 points lower.`,
          `If the money is in equity funds held for more than 12 months, gains above ₹1.25 lakh in a year are taxed at 12.5% plus cess. Selling the whole investment in this example gives a gain of ${inr(fv(100000, 12, 10) - 100000)}, so about ${inr(ltcg(fv(100000, 12, 10) - 100000) * 1.04)} of tax if you have no other equity gains that year.`,
        ],
      },
    ],
    faqs: [
      { q: "Is the lumpsum return guaranteed?", a: "No. The calculator applies one steady rate. Market-linked investments can return more, less, or lose money. Only products with a fixed rate, such as a bank FD, pay a known amount." },
      { q: "What return should I enter?", a: "Use the actual rate for fixed-income products. For equity funds, try a low, middle and high case, such as 8%, 10% and 12%, and plan around the low one." },
    ],
  },

  "section-80c-calculator.html": {
    meta: {
      directAnswer: "You can deduct up to ₹1.5 lakh a year in total for investments such as EPF, PPF, ELSS and life insurance, and only in the old tax regime. Under the Income-tax Act, 2025, which applies from 1 April 2026, the old section 80C is section 123.",
    },
    sections: [
      {
        h2: "What counts toward the ₹1.5 lakh limit",
        list: [
          "<strong>Provident fund:</strong> your own EPF and VPF contributions, and PPF deposits. Your employer's EPF share does not count.",
          "<strong>ELSS mutual funds:</strong> each instalment is locked in for three years.",
          "<strong>Small savings:</strong> NSC, Sukanya Samriddhi, the Senior Citizens Savings Scheme and five-year tax-saver deposits.",
          "<strong>Life insurance premiums:</strong> for yourself, your spouse and your children, subject to a cap linked to the sum assured.",
          "<strong>Home loan principal:</strong> the principal part of the EMI, plus stamp duty and registration in the year you pay them.",
          "<strong>Tuition fees:</strong> for up to two children in full-time education in India.",
        ],
        paragraphs: ["Start with EPF. It is deducted from your salary whether you plan for it or not, and many salaried people find that it uses up most of the limit."],
      },
      {
        h2: "How much tax ₹1.5 lakh saves",
        paragraphs: ["The saving depends on your highest old-regime slab. These figures include the 4% cess and assume the full deduction falls inside one slab:"],
        table: {
          headers: ["Highest slab", "Tax saved on ₹1,50,000"],
          rows: [["5%*", inr(150000 * 0.05 * 1.04)], ["20%", inr(150000 * 0.2 * 1.04)], ["30%", inr(150000 * 0.3 * 1.04)]],
        },
      },
      {
        h2: "Check your tax regime first",
        paragraphs: [
          "*If your old-regime taxable income is ₹5 lakh or less, the rebate already reduces your tax to zero, so the deduction may save nothing.",
          "The new tax regime is the default and does not allow this deduction. Investing only to save tax makes no difference there. Compare both regimes before you lock money away: with few other deductions, the new regime is often cheaper even after giving up the full ₹1.5 lakh.",
          "Example: ₹60,000 of EPF, ₹50,000 of PPF and a ₹25,000 insurance premium add up to ₹1,35,000. That leaves ₹15,000 of room. Anything invested beyond that earns its normal return but no further deduction.",
        ],
      },
    ],
    faqs: [
      { q: "Can I claim 80C in the new tax regime?", a: "No. The ₹1.5 lakh deduction is available only in the old regime." },
      { q: "Is the NPS ₹50,000 deduction part of this limit?", a: "No. The extra ₹50,000 for your own NPS contribution is separate from the ₹1.5 lakh limit and is also available only in the old regime." },
      { q: "Has section 80C been renumbered?", a: "Yes. Under the Income-tax Act, 2025 it is section 123 from 1 April 2026. Returns for earlier years still refer to section 80C." },
    ],
  },

  "swp-calculator.html": {
    meta: {
      directAnswer: `A systematic withdrawal plan pays a fixed amount from your fund every month while the rest stays invested. ₹50 lakh earning 8% a year with ₹40,000 withdrawn monthly lasts about ${swpLabel(swpMonths(5000000, 40000, 8))}.`,
    },
    sections: [
      {
        h2: "How long ₹50 lakh lasts",
        table: {
          headers: ["Monthly withdrawal", "At 6%", "At 8%", "At 10%"],
          rows: [30000, 40000, 50000, 60000].map((w) => [inr(w), ...[6, 8, 10].map((r) => swpLabel(swpMonths(5000000, w, r)))]),
        },
        paragraphs: [`The break-even point is the corpus × annual return ÷ 12. At 8% that is ${inr((5000000 * 0.08) / 12)} a month on ₹50 lakh. Withdraw less and the corpus grows; withdraw more and it runs down.`],
      },
      {
        h2: "Why the order of returns matters",
        paragraphs: [
          "The calculator uses the same return every month. Markets do not. A steep fall in the first few years forces you to sell more units at low prices, and the corpus can run out years earlier than this estimate even if the long-run average is the same.",
          "Two habits reduce that risk: keep two or three years of withdrawals in a liquid or short-term debt fund, and pause increases after a bad year. Test your plan with a return 2 to 3 points below what you expect.",
        ],
      },
      {
        h2: "Inflation and tax",
        paragraphs: [
          `The withdrawal here stays fixed, but prices do not. At 6% inflation, ₹40,000 in 10 years buys what ${inr(40000 / Math.pow(1.06, 10))} buys today.`,
          "Each withdrawal sells units, and only the gain part is taxed, not the whole payment. For equity funds, gains on units held over 12 months are taxed at 12.5% above ₹1.25 lakh a year, and gains on units held for less are taxed at 20%. Units are sold first-in, first-out.",
        ],
      },
    ],
    faqs: [
      { q: "What is a safe SWP withdrawal rate?", a: "There is no guaranteed safe rate. A lower yearly withdrawal, around 4% to 5% of the starting corpus, leaves more room for inflation and weak markets than 8% to 10%. Test several rates in the calculator." },
      { q: "Is SWP better than fund dividends?", a: "SWP lets you choose the amount and taxes only the gain in each withdrawal. Dividends are decided by the fund house and are fully taxed at your slab rate." },
    ],
  },

  "professional-tax-calculator.html": {
    meta: {
      metaDescription: "Monthly and yearly professional tax for Karnataka, Maharashtra, Telangana and Andhra Pradesh, with current slabs, February rules and examples.",
      directAnswer: "Professional tax is a small state tax on salaries, capped at ₹2,500 a year. In Karnataka, salaries of ₹25,000 a month or more pay ₹200 a month and ₹300 in February; lower salaries pay nothing.",
    },
    sections: [
      {
        h2: "Slabs used in this calculator",
        table: {
          headers: ["State", "Monthly salary", "Tax per month"],
          rows: [
            ["Karnataka", "Below ₹25,000", "Nil"],
            ["Karnataka", "₹25,000 and above", "₹200 (₹300 in February)"],
            ["Maharashtra (men)", "Up to ₹7,500", "Nil"],
            ["Maharashtra (men)", "₹7,501 to ₹10,000", "₹175"],
            ["Maharashtra (men)", "Above ₹10,000", "₹200 (₹300 in February)"],
            ["Maharashtra (women)", "Up to ₹25,000", "Nil"],
            ["Maharashtra (women)", "Above ₹25,000", "₹200 (₹300 in February)"],
            ["Telangana, Andhra Pradesh", "Up to ₹15,000", "Nil"],
            ["Telangana, Andhra Pradesh", "₹15,001 to ₹20,000", "₹150"],
            ["Telangana, Andhra Pradesh", "Above ₹20,000", "₹200"],
          ],
        },
        paragraphs: ["Other states that charge professional tax have their own slabs, and some collect it half-yearly. States change these amounts by notification, so confirm the current slab with your payroll team or the state's commercial tax website."],
      },
      {
        h2: "Why February is different",
        paragraphs: ["The Constitution caps professional tax at ₹2,500 per person per year. Eleven months at ₹200 is ₹2,200, so states that want the full ₹2,500 collect ₹300 in the last month of deduction. If your February salary is ₹100 lower, this is usually why."],
      },
      {
        h2: "Income tax treatment",
        paragraphs: [
          "In the old regime, professional tax you actually paid during the year is deducted from your salary income. The new regime does not allow it. At the 30% slab, deducting ₹2,500 saves about ₹780 including cess.",
          "Your employer deducts the tax and deposits it. Self-employed professionals in these states register and pay it themselves. Several states and union territories, including Delhi, Haryana and Uttar Pradesh, do not charge it.",
        ],
      },
    ],
    faqs: [
      { q: "What is the maximum professional tax in India?", a: "₹2,500 per person per year, under Article 276 of the Constitution. No state can charge more." },
      { q: "Which state's rule applies if I work remotely?", a: "Employers normally follow the state of the office you are attached to for payroll. Practice varies for fully remote staff, so ask your payroll team." },
    ],
  },

  "leave-encashment-calculator.html": {
    meta: {
      directAnswer: "Leave encashment is commonly your monthly basic pay ÷ 30 × unused leave days. For private-sector employees it is tax-exempt up to a lifetime limit of ₹25 lakh when paid on retirement or leaving the job, and fully taxable when paid while you are still employed.",
    },
    sections: [
      {
        h2: "Leave encashment examples",
        table: {
          headers: ["Monthly basic", "10 days", "30 days", "60 days"],
          rows: [30000, 50000, 80000, 120000].map((b) => [inr(b), ...[10, 30, 60].map((d) => inr((b / 30) * d))]),
        },
        paragraphs: ["Many employers include dearness allowance in the salary used, and some divide by 26 working days instead of 30, which raises the payout by about 15%. Your HR policy or appointment letter states the formula."],
      },
      {
        h2: "How the tax exemption works",
        paragraphs: ["Central and state government employees pay no tax on leave encashment at retirement. For everyone else, the exempt amount at retirement or on leaving is the lowest of these four:"],
        list: [
          "The leave encashment you actually received.",
          "₹25 lakh, reduced by any exemption you claimed with earlier employers.",
          "Ten months' average salary (basic plus dearness allowance).",
          "The cash value of unused leave, counting at most 30 days for each completed year of service.",
        ],
      },
      {
        h2: "Worked example",
        paragraphs: [
          `You retire after 20 years with average basic pay of ₹80,000 and 240 days of unused leave. The payout is ₹80,000 ÷ 30 × 240 = ${inr((80000 / 30) * 240)}. Ten months' salary is ₹8,00,000, and the leave is well under the 600-day cap. The lowest figure is ${inr((80000 / 30) * 240)}, so the whole amount is exempt.`,
          "If the same person encashed 30 days while still working, the ₹80,000 would be added to that year's salary and taxed at their slab rate.",
        ],
      },
    ],
    faqs: [
      { q: "Is leave encashment taxable if I resign?", a: "The exemption for private-sector employees covers payment on leaving the job, whether by retirement or resignation, within the four-part limit. Your employer should show the exempt part in your salary certificate." },
      { q: "Does the ₹25 lakh limit apply to each employer?", a: "No. It is a lifetime limit across all employers, so keep records of any exemption you have already claimed." },
    ],
  },

  "gold-loan-calculator.html": {
    meta: {
      directAnswer: `A gold loan EMI uses the standard loan formula. ₹2 lakh at 11% for 24 months costs about ${inr(emi(200000, 11, 24))} a month. Since April 2026 lenders can lend up to 85% of the gold's value on loans up to ₹2.5 lakh.`,
    },
    sections: [
      {
        h2: "EMI for a ₹2 lakh gold loan",
        table: {
          headers: ["Interest rate", "12 months", "24 months", "36 months"],
          rows: [9, 11, 14, 18].map((r) => [`${r}%`, ...[12, 24, 36].map((n) => inr(emi(200000, r, n)))]),
        },
      },
      {
        h2: "How much you can borrow",
        paragraphs: ["The Reserve Bank of India limits the loan as a share of the gold's value (loan-to-value, or LTV). From 1 April 2026 the limits depend on loan size:"],
        table: {
          headers: ["Loan amount", "Maximum LTV", "Gold value needed at the top of the band"],
          rows: [["Up to ₹2.5 lakh", "85%", inr(250000 / 0.85)], ["Above ₹2.5 lakh, up to ₹5 lakh", "80%", inr(500000 / 0.8)], ["Above ₹5 lakh", "75%", "Depends on the loan"]],
        },
      },
      {
        h2: "EMI or bullet repayment",
        paragraphs: [
          `Many gold loans are not repaid by EMI. In a bullet loan you pay nothing until the end, then the principal and all the interest together. ₹2 lakh at 11% simple interest for 12 months means paying ${inr(200000 * 1.11)} at once, against total interest of ${inr(emi(200000, 11, 12) * 12 - 200000)} if you repay the same loan by EMI. For bullet loans the lender counts the amount due at maturity toward the LTV limit, so you may be offered less.`,
          "Before signing, ask about valuation charges, processing fees, prepayment terms and the notice you get before an auction. Only the gold content is valued; stones and making charges are ignored.",
        ],
      },
    ],
    faqs: [
      { q: "What happens if gold prices fall?", a: "The loan can exceed the allowed share of the gold's value. The lender may ask you to repay part of it or pledge more gold." },
      { q: "Does a gold loan need a good credit score?", a: "The gold is the main security, so many lenders accept lower scores. Missed payments are still reported to credit bureaus and can lead to the gold being auctioned." },
    ],
  },

  "pf-withdrawal-calculator.html": {
    meta: {
      directAnswer: "Under the revised EPFO rules you can generally take up to 75% of your PF balance while employed, because 25% must stay in the account. After leaving work, the remaining 25% can be withdrawn after 12 months of unemployment.",
    },
    sections: [
      {
        h2: "How much you can take out",
        paragraphs: ["The calculator multiplies your balance by the percentage you enter. With the 25% minimum balance, the usual maximum for a member who is still working is 75%:"],
        table: {
          headers: ["PF balance", "Up to 75%", "Stays invested (25%)"],
          rows: [200000, 500000, 1000000, 2000000].map((b) => [inr(b), inr(b * 0.75), inr(b * 0.25)]),
        },
      },
      {
        h2: "Reasons EPFO accepts",
        list: [
          "<strong>Essential needs:</strong> illness, education (up to 10 times) and marriage (up to 5 times).",
          "<strong>Housing needs:</strong> buying or building a home, or repaying a home loan.",
          "<strong>Special circumstances:</strong> no reason has to be given.",
        ],
        paragraphs: ["The older set of 13 separate rules was merged into these three groups, with a common minimum of 12 months' service. Some websites still show the old limits. Check your eligible amount on the EPFO member portal before relying on any estimate, including this one."],
      },
      {
        h2: "Tax on early withdrawal",
        paragraphs: [
          "Withdrawals after five years of continuous service are tax-free. Service with earlier employers counts if you transferred the balance. Before five years the withdrawal is taxable, and TDS of 10% applies to amounts of ₹50,000 or more when your PAN is linked.",
          `Taking money out also costs future growth. ₹3 lakh left in EPF at 8.25% for 20 years would grow to about ${inr(fv(300000, 8.25, 20))}.`,
        ],
      },
    ],
    faqs: [
      { q: "Can I withdraw 100% of my PF?", a: "Yes, at retirement and in certain other cases such as permanent disability, and after 12 months of unemployment. While you are working, 25% of the balance normally has to remain." },
      { q: "Should I withdraw PF when I change jobs?", a: "Usually not. Transferring it through your UAN keeps your service continuous for the five-year tax rule and keeps the money earning interest." },
    ],
  },

  "stamp-duty-calculator.html": {
    meta: {
      directAnswer: "Stamp duty = property value × your state's rate. On a ₹50 lakh home at 5% that is ₹2,50,000, and registration charges are extra. The rate is applied to the higher of the sale price and the government's guideline value.",
    },
    sections: [
      {
        h2: "Stamp duty by price and rate",
        table: {
          headers: ["Property value", "4%", "5%", "6%", "7%"],
          rows: [3000000, 5000000, 7500000, 10000000].map((v) => [inr(v), ...[4, 5, 6, 7].map((r) => inr((v * r) / 100))]),
        },
      },
      {
        h2: "Which value is taxed",
        paragraphs: [
          "States publish a minimum value for each area, called the circle rate, guidance value or ready reckoner rate. Duty is charged on whichever is higher: that value or the price in your agreement. If you pay ₹48 lakh for a flat with a guideline value of ₹52 lakh, enter ₹52 lakh.",
          "Rates differ by state and often by city, property type and buyer. Several states charge women buyers less, and some add a metro cess or local body surcharge. Take the current rate from your state's registration department.",
        ],
      },
      {
        h2: "Costs people forget",
        list: [
          "<strong>Registration charges:</strong> often around 1% of the value, with a cap in some states.",
          "<strong>GST:</strong> applies to under-construction homes, not to completed homes with a completion certificate.",
          "<strong>TDS:</strong> the buyer deducts 1% when the property costs ₹50 lakh or more and deposits it for the seller.",
          "<strong>Your own savings:</strong> lenders generally leave stamp duty and registration out of the home loan, so plan to pay them yourself.",
        ],
      },
    ],
    faqs: [
      { q: "Can I claim stamp duty as a tax deduction?", a: "In the old regime, stamp duty and registration on a new home count toward the ₹1.5 lakh deduction limit in the year you pay them. The new regime does not allow it." },
      { q: "When is stamp duty paid?", a: "Before or at the time of registering the sale deed. An unstamped or under-stamped document can attract a penalty and may not be accepted as evidence." },
    ],
  },

  "form-16-calculator.html": {
    meta: {
      directAnswer: `This tool compares your new-regime tax for FY ${FY} with the TDS already deducted. On a gross salary of ₹15 lakh the tax is about ${inr(newTax(1500000))}. If more TDS was deducted you are due a refund; if less, you pay the difference.`,
    },
    sections: [
      {
        h2: `New-regime tax by salary, FY ${FY}`,
        paragraphs: ["After the ₹75,000 standard deduction, including the rebate and 4% cess:"],
        table: {
          headers: ["Gross salary", "Tax for the year", "Average TDS per month"],
          rows: [1000000, 1275000, 1500000, 2000000, 2500000].map((g) => [inr(g), inr(newTax(g)), inr(newTax(g) / 12)]),
        },
      },
      {
        h2: "Form 16 is now Form 130",
        paragraphs: ["Under the Income-tax Rules, 2026, the salary TDS certificate for income from 1 April 2026 is Form 130, and the annual tax statement is Form 168 (earlier Form 26AS). For FY 2025–26 and before you still use Form 16 and Form 26AS. The purpose is the same: it shows the tax your employer deducted and how your taxable salary was worked out."],
      },
      {
        h2: "Why your TDS may not match",
        list: [
          "<strong>You changed jobs:</strong> each employer may have applied the standard deduction and the lower slabs separately, so too little tax was deducted in total.",
          "<strong>Other income:</strong> interest, rent or capital gains were not declared to your employer.",
          "<strong>Different regime:</strong> your employer used one regime and you are filing under the other.",
          "<strong>Late proofs:</strong> rent receipts or investment proofs were not submitted in time, so extra tax was deducted. You can claim it back in your return.",
        ],
        paragraphs: ["Before filing, check that the TDS on your certificate matches the tax statement on the income tax portal. If it does not, ask your employer to correct its TDS return."],
      },
    ],
    faqs: [
      { q: "Does this work for the old regime?", a: "No, this page uses new-regime slabs only. Use the income tax calculator to compare both regimes with your deductions." },
      { q: "Can I file a return without Form 16?", a: "Yes. Use your payslips, bank statements and the tax statement on the income tax portal to work out your salary and TDS." },
    ],
  },

  "ltcg-tax-calculator.html": {
    meta: {
      directAnswer: `Long-term gains on listed shares and equity funds held over 12 months are taxed at 12.5% above ₹1.25 lakh a year. A gain of ₹2.5 lakh means tax of ${inr(ltcg(250000))}, plus 4% cess.`,
    },
    sections: [
      {
        h2: "LTCG tax on equity gains",
        paragraphs: ["The calculator shows tax before cess. The last column adds the 4% cess:"],
        table: {
          headers: ["Total gain", "Taxable gain", "Tax at 12.5%", "With 4% cess"],
          rows: [100000, 200000, 300000, 500000, 1000000].map((g) => [inr(g), inr(Math.max(0, g - 125000)), inr(ltcg(g)), inr(ltcg(g) * 1.04)]),
        },
      },
      {
        h2: "Rules to know before you sell",
        list: [
          "<strong>One exemption per year:</strong> the ₹1.25 lakh covers all your listed equity and equity fund gains together, not each sale.",
          "<strong>Holding period:</strong> more than 12 months for listed shares and equity funds. Sell on or before that and the 20% short-term rate applies.",
          "<strong>Older shares:</strong> for shares bought before 1 February 2018, the cost can be raised to the 31 January 2018 price, up to the sale price. Enter that figure as the purchase value.",
          "<strong>No indexation:</strong> you cannot adjust the cost of listed equity for inflation.",
          "<strong>Rebate:</strong> the income-tax rebate does not cancel tax on these gains.",
        ],
      },
      {
        h2: "Using losses and the yearly exemption",
        paragraphs: [
          "Long-term losses can be set off only against long-term gains. Short-term losses can be set off against both. Unused losses carry forward for eight years if you file your return on time.",
          `Spreading sales over two financial years uses two exemptions. Selling a ₹2.5 lakh gain at once costs ${inr(ltcg(250000) * 1.04)} with cess. Selling half before 31 March and half after costs nothing if you have no other equity gains.`,
        ],
      },
    ],
    faqs: [
      { q: "Is LTCG tax the same in the old and new regimes?", a: "Yes. The special 12.5% rate for listed equity applies in both." },
      { q: "Does this apply to property or gold?", a: "No. Property, gold and unlisted shares have different holding periods and no ₹1.25 lakh exemption. Use the India capital gains tax calculator for those." },
    ],
  },

  "stcg-tax-calculator.html": {
    meta: {
      directAnswer: "Short-term gains on listed shares and equity funds held for 12 months or less are taxed at 20%, plus 4% cess. A ₹40,000 gain means ₹8,000 of tax, or ₹8,320 with cess.",
    },
    sections: [
      {
        h2: "Short-term or long-term: the difference",
        paragraphs: ["The same profit is taxed very differently once you cross 12 months. This table includes cess and assumes no other equity gains in the year:"],
        table: {
          headers: ["Gain", "Sold within 12 months (20%)", "Sold after 12 months (12.5%)", "Difference"],
          rows: [50000, 100000, 200000, 500000].map((g) => [inr(g), inr(g * 0.208), inr(ltcg(g) * 1.04), inr(g * 0.208 - ltcg(g) * 1.04)]),
        },
      },
      {
        h2: "What the 20% rate covers",
        paragraphs: [
          "It applies to listed equity shares and equity-oriented funds sold through a recognised exchange or redeemed with securities transaction tax paid. Short-term gains on most other assets, such as property held for up to 24 months, are added to your income and taxed at your slab rate instead.",
          "Intraday trades are not capital gains at all. They are treated as speculative business income and taxed at slab rates.",
        ],
      },
      {
        h2: "Ways to reduce the tax legally",
        list: [
          "<strong>Wait if you are close:</strong> check the purchase date before selling. A few days can move the gain to the 12.5% rate and the ₹1.25 lakh exemption.",
          "<strong>Set off losses:</strong> short-term losses reduce both short-term and long-term gains, and unused losses carry forward for eight years if you file on time.",
          "<strong>Count your costs:</strong> brokerage and other transfer costs reduce the gain, but securities transaction tax does not.",
          "<strong>Unused basic exemption:</strong> resident individuals whose other income is below the basic exemption limit can use the unused part against these gains.",
        ],
        paragraphs: ["The income-tax rebate in the new regime does not cover gains taxed at this special rate, even if your total income is below ₹12 lakh."],
      },
    ],
    faqs: [
      { q: "Is there an exemption for STCG on shares?", a: "No. The ₹1.25 lakh exemption is only for long-term gains." },
      { q: "How is the holding period counted for SIP units?", a: "Each instalment has its own purchase date, and units are sold first-in, first-out. A single redemption can include both long-term and short-term units." },
    ],
  },
};
