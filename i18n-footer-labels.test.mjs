/** Footer legal labels must be translated, not left as English fallbacks. */
import { PREFIX_LOCALES, t } from "./i18n.mjs";

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(msg);
    failed++;
  }
}

const ENGLISH = {
  terms: "Terms of use",
  disclaimer: "Disclaimer",
  contact: "Contact",
};

for (const loc of PREFIX_LOCALES) {
  for (const key of Object.keys(ENGLISH)) {
    const value = t(loc, key);
    assert(Boolean(value), `${loc}.${key} is empty`);
    assert(value !== ENGLISH[key], `${loc}.${key} still English: ${value}`);
  }
}

assert(t("zh", "contact") !== "Contact", "zh contact still English");
assert(t("hi", "terms") !== "Terms of use", "hi terms still English");
assert(t("tr", "disclaimer") !== "Disclaimer", "tr disclaimer still English");

if (failed) process.exit(1);
console.log("i18n-footer-labels: OK");
