"use strict";

/**
 * Shareable results for tool pages:
 *  - restores eligible inputs from ?<id>=<value> and re-runs the tool once
 *  - adds "Copy link to this result" (native share on touch devices) and "Save as PDF"
 * Never rewrites the address bar; canonical URLs stay clean.
 */
(function () {
  try {
    if (window.top !== window) return;
  } catch (_) {
    return;
  }
  if (document.documentElement.classList.contains("embed-mode")) return;

  var $$ = function (sel, root) { return [].slice.call((root || document).querySelectorAll(sel)); };
  var panels = $$("main .tool-panel");
  if (!panels.length) panels = $$(".tool-panel");
  /* Privacy: never on file/password tools. */
  if (!panels.length || panels.some(function (p) { return p.querySelector('input[type="file"],input[type="password"]'); })) return;

  function ui(name, fallback) { return document.documentElement.getAttribute("data-ui-" + name) || fallback; }

  var MAX_LEN = 200;
  var TYPES = /^(number|text|range|checkbox|radio)$/;
  var SKIP_ACTION = /^\s*(copy|reset|clear|download|print|save)\b/i;

  function eligible(el) {
    if (!el.id || el.disabled || el.closest("[data-share-skip]")) return false;
    if (el.tagName === "SELECT") return !el.multiple;
    if (el.tagName !== "INPUT" || el.readOnly) return false;
    return TYPES.test(el.type);
  }

  var controls = [];
  panels.forEach(function (p) {
    controls = controls.concat($$("input[id], select[id]", p).filter(eligible));
  });
  if (!controls.length) return;
  /* Text tools: the main input is a textarea (never put in a URL), so a link would not reproduce the result. */
  var textTool = panels.some(function (p) { return p.querySelector("textarea:not([readonly])"); });

  function primaryButton(p) {
    return $$("button.primary", p).filter(function (b) {
      return !b.disabled && !b.hasAttribute("data-copy") && !SKIP_ACTION.test(b.textContent) && b.getClientRects().length;
    })[0];
  }

  function defaultSelectValue(sel) {
    for (var j = 0; j < sel.options.length; j++) if (sel.options[j].defaultSelected) return sel.options[j].value;
    return sel.options.length ? sel.options[0].value : "";
  }

  /* ---------- Restore from query string (max 30 params, values <= 200 chars) ---------- */
  var byId = {};
  controls.forEach(function (el) { byId[el.id] = el; });
  var restoredPanels = [];
  var count = 0;
  new URLSearchParams(location.search).forEach(function (val, key) {
    if (++count > 30 || val.length > MAX_LEN || !Object.prototype.hasOwnProperty.call(byId, key)) return;
    var el = byId[key];
    if (el.type === "checkbox" || el.type === "radio") {
      var on = val === "1" || val === "true";
      if (el.type === "radio" && !on) return;
      el.checked = on;
    } else {
      if (el.tagName === "SELECT" && !$$("option", el).some(function (o) { return o.value === val; })) return;
      el.value = val;
    }
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    var p = el.closest(".tool-panel");
    if (restoredPanels.indexOf(p) < 0) restoredPanels.push(p);
  });
  /* site-ui.js already clicks #go after its own param fill; avoid a second run of the same button. */
  var siteUiRan = !!document.querySelector('script[src*="site-ui.js"]');
  restoredPanels.forEach(function (p) {
    var btn = primaryButton(p);
    if (btn && !(btn.id === "go" && siteUiRan)) btn.click();
  });

  if (textTool) return;

  /* ---------- Share row ---------- */
  function shareUrl() {
    var params = new URLSearchParams();
    controls.forEach(function (el) {
      if (el.type === "checkbox") {
        if (el.checked !== el.defaultChecked) params.set(el.id, el.checked ? "1" : "0");
      } else if (el.type === "radio") {
        if (el.checked && !el.defaultChecked) params.set(el.id, "1");
      } else {
        var def = el.tagName === "SELECT" ? defaultSelectValue(el) : el.defaultValue;
        if (el.value !== def && el.value.length <= MAX_LEN) params.set(el.id, el.value);
      }
    });
    var q = params.toString();
    return location.origin + location.pathname + (q ? "?" + q : "");
  }

  function copyText(text) {
    function fallback() {
      var ta = document.createElement("textarea"), ok = false;
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch (_) {}
      ta.remove();
      return ok;
    }
    var c = navigator.clipboard;
    return c && c.writeText ? c.writeText(text).then(function () { return true; }, fallback) : Promise.resolve(fallback());
  }

  function track(method) {
    if (typeof window.gtag === "function") window.gtag("event", "share_result", { method: method, page_path: location.pathname });
  }

  var panel = panels[0];
  var row = panel.querySelector(".share-calc-bar");
  if (!row) {
    row = document.createElement("div");
    row.className = "share-calc-bar";
    panel.appendChild(row);
  }
  row.classList.add("share-result", "no-print");

  var msg = document.createElement("span");
  msg.className = "share-result-msg";
  msg.setAttribute("aria-live", "polite");
  var msgTimer = 0;
  function say(text) {
    msg.textContent = text;
    clearTimeout(msgTimer);
    msgTimer = setTimeout(function () { msg.textContent = ""; }, 2000);
  }

  function makeButton(label, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn-link secondary";
    b.textContent = label;
    b.addEventListener("click", onClick);
    row.appendChild(b);
    return b;
  }

  /* Panels marked data-share-calc already get a "copy link" button from site-ui.js. */
  if (!panel.hasAttribute("data-share-calc")) {
    makeButton(ui("copy-link", "Copy link to this result"), function () {
      var url = shareUrl();
      function copy() {
        copyText(url).then(function (ok) {
          say(ok ? ui("link-copied", "Link copied") : ui("copy-failed", "Copy failed"));
          if (ok) track("copy");
        });
      }
      if (navigator.share && window.matchMedia && matchMedia("(pointer: coarse)").matches) {
        navigator.share({ title: document.title, url: url }).then(function () { track("native"); }, function (err) {
          if (!err || err.name !== "AbortError") copy();
        });
      } else copy();
    });
  }

  var hasPrint = $$("main button").some(function (b) {
    return !b.closest(".share-result") && (/\bprint\b|\bpdf\b/i.test(b.textContent) || /print\(/.test(b.getAttribute("onclick") || ""));
  });
  if (!hasPrint) {
    makeButton(ui("save-pdf", "Save as PDF"), function () {
      track("print");
      window.print();
    });
  }
  if (!row.querySelector("button")) {
    row.remove();
    return;
  }
  row.appendChild(msg);

  var css = document.createElement("style");
  css.textContent =
    ".share-result .btn-link{cursor:pointer;font-family:inherit}" +
    ".share-result-msg{font-size:.85rem;font-weight:600;color:var(--brand-700)}" +
    "@media print{.share-result{display:none!important}}";
  document.head.appendChild(css);
})();
