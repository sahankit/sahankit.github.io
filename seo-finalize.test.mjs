import assert from "assert/strict";
import fs from "fs";
import os from "os";
import path from "path";
import { finalizeSeo, servedFile, fallbackHref } from "./seo-finalize.mjs";

const BASE = "https://thetoolhq.com";
const root = fs.mkdtempSync(path.join(os.tmpdir(), "seo-finalize-"));
const put = (rel, html) => {
  fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
  fs.writeFileSync(path.join(root, rel), html);
};
const pageHtml = (url, { noindex = false, canonical = url, alts = [], body = "" } = {}) => `<!DOCTYPE html><html><head>
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow"}" />
<link rel="canonical" href="${BASE}${canonical}" />
${alts.map(([l, u]) => `  <link rel="alternate" hreflang="${l}" href="${BASE}${u}" />\n`).join("")}</head><body>${body}</body></html>`;

put("blog/index.html", pageHtml("/blog/"));
put("y-chat/terms.html", pageHtml("/y-chat/terms.html", { canonical: "/y-chat/terms.html" }));
put("guide/index.html", pageHtml("/guide/", { alts: [["en", "/guide/"], ["hi", "/hi/guide/"], ["de", "/de/guide/"], ["x-default", "/guide/"]] }));
put("hi/guide/index.html", pageHtml("/hi/guide/", {
  alts: [["en", "/guide/"], ["hi", "/hi/guide/"], ["de", "/de/guide/"], ["x-default", "/guide/"]],
  body: '<a href="/hi/blog/">b</a> <a href="/y-chat/terms/">t</a> <a href="/nowhere/">x</a>',
}));
put("de/guide/index.html", pageHtml("/de/guide/", { noindex: true }));
put("alias/index.html", pageHtml("/alias/", { canonical: "/guide/" }));
fs.writeFileSync(path.join(root, "sitemap.xml"), `<?xml version="1.0"?><urlset>
  <url><loc>${BASE}/guide/</loc>
    <xhtml:link rel="alternate" hreflang="hi" href="${BASE}/hi/guide/" />
    <xhtml:link rel="alternate" hreflang="de" href="${BASE}/de/guide/" />
  </url>
  <url><loc>${BASE}/de/guide/</loc></url>
  <url><loc>${BASE}/alias/</loc></url>
  <url><loc>${BASE}/gone/</loc></url>
</urlset>`);

assert.equal(servedFile(root, "/blog/"), "blog/index.html");
assert.equal(servedFile(root, "/hi/blog/"), null);
assert.equal(fallbackHref(root, "/hi/blog/#top"), "/blog/#top");
assert.equal(fallbackHref(root, "/y-chat/terms/"), "/y-chat/terms.html");

const stats = finalizeSeo({ root, base: BASE, htmlFiles: ["guide/index.html", "hi/guide/index.html"], sitemapFiles: ["sitemap.xml"] });
const hi = fs.readFileSync(path.join(root, "hi/guide/index.html"), "utf8");
assert.match(hi, /href="\/blog\/"/);
assert.match(hi, /href="\/y-chat\/terms\.html"/);
assert.match(hi, /href="\/nowhere\/"/, "unfixable links are left alone and reported");
assert.ok(stats.linksStillBroken.has("/nowhere/"));
assert.doesNotMatch(hi, /hreflang="de"/, "noindex alternates are dropped");
assert.match(hi, /hreflang="hi"/);
const sm = fs.readFileSync(path.join(root, "sitemap.xml"), "utf8");
assert.match(sm, /<loc>https:\/\/thetoolhq\.com\/guide\/<\/loc>/);
assert.doesNotMatch(sm, /\/de\/guide\//, "noindex URLs and alternates leave the sitemap");
assert.doesNotMatch(sm, /\/alias\//, "non-canonical URLs leave the sitemap");
assert.doesNotMatch(sm, /\/gone\//, "missing URLs leave the sitemap");
fs.rmSync(root, { recursive: true, force: true });
console.log("seo-finalize ok");
