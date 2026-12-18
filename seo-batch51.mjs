/** SEO for US / EU / Africa regional tools + upgrades. */

export const batch51PageSeo = {
  "fica-tax-calculator.html": {
    metaTitle: "FICA Tax Calculator 2026 — Social Security & Medicare",
    metaDescription:
      "Free US FICA calculator: estimate Social Security 6.2% (wage base) and Medicare 1.45% plus Additional Medicare Tax 0.9%. Employee payroll tax tool.",
    keywords:
      "fica tax calculator, social security tax calculator, medicare tax calculator, payroll tax calculator us, fica calculator 2026",
    sitemapPriority: "0.9",
    related: [
      { href: "/paycheck-calculator/", label: "Paycheck calculator" },
      { href: "/self-employment-tax-calculator/", label: "Self-employment tax" },
      { href: "/federal-income-tax-calculator/", label: "Federal income tax" },
      { href: "/401k-calculator/", label: "401(k) calculator" },
    ],
    faqs: [
      {
        q: "What is the Social Security wage base for 2026 and 2027?",
        a: "$184,500 for 2026 and $192,300 for 2027, as announced by the Social Security Administration. Social Security tax stops once your wages for the year pass the base; Medicare has no wage base.",
      },
      {
        q: "Does this include employer FICA?",
        a: "No. It shows the employee share. Employers generally match Social Security and base Medicare.",
      },
    ],
  },
  "self-employment-tax-calculator.html": {
    metaTitle: "Self-Employment Tax Calculator US — SE Tax Estimate",
    metaDescription:
      "Estimate US self-employment tax (15.3% on 92.35% of net earnings) with Social Security wage-base cap. Free SE tax calculator for freelancers.",
    keywords:
      "self employment tax calculator, se tax calculator, freelance tax calculator us, schedule se calculator, self employed social security",
    sitemapPriority: "0.9",
    related: [
      { href: "/fica-tax-calculator/", label: "FICA tax calculator" },
      { href: "/paycheck-calculator/", label: "Paycheck calculator" },
      { href: "/federal-income-tax-calculator/", label: "Federal income tax" },
      { href: "/finance/", label: "Finance hub" },
    ],
    faqs: [
      {
        q: "Why 92.35% of net earnings?",
        a: "IRS Schedule SE applies the SE tax rates to 92.35% of net earnings from self-employment, approximating the employer share deduction.",
      },
    ],
  },
  "nigeria-paye-calculator.html": {
    metaTitle: "Nigeria PAYE Calculator 2026 — New Tax Bands (₦)",
    metaDescription:
      "Estimate Nigeria PAYE with 2026 Tax Act bands (0%–25% on annual taxable income). Free Nigerian salary tax calculator—illustration only.",
    keywords:
      "nigeria paye calculator, nigeria tax calculator 2026, paye nigeria, personal income tax nigeria, nigeria salary tax calculator",
    sitemapPriority: "0.92",
    related: [
      { href: "/africa-vat-calculator/", label: "Africa VAT calculator" },
      { href: "/kenya-paye-calculator/", label: "Kenya PAYE" },
      { href: "/south-africa-paye-calculator/", label: "South Africa PAYE" },
      { href: "/africa/", label: "Africa hub" },
    ],
    faqs: [
      {
        q: "Is this gross or taxable pay?",
        a: "Enter taxable income after pension and other allowed deductions. Gross-to-taxable conversion is not automatic.",
      },
    ],
  },
  "kenya-paye-calculator.html": {
    metaTitle: "Kenya PAYE Calculator — NSSF, SHIF, Housing Levy Net Pay",
    metaDescription:
      "Estimate Kenya take-home pay after NSSF, SHIF, Affordable Housing Levy and PAYE. Free Kenyan salary calculator for 2026 rates.",
    keywords:
      "kenya paye calculator, kenya net salary calculator, nssf calculator kenya, shif calculator, housing levy calculator kenya",
    sitemapPriority: "0.92",
    related: [
      { href: "/mpesa-fee-calculator/", label: "M-Pesa fee calculator" },
      { href: "/africa-vat-calculator/", label: "Africa VAT" },
      { href: "/nigeria-paye-calculator/", label: "Nigeria PAYE" },
      { href: "/africa/", label: "Africa hub" },
    ],
    faqs: [
      {
        q: "Are NSSF caps included?",
        a: "Employee NSSF is modelled at 6% of pay up to KES 108,000 (Year 4 illustration). Confirm live NSSF notices.",
      },
    ],
  },
  "south-africa-paye-calculator.html": {
    metaTitle: "South Africa PAYE Calculator 2026/27 — SARS Tax Brackets",
    metaDescription:
      "Estimate South African income tax using SARS 2026/27 brackets and age rebates. Free SA PAYE / tax calculator—illustration only.",
    keywords:
      "south africa paye calculator, sars tax calculator, south africa income tax calculator, paye calculator sa, tax calculator south africa 2026",
    sitemapPriority: "0.92",
    related: [
      { href: "/africa-vat-calculator/", label: "Africa VAT" },
      { href: "/kenya-paye-calculator/", label: "Kenya PAYE" },
      { href: "/nigeria-paye-calculator/", label: "Nigeria PAYE" },
      { href: "/africa/", label: "Africa hub" },
    ],
    faqs: [
      {
        q: "Does this include UIF?",
        a: "No. UIF and medical tax credits are separate. This page focuses on income tax after rebates.",
      },
    ],
  },
  "africa-vat-calculator.html": {
    metaTitle: "Africa VAT Calculator — Nigeria, Kenya, SA, Ghana, Egypt",
    metaDescription:
      "Add or remove VAT at Nigeria 7.5%, Kenya 16%, South Africa 15%, Ghana 15%, or Egypt 14%. Free Africa VAT calculator.",
    keywords:
      "africa vat calculator, nigeria vat calculator, kenya vat calculator, south africa vat calculator, ghana vat, egypt vat",
    sitemapPriority: "0.9",
    related: [
      { href: "/vat-calculator/", label: "VAT calculator" },
      { href: "/eu-vat-calculator/", label: "EU VAT calculator" },
      { href: "/gst-calculator/", label: "India GST calculator" },
      { href: "/africa/", label: "Africa hub" },
    ],
  },
  "mpesa-fee-calculator.html": {
    metaTitle: "M-Pesa Fee Calculator Kenya — Send Money Charges",
    metaDescription:
      "Estimate Safaricom M-Pesa customer-to-customer send fees by amount (KES). Free M-Pesa charges calculator—confirm live tariff in the app.",
    keywords:
      "mpesa fee calculator, mpesa charges, safaricom send money charges, mpesa tariff calculator, m-pesa transaction fee",
    sitemapPriority: "0.91",
    related: [
      { href: "/kenya-paye-calculator/", label: "Kenya PAYE" },
      { href: "/africa-vat-calculator/", label: "Africa VAT" },
      { href: "/upi-payment-link-generator/", label: "UPI payment link" },
      { href: "/africa/", label: "Africa hub" },
    ],
    faqs: [
      {
        q: "Are these official Safaricom fees?",
        a: "No. Bands are illustrative. Always use the fee shown in M-Pesa before confirming a transfer.",
      },
    ],
  },
  "paycheck-calculator.html": {
    metaTitle: "Paycheck Calculator US — Take-Home Pay After Tax",
    metaDescription:
      "Estimate US take-home pay from gross salary with federal-style withholding illustration. Free paycheck calculator—pair with FICA and state tax tools.",
    keywords:
      "paycheck calculator, take home pay calculator, salary calculator us, net pay calculator, biweekly paycheck calculator",
    sitemapPriority: "0.9",
    related: [
      { href: "/fica-tax-calculator/", label: "FICA tax calculator" },
      { href: "/federal-income-tax-calculator/", label: "Federal income tax" },
      { href: "/self-employment-tax-calculator/", label: "Self-employment tax" },
      { href: "/sales-tax-calculator/", label: "Sales tax calculator" },
    ],
  },
  "sales-tax-calculator.html": {
    metaTitle: "Sales Tax Calculator US — Add or Remove Sales Tax",
    metaDescription:
      "Add or remove US sales tax from a price with a custom rate. Free sales tax calculator for receipts and invoices.",
    keywords:
      "sales tax calculator, us sales tax calculator, add sales tax, remove sales tax, sales tax rate calculator",
    sitemapPriority: "0.88",
    related: [
      { href: "/reverse-sales-tax-calculator/", label: "Reverse sales tax" },
      { href: "/vat-calculator/", label: "VAT calculator" },
      { href: "/tip-calculator/", label: "Tip calculator" },
      { href: "/finance/", label: "Finance hub" },
    ],
  },
  "vat-calculator.html": {
    metaTitle: "VAT Calculator Europe — Add or Remove VAT Free",
    metaDescription:
      "Add or remove VAT at any EU rate (20%, 21%, 19%, custom). Free VAT calculator for invoices—pair with country-specific EU VAT tools.",
    keywords:
      "vat calculator, eu vat calculator, add vat, remove vat, vat calculator europe, vat inclusive calculator",
    sitemapPriority: "0.9",
    related: [
      { href: "/eu-vat-calculator/", label: "EU VAT by country" },
      { href: "/reverse-vat-calculator/", label: "Reverse VAT" },
      { href: "/africa-vat-calculator/", label: "Africa VAT" },
      { href: "/gcc-vat-calculator/", label: "GCC VAT" },
      { href: "/eu/", label: "Europe hub" },
    ],
  },
};
