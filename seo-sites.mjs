/** SEO for microsites and quiz. Keys match virtual file paths used in build. */

import { INDIA_INCOME_TAX_FY } from "./india-tax-fy.mjs";

const SLABS = INDIA_INCOME_TAX_FY.slabsGuidePath;
const FY = INDIA_INCOME_TAX_FY.fyLabel;

export const sitePageSeo = {
  "finance/index.html": {
    keywords: "India finance hub, GST EMI SIP calculators, income tax",
    directAnswer:
      "Open India tax, loan, and savings calculators from one hub—income tax (new vs old), GST, EMI, SIP, FD/RD—with linkable slab and GST reference sheets.",
    sections: [
      {
        h2: "India finance in one place",
        paragraphs: [
          "Calculators for GST, income tax (new vs old regime), loans, FD/RD/SIP, salary, and invoices—all linked from this hub. Each tool runs in your browser.",
          `Reference: <a href="${SLABS}">FY ${FY} tax slabs</a>, <a href="/guides/india-gst-rates-reference/">GST rates</a>, <a href="/guides/india-advance-tax-calendar/">advance tax dates</a>.`,
        ],
      },
    ],
    faqs: [{ q: "Is this investment advice?", a: "No. Illustrations only." }],
    related: [
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: SLABS, label: "Tax slabs reference" },
      { href: "/india/", label: "India utilities hub" },
      { href: "/gst-calculator/", label: "GST calculator" },
    ],
  },
  "dev/index.html": {
    keywords: "developer tools hub, hash base64 uuid json cron",
    sections: [{ h2: "Dev tools without install", paragraphs: ["Hash, encode, format JSON, and generate IDs locally."] }],
    faqs: [],
    related: [
      { href: "/security/", label: "Security tools hub" },
      { href: "/hash-generator/", label: "SHA-256" },
    ],
  },
  "seo-lab/index.html": {
    keywords: "SEO tools hub, domain age word counter meta tags",
    sections: [{ h2: "Small-site SEO stack", paragraphs: ["Check domain registration, meta tags, robots.txt, and content length."] }],
    faqs: [],
    related: [
      { href: "/osint/", label: "OSINT hub" },
      { href: "/domain-age/", label: "Domain age" },
    ],
  },
  "osint/index.html": {
    keywords: "osint hub, open source intelligence tools, username domain search",
    sections: [
      {
        h2: "Public OSINT toolkit",
        paragraphs: [
          "This mini-site groups OSINT-friendly utilities: the OSINT search link builder, domain age via RDAP, URL and email extractors, and network helpers. Use only for lawful research on public data.",
        ],
      },
      {
        h2: "Start here",
        paragraphs: ["Open the OSINT search page to generate username, domain, IP, and Google dork links in one place."],
      },
    ],
    faqs: [
      { q: "Is OSINT the same as hacking?", a: "No. OSINT uses publicly available information. Unauthorized system access is illegal." },
    ],
    related: [
      { href: "/osint-search/", label: "OSINT search hub page" },
      { href: "/domain-age/", label: "Domain age checker" },
      { href: "/seo-lab/", label: "SEO lab" },
    ],
  },
  "health/index.html": {
    keywords: "health calculator hub, calorie bmr bmi tdee pregnancy",
    sections: [
      {
        h2: "Calories, weight, and pregnancy tools",
        paragraphs: [
          "Maintenance calories, basal metabolic rate, BMI, body fat, TDEE, deficit planning, and pregnancy due date—plus walking and running calorie estimates.",
        ],
      },
    ],
    faqs: [{ q: "Which calculator for weight loss calories?", a: "Start with the calorie calculator or TDEE, then use calorie deficit for a target." }],
    related: [
      { href: "/calorie-calculator/", label: "Calorie calculator" },
      { href: "/bmi-calculator/", label: "BMI" },
      { href: "/bmr-calculator/", label: "BMR" },
    ],
  },
  "eu/index.html": {
    keywords: "eu vat calculator hub, uk stamp duty mortgage, europe tax calculator",
    sections: [
      {
        h2: "VAT, UK pay, and EU country estimates",
        paragraphs: [
          "Standard VAT by EU member state, UK SDLT stamp duty, mortgage payments in GBP or EUR, take-home pay after tax and NI, and simplified income tax for France, Germany, Spain, and Ireland.",
        ],
      },
    ],
    faqs: [
      { q: "Do tools include reduced VAT rates?", a: "Most pages use standard VAT. Food, books, and cross-border B2B supplies have special rules." },
    ],
    related: [
      { href: "/eu-vat-calculator/", label: "EU VAT by country" },
      { href: "/uk-stamp-duty-calculator/", label: "UK stamp duty" },
      { href: "/finance/", label: "Finance hub" },
    ],
  },
  "africa/index.html": {
    keywords:
      "africa tax calculator, nigeria paye calculator, kenya paye calculator, south africa paye, ghana paye, nigeria vat, kenya vat, sars vat, uif calculator, mpesa fee calculator, nigeria corporate tax, kenya corporate tax, egypt income tax",
    metaTitle: "Africa Calculators — PAYE, VAT, CIT & M-Pesa",
    metaDescription:
      "Free Africa tax tools: Nigeria/Kenya/South Africa/Ghana PAYE, country VAT, corporate tax, UIF, and M-Pesa send fees. Browser-only estimates.",
    sections: [
      {
        h2: "PAYE, VAT and company tax for African markets",
        paragraphs: [
          "Estimate take-home pay for Nigeria, Kenya, South Africa and Ghana; add or remove VAT by country; plan company tax and UIF; and check M-Pesa send fees. Not FIRS, KRA, SARS or GRA advice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which Africa calculators are included?",
        a: "Nigeria, Kenya, South Africa and Ghana PAYE; Nigeria/Kenya/South Africa/Egypt VAT; Nigeria and Kenya corporate tax; UIF; Africa multi-VAT; and M-Pesa fees.",
      },
    ],
    related: [
      { href: "/nigeria-paye-calculator/", label: "Nigeria PAYE" },
      { href: "/kenya-paye-calculator/", label: "Kenya PAYE" },
      { href: "/south-africa-paye-calculator/", label: "South Africa PAYE" },
      { href: "/middle-east/", label: "Middle East hub" },
    ],
  },
  "middle-east/index.html": {
    keywords:
      "middle east calculator, uae vat calculator, saudi vat calculator, dubai gratuity, uae corporate tax calculator, zakat calculator, bahrain vat, oman vat, qatar gratuity, egypt vat, uae salary calculator, gcc vat calculator",
    metaTitle: "Middle East Calculators — GCC VAT, EOS, CT & Zakat",
    metaDescription:
      "Free Middle East tools: UAE/Saudi/Bahrain/Oman VAT, UAE corporate tax 9%, Dubai salary, gratuity/EOS, Egypt tax, and zakat. Browser-only estimates.",
    sections: [
      {
        h2: "GCC VAT, end of service, corporate tax and zakat",
        paragraphs: [
          "Add or remove Gulf VAT, estimate UAE corporate tax and salary packages, calculate UAE/Saudi/Qatar end-of-service, and run a 2.5% zakat estimate. Not FTA, ZATCA or MOHRE advice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you cover Dubai and Abu Dhabi separately?",
        a: "UAE federal VAT (5%), corporate tax and gratuity rules apply across emirates; use the UAE tools and salary/gratuity calculators for Dubai and Abu Dhabi packages.",
      },
    ],
    related: [
      { href: "/uae-vat-calculator/", label: "UAE VAT" },
      { href: "/uae-gratuity-calculator/", label: "UAE gratuity" },
      { href: "/uae-corporate-tax-calculator/", label: "UAE corporate tax" },
      { href: "/africa/", label: "Africa hub" },
    ],
  },
  "philippines/index.html": {
    keywords:
      "philippines salary calculator, bir withholding tax calculator, sss contribution calculator, philhealth calculator, pag ibig calculator, 13th month pay calculator, philippines income tax calculator, sweldo calculator",
    metaTitle: "Philippines Calculators — BIR, SSS, PhilHealth & Pag-IBIG",
    metaDescription:
      "Free Philippines payroll tools: net salary, BIR withholding tax, SSS, PhilHealth, Pag-IBIG, 13th month pay, and TRAIN income tax estimates.",
    sections: [
      {
        h2: "Sweldo, BIR tax and mandatory contributions",
        paragraphs: [
          "Estimate take-home pay after SSS, PhilHealth, Pag-IBIG and BIR withholding; compute contributions and 13th month pay; and check annual TRAIN income tax. Not official BIR advice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which calculator should I use first?",
        a: "Start with the Philippines salary calculator for net pay, or the BIR withholding tax calculator if you already know taxable compensation.",
      },
    ],
    related: [
      { href: "/philippines-salary-calculator/", label: "PH salary calculator" },
      { href: "/bir-withholding-tax-calculator/", label: "BIR withholding tax" },
      { href: "/13th-month-pay-calculator/", label: "13th month pay" },
      { href: "/africa/", label: "Africa hub" },
    ],
  },
  "india/index.html": {
    keywords: "India online tools hub, tax GST UPI PAN calculator",
    directAnswer:
      "India-focused calculators and format checkers for tax, GST, salary, IDs, and invoices—plus citation-friendly slab, GST, and advance tax reference pages.",
    sections: [
      {
        h2: "Tools for India — tax, money, and IDs",
        paragraphs: [
          "Compare new vs old income tax regime, estimate GST, PPF, and gratuity, validate UPI/PAN/IFSC/pincode patterns, and use invoice and rupee-in-words helpers. Not affiliated with the Government of India.",
          `Linkable references: <a href="${SLABS}">income tax slabs FY ${FY}</a>, <a href="/guides/india-gst-rates-reference/">GST rates</a>, <a href="/guides/india-advance-tax-calendar/">advance tax calendar</a>, <a href="/guides/india-id-formats/">PAN & IFSC formats</a>.`,
        ],
      },
    ],
    faqs: [
      { q: "Which tool compares new and old tax regime?", a: "Use the income tax calculator linked at the top of this hub." },
    ],
    related: [
      { href: "/income-tax-calculator/", label: "Income tax (new vs old)" },
      { href: SLABS, label: "Tax slabs reference" },
      { href: "/guides/india-gst-rates-reference/", label: "GST rates reference" },
      { href: "/finance/", label: "Finance calculators" },
    ],
  },
  "security/index.html": {
    keywords: "online security tools, hash password jwt hmac",
    sections: [
      {
        h2: "Browser-based security utilities",
        paragraphs: [
          "Generate and verify hashes, decode JWT payloads, check password strength, validate card numbers with Luhn, and create API keys—all client-side where noted.",
        ],
      },
    ],
    faqs: [{ q: "Is MD5 secure for passwords?", a: "No. Use slow password hashing in apps; MD5 here is for checksums and legacy compatibility only." }],
    related: [
      { href: "/dev/", label: "Developer hub" },
      { href: "/hash-generator/", label: "SHA-256 hash" },
      { href: "/jwt-decoder/", label: "JWT decoder" },
    ],
  },
  "design/index.html": {
    keywords: "design tools hub, color gradient PDF image",
    directAnswer:
      "PDF merge/split/compress, image resize and compress-to-KB, passport photos, and color tools—mostly on-device with no upload.",
    sections: [
      {
        h2: "Design and documents",
        paragraphs: [
          "Colors, gradients, QR, PDF merge, and images.",
          'High-intent starters: <a href="/compress-pdf/">compress PDF under 200 KB</a>, <a href="/reduce-image-size-in-kb/">compress photo to 50 KB</a>, <a href="/split-pdf/">split PDF by page range</a>, <a href="/passport-size-photo/">passport size photo</a>.',
        ],
      },
    ],
    faqs: [],
    related: [
      { href: "/compress-pdf/", label: "Compress PDF" },
      { href: "/reduce-image-size-in-kb/", label: "Reduce image size in KB" },
      { href: "/color-picker/", label: "Color picker" },
    ],
  },
  "student/index.html": {
    keywords: "student tools hub, CGPA typing test",
    sections: [{ h2: "Tools for students", paragraphs: ["CGPA, typing, and chat for study groups."] }],
    faqs: [],
    related: [{ href: "/cgpa-calculator/", label: "CGPA tool" }],
  },
  "chat/index.html": {
    keywords: "free chat hub, Y-Chat rooms",
    sections: [{ h2: "Browser chat landing pages", paragraphs: ["Enter Y-Chat from themed landing URLs."] }],
    faqs: [],
    related: [{ href: "/y-chat/", label: "Y-Chat" }],
  },
  "ai-writing/index.html": {
    keywords: "chrome ai writing tools, proofreader summarizer rewriter translator writer",
    sections: [
      {
        h2: "Writing tools with Chrome built-in AI",
        paragraphs: [
          "Translate, check grammar, summarize, rewrite, and generate emails, meta descriptions, and social posts using APIs built into desktop Chrome. Models run on your device after a one-time download.",
        ],
      },
    ],
    faqs: [
      { q: "Is Summarizer the same as ChatGPT?", a: "No. These APIs use Google’s on-device model in Chrome, not a cloud chat service." },
      { q: "Which APIs need chrome://flags?", a: "Writer, Rewriter, Proofreader, Summarizer, Translator, and Language Detector may need flags on some Chrome versions—each tool page explains if the API is missing." },
    ],
    related: [
      { href: "/ai-translator/", label: "AI translator" },
      { href: "/grammar-checker/", label: "Grammar checker" },
      { href: "/writing/", label: "All writing tools" },
    ],
  },
  "writing/index.html": {
    keywords: "writing tools hub, text utilities markdown",
    sections: [{ h2: "Writing mini-site", paragraphs: ["All text and Markdown helpers in one hub."] }],
    faqs: [],
    related: [{ href: "/word-counter/", label: "Word counter" }],
  },
  "productivity/index.html": {
    keywords: "productivity hub, typing meeting pomodoro",
    sections: [{ h2: "Productivity mini-site", paragraphs: ["Typing, timers, meetings, and quick calculators."] }],
    faqs: [],
    related: [{ href: "/typing-test/", label: "Typing test" }],
  },
  "brief/index.html": {
    keywords: "news headlines India, sports news brief, business news short, inshorts style reader",
    sections: [
      {
        h2: "Short news cards — News, Sports, Business",
        paragraphs: [
          "News brief shows latest India headlines in a quick, card-style feed similar to short-news apps. Switch tabs for general news, sports, or business. Each card summarizes the story in a few lines and links to the original publisher.",
        ],
      },
      {
        h2: "How it works",
        paragraphs: [
          "On open and Refresh, headlines are fetched live via rss2json.com. The page also auto-refreshes about every 5 minutes. A snapshot file (updated about every 5 minutes via GitHub Actions) is used if live fetch fails. We do not host full article text.",
        ],
      },
    ],
    faqs: [
      { q: "Is this the Inshorts app?", a: "No. This is an independent Tools page inspired by short headline UX. Content comes from Google News RSS, not Inshorts." },
      { q: "Why do headlines not load?", a: "If the snapshot file is missing or Refresh is blocked (ad blockers, rss2json limits), try again later or reload the page." },
    ],
    related: [
      { href: "/osint-search/", label: "OSINT search" },
      { href: "/domain-age/", label: "Domain age" },
    ],
  },
  "quiz/index.html": {
    keywords: "free online quiz, trivia browser",
    sections: [{ h2: "Quick trivia quiz", paragraphs: ["Ten questions on general knowledge, tech, and this site's tools. The set changes at the start of each hour in your timezone—same hour, same quiz for everyone locally."] }],
    faqs: [
      { q: "When does the quiz change?", a: "At the start of each hour on your device clock. Reload after the hour rolls over for a new set of ten questions." },
      { q: "Is score saved?", a: "No. Everything runs locally in one session." },
    ],
    related: [{ href: "/student/", label: "Student hub" }],
  },
};
