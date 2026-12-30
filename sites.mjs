/** Micro-site hubs (separate landing “sites” on the same domain). */

import { canonicalFromFile } from "./seo-build.mjs";
import { HUB_ICON, iconSvg, iconTile, toolCardHtml } from "./ui-icons.mjs";
import { QUIZ_BANK } from "./quiz-bank.mjs";
import { generateQuizClientScript } from "./quiz-hourly.mjs";

export const micrositeDefs = [
  {
    slug: "finance",
    title: "Finance Calculators — US, EU/UK & India Tax, Mortgage, VAT",
    desc: "Free finance calculators: US mortgage and tax, EU VAT, UK stamp duty and take-home pay, plus India income tax, GST, SIP, FD, EMI.",
    keywords: "mortgage calculator, vat calculator, uk stamp duty calculator, finance calculator, India GST SIP EMI calculator",
    hero: "Finance calculators",
    blurb: "US and India money math in your browser. Estimates only—not tax or financial advice.",
    groups: [
      {
        title: "India tax & salary",
        paths: [
          "/income-tax-calculator.html",
          "/old-vs-new-tax-regime-calculator.html",
          "/salary-hike-calculator.html",
          "/eighth-pay-commission-calculator.html",
          "/hra-calculator.html",
          "/salary-calculator.html",
          "/tds-calculator.html",
        ],
      },
      {
        title: "Prices & exchange rates today",
        paths: ["/live-currency-converter.html", "/gold-silver-price-today.html", "/gold-jewellery-price-calculator.html"],
      },
      {
        title: "Loans & EMI",
        paths: [
          "/emi-calculator.html",
          "/home-loan-calculator.html",
          "/car-loan-calculator.html",
          "/mortgage-calculator.html",
          "/uk-mortgage-calculator.html",
          "/home-loan-prepayment-calculator.html",
        ],
      },
      {
        title: "US payroll & tax",
        paths: [
          "/paycheck-calculator.html",
          "/fica-tax-calculator.html",
          "/self-employment-tax-calculator.html",
          "/federal-income-tax-calculator.html",
          "/sales-tax-calculator.html",
        ],
      },
      {
        title: "GST & invoicing",
        paths: [
          "/gst-calculator.html",
          "/gst-inclusive-calculator.html",
          "/gst-interest-late-fee-calculator.html",
          "/india-invoice.html",
        ],
      },
      {
        title: "Africa PAYE & VAT",
        paths: [
          "/nigeria-paye-calculator.html",
          "/kenya-paye-calculator.html",
          "/south-africa-paye-calculator.html",
          "/africa-vat-calculator.html",
          "/mpesa-fee-calculator.html",
        ],
      },
      {
        title: "Middle East VAT & EOS",
        paths: [
          "/uae-vat-calculator.html",
          "/saudi-vat-calculator.html",
          "/uae-corporate-tax-calculator.html",
          "/uae-gratuity-calculator.html",
          "/zakat-calculator.html",
          "/egypt-income-tax-calculator.html",
        ],
      },
      {
        title: "Philippines payroll",
        paths: [
          "/philippines-salary-calculator.html",
          "/bir-withholding-tax-calculator.html",
          "/sss-contribution-calculator.html",
          "/philhealth-contribution-calculator.html",
          "/pag-ibig-contribution-calculator.html",
          "/13th-month-pay-calculator.html",
        ],
      },
      {
        title: "Investing & savings",
        paths: [
          "/sip-calculator.html",
          "/step-up-sip-calculator.html",
          "/fd-calculator.html",
          "/rd-calculator.html",
          "/xirr-calculator.html",
        ],
      },
    ],
    toolPaths: [
      "/mortgage-calculator.html",
      "/vat-calculator.html",
      "/uk-mortgage-calculator.html",
      "/uk-stamp-duty-calculator.html",
      "/uk-take-home-pay-calculator.html",
      "/federal-income-tax-calculator.html",
      "/paycheck-calculator.html",
      "/fha-loan-calculator.html",
      "/social-security-calculator.html",
      "/debt-snowball-calculator.html",
      "/car-lease-calculator.html",
      "/old-vs-new-tax-regime-calculator.html",
      "/income-tax-calculator.html",
      "/hra-calculator.html",
      "/home-loan-calculator.html",
      "/gst-inclusive-calculator.html",
      "/gst-calculator.html",
      "/india-invoice.html",
      "/inr-words.html",
      "/sip-calculator.html",
      "/step-up-sip-calculator.html",
      "/retirement-calculator.html",
      "/emi-calculator.html",
      "/home-loan-calculator.html",
      "/fd-calculator.html",
      "/rd-calculator.html",
      "/compound-interest.html",
      "/simple-interest.html",
      "/salary-calculator.html",
      "/epf-calculator.html",
      "/dti-calculator.html",
      "/loan-to-value-calculator.html",
      "/debt-payoff-calculator.html",
      "/credit-card-payoff-calculator.html",
      "/house-affordability-calculator.html",
      "/reverse-sales-tax-calculator.html",
      "/markup-calculator.html",
      "/overtime-calculator.html",
      "/commission-calculator.html",
      "/pro-rata-calculator.html",
      "/swp-calculator.html",
      "/npv-calculator.html",
      "/present-value-calculator.html",
      "/emergency-fund-calculator.html",
      "/cap-rate-calculator.html",
      "/irr-calculator.html",
      "/rental-yield-calculator.html",
      "/savings-goal-calculator.html",
      "/mortgage-payment-calculator.html",
      "/rent-vs-buy-calculator.html",
      "/home-loan-prepayment-calculator.html",
      "/xirr-calculator.html",
      "/sukanya-samriddhi-calculator.html",
    ],
    faqs: [
      { q: "Are these official bank or tax tools?", a: "No. They are quick calculators for education and planning." },
    ],
  },
  {
    slug: "dev",
    title: "Developer Tools Online — Hash, Base64, UUID, JSON & Cron",
    desc: "Developer utilities in the browser: SHA-256, Base64, UUID, password generator, JSON formatter, cron helper, QR codes.",
    keywords: "developer tools online, hash generator, base64 encoder, uuid generator, json formatter",
    hero: "Developer utilities",
    blurb: "Encode, hash, and generate identifiers locally—nothing sent to a server.",
    groups: [
      {
        title: "Hash, JWT & crypto",
        paths: ["/hash-generator.html", "/jwt-decoder.html", "/jwt-generator.html", "/password-generator.html"],
      },
      {
        title: "JSON, XML & data",
        paths: [
          "/json-formatter.html",
          "/csv-to-json.html",
          "/json-to-csv.html",
          "/json-to-xml-converter.html",
          "/xml-to-json-converter.html",
        ],
      },
      {
        title: "Generators",
        paths: ["/uuid-generator.html", "/base64-encoder.html", "/otp-generator.html", "/mock-data-generator.html"],
      },
    ],
    toolPaths: [
      "/what-is-my-ip.html",
      "/regex-builder.html",
      "/regex-tester.html",
      "/jwt-generator.html",
      "/jwt-decoder.html",
      "/iban-validator.html",
      "/test-credit-card-generator.html",
      "/hash-generator.html",
      "/base64-encoder.html",
      "/uuid-generator.html",
      "/password-generator.html",
      "/random-string-generator.html",
      "/nanoid-generator.html",
      "/otp-generator.html",
      "/json-formatter.html",
      "/jwt-decoder.html",
      "/url-encoder.html",
      "/html-entities.html",
      "/random-number.html",
      "/cron-helper.html",
      "/qr-code-generator.html",
      "/barcode-generator.html",
      "/csv-to-json.html",
      "/json-to-csv.html",
      "/number-base-converter.html",
      "/extract-urls.html",
      "/user-agent.html",
      "/epoch-converter.html",
      "/passphrase-generator.html",
      "/spf-record-generator.html",
      "/dmarc-record-generator.html",
      "/htaccess-redirect-generator.html",
      "/json-to-xml-converter.html",
      "/xml-to-json-converter.html",
      "/sql-formatter.html",
      "/mock-data-generator.html",
      "/minify-css.html",
      "/html-formatter.html",
      "/favicon-generator.html",
    ],
    faqs: [{ q: "Is input uploaded?", a: "No for hash, Base64, UUID, and password tools—they run in your browser." }],
  },
  {
    slug: "seo-lab",
    title: "Free SEO Tools — Domain Age, Meta Tags & Content Counters",
    desc: "SEO helpers: domain age lookup, word counter, character counter, reading time, and SEO checklist guide.",
    keywords: "SEO tools free, domain age, word counter SEO",
    hero: "SEO lab",
    blurb: "Research domains and tune on-page content length before you publish.",
    toolPaths: [
      "/youtube-title-character-counter.html",
      "/open-graph-tag-generator.html",
      "/serp-snippet-preview.html",
      "/schema-markup-generator.html",
      "/instagram-caption-counter.html",
      "/tiktok-caption-counter.html",
      "/facebook-character-counter.html",
      "/pinterest-description-counter.html",
      "/sitemap-xml-generator.html",
      "/canonical-tag-generator.html",
      "/hreflang-tag-generator.html",
      "/youtube-tags-generator.html",
      "/amazon-title-character-counter.html",
      "/reddit-title-character-counter.html",
      "/ebay-title-character-counter.html",
      "/etsy-title-character-counter.html",
      "/meta-keywords-from-text.html",
      "/ai-meta-description-generator.html",
      "/discord-character-counter.html",
      "/headline-analyzer.html",
      "/twitter-character-counter.html",
      "/linkedin-character-counter.html",
      "/keyword-density-checker.html",
      "/meta-description-checker.html",
      "/osint-search.html",
      "/domain-age.html",
      "/meta-tag-generator.html",
      "/robots-txt-generator.html",
      "/word-counter.html",
      "/character-counter.html",
      "/reading-time.html",
      "/word-frequency.html",
      "/slug-generator.html",
      "/days-between-dates.html",
    ],
    guidePaths: ["/guides/seo-checklist.html"],
    faqs: [{ q: "Does domain age guarantee rankings?", a: "No. Content quality and relevance matter more." }],
  },
  {
    slug: "osint",
    title: "OSINT Tools — Username, Domain & Public Search Links",
    desc: "Free OSINT hub: username links, domain certs, DNS, IP lookups, Google dorks, and breach index links. Public sources only.",
    keywords: "osint tools, osint search hub, domain investigation, username search",
    hero: "OSINT research hub",
    blurb: "Build links to public OSINT sources. For authorized security research and due diligence only.",
    toolPaths: [
      "/osint-search.html",
      "/domain-age.html",
      "/extract-urls.html",
      "/extract-emails.html",
      "/extract-phone-numbers.html",
      "/url-parser.html",
      "/cidr-calculator.html",
      "/netmask-to-cidr.html",
      "/ipv4-to-decimal.html",
      "/user-agent.html",
    ],
    faqs: [
      {
        q: "Does this hub run OSINT scans?",
        a: "No. It lists tools and link builders. Lookups happen on third-party sites you open yourself.",
      },
    ],
  },
  {
    slug: "india",
    title: "India Online Tools — Tax, GST, UPI, PAN & Finance Calculators",
    desc: "India toolkit: income tax new vs old regime, GST, PPF, gratuity, UPI/PAN/IFSC checks, invoices, SIP, EMI, and rupees in words.",
    keywords: "India tools online, income tax India, GST calculator, UPI PAN IFSC",
    hero: "India utilities",
    blurb: "Tax, IDs, invoices, and savings calculators for India—browser-only, not government official.",
    groups: [
      {
        title: "Tax & salary",
        paths: [
          "/income-tax-calculator.html",
          "/salary-breakup-calculator.html",
          "/salary-hike-calculator.html",
          "/eighth-pay-commission-calculator.html",
          "/hra-calculator.html",
          "/ctc-to-in-hand-calculator.html",
          "/advance-tax-calculator.html",
          "/tds-calculator.html",
          "/section-80c-calculator.html",
        ],
      },
      {
        title: "Loans & EMI",
        paths: [
          "/emi-calculator.html",
          "/home-loan-calculator.html",
          "/car-loan-calculator.html",
          "/personal-loan-calculator.html",
          "/education-loan-calculator.html",
          "/bike-loan-calculator.html",
          "/gold-loan-calculator.html",
        ],
      },
      {
        title: "GST & invoicing",
        paths: [
          "/gst-calculator.html",
          "/gst-inclusive-calculator.html",
          "/gst-interest-late-fee-calculator.html",
          "/india-invoice.html",
          "/gstin-format-checker.html",
          "/e-way-bill-format-checker.html",
        ],
      },
      {
        title: "ID & format validators",
        paths: [
          "/pan-format.html",
          "/ifsc-format.html",
          "/upi-id-format.html",
          "/aadhaar-format-checker.html",
          "/pincode-format.html",
        ],
      },
      {
        title: "Savings & retirement",
        paths: [
          "/ppf-calculator.html",
          "/epf-calculator.html",
          "/gratuity-calculator.html",
          "/sukanya-samriddhi-calculator.html",
          "/fd-calculator.html",
          "/rd-calculator.html",
          "/sip-calculator.html",
          "/step-up-sip-calculator.html",
          "/swp-calculator.html",
          "/lumpsum-investment-calculator.html",
        ],
      },
      {
        title: "Travel",
        paths: [
          "/visa-requirements-india.html",
          "/passport-size-photo.html",
        ],
      },
    ],
    toolPaths: [
      "/income-tax-calculator.html",
      "/salary-breakup-calculator.html",
      "/salary-hike-calculator.html",
      "/eighth-pay-commission-calculator.html",
      "/hra-calculator.html",
      "/home-loan-calculator.html",
      "/car-loan-calculator.html",
      "/step-up-sip-calculator.html",
      "/gst-inclusive-calculator.html",
      "/gst-calculator.html",
      "/gst-interest-late-fee-calculator.html",
      "/whatsapp-link.html",
      "/attendance-calculator.html",
      "/gratuity-calculator.html",
      "/epf-calculator.html",
      "/swp-calculator.html",
      "/lumpsum-investment-calculator.html",
      "/ppf-calculator.html",
      "/sukanya-samriddhi-calculator.html",
      "/home-loan-prepayment-calculator.html",
      "/xirr-calculator.html",
      "/upi-id-format.html",
      "/pan-format.html",
      "/ifsc-format.html",
      "/pincode-format.html",
      "/india-invoice.html",
      "/visa-requirements-india.html",
      "/inr-words.html",
      "/sip-calculator.html",
      "/emi-calculator.html",
      "/fd-calculator.html",
      "/rd-calculator.html",
      "/electricity-bill.html",
      "/personal-loan-calculator.html",
      "/business-loan-calculator.html",
      "/mutual-fund-returns-calculator.html",
      "/ltcg-tax-calculator.html",
      "/rent-receipt-generator.html",
      "/leave-encashment-calculator.html",
      "/professional-tax-calculator.html",
      "/aadhaar-format-checker.html",
      "/stamp-duty-calculator.html",
      "/education-loan-calculator.html",
      "/bike-loan-calculator.html",
      "/gold-loan-calculator.html",
      "/tds-calculator.html",
      "/stcg-tax-calculator.html",
      "/salary-slip-generator.html",
      "/gstin-format-checker.html",
      "/e-way-bill-format-checker.html",
      "/section-80c-calculator.html",
      "/advance-tax-calculator.html",
      "/ctc-to-in-hand-calculator.html",
      "/pf-withdrawal-calculator.html",
      "/kmpl-calculator.html",
      "/passport-size-photo.html",
      "/reduce-image-size-in-kb.html",
    ],
    guidePaths: [
      "/guides/india-income-tax-slabs-fy-2026-27.html",
      "/guides/india-new-vs-old-regime-breakeven.html",
      "/guides/india-87a-marginal-relief.html",
      "/guides/gst-inclusive-vs-exclusive.html",
      "/guides/india-advance-tax-calendar.html",
    ],
    faqs: [
      { q: "Are PAN or UPI checks official?", a: "No. Format and pattern helpers only—not NPCI or Income Tax verification." },
    ],
  },
  {
    slug: "health",
    title: "Health Calculators — BMI, Calories, BMR, TDEE & Pregnancy",
    desc: "Free health calculators: daily calories, BMR, BMI, body fat, TDEE, pregnancy due date, water intake, and macro estimates. Not medical advice.",
    keywords: "calorie calculator, bmr calculator, bmi calculator, tdee calculator, pregnancy due date calculator",
    hero: "Health calculators",
    blurb: "Calorie, weight, and pregnancy estimators in your browser—for planning only, not diagnosis.",
    toolPaths: [
      "/calorie-calculator.html",
      "/bmr-calculator.html",
      "/bmi-calculator.html",
      "/tdee-calculator.html",
      "/calorie-deficit-calculator.html",
      "/body-fat-calculator.html",
      "/water-intake-calculator.html",
      "/protein-intake-calculator.html",
      "/pregnancy-due-date-calculator.html",
      "/blood-alcohol-calculator.html",
      "/calories-burned-walking-calculator.html",
      "/calories-burned-running-calculator.html",
    ],
    faqs: [
      { q: "Are these medical calculators?", a: "No. They use common formulas for education. Talk to a clinician for health decisions." },
    ],
  },
  {
    slug: "eu",
    title: "Europe Calculators — VAT, UK Tax, Mortgage & Currency",
    desc: "EU and UK calculators: VAT and reverse VAT by country, UK stamp duty, mortgage, take-home pay, income tax for France, Germany, Spain, Ireland, fuel L/100km, and EUR/GBP conversion.",
    keywords: "eu vat calculator, uk stamp duty calculator, uk income tax calculator, europe calculator, vat calculator eu",
    hero: "Europe calculators",
    blurb: "VAT, UK property and pay, and major EU country tax estimates—browser only, not tax advice.",
    toolPaths: [
      "/vat-calculator.html",
      "/reverse-vat-calculator.html",
      "/eu-vat-calculator.html",
      "/uk-mortgage-calculator.html",
      "/uk-stamp-duty-calculator.html",
      "/uk-income-tax-calculator.html",
      "/uk-national-insurance-calculator.html",
      "/uk-take-home-pay-calculator.html",
      "/euro-to-pound-calculator.html",
      "/pound-to-euro-calculator.html",
      "/euro-to-usd-calculator.html",
      "/france-income-tax-calculator.html",
      "/germany-income-tax-calculator.html",
      "/spain-income-tax-calculator.html",
      "/ireland-income-tax-calculator.html",
      "/netherlands-mortgage-calculator.html",
      "/l-per-100km-calculator.html",
      "/eu-fuel-cost-calculator.html",
      "/mph-to-kph-converter.html",
      "/kph-to-mph-converter.html",
      "/iban-validator.html",
    ],
    faqs: [
      {
        q: "Are these official EU or HMRC calculators?",
        a: "No. Quick estimates for planning. UK stamp duty and tax rules change; confirm with HMRC or your tax authority.",
      },
    ],
  },
  {
    slug: "africa",
    title: "Africa Calculators — PAYE, VAT, CIT & M-Pesa Fees",
    desc: "Africa money tools: Nigeria/Kenya/SA/Ghana PAYE, country VAT, corporate tax, UIF, Egypt tax, and M-Pesa send fees.",
    keywords:
      "africa tax calculator, nigeria paye calculator, kenya paye calculator, south africa paye, ghana paye, nigeria vat calculator, kenya vat, sars vat, uif calculator, nigeria corporate tax, mpesa fee calculator, egypt income tax",
    hero: "Africa calculators",
    blurb: "PAYE, VAT, company tax and mobile-money fee estimates for major African markets—browser only, not tax authority advice.",
    groups: [
      {
        title: "PAYE & take-home",
        paths: [
          "/nigeria-paye-calculator.html",
          "/kenya-paye-calculator.html",
          "/south-africa-paye-calculator.html",
          "/ghana-paye-calculator.html",
          "/egypt-income-tax-calculator.html",
          "/uif-calculator.html",
        ],
      },
      {
        title: "VAT by country",
        paths: [
          "/nigeria-vat-calculator.html",
          "/kenya-vat-calculator.html",
          "/south-africa-vat-calculator.html",
          "/egypt-vat-calculator.html",
          "/africa-vat-calculator.html",
        ],
      },
      {
        title: "Corporate tax & payments",
        paths: [
          "/nigeria-corporate-tax-calculator.html",
          "/kenya-corporate-tax-calculator.html",
          "/mpesa-fee-calculator.html",
        ],
      },
    ],
    toolPaths: [
      "/nigeria-paye-calculator.html",
      "/kenya-paye-calculator.html",
      "/south-africa-paye-calculator.html",
      "/ghana-paye-calculator.html",
      "/egypt-income-tax-calculator.html",
      "/uif-calculator.html",
      "/nigeria-vat-calculator.html",
      "/kenya-vat-calculator.html",
      "/south-africa-vat-calculator.html",
      "/egypt-vat-calculator.html",
      "/africa-vat-calculator.html",
      "/nigeria-corporate-tax-calculator.html",
      "/kenya-corporate-tax-calculator.html",
      "/mpesa-fee-calculator.html",
      "/vat-calculator.html",
      "/live-currency-converter.html",
    ],
    faqs: [
      {
        q: "Are these official FIRS / KRA / SARS / GRA tools?",
        a: "No. Independent estimates for planning. Confirm rates and remittances with your local tax authority or payroll provider.",
      },
    ],
  },
  {
    slug: "middle-east",
    title: "Middle East Calculators — GCC VAT, EOS, CT & Zakat",
    desc: "Gulf & MENA tools: UAE/Saudi/Bahrain/Oman VAT, UAE corporate tax 9%, UAE salary, gratuity/EOS, Egypt tax, and zakat calculator.",
    keywords:
      "middle east vat calculator, uae vat calculator, saudi vat calculator, dubai gratuity calculator, uae corporate tax, zakat calculator, egypt income tax, gcc vat, bahrain vat, oman vat",
    hero: "Middle East calculators",
    blurb: "VAT, corporate tax, salary, end-of-service and zakat estimates for UAE, Saudi Arabia, Qatar, Bahrain, Oman and Egypt—browser only.",
    groups: [
      {
        title: "VAT",
        paths: [
          "/uae-vat-calculator.html",
          "/saudi-vat-calculator.html",
          "/bahrain-vat-calculator.html",
          "/oman-vat-calculator.html",
          "/egypt-vat-calculator.html",
          "/gcc-vat-calculator.html",
        ],
      },
      {
        title: "End of service / salary",
        paths: [
          "/uae-gratuity-calculator.html",
          "/saudi-end-of-service-calculator.html",
          "/qatar-gratuity-calculator.html",
          "/uae-salary-calculator.html",
        ],
      },
      {
        title: "Corporate tax & zakat",
        paths: [
          "/uae-corporate-tax-calculator.html",
          "/zakat-calculator.html",
          "/egypt-income-tax-calculator.html",
        ],
      },
    ],
    toolPaths: [
      "/uae-vat-calculator.html",
      "/saudi-vat-calculator.html",
      "/bahrain-vat-calculator.html",
      "/oman-vat-calculator.html",
      "/egypt-vat-calculator.html",
      "/gcc-vat-calculator.html",
      "/uae-gratuity-calculator.html",
      "/saudi-end-of-service-calculator.html",
      "/qatar-gratuity-calculator.html",
      "/uae-salary-calculator.html",
      "/uae-corporate-tax-calculator.html",
      "/zakat-calculator.html",
      "/egypt-income-tax-calculator.html",
      "/live-currency-converter.html",
      "/percentage-calculator.html",
    ],
    faqs: [
      {
        q: "Are these official FTA / ZATCA / MOHRE tools?",
        a: "No. Independent estimates for planning. Confirm VAT filings and end-of-service settlements with the relevant authority, free zone, or your adviser.",
      },
    ],
  },
  {
    slug: "philippines",
    title: "Philippines Calculators — BIR, SSS, PhilHealth & Pag-IBIG",
    desc: "Philippines payroll tools: net salary, BIR withholding tax, SSS, PhilHealth, Pag-IBIG, 13th month pay, and annual TRAIN income tax.",
    keywords:
      "philippines salary calculator, bir withholding tax calculator, sss contribution calculator, philhealth calculator, pag ibig calculator, 13th month pay calculator, philippines income tax",
    hero: "Philippines calculators",
    blurb: "Sweldo, BIR tax and mandatory contribution estimates for Filipino employees—browser only, not BIR advice.",
    groups: [
      {
        title: "Salary & tax",
        paths: [
          "/philippines-salary-calculator.html",
          "/bir-withholding-tax-calculator.html",
          "/philippines-income-tax-calculator.html",
          "/13th-month-pay-calculator.html",
        ],
      },
      {
        title: "Contributions",
        paths: [
          "/sss-contribution-calculator.html",
          "/philhealth-contribution-calculator.html",
          "/pag-ibig-contribution-calculator.html",
        ],
      },
    ],
    toolPaths: [
      "/philippines-salary-calculator.html",
      "/bir-withholding-tax-calculator.html",
      "/philippines-income-tax-calculator.html",
      "/13th-month-pay-calculator.html",
      "/sss-contribution-calculator.html",
      "/philhealth-contribution-calculator.html",
      "/pag-ibig-contribution-calculator.html",
      "/percentage-calculator.html",
      "/live-currency-converter.html",
    ],
    faqs: [
      {
        q: "Are these official BIR / SSS tools?",
        a: "No. Independent estimates for planning. Confirm withholding and contributions with BIR, SSS, PhilHealth, Pag-IBIG, or your payroll provider.",
      },
    ],
  },
  {
    slug: "security",
    title: "Security Tools — Hash, JWT, Password & Crypto Utilities",
    desc: "Security utilities in the browser: SHA-256, SHA-1, MD5, HMAC, JWT decode, password generator, Luhn, and API keys.",
    keywords: "security tools online, hash generator, jwt decoder, password strength",
    hero: "Security & crypto tools",
    blurb: "Hash, encode, and audit strings locally. Secrets stay on your device unless you paste them elsewhere.",
    toolPaths: [
      "/hash-generator.html",
      "/sha1-hash.html",
      "/md5-hash.html",
      "/hmac-generator.html",
      "/jwt-decoder.html",
      "/password-generator.html",
      "/passphrase-generator.html",
      "/password-strength.html",
      "/file-checksum-checker.html",
      "/api-key-generator.html",
      "/luhn-checker.html",
      "/base64-encoder.html",
      "/base32-encoder.html",
      "/rot13-encoder.html",
      "/hex-encoder.html",
      "/random-token-generator.html",
      "/password-entropy-calculator.html",
    ],
    faqs: [
      { q: "Are hashes sent to a server?", a: "No for Web Crypto tools on this site—they run in your browser." },
    ],
  },
  {
    slug: "design",
    title: "Design & PDF Tools — Colors, Gradients, QR & Image Utilities",
    desc: "Design and file tools: color contrast, CSS gradients, QR codes, PDF merge, and image compression.",
    keywords: "design tools online, gradient generator, compress image",
    hero: "Design & media",
    blurb: "Pick colors, export gradients, merge PDFs, and compress images on your device.",
    toolPaths: [
      "/compress-pdf.html",
      "/sign-pdf.html",
      "/reorder-pdf-pages.html",
      "/add-page-numbers-to-pdf.html",
      "/protect-pdf.html",
      "/add-watermark.html",
      "/heic-to-jpg.html",
      "/blur-image.html",
      "/rotate-image.html",
      "/photo-collage-maker.html",
      "/gif-maker.html",
      "/exam-photo-resizer.html",
      "/photo-metadata-viewer.html",
      "/pdf-to-jpg.html",
      "/reduce-image-size-in-kb.html",
      "/passport-size-photo.html",
      "/signature-maker.html",
      "/meme-generator.html",
      "/image-color-picker.html",
      "/favicon-generator.html",
      "/color-picker.html",
      "/color-contrast-checker.html",
      "/gradient-generator.html",
      "/qr-code-generator.html",
      "/qr-code-scanner.html",
      "/image-cropper.html",
      "/image-to-text.html",
      "/pdf-merge.html",
      "/split-pdf.html",
      "/pdf-page-counter.html",
      "/jpg-to-pdf.html",
      "/png-to-pdf.html",
      "/pdf-rotate.html",
      "/pdf-to-word.html",
      "/word-to-pdf.html",
      "/image-compress.html",
      "/image-converter.html",
      "/video-to-mp3.html",
      "/image-resizer.html",
      "/aspect-ratio.html",
      "/px-to-rem-converter.html",
      "/em-to-px-converter.html",
      "/golden-ratio-calculator.html",
    ],
    guidePaths: ["/guides/design-pdf-tools.html"],
    faqs: [],
  },
  {
    slug: "student",
    title: "Student Tools — CGPA, Typing Test & Study Chat",
    desc: "Student tools: CGPA converter, typing test, word counter, age calculator, and free study chat via Y-Chat.",
    keywords: "student tools online, CGPA calculator, study chat",
    hero: "Student toolkit",
    blurb: "Calculators for school and college plus free browser chat for study groups.",
    toolPaths: [
      "/resume-builder.html",
      "/citation-generator.html",
      "/exam-photo-resizer.html",
      "/gpa-calculator.html",
      "/pregnancy-due-date-calculator.html",
      "/cgpa-calculator.html",
      "/percentage-to-cgpa-calculator.html",
      "/typing-test.html",
      "/word-counter.html",
      "/age-calculator.html",
      "/percentage-calculator.html",
      "/scientific-calculator.html",
      "/online-notepad.html",
      "/text-to-speech.html",
      "/image-to-text.html",
      "/sample-size-calculator.html",
      "/molarity-calculator.html",
      "/attendance-calculator.html",
      "/speech-to-text.html",
    ],
    extraLinks: [],
    faqs: [],
  },
  {
    slug: "chat",
    title: "Free Online Chat Rooms — Browser Chat (Y-Chat)",
    desc: "Free browser chat: public rooms, private IM, Hindi-friendly and study landing pages. 18+ terms.",
    keywords: "free chat online, chat rooms browser, Y-Chat",
    hero: "Free chat (Y-Chat)",
    blurb:
      'No download. Accept 18+ terms and <a href="/y-chat/">join free Yahoo-style chat rooms</a> as a guest.',
    toolPaths: ["/free-online-chat.html", "/hindi-chat.html", "/study-chat.html"],
    extraLinks: [
      {
        href: "/y-chat/",
        card: "Join free Yahoo-style chat rooms",
        cardDesc: "Guest nickname · public rooms + private messenger · no download.",
      },
      {
        href: "/y-chat/chat-rooms.html",
        card: "Chat rooms guide",
        cardDesc: "How public rooms work in the browser.",
      },
      {
        href: "/y-chat/messenger.html",
        card: "Private messenger guide",
        cardDesc: "One-to-one IM next to the rooms.",
      },
    ],
    guidePaths: ["/guides/y-chat-guide.html"],
    faqs: [{ q: "Is chat moderated?", a: "Follow on-site terms; users must be 18+." }],
  },
  {
    slug: "ai-writing",
    title: "AI Writing Lab — Chrome Built-in Grammar & Summarize",
    desc: "Chrome on-device AI: translator, grammar checker, summarizer, rewriter, writer, SEO and email generators, plus sentence tools.",
    keywords: "chrome ai writing, grammar checker proofreader, summarizer browser",
    hero: "Chrome AI writing",
    blurb: "Uses Chrome built-in AI when available—private on-device processing. Splitters work in any browser.",
    toolPaths: [
      "/summariser.html",
      "/grammar-checker.html",
      "/text-rewriter.html",
      "/ai-writer.html",
      "/language-detector.html",
      "/ai-translator.html",
      "/ai-meta-description-generator.html",
      "/ai-email-writer.html",
      "/ai-product-description-writer.html",
      "/ai-cover-letter-writer.html",
      "/ai-paraphrase-tool.html",
      "/ai-simplify-text.html",
      "/ai-formalize-text.html",
      "/ai-tldr-generator.html",
      "/ai-meeting-notes-summarizer.html",
      "/ai-social-post-writer.html",
      "/ai-blog-intro-writer.html",
      "/sentence-splitter.html",
      "/paragraph-splitter.html",
    ],
    faqs: [
      {
        q: "Why does AI say unavailable?",
        a: "You need desktop Chrome, sufficient disk/RAM, and sometimes chrome://flags for Proofreader, Writer, or Rewriter.",
      },
    ],
  },
  {
    slug: "writing",
    title: "Writing — Word Count, Markdown & Text Tools",
    desc: "Writing utilities: word counter, Markdown preview, sort lines, dedupe, reverse text, lorem ipsum, reading time.",
    keywords: "writing tools online, markdown preview, word counter",
    hero: "Writing toolkit",
    blurb: "Count, clean, and preview text before you publish.",
    toolPaths: [
      "/summariser.html",
      "/grammar-checker.html",
      "/ai-translator.html",
      "/ai-meta-description-generator.html",
      "/ai-email-writer.html",
      "/ai-tldr-generator.html",
      "/sentence-splitter.html",
      "/word-counter.html",
      "/fancy-text-generator.html",
      "/text-to-speech.html",
      "/speech-to-text.html",
      "/text-repeater.html",
      "/online-notepad.html",
      "/character-counter.html",
      "/syllable-counter.html",
      "/sentence-counter.html",
      "/paragraph-counter.html",
      "/speaking-time-calculator.html",
      "/reading-time.html",
      "/markdown-preview.html",
      "/html-to-markdown.html",
      "/markdown-to-text.html",
      "/sort-lines.html",
      "/dedupe-lines.html",
      "/reverse-text.html",
      "/word-frequency.html",
      "/lorem-ipsum.html",
      "/case-converter.html",
      "/title-case-converter.html",
      "/snake-case-converter.html",
      "/kebab-case-converter.html",
      "/headline-analyzer.html",
      "/strip-html.html",
      "/roman-numerals.html",
      "/slug-generator.html",
    ],
    guidePaths: ["/guides/writing-tools.html"],
    faqs: [],
  },
  {
    slug: "productivity",
    title: "Productivity Tools — Typing, Meetings & Quick Calculators",
    desc: "Productivity tools: typing speed test, time zone meeting planner, dice roller, discount and ROI calculators.",
    keywords: "productivity tools online, typing test, meeting planner",
    hero: "Productivity",
    blurb: "Type faster, plan meetings, and run quick everyday calculations.",
    toolPaths: [
      "/resume-builder.html",
      "/video-to-mp3.html",
      "/audio-cutter.html",
      "/typing-test.html",
      "/spin-the-wheel.html",
      "/online-notepad.html",
      "/time-zone-converter.html",
      "/meeting-planner.html",
      "/pomodoro-timer.html",
      "/countdown-timer.html",
      "/online-alarm-clock.html",
      "/screen-recorder.html",
      "/voice-recorder.html",
      "/metronome.html",
      "/guitar-tuner.html",
      "/coin-flip.html",
      "/dice-roller.html",
      "/discount-calculator.html",
      "/roi-calculator.html",
      "/unit-converter.html",
    ],
    faqs: [],
  },
  {
    slug: "games",
    title: "Free Online Games — 2048, Snake, Wordle, Sudoku & Arcade",
    desc: "Play free browser games: chess, 2048, snake, Wordle, sudoku, tic tac toe, minesweeper, pong, flappy bird, and more. No download.",
    keywords: "free online games, play games online, chess game online, 2048 game, snake game, wordle online, sudoku game, browser games unblocked",
    hero: "Free online games",
    blurb: "Puzzle, arcade, and casual games that run in your browser. No app install.",
    toolPaths: [
      "/chess-game.html",
      "/2048-game.html",
      "/snake-game.html",
      "/wordle-game.html",
      "/sudoku-game.html",
      "/tic-tac-toe.html",
      "/hangman-game.html",
      "/minesweeper-game.html",
      "/memory-game.html",
      "/connect-four.html",
      "/pong-game.html",
      "/flappy-bird-game.html",
      "/brick-breaker-game.html",
      "/simon-game.html",
      "/whack-a-mole.html",
      "/rock-paper-scissors-game.html",
      "/number-guessing-game.html",
      "/spin-the-wheel.html",
      "/coin-flip.html",
      "/dice-roller.html",
      "/yes-or-no.html",
    ],
    faqs: [
      { q: "Do these games need a download?", a: "No. Everything runs as JavaScript in your browser tab." },
      { q: "Do games save progress?", a: "Most scores reset when you refresh unless the tool says otherwise. Nothing is stored on our servers." },
      { q: "Can I play on mobile?", a: "Yes. Touch controls are built into snake, 2048, pong, flappy bird, and several other titles." },
    ],
  },
  {
    slug: "online-tests",
    title: "Online Tests — Speed Test, Webcam, Mic, Keyboard & Monitor",
    desc: "Free online tests: internet speed test, webcam and mic test, keyboard tester, dead pixel and refresh rate tests, click speed (CPS), reaction time and typing.",
    keywords: "online tests, internet speed test, webcam test, mic test, keyboard tester, dead pixel test, refresh rate test, cps test, reaction time test, typing test",
    hero: "Online tests",
    blurb: "Check your internet speed, camera, microphone, keyboard and screen before a call or game—or test your clicking, reflexes and typing. Device tests run in your browser; nothing is recorded or uploaded.",
    toolPaths: [
      "/internet-speed-test.html",
      "/webcam-test.html",
      "/mic-test.html",
      "/speaker-test.html",
      "/gamepad-tester.html",
      "/mouse-test.html",
      "/touch-screen-test.html",
      "/tone-generator.html",
      "/keyboard-tester.html",
      "/screen-resolution.html",
      "/dead-pixel-test.html",
      "/refresh-rate-test.html",
      "/click-speed-test.html",
      "/reaction-time-test.html",
      "/typing-test.html",
    ],
    faqs: [
      { q: "Are webcam and mic tests private?", a: "Yes. Video and audio are processed only in your browser and never uploaded." },
      { q: "Why does my browser ask for permission?", a: "Websites need your permission to use the camera or microphone. Access ends when you close the tab or press Stop." },
      { q: "Do these tests work on phones?", a: "Yes. Webcam, mic, CPS, reaction time and screen tests work on modern mobile browsers." },
      { q: "Which server does the speed test use?", a: "It measures against Cloudflare’s public speed-test network, picking a nearby location automatically. Only test data is transferred." },
    ],
  },
  {
    slug: "brief",
    title: "News Brief — India Headlines (News, Sports & Business)",
    desc: "Read latest India headlines in short cards. News, Sports, and Business tabs—Inshorts-style brief, free in your browser.",
    keywords: "news headlines India, sports news brief, business news short, inshorts style reader",
    hero: "News brief",
    blurb: "Short India headlines—News, Sports, and Business. Live refresh in your browser.",
    // Page body is written by briefSiteBody in build-site.mjs (hub card only here).
    skipHubPage: true,
    toolPaths: [],
    extraLinks: [
      { href: "/brief/", card: "Open news brief", cardDesc: "Live India headlines in short cards." },
      { href: "/osint-search/", card: "OSINT search", cardDesc: "Public-web people search." },
      { href: "/domain-age/", card: "Domain age", cardDesc: "RDAP registration age lookup." },
    ],
    faqs: [
      {
        q: "Is this the Inshorts app?",
        a: "No. This is an independent Tools page inspired by short headline UX. Content comes from Google News RSS, not Inshorts.",
      },
    ],
  },
  {
    slug: "quiz",
    title: "Free Online Quiz & Trivia — Hourly 10 Questions",
    desc: "Hourly ten-question trivia in your browser. New set each local hour—general knowledge and tech.",
    keywords: "online quiz, free trivia, hourly quiz, general knowledge quiz",
    hero: "Quick quiz",
    blurb: "Ten new questions every hour (your local time).",
    skipHubPage: true,
    toolPaths: [],
    extraLinks: [
      { href: "/quiz/", card: "Start quiz", cardDesc: "Ten questions this hour." },
      { href: "/typing-test/", card: "Typing test", cardDesc: "WPM and accuracy." },
      { href: "/student/", card: "Student hub", cardDesc: "GPA, CGPA, and study tools." },
    ],
    faqs: [
      { q: "Does the quiz change every hour?", a: "Yes. A new set of ten questions rotates each local hour." },
    ],
  },
];

function hubToolCard(t) {
  return toolCardHtml({ href: canonicalFromFile(t.file), title: t.card, desc: t.cardDesc, category: t.category });
}

export function micrositeMain(def, ad, tools, guides, categoryTools = []) {
  const byPath = (p) => tools.find((t) => t.path === p);
  const seen = new Set();
  const resolvePaths = (paths) =>
    [...new Set(paths || [])]
      .map(byPath)
      .filter(Boolean)
      .filter((t) => {
        if (seen.has(t.file)) return false;
        seen.add(t.file);
        return true;
      });
  const extra = (def.extraLinks || [])
    .map((l) => toolCardHtml({ href: l.href, title: l.card, desc: l.cardDesc, category: "chat" }))
    .join("");
  const gcards = (def.guidePaths || [])
    .map((p) => guides.find((g) => g.path === p))
    .filter(Boolean)
    .map(
      (g) =>
        `<a class="card tool-card" href="${canonicalFromFile(g.file)}">${iconTile(["book", "violet"])}<span class="card-body"><h3 class="card-title">${g.title.split("—")[0].trim()}</h3><p>${g.desc.slice(0, 72)}…</p></span></a>`,
    )
    .join("");
  const groups = def.groups?.length
    ? def.groups
        .map((g, i) => {
          const list = resolvePaths(g.paths);
          if (!list.length) return "";
          const id = `hub-group-${i}`;
          return `<section class="home-section" aria-labelledby="${id}">
<h2 id="${id}">${g.title}</h2>
<div class="grid grid--compact">${list.map(hubToolCard).join("")}</div></section>`;
        })
        .join("")
    : "";
  const rest = resolvePaths(def.toolPaths);
  // Every tool needs a plain link from its category hub, or crawlers only find it in the sitemap.
  const others = categoryTools.filter((t) => !seen.has(t.file));
  const othersSection = others.length
    ? `<section class="home-section"${rest.length ? "" : ' aria-labelledby="hub-tools-heading"'}>
${rest.length ? "" : '<h2 id="hub-tools-heading">More tools</h2>\n'}<ul class="hub-link-list">${others.map((t) => `<li><a href="${canonicalFromFile(t.file)}">${t.card}</a></li>`).join("")}</ul></section>`
    : "";
  const restSection = rest.length
    ? `<section class="home-section" aria-labelledby="hub-tools-heading">
<h2 id="hub-tools-heading">${groups ? "More tools" : "Tools in this hub"}</h2>
<div class="grid grid--compact">${rest.map(hubToolCard).join("")}${extra}</div></section>`
    : extra
      ? `<section class="home-section"><div class="grid grid--compact">${extra}</div></section>`
      : "";
  const tone = (HUB_ICON[def.slug] || ["book", "violet"])[1];
  return `<header class="page-hero hub-hero">
<span class="eyebrow tone-${tone}">${iconSvg((HUB_ICON[def.slug] || ["book"])[0])}Topic hub · ${new Set([...(def.toolPaths || []), ...others.filter((t) => t.category).map((t) => t.path)]).size} tools</span>
<h1>${def.hero}</h1>
<p class="page-lead">${def.blurb}</p>
</header>
${ad}
${groups}
${restSection}
${othersSection}
${gcards ? `<section class="home-section" aria-labelledby="hub-guides-heading"><h2 id="hub-guides-heading">Guides</h2><div class="grid grid--compact">${gcards}</div></section>` : ""}`;
}

/** Inshorts-style headline reader (News / Sports / Business). */
export function briefSiteBody(ad) {
  return `<header class="page-hero hub-hero">
<span class="eyebrow tone-red">Topic hub · live headlines</span>
<h1>News brief</h1>
<p class="page-lead">Latest headlines in short cards—News, Sports, and Business. Tap a story to read the full article at the publisher.</p>
</header>
${ad}
<div class="brief-toolbar">
  <span id="brief-updated">Loading headlines…</span>
  <button type="button" class="primary brief-refresh-btn" id="brief-refresh">Refresh</button>
</div>
<div class="brief-tabs" role="tablist" aria-label="Categories">
  <button type="button" role="tab" id="tab-news" data-feed="news" aria-selected="true">News</button>
  <button type="button" role="tab" id="tab-sports" data-feed="sports" aria-selected="false">Sports</button>
  <button type="button" role="tab" id="tab-business" data-feed="business" aria-selected="false">Business</button>
</div>
<p id="brief-err" class="error" hidden></p>
<div id="brief-feed" class="brief-feed" aria-live="polite"></div>
<p class="brief-note">Headlines from Google News RSS. Live on open and Refresh; auto-refreshes about every 5 minutes. Snapshot backup if live fails. Not affiliated with Inshorts.</p>
<script>
const FEEDS={
  news:'https://news.google.com/rss?hl=en-IN&gl=IN&ceid=IN:en',
  sports:'https://news.google.com/rss/headlines/section/topic/SPORTS?hl=en-IN&gl=IN&ceid=IN:en',
  business:'https://news.google.com/rss/headlines/section/topic/BUSINESS?hl=en-IN&gl=IN&ceid=IN:en',
};
const REFRESH_MS=5*60*1000;
let active='news';
let bundle={ updated:null, feeds:{} };
let loading=false;

function stripHtml(s){
  const d=document.createElement('div');
  d.innerHTML=s||'';
  return (d.textContent||'').replace(/\\s+/g,' ').trim();
}
function inshort(text, maxWords=55){
  const w=text.split(/\\s+/).filter(Boolean);
  if(w.length<=maxWords) return text;
  return w.slice(0,maxWords).join(' ')+'…';
}
function parseTitle(raw){
  const t=stripHtml(raw);
  const i=t.lastIndexOf(' - ');
  if(i>0) return { title:t.slice(0,i).trim(), source:t.slice(i+3).trim() };
  return { title:t, source:'' };
}
function timeAgo(pubDate){
  if(!pubDate) return '';
  const d=new Date(pubDate);
  if(isNaN(d)) return '';
  const m=Math.round((Date.now()-d)/60000);
  if(m<1) return 'Just now';
  if(m<60) return m+'m ago';
  const h=Math.round(m/60);
  if(h<48) return h+'h ago';
  return d.toLocaleDateString(undefined,{dateStyle:'medium'});
}

function normalizeItem(it){
  if(!it||!it.title||!it.link) return null;
  return {
    title: it.title,
    link: it.link,
    pub: it.pub || it.pubDate || '',
    source: it.source || it.author || 'News',
    summary: it.summary || inshort(stripHtml(it.description||it.content||it.title)),
  };
}

async function loadBundle(force){
  const url='/assets/brief-feeds.json'+(force?'?t='+Date.now():'');
  const res=await fetch(url,{cache:force?'no-store':'default'});
  if(!res.ok) throw new Error('Could not load headline snapshot.');
  bundle=await res.json();
  if(!bundle.feeds) throw new Error('Invalid headline snapshot.');
  return bundle;
}

async function fetchLiveItems(rssUrl){
  const api='https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent(rssUrl);
  const res=await fetch(api);
  if(!res.ok) throw new Error('Live feed unavailable ('+res.status+').');
  const data=await res.json();
  if(data.status!=='ok') throw new Error(data.message||'Live feed error.');
  return (data.items||[]).map(it=>{
    const {title,source}=parseTitle(it.title||'');
    return normalizeItem({
      title,
      link: it.link,
      pub: it.pubDate,
      source: it.author||source,
      summary: inshort(stripHtml(it.description||it.content||title)),
    });
  }).filter(Boolean);
}

function renderCards(list){
  const box=document.getElementById('brief-feed');
  box.replaceChildren();
  if(!list.length){
    box.innerHTML='<p class="prose">No stories found. Try Refresh.</p>';
    return;
  }
  for(const it of list){
    const art=document.createElement('article');
    art.className='brief-card';
    const h=document.createElement('h2');
    h.textContent=it.title;
    const p=document.createElement('p');
    p.textContent=it.summary;
    const meta=document.createElement('div');
    meta.className='brief-meta';
    for(const t of [it.source||'News',timeAgo(it.pub)]){ const s=document.createElement('span'); s.textContent=t; meta.appendChild(s); }
    const a=document.createElement('a');
    a.className='brief-read';
    a.href=it.link;
    a.target='_blank';
    a.rel='noopener noreferrer';
    a.textContent='Read full story';
    art.append(h,p,meta,a);
    box.appendChild(art);
  }
}

function setUpdatedLine(list, mode){
  const when=mode==='live'?new Date():(bundle.updated?new Date(bundle.updated):new Date());
  const stamp=when.toLocaleString(undefined,{dateStyle:'medium',timeStyle:'short'});
  const tag=mode==='live'?'Live · ':mode==='cached'?'Snapshot · ':'';
  document.getElementById('brief-updated').textContent=tag+stamp+' · '+list.length+' stories';
}

async function loadFeed(key, opts){
  opts=opts||{};
  const silent=!!opts.silent;
  if(loading && silent) return;
  active=key;
  document.querySelectorAll('.brief-tabs [role=tab]').forEach(b=>{
    b.setAttribute('aria-selected', b.dataset.feed===key?'true':'false');
  });
  const err=document.getElementById('brief-err');
  if(!silent) err.hidden=true;
  if(!silent){
    document.getElementById('brief-updated').textContent='Loading '+key+'…';
    document.getElementById('brief-feed').innerHTML='<p class="prose">Fetching headlines…</p>';
  }
  const refreshBtn=document.getElementById('brief-refresh');
  if(refreshBtn && !silent) refreshBtn.disabled=true;
  loading=true;
  try{
    let list=[];
    let mode='cached';
    if(opts.live){
      try{
        list=await fetchLiveItems(FEEDS[key]);
        mode='live';
        if(silent) err.hidden=true;
      }catch(liveErr){
        await loadBundle(true);
        list=(bundle.feeds[key]||[]).map(normalizeItem).filter(Boolean);
        if(!list.length) throw liveErr;
        err.textContent='Live refresh failed — showing latest snapshot. '+liveErr.message;
        err.hidden=false;
      }
    }else{
      if(!bundle.feeds[key]) await loadBundle(false);
      list=(bundle.feeds[key]||[]).map(normalizeItem).filter(Boolean);
    }
    renderCards(list.slice(0,25));
    setUpdatedLine(list, mode);
  }catch(e){
    err.textContent=e.message||'Failed to load headlines.';
    err.hidden=false;
    if(!silent){
      document.getElementById('brief-feed').replaceChildren();
      document.getElementById('brief-updated').textContent='Could not load headlines';
    }
  }finally{
    loading=false;
    if(refreshBtn) refreshBtn.disabled=false;
  }
}

function startAutoRefresh(){
  setInterval(()=>{
    if(document.hidden || loading) return;
    loadFeed(active,{live:true,silent:true});
  }, REFRESH_MS);
}

document.querySelectorAll('.brief-tabs [role=tab]').forEach(btn=>{
  btn.onclick=()=>loadFeed(btn.dataset.feed,{live:true});
});
document.getElementById('brief-refresh').onclick=()=>loadFeed(active,{live:true});
loadFeed('news',{live:true}).finally(startAutoRefresh);
</script>`;
}

export function quizSiteBody(ad) {
  return `<header class="page-hero hub-hero">
<span class="eyebrow tone-green">Topic hub · hourly</span>
<h1>Quick quiz</h1>
<p class="page-lead">Ten new questions every hour (your local time).</p>
</header>${ad}
<div class="tool-panel">
  <p id="meta"></p>
  <p id="q" style="font-size:1.1rem;font-weight:600"></p>
  <div id="opts" class="grid"></div>
  <p id="score" class="ok"></p>
  <button type="button" class="primary" id="next" hidden>Next question</button>
</div>
<script>
${generateQuizClientScript(QUIZ_BANK)}
</script>`;
}
