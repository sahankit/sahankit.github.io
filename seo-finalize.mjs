/**
 * Last build step: make the written site agree with itself, the way a crawler sees it.
 *
 * Generators run in an order where a page can link to (or name as an hreflang alternate) a
 * page that is never written, or is written noindex. This pass runs after every file exists:
 *  - internal links to missing URLs fall back to the page that does exist
 *    (/hi/blog/ → /blog/, /y-chat/terms/ → /y-chat/terms.html), so crawlers stop finding 404s;
 *  - hreflang alternates may only name indexable, self-canonical pages;
 *  - sitemaps may only list indexable, self-canonical pages (and alternates of the same kind).
 */
import fs from "fs";
import path from "path";

const LOCALE_PREFIX = /^\/(zh|hi|es|ar|fr|pt|ru|bn|ja|de|ko|id|tr|vi)(\/.*)$/;

/** Path of the file GitHub Pages serves for a URL path, or null when it would 404. */
export function servedFile(root, urlPath) {
  let p;
  try {
    p = decodeURIComponent(String(urlPath).split("#")[0].split("?")[0]);
  } catch {
    return null;
  }
  if (!p.startsWith("/") || p.startsWith("//")) return null;
  const rel = p.slice(1);
  const abs = path.join(root, rel);
  const isFile = (f) => {
    try {
      return fs.statSync(f).isFile();
    } catch {
      return false;
    }
  };
  if (p.endsWith("/")) return isFile(path.join(abs, "index.html")) ? path.join(rel, "index.html") : null;
  if (isFile(abs)) return rel;
  if (isFile(`${abs}.html`)) return `${rel}.html`;
  if (isFile(path.join(abs, "index.html"))) return path.join(rel, "index.html");
  return null;
}

/** For a URL that would 404, the nearest URL that is served, or null. */
export function fallbackHref(root, href) {
  const cut = href.search(/[?#]/);
  const p = cut >= 0 ? href.slice(0, cut) : href;
  const suffix = cut >= 0 ? href.slice(cut) : "";
  const candidates = [];
  const m = LOCALE_PREFIX.exec(p);
  if (m) candidates.push(m[2]); // translated copy missing: use the English page
  if (p.endsWith("/") && p.length > 1) candidates.push(`${p.slice(0, -1)}.html`); // static .html page
  if (m && p.endsWith("/")) candidates.push(`${m[2].slice(0, -1)}.html`);
  for (const c of candidates) if (servedFile(root, c)) return `${c}${suffix}`;
  return null;
}

export function finalizeSeo({ root, base, htmlFiles, sitemapFiles }) {
  const stateCache = new Map();
  /** Is the page at this URL one a search engine may index under this exact URL? */
  const indexableUrl = (url) => {
    const urlPath = url.startsWith(base) ? url.slice(base.length) || "/" : url;
    if (stateCache.has(urlPath)) return stateCache.get(urlPath);
    let ok = false;
    const rel = servedFile(root, urlPath);
    if (rel && rel.endsWith(".html")) {
      const head = fs.readFileSync(path.join(root, rel), "utf8").split(/<\/head>/i)[0];
      const robots = (head.match(/<meta name="robots" content="([^"]*)"/i) || [])[1] || "";
      const canon = (head.match(/<link rel="canonical" href="([^"]*)"/i) || [])[1];
      ok =
        !/noindex/i.test(robots) &&
        !/http-equiv="refresh"/i.test(head) &&
        (!canon || canon === `${base}${urlPath}` || canon === urlPath);
    }
    stateCache.set(urlPath, ok);
    return ok;
  };

  const stats = { linksFixed: 0, linksStillBroken: new Map(), hreflangRemoved: 0, filesChanged: 0, sitemapUrlsDropped: 0 };

  const fixHref = (href) => {
    const local = href.startsWith(base) ? href.slice(base.length) || "/" : href;
    if (!local.startsWith("/") || local.startsWith("//")) return href;
    if (servedFile(root, local)) return href;
    const fb = fallbackHref(root, local);
    if (fb) {
      stats.linksFixed++;
      return href.startsWith(base) ? `${base}${fb}` : fb;
    }
    stats.linksStillBroken.set(local, (stats.linksStillBroken.get(local) || 0) + 1);
    return href;
  };

  for (const rel of htmlFiles) {
    const file = path.join(root, rel);
    const html = fs.readFileSync(file, "utf8");
    let out = html.replace(/<link rel="alternate" hreflang="[^"]*" href="([^"]*)" \/>\n?/g, (tag, href) => {
      if (indexableUrl(href)) return tag;
      stats.hreflangRemoved++;
      return "";
    });
    // A cluster that only names this page is noise: drop it.
    const alts = out.match(/<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>/g) || [];
    if (alts.length && new Set(alts.map((a) => a.match(/href="([^"]*)"/)[1])).size < 2) {
      out = out.replace(/[ \t]*<link rel="alternate" hreflang="[^"]*" href="[^"]*" \/>\n?/g, "");
    }
    out = out.replace(/(<(?:a|link)\s[^>]*?\bhref=")([^"]+)(")/gi, (full, pre, href, post) => {
      if (/^<link\b/i.test(pre) && !/rel="alternate"/i.test(full)) return full; // stylesheets etc.
      const fixed = fixHref(href);
      return fixed === href ? full : `${pre}${fixed}${post}`;
    });
    if (out !== html) {
      fs.writeFileSync(file, out);
      stats.filesChanged++;
    }
  }

  for (const name of sitemapFiles) {
    const file = path.join(root, name);
    if (!fs.existsSync(file)) continue;
    const xml = fs.readFileSync(file, "utf8");
    if (!xml.includes("<urlset")) continue;
    const out = xml.replace(/[ \t]*<url>[\s\S]*?<\/url>\n?/g, (block) => {
      const loc = (block.match(/<loc>([^<]+)<\/loc>/) || [])[1];
      if (!loc || !indexableUrl(loc)) {
        stats.sitemapUrlsDropped++;
        return "";
      }
      const kept = block.replace(/[ \t]*<xhtml:link rel="alternate" hreflang="[^"]*" href="([^"]*)" \/>\n?/g, (tag, href) =>
        indexableUrl(href) ? tag : "",
      );
      const n = (kept.match(/<xhtml:link /g) || []).length;
      // Same rule as the page head: one alternate alone is not a cluster.
      return n < 2 ? kept.replace(/[ \t]*<xhtml:link [^>]*\/>\n?/g, "") : kept;
    });
    if (out !== xml) fs.writeFileSync(file, out);
  }

  return stats;
}
