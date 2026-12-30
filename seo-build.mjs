/** SEO helpers used by build-site.mjs (meta escaping, canonicals, JSON-LD). */

import { workflowRelatedFor } from "./seo-workflows.mjs";
import { toolGuideLinks, validatorRefSection } from "./seo-tool-guides.mjs";
import { allowGenericSeoBoilerplate } from "./seo-index-policy.mjs";

export const OG_IMAGE = "/assets/og.png";
/** Site brand shown in header, meta, and JSON-LD. Matches thetoolhq.com. */
export const SITE_NAME = "ToolHQ";

/** Legal / publisher attribution (footer, about, schema.org). */
export const SITE_PUBLISHER = {
  /** Public-facing product name (YMYL / AdSense). */
  brand: "ToolHQ",
  founder: "Ankit Kumar Sah",
  /** Personal brand; always pair with founder name, never use alone. */
  persona: "Useless Engineer",
  company: "Sah Technologies",
  locality: "Bangalore",
  country: "IN",
  contactEmail: "ankitkumarsah88@gmail.com",
};

export function siteOwnerLine() {
  const { founder, company, locality, contactEmail } = SITE_PUBLISHER;
  return `${founder} · ${company} · ${locality} · ${contactEmail}`;
}

export function escapeMeta(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Preferred canonical URL for a generated file path. */
export function canonicalFromFile(file) {
  const slug = file.replace(/\.html$/, "");
  return `/${slug}/`;
}

/** Consistent `<title>` / OG title: one brand suffix, matching the domain. */
export function formatDocumentTitle(raw) {
  let t = String(raw ?? "").trim();
  if (!t) return SITE_NAME;
  t = t.replace(/\s*[|—–-]\s*Tools\s*$/i, "").trim();
  if (new RegExp(`\\|\\s*${SITE_NAME}\\s*$`, "i").test(t)) return t;
  return `${t} | ${SITE_NAME}`;
}

/** Longest <title> kept whole; Google cuts titles off at roughly 600px (~60-65 characters). */
export const TITLE_MAX = 65;
const TITLE_CUTS = [" — ", " – ", " - ", ": ", " (", ", ", " · "];

/**
 * The document title as shown in search results: drop the brand suffix first, then trailing
 * clauses (", Mortgage", " — Annual Pay"), so the keyword-bearing start survives intact.
 */
export function fitDocumentTitle(title, max = TITLE_MAX) {
  const t = String(title ?? "").trim();
  if (t.length <= max) return t;
  const suffix = ` | ${SITE_NAME}`;
  let core = t.endsWith(suffix) ? t.slice(0, -suffix.length).trim() : t;
  while (core.length > max) {
    const idx = Math.max(...TITLE_CUTS.map((sep) => core.lastIndexOf(sep)));
    if (idx < 15) break;
    core = core.slice(0, idx).replace(/[\s,;:—–-]+$/, "").trim();
  }
  if (core.length > max) core = `${core.slice(0, max - 1).replace(/\s+\S*$/, "")}…`;
  return core.length + suffix.length <= max ? `${core}${suffix}` : core;
}

/** Longest meta description kept whole; Google shows roughly 155-160 characters. */
export const DESC_MAX = 160;

/** Trim a meta description to DESC_MAX, preferring a full sentence (., ।, 。, !, ?) over a cut word. */
export function fitMetaDescription(desc, max = DESC_MAX) {
  const d = String(desc ?? "").replace(/\s+/g, " ").trim();
  if (d.length <= max) return d;
  const head = d.slice(0, max);
  const sentenceEnd = Math.max(...[". ", "। ", "。", "! ", "? "].map((p) => head.lastIndexOf(p)));
  if (sentenceEnd >= 70) return head.slice(0, sentenceEnd + 1).trim();
  return `${head.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,;:—–-]+$/, "")}…`;
}

export function webSiteLd(base, { homePath = "/", description } = {}) {
  const home = homePath.endsWith("/") ? homePath : `${homePath}/`;
  return {
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: SITE_NAME,
    url: `${base}${home}`,
    ...(description ? { description } : { description: "Free online calculators, India finance tools, developer utilities, and browser-based text tools." }),
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${base}${home}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    publisher: {
      "@type": "Organization",
      name: SITE_PUBLISHER.company,
      alternateName: ["The Tool HQ", SITE_NAME],
      url: `${base}/`,
      email: SITE_PUBLISHER.contactEmail,
      logo: {
        "@type": "ImageObject",
        url: `${base}/assets/apple-touch-icon.png`,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_PUBLISHER.locality,
        addressCountry: SITE_PUBLISHER.country,
      },
      founder: {
        "@type": "Person",
        name: SITE_PUBLISHER.founder,
        alternateName: SITE_PUBLISHER.persona,
      },
      contactPoint: {
        "@type": "ContactPoint",
        email: SITE_PUBLISHER.contactEmail,
        contactType: "customer support",
        url: `${base}/contact/`,
      },
    },
  };
}

export function breadcrumbLd(crumbs, base, pageUrl) {
  if (!crumbs?.length) return null;
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => {
      const isLast = i === crumbs.length - 1;
      const entry = {
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
      };
      if (!isLast && c.url) entry.item = `${base}${c.url}`;
      else if (isLast && pageUrl) entry.item = `${base}${pageUrl}`;
      return entry;
    }),
  };
}

export function webPageNode(title, desc, canonicalPath, base, inLanguage = "en") {
  return {
    "@type": "WebPage",
    "@id": `${base}${canonicalPath}#webpage`,
    name: title,
    description: desc,
    url: `${base}${canonicalPath}`,
    inLanguage,
    isPartOf: { "@id": `${base}/#website` },
  };
}

/** Tool name for mid-sentence use: "Word counter" → "word counter", but "EMI calculator" / "PDF to Word" keep their casing. */
const PROPER_FIRST_WORD =
  /^(?:Africa|Australia|Bahrain|Canada|Egypt|France|Germany|Ghana|India|Ireland|Kenya|Netherlands|Nigeria|Oman|Philippines|Qatar|Saudi|South Africa|Spain|Aadhaar|Amazon|Discord|Etsy|Facebook|Instagram|Levenshtein|Luhn|Morse|Ohm's|Open Graph|Pinterest|Reddit|Roman|Roth|Social Security|Sukanya|Post Office|Telegram|Unicode|Mbps|Nano ID|Pag-IBIG|Flesch)\b/;

export function inSentence(name) {
  const s = String(name ?? "");
  if (PROPER_FIRST_WORD.test(s) || /^[A-Z][a-z]+[A-Z]/.test(s)) return s;
  return /^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s;
}

/** Default on-page SEO when a tool has no entry in pageSeo. */
export function fallbackToolSeo(tool) {
  const name = tool.card;
  const key = name.toLowerCase();
  const generic = allowGenericSeoBoilerplate(tool);
  return {
    keywords: `${key}, free ${key} online, ${key} calculator, ${SITE_NAME}`,
    sections: [
      {
        h2: `How to use the ${inSentence(name)}`,
        paragraphs: generic
          ? [tool.desc, "Everything runs in your browser—no signup and no install."]
          : [tool.desc].filter(Boolean),
      },
    ],
    faqs: generic
      ? [
          {
            q: `Is this ${inSentence(name)} free?`,
            a: "Yes. These tools are free to use in the browser.",
          },
          {
            q: "Is my data uploaded?",
            a: "For most tools, input stays on your device. Domain age lookup calls public RDAP; see each tool page for details.",
          },
        ]
      : [],
    related: [{ href: "/", label: "All tools" }],
  };
}

export function fallbackGuideSeo(guide) {
  const short = guide.title.split("—")[0].trim();
  return {
    keywords: `${short}, free online guide, ${SITE_NAME}`,
    sections: [
      {
        h2: "Guide overview",
        paragraphs: [guide.desc],
      },
    ],
    faqs: [],
    related: [{ href: "/", label: "Tools home" }],
  };
}

/** Meta description tuned for search snippets (~120–160 chars). */
export function buildMetaDescription(raw, label = "tool") {
  let d = String(raw ?? "").trim();
  const name = String(label ?? "tool").trim();
  if (!d) d = `Free online ${name}.`;
  if (d.length < 110) {
    if (!d.endsWith(".")) d += ".";
    const offer = `Free ${inSentence(name.replace(/^free\s+/i, ""))} in your browser`;
    const extra = [` ${offer}—no signup or install.`, ` ${offer}.`].find((x) => d.length + x.length <= 165);
    if (extra) d += extra;
  }
  if (d.length > 165) {
    d = d.slice(0, 162).replace(/\s+\S*$/, "") + "…";
  }
  return d;
}

function normalizeHref(href) {
  if (!href || href.startsWith("http") || href.startsWith("#")) return href;
  if (href.endsWith(".html")) return canonicalFromFile(href.replace(/^\//, ""));
  if (!href.endsWith("/") && !/\.[a-z0-9]+$/i.test(href)) return `${href}/`;
  return href;
}

function uniqueFaqs(faqs, extras) {
  const seen = new Set();
  const out = [];
  for (const f of [...(faqs || []), ...(extras || [])]) {
    if (!f?.q || seen.has(f.q)) continue;
    seen.add(f.q);
    out.push(f);
  }
  return out;
}

function defaultToolFaqs(card) {
  const name = inSentence(card);
  return [
    {
      q: `Is this ${name} free?`,
      a: `Yes. The ${name} is free to use in your browser with no account required.`,
    },
    {
      q: "Does my data leave my device?",
      a: "For most tools on this site, input stays on your device. If a tool calls a public API (for example domain age), that is noted on the page.",
    },
  ];
}

function stripTags(s) {
  return String(s ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function joinList(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** Field labels and the main action button, read from a tool's markup. */
function formSummary(body) {
  const html = String(body ?? "");
  const labels = [];
  for (const m of html.matchAll(/<label[^>]*for="[^"]+"[^>]*>([\s\S]*?)<\/label>/g)) {
    const text = stripTags(m[1]).replace(/[:：]\s*$/, "");
    if (text && text.length <= 48 && !labels.includes(text)) labels.push(text);
    if (labels.length >= 5) break;
  }
  const btn = html.match(/<button[^>]*class="primary"[^>]*>([\s\S]*?)<\/button>/);
  const action = btn ? stripTags(btn[1]) : "";
  return { labels, action: /^copy\b/i.test(action) ? "" : action };
}

function defaultHowTo(tool) {
  const name = tool.card;
  const { labels, action } = formSummary(tool.body);
  const hasFile = /type="file"/.test(tool.body || "");
  const inputText = hasFile
    ? "Choose a file from your device. It is processed locally and never uploaded to this site."
    : labels.length
      ? `Fill in ${joinList(labels.map((l) => `<em>${l}</em>`))}.`
      : tool.desc;
  const actionText = action
    ? `Press <em>${action}</em>. Results update on the page${/calculat|estimat|convert/i.test(action) ? " and recalculate as you edit values" : ""}.`
    : "The result updates on the page as you type.";
  return {
    name: `How to use the ${name}`,
    description: buildMetaDescription(tool.desc, name),
    steps: [
      { name: "Enter your details", text: inputText },
      { name: "Get the result", text: actionText },
      {
        name: "Use or copy it",
        text: /localStorage\.setItem/.test(tool.body || "")
          ? "This page keeps your entries or best score in this browser only, so they are still here next time. To remove them, delete this site's data in your browser settings."
          : "Copy or download the output. Nothing is stored—refresh the page to start over.",
      },
    ],
  };
}

function seoBodyWordCount(seo) {
  let n = 0;
  for (const s of seo.sections || []) {
    for (const p of s.paragraphs || []) n += stripTags(p).split(/\s+/).filter(Boolean).length;
    for (const li of s.list || []) n += stripTags(li).split(/\s+/).filter(Boolean).length;
  }
  for (const f of seo.faqs || []) n += stripTags(f.q).split(/\s+/).length + stripTags(f.a).split(/\s+/).length;
  return n;
}

function ensureDirectAnswer(base, tool) {
  if (base.directAnswer?.trim()) return;
  const fromSection = base.sections?.[0]?.paragraphs?.[0];
  base.directAnswer = stripTags(fromSection || tool.desc || tool.cardDesc || "");
}

function boostThinToolSeo(base, tool) {
  if (!allowGenericSeoBoilerplate(tool)) return;
  if (seoBodyWordCount(base) >= 220) return;
  const name = inSentence(tool.card);
  const hasAbout = base.sections.some((s) => /about|when to use|quick answer/i.test(s.h2 || ""));
  if (!hasAbout) {
    base.sections.push({
      h2: `When to use the ${name}`,
      paragraphs: [
        `${tool.desc} Use it when you need a fast answer without installing software or creating an account.`,
        "Everything runs locally in your browser where the tool supports it—useful for forms, invoices, study, and quick checks on the go.",
      ],
    });
  }
  const extraFaqs = [
    {
      q: `Does the ${name} work on mobile?`,
      a: "Yes. Pages are responsive and tools run in mobile browsers the same way as on desktop.",
    },
  ];
  base.faqs = uniqueFaqs(base.faqs, extraFaqs);
}

/** Fill gaps in per-tool SEO (FAQs, related links, keywords, HowTo). */
const TOPIC_STOP = new Set("calculator converter generator checker finder tool tools free online from with your into that this and the for per rate value cost total time number text calc format".split(" "));
/** Words that say what a tool is about, from its name and address. */
function topicWords(tool) {
  return new Set(
    `${tool.card} ${tool.file.replace(".html", "")}`.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !TOPIC_STOP.has(w)),
  );
}

export function enrichToolSeo(seo, tool, { allTools = [], categoryHub = {} } = {}) {
  const base = { ...(seo || fallbackToolSeo(tool)) };
  const card = tool.card;
  const key = card.toLowerCase();
  const self = canonicalFromFile(tool.file);

  if (!base.keywords?.trim()) {
    base.keywords = `${key}, free ${key} online, ${key} tool, ${SITE_NAME}`;
  }

  if (!base.howTo?.steps?.length) base.howTo = defaultHowTo(tool);

  if (!base.sections?.length) {
    const paragraphs = allowGenericSeoBoilerplate(tool)
      ? [tool.desc, "Runs in your browser—no signup and no install."]
      : [tool.desc].filter(Boolean);
    base.sections = [
      {
        h2: `About the ${inSentence(card)}`,
        paragraphs,
      },
    ];
  }
  const hasSteps = base.sections.some((s) => s.ordered || /^how to use/i.test(s.h2 || ""));
  if (!hasSteps) {
    base.sections = [
      ...base.sections,
      {
        h2: `How to use the ${inSentence(card)}`,
        ordered: true,
        list: base.howTo.steps.map((s) => `<strong>${s.name}.</strong> ${stripTags(s.text)}`),
      },
    ];
  }

  if (allowGenericSeoBoilerplate(tool)) {
    base.faqs = uniqueFaqs(base.faqs, defaultToolFaqs(card));
    if (base.faqs.length < 2) {
      base.faqs = uniqueFaqs(base.faqs, defaultToolFaqs(card));
    }
  }

  ensureDirectAnswer(base, tool);
  boostThinToolSeo(base, tool);

  const refSection = validatorRefSection[tool.file];
  if (refSection && !base.sections.some((s) => s.h2 === refSection.h2)) {
    base.sections = [refSection, ...base.sections];
  }

  const workflow = workflowRelatedFor(tool.file, self);
  const guideLinks = (toolGuideLinks[tool.file] || []).map((r) => ({
    ...r,
    href: normalizeHref(r.href),
  }));
  const related = [...workflow.links];
  const hub = categoryHub[tool.category];
  if (hub && !related.some((r) => r.href === hub.href)) related.push({ href: hub.href, label: hub.label });
  // Start after this tool and wrap round, so links spread over the category instead of
  // every page pointing at the same first few tools.
  // Tools that share a topic word come first; unrelated neighbours only fill a nearly empty list.
  const peers = allTools.filter((t) => t.category === tool.category);
  const at = peers.findIndex((t) => t.file === tool.file);
  const ring = [...peers.slice(at + 1), ...peers.slice(0, Math.max(at, 0))];
  const own = topicWords(tool);
  const shared = (t) => [...topicWords(t)].filter((w) => own.has(w)).length;
  const alike = ring.map((t) => [shared(t), t]).filter(([n]) => n > 0).sort((a, b) => b[0] - a[0]).map(([, t]) => t);
  const have = new Set([...(base.related || []), ...workflow.links, ...guideLinks].map((r) => normalizeHref(r.href))).size;
  const picks = [...alike.slice(0, 5), ...(have + alike.length < 4 ? ring.slice(0, 4) : [])];
  for (const t of picks) {
    if (t.file === tool.file) continue;
    const href = canonicalFromFile(t.file);
    if (!related.some((r) => normalizeHref(r.href) === href)) related.push({ href, label: t.card });
  }

  if (!base.related?.length) {
    base.related = [...guideLinks, ...related].slice(0, 6);
    base.relatedWorkflow = workflow.workflow;
  } else {
    const merged = [];
    const seen = new Set();
    const push = (r) => {
      const href = normalizeHref(r.href);
      if (seen.has(href) || href === self) return;
      seen.add(href);
      merged.push({ ...r, href });
    };
    for (const r of guideLinks) push(r);
    for (const r of workflow.links) push(r);
    for (const r of base.related) push(r);
    for (const r of related) {
      if (merged.length >= 6) break;
      push(r);
    }
    base.related = merged.slice(0, 6);
    base.relatedWorkflow =
      workflow.workflow || merged.some((r) => workflow.links.some((w) => w.href === r.href));
  }
  base.related = base.related.map((r) => ({ ...r, href: normalizeHref(r.href) }));

  return base;
}

/** Guides and hub pages: ensure FAQ + keywords for rich results. */
export function enrichContentSeo(seo, { title, desc, keywords, faqs = [] } = {}) {
  const base = { ...(seo || {}) };
  const short = String(title ?? "").split("—")[0].trim() || "This page";
  if (!base.keywords?.trim()) {
    base.keywords = keywords || `${short.toLowerCase()}, free online, ${SITE_NAME}`;
  }
  if (!base.sections?.length) {
    base.sections = [{ h2: "Overview", paragraphs: [desc || short] }];
  }
  const mergedFaqs = uniqueFaqs(faqs, base.faqs);
  const extras =
    mergedFaqs.length >= 2
      ? []
      : [
          { q: `Is ${short} free?`, a: "Yes. Content and tools on this site are free to use in the browser." },
          {
            q: "Do I need an account?",
            a: "No account is required for the calculators and utilities listed here.",
          },
        ];
  base.faqs = uniqueFaqs(mergedFaqs, extras);
  if (!base.related?.length) base.related = [{ href: "/", label: "All tools" }];
  base.related = base.related.map((r) => ({ ...r, href: normalizeHref(r.href) }));
  return base;
}
