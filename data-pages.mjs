/**
 * Data pages built to be cited and linked: every number is computed at build time
 * from the same rules the calculators use, so the tables and the tools always agree.
 *
 * - US: "No tax on tips" savings at each income and tip level (tax year 2026).
 * - India: Budget 2027 tracker with FY 2026–27 tax at every salary (updated on 1 February 2027).
 */
import { calcRegime, METRO_SALARY_DEDUCTIONS } from "./india-tax-calc.mjs";
import { INDIA_INCOME_TAX_FY, NEW_REGIME_SLAB_SUMMARY, OLD_REGIME_SLAB_SUMMARY } from "./india-tax-fy.mjs";

/* ---------- US tax year 2026 (IRS Rev. Proc. 2025-32; 2026 Schedule 1-A) ---------- */

const US_2026 = {
  single: {
    std: 16100,
    brackets: [[12400, 0.1], [50400, 0.12], [105700, 0.22], [201775, 0.24], [256225, 0.32], [640600, 0.35], [Infinity, 0.37]],
    phaseStart: 150000,
  },
  mfj: {
    std: 32200,
    brackets: [[24800, 0.1], [100800, 0.12], [211400, 0.22], [403550, 0.24], [512450, 0.32], [768700, 0.35], [Infinity, 0.37]],
    phaseStart: 300000,
  },
};
const TIPS_CAP = 25000;

function usTax(taxable, brackets) {
  let tax = 0;
  let prev = 0;
  for (const [lim, rate] of brackets) {
    if (taxable <= prev) break;
    tax += (Math.min(taxable, lim) - prev) * rate;
    prev = lim;
  }
  return tax;
}

/** Qualified tips deduction after the cap and the $100-per-full-$1,000 MAGI phase-out. */
export function tipsDeduction(tips, magi, status) {
  const s = US_2026[status];
  const cut = 100 * Math.floor(Math.max(0, magi - s.phaseStart) / 1000);
  return Math.max(0, Math.min(tips, TIPS_CAP) - cut);
}

/** Federal income tax saved by the tips deduction. Total income (MAGI) includes the tips. */
export function tipsSaving(tips, totalIncome, status) {
  const s = US_2026[status];
  const ded = tipsDeduction(tips, totalIncome, status);
  const taxable = Math.max(0, totalIncome - s.std);
  return { ded, saved: usTax(taxable, s.brackets) - usTax(Math.max(0, taxable - ded), s.brackets) };
}

const usd = (n) => `$${Math.round(n).toLocaleString("en-US")}`;
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const lakh = (n) => `₹${(n / 100000).toLocaleString("en-IN", { maximumFractionDigits: 2 })} lakh`;

function table(caption, headers, rows) {
  return `<div style="overflow-x:auto"><table class="ref-table"><caption style="caption-side:top;text-align:left;font-weight:700;margin-bottom:6px">${caption}</caption><thead><tr>${headers
    .map((h) => `<th scope="col">${h}</th>`)
    .join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
}

const TIP_LEVELS = [5000, 10000, 15000, 25000];
const TIP_INCOMES = {
  single: [30000, 40000, 50000, 60000, 75000, 100000, 150000, 175000, 200000],
  mfj: [50000, 75000, 100000, 150000, 200000, 300000, 350000],
};

function tipsTable(status) {
  const incomes = TIP_INCOMES[status];
  const tipLevels = TIP_LEVELS;
  const rows = incomes.map((inc) => [
    usd(inc),
    ...tipLevels.map((tips) => {
      if (tips > inc) return "—";
      const { saved } = tipsSaving(tips, inc, status);
      return usd(saved);
    }),
  ]);
  return table(
    status === "single" ? "Single filer: federal income tax saved, 2026" : "Married filing jointly: federal income tax saved, 2026",
    ["Total income incl. tips", ...tipLevels.map((t) => `${usd(t)} of tips`)],
    rows,
  );
}

function tipsPage(ad) {
  const ex1 = tipsSaving(15000, 45000, "single");
  const ex2 = tipsSaving(20000, 160000, "single");
  return {
    path: "/guides/no-tax-on-tips-savings-2026.html",
    file: "guides/no-tax-on-tips-savings-2026.html",
    title: "No Tax on Tips: How Much You Save in 2026 (Tables)",
    desc: "Federal tax saved by the no tax on tips deduction at every income and tip level for 2026, single and joint filers, with the phase-out above $150,000.",
    body: `<h1>No tax on tips: how much you save in 2026</h1>${ad}
<section class="page-guide prose">
<p><strong>Short answer:</strong> the deduction is worth roughly your top tax rate times your tips, up to $25,000 of tips. A single server earning ${usd(45000)} including ${usd(15000)} of tips saves about <strong>${usd(ex1.saved)}</strong> in federal income tax for 2026. Someone on ${usd(160000)} with ${usd(20000)} of tips deducts ${usd(ex2.ded)} after the phase-out and saves about <strong>${usd(ex2.saved)}</strong>.</p>
<p>The tables below are worked out with the 2026 IRS brackets and standard deduction ($16,100 single, $32,200 joint) and the Schedule 1-A rules: up to $25,000 of qualified tips a return, reduced by $100 for every full $1,000 of modified AGI over $150,000 ($300,000 joint). Social Security and Medicare tax still apply to tips. For your own numbers, use the <a href="/no-tax-on-tips-calculator/">no tax on tips calculator</a>.</p>
${tipsTable("single")}
${tipsTable("mfj")}
<h2>How to read the tables</h2>
<ul>
<li><strong>Total income</strong> is wages plus tips plus any other income, treated as modified AGI. The deduction cannot be more than your tips.</li>
<li>Savings grow with your tax bracket: at 12% each $1,000 of deducted tips saves $120; at 22% it saves $220; at 24% it saves $240.</li>
<li>At low incomes the saving is small because the standard deduction already covers most income.</li>
<li>Above $150,000 single ($300,000 joint) the $25,000 cap shrinks by $100 per full $1,000, reaching zero at $400,000 single ($550,000 joint).</li>
</ul>
<h2>Who qualifies</h2>
<p>Tips must be voluntary, paid in a job the IRS lists as customarily tipped, and reported on a W-2 (box 12, code TP), a 1099 or Form 4137. Married couples must file jointly, and you need a Social Security number valid for work. The deduction runs for tax years 2025 to 2028 and is claimed on Schedule 1-A whether or not you itemize. Check the <a href="https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf" rel="noopener">2026 Schedule 1-A</a> for the full rules.</p>
<h2>Related calculators</h2>
<p><a href="/no-tax-on-overtime-calculator/">No tax on overtime</a> · <a href="/senior-deduction-calculator/">Senior $6,000 deduction</a> · <a href="/federal-income-tax-calculator/">Federal income tax 2026 and 2027</a> · <a href="/paycheck-calculator/">Paycheck calculator</a></p>
${citeBox("/guides/no-tax-on-tips-savings-2026/", "No tax on tips savings tables 2026 (ToolHQ)", "/data/no-tax-on-tips-savings-2026.csv")}
<p class="tool-hint">Figures are estimates of federal income tax only, before credits, for tax year 2026. State tax rules differ. </p>
</section>`,
  };
}


const SITE = "https://thetoolhq.com";

function citeBox(pagePath, linkText, csvPath) {
  const url = `${SITE}${pagePath}`;
  const snippet = `<a href="${url}">${linkText}</a>`;
  const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return `<h2>Use this data</h2>
<p>You are free to quote, chart or republish these tables in articles, newsletters, course notes and videos under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener license">CC BY 4.0</a>. The only condition is a credit with a link to this page. <a href="${csvPath}" download>Download the tables as CSV</a>.</p>
<p>Copy this credit link:</p>
<pre class="cite-snippet" style="white-space:pre-wrap;word-break:break-all;background:var(--surface-2,#f4f7f7);border:1px solid var(--line);border-radius:8px;padding:10px 12px;font-size:0.85rem"><code>${esc(snippet)}</code></pre>`;
}

function csvLine(cells) {
  return cells.map((c) => (/[",\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : String(c))).join(",");
}

/** CSV downloads for the data pages: [path relative to site root, content]. */
export function dataCsvFiles() {
  const tips = [csvLine(["filing_status", "total_income_usd", "tips_usd", "deduction_usd", "federal_tax_saved_usd"])];
  for (const status of ["single", "mfj"]) {
    for (const inc of TIP_INCOMES[status]) {
      for (const t of TIP_LEVELS) {
        if (t > inc) continue;
        const { ded, saved } = tipsSaving(t, inc, status);
        tips.push(csvLine([status === "single" ? "single" : "married_filing_jointly", inc, t, ded, Math.round(saved)]));
      }
    }
  }
  const india = [csvLine(["gross_salary_inr", "new_regime_tax_inr", "old_regime_tax_inr", "lower_tax_regime", "monthly_pay_after_tax_new_inr"])];
  for (const g of SALARIES) {
    const n = Math.round(calcRegime(g, "new").total);
    const o = Math.round(calcRegime(g, "old", METRO_SALARY_DEDUCTIONS).total);
    india.push(csvLine([g, n, o, n < o ? "new" : n > o ? "old" : "same", Math.round(g / 12 - n / 12)]));
  }
  const note = (src) => `# Source: ${src} (CC BY 4.0, credit with a link)\n`;
  return [
    ["data/no-tax-on-tips-savings-2026.csv", note(`${SITE}/guides/no-tax-on-tips-savings-2026/`) + tips.join("\n") + "\n"],
    ["data/india-income-tax-by-salary-fy-2026-27.csv", note(`${SITE}/guides/budget-2027-income-tax/`) + india.join("\n") + "\n"],
  ];
}

/* ---------- India: Budget 2027 tracker ---------- */

const SALARIES = [700000, 1000000, 1200000, 1275000, 1500000, 1800000, 2000000, 2500000, 3000000, 4000000, 5000000];

function indiaTable() {
  const ded = METRO_SALARY_DEDUCTIONS;
  const rows = SALARIES.map((g) => {
    const n = calcRegime(g, "new").total;
    const o = calcRegime(g, "old", ded).total;
    const better = n < o ? "New" : n > o ? "Old" : "Same";
    return [lakh(g), inr(n), inr(o), better, inr(g / 12 - n / 12)];
  });
  return table(
    `Income tax at each salary, FY ${INDIA_INCOME_TAX_FY.fyLabel} (current rules)`,
    ["Gross salary", "New regime tax", "Old regime tax*", "Lower tax", "Monthly pay after tax (new)"],
    rows,
  );
}

function budgetPage(ad) {
  const at15 = calcRegime(1500000, "new").total;
  return {
    path: "/guides/budget-2027-income-tax.html",
    file: "guides/budget-2027-income-tax.html",
    title: "Budget 2027 Income Tax: Slabs, Changes and Tax by Salary",
    desc: "Union Budget 2027 income tax tracker: current FY 2026-27 slabs, tax at every salary in the new and old regime, and the changes to watch on 1 February 2027.",
    body: `<h1>Budget 2027 and your income tax</h1>${ad}
<section class="page-guide prose">
<p><strong>Status, 19 December 2026:</strong> the Union Budget 2027 is expected on <strong>1 February 2027</strong>. Until then, the slabs below are the ones that apply to FY ${INDIA_INCOME_TAX_FY.fyLabel}. We update this page and the <a href="/income-tax-calculator/">income tax calculator</a> on Budget day with any new slabs, rebate or standard deduction.</p>
<h2>Current slabs (FY ${INDIA_INCOME_TAX_FY.fyLabel})</h2>
<ul>
<li><strong>New regime</strong> (default), on taxable income: ${NEW_REGIME_SLAB_SUMMARY} Standard deduction ₹75,000. Section 87A rebate makes tax nil up to ₹12 lakh of taxable income, so salary up to ₹12.75 lakh pays no tax.</li>
<li><strong>Old regime</strong>: ${OLD_REGIME_SLAB_SUMMARY} Standard deduction ₹50,000, plus deductions such as 80C, 80D and HRA.</li>
<li>Health and education cess of 4% applies on top of tax in both regimes.</li>
</ul>
${indiaTable()}
<p class="tool-hint">* Old regime with ₹1.5 lakh under 80C, ₹25,000 under 80D and ₹1.2 lakh HRA exemption. Surcharge (income above ₹50 lakh) is not included. Example: on ₹15 lakh the new regime tax is ${inr(at15)} a year.</p>
<h2>What to watch on Budget day</h2>
<ul>
<li><strong>Slabs and the 87A rebate:</strong> any change to the ₹4 lakh bands or the ₹12 lakh rebate limit changes tax for almost every salaried person.</li>
<li><strong>Standard deduction:</strong> currently ₹75,000 in the new regime and ₹50,000 in the old.</li>
<li><strong>The old regime:</strong> whether 80C, 80D and HRA limits move, or the old regime is narrowed further.</li>
<li><strong>Capital gains:</strong> equity long-term gains are taxed at 12.5% above ₹1.25 lakh a year and short-term at 20%.</li>
<li><strong>The new Income-tax Act, 2025:</strong> this is the first Budget since it replaced the 1961 Act from 1 April 2026, so section numbers in announcements follow the new Act.</li>
</ul>
<h2>Check your own tax</h2>
<p>Use the <a href="/income-tax-calculator/">income tax calculator</a>, compare regimes with the <a href="/old-vs-new-tax-regime-calculator/">old vs new regime calculator</a>, or work out take-home pay with the <a href="/ctc-to-in-hand-calculator/">CTC to in-hand calculator</a>. Full slab details: <a href="${INDIA_INCOME_TAX_FY.slabsGuidePath}">FY ${INDIA_INCOME_TAX_FY.fyLabel} income tax slabs</a>.</p>
${citeBox("/guides/budget-2027-income-tax/", "Income tax at every salary, FY 2026-27 (ToolHQ)", "/data/india-income-tax-by-salary-fy-2026-27.csv")}
<p class="tool-hint">Estimates for resident individuals below 60 with salary income. Not tax advice. </p>
</section>`,
  };
}

export function dataGuides(ad) {
  return [budgetPage(ad), tipsPage(ad)];
}

export const dataGuidesPageSeo = {
  "guides/no-tax-on-tips-savings-2026.html": {
    metaTitle: "No Tax on Tips: How Much You Save in 2026 (Tables)",
    metaDescription:
      "Federal tax saved by the no tax on tips deduction at every income and tip level for 2026, single and joint filers, with the phase-out above $150,000.",
    keywords: "no tax on tips savings, no tax on tips how much will i save, tips deduction 2026, no tax on tips table, schedule 1-a tips",
    sitemapPriority: "0.85",
    faqs: [
      { q: "How much will no tax on tips save me?", a: "About your top federal tax rate times your qualified tips, up to $25,000 of tips. At the 12% rate, $10,000 of tips saves about $1,200; at 22% it saves about $2,200." },
      { q: "Do I still pay Social Security and Medicare on tips?", a: "Yes. The deduction only reduces federal income tax. FICA (7.65%) still applies to tips." },
      { q: "When does the tips deduction phase out?", a: "Above $150,000 of modified AGI ($300,000 married filing jointly), the $25,000 cap falls by $100 for every full $1,000 over the limit." },
    ],
  },
  "guides/budget-2027-income-tax.html": {
    metaTitle: "Budget 2027 Income Tax: Slabs, Changes and Tax by Salary",
    metaDescription:
      "Union Budget 2027 income tax tracker: current FY 2026-27 slabs, tax at every salary in the new and old regime, and the changes to watch on 1 February 2027.",
    keywords: "budget 2027 income tax, budget 2027 tax slabs, union budget 2027, new tax regime budget 2027, income tax slabs 2027-28",
    sitemapPriority: "0.9",
    faqs: [
      { q: "When is Budget 2027?", a: "The Union Budget is presented on 1 February each year, so Budget 2027 is expected on 1 February 2027. This page and the calculator are updated that day." },
      { q: "How much salary is tax free in the new regime now?", a: "Up to ₹12.75 lakh of salary: the ₹75,000 standard deduction brings taxable income to ₹12 lakh, and the Section 87A rebate makes tax nil up to that level." },
      { q: "Is the old regime still available?", a: "Yes, for FY 2026–27 you can still choose the old regime with its deductions. The new regime is the default." },
    ],
  },
};
