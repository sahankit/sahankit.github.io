/** SEO for batch 57 — US OBBBA Schedule 1-A deductions (tips, overtime, seniors), tax year 2026.
 *  Figures verified against:
 *  - Rev. Proc. 2025-32 (2026 brackets, standard deduction, 65+ add-on): https://www.irs.gov/pub/irs-drop/rp-25-32.pdf
 *  - 2026 Schedule 1-A (caps, phase-outs, rounding, codes TP/TT, birth date): https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf
 *  - https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers
 *  Tables below are computed with the same logic as the calculators in tools-batch57.mjs.
 */

const usd = (n) => "$" + Math.round(n).toLocaleString("en-US");

const BR26 = {
  single: [[12400, 0.1], [50400, 0.12], [105700, 0.22], [201775, 0.24], [256225, 0.32], [640600, 0.35], [Infinity, 0.37]],
  mfj: [[24800, 0.1], [100800, 0.12], [211400, 0.22], [403550, 0.24], [512450, 0.32], [768700, 0.35], [Infinity, 0.37]],
  hoh: [[17700, 0.1], [67450, 0.12], [105700, 0.22], [201750, 0.24], [256200, 0.32], [640600, 0.35], [Infinity, 0.37]],
};
const STD26 = { single: 16100, mfj: 32200, hoh: 24150 };

function tax26(t, st) {
  if (!(t > 0)) return 0;
  let tax = 0, prev = 0;
  for (const [lim, rate] of BR26[st]) {
    if (t <= prev) break;
    tax += (Math.min(t, lim) - prev) * rate;
    prev = lim;
  }
  return tax;
}
/** Federal tax saved by a deduction, standard deduction (plus any add-on) taken first. */
function saved(magi, ded, st, extraStd = 0) {
  const base = Math.max(0, magi - STD26[st] - extraStd);
  return tax26(base, st) - tax26(Math.max(0, base - ded), st);
}
/** Schedule 1-A tips/overtime phase-out: $100 per full $1,000 of MAGI over $150k ($300k MFJ). */
function stepPhase(amount, magi, st) {
  const ex = magi - (st === "mfj" ? 300000 : 150000);
  if (ex <= 0) return amount;
  return Math.max(0, amount - Math.floor(ex / 1000) * 100);
}
const seniorPer = (magi, st) => Math.max(0, 6000 - 0.06 * Math.max(0, magi - (st === "mfj" ? 150000 : 75000)));

/* ---------- Tips ---------- */
const tipsEx1 = { d: stepPhase(20000, 160000, "single") };
tipsEx1.s = saved(160000, tipsEx1.d, "single");
const tipsEx2 = { d: stepPhase(Math.min(30000, 25000), 80000, "mfj") };
tipsEx2.s = saved(80000, tipsEx2.d, "mfj");
const tipsRows = [100000, 150000, 160000, 175000, 200000, 250000, 300000, 350000, 400000].map((m) => {
  const ds = stepPhase(25000, m, "single");
  const dj = stepPhase(25000, m, "mfj");
  return [usd(m), usd(ds), usd(saved(m, ds, "single")), usd(dj), usd(saved(m, dj, "mfj"))];
});
const tipsByIncome = [25000, 40000, 60000, 90000, 120000].map((m) => {
  const d = stepPhase(Math.min(15000, 25000), m, "single");
  const s = saved(m, d, "single");
  return [usd(m), usd(15000), usd(s), ((s / 15000) * 100).toFixed(1) + "%"];
});

/* ---------- Overtime ---------- */
const otEx1 = { prem: 10 * 30 * 0.5 * 50 };
otEx1.d = stepPhase(Math.min(otEx1.prem, 12500), 70000, "single");
otEx1.s = saved(70000, otEx1.d, "single");
const otEx2 = { prem: 45000 / 3 };
otEx2.d = stepPhase(Math.min(otEx2.prem, 12500), 175000, "single");
otEx2.s = saved(175000, otEx2.d, "single");
const otRows = [5000, 10000, 20000, 30000, 37500, 50000, 75000].map((otPay) => {
  const prem = otPay / 3;
  const ds = stepPhase(Math.min(prem, 12500), 80000, "single");
  const dj = stepPhase(Math.min(prem, 25000), 120000, "mfj");
  return [usd(otPay), usd(prem), usd(ds), usd(saved(80000, ds, "single")), usd(dj), usd(saved(120000, dj, "mfj"))];
});
const otPhase = [150000, 175000, 200000, 225000, 250000, 275000].map((m) => [
  usd(m),
  usd(stepPhase(12500, m, "single")),
  usd(m + 150000),
  usd(stepPhase(25000, m + 150000, "mfj")),
]);

/* ---------- Seniors ---------- */
const snEx1 = { d: seniorPer(100000, "single") };
snEx1.s = saved(100000, snEx1.d, "single", 2050);
const snEx2 = { per: seniorPer(200000, "mfj") };
snEx2.d = snEx2.per * 2;
snEx2.s = saved(200000, snEx2.d, "mfj", 3300);
const snRows = [50000, 75000, 100000, 125000, 150000, 175000, 200000, 225000, 250000].map((m) => {
  const ds = seniorPer(m, "single");
  const dj = seniorPer(m, "mfj") * 2;
  return [usd(m), usd(ds), usd(saved(m, ds, "single", 2050)), usd(dj), usd(saved(m, dj, "mfj", 3300))];
});
const snTotal = [
  ["Single, 65+", usd(16100), usd(2050), usd(6000), usd(16100 + 2050 + 6000)],
  ["Head of household, 65+", usd(24150), usd(2050), usd(6000), usd(24150 + 2050 + 6000)],
  ["Married jointly, one 65+", usd(32200), usd(1650), usd(6000), usd(32200 + 1650 + 6000)],
  ["Married jointly, both 65+", usd(32200), usd(3300), usd(12000), usd(32200 + 3300 + 12000)],
];

const verify =
  'Figures checked against IRS Rev. Proc. 2025-32 and the 2026 Schedule 1-A. Rules can change with new guidance — check the IRS instructions before filing.';

export const batch57PageSeo = {
  "no-tax-on-tips-calculator.html": {
    metaTitle: "No Tax on Tips Calculator 2026 — Deduction & Tax Saved",
    metaDescription:
      "Free no tax on tips calculator for 2026: deduct up to $25,000 of qualified tips, see the $150k/$300k MAGI phase-out and the federal income tax you save.",
    keywords:
      "no tax on tips calculator, no tax on tips 2026, tips deduction calculator, qualified tips deduction, schedule 1-a tips, one big beautiful bill tips, tip income tax calculator, w-2 code tp",
    sitemapPriority: "0.9",
    directAnswer: `Under the One Big Beautiful Bill Act, workers in a listed tipped occupation can deduct up to <strong>$25,000</strong> of qualified tips on Schedule 1-A for 2025–2028. The deduction drops by $100 for each full $1,000 of modified AGI over $150,000 ($300,000 married filing jointly). Example: single, MAGI $160,000, $20,000 of tips → deduction ${usd(tipsEx1.d)}, saving about ${usd(tipsEx1.s)} of 2026 federal income tax.`,
    related: [
      { href: "/guides/no-tax-on-tips-savings-2026/", label: "Tips savings tables, 2026" },
      { href: "/no-tax-on-overtime-calculator/", label: "No tax on overtime" },
      { href: "/senior-deduction-calculator/", label: "Senior $6,000 deduction" },
      { href: "/federal-income-tax-calculator/", label: "Federal income tax" },
      { href: "/paycheck-calculator/", label: "Paycheck calculator" },
      { href: "/fica-tax-calculator/", label: "FICA tax" },
      { href: "/self-employment-tax-calculator/", label: "Self-employment tax" },
    ],
    sections: [
      {
        h2: "How the no tax on tips deduction works",
        paragraphs: [
          "The deduction is claimed in Part II of the new <strong>Schedule 1-A (Form 1040)</strong>. It is not an exclusion: your tips are still reported as income and still count in your adjusted gross income. Instead, the qualified amount is subtracted after AGI, so it lowers your <strong>taxable income</strong>. You can take it whether you use the standard deduction or itemize.",
          "The calculation on the 2026 form is: add qualified tips from Form W-2 box 12 code <strong>TP</strong> (or Form 4137) and from self-employment, take the smaller of that total or $25,000, then subtract $100 for every full $1,000 by which your MAGI exceeds $150,000 ($300,000 if married filing jointly). The form tells you to drop any fraction — $10,999 over the threshold counts as 10, not 11. For a single filer the deduction is gone at about $400,000 of MAGI; for a joint return at about $550,000.",
          `Worked example 1: single, MAGI $160,000, $20,000 of tips. Excess $10,000 → 10 × $100 = $1,000 cut, deduction ${usd(tipsEx1.d)}. Taxable income stays in the 24% bracket, so tax saved ≈ ${usd(tipsEx1.s)}. Worked example 2: married filing jointly, MAGI $80,000, $30,000 of tips. Cap applies → ${usd(tipsEx2.d)}, no phase-out, tax saved ≈ ${usd(tipsEx2.s)}.`,
        ],
      },
      {
        h2: "Phase-out table: $25,000 of tips at different incomes (2026)",
        paragraphs: [
          "Assumes the full $25,000 of qualified tips, the 2026 standard deduction ($16,100 single, $32,200 joint) and no other deductions. Tax saved is the difference between 2026 federal income tax with and without the deduction.",
        ],
        table: {
          headers: ["MAGI", "Single: deduction", "Single: tax saved", "Joint: deduction", "Joint: tax saved"],
          rows: tipsRows,
        },
      },
      {
        h2: "What $15,000 of tips saves at lower incomes",
        paragraphs: [
          "Most tipped workers are well below the phase-out, so the saving depends on their tax bracket. Lower earners save less because part of their income is already covered by the standard deduction or taxed at 10–12%. Single filer, $15,000 of tips included in MAGI:",
        ],
        table: { headers: ["MAGI", "Tips deducted", "Federal tax saved", "Saved as % of tips"], rows: tipsByIncome },
      },
      {
        h2: "Who qualifies — and what the deduction does not cover",
        list: [
          "<strong>Listed occupation:</strong> tips must be received in an occupation the Treasury listed as customarily and regularly receiving tips (for example servers, bartenders, hair stylists, delivery drivers). The list is at IRS.gov/TippedOccupations.",
          "<strong>Voluntary tips only:</strong> cash or card tips the customer chooses to pay, including tip-pool shares. Mandatory service charges and automatic gratuities generally do not count.",
          "<strong>Self-employed:</strong> allowed in a listed occupation, but the deduction cannot exceed the net profit of that business, and tips in a specified service trade or business (health, law, performing arts, consulting and similar) are excluded. Employees of such a business are also excluded.",
          "<strong>Filing rules:</strong> a valid Social Security number is required, and married couples must file jointly.",
          "<strong>Not covered:</strong> Social Security and Medicare (7.65% for employees, 15.3% self-employment tax) are still owed on every tip dollar. State income tax depends on whether your state adopts the deduction — check your state.",
          verify,
        ],
      },
    ],
    faqs: [
      {
        q: "Is the $25,000 limit per person or per return?",
        a: "Per return. A married couple filing jointly can deduct up to $25,000 in total, not $25,000 each, though the joint phase-out starts higher at $300,000 of MAGI.",
      },
      {
        q: "Where do I find my qualified tips for 2026?",
        a: "Employees should see qualified tips in Form W-2 box 12 with code TP. Self-employed workers may see them on Form 1099-NEC, 1099-MISC or 1099-K. Unreported cash tips must first be reported on Form 4137.",
      },
      {
        q: "Does no tax on tips mean no Social Security or Medicare tax?",
        a: "No. The deduction only reduces federal income tax. FICA (or self-employment tax) is still due on all tips, which also keeps them counting toward your Social Security record.",
      },
      {
        q: "Do I need to itemize to claim it?",
        a: "No. It is claimed on Schedule 1-A and subtracted in addition to the standard deduction or your itemized deductions.",
      },
      {
        q: "Does the tips deduction lower my AGI?",
        a: "No. It comes off after AGI, so it does not reduce AGI-based figures such as the senior deduction phase-out, IRA limits or many credits. It does lower taxable income.",
      },
      {
        q: "How long does the deduction last?",
        a: "It applies to tax years 2025 through 2028 under current law. Tax year 2026 is filed in early 2027.",
      },
    ],
  },
  "no-tax-on-overtime-calculator.html": {
    metaTitle: "No Tax on Overtime Calculator 2026 — Premium Deduction",
    metaDescription:
      "Free no tax on overtime calculator: find the deductible half of time-and-a-half pay, apply the $12,500 cap and MAGI phase-out, and see your 2026 tax saved.",
    keywords:
      "no tax on overtime calculator, no tax on overtime 2026, overtime deduction calculator, qualified overtime compensation, overtime tax deduction, schedule 1-a overtime, w-2 code tt, one big beautiful bill overtime",
    sitemapPriority: "0.9",
    directAnswer: `The no tax on overtime deduction covers only the <strong>premium half</strong> of FLSA-required time-and-a-half — one-third of your overtime pay — up to <strong>$12,500</strong> ($25,000 joint), reduced by $100 per full $1,000 of MAGI over $150,000 ($300,000 joint). Example: 10 overtime hours a week at $30/hour for 50 weeks = $22,500 overtime pay, ${usd(otEx1.prem)} deductible, about ${usd(otEx1.s)} of 2026 federal tax saved for a single filer earning $70,000.`,
    related: [
      { href: "/overtime-calculator/", label: "Overtime pay calculator" },
      { href: "/no-tax-on-tips-calculator/", label: "No tax on tips" },
      { href: "/senior-deduction-calculator/", label: "Senior $6,000 deduction" },
      { href: "/paycheck-calculator/", label: "Paycheck calculator" },
      { href: "/federal-income-tax-calculator/", label: "Federal income tax" },
      { href: "/fica-tax-calculator/", label: "FICA tax" },
    ],
    sections: [
      {
        h2: "Why only one-third of overtime pay is deductible",
        paragraphs: [
          "The Fair Labor Standards Act requires non-exempt employees to get at least 1.5× their regular rate for hours over 40 in a workweek. The law behind Schedule 1-A Part III treats only the extra <strong>0.5×</strong> as qualified overtime compensation. The base 1.0× would have been paid for any hour worked, so it stays taxable. At time-and-a-half, the premium is 0.5 ÷ 1.5 = <strong>one-third</strong> of total overtime pay.",
          "If your employer pays double time, or pays overtime only because of a state law or union contract (for example daily overtime after 8 hours), the extra above the FLSA-required half-time generally does not count. Salaried exempt employees who are not owed FLSA overtime do not qualify. For 2026 the employer should report the qualified amount in Form W-2 box 12 with code <strong>TT</strong>. Use that figure when you have it.",
          `Worked example 1: 10 hours/week × $30 × 1.5 × 50 weeks = $22,500 of overtime pay; premium ${usd(otEx1.prem)}; single, MAGI $70,000 → deduction ${usd(otEx1.d)}, tax saved ≈ ${usd(otEx1.s)}. Worked example 2: $45,000 of overtime pay → premium ${usd(otEx2.prem)}, capped at $12,500; single MAGI $175,000 is $25,000 over → 25 × $100 = $2,500 cut, deduction ${usd(otEx2.d)}, tax saved ≈ ${usd(otEx2.s)}.`,
        ],
      },
      {
        h2: "Overtime pay vs deduction and tax saved (2026)",
        paragraphs: [
          "Overtime paid at time-and-a-half. Single filer at $80,000 MAGI and married-joint filers at $120,000 MAGI, standard deduction only. Notice that the single cap of $12,500 is reached at $37,500 of overtime pay.",
        ],
        table: {
          headers: ["Overtime pay", "Premium (⅓)", "Single deduction", "Single tax saved", "Joint deduction", "Joint tax saved"],
          rows: otRows,
        },
      },
      {
        h2: "MAGI phase-out of the overtime deduction",
        paragraphs: [
          "The deduction falls by $100 for each full $1,000 of MAGI over the threshold, so a full $12,500 single deduction disappears at $275,000 and a full $25,000 joint deduction at $550,000.",
        ],
        table: {
          headers: ["Single MAGI", "Max single deduction", "Joint MAGI", "Max joint deduction"],
          rows: otPhase,
        },
      },
      {
        h2: "Rules to check before you claim",
        list: [
          "Valid Social Security number required; married couples must file jointly.",
          "Applies to tax years 2025–2028; you can claim it with the standard deduction or when itemizing.",
          "It lowers taxable income, not AGI, and does not reduce Social Security or Medicare tax on the overtime.",
          "Federal deduction only — state income tax treatment depends on your state.",
          verify,
        ],
      },
    ],
    faqs: [
      {
        q: "Is all my overtime tax-free?",
        a: "No. Only the premium part required by the FLSA (the half in time-and-a-half) is deductible, capped at $12,500 per return ($25,000 joint). The regular-rate part of overtime is taxed normally.",
      },
      {
        q: "How do I calculate the premium if I only know total overtime pay?",
        a: "At time-and-a-half, divide total overtime pay by 3. $15,000 of overtime pay → $5,000 qualified premium. If your W-2 shows box 12 code TT, use that amount.",
      },
      {
        q: "Does double time count fully?",
        a: "Generally no. Only the half-time premium the FLSA requires for hours over 40 a week qualifies. Extra pay above that from a contract or state rule is not qualified overtime — check the IRS instructions.",
      },
      {
        q: "Can salaried employees claim it?",
        a: "Only if they are non-exempt and actually entitled to FLSA overtime. Exempt salaried workers who receive voluntary overtime-style bonuses generally do not qualify.",
      },
      {
        q: "Will this increase my refund?",
        a: "Usually, if your employer withheld tax on the full overtime pay. The deduction is claimed on your return, so the saving often shows up as a larger refund or smaller balance due.",
      },
      {
        q: "Does the overtime deduction stack with no tax on tips?",
        a: "Yes. They are separate parts of Schedule 1-A with separate caps, though both use the same MAGI phase-out thresholds.",
      },
    ],
  },
  "senior-deduction-calculator.html": {
    metaTitle: "Senior Deduction Calculator 2026 — $6,000 for 65+",
    metaDescription:
      "Free senior deduction calculator: estimate the new $6,000 deduction per person 65+, the 6% MAGI phase-out over $75k/$150k, and your 2026 federal tax saved.",
    keywords:
      "senior deduction calculator, $6000 senior deduction, senior bonus deduction 2026, enhanced deduction for seniors, standard deduction over 65 2026, one big beautiful bill seniors, schedule 1-a senior, no tax on social security",
    sitemapPriority: "0.9",
    directAnswer: `Each taxpayer aged 65 or older can deduct an extra <strong>$6,000</strong> on Schedule 1-A for 2025–2028 ($12,000 if both spouses qualify on a joint return). It shrinks by 6% of MAGI over $75,000 ($150,000 joint) and stacks on the regular 65+ standard deduction add-on. Example: single, 65, MAGI $100,000 → ${usd(snEx1.d)} deduction, about ${usd(snEx1.s)} of 2026 federal tax saved.`,
    related: [
      { href: "/social-security-calculator/", label: "Social Security calculator" },
      { href: "/retirement-calculator/", label: "Retirement calculator" },
      { href: "/federal-income-tax-calculator/", label: "Federal income tax" },
      { href: "/no-tax-on-tips-calculator/", label: "No tax on tips" },
      { href: "/no-tax-on-overtime-calculator/", label: "No tax on overtime" },
      { href: "/car-loan-calculator/", label: "Car loan calculator" },
    ],
    sections: [
      {
        h2: "How the $6,000 senior deduction is calculated",
        paragraphs: [
          "Part V of the 2026 Schedule 1-A works the same way for every filer: take MAGI, subtract $75,000 ($150,000 if married filing jointly), multiply the excess by 6%, and subtract that from $6,000. The result is claimed once for you and once more for your spouse on a joint return if each is eligible. For 2026 returns, eligible means born <strong>before January 2, 1962</strong> with a valid Social Security number. The deduction reaches zero at $175,000 of MAGI for single filers and $250,000 for joint filers.",
          "This is separate from the long-standing <strong>additional standard deduction</strong> for age 65+ — $2,050 for single or head of household and $1,650 per qualifying spouse for married filers in 2026. You keep that add-on and get the new $6,000 on top. Unlike the add-on, the new deduction is also available if you itemize.",
          `Worked example 1: single, 65, MAGI $100,000. Excess $25,000 × 6% = $1,500, so the deduction is ${usd(snEx1.d)}; with the $16,100 + $2,050 standard deduction, tax saved ≈ ${usd(snEx1.s)}. Worked example 2: married jointly, both 65+, MAGI $200,000. Excess $50,000 × 6% = $3,000, so ${usd(snEx2.per)} each = ${usd(snEx2.d)}, tax saved ≈ ${usd(snEx2.s)}.`,
        ],
      },
      {
        h2: "Senior deduction and tax saved by MAGI (2026)",
        paragraphs: [
          "Single filer age 65+ and a married couple filing jointly with both spouses 65+, standard deduction plus the regular 65+ add-on, no other deductions.",
        ],
        table: {
          headers: ["MAGI", "Single: deduction", "Single: tax saved", "Joint (both 65+): deduction", "Joint: tax saved"],
          rows: snRows,
        },
      },
      {
        h2: "Total deductions for seniors in 2026 (before phase-out)",
        table: {
          headers: ["Filer", "Standard deduction", "Regular 65+ add-on", "New senior deduction", "Total"],
          rows: snTotal,
        },
      },
      {
        h2: "Things to know",
        list: [
          "Married couples must file jointly to claim it; married filing separately gets $0.",
          "It is a deduction, not a credit, and does not make Social Security benefits tax-free by itself — but it can offset part of the taxable portion of benefits. Taxable Social Security still counts in MAGI.",
          "It lowers taxable income, not AGI, so it does not change Medicare IRMAA brackets.",
          "Available for tax years 2025 through 2028 under current law.",
          verify,
        ],
      },
    ],
    faqs: [
      {
        q: "Is this the end of tax on Social Security?",
        a: "Not exactly. The law added a $6,000 deduction per senior rather than exempting benefits. For many retirees the extra deduction wipes out the tax on their taxable benefits, but higher-income retirees may still owe tax.",
      },
      {
        q: "Can both spouses claim $6,000?",
        a: "Yes, on a joint return where each spouse is 65 or older by December 31 and has a valid SSN — up to $12,000 before the phase-out, which uses the couple's combined MAGI over $150,000.",
      },
      {
        q: "Do I lose the old extra standard deduction for 65+?",
        a: "No. The $2,050 (single/HoH) or $1,650 per spouse add-on for 2026 continues, and the $6,000 senior deduction is added on top.",
      },
      {
        q: "Can I claim it if I itemize?",
        a: "Yes. The senior deduction is claimed on Schedule 1-A and works with either the standard deduction or itemized deductions.",
      },
      {
        q: "What counts as MAGI here?",
        a: "Your AGI from Form 1040 plus certain excluded foreign and territory income (Schedule 1-A Part I). For most retirees it equals AGI, including taxable Social Security, pensions, IRA withdrawals and investment income.",
      },
      {
        q: "When do I need to be 65?",
        a: "By the end of the tax year. For 2026 returns, the 2026 Schedule 1-A requires a birth date before January 2, 1962.",
      },
    ],
  },
};
