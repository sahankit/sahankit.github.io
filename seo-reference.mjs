/** SEO for linkable India reference guides (citation-friendly). */

import { SITE_NAME } from "./seo-build.mjs";
import {
  INDIA_INCOME_TAX_FY,
  NEW_REGIME_SLAB_SUMMARY,
  REBATE_87A_NEW_TAXABLE_MAX,
} from "./india-tax-fy.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;
const FY_S = INDIA_INCOME_TAX_FY.fyShort;
const AY = INDIA_INCOME_TAX_FY.ayLabel;
const SLABS = INDIA_INCOME_TAX_FY.slabsGuidePath;

export const referencePageSeo = {
  "guides/india-income-tax-slabs-fy-2026-27.html": {
    metaTitle: `India Income Tax Slabs FY ${FY} — New & Old Regime Reference`,
    metaDescription: `Current income tax slab rates for FY ${FY} (AY ${AY}): new regime vs old regime for residents below 60. Quick reference—confirm on Income Tax portal.`,
    keywords: `income tax slabs ${FY_S}, new tax regime slabs, old tax regime slabs India, FY ${FY_S} tax rates, section 87A rebate`,
    directAnswer: `For FY ${FY}, the new regime uses stepped slabs from nil up to ₹4 lakh through 30% above ₹24 lakh taxable income, with a ₹75,000 salary standard deduction and section 87A up to ₹12 lakh taxable income. The old regime keeps the classic 5%/20%/30% slabs and allows Chapter VI-A deductions such as 80C and HRA.`,
    sections: [
      {
        h2: "New tax regime slabs (resident &lt; 60)",
        list: [
          "₹0–4 lakh: nil",
          "₹4–8 lakh: 5%",
          "₹8–12 lakh: 10%",
          "₹12–16 lakh: 15%",
          "₹16–20 lakh: 20%",
          "₹20–24 lakh: 25%",
          "Above ₹24 lakh: 30%",
        ],
        paragraphs: [
          `Standard deduction on salary is ₹75,000 in the new regime. Section 87A can zero out tax when taxable income (after standard deduction) does not exceed ₹${REBATE_87A_NEW_TAXABLE_MAX / 100000} lakh, subject to current law. Slab summary: ${NEW_REGIME_SLAB_SUMMARY}`,
        ],
      },
      {
        h2: "Old tax regime slabs (resident &lt; 60)",
        list: [
          "₹0–2.5 lakh: nil",
          "₹2.5–5 lakh: 5%",
          "₹5–10 lakh: 20%",
          "Above ₹10 lakh: 30%",
        ],
        paragraphs: [
          "Standard deduction on salary is ₹50,000. Eligible deductions under Chapter VI-A (80C, 80D, HRA, housing loan interest, etc.) apply only in the old regime.",
        ],
      },
      {
        h2: "Cess and disclaimer",
        paragraphs: [
          "Health and education cess at 4% applies on tax after rebate. Surcharge and special incomes are not covered here. Last updated for illustration tools on " +
            SITE_NAME +
            "—verify before filing.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which regime is default for salaried employees?",
        a: "The new regime is often the default unless you opt into the old regime through your employer or return, subject to current rules.",
      },
      {
        q: "Can I switch regime every year?",
        a: "Many salaried taxpayers can choose each financial year. Business taxpayers may face lock-in—check current Income Tax rules.",
      },
    ],
    related: [
      { href: "/income-tax-calculator/", label: "Income tax calculator (compare regimes)" },
      { href: "/hra-calculator/", label: "HRA calculator" },
      { href: "/guides/india-advance-tax-calendar/", label: "Advance tax calendar" },
      { href: "/india/", label: "India utilities hub" },
    ],
  },
  "guides/india-gst-rates-reference.html": {
    metaTitle: "India GST Rates Reference — Common Goods & Services",
    metaDescription:
      "Quick reference for common GST rates in India: 0%, 5%, 18%, 40% and special rates. Confirm on GST portal or CBIC notifications before invoicing.",
    keywords: "GST rates India, GST rate list, 5 percent GST, 18 percent GST, GST on food, GST reference",
    directAnswer:
      "Since 22 September 2025 most goods and services in India are taxed at 5% or 18% GST, and luxury and harmful goods at 40%. Some essentials are exempt. Always match the HSN or SAC code on the invoice.",
    sections: [
      {
        h2: "Standard rate bands (indicative)",
        list: [
          "<strong>0% / exempt:</strong> loose atta and rice, fresh and UHT milk, bread, printed books, individual life and health insurance",
          "<strong>5%:</strong> packaged food staples, most medicines, soap, shampoo, clothes and footwear up to ₹2,500, economy air travel",
          "<strong>3%:</strong> gold, silver and jewellery",
          "<strong>18%:</strong> most services, electronics, cement, small cars, business-class air travel, IT services (SAC)",
          "<strong>40%:</strong> larger cars and SUVs, aerated drinks, pan masala, tobacco products such as cigarettes",
        ],
      },
      {
        h2: "Composition & reverse charge (remember)",
        paragraphs: [
          "Composition dealers pay tax at a fixed turnover percentage and generally cannot collect GST on invoices. Reverse charge applies when registered persons buy from unregistered suppliers in notified cases—use the GST calculator and your CA for filing decisions.",
        ],
      },
    ],
    faqs: [
      { q: "Is this an official GST rate list?", a: "No. It is a simplified reference for common categories. Use the GST portal or notifications for compliance." },
      { q: "How do I find GST for my HSN code?", a: "Use the HSN GST rate finder tool and cross-check the CBIC rate schedule for your exact code." },
    ],
    related: [
      { href: "/gst-calculator/", label: "GST calculator" },
      { href: "/hsn-gst-rate-finder/", label: "HSN GST rate finder" },
      { href: "/india-invoice/", label: "GST invoice template" },
      { href: "/india/", label: "India hub" },
    ],
  },
  "guides/india-advance-tax-calendar.html": {
    metaTitle: `Advance Tax Due Dates India FY ${FY} — Instalment Calendar`,
    metaDescription:
      "Advance tax instalment due dates for individuals and companies in India: 15 June, 15 Sept, 15 Dec, 15 March. Penalty notes under Sections 234B and 234C.",
    keywords: `advance tax due date, advance tax instalments India, 15 june advance tax, section 234C, FY ${FY_S} advance tax`,
    directAnswer:
      "Advance tax is paid in four instalments—typically 15% by 15 June, 45% by 15 September, 75% by 15 December, and 100% by 15 March for the financial year.",
    sections: [
      {
        h2: "Instalment schedule (FY)",
        list: [
          "<strong>15 June:</strong> 15% of annual tax liability",
          "<strong>15 September:</strong> 45% cumulative",
          "<strong>15 December:</strong> 75% cumulative",
          "<strong>15 March:</strong> 100% cumulative",
        ],
        paragraphs: [
          "If tax payable after TDS/TCS is ₹10,000 or more in a year, advance tax generally applies. Senior citizens without business income may be exempt—check current rules.",
        ],
      },
      {
        h2: "Penalties (overview)",
        paragraphs: [
          "Section 234B may apply for short payment of advance tax; Section 234C for deferment of instalments. Pay through the Income Tax portal challan (advance tax) and keep receipts.",
        ],
      },
    ],
    faqs: [
      { q: "Does salary TDS count toward advance tax?", a: "Employer TDS reduces your net advance tax due. Estimate balance liability with the income tax calculator." },
      { q: "Are these dates for companies too?", a: "Companies and many non-individual taxpayers follow the same quarterly pattern; verify for special cases." },
    ],
    related: [
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: SLABS, label: `Tax slabs FY ${FY}` },
      { href: "/finance/", label: "Finance hub" },
    ],
  },
};