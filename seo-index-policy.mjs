/**
 * Crawl/index policy for AdSense quality: thin, novelty, UGC, and translated duplicates.
 */

/** English tools that stay indexable and may receive shared SEO fillers. */
export const PREMIUM_SEO_TOOLS = new Set([
  "income-tax-calculator.html",
  "gst-calculator.html",
  "gst-inclusive-calculator.html",
  "reverse-gst-calculator.html",
  "emi-calculator.html",
  "sip-calculator.html",
  "step-up-sip-calculator.html",
  "hra-calculator.html",
  "salary-breakup-calculator.html",
  "ctc-to-in-hand-calculator.html",
  "old-vs-new-tax-regime-calculator.html",
  "advance-tax-calculator.html",
  "nps-tier-1-calculator.html",
  "india-capital-gains-tax-calculator.html",
  "fd-vs-liquid-fund-calculator.html",
  "ltcg-tax-calculator.html",
  "stcg-tax-calculator.html",
  "pdf-merge.html",
  "compress-pdf.html",
  "reduce-image-size-in-kb.html",
  "word-counter.html",
  "character-counter.html",
  "json-formatter.html",
  "personal-loan-calculator.html",
  "home-loan-calculator.html",
  "fd-calculator.html",
  "epf-calculator.html",
  "upi-payment-link-generator.html",
  "form-16-calculator.html",
  "no-cost-emi-calculator.html",
  "ppf-calculator.html",
  "gratuity-calculator.html",
  "rent-receipt-generator.html",
  "pdf-to-word.html",
  "qr-code-generator.html",
  "salary-hike-calculator.html",
  "eighth-pay-commission-calculator.html",
  "gst-interest-late-fee-calculator.html",
  "whatsapp-link.html",
  "tds-calculator.html",
  "car-loan-calculator.html",
  "attendance-calculator.html",
  "fica-tax-calculator.html",
  "self-employment-tax-calculator.html",
  "paycheck-calculator.html",
  "sales-tax-calculator.html",
  "vat-calculator.html",
  "nigeria-paye-calculator.html",
  "kenya-paye-calculator.html",
  "south-africa-paye-calculator.html",
  "africa-vat-calculator.html",
  "mpesa-fee-calculator.html",
  "uae-vat-calculator.html",
  "saudi-vat-calculator.html",
  "gcc-vat-calculator.html",
  "uae-gratuity-calculator.html",
  "saudi-end-of-service-calculator.html",
  "qatar-gratuity-calculator.html",
  "bahrain-vat-calculator.html",
  "oman-vat-calculator.html",
  "egypt-vat-calculator.html",
  "egypt-income-tax-calculator.html",
  "uae-corporate-tax-calculator.html",
  "uae-salary-calculator.html",
  "zakat-calculator.html",
  "nigeria-vat-calculator.html",
  "kenya-vat-calculator.html",
  "south-africa-vat-calculator.html",
  "ghana-paye-calculator.html",
  "nigeria-corporate-tax-calculator.html",
  "kenya-corporate-tax-calculator.html",
  "uif-calculator.html",
  "philippines-salary-calculator.html",
  "bir-withholding-tax-calculator.html",
  "sss-contribution-calculator.html",
  "philhealth-contribution-calculator.html",
  "pag-ibig-contribution-calculator.html",
  "13th-month-pay-calculator.html",
  "philippines-income-tax-calculator.html",
  // Curated sitemap-seed pages (UK/health/business) that Search Console already shows impressions for.
  "uk-stamp-duty-calculator.html",
  "uk-take-home-pay-calculator.html",
  "margin-calculator.html",
  "calorie-calculator.html",
  "bmr-calculator.html",
  "llms-txt-generator.html",
]);

const NOINDEX_CATEGORIES = new Set(["games", "chat"]);

const INDEX_CATEGORIES = new Set([
  "india",
  "calculators",
  "documents",
  "writing",
  "developer",
  "seo",
  "productivity",
  "design",
  "student",
  "tests",
]);

const NOINDEX_TOOL_FILES = new Set([
  "free-online-chat.html",
  "hindi-chat.html",
  "study-chat.html",
  "anonymous-chat.html",
  "osint-search.html",
  "love-calculator.html",
]);

const NOINDEX_MICROSITE_SLUGS = new Set([
  "osint",
  "health",
  "chat",
  "games",
  "online-tests",
  "quiz",
  // brief is indexed (news hub) — keep crawlable
]);

/**
 * Non-premium tools need at least this many words of visible page text (tool UI + guidance + FAQs)
 * to carry ads. Thinner pages stay indexed and fully usable, but are ad-free so AdSense never
 * sees "low value content" pages with ads on them.
 */
export const MIN_AD_WORDS = 250;

/** Visible word count of an HTML fragment (scripts, styles and tags removed). */
export function visibleWordCount(html) {
  const text = String(html || "")
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ");
  return text.split(/\s+/).filter(Boolean).length;
}

/** Ads only on premium tools or pages with enough original copy. */
export function toolHasEnoughContentForAds(tool, wordCount) {
  if (PREMIUM_SEO_TOOLS.has(tool?.file)) return true;
  return typeof wordCount === "number" ? wordCount >= MIN_AD_WORDS : true;
}

export function shouldIndexEnglishTool(tool, wordCount) {
  if (!tool?.file) return false;
  if (NOINDEX_CATEGORIES.has(tool.category)) return false;
  if (NOINDEX_TOOL_FILES.has(tool.file)) return false;
  if (PREMIUM_SEO_TOOLS.has(tool.file)) return true;
  return INDEX_CATEGORIES.has(tool.category);
}

/**
 * Languages whose translated tool pages may be indexed at all. Which pages in them actually are is
 * decided page by page in seo-locale-keep.mjs. A copy is also noindex when its English tool is
 * noindex or its title was never translated (build-site.mjs). List a locale here to withhold it.
 */
export const NOINDEX_TOOL_LOCALES = new Set([]);

export function shouldIndexLocaleToolPage(locale) {
  return typeof locale === "string" && /^[a-z]{2}$/.test(locale) && locale !== "en" && !NOINDEX_TOOL_LOCALES.has(locale);
}

export function allowGenericSeoBoilerplate(tool) {
  return PREMIUM_SEO_TOOLS.has(tool?.file);
}

export function shouldIndexMicrosite(def) {
  return Boolean(def?.slug) && !NOINDEX_MICROSITE_SLUGS.has(def.slug);
}
