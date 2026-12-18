#!/usr/bin/env node
/**
 * Functional smoke test for tool pages: loads each page in headless Chromium, fills empty text
 * fields with sample input, clicks every button in the tool panel and reports JavaScript errors,
 * missing local files and broken output (NaN, undefined, Infinity, [object Object]).
 *
 *   node smoke-tools.mjs                 # every English page with a tool panel
 *   node smoke-tools.mjs epf-calculator  # only pages whose path contains one of the arguments
 *   LOCALES=hi,de node smoke-tools.mjs   # also the given translations
 *   FILES=1 node smoke-tools.mjs         # upload tools: feed sample PDF/image/DOCX/audio files
 */
import fs from "fs";
import os from "os";
import path from "path";
import { fileURLToPath } from "url";
import { startStaticServer } from "./test-http-server.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8766);
const WORKERS = Number(process.env.WORKERS || 8);
const LOCALE_RE = /^(zh|hi|es|ar|fr|pt|ru|bn|ja|de|ko|id|tr|vi)$/;
const BAD_OUTPUT = /\bNaN\b|\bundefined\b|\bInfinity\b|\[object Object\]|\bnull\b(?! *[-–])/;
const THIRD_PARTY =
  /cookieyes\.com|googlesyndication\.com|googletagmanager\.com|google-analytics\.com|doubleclick\.net|adtrafficquality|fundingchoices/;
const SAMPLE_TEXT =
  "Hello world. This is a sample sentence for testing, with numbers 42 and 3.14.\nSecond line: user@example.com https://example.com/path?q=1\nThird line repeats Hello world.";

function toolPages() {
  const out = [];
  const visit = (dir, rel, depth) => {
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith(".") || name === "node_modules" || name === "i18n" || name === "assets") continue;
      const abs = path.join(dir, name);
      if (!fs.statSync(abs).isDirectory()) continue;
      const r = rel ? `${rel}/${name}` : name;
      const idx = path.join(abs, "index.html");
      if (fs.existsSync(idx) && /class="tool-panel"|data-tool-root|<canvas|<textarea|id="go"/.test(fs.readFileSync(idx, "utf8"))) out.push(`/${r}/`);
      if (depth < 2) visit(abs, r, depth + 1);
    }
  };
  for (const name of fs.readdirSync(ROOT)) {
    const abs = path.join(ROOT, name);
    if (!fs.statSync(abs).isDirectory() || name.startsWith(".") || name === "node_modules") continue;
    if (LOCALE_RE.test(name)) continue;
    const idx = path.join(abs, "index.html");
    if (fs.existsSync(idx) && /class="tool-panel"|data-tool-root|<textarea|id="go"/.test(fs.readFileSync(idx, "utf8"))) out.push(`/${name}/`);
    if (["guides", "y-chat", "games", "india", "finance", "dev", "design"].includes(name)) visit(abs, name, 1);
  }
  const locales = (process.env.LOCALES || "").split(",").filter(Boolean);
  const english = [...new Set(out)];
  const all = [...english];
  for (const code of locales) for (const p of english) if (fs.existsSync(path.join(ROOT, code, p, "index.html"))) all.push(`/${code}${p}`);
  const filters = process.argv.slice(2);
  return filters.length ? all.filter((p) => filters.some((f) => p.includes(f))) : all;
}

async function exercise(context, pathname) {
  const page = await context.newPage();
  const problems = [];
  page.on("pageerror", (e) => problems.push(`JS error: ${e.message.split("\n")[0]}`));
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    if (/Failed to load resource|net::ERR|favicon|CORS|Permission|NotAllowedError|NotFoundError|getUserMedia|AudioContext|clipboard/i.test(t)) return;
    problems.push(`console.error: ${t.slice(0, 160)}`);
  });
  page.on("response", (r) => {
    const u = new URL(r.url());
    if (u.host === `127.0.0.1:${PORT}` && r.status() >= 400 && !/favicon|apple-touch|\.webmanifest$/.test(u.pathname)) {
      problems.push(`missing file: ${u.pathname} (${r.status()})`);
    }
  });
  page.on("dialog", (d) => d.dismiss().catch(() => {}));
  try {
    const resp = await page.goto(`http://127.0.0.1:${PORT}${pathname}`, { waitUntil: "load", timeout: 25000 });
    if (!resp || resp.status() >= 400) return [`HTTP ${resp?.status()}`];
    await page.evaluate(() => {
      window.print = () => {};
      window.open = () => null;
    });
    await page.waitForTimeout(250);
    // Fill empty text inputs and textareas inside the tool so text tools have something to work on.
    await page.evaluate((sample) => {
      const scope = document.querySelector(".tool-panel, [data-tool-root], main") || document.body;
      for (const el of scope.querySelectorAll("textarea, input[type=text], input:not([type])")) {
        if (el.closest("header, nav, footer, form.header-search") || el.readOnly || el.disabled) continue;
        if (el.value.trim()) continue;
        if (el.id && /search|filter|find/i.test(el.id)) continue;
        el.value = el.tagName === "TEXTAREA" ? sample : el.placeholder && el.placeholder.length < 40 ? el.placeholder.replace(/^e\.g\.?\s*/i, "") : "hello world";
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }, SAMPLE_TEXT);
    // Click every visible, enabled button in the tool panel once (primary first).
    const buttons = await page.$$(
      ".tool-panel button:not([disabled]), [data-tool-root] button:not([disabled])",
    );
    const ordered = [];
    for (const b of buttons) {
      const cls = (await b.getAttribute("class")) || "";
      (cls.includes("primary") ? ordered.unshift.bind(ordered) : ordered.push.bind(ordered))(b);
    }
    for (const b of ordered.slice(0, 25)) {
      try {
        if (!(await b.isVisible())) continue;
        const label = ((await b.textContent()) || "").trim();
        if (/clear|reset|delete|remove all|stop/i.test(label)) continue;
        await b.click({ timeout: 1500, noWaitAfter: true });
        await page.waitForTimeout(60);
      } catch {
        /* element detached or covered: not a functional failure */
      }
    }
    await page.waitForTimeout(300);
    const panelText = await page.evaluate(() => {
      const panel = document.querySelector(".tool-panel, [data-tool-root]");
      if (!panel) return "";
      const clone = panel.cloneNode(true);
      clone.querySelectorAll("script, style, textarea, input, select, option, code, pre").forEach((n) => n.remove());
      return clone.innerText || clone.textContent || "";
    });
    const m = panelText.match(BAD_OUTPUT);
    if (m) {
      const i = panelText.indexOf(m[0]);
      problems.push(`bad output "${m[0]}": …${panelText.slice(Math.max(0, i - 60), i + 40).replace(/\s+/g, " ")}…`);
    }
  } catch (e) {
    problems.push(`harness: ${e.message.split("\n")[0]}`);
  } finally {
    await page.close().catch(() => {});
  }
  return [...new Set(problems)];
}

/** Builds sample upload files inside the browser (no extra npm dependencies). */
async function makeFixtures(browser, dir) {
  const page = await browser.newPage();
  await page.setContent(
    "<body style='margin:0'><div style='width:320px;height:200px;background:linear-gradient(90deg,#0a7,#fc3);font:28px sans-serif;padding:20px'>ToolHQ sample 123</div></body>",
  );
  const files = {};
  const save = (name, buf) => {
    const f = path.join(dir, name);
    fs.writeFileSync(f, buf);
    files[name] = f;
  };
  save("sample.png", await page.screenshot({ clip: { x: 0, y: 0, width: 320, height: 200 } }));
  save("sample.jpg", await page.screenshot({ type: "jpeg", clip: { x: 0, y: 0, width: 320, height: 200 } }));
  const b64 = await page.evaluate(async () => {
    const c = Object.assign(document.createElement("canvas"), { width: 120, height: 80 });
    const g = c.getContext("2d");
    g.fillStyle = "#c33";
    g.fillRect(0, 0, 120, 80);
    const webp = c.toDataURL("image/webp").split(",")[1];
    const { Document, Packer, Paragraph, TextRun } = await import("https://cdn.jsdelivr.net/npm/docx@9.5.1/+esm");
    const doc = new Document({ sections: [{ children: [new Paragraph({ children: [new TextRun("Sample Word document for ToolHQ.")] })] }] });
    const blob = await Packer.toBlob(doc);
    const docx = btoa(String.fromCharCode(...new Uint8Array(await blob.arrayBuffer())));
    return { webp, docx };
  });
  save("sample.webp", Buffer.from(b64.webp, "base64"));
  save("sample.docx", Buffer.from(b64.docx, "base64"));
  save("sample.svg", '<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><circle cx="32" cy="32" r="28" fill="#0a7"/></svg>');
  await page.setContent("<h1>Page one</h1><p>Sample PDF text.</p><div style='page-break-before:always'><h1>Page two</h1></div>");
  save("sample.pdf", await page.pdf({ format: "A4" }));
  await page.setContent("<h1>Second PDF</h1>");
  save("sample2.pdf", await page.pdf({ format: "A4" }));
  // 0.5 s of 440 Hz mono 8 kHz PCM WAV.
  const n = 4000;
  const wav = Buffer.alloc(44 + n * 2);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + n * 2, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(8000, 24);
  wav.writeUInt32LE(16000, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) wav.writeInt16LE(Math.round(8000 * Math.sin((2 * Math.PI * 440 * i) / 8000)), 44 + i * 2);
  save("sample.wav", wav);
  await page.close();
  return files;
}

function fixtureFor(accept, files, multiple) {
  const a = (accept || "").toLowerCase();
  if (a.includes("pdf")) return multiple ? [files["sample.pdf"], files["sample2.pdf"]] : [files["sample.pdf"]];
  if (a.includes("wordprocessingml") || a.includes(".docx")) return [files["sample.docx"]];
  if (a.includes("svg")) return [files["sample.svg"]];
  if (a.includes("webp")) return [files["sample.webp"]];
  if (a.includes("video") || a.includes("audio")) return [files["sample.wav"]];
  if (a.includes("jpeg") || a.includes("jpg")) return [files["sample.jpg"]];
  return multiple ? [files["sample.png"], files["sample.jpg"]] : [files["sample.png"]];
}

async function exerciseUpload(context, pathname, files) {
  const page = await context.newPage();
  const problems = [];
  let downloads = 0;
  page.on("pageerror", (e) => problems.push(`JS error: ${e.message.split("\n")[0]}`));
  page.on("console", (m) => {
    if (m.type() === "error" && !/Failed to load resource|favicon|net::ERR_ABORTED/.test(m.text())) {
      problems.push(`console.error: ${m.text().slice(0, 160)}`);
    }
  });
  page.on("download", () => downloads++);
  page.on("dialog", (d) => d.dismiss().catch(() => {}));
  const slow = /video-to-mp3|image-to-text/.test(pathname);
  try {
    await page.goto(`http://127.0.0.1:${PORT}${pathname}`, { waitUntil: "load", timeout: 25000 });
    await page.evaluate(() => {
      window.print = () => {};
      window.open = () => null;
    });
    for (const input of await page.$$("input[type=file]")) {
      const accept = await input.getAttribute("accept");
      const multiple = (await input.getAttribute("multiple")) !== null;
      await input.setInputFiles(fixtureFor(accept, files, multiple));
    }
    await page.waitForTimeout(1500);
    const buttons = await page.$$(".tool-panel button, [data-tool-root] button");
    for (const b of buttons.slice(0, 12)) {
      try {
        if (!(await b.isVisible()) || !(await b.isEnabled())) continue;
        const label = ((await b.textContent()) || "").trim();
        if (/clear|reset|remove|stop|cancel/i.test(label)) continue;
        await b.click({ timeout: 2000, noWaitAfter: true });
        await page.waitForTimeout(slow ? 1500 : 400);
      } catch {
        /* detached or covered */
      }
    }
    await page.waitForTimeout(slow ? 45000 : 7000);
    const shown = await page.evaluate(() =>
      [...document.querySelectorAll(".tool-panel .error, .tool-panel [role=status], .tool-panel [role=alert], .tool-panel .tool-feedback, .tool-panel .err")]
        .map((e) => (e.offsetParent ? e.textContent.trim() : ""))
        .filter(Boolean)
        .join(" | "),
    );
    if (/could not|couldn.t|failed|error|invalid|unsupported|not supported|cannot|unable/i.test(shown)) {
      problems.push(`shown to user: ${shown.slice(0, 200)}`);
    }
    const panel = await page.evaluate(() => (document.querySelector(".tool-panel")?.innerText || "").slice(0, 4000));
    const m = panel.match(BAD_OUTPUT);
    if (m) {
      const i = panel.indexOf(m[0]);
      problems.push(`bad output "${m[0]}": …${panel.slice(Math.max(0, i - 60), i + 40).replace(/\s+/g, " ")}…`);
    }
    if (process.env.VERBOSE) console.error(`${pathname}: downloads=${downloads} status="${shown.slice(0, 120)}"`);
  } catch (e) {
    problems.push(`harness: ${e.message.split("\n")[0]}`);
  } finally {
    await page.close().catch(() => {});
  }
  return [...new Set(problems)];
}

async function main() {
  const { chromium } = await import("playwright");
  const uploadMode = process.env.FILES === "1";
  let pages = toolPages();
  if (uploadMode) pages = pages.filter((p) => /type="file"/.test(fs.readFileSync(path.join(ROOT, p, "index.html"), "utf8")));
  const server = startStaticServer(PORT);
  await new Promise((r) => server.once("listening", r));
  const browser = await chromium.launch({
    headless: true,
    args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required"],
  });
  const context = await browser.newContext({ permissions: ["clipboard-read", "clipboard-write"], acceptDownloads: true });
  await context.route(THIRD_PARTY, (r) => r.abort());
  // Fixed folder, overwritten on each run.
  const fixtureDir = path.join(os.tmpdir(), "toolhq-smoke-fixtures");
  fs.mkdirSync(fixtureDir, { recursive: true });
  const files = uploadMode ? await makeFixtures(browser, fixtureDir) : null;
  const workers = uploadMode ? Math.min(WORKERS, 4) : WORKERS;
  const failures = new Map();
  let next = 0;
  let done = 0;
  await Promise.all(
    Array.from({ length: workers }, async () => {
      while (next < pages.length) {
        const p = pages[next++];
        const problems = uploadMode ? await exerciseUpload(context, p, files) : await exercise(context, p);
        if (problems.length) failures.set(p, problems);
        if (++done % 100 === 0) console.error(`  ${done}/${pages.length}`);
      }
    }),
  );
  await browser.close();
  server.close();
  for (const [p, probs] of [...failures].sort()) console.log(`${p}\n  ${probs.join("\n  ")}`);
  console.log(`\nTool smoke: ${pages.length} pages, ${failures.size} with problems`);
  process.exit(failures.size ? 1 : 0);
}

main();
