"use strict";

(() => {
const LEGAL_KEY = "ychat-legal";
const LEGAL_VERSION = "3";

function legalOk() {
  try {
    return localStorage.getItem(LEGAL_KEY) === LEGAL_VERSION;
  } catch {
    return false;
  }
}

let started = false;

function startYchatAnalytics() {
  if (started) return;
  started = true;
  fetch(new URL("analytics.json", location.href).href)
    .then((res) => (res.ok ? res.json() : null))
    .then((cfg) => {
      const id = String((cfg && cfg.measurementId) || "").trim();
      if (!/^G-[A-Z0-9]{6,}$/.test(id)) return;
      window.dataLayer = window.dataLayer || [];
      function gtag() { window.dataLayer.push(arguments); }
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
      gtag("config", id);
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
      document.head.appendChild(script);
    })
    .catch(() => {});
}

window.startYchatAnalytics = startYchatAnalytics;
if (legalOk()) startYchatAnalytics();
})();
