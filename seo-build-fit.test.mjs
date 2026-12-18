import assert from "assert/strict";
import { fitDocumentTitle, fitMetaDescription, TITLE_MAX, DESC_MAX } from "./seo-build.mjs";

assert.equal(fitDocumentTitle("Age Calculator | ToolHQ"), "Age Calculator | ToolHQ");
// Drops the brand first when that is enough.
assert.equal(fitDocumentTitle("Hourly to Salary Calculator — Annual Pay From Hourly Wage Rates | ToolHQ"), "Hourly to Salary Calculator — Annual Pay From Hourly Wage Rates");
// Otherwise drops trailing clauses, and keeps the brand when it fits again.
assert.equal(fitDocumentTitle("Hourly to Salary Calculator — Annual Pay From Hourly Wage Rates Now | ToolHQ"), "Hourly to Salary Calculator | ToolHQ");
assert.equal(
  fitDocumentTitle("Finance Calculators — US, EU/UK & India Tax, Mortgage, VAT, Currency | ToolHQ"),
  "Finance Calculators — US, EU/UK & India Tax, Mortgage, VAT",
);
const long = fitDocumentTitle(`${"word ".repeat(30)}| ToolHQ`);
assert.ok(long.length <= TITLE_MAX && long.endsWith("…"));

assert.equal(fitMetaDescription("Short and fine."), "Short and fine.");
const sentences = `${"First sentence that is fairly long and explains the tool well enough. ".repeat(2)}Third sentence pushes it over the limit by a lot of words.`;
const fitted = fitMetaDescription(sentences);
assert.ok(fitted.length <= DESC_MAX && fitted.endsWith("."), fitted);
const words = fitMetaDescription("word ".repeat(60));
assert.ok(words.length <= DESC_MAX && words.endsWith("…"));
assert.ok(fitMetaDescription("हिंदी वाक्य। ".repeat(30)).endsWith("।"));
console.log("seo-build fit: OK");
