/** Unit tests for income tax slab + rebate logic (mirrors tools-batch11). */
import { calcRegime } from "./india-tax-calc.mjs";

let failed = 0;
const neu1275 = calcRegime(1275000, "new", {}).total;
if (neu1275 > 1) {
  console.error("Expected ~0 tax for 12.75L gross new regime (12L taxable), got", neu1275);
  failed++;
}
const neu13 = calcRegime(1350000, "new", {}).total;
const neu11 = calcRegime(1150000, "new", {}).total;
if (neu13 <= neu11) {
  console.error("Tax should increase with income above 87A limit in new regime");
  failed++;
}
const justOver = calcRegime(1280000, "new", {}).total;
const excess = 1280000 - 75000 - 1200000;
if (justOver > excess * 1.04 + 1) {
  console.error("Marginal relief should cap tax near excess over 12L taxable, got", justOver);
  failed++;
}
const oldNoDed = calcRegime(500000, "old", { c80c: 0, nps: 0, d80d: 0, hra: 0, other: 0 }).total;
if (oldNoDed > 1) {
  console.error("Expected ~0 tax for 5L taxable old (87A), got", oldNoDed);
  failed++;
}
if (failed) process.exit(1);
console.log("income-tax: 2 scenario checks passed");