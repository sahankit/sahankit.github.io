/** Bank-specific home-loan EMI/prepayment landing pages. */

const BANKS = [
  {
    slug: "sbi",
    name: "SBI",
    rate: 8.0,
    file: "sbi-home-loan-emi-calculator.html",
    path: "/sbi-home-loan-emi-calculator/",
    keywords: "sbi home loan emi calculator, sbi housing loan emi, sbi home loan prepayment",
  },
  {
    slug: "hdfc",
    name: "HDFC",
    rate: 8.35,
    file: "hdfc-home-loan-emi-calculator.html",
    path: "/hdfc-home-loan-emi-calculator/",
    keywords: "hdfc home loan emi calculator, hdfc housing loan emi, hdfc home loan prepayment",
  },
  {
    slug: "icici",
    name: "ICICI",
    rate: 8.4,
    file: "icici-home-loan-emi-calculator.html",
    path: "/icici-home-loan-emi-calculator/",
    keywords: "icici home loan emi calculator, icici housing loan emi, icici home loan prepayment",
  },
];

function emi(P, annual, years) {
  const n = years * 12;
  const r = annual / 100 / 12;
  if (!r) return P / n;
  return (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
}

const SAMPLE_PRINCIPAL = 5_000_000;
const SAMPLE_YEARS = 20;

export const BANK_EMI_PRESETS = BANKS.map((b) => {
  const monthly = emi(SAMPLE_PRINCIPAL, b.rate, SAMPLE_YEARS);
  const total = monthly * SAMPLE_YEARS * 12;
  const fmt = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  const qs = new URLSearchParams({
    p: String(SAMPLE_PRINCIPAL),
    r: String(b.rate),
    y: String(SAMPLE_YEARS),
  });
  const ppQs = new URLSearchParams({
    p: String(SAMPLE_PRINCIPAL),
    r: String(b.rate),
    n: String(SAMPLE_YEARS),
    pp: "200000",
    freq: "year",
  });
  return {
    ...b,
    principal: SAMPLE_PRINCIPAL,
    years: SAMPLE_YEARS,
    monthly,
    interest: total - SAMPLE_PRINCIPAL,
    total,
    h1: `${b.name} home loan EMI & prepayment calculator`,
    lead: `Illustrative ${b.name} floating rate ${b.rate.toFixed(2)}% p.a. on a ₹50 lakh, 20-year loan → EMI ${fmt(monthly)}. Confirm the live rate with ${b.name} before applying.`,
    metaTitle: `${b.name} Home Loan EMI & Prepayment Calculator — ${b.rate.toFixed(2)}% Preset`,
    metaDescription: `Estimate ${b.name} home loan EMI at an illustrative ${b.rate.toFixed(2)}% p.a., then open prepayment to see interest saved with a ₹2 lakh yearly part-payment. Not a bank quote.`,
    calcHref: `/home-loan-calculator/?${qs.toString()}`,
    prepayHref: `/home-loan-prepayment-calculator/?${ppQs.toString()}`,
    table: [
      ["Illustrative rate", `${b.rate.toFixed(2)}% p.a.`],
      ["Sample loan", `${fmt(SAMPLE_PRINCIPAL)} × ${SAMPLE_YEARS} years`],
      ["Monthly EMI", fmt(monthly)],
      ["Total interest", fmt(total - SAMPLE_PRINCIPAL)],
    ],
  };
});

export const CREDIT_NOCOST_PRESET = {
  file: "credit-card-no-cost-emi-calculator.html",
  path: "/credit-card-no-cost-emi-calculator/",
  h1: "Credit card no-cost EMI — hidden GST & processing fee",
  lead: "No-cost EMI still attracts 18% GST on the interest component plus any processing fee. This page opens the true-cost calculator with typical card tenure presets.",
  metaTitle: "Credit Card No-Cost EMI Hidden Interest Calculator — GST on Interest",
  metaDescription:
    "See why Amazon/Flipkart no-cost EMI still costs extra: 18% GST on the bank interest plus processing fee. Effective APR vs cash price.",
  keywords: "no cost emi gst, credit card no cost emi hidden interest, no cost emi true cost india, gst on emi interest 18%",
  calcHref: "/no-cost-emi-calculator/?price=49999&months=6&annualRate=15&processingFee=199",
};

export const emiPresetPageSeo = Object.fromEntries([
  ...BANK_EMI_PRESETS.map((p) => [
    p.file,
    {
      metaTitle: p.metaTitle,
      metaDescription: p.metaDescription,
      keywords: p.keywords,
      sitemapPriority: "0.88",
      sitemapChangefreq: "weekly",
      directAnswer: p.lead,
      geoFormula: `EMI = P × r × (1+r)^n / ((1+r)^n − 1), where r is monthly rate and n is months. Example at ₹50 lakh, ${p.rate.toFixed(2)}%, 20 years: EMI ≈ ₹${Math.round(p.monthly).toLocaleString("en-IN")}. Rates are illustrative (Nov 2026) — not ${p.name}'s official quote.`,
      sections: [
        {
          h2: "Sample ₹50 lakh / 20-year schedule",
          table: { headers: ["Item", "Amount"], rows: p.table },
        },
        {
          h2: "Prepayment vs tenure",
          paragraphs: [
            `A ₹2 lakh yearly prepayment on this sample usually cuts years of interest. Open the <a href="${p.prepayHref}">prepayment calculator with ${p.name} rate filled</a> and compare reducing tenure vs reducing EMI.`,
          ],
        },
      ],
      faqs: [
        {
          q: `Is ${p.rate.toFixed(2)}% the official ${p.name} home loan rate?`,
          a: `No. It is a round number for search landing pages. ${p.name} prices floating rates by repo, CIBIL, and product. Use their sanction letter.`,
        },
        {
          q: "Does this include stamp duty or processing fee?",
          a: "EMI math is principal and interest only. Add processing fee, insurance, and GST separately—or use the no-cost EMI tool for fee GST.",
        },
      ],
      related: [
        { href: "/home-loan-calculator/", label: "Home loan EMI (any rate)" },
        { href: "/home-loan-prepayment-calculator/", label: "Home loan prepayment" },
        { href: "/no-cost-emi-calculator/", label: "No-cost EMI true cost" },
        { href: "/emi-calculator/", label: "Generic EMI calculator" },
      ],
    },
  ]),
  [
    CREDIT_NOCOST_PRESET.file,
    {
      metaTitle: CREDIT_NOCOST_PRESET.metaTitle,
      metaDescription: CREDIT_NOCOST_PRESET.metaDescription,
      keywords: CREDIT_NOCOST_PRESET.keywords,
      sitemapPriority: "0.9",
      sitemapChangefreq: "weekly",
      directAnswer: CREDIT_NOCOST_PRESET.lead,
      geoFormula:
        "No-cost EMI: monthly EMI = cash price ÷ months. Financed principal = present value of those EMIs at the card rate. Interest = cash price − financed principal. Extra cost = 18% GST × interest + processing fee × 1.18.",
      sections: [
        {
          h2: "Why “no-cost” is not free",
          paragraphs: [
            "The brand funds the interest so EMIs add up to the cash price. The bank still books interest, and GST @ 18% on that interest is usually collected from you, along with any card processing fee.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is GST on EMI interest legal?",
          a: "GST on the interest/finance component of EMI and on processing fees is standard in India. This tool estimates it; your card statement is authoritative.",
        },
      ],
      related: [
        { href: "/no-cost-emi-calculator/", label: "No-cost EMI calculator" },
        { href: "/emi-calculator/", label: "EMI calculator" },
        { href: "/gst-calculator/", label: "GST calculator" },
      ],
    },
  ],
]);
