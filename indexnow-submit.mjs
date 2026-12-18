#!/usr/bin/env node
/**
 * Tell IndexNow search engines (Bing, which also feeds ChatGPT search, Copilot and
 * DuckDuckGo; Yandex; Naver; Seznam) about every URL in the sitemaps after a deploy.
 * Run by .github/workflows/pages.yml on pushes only, not on the scheduled rebuilds.
 * https://www.indexnow.org/documentation
 */
import fs from "fs";
import path from "path";

const SITE = "https://thetoolhq.com";
const KEY = "7f3c1a9e4b28d650c1e8a4f27b9d03c6";
const dir = process.argv[2] || ".";

const files = fs.readdirSync(dir).filter((f) => /^sitemap-.+\.xml$/.test(f) && f !== "sitemap-index.xml");
const urls = [...new Set(files.flatMap((f) => [...fs.readFileSync(path.join(dir, f), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())))]
  .filter((u) => u.startsWith(SITE + "/"));

if (!fs.existsSync(path.join(dir, `${KEY}.txt`))) {
  console.error(`Key file ${KEY}.txt is missing; not submitting.`);
  process.exit(1);
}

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
