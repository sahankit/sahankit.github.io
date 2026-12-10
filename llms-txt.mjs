import { INDIA_INCOME_TAX_FY } from "./india-tax-fy.mjs";

const FY = INDIA_INCOME_TAX_FY.fyLabel;
const BASE = "https://thetoolhq.com";

/** Curated Markdown index for LLM crawlers (`/llms.txt`). */
export function buildLlmsTxt() {
  return `# ToolHQ
> Free, private, in-browser calculators and converters. Most tools never upload your files. Canonical host: ${BASE}

ToolHQ is a utilities site (not a government, bank, or tax-filing portal). Tax and EMI figures are illustrations for FY ${FY} unless a page says otherwise.

## Hubs
- [Home](${BASE}/): search all calculators
- [India utilities](${BASE}/india/): income tax, GST, PAN, UPI, HRA
- [Finance](${BASE}/finance/): EMI, SIP, FD, GST
- [PDF & images](${BASE}/design/): compress, resize, merge PDF
- [Developer](${BASE}/dev/): JSON, cron, JWT, schema
- [SEO lab](${BASE}/seo-lab/): meta, schema, SERP preview

## Chat (Y-Chat)
- [Y-Chat — free Yahoo-style chat rooms](${BASE}/y-chat/): guest rooms + private messenger in the browser (18+)
- [Y-Chat guide](${BASE}/guides/y-chat-guide/)
- [Y-Chat blog](${BASE}/blog/): chat-only posts (rooms, guest nicknames, messenger)
- [Chat rooms guide](${BASE}/y-chat/chat-rooms.html)
- [Private messenger guide](${BASE}/y-chat/messenger.html)

## India tax calculators (FY ${FY})
- [Income tax calculator (new vs old regime)](${BASE}/income-tax-calculator/)
- [Income tax on ₹10 LPA](${BASE}/income-tax-on-10-lpa-fy-2026-27/)
- [Income tax on ₹12.75 LPA (87A zero-tax threshold)](${BASE}/income-tax-on-12-75-lpa-fy-2026-27/)
- [Income tax on ₹15 LPA](${BASE}/income-tax-on-15-lpa-fy-2026-27/)
- [Income tax on ₹18 LPA](${BASE}/income-tax-on-18-lpa-fy-2026-27/)
- [Income tax on ₹20 LPA](${BASE}/income-tax-on-20-lpa-fy-2026-27/)
- [Income tax on ₹25 LPA](${BASE}/income-tax-on-25-lpa-fy-2026-27/)
- [Income tax on ₹30 LPA](${BASE}/income-tax-on-30-lpa-fy-2026-27/)
- [HRA exemption calculator](${BASE}/hra-calculator/)
- [Rent receipt generator](${BASE}/rent-receipt-generator/)
- [Old vs new tax regime](${BASE}/old-vs-new-tax-regime-calculator/)
- [Capital gains & indexation](${BASE}/india-capital-gains-tax-calculator/)
- [FY ${FY} slab reference](${BASE}/guides/india-income-tax-slabs-fy-2026-27/)

## Loans, SIP, GST
- [EMI calculator](${BASE}/emi-calculator/)
- [Home loan EMI](${BASE}/home-loan-calculator/)
- [Home loan prepayment](${BASE}/home-loan-prepayment-calculator/)
- [SBI home loan EMI preset](${BASE}/sbi-home-loan-emi-calculator/)
- [HDFC home loan EMI preset](${BASE}/hdfc-home-loan-emi-calculator/)
- [ICICI home loan EMI preset](${BASE}/icici-home-loan-emi-calculator/)
- [No-cost EMI true cost (GST on interest)](${BASE}/no-cost-emi-calculator/)
- [SIP calculator](${BASE}/sip-calculator/)
- [Step-up SIP](${BASE}/step-up-sip-calculator/)
- [FD vs liquid/arbitrage fund](${BASE}/fd-vs-liquid-fund-calculator/)
- [GST calculator](${BASE}/gst-calculator/)

## Exam photo & PDF utilities
- [Reduce image size in KB](${BASE}/reduce-image-size-in-kb/)
- [UPSC photo & signature resizer](${BASE}/upsc-photo-signature-resizer/)
- [SSC photo resizer](${BASE}/ssc-photo-resizer/)
- [IBPS / SBI photo & thumb resizer](${BASE}/ibps-sbi-photo-thumb-resizer/)
- [NEET / JEE photo & postcard](${BASE}/neet-jee-photo-postcard-converter/)
- [PAN photo & signature resizer](${BASE}/pan-card-photo-signature-resizer/)
- [Compress PDF](${BASE}/compress-pdf/)
- [Merge PDF](${BASE}/pdf-merge/)

## Developer & AI-search utilities
- [llms.txt generator](${BASE}/llms-txt-generator/)
- [JSON-LD schema generator](${BASE}/schema-markup-generator/)
- [Cron helper (IST / UTC next runs)](${BASE}/cron-helper/)
- [Cron next run calculator](${BASE}/cron-next-run-calculator/)
- [UPI payment QR & deep link](${BASE}/upi-payment-link-generator/)
- [Visa requirements for Indian passport](${BASE}/visa-requirements-india/)

## Optional
- [This llms.txt](${BASE}/llms.txt)
- [Sitemap index](${BASE}/sitemap-index.xml)
`;
}

export function validateLlmsTxt(text) {
  const issues = [];
  if (!text || !text.trim()) issues.push("File is empty.");
  if (!/^# /m.test(text)) issues.push("Add a top-level Markdown heading (# Site name).");
  if (!text.includes("https://")) issues.push("Include at least one absolute https:// URL.");
  if (text.length > 100_000) issues.push("File is over 100 KB — trim to the important URLs.");
  const lines = text.split(/\r?\n/);
  if (lines.length > 2000) issues.push("Over 2,000 lines — crawlers prefer a short index.");
  return { ok: issues.length === 0, issues };
}
