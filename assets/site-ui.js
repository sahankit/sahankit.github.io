"use strict";

/**
 * Site UX shared by every page:
 *  - tool search (home hero + header) backed by assets/tools-search.json
 *  - tool-page helpers: Enter runs the main action, live recalculation for numeric
 *    calculators, NaN/Infinity guard, copy buttons for read-only output, recent tools
 */
(function () {
  try {
    const params = new URLSearchParams(location.search);
    if (params.has("embed")) document.documentElement.classList.add("embed-mode");
    const aliases = {
      salary: ["gross", "ctc", "income", "inc"],
      ctc: ["ctc", "gross"],
      hra: ["hra"],
      target: ["kb"],
      am: ["am"],
    };
    let filled = false;
    params.forEach((val, key) => {
      if (key === "embed") return;
      const ids = aliases[key] || [key];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.type === "checkbox") el.checked = val === "1" || val === "true";
        else el.value = val;
        filled = true;
        break;
      }
    });
    if (filled) {
      const go = document.getElementById("go");
      if (go) queueMicrotask(() => go.click());
    }
  } catch (_) {}

  function goLang(href) {
    if (href) window.location.assign(href);
  }

  document.addEventListener("change", (e) => {
    const sel = e.target;
    if (sel instanceof HTMLSelectElement && sel.matches("[data-lang-select]")) goLang(sel.value);
  });

  const RECENT_KEY = "tools:recent";
  const MAX_HITS = 12;

  /* ---------- Search ---------- */

  const LOCALE_PREFIX = /^\/(zh|hi|es|ar|fr|pt|ru|bn|ja|de|ko|id|tr|vi)(?=\/|$)/;
  function currentLocale() {
    const m = location.pathname.match(LOCALE_PREFIX);
    return m ? m[1] : "en";
  }
  function searchIndexUrl() {
    const loc = currentLocale();
    return loc === "en" ? "/assets/tools-search.json" : `/assets/tools-search-${loc}.json`;
  }

  let indexPromise = null;
  function loadIndex() {
    indexPromise ??= fetch(searchIndexUrl())
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((data) =>
        data.map((item) => ({
          ...item,
          _name: normalize(item.name),
          _blob: normalize([item.name, item.desc, item.cat, item.kw].filter(Boolean).join(" ")),
        })),
      )
      .catch((err) => {
        indexPromise = null;
        throw err;
      });
    return indexPromise;
  }

  function ui(name, fallback) {
    return document.documentElement.getAttribute(`data-ui-${name}`) || fallback;
  }

  function normalize(s) {
    return String(s || "")
      .normalize("NFKD")
      .replace(/\p{M}/gu, "")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}₹%+#.\s-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function highlight(text, tokens) {
    let html = escapeHtml(text);
    if (!tokens.length) return html;
    const re = new RegExp(`(${tokens.map(escapeRe).sort((a, b) => b.length - a.length).join("|")})`, "gi");
    return html.replace(re, "<mark>$1</mark>");
  }

  function search(index, query) {
    const q = normalize(query);
    if (!q) return { hits: [], tokens: [] };
    const tokens = q.split(" ").filter(Boolean);
    const hits = [];
    for (const item of index) {
      let score = 0;
      let ok = true;
      for (const t of tokens) {
        if (item._name.includes(t)) score += item._name.split(" ").some((w) => w.startsWith(t)) ? 24 : 14;
        else if (item._blob.includes(t)) score += 6;
        else {
          ok = false;
          break;
        }
      }
      if (!ok) continue;
      if (item._name === q) score += 200;
      else if (item._name.startsWith(q)) score += 90;
      else if (item._name.includes(q)) score += 50;
      score -= item._name.length * 0.05;
      if (item.pop) score += 2 + item.pop * 0.1;
      hits.push({ item, score });
    }
    hits.sort((a, b) => b.score - a.score);
    return { hits: hits.slice(0, MAX_HITS).map((h) => h.item), tokens };
  }

  function initFinder(root) {
    const input = root.querySelector('input[type="search"]');
    const results = root.querySelector("[data-results]");
    const empty = root.querySelector("[data-empty]");
    if (!input || !results) return;

    let index = null;
    let active = -1;
    let lastHits = [];
    const listId = results.id || `${input.id || "tool-search"}-results`;
    results.id = listId;
    results.setAttribute("role", "listbox");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-controls", listId);
    input.setAttribute("aria-expanded", "false");

    function setEmpty(text) {
      if (!empty) return;
      empty.textContent = text;
      empty.hidden = !text;
    }

    function setActive(i) {
      const links = results.querySelectorAll(".search-hit");
      links.forEach((a, n) => a.setAttribute("aria-selected", n === i ? "true" : "false"));
      active = i;
      if (links[i]) {
        input.setAttribute("aria-activedescendant", links[i].id);
        links[i].scrollIntoView({ block: "nearest" });
      } else input.removeAttribute("aria-activedescendant");
    }

    function render(hits, tokens) {
      lastHits = hits;
      results.innerHTML = "";
      active = -1;
      input.removeAttribute("aria-activedescendant");
      input.setAttribute("aria-expanded", hits.length ? "true" : "false");
      const frag = document.createDocumentFragment();
      hits.forEach((item, i) => {
        const a = document.createElement("a");
        a.className = "search-hit";
        a.href = item.href;
        a.id = `${listId}-${i}`;
        a.setAttribute("role", "option");
        a.innerHTML = `<strong>${highlight(item.name, tokens)}</strong><span>${escapeHtml(item.cat ? `${item.cat} · ` : "")}${highlight(item.desc, tokens)}</span>`;
        frag.appendChild(a);
      });
      results.appendChild(frag);
    }

    const idleMsg = empty?.getAttribute("data-idle") || empty?.textContent || ui("search-type", "Type to search tools by name or topic.");
    const noneMsg = empty?.getAttribute("data-none") || ui("search-none", "No match—try GST, PDF, loan, word, image, or tax.");

    function run() {
      const q = input.value;
      if (!index) return;
      if (!normalize(q)) {
        render([], []);
        setEmpty(empty ? idleMsg : "");
        return;
      }
      const { hits, tokens } = search(index, q);
      render(hits, tokens);
      setEmpty(hits.length ? "" : noneMsg);
      if (!hits.length && !empty) {
        results.innerHTML = `<p class="search-none">${escapeHtml(noneMsg)}</p>`;
      }
    }

    function ensureIndex() {
      return loadIndex()
        .then((data) => {
          index = data;
          run();
        })
        .catch(() => setEmpty(ui("search-unavailable", "Search is unavailable right now—browse the categories below.")));
    }

    input.addEventListener("input", () => (index ? run() : ensureIndex()));
    input.addEventListener("focus", () => (index ? run() : ensureIndex()), { once: false });

    input.addEventListener("keydown", (e) => {
      const count = results.querySelectorAll(".search-hit").length;
      if (e.key === "ArrowDown" && count) {
        e.preventDefault();
        setActive((active + 1) % count);
      } else if (e.key === "ArrowUp" && count) {
        e.preventDefault();
        setActive(active <= 0 ? count - 1 : active - 1);
      } else if (e.key === "Enter") {
        const target = lastHits[active >= 0 ? active : 0];
        if (target) {
          e.preventDefault();
          location.href = target.href;
        }
      } else if (e.key === "Escape") {
        if (input.value) input.value = "";
        render([], []);
        input.blur();
      }
    });

    root.addEventListener("submit", (e) => {
      if (lastHits[0]) {
        e.preventDefault();
        location.href = lastHits[active >= 0 ? active : 0].href;
      }
    });

    if (root.matches(".header-search")) {
      document.addEventListener("click", (e) => {
        if (!root.contains(e.target)) render([], []);
      });
    }

    return { input, ensureIndex };
  }

  const finders = [...document.querySelectorAll("[data-tool-finder]")].map(initFinder).filter(Boolean);
  const heroFinder = document.getElementById("tool-finder");
  const headerToggle = document.querySelector(".header-search-toggle");
  const header = document.querySelector(".site-header");

  if (headerToggle && header) {
    headerToggle.addEventListener("click", () => {
      const open = !header.classList.contains("is-searching");
      header.classList.toggle("is-searching", open);
      headerToggle.setAttribute("aria-expanded", String(open));
      if (open) document.getElementById("header-search-input")?.focus();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
    const el = document.activeElement;
    if (el && (el.isContentEditable || /^(input|textarea|select)$/i.test(el.tagName))) return;
    const target = finders[0]?.input;
    if (!target) return;
    e.preventDefault();
    header?.classList.add("is-searching");
    target.focus();
  });

  if (heroFinder) {
    const params = new URLSearchParams(location.search);
    const qParam = params.get("q");
    const hero = finders.find((f) => heroFinder.contains(f.input));
    if (hero) {
      if (qParam) hero.input.value = qParam;
      hero.ensureIndex();
      if (qParam || location.hash === "#find-tool" || params.get("find") === "1") {
        setTimeout(() => {
          hero.input.focus({ preventScroll: true });
          heroFinder.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    }
  }

  /* ---------- Recent tools ---------- */

  function canonicalToolPath(pathname) {
    const p = String(pathname).replace(/\.html$/, "/");
    const m = p.match(LOCALE_PREFIX);
    if (!m) return p;
    const rest = p.slice(m[0].length);
    if (!rest || rest === "/") return "/";
    return rest.startsWith("/") ? rest : `/${rest}`;
  }

  function localizedToolHref(canonical) {
    const loc = currentLocale();
    if (canonical === "/") return loc === "en" ? "/" : `/${loc}/`;
    if (loc === "en") return canonical;
    return `/${loc}${canonical}`;
  }

  function readRecent() {
    try {
      const list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      return Array.isArray(list)
        ? list.filter((x) => x && typeof x.href === "string").map((x) => ({ href: canonicalToolPath(x.href), name: x.name }))
        : [];
    } catch {
      return [];
    }
  }

  const panel = document.querySelector("main .tool-panel");
  const h1 = document.querySelector("main h1");
  if (panel && h1) {
    try {
      const canon = canonicalToolPath(location.pathname);
      const list = readRecent().filter((x) => x.href !== canon);
      list.unshift({ href: canon });
      localStorage.setItem(RECENT_KEY, JSON.stringify(list.slice(0, 6)));
    } catch {
      /* storage blocked */
    }
  }

  const recentHost = document.querySelector("[data-recent-tools]");
  if (recentHost) {
    const raw = readRecent();
    if (raw.length) {
      // Defer search-index fetch until idle so it does not compete with FCP/LCP.
      const fillRecent = () => {
        loadIndex()
          .then((index) => {
            const byHref = new Map(index.map((item) => [item.href, item]));
            const chips = raw.map((x) => {
              const href = localizedToolHref(x.href);
              const item = byHref.get(href);
              const name = item?.name || x.name || x.href.replace(/^\/|\/$/g, "").split("/").pop() || x.href;
              return { href, name };
            });
            recentHost.querySelector("[data-recent-list]").innerHTML = chips
              .map((x) => `<a class="recent-chip" href="${escapeHtml(x.href)}">${escapeHtml(x.name)}</a>`)
              .join("");
            recentHost.hidden = false;
          })
          .catch(() => {
            /* index unavailable — keep section hidden */
          });
      };
      if (typeof requestIdleCallback === "function") {
        requestIdleCallback(fillRecent, { timeout: 2000 });
      } else {
        setTimeout(fillRecent, 1);
      }
    }
  }

  /* ---------- Header menu ---------- */

  const navMenu = document.querySelector(".nav-menu");
  if (navMenu) {
    document.addEventListener("click", (e) => {
      if (navMenu.open && !navMenu.contains(e.target)) navMenu.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.open) {
        navMenu.open = false;
        navMenu.querySelector("summary")?.focus();
      }
    });
  }

  /* ---------- Tool page helpers ---------- */

  if (!panel) return;

  /* After a tap on the main button, bring the answer into view on small screens
     and give the result tiles a brief highlight so the change is noticed. */
  document.querySelectorAll("main .tool-panel").forEach((p) => {
    p.addEventListener("click", (e) => {
      const btn = e.target.closest("button.primary");
      if (!btn || !e.isTrusted || btn !== primaryActionFor(p)) return;
      setTimeout(() => {
        const out = p.querySelector(".stats:not(:empty), p#out:not(:empty), .result:not(:empty), p.ok:not(:empty)");
        if (!out) return;
        if (out.classList.contains("stats")) {
          out.classList.remove("is-fresh");
          void out.offsetWidth;
          out.classList.add("is-fresh");
        }
        const r = out.getBoundingClientRect();
        if (window.innerWidth < 900 && (r.top > window.innerHeight - 60 || r.bottom < 70)) {
          out.scrollIntoView({ block: "center" });
        }
      }, 60);
    });
  });

  function primaryActionFor(scope) {
    return [...scope.querySelectorAll("button.primary")].find(
      (b) => !b.disabled && !b.hasAttribute("data-copy") && !/^\s*(copy|reset|clear|download|print)\b/i.test(b.textContent),
    );
  }

  const SKIP_ACTION = /^\s*(copy|reset|clear|download|print)\b/i;
  const BAD_VALUE = /(^|[^A-Za-z])(NaN|-?Infinity)([^A-Za-z]|$)/;

  function primaryAction(scope) {
    return [...scope.querySelectorAll("button.primary")].find((b) => {
      if (b.disabled) return false;
      if (b.hasAttribute("data-copy") || b.classList.contains("copy-mini")) return false;
      if (SKIP_ACTION.test(b.textContent) || SKIP_ACTION.test(b.getAttribute("data-action") || "")) return false;
      return true;
    });
  }

  function guardOutputs(scope) {
    scope.querySelectorAll("p, span, strong, div, td, output, li").forEach((el) => {
      if (el.children.length || el.closest("label, button")) return;
      const text = el.textContent;
      if (text.length > 160 || !(BAD_VALUE.test(text) || text.trim() === "undefined")) return;
      const inTile = el.closest(".stat, td, output");
      el.textContent = inTile ? "—" : ui("enter-valid", "Enter valid numbers to see a result.");
      if (!inTile && el.classList.contains("ok")) {
        el.classList.remove("ok");
        el.classList.add("error");
      }
    });
    scope.querySelectorAll("input[readonly], textarea[readonly]").forEach((el) => {
      if (BAD_VALUE.test(el.value) && el.value.length < 160) el.value = "";
    });
  }

  function restoreOkClass(scope) {
    scope.querySelectorAll("p.error[data-was-ok]").forEach((el) => el.classList.replace("error", "ok"));
  }

  document.querySelectorAll("main .tool-panel").forEach((p) => {
    p.querySelectorAll("p.ok, div.ok").forEach((el) => el.setAttribute("data-was-ok", ""));
  });

  function afterRun(scope) {
    setTimeout(() => guardOutputs(scope), 0);
    setTimeout(() => guardOutputs(scope), 400);
  }

  document.querySelectorAll("main .tool-panel").forEach((p) => {
    guardOutputs(p);
    p.addEventListener(
      "click",
      (e) => {
        if (e.target.closest("button")) {
          restoreOkClass(p);
          afterRun(p);
        }
      },
      true,
    );
  });

  /* Enter in a single-line field runs the main action unless the page already did. */
  let enterPending = false;
  let enterHandled = false;
  document.addEventListener(
    "keydown",
    (e) => {
      enterPending = e.key === "Enter";
      enterHandled = false;
    },
    true,
  );
  document.addEventListener(
    "click",
    () => {
      if (enterPending) enterHandled = true;
    },
    true,
  );
  document.addEventListener("keydown", (e) => {
    const wasPending = enterPending;
    enterPending = false;
    if (!wasPending || e.key !== "Enter" || enterHandled || e.defaultPrevented || e.isComposing) return;
    const field = e.target;
    if (!(field instanceof HTMLInputElement) || /^(checkbox|radio|file|button|submit|search)$/i.test(field.type)) return;
    const scope = field.closest(".tool-panel");
    const btn = scope && primaryAction(scope);
    if (!btn) return;
    e.preventDefault();
    btn.click();
  });

  /* Numeric calculators recalculate as values change. */
  document.querySelectorAll("main .tool-panel").forEach((p) => {
    if (p.querySelector('input[type="file"]') || p.hasAttribute("data-no-live")) return;
    const btn = primaryAction(p);
    const liveFields = p.querySelector(
      'input[type="number"], input[type="range"], input[type="date"], input[type="time"], input[type="month"], select',
    );
    if (!btn || (!btn.hasAttribute("data-live-action") && !liveFields)) return;
    let timer = 0;
    const onChange = (e) => {
      const el = e.target;
      if (p.dataset.live === "off" || !(el instanceof HTMLElement)) return;
      const liveField =
        el.matches('input[type="number"], input[type="range"], input[type="date"], input[type="time"], input[type="month"], input[type="radio"], input[type="checkbox"], select');
      if (!liveField) return;
      if (el.matches('input[type="number"]') && el.value !== "" && !el.checkValidity?.() && el.validity?.badInput) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        const before = el.value;
        btn.click();
        if ("value" in el && el.value !== before) {
          el.value = before;
          p.dataset.live = "off";
        }
      }, e.type === "change" ? 0 : 280);
    };
    p.addEventListener("input", onChange);
    p.addEventListener("change", onChange);
  });

  /** Games: Hint button shows how-to or dispatches game:hint for puzzle help. */
  document.querySelectorAll("main .tool-panel.game-panel:not([data-game-hints='custom'])").forEach((panel) => {
    if (panel.dataset.gameHintReady === "1") return;
    panel.dataset.gameHintReady = "1";
    if (panel.querySelector(".game-hint-bar")) return;

    const text = panel.getAttribute("data-game-hint") || "";
    const hasAction = panel.hasAttribute("data-game-hint-action");
    const bar = document.createElement("div");
    bar.className = "game-hint-bar";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "game-hint-btn";
    btn.textContent = ui("hint", "Hint");
    btn.setAttribute("aria-expanded", "false");
    const reveal = document.createElement("p");
    reveal.className = "tool-hint game-hint-reveal";
    reveal.hidden = true;
    if (text) reveal.textContent = text;

    btn.addEventListener("click", () => {
      if (hasAction) {
        panel.dispatchEvent(new CustomEvent("game:hint", { bubbles: false }));
      }
      if (text) {
        const show = reveal.hidden;
        reveal.hidden = !show;
        btn.textContent = show ? ui("hide-hint", "Hide hint") : ui("hint", "Hint");
        btn.setAttribute("aria-expanded", show ? "true" : "false");
      } else if (!hasAction) {
        panel.dispatchEvent(new CustomEvent("game:hint", { bubbles: false }));
      }
    });

    bar.appendChild(btn);
    if (text) bar.appendChild(reveal);
    const board = panel.querySelector(
      ".chess-board, .game-2048, canvas, .ttt-board, .su-grid, #wl-rows, .mg-board, .ms-grid, .c4-board, .c4-drop",
    );
    if (board && board.parentNode === panel) {
      panel.insertBefore(bar, board);
    } else {
      const primary = panel.querySelector("button.primary");
      const before = primary && primary.parentNode === panel ? primary : panel.firstChild;
      panel.insertBefore(bar, before);
    }
  });

  /* Copy buttons for read-only results that lack one. */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  document.querySelectorAll("main .tool-panel").forEach((p) => {
    const hasCopy = [...p.querySelectorAll("button")].some(
      (b) => b.hasAttribute("data-copy") || b.classList.contains("copy-mini") || /^\s*copy\b/i.test(b.textContent),
    );
    if (hasCopy) return;
    const copyLabel = ui("copy", "Copy");
    const targets = p.querySelectorAll('textarea[readonly], input[readonly][type="text"], input[readonly]:not([type]), pre[id]');
    targets.forEach((el) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-mini";
      btn.textContent = copyLabel;
      btn.setAttribute("data-copy", "");
      btn.setAttribute("aria-label", ui("copy-result", "Copy result"));
      btn.addEventListener("click", async () => {
        const text = "value" in el && el.tagName !== "PRE" ? el.value : el.textContent;
        if (!text.trim()) return;
        const ok = await copyText(text);
        btn.textContent = ok ? ui("copied", "Copied ✓") : ui("copy-failed", "Copy failed");
        btn.classList.toggle("is-copied", ok);
        setTimeout(() => {
          btn.textContent = copyLabel;
          btn.classList.remove("is-copied");
        }, 1400);
      });
      el.insertAdjacentElement("afterend", btn);
    });
  });

  function serializePanel(panel) {
    const params = new URLSearchParams();
    panel.querySelectorAll("input, select, textarea").forEach((el) => {
      if (!el.id || el.type === "file" || el.closest("[data-share-skip]")) return;
      if (el.type === "checkbox") params.set(el.id, el.checked ? "1" : "0");
      else if (el.type === "radio" && !el.checked) return;
      else if (el.value !== "" && el.value != null) params.set(el.id, el.value);
    });
    return params;
  }

  document.querySelectorAll("[data-share-calc]").forEach((panel) => {
    const bar = document.createElement("div");
    bar.className = "share-calc-bar";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-link";
    btn.textContent = ui("copy-link-inputs", "Copy link with these inputs");
    btn.addEventListener("click", async () => {
      const params = serializePanel(panel);
      const embed = new URLSearchParams(location.search).get("embed");
      if (embed) params.set("embed", embed);
      const url = `${location.origin}${location.pathname}?${params.toString()}`;
      const ok = await copyText(url);
      btn.textContent = ok ? ui("link-copied", "Link copied ✓") : ui("copy-failed", "Copy failed");
      setTimeout(() => {
        btn.textContent = ui("copy-link-inputs", "Copy link with these inputs");
      }, 1600);
    });
    bar.appendChild(btn);
    panel.appendChild(bar);
  });

  function fieldLabel(el) {
    const lab = el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
    if (lab) return lab.textContent.replace(/\s+/g, " ").trim();
    const wrap = el.closest("label");
    if (wrap) return wrap.textContent.replace(/\s+/g, " ").trim();
    return el.id || el.name || "Input";
  }

  function fieldValue(el) {
    if (el.type === "checkbox") return el.checked ? "Yes" : "No";
    if (el.tagName === "SELECT") return el.options[el.selectedIndex]?.text || el.value;
    return String(el.value ?? "").trim();
  }

  function markdownTable(rows) {
    if (!rows.length) return "";
    const lines = ["| | |", "| --- | --- |"];
    for (const [k, v] of rows) {
      if (!v) continue;
      lines.push(`| ${k.replace(/\|/g, "/")} | ${v.replace(/\|/g, "/")} |`);
    }
    return lines.join("\n");
  }

  function calcSummary(panel) {
    const title = (document.querySelector("main h1")?.textContent || "Calculator").replace(/\s+/g, " ").trim();
    const rows = [];
    panel.querySelectorAll("input[id], select[id], textarea[id]").forEach((el) => {
      if (el.type === "file" || el.type === "hidden" || el.readOnly) return;
      if (el.closest("[data-share-skip]")) return;
      const val = fieldValue(el);
      if (val === "" || el.id === "compare") return;
      rows.push([fieldLabel(el), val]);
    });
    panel.querySelectorAll(".stat").forEach((s) => {
      const strong = s.querySelector("strong");
      if (!strong || strong.textContent === "—") return;
      const label = s.textContent.replace(strong.textContent, "").replace(/\s+/g, " ").trim() || "Result";
      rows.push([label, strong.textContent.trim()]);
    });
    const verdict = panel.querySelector("#verdict, #out, .ok");
    if (verdict && verdict.textContent.trim() && !panel.querySelector(".stat")) {
      rows.push(["Result", verdict.textContent.replace(/\s+/g, " ").trim().slice(0, 280)]);
    }
    const url = `${location.origin}${location.pathname}`;
    return `*${title} — ToolHQ*\n\n${markdownTable(rows)}\n\n_via ${url}_\n`;
  }

  const summaryPanels = new Set();
  document.querySelectorAll("main .tool-panel").forEach((p) => {
    if (p.hasAttribute("data-copy-summary") || p.querySelector(".stats")) summaryPanels.add(p);
  });
  summaryPanels.forEach((panel) => {
    let bar = panel.querySelector(".share-calc-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "share-calc-bar";
      panel.appendChild(bar);
    }
    if (bar.querySelector("[data-copy-summary-btn]")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-link";
    btn.setAttribute("data-copy-summary-btn", "");
    btn.textContent = ui("copy-summary", "Copy summary table");
    btn.addEventListener("click", async () => {
      const ok = await copyText(calcSummary(panel));
      btn.textContent = ok ? ui("summary-copied", "Summary copied ✓") : ui("copy-failed", "Copy failed");
      setTimeout(() => {
        btn.textContent = ui("copy-summary", "Copy summary table");
      }, 1600);
    });
    bar.appendChild(btn);
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).catch(() => {});
    });
  }
})();
