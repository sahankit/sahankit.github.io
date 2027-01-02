#!/usr/bin/env node
import fs from "fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import path from "path";
import {
  renderSeoHtml,
  jsonLdGraph,
  faqLd,
  softwareAppLd,
  indexSeo,
  pageSeo as corePageSeo,
} from "./seo-content.mjs";
import { extraPageSeo } from "./seo-extra.mjs";
import { finalizeSeo } from "./seo-finalize.mjs";
import { moneyPageDepth, withMoneyDepth } from "./seo-money-depth.mjs";
import { indiaPageDepth } from "./seo-india-depth.mjs";
import { studentPageDepth } from "./seo-student-depth.mjs";
import { demandPageDepth } from "./seo-demand-depth.mjs";
import { thinPageDepth0 } from "./seo-thin-0.mjs";
import { thinPageDepth1 } from "./seo-thin-1.mjs";
import { thinPageDepth2 } from "./seo-thin-2.mjs";
import { thinPageDepth3 } from "./seo-thin-3.mjs";
import { thinPageDepth4 } from "./seo-thin-4.mjs";
import { thinPageDepth5 } from "./seo-thin-5.mjs";
import { thinPageDepth6 } from "./seo-thin-6.mjs";
import { thinPageDepth7 } from "./seo-thin-7.mjs";
import { thinPageDepth8 } from "./seo-thin-8.mjs";
import { thinPageDepth9 } from "./seo-thin-9.mjs";
import { hubPageDepth } from "./seo-thin-10.mjs";
import { thinPageDepth11 } from "./seo-thin-11.mjs";
import { thinPageDepth12 } from "./seo-thin-12.mjs";
import { thinPageDepth13 } from "./seo-thin-13.mjs";
import { thinPageDepth14 } from "./seo-thin-14.mjs";
import { thinPageDepth15 } from "./seo-thin-15.mjs";
import { thinPageDepth16 } from "./seo-thin-16.mjs";
import { thinPageDepth17 } from "./seo-thin-17.mjs";
import { extraRelated, hasEnglishOnlyLinks } from "./seo-link-boost.mjs";
import { ENGLISH_DESCRIPTIONS, LOCALE_DESCRIPTIONS } from "./seo-descriptions.mjs";
import { guidePageDepth } from "./seo-guides-depth.mjs";
import { growthPageDepth } from "./seo-growth-depth.mjs";
import { buildEmbedPages, buildEmbedLanding } from "./embed-widgets.mjs";
import { sitePageSeo } from "./seo-sites.mjs";
import { referencePageSeo } from "./seo-reference.mjs";
import { INDIA_INCOME_TAX_FY, indiaTaxEngineJs } from "./india-tax-fy.mjs";
import { extraTools } from "./tools-extra.mjs";
import { moreTools } from "./tools-more.mjs";
import { morePageSeo } from "./seo-more.mjs";
import { batch4Tools } from "./tools-batch4.mjs";
import { batch4PageSeo } from "./seo-batch4.mjs";
import { batch5Tools } from "./tools-batch5.mjs";
import { batch5PageSeo } from "./seo-batch5.mjs";
import { batch6Tools } from "./tools-batch6.mjs";
import { batch6PageSeo } from "./seo-batch6.mjs";
import { batch7Tools } from "./tools-batch7.mjs";
import { batch7PageSeo } from "./seo-batch7.mjs";
import { batch8Tools } from "./tools-batch8.mjs";
import { batch8PageSeo } from "./seo-batch8.mjs";
import { batch9Tools } from "./tools-batch9.mjs";
import { batch9PageSeo } from "./seo-batch9.mjs";
import { batch10Tools } from "./tools-batch10.mjs";
import { batch10PageSeo } from "./seo-batch10.mjs";
import { batch11Tools } from "./tools-batch11.mjs";
import { batch11PageSeo } from "./seo-batch11.mjs";
import { batch12Tools } from "./tools-batch12.mjs";
import { batch12PageSeo } from "./seo-batch12.mjs";
import { batch13Tools } from "./tools-batch13.mjs";
import { batch13PageSeo } from "./seo-batch13.mjs";
import { batch14Tools } from "./tools-batch14.mjs";
import { batch14PageSeo } from "./seo-batch14.mjs";
import { batch15Tools } from "./tools-batch15.mjs";
import { batch15PageSeo } from "./seo-batch15.mjs";
import { batch16Tools } from "./tools-batch16.mjs";
import { batch16PageSeo } from "./seo-batch16.mjs";
import { batch17Tools } from "./tools-batch17.mjs";
import { batch17PageSeo } from "./seo-batch17.mjs";
import { batch20Tools } from "./tools-batch20.mjs";
import { batch20PageSeo } from "./seo-batch20.mjs";
import { batch21Tools } from "./tools-batch21.mjs";
import { batch21PageSeo } from "./seo-batch21.mjs";
import { batch22Tools } from "./tools-batch22.mjs";
import { batch22PageSeo } from "./seo-batch22.mjs";
import { batch23Tools } from "./tools-batch23.mjs";
import { batch23PageSeo } from "./seo-batch23.mjs";
import { batch24Tools } from "./tools-batch24.mjs";
import { batch24PageSeo } from "./seo-batch24.mjs";
import { batch25Tools } from "./tools-batch25.mjs";
import { batch25PageSeo } from "./seo-batch25.mjs";
import { batch26Tools } from "./tools-batch26.mjs";
import { batch26PageSeo } from "./seo-batch26.mjs";
import { batch27Tools } from "./tools-batch27.mjs";
import { batch27PageSeo } from "./seo-batch27.mjs";
import { batch28Tools } from "./tools-batch28.mjs";
import { batch28PageSeo } from "./seo-batch28.mjs";
import { batch29Tools } from "./tools-batch29.mjs";
import { batch29PageSeo } from "./seo-batch29.mjs";
import { batch30Tools } from "./tools-batch30.mjs";
import { batch30PageSeo } from "./seo-batch30.mjs";
import { batch31Tools } from "./tools-batch31.mjs";
import { batch31PageSeo } from "./seo-batch31.mjs";
import { batch32Tools } from "./tools-batch32.mjs";
import { batch32PageSeo } from "./seo-batch32.mjs";
import { batch33Tools } from "./tools-batch33.mjs";
import { batch33PageSeo } from "./seo-batch33.mjs";
import { batch34Tools } from "./tools-batch34.mjs";
import { batch34PageSeo } from "./seo-batch34.mjs";
import { batch35Tools } from "./tools-batch35.mjs";
import { batch35PageSeo } from "./seo-batch35.mjs";
import { batch36Tools } from "./tools-batch36.mjs";
import { batch36PageSeo } from "./seo-batch36.mjs";
import { batch37Tools } from "./tools-batch37.mjs";
import { batch37PageSeo } from "./seo-batch37.mjs";
import { batch38Tools } from "./tools-batch38.mjs";
import { batch38PageSeo } from "./seo-batch38.mjs";
import { batch39Tools } from "./tools-batch39.mjs";
import { batch39PageSeo } from "./seo-batch39.mjs";
import { batch40Tools } from "./tools-batch40.mjs";
import { batch40PageSeo } from "./seo-batch40.mjs";
import { batch41Tools } from "./tools-batch41.mjs";
import { batch41PageSeo } from "./seo-batch41.mjs";
import { batch42Tools } from "./tools-batch42.mjs";
import { batch42PageSeo } from "./seo-batch42.mjs";
import { batch43Tools } from "./tools-batch43.mjs";
import { batch43PageSeo } from "./seo-batch43.mjs";
import { batch44Tools } from "./tools-batch44.mjs";
import { batch44PageSeo } from "./seo-batch44.mjs";
import { batch45Tools } from "./tools-batch45.mjs";
import { batch45PageSeo } from "./seo-batch45.mjs";
import { batch46Tools } from "./tools-batch46.mjs";
import { batch46PageSeo } from "./seo-batch46.mjs";
import { GAME_PLAY_HINTS } from "./game-hints.mjs";
import { IMAGE_KB_PRESETS, kbPresetPageSeo } from "./seo-kb-presets.mjs";
import { LPA_TAX_PRESETS, lpaPresetPageSeo } from "./seo-lpa-presets.mjs";
import { batch47Tools } from "./tools-batch47.mjs";
import { batch47PageSeo } from "./seo-batch47.mjs";
import { batch48Tools } from "./tools-batch48.mjs";
import { batch48PageSeo } from "./seo-batch48.mjs";
import { batch49Tools } from "./tools-batch49.mjs";
import { batch50Tools } from "./tools-batch50.mjs";
import { batch50PageSeo } from "./seo-batch50.mjs";
import { batch51Tools } from "./tools-batch51.mjs";
import { batch51PageSeo } from "./seo-batch51.mjs";
import { batch52Tools } from "./tools-batch52.mjs";
import { batch52PageSeo } from "./seo-batch52.mjs";
import { batch53Tools } from "./tools-batch53.mjs";
import { batch53PageSeo } from "./seo-batch53.mjs";
import { batch54Tools } from "./tools-batch54.mjs";
import { batch54PageSeo } from "./seo-batch54.mjs";
import { batch55Tools } from "./tools-batch55.mjs";
import { batch55PageSeo } from "./seo-batch55.mjs";
import { batch56Tools } from "./tools-batch56.mjs";
import { batch56PageSeo } from "./seo-batch56.mjs";
import { batch57Tools } from "./tools-batch57.mjs";
import { batch57PageSeo } from "./seo-batch57.mjs";
import { batch58Tools } from "./tools-batch58.mjs";
import { batch58PageSeo } from "./seo-batch58.mjs";
import { batch59Tools } from "./tools-batch59.mjs";
import { batch59PageSeo } from "./seo-batch59.mjs";
import { batch60Tools } from "./tools-batch60.mjs";
import { batch60PageSeo, batch60Depth, batch60Links } from "./seo-batch60.mjs";
import { batch61Tools } from "./tools-batch61.mjs";
import { batch61PageSeo, batch61Depth, batch61Links } from "./seo-batch61.mjs";
import { dataCsvFiles, dataGuides, dataGuidesPageSeo } from "./data-pages.mjs";
import { EXAM_PORTAL_PRESETS, examPortalPageSeo } from "./exam-portal-presets.mjs";
import { BANK_EMI_PRESETS, CREDIT_NOCOST_PRESET, emiPresetPageSeo } from "./seo-emi-presets.mjs";
import { buildLlmsTxt } from "./llms-txt.mjs";
import { loadBlogPosts, loadChatBlogPosts } from "./blog-build.mjs";

const GAME_HINT_ACTION_FILES = new Set([
  "sudoku-game.html",
  "wordle-game.html",
  "hangman-game.html",
  "minesweeper-game.html",
  "tic-tac-toe.html",
]);
import { micrositeDefs, micrositeMain, quizSiteBody, briefSiteBody } from "./sites.mjs";
import { buildInfoPages } from "./site-legal.mjs";
import { buildFreelancePage } from "./freelance-page.mjs";
import {
  shouldIndexEnglishTool,
  shouldIndexLocaleToolPage,
  visibleWordCount,
  toolHasEnoughContentForAds,
  shouldIndexMicrosite,
} from "./seo-index-policy.mjs";
import { buildBriefFeedsJson } from "./fetch-brief-feeds.mjs";
import { CATEGORY_ICON, iconSvg, iconTile, toolCardHtml, hubCardHtml } from "./ui-icons.mjs";
import {
  OG_IMAGE,
  SITE_NAME,
  SITE_PUBLISHER,
  escapeMeta,
  canonicalFromFile,
  webSiteLd,
  breadcrumbLd,
  webPageNode,
  fallbackToolSeo,
  fallbackGuideSeo,
  enrichToolSeo,
  enrichContentSeo,
  buildMetaDescription,
  formatDocumentTitle,
  fitDocumentTitle,
  fitMetaDescription,
} from "./seo-build.mjs";
import {
  DEFAULT_LOCALE,
  LOCALES,
  PREFIX_LOCALES,
  localeHomePath,
  localePath,
  localeFile,
  localeHref,
  localeMeta,
  hreflangHeadTags,
  ogLocaleAlternateTags,
  sitemapHreflangXml,
  HREFLANG_LOCALES,
  stripLocalePrefix,
  t,
  languageSwitcherHtml,
} from "./i18n.mjs";

import { extractTextStrings, localizeHtml } from "./i18n-html.mjs";
import { applyLocalePage, localePage, translateScripts } from "./locale-pages.mjs";
import { ensureTranslations, dictFor } from "./i18n-translate.mjs";
import { keepTranslation, MORE_PAGES_HEADING } from "./seo-locale-keep.mjs";

const pageSeo = {
  ...corePageSeo,
  ...extraPageSeo,
  ...morePageSeo,
  ...batch4PageSeo,
  ...batch5PageSeo,
  ...batch6PageSeo,
  ...batch7PageSeo,
  ...batch8PageSeo,
  ...batch9PageSeo,
  ...batch10PageSeo,
  ...batch11PageSeo,
  ...batch12PageSeo,
  ...batch13PageSeo,
  ...batch14PageSeo,
  ...batch15PageSeo,
  ...batch16PageSeo,
  ...batch17PageSeo,
  ...batch20PageSeo,
  ...batch21PageSeo,
  ...batch22PageSeo,
  ...batch23PageSeo,
  ...batch24PageSeo,
  ...batch25PageSeo,
  ...batch26PageSeo,
  ...batch27PageSeo,
  ...batch28PageSeo,
  ...batch29PageSeo,
  ...batch30PageSeo,
  ...batch31PageSeo,
  ...batch32PageSeo,
  ...batch33PageSeo,
  ...batch34PageSeo,
  ...batch35PageSeo,
  ...batch36PageSeo,
  ...batch37PageSeo,
  ...batch38PageSeo,
  ...batch39PageSeo,
  ...batch40PageSeo,
  ...batch41PageSeo,
  ...batch42PageSeo,
  ...batch43PageSeo,
  ...batch44PageSeo,
  ...batch45PageSeo,
  ...batch46PageSeo,
  ...kbPresetPageSeo,
  ...lpaPresetPageSeo,
  ...examPortalPageSeo,
  ...emiPresetPageSeo,
  ...batch47PageSeo,
  ...batch48PageSeo,
  ...batch50PageSeo,
  ...batch51PageSeo,
  ...batch52PageSeo,
  ...batch53PageSeo,
  ...batch54PageSeo,
  ...batch55PageSeo,
  ...batch56PageSeo,
  ...batch57PageSeo,
  ...batch58PageSeo,
  ...batch59PageSeo,
  ...batch60PageSeo,
  ...batch61PageSeo,
  ...dataGuidesPageSeo,
  ...sitePageSeo,
  ...referencePageSeo,
};

// In-depth guides on the main India money pages (seo-money-depth.mjs).
for (const [file, depth] of Object.entries(moneyPageDepth)) {
  pageSeo[file] = withMoneyDepth(pageSeo[file], depth);
}
// India tax, salary and loan pages that used to be a short tool plus template text (seo-india-depth.mjs).
for (const [file, depth] of Object.entries(indiaPageDepth)) {
  pageSeo[file] = withMoneyDepth(pageSeo[file], depth);
}
// Grade and GPA calculators, car depreciation (seo-student-depth.mjs).
for (const [file, depth] of Object.entries(studentPageDepth)) {
  pageSeo[file] = withMoneyDepth(pageSeo[file], depth);
}
// Thin pages with proven Search Console impressions (seo-demand-depth.mjs).
for (const [file, depth] of Object.entries(demandPageDepth)) {
  pageSeo[file] = withMoneyDepth(pageSeo[file], depth);
}
// Set while a translated copy is being rendered: guide text that has no translation yet is left out.
let gateDict = null;

// Guides for the remaining thin tool pages, one group per file.
for (const group of [thinPageDepth0, thinPageDepth1, thinPageDepth2, thinPageDepth3, thinPageDepth4, thinPageDepth5, thinPageDepth6, thinPageDepth7, thinPageDepth8, thinPageDepth9, thinPageDepth11, thinPageDepth12, thinPageDepth13, thinPageDepth14, thinPageDepth15, thinPageDepth16, thinPageDepth17, batch60Depth, batch61Depth, guidePageDepth]) {
  for (const [file, depth] of Object.entries(group)) pageSeo[file] = withMoneyDepth(pageSeo[file], depth);
}
for (const [file, links] of [...Object.entries(batch60Links), ...Object.entries(batch61Links)]) {
  const seen = new Set(links.map((l) => l.href));
  pageSeo[file] = { ...pageSeo[file], related: [...links, ...(pageSeo[file]?.related || []).filter((r) => !seen.has(r.href))] };
}
// Pages already near page one in Search Console: converters, data usage, acronyms, UK tax (seo-growth-depth.mjs).
for (const [file, depth] of Object.entries(growthPageDepth)) {
  pageSeo[file] = withMoneyDepth(pageSeo[file], depth);
}

const ROOT = path.dirname(new URL(import.meta.url).pathname);
const BASE = "https://thetoolhq.com";
const BUILD_DATE = new Date().toISOString().slice(0, 10);
const STABLE_LASTMOD = "2026-11-04";

/* ---------- Honest "last updated" dates ----------
 * Each tool page keeps a fingerprint of its tool and guide content in content-dates.json.
 * The date moves only when that content really changes, so the visible "Updated" line,
 * dateModified and sitemap <lastmod> stay truthful (Google ignores lastmod on sites that
 * bump it on every build). First sighting: the git date of the file that defines the tool. */
const CONTENT_DATES_FILE = path.join(ROOT, "content-dates.json");
const contentDates = (() => {
  try {
    return JSON.parse(fs.readFileSync(CONTENT_DATES_FILE, "utf8"));
  } catch {
    return {};
  }
})();
const contentDateByPath = new Map();
const toolSourceText = new Map();
function toolSourceFile(file) {
  const needle = `file: "${file}"`;
  for (const f of fs.readdirSync(ROOT).filter((x) => /^tools-batch\d+\.mjs$/.test(x) || x === "build-site.mjs")) {
    if (!toolSourceText.has(f)) toolSourceText.set(f, fs.readFileSync(path.join(ROOT, f), "utf8"));
    if (toolSourceText.get(f).includes(needle)) return f;
  }
  return "";
}
const gitDateCache = new Map();
function gitDate(rel) {
  if (!rel) return BUILD_DATE;
  if (!gitDateCache.has(rel)) {
    let d = "";
    try {
      d = execFileSync("git", ["log", "-1", "--format=%cs", "--", rel], { cwd: ROOT, encoding: "utf8" }).trim();
    } catch {
      /* not a git checkout */
    }
    gitDateCache.set(rel, /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : BUILD_DATE);
  }
  return gitDateCache.get(rel);
}
/** build-site.mjs changes in almost every commit, so for tools defined there use the last
 *  commit that added or moved that tool's definition instead of the file's latest commit. */
function gitDateForTool(file) {
  const src = toolSourceFile(file);
  if (src !== "build-site.mjs") return gitDate(src);
  try {
    const d = execFileSync("git", ["log", "-1", "--format=%cs", "-S", `file: "${file}"`, "--", src], { cwd: ROOT, encoding: "utf8" }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  } catch {
    /* fall through */
  }
  return STABLE_LASTMOD;
}
function contentDateFor(file, canonical, parts) {
  const fp = createHash("sha1").update(JSON.stringify(parts)).digest("hex").slice(0, 16);
  const prev = contentDates[file];
  let date;
  if (prev && prev.fp === fp) date = prev.date;
  else if (prev) date = BUILD_DATE;
  else date = gitDateForTool(file);
  if (date > BUILD_DATE) date = BUILD_DATE;
  contentDates[file] = { fp, date };
  contentDateByPath.set(canonical, date);
  return date;
}
const UPDATED_LABEL = {
  en: "Updated", es: "Actualizado", hi: "अपडेट किया गया", zh: "更新于", ar: "آخر تحديث", fr: "Mis à jour",
  pt: "Atualizado", ru: "Обновлено", bn: "হালনাগাদ", ja: "更新日", de: "Aktualisiert", ko: "업데이트",
  id: "Diperbarui", tr: "Güncellendi", vi: "Cập nhật",
};
function updatedLineHtml(date, lang) {
  let label = date;
  try {
    label = new Intl.DateTimeFormat(localeMeta(lang).hreflang || "en", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
  } catch {
    /* keep ISO */
  }
  return `<p class="page-updated">${UPDATED_LABEL[lang] || UPDATED_LABEL.en} <time datetime="${date}">${label}</time></p>`;
}
const ANALYTICS_CONFIG_PATH = path.join(ROOT, "assets/analytics.json");

/** Optional: GA_MEASUREMENT_ID env overrides analytics.json at build time (CI-friendly). */
function applyAnalyticsEnv() {
  const fromEnv = process.env.GA_MEASUREMENT_ID?.trim();
  if (!fromEnv) return;
  let cfg = { measurementId: "", anonymizeIp: true, sendPageView: true };
  try {
    cfg = { ...cfg, ...JSON.parse(fs.readFileSync(ANALYTICS_CONFIG_PATH, "utf8")) };
  } catch {
    /* new file */
  }
  cfg.measurementId = fromEnv;
  fs.writeFileSync(ANALYTICS_CONFIG_PATH, `${JSON.stringify(cfg, null, 2)}\n`);
}

applyAnalyticsEnv();

function headerSearchHtml(locale = DEFAULT_LOCALE) {
  const home = localeHomePath(locale);
  return `
    <form class="header-search" role="search" action="${home}" method="get" data-tool-finder>
      <label class="sr-only" for="header-search-input">${t(locale, "searchTools")}</label>
      <input type="search" id="header-search-input" name="q" placeholder="${escapeMeta(t(locale, "searchTools"))}…  ( / )" autocomplete="off" enterkeyhint="search" />
      <div class="search-results search-results--pop" data-results aria-label="${escapeMeta(t(locale, "matchingTools"))}"></div>
    </form>
    <button type="button" class="header-search-toggle" aria-label="${escapeMeta(t(locale, "searchTools"))}" aria-expanded="false" aria-controls="header-search-input">${iconSvg("search")}</button>`;
}

function navHtml(isHome = false, locale = DEFAULT_LOCALE, pagePath = "/") {
  const home = localeHomePath(locale);
  const lp = (p) => localePath(locale, p);
  const hubsHash = `${home}#hubs`;
  return `
<a class="skip-link" href="#main">${t(locale, "skip")}</a>
<header class="site-header">
  <div class="site-header-inner">
    <a class="brand" href="${home}" aria-label="${SITE_NAME} home"><span class="brand-mark" aria-hidden="true"><img src="/assets/logo-mark.svg" width="32" height="32" alt=""></span><span class="brand-word"><span class="brand-tool">Tool</span><span class="brand-hq">HQ</span></span></a>
    <nav class="site-nav" aria-label="Main">
      ${isHome ? `<a href="#find-tool">${t(locale, "search")}</a>` : ""}
      <a href="${hubsHash}">${t(locale, "hubs")}</a>
      <a href="${lp("/finance/")}">${t(locale, "finance")}</a>
      <a href="${lp("/india/")}">${t(locale, "india")}</a>
      <a href="${lp("/dev/")}">${t(locale, "developer")}</a>
      <a class="nav-extra" href="${lp("/design/")}">${t(locale, "design")}</a>
      <a class="nav-extra" href="${lp("/guides/")}">${t(locale, "guides")}</a>
      <a class="nav-extra" href="/blog/">Blog</a>
    </nav>
    ${languageSwitcherHtml(locale, pagePath)}
    ${isHome ? "" : headerSearchHtml(locale)}
    <details class="nav-menu">
      <summary aria-label="Menu"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary>
      <nav class="nav-menu-panel" aria-label="Menu">
        <a href="${hubsHash}">${t(locale, "hubs")}</a>
        <a href="${lp("/finance/")}">${t(locale, "finance")}</a>
        <a href="${lp("/india/")}">${t(locale, "india")}</a>
        <a href="${lp("/dev/")}">${t(locale, "developer")}</a>
        <a href="${lp("/design/")}">${t(locale, "design")}</a>
        <a href="${lp("/guides/")}">${t(locale, "guides")}</a>
        <a href="/blog/">Blog</a>
      </nav>
    </details>
  </div>
</header>`;
}

const FOOTER_POPULAR = [
  ["/y-chat/", "Y-Chat (free chat rooms)"],
  ["/word-counter/", "Word counter"],
  ["/income-tax-calculator/", "Income tax calculator"],
  ["/gst-calculator/", "GST calculator"],
  ["/emi-calculator/", "EMI calculator"],
  ["/pdf-merge/", "Merge PDF"],
  ["/qr-code-generator/", "QR code generator"],
];

function footerHtml(locale = DEFAULT_LOCALE) {
  const dict = locale === DEFAULT_LOCALE ? null : dictFor(locale);
  const lbl = (s) => (dict ? trDict(dict, s) : s);
  const lp = (p) => localeHref(locale, p);
  const list = (items) => items.map(([href, label]) => `<li><a href="${lp(href)}">${lbl(label)}</a></li>`).join("");
  // Footer appears on every page: spend those links on hubs that can rank, not noindex ones.
  const hubs = micrositeDefs
    .filter((s) => shouldIndexMicrosite(s))
    .slice(0, 5)
    .map((s) => [`/${s.slug}/`, lbl(s.hero)]);
  const home = localeHomePath(locale);
  return `
<footer class="site-footer">
  <div class="site-footer-inner">
    <div class="footer-brand">
      <a class="brand" href="${home}" aria-label="${SITE_NAME} home"><span class="brand-mark" aria-hidden="true"><img src="/assets/logo-mark.svg" width="32" height="32" alt=""></span><span class="brand-word"><span class="brand-tool">Tool</span><span class="brand-hq">HQ</span></span></a>
      <p>${tools.length}+ ${t(locale, "footerBlurb")}</p>
    </div>
    <nav class="footer-col" aria-label="Popular tools"><h2>${t(locale, "popular")}</h2><ul>${list(FOOTER_POPULAR)}</ul></nav>
    <nav class="footer-col" aria-label="Topic hubs"><h2>${t(locale, "hubs")}</h2><ul>${list(hubs)}</ul></nav>
    <nav class="footer-col" aria-label="Site"><h2>${t(locale, "site")}</h2><ul>${list([
      ["/guides/writing-tools/", t(locale, "guides")],
      ["/blog/", "Blog"],
      ["/embed/", "Free widgets for your site"],
      ["/freelance/", "Hire the developer"],
      ["/about/", t(locale, "about")],
      ["/terms/", t(locale, "terms")],
      ["/privacy/", t(locale, "privacy")],
      ["/disclaimer/", t(locale, "disclaimer")],
      ["/contact/", t(locale, "contact")],
      ["/languages/", t(locale, "languages")],
      ["/sitemap.xml", t(locale, "sitemap")],
    ])}</ul></nav>
  </div>
  <p class="footer-owner">${escapeMeta(SITE_PUBLISHER.founder)} · ${escapeMeta(SITE_PUBLISHER.company)} · ${escapeMeta(SITE_PUBLISHER.locality)} · <a href="mailto:${escapeMeta(SITE_PUBLISHER.contactEmail)}">${escapeMeta(SITE_PUBLISHER.contactEmail)}</a></p>
  <p class="footer-note">${t(locale, "footerNote")}</p>
</footer>`;
}

const headCommon = (title, desc, canonicalPath, keywords = "", opts = {}) => {
  const safeTitle = escapeMeta(fitDocumentTitle(title));
  const d = escapeMeta(fitMetaDescription(desc));
  const k = keywords ? escapeMeta(keywords) : "";
  const canonical = `${BASE}${canonicalPath}`;
  const ogImage = `${BASE}${OG_IMAGE}`;
  const robots = opts.noindex ? "noindex, follow" : "index, follow, max-image-preview:large";
  // Preconnect only — AdSense/GA scripts load after first paint via ads.js / analytics.js
  // so they do not compete with render-blocking CSS on mobile Slow 4G.
  const adHead = opts.noAds || opts.noindex
    ? ""
    : `
  <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossorigin />
  <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />`;
  return `
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="google-adsense-account" content="ca-pub-5596933121293455" />${adHead}
  <meta name="robots" content="${robots}" />
  <meta name="author" content="${escapeMeta(SITE_PUBLISHER.founder)}" />
  <meta name="theme-color" content="#0f766e" />
  <meta name="color-scheme" content="light" />
  <link rel="preconnect" href="https://www.googletagmanager.com" crossorigin />
  <link rel="preload" href="/assets/site.css" as="style" />
  <link rel="stylesheet" href="/assets/site.css" />
  <title>${safeTitle}</title>
  <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
  <link rel="icon" href="/assets/favicon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" />
  <link rel="manifest" href="/manifest.webmanifest" />
  <meta name="description" content="${d}" />
  ${k ? `<meta name="keywords" content="${k}" />` : ""}
  <link rel="canonical" href="${canonical}" />
  <link rel="sitemap" type="application/xml" title="Sitemap" href="${BASE}/sitemap.xml" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="${SITE_NAME}" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${d}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="og:locale" content="${opts.ogLocale || localeMeta(opts.lang || DEFAULT_LOCALE).ogLocale}" />
  ${ogLocaleAlternateTags(opts.lang || DEFAULT_LOCALE)}
  ${opts.hreflang !== false && !opts.noindex && (opts.hreflangPath || opts.hreflangHome) ? hreflangHeadTags(BASE, opts.hreflangPath || "/") : ""}
  ${opts.lang ? `<meta http-equiv="content-language" content="${escapeMeta(localeMeta(opts.lang).hreflang)}" />` : ""}
  <meta property="og:image" content="${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="${escapeMeta(t(opts.lang || DEFAULT_LOCALE, "ogImageAlt"))}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${d}" />
  <meta name="twitter:image" content="${ogImage}" />
  <script src="/assets/analytics.js" defer></script>
  ${opts.noAds || opts.noindex ? "" : '<script src="/assets/ads.js" defer></script>\n  '}
  <script src="/assets/tool-busy.js" defer></script>
  <script src="/assets/site-ui.js" defer></script>
  <script src="/assets/printable.js" defer></script>
  <script src="/assets/ga-events.js" defer></script>
  <script src="/assets/share-result.js" defer></script>`;
};

function buildJsonLd(title, desc, canonicalPath, opts = {}) {
  const lang = opts.lang || DEFAULT_LOCALE;
  const inLanguage = localeMeta(lang).hreflang;
  const graph = [];
  if (opts.isHome) {
    graph.push(webSiteLd(BASE, { homePath: canonicalPath, description: desc }));
  }
  if (opts.isHome && opts.itemList?.length) {
    graph.push({
      "@type": "ItemList",
      name: opts.itemListName || "Popular free online tools",
      inLanguage,
      itemListElement: opts.itemList.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${BASE}${item.url}`,
      })),
    });
  }
  const webPage = webPageNode(title, desc, canonicalPath, BASE, inLanguage);
  if (opts.dateModified) webPage.dateModified = opts.dateModified;
  graph.push(webPage);
  const bc = breadcrumbLd(opts.breadcrumbs, BASE, canonicalPath);
  if (bc) graph.push(bc);
  const faq = faqLd(opts.faqs);
  if (faq) graph.push(faq);
  if (opts.softwareApp) {
    const appName = opts.appName || title;
    graph.push({
      ...softwareAppLd(appName, desc, canonicalPath, BASE, { category: opts.appCategory }),
      url: `${BASE}${canonicalPath}`,
    });
  }
  if (opts.howTo?.steps?.length) {
    graph.push({
      "@type": "HowTo",
      name: opts.howTo.name || title,
      description: opts.howTo.description || desc,
      inLanguage,
      step: opts.howTo.steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.name,
        text: String(s.text).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(),
      })),
    });
  }
  return jsonLdGraph([{ "@context": "https://schema.org", "@graph": graph }]);
}

function uiDataAttrs(locale) {
  const pairs = [
    ["copy", "copy"],
    ["copied", "copied"],
    ["copy-failed", "copyFailed"],
    ["copy-link", "copyLink"],
    ["copy-link-inputs", "copyLinkInputs"],
    ["link-copied", "linkCopied"],
    ["save-pdf", "savePdf"],
    ["copy-summary", "copySummary"],
    ["summary-copied", "summaryCopied"],
    ["copy-result", "copyResult"],
    ["hint", "hint"],
    ["hide-hint", "hideHint"],
    ["enter-valid", "enterValid"],
    ["search-type", "searchEmpty"], // n filled below
    ["search-none", "searchNone"],
    ["search-unavailable", "searchUnavailable"],
  ];
  return pairs
    .map(([attr, key]) => `data-ui-${attr}="${escapeMeta(t(locale, key, key === "searchEmpty" ? { n: tools.length } : {}))}"`)
    .join(" ");
}

/** Give every visible form field without a label a name that screen readers can announce. */
function labelFields(html) {
  return html
    .split(/(<script[\s\S]*?<\/script>|<label\b[\s\S]*?<\/label>)/gi)
    .map((chunk) => {
      if (/^<(?:script|label)\b/i.test(chunk)) return chunk;
      return chunk.replace(/<(input|select|textarea)\b([^>]*?)(\s*\/?)>/gi, (full, tag, attrs, end) => {
        if (/\baria-label(?:ledby)?=|\btype="(?:hidden|button|submit)"/i.test(attrs)) return full;
        const id = attrs.match(/\bid="([^"]+)"/)?.[1];
        if (id && html.includes(`for="${id}"`)) return full;
        const name = attrs.match(/\bplaceholder="([^"]+)"/)?.[1] || (/\breadonly\b/i.test(attrs) || id === "out" ? "Result" : "Input");
        return `<${tag}${attrs} aria-label="${name}"${end}>`;
      });
    })
    .join("");
}

function page(urlPath, title, desc, mainHtml, breadcrumb = "", opts = {}) {
  mainHtml = labelFields(mainHtml);
  title = formatDocumentTitle(title);
  const canonicalPath = opts.canonical || urlPath;
  const lang = opts.lang || DEFAULT_LOCALE;
  const dir = opts.dir || "ltr";
  const pagePath = opts.pagePath || canonicalPath;
  // English only: translated descriptions are looked up by the older English text.
  if (lang === DEFAULT_LOCALE) desc = ENGLISH_DESCRIPTIONS[canonicalPath] || desc;
  return `<!DOCTYPE html>
<html lang="${lang}"${dir === "rtl" ? ' dir="rtl"' : ""} ${uiDataAttrs(lang)}>
<head>${headCommon(title, desc, canonicalPath, opts.keywords || "", opts)}
${buildJsonLd(title, desc, canonicalPath, opts)}
</head>
<body${opts.noAds || opts.noindex ? ' class="no-ads"' : ""}>
${navHtml(opts.isHome, lang, pagePath)}
<main class="wrap" id="main">
${breadcrumb}
${opts.dateModified ? mainHtml.replace(/(<p class="page-lead">[\s\S]*?<\/p>)(<\/header>)/, (m, a, b) => a + updatedLineHtml(opts.dateModified, lang) + b) : mainHtml}
</main>
${footerHtml(lang)}
</body>
</html>`;
}

const ad = `<aside class="ad-slot ad-slot--top" data-ad hidden aria-label="Advertisement"></aside>`;
const adBelow = `<aside class="ad-slot ad-slot--below" data-ad hidden aria-label="Advertisement"></aside>`;
const ADS_DISABLED_CATEGORIES = new Set(["chat", "games", "tests"]);
const ADS_DISABLED_FILES = new Set([
  "osint-search.html",
  "free-online-chat.html",
  "hindi-chat.html",
  "study-chat.html",
  "anonymous-chat.html",
  "love-calculator.html",
]);
const ADS_DISABLED_MICROSITE_SLUGS = new Set(["osint", "health", "chat", "games", "online-tests", "quiz", "brief"]);

function adsAllowedForTool(tool) {
  if (!tool) return true;
  if (tool.file && ADS_DISABLED_FILES.has(tool.file)) return false;
  if (tool.category && ADS_DISABLED_CATEGORIES.has(tool.category)) return false;
  return true;
}

function adsAllowedForMicrosite(def) {
  return def?.slug && !ADS_DISABLED_MICROSITE_SLUGS.has(def.slug);
}

/** Every tool page gets AdSense slots even if a template omits \${ad}. */
function ensureToolAds(body, allowAds = true) {
  if (!allowAds) return body;
  let html = body;
  if (!html.includes("ad-slot")) {
    const hero = html.match(/<header class="page-hero"[\s\S]*?<\/header>/);
    if (hero) html = html.replace(hero[0], () => `${hero[0]}\n${ad}`);
    else html = html.replace(/(<h1>[\s\S]*?<\/h1>)/, `$1\n${ad}`);
  }
  if (!html.includes("ad-slot--below")) html = `${html.trimEnd()}\n${adBelow}\n`;
  return html;
}

const HUB_CATEGORIES = [
  { id: "writing", title: "Text & writing" },
  { id: "calculators", title: "Calculators" },
  { id: "india", title: "India utilities" },
  { id: "productivity", title: "Productivity" },
  { id: "design", title: "Design & color" },
  { id: "documents", title: "PDF & images" },
  { id: "seo", title: "SEO & web" },
  { id: "developer", title: "Developer utilities" },
  { id: "security", title: "Security & passwords" },
  { id: "student", title: "Student tools" },
  { id: "chat", title: "Free chat (Y-Chat)" },
  { id: "games", title: "Free online games" },
  { id: "tests", title: "Online tests (webcam, mic, keyboard)" },
];

const CATEGORY_HUB = {
  writing: { href: "/writing/", label: "Writing toolkit" },
  calculators: { href: "/finance/", label: "Finance & calculators" },
  india: { href: "/india/", label: "India utilities" },
  productivity: { href: "/productivity/", label: "Productivity hub" },
  design: { href: "/design/", label: "Design & media" },
  documents: { href: "/design/", label: "PDF & images" },
  seo: { href: "/seo-lab/", label: "SEO lab" },
  developer: { href: "/dev/", label: "Developer utilities" },
  security: { href: "/security/", label: "Security & crypto tools" },
  student: { href: "/student/", label: "Student toolkit" },
  games: { href: "/games/", label: "Free online games" },
  tests: { href: "/online-tests/", label: "Online tests" },
  chat: { href: "/y-chat/", label: "Free chat (Y-Chat)" },
};

const FEATURED_HUB_SLUGS = ["finance", "india", "eu", "africa", "middle-east", "philippines", "health", "dev", "games", "online-tests", "osint", "ai-writing", "student", "brief", "quiz"];

const POPULAR_TOOL_FILES = [
  "word-counter.html",
  "character-counter.html",
  "income-tax-calculator.html",
  // Searched heavily right now (Dec 2026): keep these near the top of the home page.
  "federal-income-tax-calculator.html",
  "eighth-pay-commission-calculator.html",
  "labour-code-salary-calculator.html",
  "gold-jewellery-price-calculator.html",
  "no-tax-on-tips-calculator.html",
  "uk-stamp-duty-calculator.html",
  "personal-loan-calculator.html",
  "ltcg-tax-calculator.html",
  "home-loan-calculator.html",
  "gst-calculator.html",
  "emi-calculator.html",
  "sip-calculator.html",
  "salary-hike-calculator.html",
  "car-loan-calculator.html",
  "whatsapp-link.html",
  "fica-tax-calculator.html",
  "kenya-paye-calculator.html",
  "scientific-calculator.html",
  "internet-speed-test.html",
  "pdf-merge.html",
  "compress-pdf.html",
  "pdf-to-word.html",
  "reduce-image-size-in-kb.html",
  "qr-code-generator.html",
  "image-to-text.html",
  "spin-the-wheel.html",
  "ai-meta-description-generator.html",
  "json-formatter.html",
  "password-generator.html",
  "typing-test.html",
  "grammar-checker.html",
];

function stripLeadTags(text) {
  return String(text ?? "").replace(/<[^>]+>/g, "");
}

function normalizeToolBody(body, t, leadOverride) {
  const hub = CATEGORY_HUB[t.category];
  const icon = CATEGORY_ICON[t.category];
  const eyebrow = hub
    ? `<a class="eyebrow tone-${icon?.[1] || "violet"}" href="${hub.href}">${iconSvg(icon?.[0])}${hub.label}</a>`
    : "";
  // The intro is plain text: drop any <strong>/<em> the guide's direct answer uses.
  const lead = escapeMeta(stripLeadTags(leadOverride || t.desc || t.cardDesc));
  if (!/<h1>/.test(body)) return body;
  // Function replacement: a lead like "$16,100" must not be read as a $1 back-reference.
  return body.replace(
    /<h1>([^<]*)<\/h1>/,
    (m, h1) => `<header class="page-hero">${eyebrow}<h1>${h1}</h1><p class="page-lead">${lead}</p></header>`,
  );
}

function breadcrumbHtml(items) {
  const lis = items
    .map((it, i) =>
      i === items.length - 1 || !it.url
        ? `<li aria-current="page">${it.name}</li>`
        : `<li><a href="${it.url}">${it.name}</a></li>`,
    )
    .join("");
  return `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${lis}</ol></nav>`;
}

const toolCardName = (slug) => tools.find((x) => x.file === `${slug}.html`)?.card || "";

function relatedCardsHtml(related, self, locale, { workflow = false } = {}) {
  const cards = [];
  const main = (related || []).filter((r) => r?.href && r.href !== "/" && r.href !== self).slice(0, 6);
  const extra = extraRelated(self.replace(/^\/|\/$/g, ""), main, toolCardName, { translated: Boolean(gateDict) });
  for (const r of [...main, ...extra]) {
    if (!r?.href || r.href === "/" || r.href === self) continue;
    const t = tools.find((x) => canonicalFromFile(x.file) === r.href);
    const hub = micrositeDefs.find((s) => `/${s.slug}/` === r.href);
    if (hub) {
      cards.push(hubCardHtml({ slug: hub.slug, title: r.label, desc: hub.blurb }));
    } else if (/^\/(guides|blog)\//.test(r.href)) {
      cards.push(
        `<a class="card tool-card" href="${r.href}">${iconTile(["book", "violet"])}<span class="card-body"><h3 class="card-title">${r.label}</h3><p>Guide</p></span></a>`,
      );
    } else {
      cards.push(toolCardHtml({ href: r.href, title: t?.card || r.label, desc: t?.cardDesc || "", category: t?.category }));
    }
    if (cards.length >= 10) break;
  }
  if (!cards.length) return "";
  const loc = locale || DEFAULT_LOCALE;
  const headingKey = workflow ? "relatedWorkflow" : "related";
  const heading = t(loc, headingKey);
  return `<section class="related-tools" aria-labelledby="related-heading">
<h2 id="related-heading">${heading === headingKey ? (workflow ? "Related in this workflow" : "Related tools") : heading}</h2>
<div class="grid grid--compact">${cards.join("")}</div>
</section>`;
}

function categoryTitle(locale, id) {
  const key = `cat_${id}`;
  const localized = t(locale, key);
  if (localized !== key) return localized;
  return HUB_CATEGORIES.find((c) => c.id === id)?.title || id;
}

function hubSectionsHtml(locale = DEFAULT_LOCALE) {
  const blocks = HUB_CATEGORIES.map(({ id }) => {
    const list = tools.filter((t) => t.category === id && !t.skipHomeCatalog);
    if (!list.length) return null;
    return { id, title: categoryTitle(locale, id), list };
  }).filter(Boolean);
  const panels = blocks
    .map(({ id, title, list }) => {
      return `<details class="category-panel">
<summary>${iconTile(CATEGORY_ICON[id], "icon-tile--sm")}<span class="category-panel-title">${title}</span><span class="category-panel-count">${list.length}</span></summary>
<div class="grid grid--compact">${list
        .map((t) =>
          toolCardHtml({ href: canonicalFromFile(t.file), title: t.card, desc: t.cardDesc, category: t.category }),
        )
        .join("")}</div>
</details>`;
    })
    .join("\n");
  return `<section id="all-tools" class="catalog" aria-labelledby="catalog-heading">
<h2 id="catalog-heading">${t(locale, "catalogHeading")}</h2>
<p class="section-hint">${t(locale, "catalogHint")}</p>
${panels}
</section>`;
}

function trDict(dict, s) {
  if (!s) return s;
  const core = String(s).replace(/\s+/g, " ").trim();
  return dict.get(core) || dict.get(s) || s;
}

function resolvedHowToName(dict, code, howTo, opts) {
  if (!howTo?.name) return howTo?.name;
  const hit = trDict(dict, howTo.name);
  if (hit && hit !== howTo.name) return hit;
  const tool = opts.seoLabel ? trDict(dict, opts.seoLabel) : "";
  if (tool) return t(code, "howToJsonLdName", { name: tool });
  return hit;
}

function micrositeCardLocalized(s, locale, dict) {
  const href = localePath(locale, `/${s.slug}/`);
  const title = dict ? trDict(dict, s.hero) : s.hero;
  const desc = dict ? trDict(dict, s.blurb) : s.blurb;
  return hubCardHtml({ slug: s.slug, title, desc, href });
}

function popularToolsGrid(locale, dict) {
  return POPULAR_TOOL_FILES.map((file) => tools.find((t) => t.file === file))
    .filter(Boolean)
    .map((t) =>
      toolCardHtml({
        href: localePath(locale, canonicalFromFile(t.file)),
        title: dict ? trDict(dict, t.card) : t.card,
        desc: dict ? trDict(dict, t.cardDesc) : t.cardDesc,
        category: t.category,
      }),
    )
    .join("\n");
}

function toolFinderHtml(locale = DEFAULT_LOCALE) {
  const home = localeHomePath(locale);
  return `<section id="find-tool" class="tool-finder" aria-labelledby="finder-heading">
<h2 id="finder-heading" class="sr-only">${t(locale, "finderSr")}</h2>
<form id="tool-finder" role="search" action="${home}" method="get" data-tool-finder>
<label class="sr-only" for="tool-search-input">${t(locale, "searchTools")}</label>
<input type="search" id="tool-search-input" name="q" placeholder="${escapeMeta(t(locale, "searchPlaceholder", { n: tools.length }))}" autocomplete="off" enterkeyhint="search" />
<div class="search-results" data-results aria-label="${escapeMeta(t(locale, "matchingTools"))}"></div>
<p class="search-empty" data-empty data-idle="${escapeMeta(t(locale, "searchEmpty", { n: tools.length }))}" data-none="${escapeMeta(t(locale, "searchNone"))}" hidden aria-live="polite">${t(locale, "searchEmpty", { n: tools.length })}</p>
</form>
</section>`;
}

/** Replaced by linkKeptPages once every translated page is written. */
const KEPT_PAGES_MARK = "<!--kept-pages-->";

function buildHomeMain(locale = DEFAULT_LOCALE, homeCards = {}, dict = null) {
  const { popularHtml = "", featuredHubsHtml = "", otherHubsHtml = "" } = homeCards;
  const note = t(locale, "toolsNote");
  const toolsNote = locale !== DEFAULT_LOCALE && note ? `<p class="tools-locale-note">${note}</p>` : "";
  return `<div class="hero">
<p class="hero-kicker">${tools.length}+ ${t(locale, "heroKicker")}</p>
<h1>${t(locale, "heroTitle")}</h1>
<p class="hero-lead">${t(locale, "heroLead")}</p>
${toolFinderHtml(locale)}
<ul class="trust-strip" aria-label="${escapeMeta(t(locale, "trustAria"))}">
<li>${t(locale, "trust1")}</li>
<li>${t(locale, "trust2")}</li>
<li>${t(locale, "trust3")}</li>
</ul>
${toolsNote}
</div>
<section class="recent-tools" data-recent-tools hidden aria-labelledby="recent-heading">
<h2 id="recent-heading">${t(locale, "recent")}</h2>
<div class="recent-list" data-recent-list></div>
</section>
${ad}
<section id="hubs" class="home-section" aria-labelledby="hubs-heading">
<h2 id="hubs-heading">${t(locale, "hubsHeading")}</h2>
<p class="section-hint">${t(locale, "hubsHint")}</p>
<div class="grid grid--scroll">${featuredHubsHtml}</div>
${otherHubsHtml ? `<details class="more-hubs"><summary>${t(locale, "moreHubs")}</summary><div class="grid grid--compact">${otherHubsHtml}</div></details>` : ""}
</section>
<section class="home-section" aria-labelledby="ychat-heading">
<h2 id="ychat-heading">Free Yahoo-style chat</h2>
<p class="section-hint">Browser chat rooms and private messenger — separate from the calculators.</p>
<div class="grid grid--compact">${toolCardHtml({
    href: "/y-chat/",
    title: "Y-Chat — free Yahoo-style chat rooms",
    desc: "Join as a guest. Public rooms + private IM. No download. 18+.",
    category: "chat",
  })}${toolCardHtml({
    href: "/guides/y-chat-guide/",
    title: "Y-Chat guide",
    desc: "How rooms, messenger, and terms work.",
    category: "chat",
  })}${toolCardHtml({
    href: "/y-chat/blog/",
    title: "Y-Chat blog",
    desc: "Chat rooms, guest nicknames, and messenger notes.",
    category: "chat",
  })}</div>
</section>
<section class="home-section" aria-labelledby="popular-heading">
<h2 id="popular-heading">${t(locale, "popularHeading")}</h2>
<p class="section-hint">${t(locale, "popularHint")}</p>
<div class="grid grid--compact">${popularHtml}</div>
</section>
<section class="home-section" aria-labelledby="catalog-heading">
<h2 id="catalog-heading">${t(locale, "catalogHeading")}</h2>
<p class="section-hint">${t(locale, "catalogHint")}</p>
<div class="grid grid--compact">${HUB_CATEGORIES.map(({ id }) => {
    const hub = CATEGORY_HUB[id];
    const count = tools.filter((x) => x.category === id && !x.skipHomeCatalog).length;
    if (!hub || !count) return "";
    return toolCardHtml({
      href: hub.href,
      title: categoryTitle(locale, id),
      desc: `${count} tools`,
      category: id,
    });
  })
    .filter(Boolean)
    .join("")}</div>
</section>
<section class="home-section" aria-labelledby="guides-heading">
<h2 id="guides-heading">${t(locale, "guidesHeading")}</h2>
<div class="grid grid--compact">${guides
    .map((g) => {
      const gt = g.title.split("—")[0].trim();
      const title = dict ? trDict(dict, gt) : gt;
      const gdesc = dict ? trDict(dict, g.desc) : g.desc;
      const href = dict ? localePath(locale, canonicalFromFile(g.file)) : canonicalFromFile(g.file);
      return `<a class="card tool-card" href="${href}">${iconTile(["book", "violet"])}<span class="card-body"><h3 class="card-title">${title}</h3><p>${gdesc}</p></span></a>`;
    })
    .join("")}</div>
</section>
${locale === DEFAULT_LOCALE ? renderSeoHtml(indexSeo) : KEPT_PAGES_MARK}`;
}

function buildHomePage(locale) {
  const meta = localeMeta(locale);
  const urlPath = localeHomePath(locale);
  const title = t(locale, "indexTitle", { n: tools.length });
  const desc = t(locale, "indexDesc", { n: tools.length });
  const dict = locale === DEFAULT_LOCALE ? null : dictFor(locale);
  const featuredHubSet = new Set(FEATURED_HUB_SLUGS);
  // Featured hubs are for discovery; noindex policy still applies on those hub pages.
  const featuredHubsHtml = micrositeDefs
    .filter((s) => featuredHubSet.has(s.slug))
    .map((s) => micrositeCardLocalized(s, locale, dict))
    .join("\n");
  const otherHubsHtml = micrositeDefs
    .filter((s) => !featuredHubSet.has(s.slug) && shouldIndexMicrosite(s))
    .map((s) => micrositeCardLocalized(s, locale, dict))
    .join("\n");
  const popularHtml = popularToolsGrid(locale, dict);
  const indexItemList = POPULAR_TOOL_FILES.map((file) => tools.find((t) => t.file === file))
    .filter(Boolean)
    .slice(0, 12)
    .map((tool) => ({
      name: dict ? trDict(dict, tool.card) : tool.card,
      url: localePath(locale, canonicalFromFile(tool.file)),
    }));
  let html = page(urlPath, title, desc, buildHomeMain(locale, { popularHtml, featuredHubsHtml, otherHubsHtml }, dict), "", {
    keywords: locale === DEFAULT_LOCALE ? indexSeo.keywords : "",
    faqs: locale === DEFAULT_LOCALE ? indexSeo.faqs : undefined,
    isHome: true,
    canonical: urlPath,
    lang: locale,
    dir: meta.dir,
    hreflangPath: "/",
    ogLocale: meta.ogLocale,
    pagePath: "/",
    breadcrumbs: [{ name: t(locale, "home"), url: urlPath }],
    itemList: indexItemList,
    itemListName: t(locale, "popularHeading"),
  });
  if (dict) html = localizeHtml(html, locale, dict);
  const rel = locale === DEFAULT_LOCALE ? "index.html" : `${locale}/index.html`;
  write(rel, html);
}

function languagesPageHtml() {
  const cards = LOCALES.map(
    (l) =>
      `<a class="card tool-card" href="${localeHomePath(l.code)}"><span class="card-body"><h3 class="card-title">${l.nativeName}</h3><p>${localeMeta(l.code).hreflang}</p></span></a>`,
  ).join("");
  return `<header class="page-hero"><h1>${t(DEFAULT_LOCALE, "languagesHeading")}</h1>
<p class="page-lead">${t(DEFAULT_LOCALE, "languagesLead")}</p></header>
<section class="home-section" aria-labelledby="languages-grid">
<h2 id="languages-grid" class="sr-only">${t(DEFAULT_LOCALE, "languagesHeading")}</h2>
<div class="grid grid--compact languages-grid">${cards}</div>
</section>
<section class="prose prose--page">
<h2>What is translated</h2>
<p>ToolHQ has ${LOCALES.length} languages. In each language you find a home page, the category pages and the tools. Buttons, field names and results are translated. Some longer guides exist only in English, and a page leaves out a part that has no translation yet.</p>
<h2>How to change the language</h2>
<ul>
<li>Use the language menu at the top of any page. It opens the same tool in the other language, if there is a translation.</li>
<li>Or add the language code to the address. The English age calculator is at <code>/age-calculator/</code>, and the Hindi one is at <a href="/hi/age-calculator/"><code>/hi/age-calculator/</code></a>.</li>
</ul>
<h2>How good the translations are</h2>
<p>Most translations were made with software, so some sentences can sound unnatural. The calculation behind the tool is the same in every language. If a word on a tax or loan page is not clear, compare it with the English page. Arabic pages are laid out from right to left.</p>
<h2>Language and country are different things</h2>
<p>A translated tax tool still uses the rules of its own country. The Hindi and the German page of the <a href="/income-tax-calculator/">income tax calculator</a> both work out Indian tax. For other countries, open the tools for <a href="/uk-income-tax-calculator/">the UK</a>, <a href="/germany-income-tax-calculator/">Germany</a>, <a href="/africa/">Africa</a>, <a href="/middle-east/">the Middle East</a> or <a href="/philippines/">the Philippines</a>.</p>
<p>Did you find a wrong or strange translation? Send us the address of the page and a better version through the <a href="/contact/">contact page</a>.</p>
</section>`;
}

function uniqueToolsByFile(list) {
  const seen = new Set();
  const out = [];
  for (const t of list) {
    if (seen.has(t.file)) continue;
    seen.add(t.file);
    out.push(t);
  }
  if (out.length !== list.length) {
    console.warn(`Removed ${list.length - out.length} duplicate tool definition(s)`);
  }
  return out;
}

const tools = uniqueToolsByFile([
  {
    path: "/word-counter.html",
    file: "word-counter.html",
    category: "writing",
    title: "Word Counter — Free Online Words, Characters & Reading Stats",
    desc: "Instant word count, character count, sentences, and paragraphs. Free online word counter for writers, students, and SEO—no signup.",
    card: "Word counter",
    cardDesc: "Count words, characters, and paragraphs instantly.",
    body: `
<h1>Word counter</h1>
${ad}
<div class="tool-panel">
  <label for="text">Paste or type your text</label>
  <textarea id="text" placeholder="Start typing…"></textarea>
  <div class="stats">
    <div class="stat"><strong id="words">0</strong>Words</div>
    <div class="stat"><strong id="chars">0</strong>Characters</div>
    <div class="stat"><strong id="chars-nospace">0</strong>No spaces</div>
    <div class="stat"><strong id="sents">0</strong>Sentences</div>
    <div class="stat"><strong id="paras">0</strong>Paragraphs</div>
    <div class="stat"><strong id="read-time">0:00</strong>Reading time</div>
    <div class="stat"><strong id="speak-time">0:00</strong>Speaking time</div>
  </div>
</div>
<details class="embed-cite prose"><summary>Embed this calculator</summary>
<p>Paste this snippet (keep the ToolHQ link). Canonical URL stays <code>/word-counter/</code>.</p>
<textarea readonly rows="4" onclick="this.select()">&lt;iframe src="https://thetoolhq.com/word-counter/?embed=1" title="Word counter" width="100%" height="420" loading="lazy" style="border:0;max-width:720px"&gt;&lt;/iframe&gt;
&lt;p&gt;Calculator by &lt;a href="https://thetoolhq.com/word-counter/"&gt;ToolHQ&lt;/a&gt;&lt;/p&gt;</textarea>
</details>
<script>
const t=document.getElementById('text');
const show=(id,v)=>{document.getElementById(id).textContent=v;};
const parts=(s,g)=>typeof Intl!=='undefined'&&Intl.Segmenter?[...new Intl.Segmenter(document.documentElement.lang||'en',{granularity:g}).segment(s)]:null;
/* Chinese, Japanese and Thai put no spaces between words, so the browser splits those texts. */
function countWords(s){
  const seg=/[\\u0e00-\\u0e7f\\u3040-\\u30ff\\u3400-\\u9fff]/.test(s)&&parts(s,'word');
  return seg?seg.filter(x=>x.isWordLike).length:(s.match(/\\S+/g)||[]).length;
}
function countSentences(s){
  const list=s.split(/\\n+/).flatMap(line=>{
    const seg=parts(line,'sentence');
    return seg?seg.map(x=>x.segment):line.split(/(?<=[.!?…。！？।؟])\\s*/);
  });
  return list.filter(x=>/[\\p{L}\\p{N}]/u.test(x)).length;
}
function countParagraphs(s){
  const blocks=s.split(/\\n\\s*\\n/).filter(x=>x.trim());
  return blocks.length>1?blocks.length:s.split(/\\n/).filter(x=>x.trim()).length;
}
const clock=(words,perMinute)=>{const sec=Math.round(words/perMinute*60);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');};
function upd(){
  const s=t.value, words=countWords(s);
  show('words',words);
  show('chars',s.length);
  show('chars-nospace',s.replace(/\\s/g,'').length);
  show('sents',countSentences(s));
  show('paras',countParagraphs(s));
  show('read-time',clock(words,230));
  show('speak-time',clock(words,130));
}
t.addEventListener('input',upd); upd();
</script>`,
  },
  {
    path: "/character-counter.html",
    file: "character-counter.html",
    category: "writing",
    title: "Character Counter — Letters, Spaces & Lines",
    desc: "Count characters with and without spaces. Free character counter for tweets, SMS, and forms.",
    card: "Character counter",
    cardDesc: "Character limits for social and forms.",
    body: `
<h1>Character counter</h1>${ad}
<div class="tool-panel">
  <label for="text">Text</label>
  <textarea id="text"></textarea>
  <div class="stats">
    <div class="stat"><strong id="all">0</strong>All chars</div>
    <div class="stat"><strong id="nospace">0</strong>No spaces</div>
    <div class="stat"><strong id="lines">0</strong>Lines</div>
  </div>
</div>
<script>
const t=document.getElementById('text');
t.oninput=()=>{
  const s=t.value;
  document.getElementById('all').textContent=s.length;
  document.getElementById('nospace').textContent=s.replace(/\\s/g,'').length;
  document.getElementById('lines').textContent=s? s.split(/\\n/).length:0;
};
</script>`,
  },
  {
    path: "/case-converter.html",
    file: "case-converter.html",
    category: "writing",
    title: "Case Converter — Upper, Lower, Title Case",
    desc: "Convert text to UPPERCASE, lowercase, or Title Case online for free.",
    card: "Case converter",
    cardDesc: "UPPER, lower, and Title Case.",
    body: `
<h1>Case converter</h1>${ad}
<div class="tool-panel">
  <label for="text">Text</label>
  <textarea id="text"></textarea>
  <div class="row">
    <button type="button" class="primary" data-m="upper">UPPERCASE</button>
    <button type="button" class="primary" data-m="lower">lowercase</button>
    <button type="button" class="primary" data-m="title">Title Case</button>
  </div>
</div>
<script>
const t=document.getElementById('text');
document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{
  let s=t.value;
  if(b.dataset.m==='upper') s=s.toUpperCase();
  if(b.dataset.m==='lower') s=s.toLowerCase();
  if(b.dataset.m==='title') s=s.toLowerCase().replace(/[\\p{L}\\p{N}][\\p{L}\\p{M}\\p{N}'’]*/gu,w=>w[0].toUpperCase()+w.slice(1));
  t.value=s;
});
</script>`,
  },
  {
    path: "/json-formatter.html",
    file: "json-formatter.html",
    category: "writing",
    title: "JSON Formatter Online — Pretty Print & Validate (Free)",
    desc: "Beautify, format, and validate JSON in your browser. Free online JSON formatter—no upload, no signup.",
    card: "JSON formatter",
    cardDesc: "Pretty-print and validate JSON.",
    body: `
<h1>JSON formatter</h1>${ad}
<div class="tool-panel">
  <label for="json">JSON</label>
  <textarea id="json" spellcheck="false" placeholder='{"hello":"world"}'></textarea>
  <div class="row"><button type="button" class="primary" id="fmt">Format</button><button type="button" class="primary" id="min">Minify</button></div>
  <p id="msg" class="error" hidden></p>
</div>
<script>
const j=document.getElementById('json'), msg=document.getElementById('msg');
function run(spaces){
  msg.hidden=true;
  try{ j.value=JSON.stringify(JSON.parse(j.value),null,spaces); }
  catch(e){ msg.textContent=e.message; msg.hidden=false; }
}
document.getElementById('fmt').onclick=()=>run(2);
document.getElementById('min').onclick=()=>run(0);
</script>`,
  },
  {
    path: "/reading-time.html",
    file: "reading-time.html",
    category: "writing",
    title: "Reading Time Calculator — Words to Minutes",
    desc: "Estimate how long it takes to read your article from word count. Free reading time calculator for blogs and SEO.",
    card: "Reading time",
    cardDesc: "Blog read time from word count.",
    body: `
<h1>Reading time calculator</h1>${ad}
<div class="tool-panel">
  <label for="text">Paste article text</label>
  <textarea id="text" placeholder="Paste your blog post…"></textarea>
  <label for="wpm">Reading speed (words per minute)</label>
  <input id="wpm" type="number" min="100" max="400" value="200" />
  <p id="out" class="ok"></p>
</div>
<script>
function upd(){
  const s=document.getElementById('text').value;
  const wpm=Math.max(100,Number(document.getElementById('wpm').value)||200);
  const words=(s.trim().match(/\\S+/g)||[]).length;
  const min=words/wpm;
  const o=document.getElementById('out');
  if(!words){ o.textContent=''; return; }
  o.textContent=words.toLocaleString()+' words · about '+ (min<1?Math.ceil(min*60)+' sec':min.toFixed(1)+' min')+' at '+wpm+' wpm';
}
document.getElementById('text').addEventListener('input',upd);
document.getElementById('wpm').addEventListener('input',upd);
</script>`,
  },
  {
    path: "/epoch-converter.html",
    file: "epoch-converter.html",
    category: "calculators",
    title: "Unix Epoch Converter — Timestamp to Date",
    desc: "Convert Unix timestamps to local date and time. Free epoch seconds and milliseconds tool.",
    card: "Epoch converter",
    cardDesc: "Unix timestamp ↔ readable date.",
    body: `
<h1>Unix epoch converter</h1>${ad}
<div class="tool-panel">
  <label for="ts">Timestamp (seconds or ms)</label>
  <input id="ts" inputmode="numeric" placeholder="1700000000" />
  <button type="button" class="primary" id="go">Convert</button>
  <p id="out" class="ok"></p>
  <p><button type="button" class="primary" id="now">Use now</button></p>
</div>
<script>
function convert(){
  const v=document.getElementById('ts').value.trim(); let n=Number(v);
  if(!v||!Number.isFinite(n)) { document.getElementById('out').textContent='Enter a number'; return; }
  if(Math.abs(n)<1e12) n*=1000;
  document.getElementById('out').textContent=new Date(n).toString();
}
document.getElementById('go').onclick=convert;
document.getElementById('now').onclick=()=>{ document.getElementById('ts').value=Math.floor(Date.now()/1000); convert(); };
</script>`,
  },
  {
    path: "/bmi-calculator.html",
    file: "bmi-calculator.html",
    category: "calculators",
    title: "BMI Calculator — Body Mass Index Online",
    desc: "Calculate your BMI from height and weight in cm/kg or ft/lb, with WHO, Asian (India) and Chinese cut-offs and your healthy weight range.",
    card: "BMI calculator",
    cardDesc: "Body mass index from height & weight.",
    body: `
<h1>BMI calculator</h1>${ad}
<div class="tool-panel" data-no-live>
  <div class="seg" role="radiogroup" aria-label="Units">
    <label><input type="radio" name="units" value="metric" checked /> Metric (cm, kg)</label>
    <label><input type="radio" name="units" value="imperial" /> US (ft, in, lb)</label>
  </div>
  <div id="metric">
    <label for="h">Height (cm)</label><input id="h" type="number" min="50" max="250" step="0.1" inputmode="decimal" value="170" />
    <label for="w">Weight (kg)</label><input id="w" type="number" min="10" max="350" step="0.1" inputmode="decimal" value="70" />
  </div>
  <div id="imperial" hidden>
    <label for="ft">Height</label>
    <div class="input-group"><input id="ft" type="number" min="1" max="8" step="1" inputmode="numeric" value="5" aria-label="Feet" /><span class="input-suffix">ft</span><input id="in" type="number" min="0" max="11.9" step="0.1" inputmode="decimal" value="7" aria-label="Inches" /><span class="input-suffix">in</span></div>
    <label for="lb">Weight (lb)</label><input id="lb" type="number" min="20" max="800" step="0.1" inputmode="decimal" value="154" />
  </div>
  <label for="std">BMI cut-offs</label>
  <select id="std">
    <option value="who">WHO (international)</option>
    <option value="asia">Asian / Indian (overweight from 23)</option>
    <option value="china">China (overweight from 24)</option>
  </select>
  <button type="button" class="primary" id="go">Calculate BMI</button>
  <p id="out" role="status" aria-live="polite"></p>
  <div class="bmi-scale" id="scale" hidden aria-hidden="true"><span class="bmi-marker" id="marker"></span></div>
  <p class="bmi-scale-labels" id="scaleLabels" hidden aria-hidden="true"><span id="sl0"></span><span id="sl1"></span><span id="sl2"></span><span id="sl3"></span></p>
  <p id="range" class="tool-feedback"></p>
</div>
<script>
(function(){
const $=id=>document.getElementById(id);
const unit=()=>document.querySelector('input[name=units]:checked').value;
// [overweight from, obese from, healthy upper bound, source]
const STD={
  who:[25,30,24.9,'WHO adult cut-offs'],
  asia:[23,25,22.9,'Asian cut-offs used in India (WHO expert consultation, Indian consensus guidelines)'],
  china:[24,28,23.9,'Chinese cut-offs (WGOC)'],
};
// Default the standard from the page language; a value already in the select (e.g. restored from a link) wins.
const lang=(document.documentElement.lang||'').slice(0,2);
if(!location.search.includes('std=')){
  if(lang==='zh') $('std').value='china';
  else if(['hi','bn','ja','ko','vi','id'].includes(lang)) $('std').value='asia';
}
$('std').addEventListener('change',()=>$('go').click());
function calc(){
  const [ow,ob,hiB,src]=STD[$('std').value]||STD.who;
  $('sl0').textContent='Under 18.5'; $('sl1').textContent='18.5–'+hiB; $('sl2').textContent=ow+'–'+(ob-0.1).toFixed(1); $('sl3').textContent=ob+'+';
  const imp=unit()==='imperial';
  const hm=imp?((+$('ft').value||0)*12+(+$('in').value||0))*0.0254:(+$('h').value)/100;
  const kg=imp?(+$('lb').value)*0.45359237:+$('w').value;
  const out=$('out');
  if(!(hm>=0.5&&hm<=2.6)||!(kg>=10&&kg<=360)){
    out.className='error'; out.textContent='Enter a realistic height and weight.';
    $('scale').hidden=$('scaleLabels').hidden=true; $('range').textContent=''; return;
  }
  const bmi=kg/(hm*hm);
  const cat=bmi<18.5?'Underweight':bmi<ow?'Healthy weight':bmi<ob?'Overweight':'Obese';
  out.className='';
  out.textContent='BMI '+bmi.toFixed(1)+' — '+cat;
  const pos=Math.min(100,Math.max(0,(bmi-12)/(40-12)*100));
  $('marker').style.left=pos+'%';
  $('scale').hidden=$('scaleLabels').hidden=false;
  const lo=18.5*hm*hm, hi=hiB*hm*hm;
  const fmt=x=>imp?(x/0.45359237).toFixed(0)+' lb':x.toFixed(1)+' kg';
  $('range').textContent='Healthy weight range for your height: '+fmt(lo)+' – '+fmt(hi)+'. '+src+'; not medical advice.';
}
document.querySelectorAll('input[name=units]').forEach(r=>r.addEventListener('change',()=>{
  const imp=unit()==='imperial';
  $('metric').hidden=imp; $('imperial').hidden=!imp;
  if(imp){ const cm=+$('h').value, in_=cm/2.54; $('ft').value=Math.floor(in_/12); $('in').value=(in_%12).toFixed(1); $('lb').value=(+$('w').value/0.45359237).toFixed(1); }
  else { $('h').value=(((+$('ft').value||0)*12+(+$('in').value||0))*2.54).toFixed(1); $('w').value=(+$('lb').value*0.45359237).toFixed(1); }
  $('go').click();
}));
$('go').onclick=calc;
['h','w','ft','in','lb'].forEach(id=>$(id).addEventListener('input',()=>$('go').click()));
calc();
})();
</script>`,
  },
  {
    path: "/percentage-calculator.html",
    file: "percentage-calculator.html",
    category: "calculators",
    title: "Percentage Calculator — X% of Y",
    desc: "Find what percentage one number is of another, or X percent of a value. Free online.",
    card: "Percentage calculator",
    cardDesc: "Percent of a number, increase/decrease.",
    body: `
<h1>Percentage calculator</h1>${ad}
<div class="tool-panel calc-rows" data-no-live>
  <section class="calc-row" aria-labelledby="pc1">
    <h2 id="pc1">What is X% of Y?</h2>
    <div class="calc-line">What is <input id="a1" type="number" step="any" inputmode="decimal" value="15" aria-label="Percent" /> % of <input id="b1" type="number" step="any" inputmode="decimal" value="2400" aria-label="Number" /> ?</div>
    <output id="o1" class="calc-answer"></output>
  </section>
  <section class="calc-row" aria-labelledby="pc2">
    <h2 id="pc2">X is what percent of Y?</h2>
    <div class="calc-line"><input id="a2" type="number" step="any" inputmode="decimal" value="45" aria-label="Part" /> is what % of <input id="b2" type="number" step="any" inputmode="decimal" value="60" aria-label="Whole" /> ?</div>
    <output id="o2" class="calc-answer"></output>
  </section>
  <section class="calc-row" aria-labelledby="pc3">
    <h2 id="pc3">Percentage increase or decrease</h2>
    <div class="calc-line">From <input id="a3" type="number" step="any" inputmode="decimal" value="800" aria-label="Old value" /> → <input id="b3" type="number" step="any" inputmode="decimal" value="1000" aria-label="New value" /></div>
    <output id="o3" class="calc-answer"></output>
  </section>
  <section class="calc-row" aria-labelledby="pc4">
    <h2 id="pc4">Add or subtract a percentage</h2>
    <div class="calc-line"><input id="a4" type="number" step="any" inputmode="decimal" value="1200" aria-label="Value" /> <select id="op4" aria-label="Add or subtract"><option value="1">plus</option><option value="-1">minus</option></select> <input id="b4" type="number" step="any" inputmode="decimal" value="18" aria-label="Percent" /> %</div>
    <output id="o4" class="calc-answer"></output>
  </section>
</div>
<script>
(function(){
const $=id=>document.getElementById(id);
const v=id=>{const s=$(id).value.trim(); return s===''?NaN:Number(s);};
const f=x=>Number.isFinite(x)?x.toLocaleString(undefined,{maximumFractionDigits:4}):'—';
let used=false;
function set(id,ok,html){ const o=$(id); o.innerHTML=html; o.classList.toggle('is-empty',!ok); }
function calc(e){
  const a1=v('a1'),b1=v('b1');
  set('o1',Number.isFinite(a1)&&Number.isFinite(b1),Number.isFinite(a1)&&Number.isFinite(b1)?'<b>'+f(a1/100*b1)+'</b>':'Enter both numbers');
  const a2=v('a2'),b2=v('b2');
  set('o2',Number.isFinite(a2)&&b2,!Number.isFinite(a2)||!Number.isFinite(b2)?'Enter both numbers':b2===0?'The whole cannot be zero':'<b>'+f(a2/b2*100)+'%</b>');
  const a3=v('a3'),b3=v('b3');
  if(!Number.isFinite(a3)||!Number.isFinite(b3)) set('o3',false,'Enter both values');
  else if(a3===0) set('o3',false,'Old value cannot be zero');
  else { const ch=(b3-a3)/Math.abs(a3)*100; set('o3',true,'<b>'+(ch>=0?'+':'')+f(ch)+'%</b> '+(ch>0?'increase':ch<0?'decrease':'no change')+' · difference '+f(b3-a3)); }
  const a4=v('a4'),b4=v('b4'),s=+$('op4').value;
  set('o4',Number.isFinite(a4)&&Number.isFinite(b4),Number.isFinite(a4)&&Number.isFinite(b4)?'<b>'+f(a4*(1+s*b4/100))+'</b> ('+(s>0?'+':'−')+f(Math.abs(a4*b4/100))+')':'Enter both numbers');
  if(e&&!used){ used=true; window.__toolCompleteFired=true; document.dispatchEvent(new CustomEvent('tool:complete')); }
}
document.querySelector('.calc-rows').addEventListener('input',calc);
calc();
})();
</script>`,
  },
  {
    path: "/emi-calculator.html",
    file: "emi-calculator.html",
    category: "calculators",
    title: "EMI Calculator India — Free Loan Monthly Payment",
    desc: "Calculate monthly EMI, total interest, and repayment from loan amount, rate, and tenure. Free India EMI calculator online.",
    card: "EMI calculator",
    cardDesc: "Monthly loan payment estimate.",
    body: `
<h1>EMI calculator</h1>${ad}
<div class="tool-panel" data-no-live data-share-calc data-copy-summary>
  <label for="p">Loan amount (₹)</label><input id="p" type="number" min="1000" step="1000" inputmode="decimal" value="500000" />
  <label for="r">Interest rate (% per year)</label><input id="r" type="number" min="0" max="50" step="0.05" inputmode="decimal" value="10.5" />
  <label for="n">Loan tenure</label>
  <div class="input-group"><input id="n" type="number" min="1" step="1" inputmode="numeric" value="5" /><select id="unit" aria-label="Tenure unit"><option value="y" selected>Years</option><option value="m">Months</option></select></div>
  <button type="button" class="primary" id="go">Calculate EMI</button>
  <p id="out" class="tool-feedback" role="status" aria-live="polite"></p>
  <div class="stats" id="stats">
    <div class="stat"><strong id="emi">—</strong>Monthly EMI</div>
    <div class="stat"><strong id="int">—</strong>Total interest</div>
    <div class="stat"><strong id="tot">—</strong>Total payment</div>
  </div>
  <div class="split-bar" id="bar" hidden><span class="split-bar-a" id="barP"></span><span class="split-bar-b" id="barI"></span></div>
  <p class="split-legend" id="legend" hidden><span class="dot dot-a"></span>Principal <b id="pp"></b> <span class="dot dot-b"></span>Interest <b id="ip"></b></p>
  <details class="schedule" id="schedWrap" hidden><summary>Year-by-year repayment schedule</summary><div id="sched"></div></details>
</div>
<p class="prose" style="font-size:0.88rem">Need every month? Use the <a href="/amortization-schedule.html">amortization schedule</a> or compare offers with the <a href="/loan-comparison.html">loan comparison</a> tool.</p>
<details class="embed-cite prose"><summary>Embed this calculator</summary>
<textarea readonly rows="4" onclick="this.select()">&lt;iframe src="https://thetoolhq.com/embed/emi-calculator/" title="EMI calculator" width="100%" height="480" loading="lazy" style="border:0;max-width:600px"&gt;&lt;/iframe&gt;
&lt;p&gt;Calculator by &lt;a href="https://thetoolhq.com/emi-calculator/"&gt;ToolHQ&lt;/a&gt;&lt;/p&gt;</textarea>
<p style="font-size:0.85rem">Free and ad-free. More widgets: <a href="/embed/">calculator widgets for your site</a>.</p>
</details>
<script>
(function(){
const $=id=>document.getElementById(id);
const inr=x=>'₹'+Math.round(x).toLocaleString('en-IN');
function calc(){
  const P=parseFloat($('p').value), rate=parseFloat($('r').value);
  const raw=parseFloat($('n').value), months=Math.round($('unit').value==='y'?raw*12:raw);
  const out=$('out');
  out.className='tool-feedback';
  if(!(P>0)||!(rate>=0)||rate>50||!(months>=1)||months>600){
    out.className='error';
    out.textContent=!(P>0)?'Enter a loan amount above zero.':rate>50||!(rate>=0)?'Enter an interest rate between 0 and 50%.':'Enter a tenure between 1 month and 50 years.';
    ['emi','int','tot'].forEach(id=>$(id).textContent='—');
    $('bar').hidden=$('legend').hidden=$('schedWrap').hidden=true;
    return;
  }
  const i=rate/100/12;
  const emi=i?P*i*Math.pow(1+i,months)/(Math.pow(1+i,months)-1):P/months;
  const total=emi*months, interest=total-P;
  out.textContent='';
  $('emi').textContent=inr(emi);
  $('int').textContent=inr(interest);
  $('tot').textContent=inr(total);
  const pp=P/total*100;
  $('barP').style.width=pp+'%'; $('barI').style.width=(100-pp)+'%';
  $('pp').textContent=pp.toFixed(1)+'%'; $('ip').textContent=(100-pp).toFixed(1)+'%';
  $('bar').hidden=$('legend').hidden=false;
  let bal=P, rows='', year=1, yP=0, yI=0;
  for(let m=1;m<=months;m++){
    const int=bal*i, pr=Math.min(emi-int,bal);
    bal-=pr; yP+=pr; yI+=int;
    if(m%12===0||m===months){
      rows+='<tr><td>'+year+'</td><td>'+inr(yP)+'</td><td>'+inr(yI)+'</td><td>'+inr(Math.max(bal,0))+'</td></tr>';
      year++; yP=0; yI=0;
    }
  }
  $('sched').innerHTML='<table><thead><tr><th>Year</th><th>Principal paid</th><th>Interest paid</th><th>Balance</th></tr></thead><tbody>'+rows+'</tbody></table>';
  $('schedWrap').hidden=false;
}
$('go').onclick=calc;
['p','r','n','unit'].forEach(id=>$(id).addEventListener('input',()=>$('go').click()));
calc();
})();
</script>`,
  },
  {
    path: "/tip-calculator.html",
    file: "tip-calculator.html",
    category: "calculators",
    title: "Tip Calculator — Split Bill & Gratuity",
    desc: "Calculate tip and split a restaurant bill between people. Free tip calculator.",
    card: "Tip calculator",
    cardDesc: "Tip amount and per-person split.",
    body: `
<h1>Tip calculator</h1>${ad}
<div class="tool-panel">
  <label for="bill">Bill (₹)</label><input id="bill" type="number" value="1000" />
  <label for="tip">Tip (%)</label><input id="tip" type="number" value="10" />
  <label for="people">People</label><input id="people" type="number" min="1" value="2" />
  <button type="button" class="primary" id="go">Calculate</button>
  <p id="out"></p>
</div>
<script>
document.getElementById('go').onclick=()=>{
  const b=Number(document.getElementById('bill').value), tip=Number(document.getElementById('tip').value)/100, p=Math.max(1,Number(document.getElementById('people').value));
  const total=b*(1+tip);
  document.getElementById('out').textContent='Total ₹'+total.toFixed(2)+' · ₹'+(total/p).toFixed(2)+' per person';
};
</script>`,
  },
  {
    path: "/age-calculator.html",
    file: "age-calculator.html",
    category: "calculators",
    title: "Age Calculator — Years from Birth Date",
    desc: "Calculate age in years, months, and days from your date of birth.",
    card: "Age calculator",
    cardDesc: "Age from date of birth.",
    body: `
<h1>Age calculator</h1>${ad}
<div class="tool-panel" data-no-live>
  <label for="dob">Date of birth</label><input id="dob" type="date" value="2000-01-15" max="9999-12-31" />
  <label for="at">Age on this date</label><input id="at" type="date" max="9999-12-31" />
  <button type="button" class="primary" id="go">Calculate age</button>
  <p id="out" role="status" aria-live="polite"></p>
  <div class="stats" id="stats">
    <div class="stat"><strong id="months">—</strong>Total months</div>
    <div class="stat"><strong id="weeks">—</strong>Total weeks</div>
    <div class="stat"><strong id="days">—</strong>Total days</div>
    <div class="stat"><strong id="next">—</strong>Days to next birthday</div>
  </div>
  <p id="extra" class="tool-feedback"></p>
</div>
<script>
(function(){
const $=id=>document.getElementById(id);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const parse=s=>{ if(!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(s)) return null; const [y,m,d]=s.split('-').map(Number); const dt=new Date(y,m-1,d); return dt.getMonth()===m-1?dt:null; };
const plural=(n,unit)=>new Intl.NumberFormat(document.documentElement.lang||'en',{style:'unit',unit,unitDisplay:'long'}).format(n);
$('at').value=iso(new Date());
function calc(){
  const b=parse($('dob').value), n=parse($('at').value), out=$('out');
  ['months','weeks','days','next'].forEach(id=>$(id).textContent='—');
  $('extra').textContent='';
  if(!b||!n){ out.className='error'; out.textContent='Pick a valid date of birth and target date.'; return; }
  if(b>n){ out.className='error'; out.textContent='Date of birth must be on or before the target date.'; return; }
  let y=n.getFullYear()-b.getFullYear(), m=n.getMonth()-b.getMonth(), d=n.getDate()-b.getDate();
  if(d<0){ m--; d=Math.max(0,new Date(n.getFullYear(),n.getMonth(),0).getDate()-b.getDate())+n.getDate(); }
  if(m<0){ y--; m+=12; }
  out.className='';
  out.textContent=plural(y,'year')+', '+plural(m,'month')+', '+plural(d,'day');
  const totalDays=Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(b.getFullYear(),b.getMonth(),b.getDate()))/864e5);
  $('months').textContent=(y*12+m).toLocaleString();
  $('weeks').textContent=Math.floor(totalDays/7).toLocaleString();
  $('days').textContent=totalDays.toLocaleString();
  let nb=new Date(n.getFullYear(),b.getMonth(),b.getDate());
  if(b.getMonth()===1&&b.getDate()===29&&nb.getMonth()!==1) nb=new Date(n.getFullYear(),2,1);
  if(nb<n) nb=new Date(n.getFullYear()+1,b.getMonth(),b.getDate());
  const toNext=Math.round((Date.UTC(nb.getFullYear(),nb.getMonth(),nb.getDate())-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);
  $('next').textContent=toNext===0?'Today!':toNext.toLocaleString();
  const wd=dt=>dt.toLocaleDateString(undefined,{weekday:'long'});
  $('extra').textContent='Born on a '+wd(b)+'. Next birthday: '+nb.toLocaleDateString(undefined,{dateStyle:'long'})+' ('+wd(nb)+'), turning '+(nb.getFullYear()-b.getFullYear())+'.';
}
$('go').onclick=calc;
['dob','at'].forEach(id=>$(id).addEventListener('change',()=>$('go').click()));
calc();
})();
</script>`,
  },
  {
    path: "/ifsc-format.html",
    file: "ifsc-format.html",
    category: "india",
    title: "IFSC Format Checker — Validate IFSC Pattern",
    desc: "Check if an IFSC code matches the standard 11-character format. Does not verify with RBI.",
    card: "IFSC format check",
    cardDesc: "Validate IFSC pattern (not bank lookup).",
    body: `
<h1>IFSC format checker</h1>${ad}
<div class="tool-panel">
  <label for="ifsc">IFSC code</label><input id="ifsc" maxlength="11" placeholder="SBIN0001234" autocapitalize="characters" />
  <button type="button" class="primary" id="go">Check format</button>
  <p id="out"></p>
</div>
<p class="prose">This only checks the <strong>pattern</strong> (4 letters + 0 + 6 alphanumeric). It does not confirm the branch exists. Use your bank or RBI for official verification.</p>
<script>
document.getElementById('go').onclick=()=>{
  const s=document.getElementById('ifsc').value.trim().toUpperCase();
  const ok=/^[A-Z]{4}0[A-Z0-9]{6}$/.test(s);
  const o=document.getElementById('out');
  o.className=ok?'ok':'error';
  o.textContent=ok?'Format looks valid.':'Invalid format — expect 11 characters like HDFC0001234.';
};
</script>`,
  },
  {
    path: "/pan-format.html",
    file: "pan-format.html",
    category: "india",
    title: "PAN Format Checker — Validate PAN Pattern",
    desc: "Check if a PAN matches the standard format AAAAA9999A. Not an official Income Tax verification.",
    card: "PAN format check",
    cardDesc: "Validate PAN pattern only.",
    body: `
<h1>PAN format checker</h1>${ad}
<div class="tool-panel">
  <label for="pan">PAN</label><input id="pan" maxlength="10" placeholder="ABCDE1234F" autocapitalize="characters" />
  <button type="button" class="primary" id="go">Check format</button>
  <p id="out"></p>
</div>
<script>
document.getElementById('go').onclick=()=>{
  const s=document.getElementById('pan').value.trim().toUpperCase();
  const ok=/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(s);
  const o=document.getElementById('out');
  o.className=ok?'ok':'error';
  o.textContent=ok?'Format looks valid.':'Invalid PAN format.';
};
</script>`,
  },
  {
    path: "/gst-calculator.html",
    file: "gst-calculator.html",
    category: "india",
    title: "GST Calculator India — Add or Remove GST Online (Free)",
    desc: "Free GST calculator for India: add or remove 5%, 18% or 40% GST. See taxable value, tax, and total in ₹ — e.g. ₹1,000 + 18% = ₹1,180.",
    card: "GST calculator",
    cardDesc: "Add/remove GST at common India rates.",
    body: `
<h1>GST calculator (India)</h1>${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
  <label for="amt">Amount (₹)</label><input id="amt" type="number" min="0" step="0.01" value="1000" />
  <label for="rate">GST rate (%)</label>
  <select id="rate"><option value="3">3% (gold, silver)</option><option value="5">5%</option><option value="18" selected>18%</option><option value="40">40%</option><option value="12">12% (old rate)</option><option value="28">28% (old rate)</option></select>
  <fieldset class="row" style="border:none;padding:0;margin:12px 0">
    <label><input type="radio" name="mode" value="ex" checked /> Amount excludes GST</label>
    <label><input type="radio" name="mode" value="in" /> Amount includes GST</label>
  </fieldset>
  <button type="button" class="primary" id="go">Calculate</button>
  <div class="stats" id="stats">
    <div class="stat"><strong id="base">—</strong>Taxable value</div>
    <div class="stat"><strong id="gst">—</strong>GST</div>
    <div class="stat"><strong id="total">—</strong>Total</div>
  </div>
</div>
<script>
const fmt=n=>'₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
document.getElementById('go').onclick=()=>{
  const raw=Number(document.getElementById('amt').value);
  const r=Number(document.getElementById('rate').value)/100;
  const inc=document.querySelector('input[name=mode]:checked').value==='in';
  if(!Number.isFinite(raw)||raw<0) return;
  let base,gst,total;
  if(inc){ total=raw; base=total/(1+r); gst=total-base; }
  else{ base=raw; gst=base*r; total=base+gst; }
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('gst').textContent=fmt(gst);
  document.getElementById('total').textContent=fmt(total);
};
document.getElementById('go').click();
</script>
<details class="embed-cite prose"><summary>Embed this calculator</summary>
<p>Keep the ToolHQ attribution. Canonical URL is <code>/gst-calculator/</code>.</p>
<textarea readonly rows="4" onclick="this.select()">&lt;iframe src="https://thetoolhq.com/gst-calculator/?embed=1" title="GST calculator" width="100%" height="480" loading="lazy" style="border:0;max-width:720px"&gt;&lt;/iframe&gt;
&lt;p&gt;Calculator by &lt;a href="https://thetoolhq.com/gst-calculator/"&gt;ToolHQ&lt;/a&gt;&lt;/p&gt;</textarea>
</details>`,
  },
  {
    path: "/sip-calculator.html",
    file: "sip-calculator.html",
    category: "calculators",
    title: "SIP Calculator India — Free Mutual Fund Returns (Online)",
    desc: "Calculate SIP maturity, invested amount, and estimated gains. Free India SIP calculator—no signup, runs in your browser.",
    card: "SIP calculator",
    cardDesc: "Monthly SIP maturity estimate.",
    body: `
<h1>SIP calculator</h1>${ad}
<div class="tool-panel" data-share-calc data-copy-summary data-compare-calc>
  <label><input type="checkbox" id="compare" /> Compare two scenarios (regular SIP vs step-up)</label>
  <div class="compare-grid">
    <div>
      <h2 class="prose" style="font-size:1rem">Scenario A</h2>
      <label for="p">Monthly SIP (₹)</label><input id="p" type="number" value="5000" />
      <label for="y">Years</label><input id="y" type="number" min="1" max="40" value="10" />
      <label for="r">Expected return (% per year)</label><input id="r" type="number" step="0.1" value="12" />
      <label for="step">Annual step-up % (0 = regular SIP)</label><input id="step" type="number" value="0" />
    </div>
    <div id="scene-b" hidden>
      <h2 class="prose" style="font-size:1rem">Scenario B</h2>
      <label for="p2">Monthly SIP (₹)</label><input id="p2" type="number" value="5000" />
      <label for="y2">Years</label><input id="y2" type="number" min="1" max="40" value="10" />
      <label for="r2">Expected return (% per year)</label><input id="r2" type="number" step="0.1" value="12" />
      <label for="step2">Annual step-up %</label><input id="step2" type="number" value="10" />
    </div>
  </div>
  <button type="button" class="primary" id="go">Calculate</button>
  <div class="stats" id="stats">
    <div class="stat"><strong id="inv">—</strong>A · Invested</div>
    <div class="stat"><strong id="fv">—</strong>A · Est. maturity</div>
    <div class="stat"><strong id="gain">—</strong>A · Est. gains</div>
  </div>
  <p class="prose" style="margin-top:12px;font-size:0.85rem">Illustration only—not investment advice. Returns are not guaranteed. Also see <a href="/step-up-sip-calculator/">step-up SIP</a>.</p>
</div>
<script>
function sipFv(P, years, ann, stepPct){
  const i=ann/12; let fv=0, invested=0, monthly=P;
  for(let y=0;y<years;y++){
    for(let m=0;m<12;m++){ invested+=monthly; fv=i===0?fv+monthly:(fv+monthly)*(1+i); }
    monthly*=1+stepPct;
  }
  return {inv:invested, fv};
}
document.getElementById('compare').onchange=()=>{ document.getElementById('scene-b').hidden=!document.getElementById('compare').checked; document.getElementById('go').click(); };
document.getElementById('go').onclick=()=>{
  const fmt=x=>'₹'+Math.round(x).toLocaleString('en-IN');
  const A=sipFv(Number(document.getElementById('p').value), Number(document.getElementById('y').value), Number(document.getElementById('r').value)/100, Number(document.getElementById('step').value)/100);
  let html='<div class="stat"><strong>'+fmt(A.inv)+'</strong>A · Invested</div><div class="stat"><strong>'+fmt(A.fv)+'</strong>A · Est. maturity</div><div class="stat"><strong>'+fmt(A.fv-A.inv)+'</strong>A · Est. gains</div>';
  if(document.getElementById('compare').checked){
    const B=sipFv(Number(document.getElementById('p2').value), Number(document.getElementById('y2').value), Number(document.getElementById('r2').value)/100, Number(document.getElementById('step2').value)/100);
    html+='<div class="stat"><strong>'+fmt(B.inv)+'</strong>B · Invested</div><div class="stat"><strong>'+fmt(B.fv)+'</strong>B · Est. maturity</div><div class="stat"><strong>'+fmt(B.fv-A.fv)+'</strong>B − A maturity</div>';
  }
  document.getElementById('stats').innerHTML=html;
};
document.getElementById('go').click();
</script>
<details class="embed-cite prose"><summary>Embed this calculator</summary>
<textarea readonly rows="4" onclick="this.select()">&lt;iframe src="https://thetoolhq.com/embed/sip-calculator/" title="SIP calculator" width="100%" height="545" loading="lazy" style="border:0;max-width:600px"&gt;&lt;/iframe&gt;
&lt;p&gt;Calculator by &lt;a href="https://thetoolhq.com/sip-calculator/"&gt;ToolHQ&lt;/a&gt;&lt;/p&gt;</textarea>
<p style="font-size:0.85rem">Free and ad-free. More widgets: <a href="/embed/">calculator widgets for your site</a>.</p>
</details>`,
  },
  {
    path: "/domain-age.html",
    file: "domain-age.html",
    category: "seo",
    title: "Domain Age Checker — Registration Date & Site Age",
    desc: "Find when a domain was registered and how old it is. Free RDAP lookup for SEO and due diligence.",
    card: "Domain age checker",
    cardDesc: "Registration date and age via public RDAP.",
    body: `
<h1>Domain age checker</h1>${ad}
<div class="tool-panel">
  <label for="domain">Domain or URL</label>
  <input id="domain" type="text" inputmode="url" autocomplete="off" placeholder="example.com" spellcheck="false" />
  <div class="row">
    <button type="button" class="primary" id="go">Look up</button>
  </div>
  <p id="out" class="tool-feedback" role="status" aria-live="polite"></p>
  <div class="stats" id="stats" hidden>
    <div class="stat"><strong id="created">—</strong>Registered</div>
    <div class="stat"><strong id="age">—</strong>Age</div>
    <div class="stat"><strong id="expires">—</strong>Expires</div>
    <div class="stat"><strong id="changed">—</strong>Last changed</div>
  </div>
</div>
<script>
function normDomain(raw){
  let s=String(raw||'').trim().toLowerCase();
  try{ if(s.includes('://')) s=new URL(s).hostname; }catch(_){}
  s=s.replace(/^www\\./,'').split('/')[0].split(':')[0];
  return s;
}
function eventDate(events,action){
  const e=(events||[]).find(x=>x.eventAction===action||(x.eventAction||'').includes(action));
  return e&&e.eventDate?new Date(e.eventDate):null;
}
function ageFrom(d){
  const n=new Date();
  let y=n.getFullYear()-d.getFullYear(), m=n.getMonth()-d.getMonth(), day=n.getDate()-d.getDate();
  if(day<0){ m--; day=Math.max(0,new Date(n.getFullYear(),n.getMonth(),0).getDate()-d.getDate())+n.getDate(); }
  if(m<0){ y--; m+=12; }
  const days=Math.floor((n-d)/864e5);
  return {y,m,day,days};
}
const fmt=d=>d.toLocaleDateString(undefined,{dateStyle:'long'});
document.getElementById('go').onclick=async()=>{
  const domain=normDomain(document.getElementById('domain').value);
  const out=document.getElementById('out'), stats=document.getElementById('stats');
  stats.hidden=true;
  out.className='';
  if(!domain||!/^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(domain)){
    out.className='error';
    out.textContent='Enter a valid domain (e.g. example.com).';
    return;
  }
  if(window.ToolBusy) ToolBusy.start(document.querySelector('.tool-panel'), document.getElementById('go'), out, 'Looking up domain…');
  else out.textContent='Looking up RDAP…';
  try{
    const res=await fetch('https://rdap.org/domain/'+encodeURIComponent(domain),{headers:{Accept:'application/rdap+json, application/json'}});
    if(!res.ok) throw new Error(res.status===404?'Domain not found in RDAP.':('Lookup failed ('+res.status+'). Try again later.'));
    const data=await res.json();
    const reg=eventDate(data.events,'registration');
    if(!reg||isNaN(reg)) throw new Error('Registration date not published for this domain.');
    const exp=eventDate(data.events,'expiration');
    const ch=eventDate(data.events,'last changed')||eventDate(data.events,'last updated');
    const a=ageFrom(reg);
    out.className='ok';
    out.textContent=domain;
    document.getElementById('created').textContent=fmt(reg);
    document.getElementById('age').textContent=a.y+' yr, '+a.m+' mo · '+a.days.toLocaleString()+' days';
    document.getElementById('expires').textContent=exp&&!isNaN(exp)?fmt(exp):'Not listed';
    document.getElementById('changed').textContent=ch&&!isNaN(ch)?fmt(ch):'Not listed';
    stats.hidden=false;
  }catch(err){
    out.className='error';
    out.textContent=err.message||'Lookup failed.';
  }finally{
    if(window.ToolBusy) ToolBusy.stop(document.querySelector('.tool-panel'), document.getElementById('go'), out);
  }
};
document.getElementById('domain').addEventListener('keydown',e=>{ if(e.key==='Enter') document.getElementById('go').click(); });
const prefill=new URLSearchParams(location.search).get('q');
if(prefill){ document.getElementById('domain').value=prefill; document.getElementById('go').click(); }
</script>`,
  },
  {
    path: "/hash-generator.html",
    file: "hash-generator.html",
    category: "developer",
    title: "SHA-256 Hash Generator — Text to Hash Online",
    desc: "Generate SHA-256 hashes from text in the browser. Free online hash calculator using Web Crypto.",
    card: "SHA-256 hash",
    cardDesc: "Hash text with Web Crypto.",
    body: `
<h1>SHA-256 hash generator</h1>${ad}
<div class="tool-panel">
  <label for="text">Text</label>
  <textarea id="text" spellcheck="false" placeholder="Enter string to hash…"></textarea>
  <button type="button" class="primary" id="go">Hash</button>
  <label for="out">SHA-256 (hex)</label>
  <input id="out" type="text" readonly spellcheck="false" />
</div>
<script>
async function hash(){
  const s=document.getElementById('text').value;
  const buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s));
  document.getElementById('out').value=[...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('');
}
document.getElementById('go').onclick=hash;
document.getElementById('text').addEventListener('input',()=>{ document.getElementById('out').value=''; });
</script>`,
  },
  {
    path: "/base64-encoder.html",
    file: "base64-encoder.html",
    category: "developer",
    title: "Base64 Encoder & Decoder — Online",
    desc: "Encode or decode Base64 text in the browser. Supports Unicode strings. Free Base64 tool.",
    card: "Base64 encode/decode",
    cardDesc: "Encode and decode Base64 text.",
    body: `
<h1>Base64 encoder / decoder</h1>${ad}
<div class="tool-panel">
  <label for="text">Text</label>
  <textarea id="text" spellcheck="false"></textarea>
  <div class="row">
    <button type="button" class="primary" id="enc">Encode</button>
    <button type="button" class="primary" id="dec">Decode</button>
  </div>
  <p id="msg" class="error" hidden></p>
</div>
<script>
const t=document.getElementById('text'), msg=document.getElementById('msg');
function encUnicode(s){
  const bytes=new TextEncoder().encode(s);
  let bin=''; bytes.forEach(b=>bin+=String.fromCharCode(b));
  return btoa(bin);
}
function decUnicode(b64){
  const bin=atob(b64.replace(/\\s/g,''));
  const bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}
document.getElementById('enc').onclick=()=>{ msg.hidden=true; try{ t.value=encUnicode(t.value); }catch(e){ msg.textContent=e.message; msg.hidden=false; } };
document.getElementById('dec').onclick=()=>{ msg.hidden=true; try{ t.value=decUnicode(t.value); }catch(e){ msg.textContent='Invalid Base64.'; msg.hidden=false; } };
</script>`,
  },
  {
    path: "/uuid-generator.html",
    file: "uuid-generator.html",
    category: "developer",
    title: "UUID Generator — Random UUID v4 Online",
    desc: "Generate random UUID v4 identifiers. Copy one or many UUIDs. Free browser-based generator.",
    card: "UUID generator",
    cardDesc: "Random UUID v4 values.",
    body: `
<h1>UUID generator</h1>${ad}
<div class="tool-panel">
  <label for="n">How many</label><input id="n" type="number" min="1" max="50" value="5" style="width:5rem" />
  <button type="button" class="primary" id="go">Generate</button>
  <label for="out">UUIDs</label>
  <textarea id="out" readonly spellcheck="false" rows="6"></textarea>
  <button type="button" class="primary" id="copy">Copy all</button>
</div>
<script>
function uuid(){
  const a=new Uint8Array(16); crypto.getRandomValues(a);
  a[6]=(a[6]&15)|64; a[8]=(a[8]&63)|128;
  const h=[...a].map(b=>b.toString(16).padStart(2,'0')).join('');
  return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20);
}
document.getElementById('go').onclick=()=>{
  const n=Math.min(50,Math.max(1,Number(document.getElementById('n').value)||1));
  document.getElementById('out').value=Array.from({length:n},uuid).join('\\n');
};
document.getElementById('copy').onclick=async()=>{
  const o=document.getElementById('out'); await navigator.clipboard.writeText(o.value); };
document.getElementById('go').click();
</script>`,
  },
  {
    path: "/password-generator.html",
    file: "password-generator.html",
    category: "developer",
    title: "Password Generator — Strong Random Passwords",
    desc: "Create strong random passwords with custom length and character sets. Generated locally in your browser.",
    card: "Password generator",
    cardDesc: "Strong random passwords.",
    body: `
<h1>Password generator</h1>${ad}
<div class="tool-panel">
  <label for="len">Length</label><input id="len" type="number" min="8" max="128" value="16" />
  <div class="row">
    <label><input type="checkbox" id="u" checked /> A–Z</label>
    <label><input type="checkbox" id="l" checked /> a–z</label>
    <label><input type="checkbox" id="d" checked /> 0–9</label>
    <label><input type="checkbox" id="s" checked /> Symbols</label>
  </div>
  <button type="button" class="primary" id="go">Generate</button>
  <label for="out">Password</label>
  <input id="out" type="text" readonly spellcheck="false" autocomplete="off" />
  <button type="button" class="primary" id="copy">Copy</button>
</div>
<script>
document.getElementById('go').onclick=()=>{
  let pool='';
  if(document.getElementById('u').checked) pool+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if(document.getElementById('l').checked) pool+='abcdefghijklmnopqrstuvwxyz';
  if(document.getElementById('d').checked) pool+='0123456789';
  if(document.getElementById('s').checked) pool+='!@#$%^&*()-_=+[]{};:,.?';
  const len=Math.min(128,Math.max(8,Number(document.getElementById('len').value)||16));
  if(!pool){ document.getElementById('out').value=''; return; }
  const arr=new Uint32Array(len); crypto.getRandomValues(arr);
  document.getElementById('out').value=Array.from(arr,x=>pool[x%pool.length]).join('');
};
document.getElementById('copy').onclick=async()=>{ await navigator.clipboard.writeText(document.getElementById('out').value); };
document.getElementById('go').click();
</script>`,
  },
  ...extraTools(ad),
  ...moreTools(ad),
  ...batch4Tools(ad),
  ...batch5Tools(ad),
  ...batch6Tools(ad),
  ...batch7Tools(ad),
  ...batch8Tools(ad),
  ...batch9Tools(ad),
  ...batch10Tools(ad),
  ...batch11Tools(ad),
  ...batch12Tools(ad),
  ...batch13Tools(ad),
  ...batch14Tools(ad),
  ...batch15Tools(ad),
  ...batch16Tools(ad),
  ...batch17Tools(ad),
  ...batch20Tools(ad),
  ...batch21Tools(ad),
  ...batch22Tools(ad),
  ...batch23Tools(ad),
  ...batch24Tools(ad),
  ...batch25Tools(ad),
  ...batch26Tools(ad),
  ...batch27Tools(ad),
  ...batch28Tools(ad),
  ...batch29Tools(ad),
  ...batch30Tools(ad),
  ...batch31Tools(ad),
  ...batch32Tools(ad),
  ...batch33Tools(ad),
  ...batch34Tools(ad),
  ...batch35Tools(ad),
  ...batch36Tools(ad),
  ...batch37Tools(ad),
  ...batch38Tools(ad),
  ...batch39Tools(ad),
  ...batch40Tools(ad),
  ...batch41Tools(ad),
  ...batch42Tools(ad),
  ...batch43Tools(ad),
  ...batch44Tools(ad),
  ...batch45Tools(ad),
  ...batch46Tools(ad),
  ...batch47Tools(ad),
  ...batch48Tools(ad),
  ...batch49Tools(ad),
  ...batch50Tools(ad),
  ...batch51Tools(ad),
  ...batch52Tools(ad),
  ...batch53Tools(ad),
  ...batch54Tools(ad),
  ...batch55Tools(ad),
  ...batch56Tools(ad),
  ...batch57Tools(ad),
  ...batch58Tools(ad),
  ...batch59Tools(ad),
  ...batch60Tools(ad),
  ...batch61Tools(ad),
]);

const guides = [
  {
    path: "/guides/writing-tools.html",
    file: "guides/writing-tools.html",
    title: "Free Online Writing Tools — Word Count & More",
    desc: "Overview of free writing tools: word counter, character counter, and case converter.",
    body: `<h1>Free writing tools online</h1>${ad}
<p>Use our <a href="/word-counter.html">word counter</a>, <a href="/character-counter.html">character counter</a>, <a href="/case-converter.html">case converter</a>, and <a href="/reading-time.html">reading time calculator</a> in the browser. No signup, no upload to a server.</p>
<h2>For SEO and social</h2><p>Character limits matter for titles, meta descriptions, and posts. Count first, then publish.</p>`,
  },
  {
    path: "/guides/seo-checklist.html",
    file: "guides/seo-checklist.html",
    title: "Simple SEO Checklist for Small Sites",
    desc: "A short SEO checklist: titles, sitemap, Search Console, and useful content.",
    body: `<h1>Simple SEO checklist</h1>${ad}
<ol><li>Unique title and description on every page</li><li>Submit sitemap in Google Search Console</li><li>Fast, mobile-friendly pages</li><li>Internal links between related tools</li><li>Useful content, not duplicate spam</li><li>Check competitor domain history with the <a href="/domain-age.html">domain age checker</a> when doing research</li></ol>
<p>Example project: <a href="/y-chat/">Y-Chat</a> on GitHub Pages with sitemap and guides.</p>`,
  },
  {
    path: "/guides/india-id-formats.html",
    file: "guides/india-id-formats.html",
    title: "India IFSC & PAN Format Guide",
    desc: "How IFSC and PAN formats work, and what format-only checkers can and cannot do.",
    body: `<h1>IFSC and PAN formats (India)</h1>${ad}
<p><a href="/ifsc-format.html">IFSC checker</a> — 11 characters. <a href="/pan-format.html">PAN checker</a> — 10 characters. <a href="/gst-calculator.html">GST calculator</a> for invoice math. These tools do not verify with government databases.</p>`,
  },
  {
    path: "/guides/india-finance-tools.html",
    file: "guides/india-finance-tools.html",
    title: "India Finance Calculators — GST, SIP, FD & Salary",
    desc: "Overview of free India finance tools: GST, SIP, FD, RD, invoice, and salary estimators.",
    body: `<h1>India finance tools</h1>${ad}
<p>Use the <a href="/gst-calculator.html">GST calculator</a>, <a href="/sip-calculator.html">SIP calculator</a>, <a href="/fd-calculator.html">FD</a> / <a href="/rd-calculator.html">RD</a> tools, <a href="/india-invoice.html">invoice template</a>, and <a href="/inr-words.html">amount in words</a> for quick estimates—all in the browser.</p>
<p>None of these replace professional tax or investment advice.</p>`,
  },
  {
    path: "/guides/design-pdf-tools.html",
    file: "guides/design-pdf-tools.html",
    title: "Design, PDF & Image Tools — Colors, QR, Merge",
    desc: "Free design and document tools: gradients, color contrast, QR codes, PDF merge, and image compression.",
    body: `<h1>Design & document tools</h1>${ad}
<p>Try the <a href="/color-picker.html">color picker</a>, <a href="/gradient-generator.html">gradient generator</a>, <a href="/qr-code-generator.html">QR generator</a>, <a href="/pdf-merge.html">PDF merge</a>, <a href="/pdf-to-word.html">PDF to Word</a>, <a href="/word-to-pdf.html">Word to PDF</a>, <a href="/image-converter.html">image converter</a>, and <a href="/image-compress.html">image compressor</a>. Files stay on your device where tools run locally.</p>`,
  },
  {
    path: "/guides/y-chat-guide.html",
    file: "guides/y-chat-guide.html",
    title: "Y-Chat Guide — Free Browser Chat Rooms",
    desc: "How to use Y-Chat: free chat rooms, terms, and links from the tools hub.",
    body: `<h1>Y-Chat guide</h1>${ad}
<p><a href="/y-chat/">Y-Chat</a> is free Yahoo-style browser chat with public rooms and private IM. You must accept 18+ terms before use.</p>
<p><a class="primary" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none" href="/y-chat/">Join free Yahoo-style chat rooms</a></p>
<p>Guides on the chat product: <a href="/y-chat/chat-rooms.html">how chat rooms work</a> · <a href="/y-chat/messenger.html">private messenger</a> · <a href="/y-chat/terms.html">terms</a>.</p>
<p>Hub landing pages: <a href="/free-online-chat.html">free online chat</a>, <a href="/hindi-chat.html">Hindi chat</a>, <a href="/study-chat.html">study chat</a>.</p>
<p>Longer notes: <a href="/y-chat/blog/">Y-Chat blog</a> (chat rooms, guest chat, messenger).</p>`,
  },
  {
    path: "/guides/india-income-tax-slabs-fy-2026-27.html",
    file: "guides/india-income-tax-slabs-fy-2026-27.html",
    title: `India Income Tax Slabs FY ${INDIA_INCOME_TAX_FY.fyLabel} — New & Old Regime`,
    desc: `Reference table for new vs old income tax slab rates for FY ${INDIA_INCOME_TAX_FY.fyLabel} (AY ${INDIA_INCOME_TAX_FY.ayLabel}). Illustration only.`,
    body: `<h1>Income tax slabs FY ${INDIA_INCOME_TAX_FY.fyLabel}</h1>${ad}
<p>Compare regimes with the <a href="/income-tax-calculator/">income tax calculator</a> and <a href="/hra-calculator/">HRA calculator</a>. See also <a href="/guides/india-advance-tax-calendar/">advance tax due dates</a>.</p>`,
  },
  {
    path: "/guides/india-gst-rates-reference.html",
    file: "guides/india-gst-rates-reference.html",
    title: "India GST Rates Reference — Common Goods & Services",
    desc: "Indicative GST rate bands for India. Confirm on the GST portal before filing.",
    body: `<h1>India GST rates reference</h1>${ad}
<p>Use the <a href="/gst-calculator/">GST calculator</a> and <a href="/hsn-gst-rate-finder/">HSN GST rate finder</a> for invoice math. <a href="/india-invoice/">Invoice template</a> for print-ready layouts.</p>`,
  },
  {
    path: "/guides/india-new-vs-old-regime-breakeven.html",
    file: "guides/india-new-vs-old-regime-breakeven.html",
    title: `New vs Old Tax Regime Breakeven FY ${INDIA_INCOME_TAX_FY.fyLabel} — Salary & HRA`,
    desc: "When the new tax regime beats the old regime for salaried income, and how HRA and 80C change the breakeven.",
    body: `<h1>New vs old tax regime breakeven (FY ${INDIA_INCOME_TAX_FY.fyLabel})</h1>${ad}
<p>Use the <a href="/income-tax-calculator/?salary=1275000">₹12.75 LPA preset</a> (nil tax in the new regime after ₹75,000 standard deduction) or the <a href="/income-tax-calculator/">full income tax calculator</a>. Pair with the <a href="/hra-calculator/">HRA calculator</a> if you pay rent.</p>
<p>Rule of thumb: low deductions (little HRA or 80C) usually favour the new regime. Large metro HRA plus full ₹1.5 lakh 80C often favours the old regime. There is no single salary cutoff—run both columns with your numbers.</p>`,
  },
  {
    path: "/guides/india-87a-marginal-relief.html",
    file: "guides/india-87a-marginal-relief.html",
    title: "Section 87A Rebate & Marginal Relief Above ₹12 Lakh — FY 2026–27",
    desc: "How the new-regime rebate (section 87A / Income-tax Act 2025 rebate) zeros tax up to ₹12 lakh taxable, and how marginal relief works just above that.",
    body: `<h1>How 87A rebate and marginal relief work above ₹12 lakh</h1>${ad}
<p>Under the new regime for FY ${INDIA_INCOME_TAX_FY.fyLabel}, section 87A (rebate under the Income-tax Act, 2025 — often cited as section 156 in the new Act) can reduce tax to nil when taxable income after the ₹75,000 salary standard deduction is up to ₹12 lakh. That is why a ₹12.75 lakh gross salary often shows <strong>zero tax</strong>.</p>
<p>Just above ₹12 lakh taxable, <strong>marginal relief</strong> caps tax so you never pay more extra tax than the rupees by which you crossed ₹12 lakh (before 4% cess). Try <a href="/income-tax-calculator/?salary=1280000">₹12.80 LPA</a> in the <a href="/income-tax-calculator/">income tax calculator</a>.</p>`,
  },
  {
    path: "/guides/gst-inclusive-vs-exclusive.html",
    file: "guides/gst-inclusive-vs-exclusive.html",
    title: "Inclusive vs Exclusive GST — Calculation Formulas",
    desc: "How to add GST to a base amount and how to back-calculate GST from an inclusive price at 5%, 18% and 40%.",
    body: `<h1>Inclusive vs exclusive GST formulas</h1>${ad}
<p><strong>Exclusive (add GST):</strong> GST = amount × rate; total = amount + GST. Example: ₹1,000 at 18% → GST ₹180, total ₹1,180.</p>
<p><strong>Inclusive (remove GST):</strong> base = total ÷ (1 + rate); GST = total − base. Example: ₹1,180 including 18% → base ₹1,000, GST ₹180.</p>
<p>Open the <a href="/gst-calculator/">GST calculator</a> (exclusive/inclusive toggle) or the <a href="/gst-inclusive-calculator/">GST inclusive split</a> tool. Rate list: <a href="/guides/india-gst-rates-reference/">GST rates reference</a>.</p>`,
  },
  {
    path: "/guides/india-advance-tax-calendar.html",
    file: "guides/india-advance-tax-calendar.html",
    title: "Advance Tax Due Dates India — FY Instalment Calendar",
    desc: "Four advance tax instalment dates: June, September, December, and March.",
    body: `<h1>Advance tax calendar</h1>${ad}
<p>Estimate liability with the <a href="/income-tax-calculator/">income tax calculator</a>. Slab reference: <a href="${INDIA_INCOME_TAX_FY.slabsGuidePath}">FY ${INDIA_INCOME_TAX_FY.fyLabel} slabs</a>.</p>`,
  },
  ...dataGuides(ad),
];

const infoPages = buildInfoPages({ siteName: SITE_NAME, toolCount: tools.length });

let canonicalHtmlFiles = null;

/** Point internal links at canonical /slug/ URLs instead of the duplicate .html copies. */
function canonicalizeLinks(html) {
  canonicalHtmlFiles ??= new Set([...tools, ...guides].map((x) => x.file));
  return html.replace(/href="\/([a-z0-9][a-z0-9\-/]*)\.html(#[^"]*)?"/g, (m, slug, hash = "") =>
    canonicalHtmlFiles.has(`${slug}.html`) ? `href="/${slug}/${hash}"` : m,
  );
}

/** Old /tool.html URLs stay reachable, but they are not a second copy of the page. */
function redirectPage(targetPath) {
  const url = `${BASE}${targetPath}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="robots" content="noindex, follow" />
<link rel="canonical" href="${url}" />
<meta http-equiv="refresh" content="0;url=${targetPath}" />
<title>Redirect | ${SITE_NAME}</title>
<script>location.replace(${JSON.stringify(targetPath)});</script>
</head>
<body><p><a href="${targetPath}">Continue</a></p></body>
</html>
`;
}

/** Every HTML file this build wrote, for the final consistency pass (seo-finalize.mjs). */
const writtenHtml = new Set();

/** Content hash per shared asset, so each deploy gives changed CSS, JS and icons a
 *  new URL and browsers (and the service worker) never pair new HTML with old files. */
const assetVersionCache = new Map();
function assetVersion(rel) {
  if (!assetVersionCache.has(rel)) {
    let v = "";
    try {
      v = createHash("sha1").update(fs.readFileSync(path.join(ROOT, rel))).digest("hex").slice(0, 10);
    } catch {
      /* missing asset: leave the URL alone */
    }
    assetVersionCache.set(rel, v);
  }
  return assetVersionCache.get(rel);
}
function versionAssets(html) {
  return html.replace(/((?:src|href)=")\/(assets\/[\w.-]+\.(?:css|js|svg|png))"/g, (m, attr, rel) => {
    const v = assetVersion(rel);
    return v ? `${attr}/${rel}?v=${v}"` : m;
  });
}

function write(rel, content) {
  if (rel.endsWith(".html")) writtenHtml.add(rel);
  const full = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, rel.endsWith(".html") ? versionAssets(canonicalizeLinks(content)) : content);
}

function titleKey(title) {
  return String(title || "").replace(/\s*\|\s*ToolHQ\s*$/i, "").trim();
}

function withLeadFallback(main, opts, dict) {
  const en = opts.leadEnglish;
  if (!en || dict.get(en)) return main;
  const fb = opts.leadFallback && dict.get(opts.leadFallback);
  if (!fb) return main;
  const from = `<p class="page-lead">${escapeMeta(stripLeadTags(en))}</p>`;
  if (!main.includes(from)) return main;
  return main.replace(from, () => `<p class="page-lead">${escapeMeta(fb)}</p>`);
}

function localizeFaqPair(dict, locale, f) {
  const strip = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  let q = trDict(dict, f.q);
  let a = trDict(dict, strip(f.a));
  const qMatch = /^Is this (.+) free\?$/.exec(String(f.q || "").trim());
  if (qMatch) q = t(locale, "faqFreeQ", { name: trDict(dict, qMatch[1]) });
  const aMatch = /^Yes\. The (.+) is free to use in your browser with no account required\.$/.exec(strip(f.a));
  if (aMatch) a = t(locale, "faqFreeA", { name: trDict(dict, aMatch[1]) });
  return { q, a };
}

function localizePageOpts(opts, dict, code) {
  const strip = (s) => String(s || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return {
    ...opts,
    breadcrumbs: (opts.breadcrumbs || []).map((c) => ({
      ...c,
      name: trDict(dict, c.name),
      url: c.url ? localePath(code, c.url) : c.url,
    })),
    faqs: (opts.faqs || []).map((f) => localizeFaqPair(dict, code, f)),
    howTo: opts.howTo
      ? {
          ...opts.howTo,
          name: resolvedHowToName(dict, code, opts.howTo, opts),
          description:
            trDict(dict, opts.howTo.description) !== opts.howTo.description
              ? trDict(dict, opts.howTo.description)
              : opts.jsonDesc || trDict(dict, opts.leadEnglish) || opts.howTo.description,
          steps: (opts.howTo.steps || []).map((s) => ({
            ...s,
            name: trDict(dict, s.name),
            text: trDict(dict, strip(s.text)),
          })),
        }
      : opts.howTo,
    itemList: (opts.itemList || []).map((item) => ({
      ...item,
      name: trDict(dict, item.name),
    })),
  };
}

/** Chinese, Japanese and Korean say the same in far fewer characters. */
const MIN_DESC = (s) => (/[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]/.test(s) ? 25 : 70);

function localizedMetaDescription(dict, desc, opts) {
  // Translations are reviewed against the description as shown, so look that form up first.
  const hit = dict.get(fitMetaDescription(desc)) || dict.get(desc);
  if (hit && hit !== desc && hit.length >= MIN_DESC(hit)) return hit;
  const body =
    dict.get(opts.leadEnglish) ||
    dict.get(opts.leadFallback) ||
    dict.get(opts.metaRaw) ||
    (hit && hit !== desc ? hit : "");
  if (body) {
    let out = String(body).replace(/\s+/g, " ").trim();
    if (!/[.。।!?！？؟…]$/.test(out)) out += ".";
    if (out.length > 165) out = `${out.slice(0, 162).replace(/\s+\S*$/, "")}…`;
    return out;
  }
  return hit || desc;
}

/** Words that need a different translation on some pages, e.g. "Height" of a person or of a box. */
const PAGE_TERMS = JSON.parse(fs.readFileSync(new URL("./i18n/page-terms.json", import.meta.url), "utf8"));

/** Results and errors printed by a page's own scripts: { locale: { page: { source string: translation } } }. */
const SCRIPT_TEXT = JSON.parse(fs.readFileSync(new URL("./i18n/script-text.json", import.meta.url), "utf8"));

function withPageTerms(dict, locale, englishPath) {
  const terms = PAGE_TERMS[locale]?.[englishPath.replace(/^\/|\/$/g, "")];
  return terms ? new Map([...dict, ...Object.entries(terms)]) : dict;
}

/** Translated pages that search engines may index, listed on the home page of their language. */
const keptPages = new Map(PREFIX_LOCALES.map((code) => [code, []]));

function writeLocaleCopies(englishPath, title, desc, sharedMain, breadcrumb, sharedOpts = {}) {
  if (process.env.SKIP_LOCALES === "1") return;
  for (const code of PREFIX_LOCALES) {
    const meta = localeMeta(code);
    const urlPath = localePath(code, englishPath);
    const dict = withPageTerms(dictFor(code), code, englishPath);
    const gated = sharedOpts.gate?.(dict);
    const main = gated ? gated.main : sharedMain;
    const opts = gated ? { ...sharedOpts, ...gated.opts } : sharedOpts;
    // Reviewed titles are stored in the form shown in <title>; the short form can be an older translation.
    const titleHit = titleKey(dict.get(fitDocumentTitle(title))) || dict.get(titleKey(title)) || dict.get(title);
    const own = localePage(code, englishPath);
    const locTitle = own?.title || titleHit || titleKey(title);
    // No translated title means the copy is mostly English: an indexable duplicate of the English page.
    const untranslated = !titleHit || titleHit === titleKey(title) || titleHit === title;
    const locDesc = own?.desc || LOCALE_DESCRIPTIONS[urlPath] || localizedMetaDescription(dict, desc, opts);
    const locMain = withLeadFallback(main, opts, dict);
    const baseNoindex = typeof opts.noindexFor === "function" ? opts.noindexFor(code) : opts.noindex;
    const noindex = Boolean(baseNoindex || untranslated || !keepTranslation(code, englishPath));
    const canonical = localePath(code, opts.canonical || englishPath);
    if (!noindex && canonical === urlPath) {
      const label = opts.seoLabel ? trDict(dict, opts.seoLabel) : "";
      const name = label && label !== opts.seoLabel ? label : locTitle.split(/\s+[—–|]\s+/)[0].trim();
      keptPages.get(code).push({ href: urlPath, name });
    }
    let html = localizeHtml(
      page(urlPath, locTitle, locDesc, locMain, breadcrumb, {
        ...localizePageOpts({ ...opts, jsonDesc: locDesc }, dict, code),
        lang: code,
        dir: meta.dir,
        // Follow the English canonical (e.g. a duplicate tool folded into its twin) in this locale.
        canonical,
        ogLocale: meta.ogLocale,
        hreflangPath: englishPath,
        pagePath: englishPath,
        noindex,
        appName: opts.seoLabel ? trDict(dict, opts.seoLabel) : undefined,
        keywords: "",
      }),
      code,
      dict,
    );
    html = translateScripts(html, SCRIPT_TEXT[code]?.[englishPath.replace(/^\/|\/$/g, "")]);
    if (own) html = applyLocalePage(html, own);
    write(localeFile(code, englishPath), html);
  }
}

/** Text a language needs: names and summaries of every tool, full text only for pages kept in search. */
function collectTranslatableStrings(locale) {
  const bag = new Set();
  const add = (s) => {
    if (typeof s !== "string") return;
    const core = s.replace(/\s+/g, " ").trim();
    if (core.length >= 2 && /[A-Za-z]/.test(core) && core.length <= 500) bag.add(core);
  };
  const addHtml = (html) => {
    if (html) extractTextStrings(html).forEach(add);
  };
  for (const tool of tools) {
    add(tool.card);
    add(tool.cardDesc);
    add(tool.title);
    add(tool.desc);
    add(titleKey(tool.title));
    if (!keepTranslation(locale, canonicalFromFile(tool.file)) || !shouldIndexEnglishTool(tool)) continue;
    addHtml(fullMain(tool.file, tool));
    const seo = resolveSeo(tool.file, tool);
    add(seo?.metaTitle);
    add(seo?.metaDescription);
    add(buildMetaDescription(seo?.metaDescription || tool.desc, tool.card));
    for (const f of seo?.faqs || []) {
      add(f.q);
      add(f.a);
    }
    add(seo?.howTo?.name);
    add(seo?.howTo?.description);
    for (const step of seo?.howTo?.steps || []) {
      add(step.name);
      add(String(step.text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    }
    for (const section of seo?.sections || []) {
      add(section.h2);
      for (const p of section.paragraphs || []) add(p);
      for (const li of section.list || []) add(String(li).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    }
    for (const r of seo?.related || []) add(r.label);
  }
  for (const g of guides) {
    add(g.title);
    add(g.desc);
    addHtml(g.body);
  }
  for (const s of micrositeDefs) {
    add(s.hero);
    add(s.title);
    add(s.desc);
    add(s.blurb);
    if (s.skipHubPage || !keepTranslation(locale, `/${s.slug}/`)) continue;
    addHtml(micrositeMain(s, "", tools, guides));
    const hubSeo = enrichContentSeo(pageSeo[`${s.slug}/index.html`], { title: s.title, desc: s.desc, keywords: s.keywords, faqs: s.faqs });
    addHtml(renderSeoHtml(hubSeo));
  }
  for (const p of infoPages) {
    add(p.name);
    add(p.title);
    add(p.desc);
    addHtml(p.body);
  }
  add("Related tools");
  add("Search tools");
  add("Matching tools");
  add("Home");
  add("Guides");
  add("News brief");
  add("Page not found");
  add("Advertisement");
  add("India utilities");
  add("Finance calculators");
  add("How to use the GST calculator");
  add("Guide");
  add("All calculators");
  add("Calculators");
  add("Frequently asked questions");
  add("Related free tools");
  add("Does my data leave my device?");
  add("Runs in your browser—no signup and no install.");
  add("All tools");
  return [...bag];
}

await ensureTranslations(collectTranslatableStrings);
write("assets/india-tax.js", `${indiaTaxEngineJs()}\n`);

const hubCards = tools.map((t) =>
  `<a class="card" href="${t.path}"><h2>${t.card}</h2><p>${t.cardDesc}</p></a>`,
).join("\n");

for (const loc of LOCALES) buildHomePage(loc.code);

write(
  "languages/index.html",
  page(
    "/languages/",
    t(DEFAULT_LOCALE, "languagesPageTitle"),
    t(DEFAULT_LOCALE, "languagesPageDesc"),
    languagesPageHtml(),
    breadcrumbHtml([
      { name: t(DEFAULT_LOCALE, "home"), url: "/" },
      { name: t(DEFAULT_LOCALE, "languages") },
    ]),
    {
      canonical: "/languages/",
      hreflangPath: "/languages/",
      pagePath: "/languages/",
      breadcrumbs: [
        { name: t(DEFAULT_LOCALE, "home"), url: "/" },
        { name: t(DEFAULT_LOCALE, "languages"), url: "/languages/" },
      ],
    },
  ),
);
writeLocaleCopies(
  "/languages/",
  t(DEFAULT_LOCALE, "languagesPageTitle"),
  t(DEFAULT_LOCALE, "languagesPageDesc"),
  languagesPageHtml(),
  breadcrumbHtml([
    { name: t(DEFAULT_LOCALE, "home"), url: "/" },
    { name: t(DEFAULT_LOCALE, "languages") },
  ]),
  {
    canonical: "/languages/",
    hreflangPath: "/languages/",
    pagePath: "/languages/",
    breadcrumbs: [
      { name: t(DEFAULT_LOCALE, "home"), url: "/" },
      { name: t(DEFAULT_LOCALE, "languages"), url: "/languages/" },
    ],
  },
);

write(
  "assets/locales.json",
  `${JSON.stringify(LOCALES.map((l) => ({ code: l.code, hreflang: l.hreflang, dir: l.dir, nativeName: l.nativeName, home: localeHomePath(l.code) })))}\n`,
);

/** Extra search terms: SEO keywords minus words already in the name/description. */
function searchKeywords(t) {
  const seen = new Set(`${t.card} ${t.cardDesc} ${t.title}`.toLowerCase().split(/[^a-z0-9]+/));
  const raw = String(pageSeo[t.file]?.keywords || "").toLowerCase();
  const words = [];
  for (const w of raw.split(/[^a-z0-9]+/)) {
    if (w.length < 3 || seen.has(w) || /^(free|online|tool|tools|india|calculator)$/.test(w)) continue;
    seen.add(w);
    words.push(w);
  }
  for (const w of t.title.toLowerCase().split(/[^a-z0-9]+/)) {
    if (w.length >= 3 && !words.includes(w) && !`${t.card} ${t.cardDesc}`.toLowerCase().includes(w)) words.push(w);
  }
  return words.slice(0, 14).join(" ");
}

function buildSearchIndex(locale) {
  const dict = locale === DEFAULT_LOCALE ? null : dictFor(locale);
  return tools.filter((tool) => !tool.skipHomeCatalog).map((tool) => {
    const kw = searchKeywords(tool);
    const popIdx = POPULAR_TOOL_FILES.indexOf(tool.file);
    const name = dict ? dict.get(tool.card) || tool.card : tool.card;
    const desc = dict ? dict.get(tool.cardDesc) || tool.cardDesc : tool.cardDesc;
    const cat =
      t(locale, `cat_${tool.category}`) !== `cat_${tool.category}`
        ? t(locale, `cat_${tool.category}`)
        : HUB_CATEGORIES.find((c) => c.id === tool.category)?.title || tool.category;
    const extraKw = locale === DEFAULT_LOCALE ? kw : [tool.card, kw].filter(Boolean).join(" ");
    return {
      name,
      desc,
      href: localePath(locale, canonicalFromFile(tool.file)),
      cat,
      ...(extraKw ? { kw: extraKw } : {}),
      ...(popIdx >= 0 ? { pop: POPULAR_TOOL_FILES.length - popIdx } : {}),
    };
  });
}
write("assets/tools-search.json", `${JSON.stringify(buildSearchIndex(DEFAULT_LOCALE))}\n`);
for (const code of PREFIX_LOCALES) {
  write(`assets/tools-search-${code}.json`, `${JSON.stringify(buildSearchIndex(code))}\n`);
}

function hasUntranslatedText(html, dict) {
  // Whole lower-case words only: file names, codes and place names are the same in every language.
  const words = extractTextStrings(`<p>${html}</p>`)
    .filter((s) => !dict.has(s))
    .map((s) => (s.match(/(?<![^\s("“])[a-z]{3,}(?![^\s,.;:!?)"”])/g) || []).length);
  return words.some((n) => n >= 3) || words.filter((n) => n > 0).length >= 2;
}

/** Drops sections, FAQs and the direct answer that are not fully translated, so a copy never mixes in English. */
function translatedOnly(seo, dict) {
  const sections = (seo.sections || []).filter((x) => dict.has(x.h2) && !hasUntranslatedText(renderSeoHtml({ sections: [x], related: [] }), dict));
  const faqs = (seo.faqs || []).filter((f) => !hasUntranslatedText(`<b>${f.q}</b><i>${f.a}</i>`, dict));
  const answerOk = !seo.directAnswer || !hasUntranslatedText(seo.directAnswer, dict);
  if (answerOk && sections.length === (seo.sections || []).length && faqs.length === (seo.faqs || []).length) return seo;
  return { ...seo, sections, faqs, directAnswer: answerOk ? seo.directAnswer : undefined };
}

/** Page body and options for one locale, or null when everything is translated and the shared ones will do. */
function gatedLocaleParts(file, entity, dict) {
  const allTranslated = !pageSeo[file] || translatedOnly(pageSeo[file], dict) === pageSeo[file];
  if (allTranslated && !hasEnglishOnlyLinks(file)) return null;
  gateDict = dict;
  try {
    return { main: fullMain(file, entity), opts: pageOpts(file, entity) };
  } finally {
    gateDict = null;
  }
}

function resolveSeo(file, toolOrGuide) {
  let seo = pageSeo[file] ? { ...pageSeo[file] } : null;
  if (seo && gateDict) seo = translatedOnly(seo, gateDict);
  if (!seo && toolOrGuide?.card) seo = fallbackToolSeo(toolOrGuide);
  if (!seo && toolOrGuide?.title) seo = fallbackGuideSeo(toolOrGuide);
  if (!seo) return null;
  if (toolOrGuide?.card) {
    return enrichToolSeo(seo, toolOrGuide, { allTools: tools, categoryHub: CATEGORY_HUB });
  }
  if (toolOrGuide?.title && file.startsWith("guides/")) {
    return enrichContentSeo(seo, {
      title: toolOrGuide.title,
      desc: toolOrGuide.desc,
      faqs: seo.faqs,
    });
  }
  return seo;
}

function pageOpts(file, entity) {
  const seo = resolveSeo(file, entity);
  return {
    keywords: seo?.keywords,
    faqs: seo?.faqs,
    howTo: seo?.howTo,
    ogLocale: seo?.ogLocale,
    softwareApp: !file.startsWith("guides/"),
    appCategory: entity?.category,
    seoBlock: seo,
  };
}

function pageTitleDesc(file, entity) {
  const seo = resolveSeo(file, entity);
  const label = entity.card || entity.title?.split("—")[0]?.trim() || "tool";
  return {
    title: formatDocumentTitle(seo?.metaTitle || entity.title),
    desc: buildMetaDescription(seo?.metaDescription || entity.desc, label),
  };
}

function injectGamePanelHints(body, file, category) {
  if (category !== "games") return body;
  if (file === "chess-game.html") {
    return body.replace("<div class=\"tool-panel\">", '<div class="tool-panel game-panel" data-game-hints="custom">');
  }
  const hint = GAME_PLAY_HINTS[file];
  const action = GAME_HINT_ACTION_FILES.has(file) ? ' data-game-hint-action="1"' : "";
  if (!hint) return body.replace("<div class=\"tool-panel\">", `<div class="tool-panel game-panel"${action}>`);
  return body.replace(
    "<div class=\"tool-panel\">",
    `<div class="tool-panel game-panel" data-game-hint="${escapeMeta(hint)}"${action}>`,
  );
}

function fullMain(file, entity) {
  const seo = resolveSeo(file, entity);
  const allowAds = adsAllowedForTool(entity);
  let body = entity.body;
  if (entity.category === "games") body = injectGamePanelHints(body, file, entity.category);
  if (entity.card && entity.category) body = normalizeToolBody(body, entity, seo?.directAnswer);
  if (!entity.card) return body + (seo ? renderSeoHtml(seo, { showDirectAnswer: true }) : "");
  body = ensureToolAds(body, allowAds);
  const related = relatedCardsHtml(seo?.related, canonicalFromFile(file), DEFAULT_LOCALE, {
    workflow: seo?.relatedWorkflow,
  });
  return body + related + (seo ? renderSeoHtml({ ...seo, related: [] }) : "");
}

for (const t of tools) {
  const seo = resolveSeo(t.file, t);
  const canonical = seo?.canonicalPath || canonicalFromFile(t.file);
  const { title, desc } = pageTitleDesc(t.file, t);
  const hub = CATEGORY_HUB[t.category];
  const crumbs = [
    { name: "Home", url: "/" },
    ...(hub ? [{ name: hub.label, url: hub.href }] : []),
    { name: t.card, url: canonical },
  ];
  const bc = breadcrumbHtml(crumbs);
  const main = fullMain(t.file, t);
  const dateModified = contentDateFor(t.file, canonical, [t.body, seo || null, title, desc]);
  const allowAds = adsAllowedForTool(t);
  const indexable = shouldIndexEnglishTool(t);
  // Thin pages stay indexed but ad-free (AdSense low-value-content protection).
  const adsOk = allowAds && toolHasEnoughContentForAds(t, visibleWordCount(main));
  const opts = {
    ...pageOpts(t.file, t),
    canonical,
    breadcrumbs: crumbs,
    // Only indexable translations stay in the cluster; seo-finalize.mjs drops noindex alternates.
    hreflang: PREFIX_LOCALES.some((code) => shouldIndexLocaleToolPage(code)),
    hreflangPath: canonical,
    pagePath: canonical,
    noAds: !adsOk,
    noindex: !indexable,
    dateModified,
  };
  write(t.file, redirectPage(canonical));
  write(`${t.file.replace(/\.html$/, "")}/index.html`, page(canonical, title, desc, main, bc, opts));
  writeLocaleCopies(canonicalFromFile(t.file), title, desc, main, bc, {
    ...opts,
    seoLabel: t.card,
    leadEnglish: t.desc,
    leadFallback: t.cardDesc,
    metaRaw: buildMetaDescription(seo?.metaDescription || t.desc, t.card),
    noindex: true,
    noindexFor: (code) => !indexable || !shouldIndexLocaleToolPage(code),
    noAds: true,
    gate: (dict) => gatedLocaleParts(t.file, t, dict),
  });
}

/** Retired tools: the old address, in every language, leads to the page that replaced it. */
const RETIRED_TOOLS = { "currency-converter": "live-currency-converter", "exchange-rate": "live-currency-converter" };
for (const [from, to] of Object.entries(RETIRED_TOOLS)) {
  write(`${from}.html`, redirectPage(`/${to}/`));
  write(`${from}/index.html`, redirectPage(`/${to}/`));
  for (const code of PREFIX_LOCALES) write(localeFile(code, `/${from}/`), redirectPage(localePath(code, `/${to}/`)));
}

write("guides/india-income-tax-slabs-fy-2025-26.html", redirectPage(INDIA_INCOME_TAX_FY.slabsGuidePath));
write("guides/india-income-tax-slabs-fy-2025-26/index.html", redirectPage(INDIA_INCOME_TAX_FY.slabsGuidePath));
// Older builds wrote translated copies of the retired guide; send those to the current guide too.
for (const code of PREFIX_LOCALES) {
  write(
    localeFile(code, "/guides/india-income-tax-slabs-fy-2025-26/"),
    redirectPage(localePath(code, INDIA_INCOME_TAX_FY.slabsGuidePath)),
  );
}

function kbPresetToolHref(p) {
  if (p.toolHref) return p.toolHref;
  const qs = new URLSearchParams();
  if (p.kb) qs.set("kb", String(p.kb));
  if (p.minKb) qs.set("minKb", String(p.minKb));
  if (p.w) qs.set("w", String(p.w));
  if (p.h) qs.set("h", String(p.h));
  const q = qs.toString();
  return q ? `/reduce-image-size-in-kb/?${q}` : "/reduce-image-size-in-kb/";
}

function kbPresetMain(p) {
  const toolHref = kbPresetToolHref(p);
  const dim = p.w && p.h ? `, ${p.w}×${p.h} px` : "";
  const cta = p.kb ? `Open compressor (${p.minKb ? `${p.minKb}–` : ""}${p.kb} KB${dim} preset)` : "Open tool";
  return `<header class="page-hero"><h1>${p.h1}</h1><p class="page-lead">${p.lead}</p></header>
${ad}
<div class="tool-panel">
<p class="prose">This shortcut opens our main tool with your target size ready. All processing stays on your device.</p>
<p><a class="primary" href="${toolHref}" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none">${cta}</a></p>
</div>`;
}

function lpaPresetMain(p) {
  return `<header class="page-hero"><h1>${p.h1}</h1><p class="page-lead">${p.lead}</p></header>
${ad}
<div class="tool-panel">
<table class="ref-table" aria-label="Tax bracket summary"><thead><tr><th scope="col">Item</th><th scope="col">Amount</th></tr></thead><tbody>
${p.table.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join("")}
</tbody></table>
<p class="prose" style="margin-top:12px">${p.breakeven || ""}</p>
<p><a class="primary" href="${p.calcHref}" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none;margin-top:12px">Open calculator with ₹${p.lpa} LPA pre-filled →</a></p>
${p.extraHtml || ""}
</div>`;
}

function examPresetMain(p) {
  const btns = p.buttons
    .map(
      (b) =>
        `<p><a class="primary" href="${b.href}" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none;margin:6px 8px 6px 0">${b.label}</a></p>`,
    )
    .join("");
  const rows = p.rules.map((row) => `<tr>${row.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
  return `<header class="page-hero"><h1>${p.h1}</h1><p class="page-lead">${p.lead}</p></header>
${ad}
<div class="tool-panel">
<table class="ref-table" aria-label="Portal size rules"><thead><tr><th scope="col">Upload</th><th scope="col">Pixels</th><th scope="col">cm</th><th scope="col">DPI</th><th scope="col">KB</th></tr></thead><tbody>
${rows}
</tbody></table>
<p class="prose" style="margin-top:12px">One-click presets open the compressor with max KB, min KB, and pixels filled. Confirm the live form if it disagrees.</p>
${btns}
</div>`;
}

function emiBankMain(p) {
  return `<header class="page-hero"><h1>${p.h1}</h1><p class="page-lead">${p.lead}</p></header>
${ad}
<div class="tool-panel">
<table class="ref-table" aria-label="${p.name} sample EMI"><thead><tr><th scope="col">Item</th><th scope="col">Value</th></tr></thead><tbody>
${p.table.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join("")}
</tbody></table>
<p><a class="primary" href="${p.calcHref}" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none;margin:8px 8px 0 0">Open EMI calculator at ${p.rate.toFixed(2)}%</a>
<a class="primary" href="${p.prepayHref}" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none;margin:8px 8px 0 0">Prepayment with ₹2L/year</a></p>
</div>`;
}

function creditNocostMain(p) {
  return `<header class="page-hero"><h1>${p.h1}</h1><p class="page-lead">${p.lead}</p></header>
${ad}
<div class="tool-panel">
<p class="prose">GST at 18% on the bank interest plus processing fee is why a “no-cost” plan still costs more than cash.</p>
<p><a class="primary" href="${p.calcHref}" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none">Open no-cost EMI true-cost calculator →</a></p>
</div>`;
}

function landingPresetHowTo(preset) {
  return {
    name: `How to use ${preset.h1}`,
    description: preset.metaDescription,
    steps: [
      {
        name: "Open the tool",
        text: "Tap the primary button on this page to open the calculator or compressor with these presets filled in.",
      },
      {
        name: "Review the inputs",
        text: "Confirm the pre-filled values match your case, then adjust amount, rate, size, or tenure if needed.",
      },
      {
        name: "Get the result",
        text: "Run the tool in your browser. Use the numbers for planning only—confirm with banks, portals, or official sources.",
      },
    ],
  };
}

function writeLandingPreset(preset, raw, main) {
  const seo = enrichContentSeo(raw, {
    title: preset.metaTitle,
    desc: preset.metaDescription,
    keywords: raw.keywords,
    faqs: raw.faqs,
  });
  seo.related = [...(seo.related || []), ...extraRelated(preset.file, seo.related, toolCardName)];
  const howTo = raw.howTo?.steps?.length ? raw.howTo : landingPresetHowTo(preset);
  const title = formatDocumentTitle(preset.metaTitle);
  const desc = buildMetaDescription(preset.metaDescription, preset.h1);
  const opts = {
    keywords: seo.keywords,
    faqs: seo.faqs,
    howTo,
    canonical: preset.path,
    softwareApp: true,
    // English-only landing pages: no translated copies exist, so no hreflang cluster.
    hreflang: false,
    pagePath: preset.path,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: preset.h1, url: preset.path },
    ],
  };
  const body = ensureToolAds(main + renderSeoHtml(seo, { showDirectAnswer: false }));
  write(preset.file, redirectPage(preset.path));
  write(
    `${preset.file.replace(/\.html$/, "")}/index.html`,
    page(preset.path, title, desc, body, breadcrumbHtml(opts.breadcrumbs), opts),
  );
}

for (const preset of IMAGE_KB_PRESETS) {
  writeLandingPreset(preset, kbPresetPageSeo[preset.file], kbPresetMain(preset));
}

for (const preset of LPA_TAX_PRESETS) {
  writeLandingPreset(preset, lpaPresetPageSeo[preset.file], lpaPresetMain(preset));
}

for (const preset of EXAM_PORTAL_PRESETS) {
  writeLandingPreset(preset, examPortalPageSeo[preset.file], examPresetMain(preset));
}
for (const preset of BANK_EMI_PRESETS) {
  writeLandingPreset(preset, emiPresetPageSeo[preset.file], emiBankMain(preset));
}
writeLandingPreset(CREDIT_NOCOST_PRESET, emiPresetPageSeo[CREDIT_NOCOST_PRESET.file], creditNocostMain(CREDIT_NOCOST_PRESET));

for (const g of guides) {
  const canonical = canonicalFromFile(g.file);
  const short = g.title.split("—")[0].trim();
  const bc = breadcrumbHtml([
    { name: "Home", url: "/" },
    { name: "Guides", url: "/guides/writing-tools/" },
    { name: short },
  ]);
  const main = fullMain(g.file, g);
  const opts = {
    ...pageOpts(g.file, g),
    canonical,
    softwareApp: false,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Guides", url: "/guides/writing-tools/" },
      { name: short, url: canonical },
    ],
  };
  const gTitle = formatDocumentTitle(g.title);
  const gDesc = buildMetaDescription(g.desc, g.title.split("—")[0].trim());
  opts.hreflangPath = canonical;
  opts.pagePath = canonical;
  write(g.file, redirectPage(canonical));
  write(`${g.file.replace(/\.html$/, "")}/index.html`, page(canonical, gTitle, gDesc, main, bc, opts));
  writeLocaleCopies(canonical, gTitle, gDesc, main, bc, { ...opts, gate: (dict) => gatedLocaleParts(g.file, g, dict) });
}

const micrositeUrls = [];
for (const def of micrositeDefs) {
  const urlPath = `/${def.slug}/`;
  micrositeUrls.push(urlPath);
  // brief/ and quiz/ bodies are written by dedicated builders below.
  if (def.skipHubPage) continue;
  const file = `${def.slug}/index.html`;
  const bc = breadcrumbHtml([{ name: "Home", url: "/" }, { name: def.hero }]);
  const hubAds = adsAllowedForMicrosite(def);
  const hubAd = hubAds ? ad : "";
  const categoryTools = tools.filter((x) => CATEGORY_HUB[x.category]?.href === `/${def.slug}/`);
  const presets = def.slug === "india" ? LPA_TAX_PRESETS : def.slug === "design" ? IMAGE_KB_PRESETS : [];
  categoryTools.push(...presets.map((p) => ({ file: p.file, path: p.path, card: p.h1 })));
  const body = micrositeMain(def, hubAd, tools, guides, categoryTools);
  const seo = enrichContentSeo(pageSeo[file], {
    title: def.title,
    desc: def.desc,
    keywords: def.keywords,
    faqs: def.faqs,
  });
  const main = body + renderSeoHtml(seo);
  const opts = {
    keywords: seo.keywords,
    faqs: seo.faqs,
    canonical: urlPath,
    hreflangPath: urlPath,
    pagePath: urlPath,
    noAds: !hubAds,
    noindex: !shouldIndexMicrosite(def),
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: def.hero, url: urlPath },
    ],
  };
  const mTitle = formatDocumentTitle(def.title);
  const mDesc = buildMetaDescription(def.desc, def.hero);
  // The extra guidance has no translations yet, so only the English page gets it.
  const enSeo = hubPageDepth[file] ? enrichContentSeo(withMoneyDepth(seo, hubPageDepth[file]), {}) : seo;
  write(file, page(urlPath, mTitle, mDesc, body + renderSeoHtml(enSeo), bc, { ...opts, faqs: enSeo.faqs }));
  writeLocaleCopies(urlPath, mTitle, mDesc, main, bc, {
    ...opts,
    noAds: !hubAds,
    noindex: !shouldIndexMicrosite(def),
  });
}

{
  const urlPath = "/guides/";
  const title = formatDocumentTitle("Guides — Tax, GST, Writing & SEO");
  const desc = buildMetaDescription(
    "Short reference guides for India income tax, GST, ID formats, writing tools, and SEO. Each guide links to the matching calculator.",
    "guides",
  );
  const cards = guides
    .map(
      (g) =>
        `<a class="card tool-card" href="${canonicalFromFile(g.file)}">${iconTile(["book", "violet"])}<span class="card-body"><h3 class="card-title">${g.title.split("—")[0].trim()}</h3><p>${g.desc}</p></span></a>`,
    )
    .join("");
  const main = `<header class="page-hero hub-hero"><h1>Guides</h1>
<p class="page-lead">Reference pages that sit next to the calculators: tax slabs, GST formulas, ID formats, and how-to checklists.</p></header>
${ad}
<section class="home-section" aria-labelledby="guides-list-heading">
<h2 id="guides-list-heading">All guides</h2>
<div class="grid grid--compact">${cards}</div>
</section>`;
  const opts = {
    canonical: urlPath,
    hreflangPath: urlPath,
    pagePath: urlPath,
    softwareApp: false,
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Guides", url: urlPath },
    ],
  };
  const bc = breadcrumbHtml(opts.breadcrumbs);
  write("guides/index.html", page(urlPath, title, desc, main, bc, opts));
  writeLocaleCopies(urlPath, title, desc, main, bc, opts);
}

const blogPosts = loadBlogPosts();
const chatBlogPosts = loadChatBlogPosts();

function blogPostCta(post) {
  if (post.ctaHref && post.ctaLabel) {
    return `<p><a class="primary" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none" href="${escapeMeta(post.ctaHref)}">${escapeMeta(post.ctaLabel)}</a></p>`;
  }
  if (post.topic === "chat") {
    return `<p><a class="primary" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none" href="/y-chat/">Join free Yahoo-style chat rooms</a></p>`;
  }
  return `<p><a class="primary" style="display:inline-block;padding:0.65rem 1.25rem;text-decoration:none" href="/">Browse free ToolHQ tools</a></p>`;
}

function blogCardsHtml(posts) {
  return posts
    .map(
      (p) =>
        `<a class="card tool-card" href="${p.path}">${iconTile(["book", "violet"])}<span class="card-body"><h3 class="card-title">${escapeMeta(p.title)}</h3><p>${escapeMeta(p.description)}</p>${p.date ? `<p class="muted">${escapeMeta(p.date)}</p>` : ""}</span></a>`,
    )
    .join("");
}

{
  const urlPath = "/blog/";
  const title = formatDocumentTitle("Blog — Free Calculators & Writing Guides");
  const desc = buildMetaDescription(
    "Practical ToolHQ guides: SIP and GST calculators, writing tools, and developer utilities. Free in your browser—no signup.",
    "ToolHQ blog",
  );
  const main = `<header class="page-hero hub-hero"><h1>ToolHQ blog</h1>
<p class="page-lead">How-tos that open free tools: finance, writing, and developer utilities.</p></header>
${ad}
<section class="home-section" aria-labelledby="blog-list-heading">
<h2 id="blog-list-heading">Posts</h2>
<div class="grid grid--compact">${blogCardsHtml(blogPosts) || "<p>No posts yet.</p>"}</div>
</section>
<section class="home-section prose" aria-labelledby="blog-start-heading">
<h2 id="blog-start-heading">Where to start</h2>
<p>Each post answers one practical question and links to the tool that does the work. The posts are short, and most have a table or a worked example that you can copy.</p>
<ul>
<li><strong>You write invoices or quotes in India:</strong> read <a href="/blog/gst-inclusive-vs-exclusive-calculator/">GST inclusive or exclusive</a>. It shows what happens to your income when a quote does not mention tax.</li>
<li><strong>You write for the web:</strong> the <a href="/blog/free-online-word-counter-for-seo-writers/">word counter post</a> explains why two programs count differently and how to cut a draft.</li>
<li><strong>You work with APIs:</strong> the <a href="/blog/json-formatter-online-pretty-print-validate/">JSON post</a> lists five common errors with the correct form next to each one.</li>
<li><strong>You cook or travel with foreign units:</strong> see <a href="/blog/oz-to-ml-and-kmh-to-mph-converters/">ounces and speed limits</a>, with the three kinds of ounce.</li>
</ul>
<h2>Blog, guide or tool page?</h2>
<p>A <strong>tool page</strong> gives you the result and explains the formula. A <a href="/guides/">guide</a> covers a rule that changes, such as a tax rate, and we update it when the rule changes. A <strong>blog post</strong> looks at one situation and the mistakes that people make in it. If you only need a number, go to the tool.</p>
<h2>How we check a post</h2>
<p>Every worked example is calculated again before we publish it. Tax figures are compared with the official source for the year. If you find a mistake, tell us on the <a href="/contact/">contact page</a>, with the address of the post and the number that looks wrong.</p>
</section>
<p>Chat rooms &amp; messenger notes live on the <a href="/y-chat/blog/">Y-Chat blog</a>. Also see <a href="/guides/">guides</a> and the <a href="/">tool directory</a>.</p>`;
  const opts = {
    canonical: urlPath,
    pagePath: urlPath,
    softwareApp: false,
    keywords: "ToolHQ blog, free calculators, SIP calculator, word counter, GST",
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Blog", url: urlPath },
    ],
  };
  const bc = breadcrumbHtml(opts.breadcrumbs);
  write("blog/index.html", page(urlPath, title, desc, main, bc, opts));
}

for (const post of blogPosts) {
  const urlPath = post.path;
  const title = formatDocumentTitle(post.title);
  const desc = buildMetaDescription(post.description, post.title);
  const dateLine = post.date
    ? `<p class="page-lead"><time datetime="${escapeMeta(post.date)}">${escapeMeta(post.date)}</time></p>`
    : "";
  const main = `<article class="prose">
<header class="page-hero"><h1>${escapeMeta(post.title)}</h1>${dateLine}</header>
${ad}
${post.html}
${blogPostCta(post)}
<p>More: <a href="/blog/">all posts</a> · <a href="/guides/">guides</a> · <a href="/">tools home</a></p>
</article>`;
  const opts = {
    canonical: urlPath,
    pagePath: urlPath,
    softwareApp: false,
    keywords: (post.tags || []).join(", ") || "ToolHQ, free online tools",
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Blog", url: "/blog/" },
      { name: post.title, url: urlPath },
    ],
  };
  const bc = breadcrumbHtml(opts.breadcrumbs);
  write(`blog/${post.slug}/index.html`, page(urlPath, title, desc, main, bc, opts));
}

{
  const urlPath = "/y-chat/blog/";
  const title = formatDocumentTitle("Y-Chat Blog — Free Chat Rooms & Messenger");
  const desc = buildMetaDescription(
    "Chat-focused notes from Y-Chat: Yahoo-style rooms, guest nicknames, and private messenger. Free in the browser—no download.",
    "Y-Chat blog",
  );
  const main = `<header class="page-hero hub-hero"><h1>Y-Chat blog</h1>
<p class="page-lead">Chat-only posts: rooms, guest nicknames, and messenger. Soft CTAs to <a href="/y-chat/">Y-Chat</a>.</p></header>
${ad}
<section class="home-section" aria-labelledby="chat-blog-list-heading">
<h2 id="chat-blog-list-heading">Posts</h2>
<div class="grid grid--compact">${blogCardsHtml(chatBlogPosts) || "<p>No posts yet.</p>"}</div>
</section>
<section class="home-section prose" aria-labelledby="chat-blog-about-heading">
<h2 id="chat-blog-about-heading">What you will find here</h2>
<p>Y-Chat is a small chat site with public rooms and private windows, in the style of the late 1990s. These posts explain why it works the way it does. They are for people who use it and for people who want to build something similar.</p>
<ul>
<li><a href="/y-chat/blog/guest-chat-without-signup/">Guest chat without signup</a> compares a nickname with an account and shows what happens to your messages.</li>
<li><a href="/y-chat/blog/building-browser-chat-rooms/">Building browser chat rooms</a> lists the decisions behind the product and what each one costs.</li>
</ul>
<h2>Y-Chat in short</h2>
<ul>
<li>It is only for people aged 18 or older, and you accept the terms before you enter.</li>
<li>You choose a nickname and start. An account is optional.</li>
<li>Rooms have a topic, such as music, live sport or gadgets. Welcome Lobby is the best place to begin.</li>
<li>Old messages are not kept, so you see only what is written while you are there.</li>
<li>You can ignore a person. After that, you no longer see each other’s messages.</li>
</ul>
<h2>New to chat rooms?</h2>
<p>Read for a minute before you write. Then answer something that another person said, or ask a question about the topic of the room. Do not share your phone number, address or money details with somebody you met there. If a room is empty, go back to the lobby or try again in the evening.</p>
</section>
<p>Also see the <a href="/guides/y-chat-guide/">Y-Chat guide</a>, <a href="/y-chat/chat-rooms.html">chat rooms</a>, and <a href="/y-chat/messenger.html">messenger</a>. Tool how-tos: <a href="/blog/">ToolHQ blog</a>.</p>`;
  const opts = {
    canonical: urlPath,
    pagePath: urlPath,
    softwareApp: false,
    keywords: "Y-Chat blog, free chat rooms, yahoo style chat, guest chat",
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Y-Chat", url: "/y-chat/" },
      { name: "Blog", url: urlPath },
    ],
  };
  const bc = breadcrumbHtml(opts.breadcrumbs);
  write("y-chat/blog/index.html", page(urlPath, title, desc, main, bc, opts));
}

for (const post of chatBlogPosts) {
  const urlPath = post.path;
  const title = formatDocumentTitle(post.title);
  const desc = buildMetaDescription(post.description, post.title);
  const dateLine = post.date
    ? `<p class="page-lead"><time datetime="${escapeMeta(post.date)}">${escapeMeta(post.date)}</time></p>`
    : "";
  const main = `<article class="prose">
<header class="page-hero"><h1>${escapeMeta(post.title)}</h1>${dateLine}</header>
${ad}
${post.html}
${blogPostCta(post)}
<p>Read next: ${chatBlogPosts.filter((p) => p !== post).map((p) => `<a href="${p.path}">${escapeMeta(p.title)}</a>`).join(" · ")}</p>
<p>More: <a href="/y-chat/blog/">all chat posts</a> · <a href="/guides/y-chat-guide/">Y-Chat guide</a> · <a href="/y-chat/chat-rooms.html">rooms</a> · <a href="/y-chat/messenger.html">messenger</a></p>
</article>`;
  const opts = {
    canonical: urlPath,
    pagePath: urlPath,
    softwareApp: false,
    keywords: (post.tags || []).join(", ") || "Y-Chat, free chat rooms",
    breadcrumbs: [
      { name: "Home", url: "/" },
      { name: "Y-Chat", url: "/y-chat/" },
      { name: "Blog", url: "/y-chat/blog/" },
      { name: post.title, url: urlPath },
    ],
  };
  const bc = breadcrumbHtml(opts.breadcrumbs);
  write(`y-chat/blog/${post.slug}/index.html`, page(urlPath, title, desc, main, bc, opts));
  // Preserve old /blog/<slug>/ URLs
  write(`blog/${post.slug}/index.html`, redirectPage(urlPath));
}

{
  const file = "brief/index.html";
  const urlPath = "/brief/";
  micrositeUrls.push(urlPath);
  const title = "News brief — India headlines (News, Sports & Business) | Tools";
  const desc =
    "Read latest India headlines in short cards. News, Sports, and Business tabs—Inshorts-style brief, free in your browser.";
  const bc = breadcrumbHtml([{ name: "Home", url: "/" }, { name: "News brief" }]);
  const briefSeo = enrichContentSeo(pageSeo[file], { title, desc, faqs: pageSeo[file]?.faqs });
  const main = briefSiteBody(ad) + renderSeoHtml(briefSeo);
  const briefOpts = {
      keywords: briefSeo.keywords,
      faqs: briefSeo.faqs,
      softwareApp: false,
      canonical: urlPath,
      hreflangPath: urlPath,
      pagePath: urlPath,
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "News brief", url: urlPath },
      ],
    };
  const briefTitle = title;
  const briefDesc = buildMetaDescription(desc, "news brief");
  const briefEn = enrichContentSeo(withMoneyDepth(briefSeo, hubPageDepth[file]), {});
  write(file, page(urlPath, briefTitle, briefDesc, briefSiteBody(ad) + renderSeoHtml(briefEn), bc, { ...briefOpts, faqs: briefEn.faqs }));
  writeLocaleCopies(urlPath, briefTitle, briefDesc, main, bc, briefOpts);
}

{
  const file = "quiz/index.html";
  const urlPath = "/quiz/";
  micrositeUrls.push(urlPath);
  const title = formatDocumentTitle("Free Online Quiz & Trivia — Hourly 10 Questions");
  const desc = "Hourly ten-question trivia in your browser. New set each local hour—general knowledge and tech.";
  const bc = breadcrumbHtml([{ name: "Home", url: "/" }, { name: "Quiz" }]);
  const quizSeo = enrichContentSeo(pageSeo[file], { title, desc, faqs: pageSeo[file]?.faqs });
  const main = quizSiteBody(ad) + renderSeoHtml(quizSeo);
  const quizOpts = {
      keywords: quizSeo.keywords,
      faqs: quizSeo.faqs,
      softwareApp: false,
      canonical: urlPath,
      hreflangPath: urlPath,
      pagePath: urlPath,
      // seo-index-policy lists the quiz as a noindex microsite and the sitemaps already leave it out.
      noindex: !shouldIndexMicrosite({ slug: "quiz" }),
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: "Quiz", url: urlPath },
      ],
    };
  const quizDesc = buildMetaDescription(desc, "online quiz");
  write(file, page(urlPath, title, quizDesc, main, bc, quizOpts));
  writeLocaleCopies(urlPath, title, quizDesc, main, bc, quizOpts);
}

for (const p of infoPages) {
  const urlPath = `/${p.slug}/`;
  const bc = breadcrumbHtml([{ name: "Home", url: "/" }, { name: p.name }]);
  const opts = {
      canonical: urlPath,
      softwareApp: false,
      hreflangPath: urlPath,
      pagePath: urlPath,
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: p.name, url: urlPath },
      ],
    };
  write(`${p.slug}/index.html`, page(urlPath, p.title, p.desc, p.body, bc, opts));
  writeLocaleCopies(urlPath, p.title, p.desc, p.body, bc, opts);
}

// Ad-free calculator widgets other sites can embed (noindex; canonical to the full tool), plus
// an English-only /embed/ page with the embed codes.
for (const f of buildEmbedPages({ BASE })) write(f.file, f.html);
{
  const embedLanding = buildEmbedLanding({ BASE });
  const urlPath = "/embed/";
  const bc = breadcrumbHtml([{ name: "Home", url: "/" }, { name: embedLanding.name }]);
  write(
    "embed/index.html",
    page(urlPath, embedLanding.title, embedLanding.desc, embedLanding.body, bc, {
      canonical: urlPath,
      softwareApp: false,
      pagePath: urlPath,
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: embedLanding.name, url: urlPath },
      ],
    }),
  );
}

// English-only page for freelance enquiries. No ads: visitors here are possible clients.
{
  const freelance = buildFreelancePage({ toolCount: tools.length, localeCount: PREFIX_LOCALES.length + 1 });
  const urlPath = `/${freelance.slug}/`;
  const bc = breadcrumbHtml([{ name: "Home", url: "/" }, { name: freelance.name }]);
  write(
    `${freelance.slug}/index.html`,
    page(urlPath, freelance.title, freelance.desc, freelance.body, bc, {
      canonical: urlPath,
      softwareApp: false,
      noAds: true,
      pagePath: urlPath,
      breadcrumbs: [
        { name: "Home", url: "/" },
        { name: freelance.name, url: urlPath },
      ],
    }),
  );
}

const notFound = page(
  "/404.html",
  "Page not found — Tools",
  "This tool page was not found. Browse free calculators and writing tools on the home page.",
  `<h1>Page not found</h1>
<p>That URL is not on this site. Try the <a href="/">tools home</a> or <a href="/y-chat/">Y-Chat</a>.</p>
<ul>
  <li><a href="/word-counter/">Word counter</a></li>
  <li><a href="/emi-calculator/">EMI calculator</a></li>
  <li><a href="/income-tax-calculator/">Income tax calculator (India)</a></li>
  <li><a href="/guides/writing-tools/">Writing tools guide</a></li>
</ul>`,
  "",
  { noindex: true, canonical: "/404.html" },
);
write("404.html", notFound);
write("tools/index.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/"><title>Redirect</title></head><body><p><a href="/">Go to ${SITE_NAME}</a></p></body></html>`);

const FRESH_LASTMOD = new Set([
  "/",
  "/about/",
  "/privacy/",
  "/terms/",
  "/disclaimer/",
  "/contact/",
  "/india/",
  "/finance/",
  "/dev/",
  "/guides/",
  "/blog/",
  "/y-chat/blog/",
  "/income-tax-calculator/",
  "/salary-breakup-calculator/",
  "/old-vs-new-tax-regime-calculator/",
  "/ctc-to-in-hand-calculator/",
  "/form-16-calculator/",
  "/advance-tax-calculator/",
  "/hra-calculator/",
  "/salary-calculator/",
  "/gst-calculator/",
  "/emi-calculator/",
  "/sip-calculator/",
  "/pdf-merge/",
  "/home-loan-calculator/",
  "/json-formatter/",
  "/word-counter/",
  INDIA_INCOME_TAX_FY.slabsGuidePath,
]);

/** Pages without a content fingerprint: change the date by hand when the text changes. */
const PAGE_LASTMOD = { "/freelance/": "2026-12-24", "/hiring-signals/": "2026-12-24" };

function lastmodFor(loc) {
  const path = stripLocalePrefix(loc).split("?")[0] || "/";
  if (PAGE_LASTMOD[path]) return PAGE_LASTMOD[path];
  if (contentDateByPath.has(path)) return contentDateByPath.get(path);
  if (
    FRESH_LASTMOD.has(path) ||
    path.startsWith("/guides/") ||
    path.startsWith("/blog/") ||
    path.startsWith("/y-chat/blog/")
  )
    return BUILD_DATE;
  return STABLE_LASTMOD;
}

const localeSitemap = PREFIX_LOCALES.flatMap((code) => {
  const home = { loc: localeHomePath(code) };
  const rest = [
    ...micrositeUrls.filter((u) =>
      shouldIndexMicrosite(micrositeDefs.find((d) => `/${d.slug}/` === u)),
    ),
    ...guides.map((g) => canonicalFromFile(g.file)),
    ...infoPages.map((p) => `/${p.slug}/`),
    "/languages/",
    "/guides/",
    ...(shouldIndexLocaleToolPage(code)
      ? tools.filter((t) => shouldIndexEnglishTool(t)).map((t) => canonicalFromFile(t.file))
      : []),
  ].map((loc) => ({ loc: localePath(code, loc) }));
  return [home, ...rest];
});

const sitemapEntries = [
  { loc: "/" },
  ...localeSitemap,
  { loc: "/languages/" },
  { loc: "/guides/" },
  { loc: "/blog/", bucket: "guides", category: "writing" },
  ...blogPosts.map((p) => ({ loc: p.path, bucket: "guides", category: p.topic || "tools" })),
  { loc: "/y-chat/blog/", bucket: "guides", category: "chat" },
  ...chatBlogPosts.map((p) => ({ loc: p.path, bucket: "guides", category: "chat" })),
  ...micrositeUrls
    .filter((u) => shouldIndexMicrosite({ slug: u.slice(1, -1) }))
    .map((u) => ({ loc: u })),
  ...tools
    .filter((t) => shouldIndexEnglishTool(t))
    .map((t) => ({
      loc: canonicalFromFile(t.file),
      category: t.category,
    })),
  ...guides.map((g) => ({ loc: canonicalFromFile(g.file), bucket: "guides" })),
  ...infoPages.map((p) => ({ loc: `/${p.slug}/`, bucket: "hubs" })),
  { loc: "/embed/", bucket: "hubs", category: "embed" },
  { loc: "/freelance/", bucket: "hubs", category: "freelance" },
  // Hand-written static page: hiring-signals/index.html
  { loc: "/hiring-signals/", bucket: "hubs", category: "hiring-signals" },
  ...IMAGE_KB_PRESETS.map((p) => ({ loc: p.path, bucket: "tools" })),
  ...LPA_TAX_PRESETS.map((p) => ({ loc: p.path, bucket: "india" })),
  ...EXAM_PORTAL_PRESETS.map((p) => ({ loc: p.path, bucket: "tools" })),
  ...BANK_EMI_PRESETS.map((p) => ({ loc: p.path, bucket: "india" })),
  { loc: CREDIT_NOCOST_PRESET.path, bucket: "india" },
  // Y-Chat static UI lives in this repo under /y-chat/ (relay remains on Cloud Run).
  // category skips locale hreflang (product pages are English-only).
  { loc: "/y-chat/", bucket: "tools", category: "chat" },
  { loc: "/y-chat/chat-rooms.html", bucket: "tools", category: "chat" },
  { loc: "/y-chat/messenger.html", bucket: "tools", category: "chat" },
  { loc: "/y-chat/terms.html", bucket: "tools", category: "chat" },
  { loc: "/y-chat/privacy.html", bucket: "tools", category: "chat" },
];
const sitemapSeen = new Set();
const sitemapUnique = sitemapEntries.filter((e) => {
  if (sitemapSeen.has(e.loc)) return false;
  sitemapSeen.add(e.loc);
  return true;
});
const sitemapIndexable = sitemapUnique;

function sitemapBucket(e) {
  if (e.bucket) return e.bucket;
  const loc = e.loc;
  const localeMatch = /^\/(zh|hi|es|ar|fr|pt|ru|bn|ja|de|ko|id|tr|vi)(\/|$)/.exec(loc);
  // One sitemap per language keeps each file small and shows per-language coverage in Search Console.
  if (localeMatch) return `locale-${localeMatch[1]}`;
  if (
    loc === "/" ||
    loc === "/languages/" ||
    loc === "/guides/" ||
    loc === "/blog/" ||
    loc === "/y-chat/blog/" ||
    micrositeUrls.includes(loc)
  )
    return "hubs";
  if (loc.startsWith("/guides/") || loc.startsWith("/blog/") || loc.startsWith("/y-chat/blog/"))
    return "guides";
  const cat = e.category;
  if (cat === "india") return "india";
  if (cat === "calculators") return "finance";
  if (cat === "developer" || cat === "writing" || cat === "seo") return "dev-writing";
  return "tools";
}

const urlsetXml = (entries) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map((e) => {
    const hreflang = e.category ? "" : sitemapHreflangXml(BASE, e.loc);
    const alt = hreflang ? `\n${hreflang}` : "";
    return `  <url>
    <loc>${BASE}${e.loc}</loc>${alt}
    <lastmod>${lastmodFor(e.loc)}</lastmod>
  </url>`;
  })
  .join("\n")}
</urlset>
`;

write("sitemap.xml", urlsetXml(sitemapIndexable.filter((e) => !sitemapBucket(e).startsWith("locale-"))));

/** Small file for GSC — some *.github.io properties fail on the full sitemap fetch. */
const seedPaths = new Set([
  "/",
  "/about/",
  "/privacy/",
  "/terms/",
  "/disclaimer/",
  "/contact/",
  "/finance/",
  "/dev/",
  "/seo-lab/",
  "/india/",
  "/eu/",
  "/brief/",
  "/quiz/",
  "/vat-calculator/",
  "/uk-stamp-duty-calculator/",
  "/uk-take-home-pay-calculator/",
  "/health/",
  "/calorie-calculator/",
  "/bmr-calculator/",
  "/margin-calculator/",
  "/word-counter/",
  "/income-tax-calculator/",
  "/gst-calculator/",
  "/emi-calculator/",
  "/sip-calculator/",
  "/home-loan-calculator/",
  "/car-loan-calculator/",
  "/salary-hike-calculator/",
  "/eighth-pay-commission-calculator/",
  "/gst-interest-late-fee-calculator/",
  "/whatsapp-link/",
  "/tds-calculator/",
  "/attendance-calculator/",
  "/africa/",
  "/middle-east/",
  "/fica-tax-calculator/",
  "/self-employment-tax-calculator/",
  "/paycheck-calculator/",
  "/sales-tax-calculator/",
  "/vat-calculator/",
  "/nigeria-paye-calculator/",
  "/kenya-paye-calculator/",
  "/south-africa-paye-calculator/",
  "/africa-vat-calculator/",
  "/mpesa-fee-calculator/",
  "/uae-vat-calculator/",
  "/saudi-vat-calculator/",
  "/gcc-vat-calculator/",
  "/uae-gratuity-calculator/",
  "/saudi-end-of-service-calculator/",
  "/qatar-gratuity-calculator/",
  "/bahrain-vat-calculator/",
  "/oman-vat-calculator/",
  "/egypt-vat-calculator/",
  "/egypt-income-tax-calculator/",
  "/uae-corporate-tax-calculator/",
  "/uae-salary-calculator/",
  "/zakat-calculator/",
  "/nigeria-vat-calculator/",
  "/kenya-vat-calculator/",
  "/south-africa-vat-calculator/",
  "/ghana-paye-calculator/",
  "/nigeria-corporate-tax-calculator/",
  "/kenya-corporate-tax-calculator/",
  "/uif-calculator/",
  "/philippines/",
  "/philippines-salary-calculator/",
  "/bir-withholding-tax-calculator/",
  "/sss-contribution-calculator/",
  "/philhealth-contribution-calculator/",
  "/pag-ibig-contribution-calculator/",
  "/13th-month-pay-calculator/",
  "/philippines-income-tax-calculator/",
  "/sbi-home-loan-emi-calculator/",
  "/hdfc-home-loan-emi-calculator/",
  "/icici-home-loan-emi-calculator/",
  "/pdf-merge/",
  "/qr-code-generator/",
  "/rent-receipt-generator/",
  "/personal-loan-calculator/",
  "/ltcg-tax-calculator/",
  "/scientific-calculator/",
  "/image-to-text/",
  "/time-zone-converter/",
  "/internet-speed-test/",
  "/compress-pdf/",
  "/reduce-image-size-in-kb/",
  "/upsc-photo-signature-resizer/",
  "/no-cost-emi-calculator/",
  "/llms-txt-generator/",
  "/compress-photo-to-20kb/",
  "/compress-photo-to-50kb/",
  "/compress-signature-10-20kb/",
  "/compress-pdf-under-200kb/",
  "/passport-size-photo/",
  "/pdf-to-jpg/",
  "/image-compress/",
  "/guides/india-income-tax-slabs-fy-2026-27/",
  "/guides/india-gst-rates-reference/",
  "/guides/y-chat-guide/",
  "/blog/",
  "/blog/sip-calculator-how-to-estimate-returns/",
  "/blog/gst-inclusive-vs-exclusive-calculator/",
  "/blog/free-online-word-counter-for-seo-writers/",
  "/blog/json-formatter-online-pretty-print-validate/",
  "/y-chat/blog/",
  "/y-chat/blog/yahoo-style-chat-rooms-browser/",
  "/y-chat/blog/guest-chat-without-signup/",
  "/y-chat/blog/building-browser-chat-rooms/",
  "/y-chat/",
  "/y-chat/chat-rooms.html",
  "/y-chat/messenger.html",
]);
// Without this list many translated pages had no normal link, only hreflang and the language menu.
if (process.env.SKIP_LOCALES !== "1") {
  for (const [code, pages] of keptPages) {
    const file = path.join(ROOT, code, "index.html");
    const html = fs.readFileSync(file, "utf8");
    if (!html.includes(KEPT_PAGES_MARK)) throw new Error(`${code}/index.html: no place for the page list`);
    const items = pages
      .sort((a, b) => a.name.localeCompare(b.name, code))
      .map((p) => `<li><a href="${p.href}">${escapeMeta(p.name)}</a></li>`)
      .join("");
    const list = `<section class="home-section" aria-labelledby="more-pages-heading"><h2 id="more-pages-heading">${MORE_PAGES_HEADING[code]}</h2><ul class="page-list">${items}</ul></section>`;
    fs.writeFileSync(file, html.replace(KEPT_PAGES_MARK, () => list));
  }
}

const sitemapSeedEntries = sitemapIndexable.filter((e) => seedPaths.has(e.loc));
write("sitemap-seed.xml", urlsetXml(sitemapSeedEntries));

const SITEMAP_FILES = [
  "hubs",
  "india",
  "finance",
  "dev-writing",
  "guides",
  "tools",
  ...PREFIX_LOCALES.map((code) => `locale-${code}`),
];
const sitemapPartPaths = [];
for (const name of SITEMAP_FILES) {
  const entries = sitemapIndexable.filter((e) => sitemapBucket(e) === name);
  if (!entries.length) continue;
  const file = `sitemap-${name}.xml`;
  write(file, urlsetXml(entries));
  sitemapPartPaths.push(`/${file}`);
}

const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPartPaths
  .map(
    (p) =>
      `  <sitemap><loc>${BASE}${p}</loc><lastmod>${BUILD_DATE}</lastmod></sitemap>`,
  )
  .join("\n")}
</sitemapindex>
`;
write("sitemap-index.xml", sitemapIndex);

for (const name of fs.readdirSync(ROOT)) {
  // sitemap-locales.xml was split into sitemap-locale-<code>.xml.
  if (/^sitemap-part-\d+\.xml$/.test(name) || name === "sitemap-locales.xml") {
    fs.unlinkSync(path.join(ROOT, name));
  }
}

write("llms.txt", buildLlmsTxt());
write(
  "ads.txt",
  "google.com, pub-5596933121293455, DIRECT, f08c47fec0942fa0\n",
);

write(
  "robots.txt",
  `User-agent: *
Allow: /
Allow: /ads.txt
Disallow: /404.html
Disallow: /tools/

# LLM / AI crawlers: site index at /llms.txt
Sitemap: ${BASE}/sitemap-index.xml
Sitemap: ${BASE}/sitemap-seed.xml
Sitemap: ${BASE}/sitemap.xml
`,
);
write(".nojekyll", "");
for (const [rel, csv] of dataCsvFiles()) write(rel, csv);
// Keep the content fingerprints so the next build (local or CI) keeps the same dates.
fs.writeFileSync(
  CONTENT_DATES_FILE,
  JSON.stringify(Object.fromEntries(Object.entries(contentDates).sort(([a], [b]) => a.localeCompare(b))), null, 1) + "\n",
);
write("CNAME", "thetoolhq.com\n");
/** Stable IndexNow key so Bing can be notified when URLs change. https://www.indexnow.org/documentation */
const INDEXNOW_KEY = "7f3c1a9e4b28d650c1e8a4f27b9d03c6";
write(`${INDEXNOW_KEY}.txt`, `${INDEXNOW_KEY}\n`);
write("google34da527c15058477.html", "google-site-verification: google34da527c15058477.html\n");
write(
  "yandex_26ef0f3a0c1be166.html",
  '<html>\n    <head>\n        <meta http-equiv="Content-Type" content="text/html; charset=UTF-8">\n    </head>\n    <body>Verification: 26ef0f3a0c1be166</body>\n</html>\n',
);

write(
  "manifest.webmanifest",
  JSON.stringify(
    {
      name: "ToolHQ — Free Online Calculators",
      short_name: "ToolHQ",
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#ffffff",
      theme_color: "#0f766e",
      description: "Free calculators and everyday tools that run in your browser. No signup.",
      icons: [
        { src: "/assets/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
        { src: "/assets/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
        { src: "/assets/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        { src: "/assets/favicon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      ],
    },
    null,
    2,
  ) + "\n",
);

write(
  "sw.js",
  `// Pages: network first, cached copy only when offline.
// Assets (css, js, icons): served from cache for speed, refreshed in the
// background every time, so a deploy reaches returning visitors on their next view.
const CACHE="toolhq-shell-v2";
const PRECACHE=["/","/assets/site.css","/assets/site-ui.js","/assets/india-tax.js","/income-tax-calculator/","/emi-calculator/","/gst-calculator/"];
self.addEventListener("install",(e)=>{ e.waitUntil(caches.open(CACHE).then((c)=>c.addAll(PRECACHE)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",(e)=>{ e.waitUntil(caches.keys().then((keys)=>Promise.all(keys.filter((k)=>k!==CACHE).map((k)=>caches.delete(k)))).then(()=>self.clients.claim())); });
const store=(req,res)=>{ if(res&&res.ok&&res.type==="basic"){ const copy=res.clone(); caches.open(CACHE).then((c)=>c.put(req,copy)); } return res; };
self.addEventListener("fetch",(e)=>{
  if(e.request.method!=="GET") return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin) return;
  const asset=/\\.(css|js|webmanifest|svg|png|ico)$/.test(url.pathname);
  if(asset){
    e.respondWith(caches.match(e.request).then((hit)=>{ const net=fetch(e.request).then((res)=>store(e.request,res)); if(hit){ e.waitUntil(net.catch(()=>{})); return hit; } return net; }));
    return;
  }
  if(e.request.mode==="navigate"&&PRECACHE.includes(url.pathname)){
    e.respondWith(fetch(e.request).then((res)=>store(e.request,res)).catch(()=>caches.match(e.request)));
  }
});
`,
);

try {
  const brief = await buildBriefFeedsJson();
  write("assets/brief-feeds.json", `${JSON.stringify(brief, null, 2)}\n`);
  console.log(
    "Brief feeds:",
    Object.entries(brief.feeds)
      .map(([k, v]) => `${k}=${v.length}`)
      .join(", "),
  );
} catch (e) {
  console.warn("Brief feeds: fetch failed (keeping existing assets/brief-feeds.json if present):", e.message);
}

{
  const seo = finalizeSeo({
    root: ROOT,
    base: BASE,
    htmlFiles: writtenHtml,
    sitemapFiles: fs.readdirSync(ROOT).filter((f) => /^sitemap.*\.xml$/.test(f)),
  });
  console.log(
    `SEO finalize: ${seo.linksFixed} links repointed, ${seo.hreflangRemoved} hreflang alternates dropped,`,
    `${seo.sitemapUrlsDropped} sitemap URLs dropped, ${seo.filesChanged} files changed`,
  );
  if (seo.linksStillBroken.size) {
    console.warn("SEO finalize: internal links that still 404:", [...seo.linksStillBroken].slice(0, 20));
  }
}

/* English-only pages (exam photo resizers, salary pages, the blog, Y-Chat…) have no /hi/…, /zh/… copy.
   Search engines still try those locale URLs (old hreflang, guessed links) and log 404s, so each missing
   locale path gets a noindex redirect stub to the English page. Written after finalizeSeo: never in sitemaps. */
if (process.env.SKIP_LOCALES !== "1") {
  const enDirs = fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith(".") && !PREFIX_LOCALES.includes(d.name))
    .map((d) => d.name)
    .filter((name) => fs.existsSync(path.join(ROOT, name, "index.html")));
  let stubs = 0;
  for (const code of PREFIX_LOCALES) {
    for (const name of enDirs) {
      if (fs.existsSync(path.join(ROOT, code, name, "index.html"))) continue;
      write(`${code}/${name}/index.html`, redirectPage(name === "tools" ? "/" : `/${name}/`));
      stubs += 1;
    }
  }
  console.log(`Locale fallbacks: ${stubs} redirect stubs to English-only pages`);
}

console.log("Built", tools.length, "tools,", guides.length, "guides,", micrositeUrls.length, "microsites");
