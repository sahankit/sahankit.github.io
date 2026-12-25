import { INDIA_INCOME_TAX_FY } from "./india-tax-fy.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;

export const batch47PageSeo = {
  "nps-tier-1-calculator.html": {
    metaTitle: `NPS Tier 1 Tax Calculator India FY ${FY} — 80CCD(1B) & 80CCD(2)`,
    metaDescription:
      "Estimate tax saved from NPS Tier 1: ₹50k 80CCD(1B) in old regime and employer NPS up to 14% in the new regime. Browser-only illustration.",
    directAnswer: `Employer NPS under 80CCD(2) (up to 14% of salary) remains one of the few deductions in the new regime FY ${FY}; self Tier 1 up to ₹50,000 extra counts under 80CCD(1B) only in the old regime.`,
    geoFormula: `Tax saved ≈ (eligible NPS deduction × marginal slab rate) × 1.04 cess. New regime: employer NPS only. Old regime: min(self NPS, ₹50,000) + employer NPS. Sources: Income-tax Act 80CCD(1B)/(2); verify with CBDT notifications.`,
    keywords: "nps tier 1 calculator india, 80ccd 1b calculator, 80ccd 2 new regime, nps tax benefit",
    relatedWorkflow: true,
    related: [
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/salary-breakup-calculator/", label: "Salary breakup" },
      { href: "/epf-calculator/", label: "EPF calculator" },
    ],
    faqs: [
      {
        q: "Can I claim 80CCD(1B) in the new tax regime?",
        a: "No. Additional self NPS up to ₹50,000 under 80CCD(1B) applies in the old regime. The new regime still allows employer NPS under 80CCD(2) within limits.",
      },
    ],
  },
  "india-capital-gains-tax-calculator.html": {
    metaTitle: "India Capital Gains & Indexation Calculator — 12.5% vs 20% CII",
    metaDescription:
      "Compare 12.5% LTCG without indexation vs 20% with official CII for pre-July 2024 property, plus equity LTCG (₹1.25L exemption) and STCG at 20%.",
    directAnswer:
      "Listed equity LTCG is often taxed at 12.5% above a ₹1.25 lakh annual exemption; STCG at 20%. For property acquired before 23 July 2024, resident individuals can compare 12.5% without indexation vs 20% with CII.",
    geoFormula:
      "Equity LTCG ≈ max(0, sale − purchase − ₹1,25,000) × 12.5% × 1.04. Equity STCG ≈ gain × 20% × 1.04. Property indexed cost = purchase × CII(sale FY) ÷ CII(purchase FY); then 20% × 1.04 on indexed gain vs 12.5% × 1.04 on unindexed gain.",
    keywords:
      "capital gains tax calculator india, ltcg indexation vs 12.5%, cii calculator, property ltcg 20% indexation",
    relatedWorkflow: true,
    related: [
      { href: "/ltcg-tax-calculator/", label: "LTCG (equity) calculator" },
      { href: "/stcg-tax-calculator/", label: "STCG calculator" },
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
    ],
  },
  "fd-vs-liquid-fund-calculator.html": {
    metaTitle: "FD vs Liquid Fund Post-Tax Return Calculator India",
    metaDescription:
      "Compare a bank FD with a liquid or arbitrage fund after tax. FD interest and liquid fund gains are taxed at your slab rate, arbitrage funds at the lower rates for shares.",
    directAnswer:
      "Compare a bank FD with a liquid or arbitrage fund after tax. FD interest and liquid fund gains are taxed at your slab rate, arbitrage funds at the lower rates for shares.",
    geoFormula:
      "FD or liquid fund after tax = amount + gain × (1 − slab × 1.04). Arbitrage fund after tax = amount + gain − tax, with 20% up to 12 months and 12.5% above ₹1.25 lakh after that, plus 4% cess.",
    keywords: "fd vs liquid fund calculator, fd vs arbitrage fund tax, post tax fd return india",
    related: [
      { href: "/fd-calculator/", label: "FD calculator" },
      { href: "/sip-calculator/", label: "SIP calculator" },
      { href: "/india-capital-gains-tax-calculator/", label: "Capital gains matrix" },
    ],
  },
};