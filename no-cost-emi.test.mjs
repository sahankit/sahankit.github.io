import { noCostEmiCost } from "./no-cost-emi.mjs";
import { cmToPx } from "./exam-portal-presets.mjs";
import { comparePropertyLtcg, CII_BY_FY, equityLtcg, equityStcg } from "./india-cii.mjs";
import { oldRegimeBreakeven, calcRegime } from "./india-tax-calc.mjs";

let failed = 0;
function assert(cond, msg) {
  if (!cond) {
    console.error(msg);
    failed++;
  }
}

const emi = noCostEmiCost({ price: 49999, months: 6, annualRate: 15, processingFee: 199 });
assert(Math.abs(emi.emi - 49999 / 6) < 0.01, "EMI should be price/months");
assert(emi.financed < 49999, "Financed principal must be below cash price when rate > 0");
assert(Math.abs(emi.interest - (49999 - emi.financed)) < 0.02, "Interest = price − PV");
assert(Math.abs(emi.gstInterest - emi.interest * 0.18) < 0.02, "GST on interest is 18%");
assert(Math.abs(emi.gstFee - 199 * 0.18) < 0.02, "GST on fee is 18%");
assert(emi.extra > emi.gstInterest, "Extra includes fee + GST");
assert(emi.totalPaid > 49999, "Total paid exceeds cash price");

const zero = noCostEmiCost({ price: 12000, months: 3, annualRate: 0, processingFee: 0 });
assert(Math.abs(zero.interest) < 0.01, "Zero rate → no interest");
assert(Math.abs(zero.extra) < 0.01, "Zero rate and fee → no extra");

assert(cmToPx(2.54, 300) === 300, "2.54 cm at 300 DPI is 300 px");
assert(cmToPx(3.5, 300) === 413, "3.5 cm at 300 DPI is 413 px");

assert(CII_BY_FY["2001-02"] === 100, "CII base year");
assert(CII_BY_FY["2025-26"] === 376, "CII FY 2025-26");
const prop = comparePropertyLtcg({ purchase: 5_000_000, sale: 12_000_000, fyBuy: "2014-15", fySell: "2025-26" });
assert(prop.costIdx > 5_000_000, "Indexed cost should exceed purchase");
assert(prop.taxIdx > 0 && prop.taxFlat > 0, "Both tax paths positive on a large gain");
assert(prop.better === "indexation-20" || prop.better === "flat-12.5" || prop.better === "tie", "better flag");

const ltcg = equityLtcg({ purchase: 100000, sale: 300000 });
assert(Math.abs(ltcg.gain - 200000) < 1, "equity gain");
assert(Math.abs(ltcg.taxable - 75000) < 1, "₹1.25L exemption");
const stcg = equityStcg({ purchase: 100000, sale: 150000 });
assert(Math.abs(stcg.tax - 50000 * 0.2 * 1.04) < 1, "STCG 20% + cess");

const even1275 = oldRegimeBreakeven(1_275_000);
assert(even1275.neu.total < 1, "₹12.75 LPA new regime ~0 tax");
assert(even1275.possible === true, "old can theoretically match 0 with huge HRA");
assert(even1275.extra > 150000, "need more than 80C cap to zero old-regime tax at 12.75L");

const neu15 = calcRegime(1_500_000, "new", {}).total;
assert(neu15 > 0, "₹15 LPA new regime has tax");

if (failed) process.exit(1);
console.log("no-cost-emi + CII + exam + breakeven: checks passed");
