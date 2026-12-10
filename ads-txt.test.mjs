/** AdSense crawler contract: /ads.txt must be a plain-text IAB record. */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const EXPECTED = "google.com, pub-5596933121293455, DIRECT, f08c47fec0942fa0";

let failed = 0;

const adsPath = path.join(ROOT, "ads.txt");
if (!fs.existsSync(adsPath)) {
  console.error("ads.txt is missing at site root");
  failed++;
} else {
  const body = fs.readFileSync(adsPath, "utf8").replace(/^\uFEFF/, "").trim();
  if (body !== EXPECTED) {
    console.error("ads.txt body mismatch:", JSON.stringify(body));
    failed++;
  }
}

const robots = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
if (!/^Allow: \/ads\.txt$/m.test(robots)) {
  console.error("robots.txt must explicitly Allow: /ads.txt");
  failed++;
}

if (failed) process.exit(1);
console.log("ads-txt: publisher line and robots Allow OK");
