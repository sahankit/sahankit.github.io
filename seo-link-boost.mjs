/**
 * Extra related links for pages that almost nothing linked to.
 * Each group is [pages that need links, pages that show them]. The first list also links to itself.
 */
const LPA = ["10", "12-75", "15", "18", "20", "25", "30"].map((n) => `income-tax-on-${n}-lpa-fy-2026-27`);

const GROUPS = [
  [[LPA[0], LPA[2], LPA[4]], ["income-tax-calculator", "hra-calculator"], false],
  [[LPA[1], LPA[3], LPA[5]], ["old-vs-new-tax-regime-calculator", "ctc-to-in-hand-calculator"], false],
  [[LPA[4], LPA[6]], ["salary-calculator", "salary-hike-calculator"], false],
  [LPA, ["guides/india-income-tax-slabs-fy-2026-27"]],
  [["sbi-home-loan-emi-calculator", "hdfc-home-loan-emi-calculator", "icici-home-loan-emi-calculator"], ["home-loan-calculator", "home-loan-eligibility-calculator", "home-loan-prepayment-calculator"]],
  [["credit-card-no-cost-emi-calculator", "credit-card-emi-calculator"], ["no-cost-emi-calculator", "personal-loan-calculator"]],
  [["compress-pdf-under-100kb", "compress-pdf-under-500kb"], ["compress-pdf", "compress-pdf-under-200kb"]],
  [["compress-photo-to-100kb"], ["image-compress", "reduce-image-size-in-kb", "compress-photo-to-50kb"]],
  [["neet-photo-50kb", "jee-photo-50kb"], ["neet-jee-photo-postcard-converter", "passport-size-photo"]],
  [["ssc-photo-20kb", "ssc-photo-resizer", "ibps-sbi-photo-thumb-resizer"], ["ibps-photo-20kb", "upsc-photo-size-20kb", "compress-photo-to-20kb"]],
  [["pan-card-photo-signature-resizer", "pan-card-photo-20kb"], ["pan-format", "compress-signature-10-20kb"]],
  [["heloc-calculator", "home-equity-calculator"], ["mortgage-calculator", "loan-to-value-calculator"]],
  [["fd-vs-liquid-fund-calculator"], ["fd-calculator", "sip-calculator"]],
  [["leap-year-checker"], ["age-in-days-calculator", "days-between-dates-calculator"]],
  [["mulch-calculator", "fence-calculator"], ["gravel-calculator", "concrete-calculator"]],
  [["pem-certificate-viewer"], ["jwt-decoder", "hash-generator"]],
  [["refresh-rate-test"], ["keyboard-tester", "webcam-test", "screen-resolution"]],
  [["salary-slip-generator", "form-16-calculator"], ["salary-breakup-calculator", "ctc-to-in-hand-calculator"]],
  [["term-insurance-calculator", "life-insurance-calculator"], ["budget-50-30-20"]],
  [["text-repeater"], ["lorem-ipsum", "hashtag-generator"]],
  [["username-generator"], ["password-generator", "password-strength"]],
  [["weighted-average-calculator", "class-rank-calculator"], ["average-calculator", "gpa-calculator", "grade-calculator"]],
  // Pages that only one or two others linked to (30 December 2026).
  [["aadhaar-format-checker"], ["pan-format", "ifsc-validator", "pincode-format"], false],
  [["ai-paraphrase-tool"], ["text-rewriter", "grammar-checker", "summariser"], false],
  [["bill-split-calculator"], ["tip-calculator", "sales-tax-calculator", "discount-calculator"], false],
  [["box-shadow-generator"], ["gradient-generator", "color-picker", "px-to-rem-converter"], false],
  [["btu-calculator"], ["electricity-bill", "square-footage-calculator", "solar-savings-calculator"], false],
  [["budget-50-30-20"], ["emergency-fund-calculator", "savings-goal-calculator", "net-pay-calculator"], false],
  [["car-depreciation-calculator"], ["car-loan-calculator", "car-payment-calculator", "gas-mileage-calculator"], false],
  [["cat-age-calculator"], ["age-calculator", "age-difference-calculator"], false],
  [["cost-of-living-calculator"], ["salary-calculator", "inflation-calculator", "rent-affordability"], false],
  [["data-usage-calculator"], ["internet-speed-test", "download-time-calculator", "mbps-to-mbs"], false],
  [["dividend-yield-calculator"], ["stock-average-calculator", "roi-calculator", "investment-calculator"], false],
  [["dpi-calculator"], ["screen-ppi-calculator", "image-resizer", "aspect-ratio"], false],
  [["ghana-paye-calculator"], ["nigeria-paye-calculator", "kenya-paye-calculator", "south-africa-paye-calculator"], false],
  [["gold-jewellery-price-calculator"], ["gold-loan-calculator", "gst-calculator", "ring-size-calculator"], false],
  [["guitar-tuner"], ["mic-test", "voice-recorder"], false],
  [["kvp-calculator"], ["nsc-calculator", "scss-calculator", "fd-calculator"], false],
  [["post-office-mis-calculator"], ["scss-calculator", "nsc-calculator", "rd-calculator"], false],
  [["loan-against-property-calculator"], ["home-loan-calculator", "business-loan-calculator", "personal-loan-calculator"], false],
  [["lorem-ipsum"], ["word-counter", "markdown-preview", "html-formatter"], false],
  [["metronome"], ["stopwatch", "countdown-timer"], false],
  [["mock-data-generator"], ["json-formatter", "uuid-generator", "sql-formatter"], false],
  [["nps-tier-1-calculator"], ["section-80c-calculator", "retirement-calculator", "old-vs-new-tax-regime-calculator"], false],
  [["online-alarm-clock"], ["countdown-timer", "pomodoro-timer", "sleep-calculator"], false],
  [["pmi-calculator"], ["down-payment-calculator", "fha-loan-calculator", "loan-to-value-calculator"], false],
  [["rmd-calculator"], ["401k-calculator", "roth-ira-calculator", "retirement-calculator"], false],
  [["screen-recorder"], ["webcam-test", "mic-test", "screen-resolution"], false],
  [["speaking-time-calculator"], ["reading-time", "words-to-pages-calculator", "word-counter"], false],
  [["square-root-calculator"], ["scientific-calculator", "quadratic-solver", "standard-deviation-calculator"], false],
  [["test-credit-card-generator"], ["luhn-checker", "mock-data-generator"], false],
  [["unit-price-calculator"], ["discount-calculator", "percentage-calculator", "reverse-percentage-calculator"], false],
  [["volume-calculator"], ["concrete-calculator", "square-footage-calculator", "liter-to-gallon-converter"], false],
  [["webp-to-png-converter"], ["image-converter", "png-to-pdf", "image-compress"], false],
  [["zakat-calculator"], ["uae-salary-calculator", "saudi-vat-calculator", "net-worth-calculator"], false],
  [["upi-qr-fixed-amount"], ["upi-id-format", "upi-payment-link-generator", "qr-code-generator"], false],
  [["guides/budget-2027-income-tax"], ["income-tax-calculator", "old-vs-new-tax-regime-calculator", "advance-tax-calculator", "guides/india-income-tax-slabs-fy-2026-27"], false],
  [["blog/free-online-word-counter-for-seo-writers"], ["word-counter", "character-counter", "keyword-density-checker"], false],
  [["blog/gst-inclusive-vs-exclusive-calculator"], ["gst-inclusive-calculator", "reverse-gst-calculator", "gst-calculator"], false],
  [["blog/json-formatter-online-pretty-print-validate"], ["json-formatter", "json-minifier", "json-path-finder"], false],
  [["blog/oz-to-ml-and-kmh-to-mph-converters"], ["fluid-ounces-to-ml-converter", "kph-to-mph-converter", "mph-to-kph-converter"], false],
  [["blog/sip-calculator-how-to-estimate-returns"], ["sip-calculator", "step-up-sip-calculator", "mutual-fund-returns-calculator"], false],
  // Pages that fewer than three others linked to (2 January 2027).
  [["png-to-pdf"], ["jpg-to-pdf", "merge-pdf", "image-converter", "webp-to-png-converter", "svg-to-png-converter"], false],
  [["pdf-info-viewer"], ["pdf-page-counter", "compress-pdf", "split-pdf", "photo-metadata-viewer"], false],
  [["percentage-to-cgpa-calculator"], ["cgpa-calculator", "gpa-calculator", "percentage-calculator", "semester-gpa-calculator"], false],
  [["security"], ["password-generator", "password-strength", "passphrase-generator"], false],
];

/** Titles for pages that are not in the tool list. */
const LABELS = {
  ...Object.fromEntries(LPA.map((s) => [s, `Income tax on ₹${s.match(/on-([\d-]+)-lpa/)[1].replace("-", ".")} LPA`])),
  "sbi-home-loan-emi-calculator": "SBI home loan EMI",
  "hdfc-home-loan-emi-calculator": "HDFC home loan EMI",
  "icici-home-loan-emi-calculator": "ICICI home loan EMI",
  "credit-card-no-cost-emi-calculator": "Credit card no-cost EMI",
  "compress-pdf-under-100kb": "Compress a PDF under 100 KB",
  "compress-pdf-under-500kb": "Compress a PDF under 500 KB",
  "compress-photo-to-100kb": "Compress a photo to 100 KB",
  "neet-photo-50kb": "NEET photo under 50 KB",
  "jee-photo-50kb": "JEE photo under 50 KB",
  "ssc-photo-20kb": "SSC photo under 20 KB",
  "ssc-photo-resizer": "SSC photo resizer",
  "ibps-sbi-photo-thumb-resizer": "IBPS and SBI photo and thumb resizer",
  "pan-card-photo-signature-resizer": "PAN card photo and signature resizer",
  "pan-card-photo-20kb": "PAN card photo under 20 KB",
  "upi-qr-fixed-amount": "UPI QR code with a fixed amount",
  security: "Security and password tools",
  "guides/budget-2027-income-tax": "Budget 2027 income tax guide",
  "blog/free-online-word-counter-for-seo-writers": "Word counter for SEO writers",
  "blog/gst-inclusive-vs-exclusive-calculator": "GST inclusive vs exclusive",
  "blog/json-formatter-online-pretty-print-validate": "How to format and validate JSON",
  "blog/oz-to-ml-and-kmh-to-mph-converters": "Oz to ml and km/h to mph",
  "blog/sip-calculator-how-to-estimate-returns": "How to estimate SIP returns",
};

const EXTRA = new Map();
for (const [targets, hosts, mutual = true] of GROUPS) {
  for (const host of mutual ? [...targets, ...hosts] : hosts) {
    const list = EXTRA.get(host) || [];
    for (const slug of targets) if (slug !== host && !list.includes(slug)) list.push(slug);
    EXTRA.set(host, list);
  }
}

export const LINK_BOOST_SLUGS = [...new Set(GROUPS.flatMap(([a, b]) => [...a, ...b]))];

/** Related links for a page file, without the ones that it already has. Pages in LABELS exist only in English, so translated pages skip them. */
export function extraRelated(file, existing = [], cardFor = () => "", { translated = false } = {}) {
  const has = new Set((existing || []).map((r) => r?.href));
  return (EXTRA.get(file.replace(/\.html$/, "")) || [])
    .filter((slug) => !(translated && LABELS[slug]))
    .map((slug) => ({ href: `/${slug}/`, label: LABELS[slug] || cardFor(slug) }))
    .filter((r) => r.label && !has.has(r.href));
}

/** True when the page shows links to English-only pages, which its translations must leave out. */
export const hasEnglishOnlyLinks = (file) => (EXTRA.get(file.replace(/\.html$/, "")) || []).some((slug) => LABELS[slug]);
