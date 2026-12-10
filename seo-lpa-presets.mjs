/** Programmatic salary-bracket tax landing pages (FY 2026–27). */
import { INDIA_INCOME_TAX_FY, NEW_REGIME_SLAB_SUMMARY, STD_DED_NEW } from "./india-tax-fy.mjs";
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
  return `₹${Math.round(n).toLocaleString("en-IN")}`;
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
  const showRelief = gross >= 1_275_000 && gross <= 1_800_000;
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

export const lpaPresetPageSeo = Object.fromEntries(
  LPA_TAX_PRESETS.map((p) => [
    p.file,
    {
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      keywords: p.keywords,
      directAnswer: p.lead,
      sitemapPriority: "0.88",
      sitemapChangefreq: "weekly",
      geoFormula: `Taxable income ≈ gross salary minus standard deduction (₹75,000 new / ₹50,000 old) minus Chapter VI-A in the old regime only. Slabs FY ${FY} new regime: ${NEW_REGIME_SLAB_SUMMARY} Example at ₹${p.lpa} LPA with 80C ₹1.5L, HRA ₹1.2L, 80D ₹25k: new tax ≈ ${p.table[0][1]}, old ≈ ${p.table[1][1]} (plus 4% cess already included). ${p.breakeven}`,
      sections: [
        {
          h2: "Assumptions in this bracket page",
          list: [
            "Resident individual below 60 years",
            "Metro city HRA exemption modeled at ₹1.2 lakh/year",
            "80C filled to ₹1.5 lakh; 80D health premium ₹25,000",
            "No surcharge, capital gains, or employer NPS (80CCD(2))",
          ],
        },
        {
          h2: "How much HRA / 80C does old regime need to break even?",
          paragraphs: [p.breakeven, "80C is capped at ₹1.5 lakh; any extra breakeven amount is modeled as additional HRA exemption."],
        },
        {
          h2: "Adjust your own salary",
          paragraphs: [
            `Use the <a href="${p.calcHref}">income tax calculator with ₹${p.lpa} LPA pre-filled</a> to change HRA, 80C, or NPS and see which regime wins.`,
          ],
        },
      ],
      faqs: [
        {
          q: `Which regime is better at ₹${p.lpa} LPA?`,
          a: p.lead,
        },
        {
          q: `How much deduction does old regime need at ₹${p.lpa} LPA?`,
          a: p.breakeven,
        },
        {
          q: "Are these numbers my exact tax?",
          a: "No. This is an illustration with typical deduction defaults. Your Form 16, perquisites, and surcharge can change the outcome.",
        },
      ],
      related: [
        { href: "/income-tax-calculator/", label: "Full income tax calculator" },
        { href: "/hra-calculator/", label: "HRA exemption calculator" },
        { href: INDIA_INCOME_TAX_FY.slabsGuidePath, label: `FY ${FY} slab reference` },
        { href: "/old-vs-new-tax-regime-calculator/", label: "Old vs new regime" },
      ],
    },
  ]),
);
