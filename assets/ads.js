"use strict";

/** Manual responsive display slots (`[data-ad]`) after first paint — AdSense is loaded late on purpose. */
(function () {
  const DEFAULT_CLIENT = "ca-pub-5596933121293455";
  const ADSENSE_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";

  function advertisingAllowed() {
    if (document.documentElement.classList.contains("no-ads") || document.body?.classList.contains("no-ads")) {
      return false;
    }
    // Never serve ads on pages we ask search engines not to index (thin, translated, utility pages).
    const robots = document.querySelector('meta[name="robots"]')?.getAttribute("content") || "";
    if (/noindex/i.test(robots)) return false;
    // No ads when the page is framed by another site (embed boxes, ?embed=1): AdSense must not
    // serve inside third-party iframes.
    try {
      if (window.top !== window.self || /[?&]embed=1\b/.test(location.search)) return false;
    } catch {
      return false;
    }
    try {
      if (document.cookie.includes("cookieyes-advertisement=no")) return false;
    } catch {
      /* ignore */
    }
    return true;
  }

  /** Supports `{ "slots": { "toolTop": "123" } }` and the single-slot form `{ "slot": "123" }`. */
  function pickSlot(cfg) {
    const slots = cfg && typeof cfg.slots === "object" ? cfg.slots : null;
    if (slots) {
      for (const key of ["toolTop", "toolBelow", "display", "guide"]) {
        const id = String(slots[key] || "").trim();
        if (/^\d+$/.test(id)) return id;
      }
    }
    const single = String(cfg?.slot || "").trim();
    return /^\d+$/.test(single) ? single : "";
  }

  function loadAdSense(client) {
    const existing = document.querySelector(`script[src*="adsbygoogle.js"]`);
    if (existing) {
      return window.adsbygoogle ? Promise.resolve() : new Promise((resolve) => {
        const tick = () => (window.adsbygoogle ? resolve() : setTimeout(tick, 80));
        tick();
      });
    }
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.async = true;
      s.src = `${ADSENSE_SRC}?client=${encodeURIComponent(client)}`;
      s.crossOrigin = "anonymous";
      s.onload = () => resolve();
      s.onerror = () => reject(new Error("adsense load failed"));
      document.head.appendChild(s);
    });
  }

  function mountSlot(host, client, slot) {
    if (!host || host.querySelector("ins.adsbygoogle")) return;
    const label = document.createElement("p");
    label.className = "ad-label";
    label.textContent = "Advertisement";
    const ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", client);
    ins.setAttribute("data-ad-slot", slot);
    // Above the tool, a short banner keeps the calculator in view and stops
    // the page jumping when the ad loads; elsewhere AdSense picks the size.
    const banner = host.classList.contains("ad-slot--top");
    ins.setAttribute("data-ad-format", banner ? "horizontal" : "auto");
    ins.setAttribute("data-full-width-responsive", banner ? "false" : "true");
    host.replaceChildren(label, ins);
    host.hidden = false;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* already pushed */
    }
  }

  function afterFirstPaint(fn) {
    const run = () => {
      if (typeof requestIdleCallback === "function") {
        requestIdleCallback(() => fn(), { timeout: 2500 });
      } else {
        setTimeout(fn, 1);
      }
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
  }

  function boot() {
    if (!advertisingAllowed()) return;
    const hosts = [...document.querySelectorAll("[data-ad]")];
    if (!hosts.length) return;

    afterFirstPaint(() => {
      fetch("/assets/ads.json", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((cfg) => {
          const client = /^ca-pub-\d+$/.test(String(cfg?.client || "")) ? cfg.client : DEFAULT_CLIENT;
          const slot = pickSlot(cfg);
          if (!slot) return;
          return loadAdSense(client).then(() => {
            for (const host of hosts) mountSlot(host, client, slot);
          });
        })
        .catch(() => {});
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
