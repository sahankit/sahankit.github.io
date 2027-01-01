"use strict";

/** Google Analytics 4 (gtag.js). Set measurementId in /assets/analytics.json (G-XXXXXXXXXX). */
(() => {
  const base =
    document.currentScript && document.currentScript.src
      ? document.currentScript.src.replace(/\/[^/]*$/, "/")
      : "/assets/";
  const cfgUrl = base + "analytics.json";

  function afterFirstPaint(fn) {
    const run = () => {
      if (typeof requestIdleCallback === "function") {
        requestIdleCallback(() => fn(), { timeout: 3000 });
      } else {
        setTimeout(fn, 1);
      }
    };
    if (document.readyState === "complete") run();
    else window.addEventListener("load", run, { once: true });
  }

  function start(cfg) {
    const id = String(cfg?.measurementId || "").trim();
    if (!/^G-[A-Z0-9]+$/i.test(id)) return;
    const host = location.hostname;
    if (host === "localhost" || host === "127.0.0.1") return;
    /* A crawler with rotating addresses always reports a 1280x1200 screen (98% of "users" on 31 Dec 2026).
       It is not a normal monitor size, so visits from it are not counted. */
    if (screen.width === 1280 && screen.height === 1200) return;

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = gtag;
    /* Europe: no analytics or ad cookies until the visitor agrees in Google's consent message
       (AdSense > Privacy and messaging). Other regions keep the normal defaults. */
    window.gtag_enable_tcf_support = true;
    gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
      wait_for_update: 500,
      region: ["AT","BE","BG","HR","CY","CZ","DK","EE","FI","FR","DE","GR","HU","IE","IT","LV","LT","LU","MT","NL","PL","PT","RO","SK","SI","ES","SE","IS","LI","NO","GB","CH"],
    });
    gtag("js", new Date());
    gtag("config", id, {
      anonymize_ip: cfg?.anonymizeIp !== false,
      send_page_view: cfg?.sendPageView !== false,
    });

    if (document.querySelector('script[src*="googletagmanager.com/gtag/js"]')) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
  }

  afterFirstPaint(() => {
    fetch(cfgUrl)
      .then((r) => (r.ok ? r.json() : null))
      .then((cfg) => start(cfg || {}))
      .catch(() => start({}));
  });
})();
