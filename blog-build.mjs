import fs from "fs";
import path from "path";

const TOOLS_DIR = path.join(process.cwd(), "content", "blog");
const CHAT_DIR = path.join(process.cwd(), "content", "y-chat-blog");

const TOOLS_TOPICS = new Set([
  "tools",
  "finance",
  "writing",
  "seo",
  "developer",
  "pdf",
]);

/** Load Markdown posts from a directory with a URL path prefix. */
function loadPostsFromDir(dir, { pathPrefix, defaultTopic, allowedTopics }) {
  if (!fs.existsSync(dir)) return [];
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !/^readme\.md$/i.test(f))
    .sort();
  const posts = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const { meta, body } = parseFrontmatter(raw);
    const title = String(meta.title || "").trim();
    if (!title) continue;
    const slug = String(meta.slug || file.replace(/\.md$/, "")).trim();
    if (!slug) continue;
    const topic = String(meta.topic || defaultTopic).trim().toLowerCase();
    if (!allowedTopics.has(topic)) continue;
    const description = String(meta.description || title).trim();
    const date = String(meta.date || "").trim();
    const tags = Array.isArray(meta.tags)
      ? meta.tags.map(String)
      : String(meta.tags || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
    const ctaHref = String(meta.ctaHref || "").trim();
    const ctaLabel = String(meta.ctaLabel || "").trim();
    const base = pathPrefix.endsWith("/") ? pathPrefix : `${pathPrefix}/`;
    posts.push({
      slug,
      title,
      description,
      date,
      tags,
      topic,
      ctaHref,
      ctaLabel,
      path: `${base}${slug}/`,
      html: mdToHtml(body),
      source: file,
    });
  }
  posts.sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return posts;
}

/** ToolHQ blog posts (finance, writing, developer, …). */
export function loadBlogPosts() {
  return loadPostsFromDir(TOOLS_DIR, {
    pathPrefix: "/blog/",
    defaultTopic: "tools",
    allowedTopics: TOOLS_TOPICS,
  });
}

/** Y-Chat / chat-rooms blog posts. */
export function loadChatBlogPosts() {
  return loadPostsFromDir(CHAT_DIR, {
    pathPrefix: "/y-chat/blog/",
    defaultTopic: "chat",
    allowedTopics: new Set(["chat"]),
  });
}

function parseFrontmatter(raw) {
  if (!raw.startsWith("---")) return { meta: {}, body: raw };
  const end = raw.indexOf("\n---", 3);
  if (end === -1) return { meta: {}, body: raw };
  const fm = raw.slice(3, end).trim();
  const body = raw.slice(end + 4).replace(/^\s+/, "");
  const meta = {};
  for (const line of fm.split("\n")) {
    const m = /^([A-Za-z0-9_-]+):\s*(.*)$/.exec(line.trim());
    if (!m) continue;
    const key = m[1];
    let val = m[2].trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (val.startsWith("[") && val.endsWith("]")) {
      meta[key] = val
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    } else {
      meta[key] = val;
    }
  }
  return { meta, body };
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function inline(s) {
  let out = escapeHtml(s);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  return out;
}

/** Enough Markdown for blog posts: headings, lists, tables, paragraphs, hr, fences. */
export function mdToHtml(md) {
  const lines = String(md).replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let i = 0;
  let para = [];
  let listType = null;
  let listItems = [];
  let inFence = false;
  let fenceLang = "";
  let fenceLines = [];
  let tableRows = [];

  const flushPara = () => {
    if (!para.length) return;
    html.push(`<p>${inline(para.join(" "))}</p>`);
    para = [];
  };
  const flushList = () => {
    if (!listType) return;
    const tag = listType;
    html.push(
      `<${tag}>${listItems.map((li) => `<li>${inline(li)}</li>`).join("")}</${tag}>`,
    );
    listType = null;
    listItems = [];
  };
  const flushTable = () => {
    if (!tableRows.length) return;
    const [head, ...rest] = tableRows;
    const splitCells = (row) =>
      row
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((c) => c.trim());
    const th = splitCells(head).map((c) => `<th>${inline(c)}</th>`).join("");
    const body = rest
      .filter((r) => !/^\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)+\|?$/.test(r))
      .map((r) => `<tr>${splitCells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`)
      .join("");
    html.push(`<table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table>`);
    tableRows = [];
  };

  while (i < lines.length) {
    const line = lines[i];
    if (inFence) {
      if (line.startsWith("```")) {
        html.push(
          `<pre><code${fenceLang ? ` class="language-${escapeHtml(fenceLang)}"` : ""}>${escapeHtml(fenceLines.join("\n"))}</code></pre>`,
        );
        inFence = false;
        fenceLang = "";
        fenceLines = [];
      } else {
        fenceLines.push(line);
      }
      i += 1;
      continue;
    }
    if (line.startsWith("```")) {
      flushPara();
      flushList();
      flushTable();
      inFence = true;
      fenceLang = line.slice(3).trim();
      i += 1;
      continue;
    }
    if (/^\|/.test(line) && line.includes("|", 1)) {
      flushPara();
      flushList();
      tableRows.push(line);
      i += 1;
      continue;
    }
    if (tableRows.length) flushTable();

    if (/^---+$/.test(line.trim())) {
      flushPara();
      flushList();
      html.push("<hr />");
      i += 1;
      continue;
    }
    const hm = /^(#{1,3})\s+(.+)$/.exec(line);
    if (hm) {
      flushPara();
      flushList();
      const level = hm[1].length;
      html.push(`<h${level}>${inline(hm[2].trim())}</h${level}>`);
      i += 1;
      continue;
    }
    const ul = /^[-*]\s+(.+)$/.exec(line);
    if (ul) {
      flushPara();
      if (listType && listType !== "ul") flushList();
      listType = "ul";
      listItems.push(ul[1]);
      i += 1;
      continue;
    }
    const ol = /^\d+\.\s+(.+)$/.exec(line);
    if (ol) {
      flushPara();
      if (listType && listType !== "ol") flushList();
      listType = "ol";
      listItems.push(ol[1]);
      i += 1;
      continue;
    }
    if (listType && line.trim() === "") {
      flushList();
      i += 1;
      continue;
    }
    if (line.trim() === "") {
      flushPara();
      i += 1;
      continue;
    }
    if (listType) flushList();
    para.push(line.trim());
    i += 1;
  }
  flushPara();
  flushList();
  flushTable();
  return html.join("\n");
}
