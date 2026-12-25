/** Programmatic salary-bracket tax landing pages (FY 2026–27). */
import { INDIA_INCOME_TAX_FY, NEW_REGIME_SLABS, STD_DED_NEW } from "./india-tax-fy.mjs";
import {
  METRO_SALARY_DEDUCTIONS,
  breakevenLine,
  calcRegime,
  lpaVerdictLine,
  marginalReliefRow,
  oldRegimeBreakeven,
} from "./india-tax-calc.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;
const FY_SLUG = INDIA_INCOME_TAX_FY.fySlug;

const BRACKETS = [
  { lpa: 10, gross: 1_000_000 },
  { lpa: 12.75, gross: 1_275_000 },
  { lpa: 15, gross: 1_500_000 },
  { lpa: 18, gross: 1_800_000 },
  { lpa: 20, gross: 2_000_000 },
  { lpa: 25, gross: 2_500_000 },
  { lpa: 30, gross: 3_000_000 },
];

function slugLpa(lpa) {
  return String(lpa).replace(".", "-");
}

function fmt(n) {
  return `${n < 0 ? "−" : ""}₹${Math.abs(Math.round(n)).toLocaleString("en-IN")}`;
}

const RELIEF_GROSSES = [1_275_000, 1_280_000, 1_300_000, 1_330_000, 1_400_000];

function reliefTableHtml() {
  const rows = RELIEF_GROSSES.map((g) => {
    const r = marginalReliefRow(g);
    const lpa = (g / 100000).toFixed(2).replace(/\.00$/, "");
    return `<tr><td>₹${lpa} LPA</td><td>${fmt(r.taxable)}</td><td>${fmt(r.excessOver12L)}</td><td>${fmt(r.tax)}</td><td>${r.reliefApplies ? "Yes" : r.taxable <= 1_200_000 ? "Full 87A" : "No (beyond relief)"}</td></tr>`;
  }).join("");
  return `<table class="ref-table" aria-label="87A marginal relief around ₹12.75 LPA"><thead><tr><th scope="col">Gross</th><th scope="col">Taxable (new)</th><th scope="col">Excess over ₹12L</th><th scope="col">Est. tax + cess</th><th scope="col">Relief?</th></tr></thead><tbody>${rows}</tbody></table>
<p class="prose" style="font-size:0.85rem">Section 87A rebate zeros tax up to ₹12 lakh taxable (₹12.75 LPA after ₹75,000 standard deduction). Just above that, marginal relief caps tax at the excess over ₹12 lakh (plus 4% cess) until slab tax is lower.</p>`;
}

function presetRow(lpa, gross) {
  const slug = `income-tax-on-${slugLpa(lpa)}-lpa-fy-${FY_SLUG}`;
  const ded = METRO_SALARY_DEDUCTIONS;
  const neu = calcRegime(gross, "new", ded);
  const old = calcRegime(gross, "old", ded);
  const neuPlain = calcRegime(gross, "new", {});
  const verdict = lpaVerdictLine(gross, ded);
  const even = oldRegimeBreakeven(gross);
  const evenLine = breakevenLine(gross);
  const calcQs = new URLSearchParams({
    gross: String(gross),
    c80c: String(ded.c80c),
    hra: String(ded.hra),
    d80d: String(ded.d80d),
  });
  const showRelief = gross === 1_275_000; // only the page about this limit needs the table
  return {
    file: `${slug}.html`,
    path: `/${slug}/`,
    lpa,
    gross,
    metaTitle: `Income Tax on ₹${lpa} LPA — New vs Old Regime FY ${FY}`,
    metaDescription: `${verdict} Open the calculator with FY ${FY} slabs, ₹${STD_DED_NEW.toLocaleString("en-IN")} standard deduction, and 87A rebate pre-filled.`,
    keywords: `income tax on ${lpa} lpa, tax on ${lpa} lakh salary, new vs old regime ${lpa} lpa, FY ${FY_SLUG} income tax india, hra 80c breakeven ${lpa} lpa`,
    h1: `Income tax on ₹${lpa} LPA (FY ${FY})`,
    lead: verdict,
    breakeven: evenLine,
    calcHref: `/income-tax-calculator/?${calcQs.toString()}`,
    extraHtml: showRelief ? `<h2 class="prose" style="margin-top:20px">87A marginal relief (₹12.75L–₹13.3L)</h2>${reliefTableHtml()}` : "",
    table: [
      ["New regime tax (typical 80C/HRA/80D)", fmt(neu.total)],
      ["Old regime tax (same deductions)", fmt(old.total)],
      ["New regime tax (no 80C/HRA)", fmt(neuPlain.total)],
      ["Taxable income (new)", fmt(neu.taxable)],
      ["Taxable income (old, typical)", fmt(old.taxable)],
      [
        "80C + HRA for old to break even",
        even.possible ? `${fmt(even.needed80c)} 80C` + (even.neededHra ? ` + ${fmt(even.neededHra)} HRA` : "") : "Cannot match new",
      ],
    ],
  };
}

export const LPA_TAX_PRESETS = BRACKETS.map((b) => presetRow(b.lpa, b.gross));

/** New-regime tax with cess on a gross salary. */
const taxNew = (gross) => calcRegime(gross, "new", {}).total;
const lakh = (n) => `₹${(n / 100000).toFixed(2).replace(/\.?0+$/, "")} lakh`;

/** The slabs that this salary really reaches, with the tax in each one. */
function slabRows(gross) {
  const taxable = gross - STD_DED_NEW;
  const rows = [];
  let lower = 0;
  for (const [upper, rate] of NEW_REGIME_SLABS) {
    if (taxable <= lower) break;
    const part = Math.min(taxable, upper) - lower;
    rows.push([
      upper === Infinity ? `Above ${lakh(lower)}` : `${lower ? lakh(lower) : "₹0"} to ${lakh(upper)}`,
      `${Math.round(rate * 100)}%`,
      fmt(part),
      fmt(part * rate),
    ]);
    lower = upper;
  }
  return rows;
}

const monthly = (gross) => (gross - taxNew(gross)) / 12;
/** What is left of a raise after tax. */
const kept = (from, to) => to - from - (taxNew(to) - taxNew(from));
const oldWith = (gross, ded) => calcRegime(gross, "old", ded).total;

// 20 LPA: rent and a home loan in the old regime.
const LOAN_CASE = { c80c: 150000, d80d: 25000, nps: 50000, other: 200000 };
// 25 LPA: two employers in one year, each with half the salary and its own deduction and rebate.
const HALF = 1_250_000;
const twoJobs = taxNew(HALF) * 2;
// Employer NPS: 14% of basic pay, with basic at half of the salary.
const npsOf = (gross) => gross * 0.5 * 0.14;
const npsSaves = (gross) => taxNew(gross) - taxNew(gross - npsOf(gross));

/** A different subject on every page: what people at that salary really have to decide. */
const TOPICS = {
  "10": {
    sections: [
      {
        h2: "Why the tax is zero",
        paragraphs: [
          `After the standard deduction, ${fmt(1_000_000 - STD_DED_NEW)} is taxable. The slabs give a tax of ${fmt(calcRegime(1_000_000, "new", {}).raw)}, and the rebate removes all of it, because your taxable income is below ₹12 lakh. You do not need rent receipts, insurance or PF proof for this.`,
          `You can get a raise of ${fmt(275_000)} before the first rupee of tax. The limit for a salaried person is ₹12.75 lakh.`,
        ],
      },
      {
        h2: "If your employer still cuts tax",
        list: [
          "Check which regime you chose in the payroll system. In the old one, tax can be due at this salary.",
          "Look at your payslip for TDS. Ask payroll to correct the regime for the remaining months.",
          "If the year is over, choose the new regime in your return. The tax already cut comes back as a refund.",
        ],
      },
      {
        h2: "Gross salary is not CTC",
        paragraphs: [
          "An offer of 10 LPA often means CTC. It can include the employer's PF share and gratuity, which are not paid to you each month. Your gross salary, and so your taxable income, is then lower than ₹10 lakh.",
          'See the monthly amount in the <a href="/ctc-to-in-hand-calculator/">CTC to in-hand calculator</a>.',
        ],
      },
    ],
    faqs: [
      { q: "Do I have to file a return at ₹10 LPA if no tax is due?", a: "Yes, in most cases. Your income before the rebate is above the basic exemption limit, so a return is required even when the tax is zero. It also helps with loans and visas." },
      { q: "Should I still invest in PPF or ELSS?", a: "Do it for your savings goals, not for tax. In the new regime these investments do not lower your tax, and at ₹10 LPA there is no tax to lower." },
    ],
  },
  "12.75": {
    sections: [
      {
        h2: "The small amounts that push you over",
        paragraphs: [
          `This salary sits exactly on the limit. Any other income is added to it. Bank interest of ₹20,000 makes your taxable income ₹12.2 lakh, and the tax is ${fmt(taxNew(1_295_000))}. Without the interest it is zero.`,
          "Savings interest, fixed deposits, a bonus and income from a second job all count. There is no separate allowance for savings interest in the new regime.",
        ],
      },
      {
        h2: "Is a small raise worth it?",
        table: {
          headers: ["New salary", "Raise", "Tax with cess", "Raise that you keep"],
          rows: [1_300_000, 1_325_000, 1_350_000, 1_400_000, 1_500_000].map((g) => [fmt(g), fmt(g - 1_275_000), fmt(taxNew(g)), fmt(kept(1_275_000, g))]),
        },
        paragraphs: ["Up to about ₹13.45 lakh the tax takes the whole raise, and the cess even leaves you with slightly less than before. If you can choose, ask for a raise well above this zone, or for a part of it as employer NPS."],
      },
      {
        h2: "How to stay below the limit",
        paragraphs: [
          `The employer's NPS contribution is not taxed in the new regime, up to 14% of basic pay and dearness allowance. With a basic pay of half your salary, that is up to ${fmt(npsOf(1_275_000))}. If your employer moves this amount from your salary to NPS, you have room for interest or a small bonus. The money is locked until you retire, so decide with care.`,
        ],
      },
    ],
    faqs: [
      { q: "Is ₹12.75 lakh tax-free for everybody?", a: "No. The ₹75,000 standard deduction is for salary and pension. A freelancer or a person who lives on interest reaches the limit at ₹12 lakh." },
      { q: "Do I lose the whole benefit if I earn ₹1 more?", a: "No. Marginal relief limits the tax to the amount above ₹12 lakh of taxable income, plus 4% cess. One extra rupee does not cost you ₹60,000." },
    ],
  },
  "15": {
    sections: [
      {
        h2: "One deduction still works: employer NPS",
        paragraphs: [
          `With a basic pay of ₹7.5 lakh, your employer can put up to ${fmt(npsOf(1_500_000))} a year into NPS without tax on it. At this salary that saves ${fmt(npsSaves(1_500_000))} a year.`,
          `Your cash salary falls by ${fmt(npsOf(1_500_000) / 12)} a month before tax. You are moving money to retirement, not losing it, but you cannot use it for many years.`,
        ],
      },
      {
        h2: "When the old regime can win at 15 LPA",
        table: {
          headers: ["What you claim in the old regime", "Old regime tax", "Cheaper"],
          rows: [
            ["80C and health insurance", { c80c: 150000, d80d: 25000 }],
            ["Also HRA of ₹1.2 lakh", { c80c: 150000, d80d: 25000, hra: 120000 }],
            ["Also HRA of ₹2.4 lakh", { c80c: 150000, d80d: 25000, hra: 240000 }],
            ["HRA of ₹2.4 lakh and home-loan interest of ₹2 lakh", { c80c: 150000, d80d: 25000, hra: 240000, other: 200000 }],
          ].map(([label, d]) => {
            const o = oldWith(1_500_000, d);
            return [label, fmt(o), o < taxNew(1_500_000) ? "Old" : "New"];
          }),
        },
        paragraphs: ["You need high rent and a home loan together, for example a house in your home town and a rented flat where you work. Most people at this salary do not have both.", "One rule changed in April 2026. Bengaluru, Hyderabad, Pune and Ahmedabad now count as metro cities for HRA. The limit there is 50% of basic pay, no longer 40%."],
      },
      {
        h2: "Comparing an offer of 15 with one of 17",
        paragraphs: [
          `From ₹15 lakh to ₹17 lakh you keep ${fmt(kept(1_500_000, 1_700_000))} of the ₹2,00,000. That is ${fmt(kept(1_500_000, 1_700_000) / 12)} more each month before PF. Compare it with the extra rent or travel of the new job.`,
        ],
      },
    ],
    faqs: [
      { q: "Can I claim HRA in the new regime at ₹15 LPA?", a: "No. The HRA exemption exists only in the old regime. Your employer may still show HRA on the payslip, but the full amount is taxed." },
      { q: "How much tax is cut each month at ₹15 LPA?", a: `About ${fmt(taxNew(1_500_000) / 12)} if your salary is the same each month and you use the new regime. A joining bonus makes it higher in that month.` },
    ],
  },
  "18": {
    sections: [
      {
        h2: "You have reached the 20% slab",
        paragraphs: [
          `Taxable income above ₹16 lakh is taxed at 20%. At ₹18 lakh, ${fmt(1_800_000 - STD_DED_NEW - 1_600_000)} of your income is in this slab. The rest is taxed at lower rates, so your average rate is only ${((taxNew(1_800_000) / 1_800_000) * 100).toFixed(1)}% of the salary.`,
          `From here, each extra ₹1,000 costs ₹208 with cess. This continues until your salary passes ₹20.75 lakh.`,
        ],
      },
      {
        h2: "What happens to a bonus",
        table: {
          headers: ["Bonus on top of ₹18 lakh", "Extra tax", "You receive"],
          rows: [50_000, 100_000, 200_000, 300_000].map((b) => [fmt(b), fmt(taxNew(1_800_000 + b) - taxNew(1_800_000)), fmt(kept(1_800_000, 1_800_000 + b))]),
        },
        paragraphs: ["Payroll often cuts all this tax in the month of the bonus. That payslip looks bad, but the tax for the full year is the same."],
      },
      {
        h2: "Fixed and variable pay",
        paragraphs: [
          `Suppose an 18 LPA offer has ₹15 lakh fixed and ₹3 lakh variable. Plan your rent and loans with the fixed part. It gives ${fmt(monthly(1_500_000))} a month after tax, before PF. The full 18 lakh would give ${fmt(monthly(1_800_000))}. If the company pays only half of the variable part, you are nearer to the first number.`,
        ],
      },
    ],
    faqs: [
      { q: "What is the monthly take-home on ₹18 LPA?", a: `About ${fmt(monthly(1_800_000))} after income tax in the new regime. Your own PF share and professional tax come off this, so the amount in your bank is lower.` },
      { q: "Is variable pay taxed when it is promised or when it is paid?", a: "When it is due or paid, whichever comes first. If the bonus for this year is announced and paid in the next financial year, it is normally taxed in that next year." },
    ],
  },
  "20": {
    sections: [
      {
        h2: "Home loan or no home loan?",
        paragraphs: [
          "At this salary many people buy a home and ask if the old regime is now better. Here is the test with full 80C, ₹25,000 of health insurance, ₹50,000 in NPS and ₹2,00,000 of loan interest.",
        ],
        table: {
          headers: ["Case", "Tax with cess"],
          rows: [
            ["New regime, no claims", fmt(taxNew(2_000_000))],
            ["Old regime with the home loan", fmt(oldWith(2_000_000, LOAN_CASE))],
            ["Old regime with the loan and ₹3 lakh of HRA", fmt(oldWith(2_000_000, { ...LOAN_CASE, hra: 300000 }))],
          ],
        },
      },
      {
        h2: "What the table means",
        paragraphs: [
          `The loan alone is not enough. The old regime is still ${fmt(oldWith(2_000_000, LOAN_CASE) - taxNew(2_000_000))} more expensive. It becomes cheaper only if you also have a large HRA exemption, for example because you rent in one city and own a home in another.`,
          "Do not buy a home for the tax benefit. In the new regime, interest on the home that you live in gives no deduction at all.",
        ],
      },
      {
        h2: "If you let the home out",
        paragraphs: [
          "Interest on a rented-out home can be set against its rent, in the new regime too. A loss from the property cannot be set against your salary there. Keep the rent agreement and the bank's interest certificate for your return.",
        ],
      },
    ],
    faqs: [
      { q: "How much EMI can I afford on ₹20 LPA?", a: `After tax you have about ${fmt(monthly(2_000_000))} a month before PF. Many lenders accept total EMIs of 40 to 50% of take-home pay. About 30 to 35% leaves more room for a rate rise.` },
      { q: "Does my spouse's income change my tax?", a: "No. Each person is taxed alone in India. If both of you pay the home loan and own the home, each can claim a share in the old regime." },
    ],
  },
  "25": {
    sections: [
      {
        h2: "Changing jobs in the middle of the year",
        paragraphs: [
          `This is the most common tax surprise at 25 LPA. Suppose you earn ₹12.5 lakh at one company and ₹12.5 lakh at the next. If the new employer does not know about the first salary, each one sees a taxable income of ${fmt(HALF - STD_DED_NEW)} and cuts ${twoJobs ? fmt(twoJobs / 2) : "no tax"}.`,
          `Your real tax for ₹25 lakh is ${fmt(taxNew(2_500_000))}. The standard deduction and the rebate count only once. You then have to pay ${fmt(taxNew(2_500_000) - twoJobs)} yourself, with interest for paying late.`,
        ],
        list: [
          "Give your new employer the details of your earlier salary and TDS when you join. The new Form 122 has a place for them.",
          "Collect the TDS certificate from both companies. For this tax year it is Form 130, the new name of Form 16.",
          "If tax is still missing, pay it as advance tax by 15 March.",
        ],
      },
      {
        h2: "You are just inside the 30% slab",
        paragraphs: [
          `The 30% rate starts at a taxable income of ₹24 lakh, which is a salary of ₹24.75 lakh. At 25 LPA only ${fmt(2_500_000 - STD_DED_NEW - 2_400_000)} of your income is in it. An employer NPS contribution would come out of this slab first. With a basic pay of ₹12.5 lakh, ${fmt(npsOf(2_500_000))} in NPS saves ${fmt(npsSaves(2_500_000))}.`,
        ],
      },
      {
        h2: "Stock and joining bonus",
        paragraphs: [
          "Shares from your employer are taxed as salary on the day you receive them, at the market value of that day. The company often sells some of the shares to pay the tax. If you must return a joining bonus because you leave early, ask payroll how the tax on it is corrected.",
        ],
      },
    ],
    faqs: [
      { q: "Do I pay 30% on my whole salary at ₹25 LPA?", a: `No. Only the last part is taxed at 30%. Your total tax is ${fmt(taxNew(2_500_000))}, which is ${((taxNew(2_500_000) / 2_500_000) * 100).toFixed(1)}% of the salary.` },
      { q: "Can two employers both give me the standard deduction?", a: "They may both apply it when they cut TDS, but you can claim it only once for the year. Your return corrects this, and you pay the difference." },
    ],
  },
  "30": {
    sections: [
      {
        h2: "Every extra rupee is now taxed at 31.2%",
        paragraphs: [
          `The rate is 30% plus 4% cess. Of a raise from ₹30 lakh to ₹35 lakh you keep ${fmt(kept(3_000_000, 3_500_000))}. The rate then stays the same until your taxable income passes ₹50 lakh, where a surcharge of 10% of the tax begins.`,
        ],
        table: {
          headers: ["Salary", "Tax with cess", "Share of salary", "After tax each month"],
          rows: [3_000_000, 3_500_000, 4_000_000, 4_500_000].map((g) => [fmt(g), fmt(taxNew(g)), `${((taxNew(g) / g) * 100).toFixed(1)}%`, fmt(monthly(g))]),
        },
      },
      {
        h2: "Employer NPS saves the most here",
        paragraphs: [
          `With a basic pay of ₹15 lakh, an employer contribution of ${fmt(npsOf(3_000_000))} saves ${fmt(npsSaves(3_000_000))} a year. Check one limit. If the employer's total for PF, NPS and superannuation is above ₹7.5 lakh a year, the extra part is taxed.`,
        ],
      },
      {
        h2: "Other income needs advance tax",
        paragraphs: [
          `Your employer cuts tax only on your salary. A fixed deposit of ₹20 lakh at 7% pays ₹1,40,000 of interest. The bank cuts 10%, but you owe 31.2%, so ${fmt(140000 * 0.212)} is missing. If the missing tax for the year is ₹10,000 or more, pay it in instalments. The dates are in our <a href="/guides/india-advance-tax-calendar/">advance tax calendar</a>.`,
        ],
      },
      {
        h2: "Does the old regime ever win at 30 LPA?",
        paragraphs: [
          "Only with about ₹8 lakh of claims on top of the standard deduction. With full 80C, NPS, health insurance and home-loan interest you reach ₹4.25 lakh. The other ₹3.75 lakh must come from HRA, which needs a rent of roughly ₹44,000 a month or more and a suitable salary structure.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a surcharge at ₹30 LPA?", a: "No. Surcharge starts when total income is above ₹50 lakh. Large capital gains or a big stock payout in one year can take you there." },
      { q: "What is the take-home on ₹30 LPA?", a: `About ${fmt(monthly(3_000_000))} a month after income tax in the new regime, before your PF share and professional tax.` },
    ],
  },
};

export const lpaPresetPageSeo = Object.fromEntries(
  LPA_TAX_PRESETS.map((p) => {
    const topic = TOPICS[String(p.lpa)];
    const calc = calcRegime(p.gross, "new", {});
    return [
      p.file,
      {
        metaTitle: p.metaTitle,
        metaDescription: p.metaDescription,
        keywords: p.keywords,
        directAnswer: p.lead,
        sitemapPriority: "0.88",
        sitemapChangefreq: "weekly",
        sections: [
          {
            h2: `₹${p.lpa} LPA through the new-regime slabs`,
            table: { headers: ["Slab", "Rate", "Your income in it", "Tax"], rows: slabRows(p.gross) },
            paragraphs: [
              calc.total
                ? `The slabs add up to ${fmt(calc.raw)}. With 4% cess the tax is ${fmt(calc.total)}, or ${fmt(calc.total / 12)} a month.`
                : `The slabs add up to ${fmt(calc.raw)}, and the rebate takes the tax to zero.`,
            ],
          },
          ...topic.sections,
          {
            h2: "What we assumed",
            paragraphs: [
              `Resident under 60, salary only. The old-regime figure in the first table uses 80C of ₹1.5 lakh, HRA of ₹1.2 lakh and health insurance of ₹25,000. <a href="${p.calcHref}">Put in your own numbers</a>.`,
            ],
          },
        ],
        faqs: topic.faqs,
        related: [
          { href: "/income-tax-calculator/", label: "Full income tax calculator" },
          { href: "/hra-calculator/", label: "HRA exemption calculator" },
          { href: INDIA_INCOME_TAX_FY.slabsGuidePath, label: `FY ${FY} slab reference` },
          { href: "/old-vs-new-tax-regime-calculator/", label: "Old vs new regime" },
        ],
      },
    ];
  }),
);
