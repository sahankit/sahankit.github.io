#!/usr/bin/env node
/**
 * Site verification: rebuild, check every sitemap URL, validate HTML/scripts/links.
 * Run: node verify-site.mjs
 */
import fs from "fs";
import path from "path";
import vm from "vm";
import { execSync } from "child_process";
import { fileURLToPath } from "url";
import { keepTranslation } from "./seo-locale-keep.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const BASE = "https://thetoolhq.com";

const SKIP_LINK_PREFIXES = ["/y-chat/", "mailto:", "tel:", "javascript:", "#"];
const OPTIONAL_PATHS = new Set(["/y-chat/", "/sitemap.xml"]);
const LOCALE_OPTIONAL_RE = /^\/(zh|hi|es|ar|fr|pt|ru|bn|ja|de|ko|id|tr|vi)\/(y-chat\/|sitemap\.xml)/;

function urlToFile(loc) {
  let p = loc.replace(BASE, "").replace(/^\//, "");
  if (!p) return "index.html";
  if (p.endsWith("/")) return `${p}index.html`;
  if (!p.endsWith(".html")) return `${p}/index.html`;
  return p;
}

function collectInternalHrefs(html) {
  const hrefs = [];
  const re = /href=["']([^"']+)["']/gi;
  let m;
  while ((m = re.exec(html))) hrefs.push(m[1]);
  return hrefs;
}

function inlineScripts(html) {
  const scripts = [];
  const re = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    const attrs = m[1];
    if (/src\s*=/.test(attrs)) continue;
    if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) continue;
    if (/type\s*=\s*["']module["']/i.test(attrs)) continue;
    const body = m[2].trim();
    if (body) scripts.push(body);
  }
  return scripts;
}

function resolveHref(href) {
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  for (const pre of SKIP_LINK_PREFIXES) {
    if (href === pre || href.startsWith(pre)) return null;
  }
  let p = href.split("?")[0].split("#")[0];
  if (/\.(css|js|xml|svg|json|png|jpe?g|gif|webp|ico|woff2?|txt|html|webmanifest)$/i.test(p)) {
    return p.startsWith("/") ? p.slice(1) : p;
  }
  if (p.endsWith("/")) return urlToFile(BASE + p);
  if (p.endsWith(".html")) return p.slice(1);
  return urlToFile(BASE + p + "/");
}

function checkScriptSyntax(code, file) {
  try {
    new vm.Script(code, { filename: file });
    return null;
  } catch (e) {
    return e.message;
  }
}

console.log("→ node build-site.mjs");
execSync("node build-site.mjs", {
  cwd: ROOT,
  stdio: "inherit",
  env: { ...process.env, SKIP_TRANSLATE: process.env.SKIP_TRANSLATE || "1" },
});

// The build re-dates every changed tool until content-dates.json is committed, so an old file
// shows unchanged pages as updated on each new day (and announces them to search engines).
try {
  const committed = execSync("git show HEAD:content-dates.json", { cwd: ROOT, encoding: "utf8", maxBuffer: 1e8, stdio: ["ignore", "pipe", "ignore"] });
  if (committed !== fs.readFileSync(path.join(ROOT, "content-dates.json"), "utf8"))
    console.log("⚠ content-dates.json changed: commit it with this work, or unchanged pages will show a new date every day.");
} catch {
  /* not a git checkout */
}

console.log("→ node ads-txt.test.mjs");
execSync("node ads-txt.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node publisher-attribution.test.mjs");
execSync("node publisher-attribution.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node seo-index-policy.test.mjs");
execSync("node seo-index-policy.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node i18n-footer-labels.test.mjs");
execSync("node i18n-footer-labels.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node osint-username.test.mjs");
execSync("node osint-username.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node income-tax.test.mjs");
execSync("node income-tax.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node no-cost-emi.test.mjs");
execSync("node no-cost-emi.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node quiz-hourly.test.mjs");
execSync("node quiz-hourly.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node i18n-path.test.mjs");
execSync("node i18n-path.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node seo-build-fit.test.mjs");
execSync("node seo-build-fit.test.mjs", { cwd: ROOT, stdio: "inherit" });
console.log("→ node seo-finalize.test.mjs");
execSync("node seo-finalize.test.mjs", { cwd: ROOT, stdio: "inherit" });

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const errors = [];
const linkWarnings = [];
const scriptWarnings = [];
let pages = 0;
let scriptsChecked = 0;

const linkedPaths = new Set();
for (const loc of locs) {
  const rel = urlToFile(loc);
  const full = path.join(ROOT, rel);
  pages++;
  if (!fs.existsSync(full)) {
    errors.push(`Missing file for ${loc} → ${rel}`);
    continue;
  }
  const html = fs.readFileSync(full, "utf8");
  if (!html.includes("<main")) errors.push(`${rel}: missing <main>`);
  if (!html.includes("</html>")) errors.push(`${rel}: truncated HTML`);
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${rel}: empty title`);

  const isLocalePage = /^(zh|hi|es|ar|fr|pt|ru|bn|ja|de|ko|id|tr|vi)\//.test(rel);
  if (html.includes('"applicationCategory":"UtilitiesApplication"')) {
    const desc = html.match(/name="description" content="([^"]*)"/)?.[1] || "";
    if (!isLocalePage && desc.length < 70) errors.push(`${rel}: meta description too short (${desc.length} chars)`);
    if (!html.includes('name="keywords"')) errors.push(`${rel}: missing meta keywords`);
    if (!html.includes('class="page-guide"')) errors.push(`${rel}: missing on-page guide/FAQ block`);
    if (!html.includes('class="related-tools"')) errors.push(`${rel}: missing related tools section`);
    if ((html.match(/<h1[\s>]/g) || []).length !== 1) errors.push(`${rel}: expected exactly one <h1>`);
    if (html.includes("faq-item") && !html.includes("FAQPage")) {
      errors.push(`${rel}: missing FAQ JSON-LD`);
    }
    if (!html.includes("HowTo")) errors.push(`${rel}: missing HowTo JSON-LD`);
    const canon = html.match(/rel="canonical" href="([^"]*)"/)?.[1] || "";
    if (canon && !canon.endsWith("/")) errors.push(`${rel}: canonical should use trailing slash`);
    // Thin tool pages are deliberately ad-free (seo-index-policy MIN_AD_WORDS); they carry <body class="no-ads">.
    if (!/<body[^>]*class="no-ads"/.test(html)) {
      if (!html.includes("ad-slot")) errors.push(`${rel}: missing AdSense ad slot`);
      if (!html.includes("google-adsense-account")) errors.push(`${rel}: missing AdSense account meta`);
      if (!html.includes("/assets/ads.js")) errors.push(`${rel}: missing ads.js`);
      if (!html.includes("ad-slot--below")) errors.push(`${rel}: missing below-tool ad slot`);
    }
    if (!html.includes("/assets/analytics.js")) errors.push(`${rel}: missing analytics.js`);
    // The CookieYes account is gone (its script returns 403); European consent comes from AdSense's own message.
    if (html.includes("cookieyes")) errors.push(`${rel}: loads the retired CookieYes script`);
  }

  const ownPath = loc.replace(BASE, "");
  for (const m of html.matchAll(/<a\b[^>]*?href=["']([^"'#?]+)/g)) {
    const p = new URL(m[1], loc).href.replace(BASE, "");
    if (p !== ownPath) linkedPaths.add(p);
  }

  for (const href of collectInternalHrefs(html)) {
    const target = resolveHref(href);
    if (!target) continue;
    const tf = path.join(ROOT, target);
    const hrefPath = href.split("?")[0];
    if (!fs.existsSync(tf) && !OPTIONAL_PATHS.has(hrefPath) && !LOCALE_OPTIONAL_RE.test(hrefPath)) {
      linkWarnings.push(`${rel}: broken link ${href} → ${target}`);
    }
  }

  for (const code of inlineScripts(html)) {
    scriptsChecked++;
    const err = checkScriptSyntax(code, rel);
    if (err) scriptWarnings.push(`${rel}: script syntax — ${err}`);
  }
}

for (const loc of locs) {
  const p = loc.replace(BASE, "");
  if (!linkedPaths.has(p)) errors.push(`${p}: in the sitemap but no page links to it`);
}

const assetFiles = [
  "ads.txt",
  "robots.txt",
  "assets/site.css",
  "assets/ads.js",
  "assets/ads.json",
  "assets/analytics.js",
  "assets/analytics.json",
  "assets/tool-busy.js",
  "assets/brief-feeds.json",
  "assets/og.png",
  "assets/favicon.svg",
  "assets/apple-touch-icon.png",
  "favicon.ico",
];
for (const a of assetFiles) {
  if (!fs.existsSync(path.join(ROOT, a))) errors.push(`Missing asset ${a}`);
}

function pageHtml(rel) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    errors.push(`Missing ${rel}`);
    return "";
  }
  return fs.readFileSync(full, "utf8");
}
const aboutHtml = pageHtml("about/index.html");
const privacyHtml = pageHtml("privacy/index.html");
for (const [rel, html] of [
  ["about/index.html", aboutHtml],
  ["privacy/index.html", privacyHtml],
]) {
  if (!html) continue;
  if (html.includes("462")) errors.push(`${rel}: still says 462 tools`);
  if (!/[5-9]\d{2}\+/.test(html)) errors.push(`${rel}: missing current tool count (5xx+/6xx+)`);
  if (!html.includes("/guides/")) errors.push(`${rel}: missing Guides nav`);
  if (!html.includes('hreflang="en"')) errors.push(`${rel}: missing hreflang`);
  if (!html.includes("/contact/")) errors.push(`${rel}: missing Contact footer link`);
  if (!html.includes("/terms/")) errors.push(`${rel}: missing Terms footer link`);
}
for (const [rel, needle, english] of [
  ["zh/contact/index.html", "联系我们", "Contact"],
  ["hi/contact/index.html", "संपर्क", "Contact"],
  ["tr/contact/index.html", "İletişim", "Contact"],
  ["zh/terms/index.html", "使用条款", "Terms of use"],
  ["hi/terms/index.html", "उपयोग की शर्तें", "Terms of use"],
  ["tr/disclaimer/index.html", "Sorumluluk reddi", "Disclaimer"],
]) {
  const html = pageHtml(rel);
  if (!html) continue;
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] || "";
  if (!footer.includes(needle)) errors.push(`${rel}: missing localized footer label ${needle}`);
  if (footer.includes(`>${english}<`)) errors.push(`${rel}: leftover English footer label ${english}`);
}
const salaryHtml = pageHtml("salary-calculator/index.html");
if (salaryHtml.includes("fast answer without installing")) {
  errors.push("salary-calculator/index.html: shared boilerplate paragraph");
}
if (/Does my data leave my device/.test(salaryHtml)) {
  errors.push("salary-calculator/index.html: generic data FAQ");
}
const loveHtml = pageHtml("love-calculator/index.html");
if (loveHtml && !loveHtml.includes("noindex")) {
  errors.push("love-calculator/index.html: must be noindex");
}
// Only reviewed translated pages are indexed (seo-locale-keep.mjs).
for (const [rel, want] of [
  ["index.html", "index"],
  ["bmi-calculator/index.html", "index"],
  ["ru/index.html", "index"],
  ["ru/webcam-test/index.html", "index"],
  ["zh/bmi-calculator/index.html", "index"],
  ["ko/salary-calculator/index.html", "index"],
]) {
  const html = pageHtml(rel);
  if (html && !html.includes(`<meta name="robots" content="${want},`)) errors.push(`${rel}: expected ${want}`);
}
// Every indexed translated page needs a normal link from the home page of its language.
for (const f of fs.readdirSync(ROOT).filter((n) => /^sitemap-locale-[a-z]{2}\.xml$/.test(n))) {
  const code = f.slice(15, 17);
  const home = pageHtml(`${code}/index.html`);
  const missing = [...fs.readFileSync(path.join(ROOT, f), "utf8").matchAll(/<loc>https:\/\/[^/]+(\/[^<]+)<\/loc>/g)]
    .map((m) => m[1])
    .filter((p) => p !== `/${code}/` && !home.includes(`href="${p}"`));
  if (missing.length) errors.push(`${code}/index.html: no link to ${missing.length} indexed pages, e.g. ${missing[0]}`);
}
// A translated page is open to search engines only when its text has been reviewed (seo-locale-keep.mjs).
for (const code of fs.readdirSync(ROOT).filter((n) => /^sitemap-locale-[a-z]{2}\.xml$/.test(n)).map((f) => f.slice(15, 17))) {
  const listed = new Set(
    [...fs.readFileSync(path.join(ROOT, `sitemap-locale-${code}.xml`), "utf8").matchAll(/<loc>https:\/\/[^/]+\/[a-z]{2}\/([^<]*?)\/?<\/loc>/g)].map((m) => m[1]),
  );
  const walk = (dir) =>
    fs.readdirSync(path.join(ROOT, code, dir), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : e.name === "index.html" ? [dir] : []));
  let open = 0;
  for (const slug of walk("")) {
    const html = pageHtml(path.join(code, slug, "index.html"));
    const canonical = html.match(/<link rel="canonical" href="https:\/\/[^/]+\/([^"]*?)\/?"/)?.[1];
    if (canonical !== [code, slug].filter(Boolean).join("/")) {
      if (listed.has(slug)) errors.push(`${code}/${slug}: in the sitemap but its canonical is ${canonical}`);
      continue; // duplicate address that points search engines at the main page
    }
    const isOpen = html.includes('<meta name="robots" content="index,');
    if (isOpen) open++;
    if (isOpen && slug && !keepTranslation(code, `/${slug}/`)) errors.push(`${code}/${slug}: open to search engines but not on the reviewed list`);
    if (isOpen !== listed.has(slug)) errors.push(`${code}/${slug}: ${isOpen ? "open but not in the sitemap" : "in the sitemap but noindex"}`);
  }
  if (open < 30) errors.push(`${code}: only ${open} pages are open to search engines`);
}
const localeLove = pageHtml("de/love-calculator/index.html");
if (localeLove && !localeLove.includes("noindex")) {
  errors.push("de/love-calculator/index.html: noindex English tool stays noindex in translation");
}
try {
  const brief = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/brief-feeds.json"), "utf8"));
  for (const key of ["news", "sports", "business"]) {
    const n = brief.feeds?.[key]?.length ?? 0;
    if (n < 1) errors.push(`brief-feeds.json: ${key} has no items`);
  }
} catch (e) {
  errors.push(`brief-feeds.json invalid: ${e.message}`);
}

console.log("\n--- Summary ---");
console.log(`Sitemap URLs: ${pages}`);
console.log(`Inline scripts syntax-checked: ${scriptsChecked}`);

if (linkWarnings.length) {
  console.log(`\nLink warnings (${linkWarnings.length}):`);
  for (const w of linkWarnings.slice(0, 30)) console.log("  ", w);
  if (linkWarnings.length > 30) console.log(`  … and ${linkWarnings.length - 30} more`);
}

if (scriptWarnings.length) {
  console.log(`\nScript warnings (${scriptWarnings.length}):`);
  for (const w of scriptWarnings) console.log("  ", w);
}

if (errors.length) {
  console.log(`\nErrors (${errors.length}):`);
  for (const e of errors) console.log("  ", e);
  process.exit(1);
}

if (scriptWarnings.length) {
  console.log("\nFailed: inline script syntax errors.");
  process.exit(1);
}

console.log("\nAll static checks passed.");

if (process.env.SKIP_BROWSER !== "1") {
  console.log("\n→ node smoke-browser.mjs");
  try {
    execSync("node smoke-browser.mjs", { cwd: ROOT, stdio: "inherit" });
  } catch {
    process.exit(1);
  }
}

if (process.env.SKIP_VISUAL !== "1") {
  console.log("\n→ node visual-test.mjs");
  try {
    execSync("node visual-test.mjs", { cwd: ROOT, stdio: "inherit" });
  } catch {
    process.exit(1);
  }
}

if (linkWarnings.length) {
  console.log("(Some optional links were flagged—review warnings above.)");
  process.exit(linkWarnings.length > 50 ? 1 : 0);
}
