#!/usr/bin/env node
/**
 * Tell IndexNow search engines (Bing, which also feeds ChatGPT search, Copilot and
 * DuckDuckGo; Yandex; Naver; Seznam) which pages changed in a deploy.
 *
 *   node indexnow-submit.mjs prepare _site list.json   before the deploy: writes
 *     _site/page-fingerprints.json (a hash of each sitemap page's title, description and
 *     main text), compares it with the live copy and saves the changed URLs in list.json
 *   node indexnow-submit.mjs submit list.json          after the deploy: sends that list
 *
 * Every deploy runs "prepare", so the live fingerprints always match the live site.
 * pages.yml runs "submit" on pushes only, not on the scheduled rebuilds.
 * https://www.indexnow.org/documentation
 */
import crypto from "crypto";
import fs from "fs";
import path from "path";

const SITE = "https://thetoolhq.com";
const KEY = "7f3c1a9e4b28d650c1e8a4f27b9d03c6";
const FINGERPRINTS = "page-fingerprints.json";

function fingerprint(html) {
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "";
  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || "";
  const main = html.match(/<main[\s\S]*<\/main>/i)?.[0] || html.match(/<body[\s\S]*<\/body>/i)?.[0] || html;
  const text = main
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return crypto.createHash("sha256").update([title, description, text].join("\n")).digest("hex").slice(0, 12);
}

/** The built file for a site path: /x/ is x/index.html or x.html. */
function fileFor(dir, urlPath) {
  const rel = decodeURIComponent(urlPath).replace(/^\//, "");
  const candidates = rel === "" || rel.endsWith("/") ? [`${rel}index.html`, `${rel.slice(0, -1)}.html`] : [rel];
  return candidates.map((c) => path.join(dir, c)).find((f) => fs.existsSync(f) && fs.statSync(f).isFile());
}

async function prepare(dir, listFile) {
  const files = fs.readdirSync(dir).filter((f) => /^sitemap-.+\.xml$/.test(f) && f !== "sitemap-index.xml");
  const lastmod = new Map();
  for (const f of files) {
    for (const [, entry] of fs.readFileSync(path.join(dir, f), "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = entry.match(/<loc>([^<]+)<\/loc>/)?.[1].trim();
      if (loc?.startsWith(SITE + "/")) lastmod.set(loc.slice(SITE.length), entry.match(/<lastmod>([^<]+)/)?.[1] || "");
    }
  }

  const now = {};
  const missing = [];
  for (const p of [...lastmod.keys()].sort()) {
    const file = fileFor(dir, p);
    if (file) now[p] = fingerprint(fs.readFileSync(file, "utf8"));
    else missing.push(p);
  }
  fs.writeFileSync(path.join(dir, FINGERPRINTS), JSON.stringify(now, null, 0) + "\n");
  if (missing.length) console.log(`No built file for ${missing.length} sitemap pages, e.g. ${missing.slice(0, 5).join(" ")}`);

  let before = null;
  try {
    const res = await fetch(`${process.env.INDEXNOW_LIVE || SITE}/${FINGERPRINTS}`, { cache: "no-store", signal: AbortSignal.timeout(20000) });
    if (res.ok) before = await res.json();
    else console.log(`Live fingerprints: HTTP ${res.status}`);
  } catch (e) {
    console.log(`Live fingerprints: ${e.message}`);
  }

  let changed;
  if (before) {
    const updated = Object.keys(now).filter((p) => before[p] !== now[p]);
    const removed = Object.keys(before).filter((p) => !lastmod.has(p));
    changed = [...updated, ...removed];
    console.log(`${updated.length} new or changed pages, ${removed.length} removed, of ${Object.keys(now).length}`);
  } else {
    // Nothing to compare with (first run, or the live file could not be read): use the sitemap dates.
    const since = new Date(Date.now() - 864e5).toISOString().slice(0, 10);
    changed = Object.keys(now).filter((p) => lastmod.get(p) >= since);
    console.log(`No live fingerprints; ${changed.length} pages dated ${since} or later`);
  }
  fs.writeFileSync(listFile, JSON.stringify(changed.map((p) => SITE + p)));
}

async function submit(listFile) {
  const urls = JSON.parse(fs.readFileSync(listFile, "utf8"));
  if (!urls.length) return console.log("IndexNow: no changed pages, nothing to send");
  for (let i = 0; i < urls.length; i += 10000) {
    const urlList = urls.slice(i, i + 10000);
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host: "thetoolhq.com", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: ${urlList.length} URLs -> HTTP ${res.status}`);
    if (res.status >= 400) process.exitCode = 1;
  }
}

const [mode, ...args] = process.argv.slice(2);
if (mode === "prepare" && args.length === 2) await prepare(...args);
else if (mode === "submit" && args.length === 1) await submit(...args);
else {
  console.error("Usage: indexnow-submit.mjs prepare <site dir> <list file> | submit <list file>");
  process.exit(1);
}
