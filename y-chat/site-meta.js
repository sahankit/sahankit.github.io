"use strict";

(() => {
  const page = location.pathname.replace(/\/[^/]*$/, "") || "";
  const root = `${location.origin}${page.endsWith("/") ? page : `${page}/`}`.replace(/\/{2,}$/, "/");
  const LEGACY_BASE = "https://sahankit.github.io/y-chat/";
  const PREFERRED_BASE = "https://thetoolhq.com/y-chat/";
  const abs = (path) => new URL(path, root).href;

  function rewriteHost(value) {
    if (!value) return value;
    if (value.startsWith(LEGACY_BASE)) {
      // Prefer current origin when already on thetoolhq / local; else preferred host.
      const onPreferred =
        location.origin === "https://thetoolhq.com" ||
        location.origin === "https://www.thetoolhq.com";
      const base = onPreferred || location.hostname === "127.0.0.1" || location.hostname === "localhost"
        ? root
        : PREFERRED_BASE;
      return base + value.slice(LEGACY_BASE.length);
    }
    if (value.startsWith(PREFERRED_BASE) && (location.hostname === "127.0.0.1" || location.hostname === "localhost")) {
      return root + value.slice(PREFERRED_BASE.length);
    }
    return value;
  }

  document.querySelectorAll('link[rel="canonical"], meta[property="og:url"]').forEach((node) => {
    const attr = node.tagName === "LINK" ? "href" : "content";
    let value = node.getAttribute(attr);
    if (!value) return;
    value = rewriteHost(value);
    if (!/^https?:\/\//i.test(value)) value = abs(value);
    node.setAttribute(attr, value);
  });
  document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach((node) => {
    let value = node.getAttribute("content");
    if (!value) return;
    value = rewriteHost(value);
    if (!/^https?:\/\//i.test(value)) value = abs(value);
    node.setAttribute("content", value);
  });
  function absolutizeLd(value) {
    if (typeof value === "string") {
      value = rewriteHost(value);
      if (/^https?:\/\//i.test(value)) return value;
      if (value === "/" || value.startsWith("/")) return abs(value.replace(/^\//, "") || "index.html");
      if (/\.html$/i.test(value)) return abs(value);
      return value;
    }
    if (Array.isArray(value)) return value.map(absolutizeLd);
    if (value && typeof value === "object") {
      const out = {};
      for (const [key, child] of Object.entries(value)) out[key] = absolutizeLd(child);
      return out;
    }
    return value;
  }

  /* Loaded from <head>: wait for the nav and JSON-LD blocks to exist before touching them. */
  const onReady = () => {
    document.querySelectorAll('script[type="application/ld+json"]').forEach((node) => {
      try {
        const data = absolutizeLd(JSON.parse(node.textContent));
        node.textContent = JSON.stringify(data);
      } catch { /* ignore */ }
    });

    const nav = document.querySelector(".site-nav");
    if (nav && !nav.querySelector(".site-nav-toggle")) {
      const menu = nav.querySelector(".site-nav-links");
      if (menu) {
        menu.id = "site-nav-menu";
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.className = "site-nav-toggle";
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", "site-nav-menu");
        toggle.textContent = "Menu";
        nav.insertBefore(toggle, menu);
        toggle.addEventListener("click", () => {
          const open = nav.classList.toggle("site-nav-open");
          toggle.setAttribute("aria-expanded", open ? "true" : "false");
        });
        menu.querySelectorAll("a").forEach((link) => {
          link.addEventListener("click", () => {
            nav.classList.remove("site-nav-open");
            toggle.setAttribute("aria-expanded", "false");
          });
        });
      }
    }
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", onReady, { once: true });
  else onReady();
})();
