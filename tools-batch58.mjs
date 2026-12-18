/** Batch 58 — Australia & Canada: income tax and mortgage calculators.
 *
 * The calculation functions below are plain, self-contained functions. They are
 * embedded into each page with Function.prototype.toString(), and seo-batch58.mjs
 * imports the same functions to build its reference tables, so the page tables
 * and the live calculators always use identical formulas.
 */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

/* =====================================================================
 * Australia — resident individual income tax
 * ===================================================================== */

export const AU_TAX_YEARS = {
  "2026-27": {
    label: "2026–27",
    // Resident rates 2026–27: nil to $18,200; 15c to $45,000; 30c to $135,000; 37c to $190,000; 45c above.
    // https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents
    // 15% first rate (from 16%) legislated by Treasury Laws Amendment (More Cost of Living Relief) Act 2025 (No. 28, 2025):
    // https://www.legislation.gov.au/C2025A00028 — the same Act sets 14% from 2027–28.
    brackets: [[18200, 0], [45000, 0.15], [135000, 0.3], [190000, 0.37], [1e15, 0.45]],
    // Study & training loan (HELP) marginal repayment, 2026–27: nil to $69,528; 15c over $69,528 to $129,717;
    // $9,028 + 17c over $129,717 to $186,050; 10% of total repayment income from $186,051.
    // https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds
    help: { min: 69528, mid: 129717, midBase: 9028, top: 186050 },
    // Medicare levy low-income thresholds (single, no SAPTO). The ATO has only published 2025–26 figures
    // ($28,011 / $35,013); 2026–27 thresholds are normally set in the next Budget, so 2025–26 values are reused.
    // https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners
    mlLower: 28011,
    mlUpper: 35013,
    mlAssumed: true,
    // Super guarantee 12% (1 July 2026 – 30 June 2027); maximum contribution base 2026–27 $270,830 a year.
    // https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee
    sgRate: 0.12,
    sgMaxBase: 270830,
    // Standard deduction for work-related expenses (lesser of $1,000 and labour income) from 2026–27:
    // Treasury Laws Amendment (Tax Reform No. 1) Act 2026, Schedule 4 — https://www.legislation.gov.au/C2026A00049
    stdDeduction: 1000,
  },
  "2025-26": {
    label: "2025–26",
    // Resident rates 2025–26: nil to $18,200; 16c to $45,000; 30c to $135,000; 37c to $190,000; 45c above.
    // https://www.ato.gov.au/tax-rates-and-codes/tax-rates-australian-residents
    brackets: [[18200, 0], [45000, 0.16], [135000, 0.3], [190000, 0.37], [1e15, 0.45]],
    // HELP 2025–26: nil to $67,000; 15c over $67,000 to $125,000; $8,700 + 17c over $125,000 to $179,285; 10% of total above.
    // https://www.ato.gov.au/tax-rates-and-codes/study-and-training-support-loans-rates-and-repayment-thresholds
    help: { min: 67000, mid: 125000, midBase: 8700, top: 179285 },
    // Medicare levy reduction thresholds 2025–26 (single): lower $28,011, upper $35,013.
    // https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-for-low-income-earners
    mlLower: 28011,
    mlUpper: 35013,
    mlAssumed: false,
    // SG 12% (1 July 2025 – 30 June 2026). Max contribution base was quarterly: $62,500 a quarter (= $250,000 a year).
    // https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/super-guarantee
    sgRate: 0.12,
    sgMaxBase: 250000,
    stdDeduction: 0,
  },
};

/** Australian resident tax for one income year. Y = one entry of AU_TAX_YEARS. */
export function auIncomeTax(gross, workExp, otherDed, useStd, withHelp, Y) {
  gross = Math.max(0, gross || 0);
  var work = Math.max(0, workExp || 0);
  // Standard deduction: the lesser of $1,000 and labour income, reduced by other work-related deductions,
  // so work deductions in total = the greater of itemised expenses and the standard amount.
  if (useStd && Y.stdDeduction > 0) work = Math.max(work, Math.min(Y.stdDeduction, gross));
  var ti = Math.max(0, Math.floor(gross - work - Math.max(0, otherDed || 0)));
  var tax = 0;
  var lo = 0;
  for (var i = 0; i < Y.brackets.length; i++) {
    var top = Y.brackets[i][0];
    if (ti > lo) tax += (Math.min(ti, top) - lo) * Y.brackets[i][1];
    lo = top;
  }
  // Low income tax offset (LITO): $700 to $37,500; minus 5c per $1 to $45,000; then $325 minus 1.5c per $1 to $66,667.
  // https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset
  var lito = ti <= 37500 ? 700 : ti <= 45000 ? 700 - 0.05 * (ti - 37500) : ti <= 66667 ? 325 - 0.015 * (ti - 45000) : 0;
  lito = Math.min(Math.max(0, lito), tax); // non-refundable; cannot reduce the Medicare levy
  var incomeTax = tax - lito;
  // Medicare levy 2%, shaded in at 10c per $1 above the lower threshold.
  var ml = ti <= Y.mlLower ? 0 : ti <= Y.mlUpper ? 0.1 * (ti - Y.mlLower) : 0.02 * ti;
  var help = 0;
  if (withHelp) {
    var H = Y.help;
    help = ti <= H.min ? 0 : ti <= H.mid ? 0.15 * (ti - H.min) : ti <= H.top ? H.midBase + 0.17 * (ti - H.mid) : 0.1 * ti;
  }
  return {
    taxable: ti,
    grossTax: tax,
    lito: lito,
    incomeTax: incomeTax,
    medicare: ml,
    help: help,
    net: gross - incomeTax - ml - help,
  };
}

/* =====================================================================
 * Australia — home loan repayments with offset & extra repayments
 * ===================================================================== */

/** Level repayment for principal p, periodic rate r, n periods. */
export function loanPmt(p, r, n) {
  if (n <= 0) return 0;
  if (!r) return p / n;
  return (p * r) / (1 - Math.pow(1 + r, -n));
}

/**
 * Australian home loan. k = repayments a year (12, 26, 52).
 * mode "true": repayment amortises the loan over the term at rate/k.
 * mode "split": monthly repayment ÷ 2 (fortnightly) or ÷ 4 (weekly) — the common "accelerated" approach.
 * Interest each period is charged on (balance − offset). Extra is added to every repayment.
 */
export function auMortgage(P, ratePct, years, k, mode, offset, extra) {
  var r = ratePct / 100;
  var monthly = loanPmt(P, r / 12, Math.round(years * 12));
  var i = r / k;
  var pay = k === 12 ? monthly : mode === "split" ? monthly / (k === 26 ? 2 : 4) : loanPmt(P, i, Math.round(years * k));
  function run(off, add) {
    var bal = P;
    var interest = 0;
    var n = 0;
    var cap = k * 100;
    while (bal > 0.005 && n < cap) {
      var it = Math.max(0, bal - off) * i;
      interest += it;
      var due = pay + add;
      if (bal + it <= due) {
        bal = 0;
      } else {
        bal = bal + it - due;
      }
      n++;
    }
    return { periods: n, interest: interest, paidOff: bal <= 0.005 };
  }
  var base = run(0, 0);
  var withX = run(Math.max(0, offset || 0), Math.max(0, extra || 0));
  return { monthly: monthly, payment: pay, base: base, actual: withX };
}

/* =====================================================================
 * Canada — federal + provincial income tax, CPP, EI (2026)
 * ===================================================================== */

export const CA_2026 = {
  // Federal 2026: 14% to $58,523; 20.5% to $117,045; 26% to $181,440; 29% to $258,482; 33% above.
  // https://www.canada.ca/en/revenue-agency/services/tax/individuals/tax-rates-brackets/current-year.html
  fed: [[58523, 0.14], [117045, 0.205], [181440, 0.26], [258482, 0.29], [1e15, 0.33]],
  // Federal BPA 2026: $16,452 if net income ≤ $181,440, falling to $14,829 at $258,482 (T4127 122nd ed., Jan 2026).
  // https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jan-122nd-edition-effective-january-1-2026/t4127-jan-payroll-deductions-formulas-computer-programs.html
  bpaMax: 16452,
  bpaMin: 14829,
  bpaFrom: 181440,
  bpaTo: 258482,
  // Canada employment amount 2026: $1,501 (T4127 Table 8.2, same source). Credits use the lowest federal rate, 14%.
  cea: 1501,
  fedLow: 0.14,
  // CPP 2026: YMPE $74,600, basic exemption $3,500, employee rate 5.95% (4.95% base + 1% first additional), max $4,230.45.
  // CPP2: 4% on earnings from $74,600 to YAMPE $85,000, max $416. (T4127 Table 8.3–8.6 CSVs)
  // https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/cpp-qpp-ttl-01-26e.csv
  ympe: 74600,
  yampe: 85000,
  cppExempt: 3500,
  cppRate: 0.0595,
  cppBaseRate: 0.0495,
  cppMax: 4230.45,
  cpp2Rate: 0.04,
  cpp2Max: 416,
  // EI 2026 (outside Quebec): max insurable earnings $68,900, employee rate 1.63%, max premium $1,123.07.
  // https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/ei-01-26e.csv
  eiMax: 68900,
  eiRate: 0.0163,
  eiPremMax: 1123.07,
  prov: {
    // Ontario 2026 brackets — current-year page above. BPA $12,989; surtax 20% over $5,818 and 36% over $7,446 of
    // basic Ontario tax; Ontario tax reduction basic $300; Ontario Health Premium schedule (T4127 122nd ed. Step 5 & Table 8.2).
    ON: { name: "Ontario", br: [[53891, 0.0505], [107785, 0.0915], [150000, 0.1116], [220000, 0.1216], [1e15, 0.1316]], bpa: 12989 },
    // British Columbia 2026: lowest rate raised to 5.60% (BC Budget, 17 Feb 2026, per T4127 123rd ed. July 2026);
    // BPA $13,216; BC tax reduction basic amount $690 for 2026 (same source). Reduction threshold $25,570 and 3.56%
    // phase-out are from the Jan 2026 edition (not restated in July).
    // https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026/t4127-jul-payroll-deductions-formulas.html
    BC: { name: "British Columbia", br: [[50363, 0.056], [100728, 0.077], [115648, 0.105], [140430, 0.1229], [190405, 0.147], [265545, 0.168], [1e15, 0.205]], bpa: 13216 },
    // Alberta 2026: new 8% first bracket; BPA $22,769; supplemental credit 25% of (credits − $4,896) (T4127 122nd ed., Alberta K5P).
    AB: { name: "Alberta", br: [[61200, 0.08], [154259, 0.1], [185111, 0.12], [246813, 0.13], [370220, 0.14], [1e15, 0.15]], bpa: 22769 },
    // Saskatchewan 2026 brackets (current-year page); BPA $20,381 (T4127 Table 8.2).
    SK: { name: "Saskatchewan", br: [[54532, 0.105], [155805, 0.125], [1e15, 0.145]], bpa: 20381 },
    // Nova Scotia 2026 brackets (current-year page); BPA $11,932 (T4127 Table 8.2).
    NS: { name: "Nova Scotia", br: [[30995, 0.0879], [61991, 0.1495], [97417, 0.1667], [157124, 0.175], [1e15, 0.21]], bpa: 11932 },
    // New Brunswick 2026 brackets (current-year page); BPA $13,664 (T4127 Table 8.2).
    NB: { name: "New Brunswick", br: [[52333, 0.094], [104666, 0.14], [193861, 0.16], [1e15, 0.195]], bpa: 13664 },
  },
};

/** Canadian 2026 tax for an employee. C = CA_2026. Returns federal, provincial, CPP, EI and take-home. */
export function caIncomeTax(income, rrsp, provCode, withCppEi, C) {
  income = Math.max(0, income || 0);
  function slab(x, br) {
    var t = 0;
    var lo = 0;
    for (var i = 0; i < br.length; i++) {
      if (x > lo) t += (Math.min(x, br[i][0]) - lo) * br[i][1];
      lo = br[i][0];
    }
    return t;
  }
  var cpp = 0;
  var cpp2 = 0;
  var ei = 0;
  if (withCppEi) {
    cpp = Math.min(C.cppMax, Math.max(0, Math.min(income, C.ympe) - C.cppExempt) * C.cppRate);
    cpp2 = Math.min(C.cpp2Max, Math.max(0, Math.min(income, C.yampe) - C.ympe) * C.cpp2Rate);
    ei = Math.min(C.eiPremMax, Math.min(income, C.eiMax) * C.eiRate);
  }
  var cppBase = (cpp * C.cppBaseRate) / C.cppRate; // credit portion (4.95 / 5.95)
  var cppEnh = cpp - cppBase + cpp2; // first + second additional: deducted from income (line 22215)
  var taxable = Math.max(0, income - cppEnh - Math.max(0, rrsp || 0));
  var bpa =
    taxable <= C.bpaFrom
      ? C.bpaMax
      : taxable >= C.bpaTo
        ? C.bpaMin
        : C.bpaMax - ((taxable - C.bpaFrom) * (C.bpaMax - C.bpaMin)) / (C.bpaTo - C.bpaFrom);
  var fedCredits = C.fedLow * (bpa + cppBase + ei + Math.min(C.cea, income));
  var fedBasic = slab(taxable, C.fed);
  var fed = Math.max(0, fedBasic - fedCredits);
  var P = C.prov[provCode];
  var low = P.br[0][1];
  var pCredits = low * (P.bpa + cppBase + ei);
  var t4 = Math.max(0, slab(taxable, P.br) - pCredits);
  var surtax = 0;
  var ohp = 0;
  var reduction = 0;
  if (provCode === "AB") {
    reduction = Math.min(t4, Math.max(0, (pCredits - 4896) * 0.25)); // Alberta supplemental tax credit
  }
  if (provCode === "ON") {
    surtax = (t4 > 5818 ? 0.2 * (t4 - 5818) : 0) + (t4 > 7446 ? 0.36 * (t4 - 7446) : 0);
    reduction = Math.max(0, Math.min(t4 + surtax, 2 * 300 - (t4 + surtax)));
    var A = taxable;
    ohp =
      A <= 20000
        ? 0
        : A <= 36000
          ? Math.min(300, 0.06 * (A - 20000))
          : A <= 48000
            ? Math.min(450, 300 + 0.06 * (A - 36000))
            : A <= 72000
              ? Math.min(600, 450 + 0.25 * (A - 48000))
              : A <= 200000
                ? Math.min(750, 600 + 0.25 * (A - 72000))
                : Math.min(900, 750 + 0.25 * (A - 200000));
  }
  if (provCode === "BC") {
    var red = taxable <= 25570 ? 690 : Math.max(0, 690 - (taxable - 25570) * 0.0356);
    reduction = Math.min(t4, red);
  }
  var prov = Math.max(0, t4 + surtax - reduction) + ohp;
  var net = income - fed - prov - cpp - cpp2 - ei;
  return {
    taxable: taxable,
    fed: fed,
    prov: prov,
    surtax: surtax,
    ohp: ohp,
    reduction: reduction,
    cpp: cpp + cpp2,
    cpp2: cpp2,
    ei: ei,
    net: net,
  };
}

/* =====================================================================
 * Canada — mortgage (semi-annual compounding, CMHC insurance)
 * ===================================================================== */

/** Minimum down payment. https://www.canada.ca/en/financial-consumer-agency/services/mortgages/down-payment.html
 * 5% of the first $500,000; 10% of the portion from $500,000 to $1.5M; 20% at $1.5M or more (cap raised to $1.5M on
 * 15 Dec 2024: https://www.canada.ca/en/department-finance/news/2024/12/boldest-mortgage-reforms-in-decades-come-into-force-today.html). */
export function caMinDown(price) {
  if (price <= 500000) return price * 0.05;
  if (price < 1500000) return 25000 + (price - 500000) * 0.1;
  return price * 0.2;
}

/** CMHC homeowner premium on total loan by loan-to-value; null if LTV above 95%.
 * https://www.cmhc-schl.gc.ca/professionals/project-funding-and-mortgage-financing/mortgage-loan-insurance/mortgage-loan-insurance-homeownership-programs/premium-information-for-homeowner-and-small-rental-loans
 * Amortization beyond 25 years: +0.20% surcharge (same page). */
export function caPremiumRate(ltv) {
  if (ltv <= 0.65) return 0.006;
  if (ltv <= 0.75) return 0.017;
  if (ltv <= 0.8) return 0.024;
  if (ltv <= 0.85) return 0.028;
  if (ltv <= 0.9) return 0.031;
  if (ltv <= 0.95) return 0.04;
  return null;
}

/** Periodic rate for a fixed rate compounded semi-annually, paid k times a year: (1 + r/2)^(2/k) − 1. */
export function caPeriodRate(ratePct, k) {
  return Math.pow(1 + ratePct / 200, 2 / k) - 1;
}

/** Canadian payment schedule. freq: monthly | biweekly | accbiweekly | weekly | accweekly. */
export function caMortgage(loan, ratePct, years, freq) {
  var kMap = { monthly: 12, biweekly: 26, accbiweekly: 26, weekly: 52, accweekly: 52 };
  var k = kMap[freq] || 12;
  var monthly = loanPmt(loan, caPeriodRate(ratePct, 12), years * 12);
  var i = caPeriodRate(ratePct, k);
  var pay = freq === "accbiweekly" ? monthly / 2 : freq === "accweekly" ? monthly / 4 : k === 12 ? monthly : loanPmt(loan, i, years * k);
  var bal = loan;
  var interest = 0;
  var n = 0;
  while (bal > 0.005 && n < k * 60) {
    var it = bal * i;
    interest += it;
    bal = bal + it <= pay ? 0 : bal + it - pay;
    n++;
  }
  return { k: k, monthly: monthly, payment: pay, periods: n, interest: interest };
}

/* =====================================================================
 * Pages
 * ===================================================================== */

const AU_YEARS_JSON = JSON.stringify(AU_TAX_YEARS);
const CA_JSON = JSON.stringify(CA_2026);

export function batch58Tools(ad) {
  return [
    {
      path: "/australia-income-tax-calculator.html",
      file: "australia-income-tax-calculator.html",
      category: "calculators",
      title: "Australia Income Tax Calculator 2026–27 — Take-Home Pay",
      desc: "Work out Australian resident income tax, Medicare levy, LITO, HELP repayments and take-home pay for 2026–27 or 2025–26, with employer super shown separately.",
      card: "Australia income tax",
      cardDesc: "Tax, Medicare & take-home (AUD).",
      body: `<h1>Australia income tax calculator (2026–27)</h1>
<p class="prose" style="font-size:0.9rem">Resident individual rates from the ATO: the <strong>first rate is 15%</strong> from 1 July 2026 (16% in 2025–26), plus the <strong>2% Medicare levy</strong>, the <strong>low income tax offset</strong> and optional <strong>HELP</strong> repayments. Employer super (12%) is shown separately. An estimate, not tax advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="year">Income year</label><select id="year"><option value="2026-27" selected>2026–27 (1 Jul 2026 – 30 Jun 2027)</option><option value="2025-26">2025–26 (1 Jul 2025 – 30 Jun 2026)</option></select>
<label for="salary">Annual salary or wages (A$)</label><input id="salary" type="number" min="0" step="100" value="90000" />
<label><input type="checkbox" id="incsuper" /> My figure includes super (a total package)</label>
<label for="work">Work-related expenses you'll claim (A$)</label><input id="work" type="number" min="0" step="10" value="0" />
<label for="other">Other deductions — donations, tax agent fees (A$)</label><input id="other" type="number" min="0" step="10" value="0" />
<label><input type="checkbox" id="std" /> Use the $1,000 standard deduction for work expenses (2026–27 onwards)</label>
<label><input type="checkbox" id="help" /> I have a HELP / HECS or other study loan</label>
<button type="button" class="primary" id="go">Calculate take-home pay</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tax">—</strong>Income tax (after LITO)</div>
<div class="stat"><strong id="ml">—</strong>Medicare levy</div>
<div class="stat"><strong id="hl">—</strong>HELP repayment</div>
<div class="stat"><strong id="net">—</strong>Take-home a year</div>
<div class="stat"><strong id="mon">—</strong>Per month</div>
<div class="stat"><strong id="fn">—</strong>Per fortnight</div>
<div class="stat"><strong id="wk">—</strong>Per week</div>
<div class="stat"><strong id="avg">—</strong>Average rate</div>
<div class="stat"><strong id="marg">—</strong>Marginal rate</div>
<div class="stat"><strong id="sup">—</strong>Employer super (on top)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
var AU_TAX_YEARS=${AU_YEARS_JSON};
${auIncomeTax.toString()}
function aud(n,d){ return (n<0?'−':'')+'A$'+Math.abs(n).toLocaleString('en-AU',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); }
function num(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
document.getElementById('go').onclick=function(){
  var out=document.getElementById('out');
  var Y=AU_TAX_YEARS[document.getElementById('year').value]||AU_TAX_YEARS['2026-27'];
  var entered=num('salary'), work=num('work'), other=num('other');
  if(!(entered>=0)||entered>1e9){ out.textContent='Enter an annual salary of A$0 or more.'; return; }
  if(!(work>=0)) work=0; if(!(other>=0)) other=0;
  var gross=entered, sup;
  if(document.getElementById('incsuper').checked){
    gross=entered/(1+Y.sgRate);
    if(gross>Y.sgMaxBase){ sup=Y.sgMaxBase*Y.sgRate; gross=entered-sup; } else { sup=entered-gross; }
  } else { sup=Math.min(gross,Y.sgMaxBase)*Y.sgRate; }
  var useStd=document.getElementById('std').checked, help=document.getElementById('help').checked;
  var r=auIncomeTax(gross,work,other,useStd,help,Y);
  var r2=auIncomeTax(gross+100,work,other,useStd,help,Y);
  var marg=((r2.incomeTax+r2.medicare+r2.help)-(r.incomeTax+r.medicare+r.help))/100;
  var withheld=r.incomeTax+r.medicare+r.help;
  document.getElementById('tax').textContent=aud(r.incomeTax);
  document.getElementById('ml').textContent=aud(r.medicare);
  document.getElementById('hl').textContent=help?aud(r.help):'—';
  document.getElementById('net').textContent=aud(r.net);
  document.getElementById('mon').textContent=aud(r.net/12);
  document.getElementById('fn').textContent=aud(r.net/26);
  document.getElementById('wk').textContent=aud(r.net/52);
  document.getElementById('avg').textContent=(gross>0?withheld/gross*100:0).toFixed(1)+'%';
  document.getElementById('marg').textContent=(marg*100).toFixed(1)+'%';
  document.getElementById('sup').textContent=aud(sup);
  var msg='Taxable income '+aud(r.taxable)+' ('+Y.label+'). Tax on taxable income '+aud(r.grossTax)+(r.lito>0?' less LITO '+aud(r.lito):'')+' = '+aud(r.incomeTax)+'.';
  if(document.getElementById('incsuper').checked) msg+=' Salary before super: '+aud(gross)+'.';
  if(useStd&&!Y.stdDeduction) msg+=' The $1,000 standard deduction starts in 2026–27, so it was not applied.';
  if(Y.mlAssumed) msg+=' Medicare levy low-income thresholds for 2026–27 are not yet published; 2025–26 thresholds are used.';
  if(help) msg+=' HELP is worked out on taxable income here; your real repayment income also adds reportable super, fringe benefits and net investment losses.';
  out.textContent=msg;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/australia-mortgage-calculator.html",
      file: "australia-mortgage-calculator.html",
      category: "calculators",
      title: "Australia Mortgage Calculator — Home Loan Repayments",
      desc: "Australian home loan repayment calculator: monthly, fortnightly or weekly repayments, offset account savings, extra repayments, total interest and time saved.",
      card: "Australia mortgage",
      cardDesc: "Repayments, offset & extras.",
      body: `<h1>Australia mortgage repayment calculator</h1>
<p class="prose" style="font-size:0.9rem">Principal-and-interest home loan repayments in Australian dollars, with an <strong>offset account</strong> and <strong>extra repayments</strong>. Compare a true fortnightly repayment with the popular <strong>half-the-monthly</strong> fortnightly option that pays the loan off sooner.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="loan">Loan amount (A$)</label><input id="loan" type="number" min="0" step="1000" value="600000" />
<label for="rate">Interest rate (% p.a.)</label><input id="rate" type="number" min="0" max="30" step="0.01" value="6.00" />
<label for="yrs">Loan term (years)</label><input id="yrs" type="number" min="1" max="40" step="1" value="30" />
<label for="freq">Repayment frequency</label><select id="freq"><option value="12" selected>Monthly</option><option value="26">Fortnightly</option><option value="52">Weekly</option></select>
<label for="mode">Fortnightly / weekly amount</label><select id="mode"><option value="split" selected>Half (or quarter) of the monthly repayment — pays off faster</option><option value="true">True equivalent — spread over the full term</option></select>
<label for="offset">Offset account balance (A$)</label><input id="offset" type="number" min="0" step="1000" value="0" />
<label for="extra">Extra repayment each period (A$)</label><input id="extra" type="number" min="0" step="10" value="0" />
<button type="button" class="primary" id="go">Calculate repayments</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="pay">—</strong>Repayment</div>
<div class="stat"><strong id="int">—</strong>Total interest</div>
<div class="stat"><strong id="time">—</strong>Time to repay</div>
<div class="stat"><strong id="saved">—</strong>Interest saved</div>
<div class="stat"><strong id="tsaved">—</strong>Time saved</div>
<div class="stat"><strong id="tot">—</strong>Total repaid</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${loanPmt.toString()}
${auMortgage.toString()}
function aud(n,d){ return 'A$'+n.toLocaleString('en-AU',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); }
function num(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
function span(periods,k){ var m=Math.round(periods*12/k); var y=Math.floor(m/12), mo=m%12; return (y?y+' yr ':'')+mo+' mo'; }
document.getElementById('go').onclick=function(){
  var out=document.getElementById('out');
  var P=num('loan'), rate=num('rate'), yrs=num('yrs'), k=parseInt(document.getElementById('freq').value,10);
  var mode=document.getElementById('mode').value, off=num('offset'), extra=num('extra');
  if(!(P>0)||P>1e9){ out.textContent='Enter a loan amount above A$0.'; return; }
  if(!(rate>=0)||rate>30){ out.textContent='Enter an interest rate between 0% and 30%.'; return; }
  if(!(yrs>=1)||yrs>40){ out.textContent='Enter a term between 1 and 40 years.'; return; }
  if(!(off>=0)) off=0; if(!(extra>=0)) extra=0;
  var r=auMortgage(P,rate,yrs,k,mode,off,extra);
  var a=r.actual, b=r.base;
  var label=k===12?'month':k===26?'fortnight':'week';
  document.getElementById('pay').textContent=aud(r.payment+extra,2)+'/'+label;
  document.getElementById('int').textContent=aud(a.interest);
  document.getElementById('time').textContent=span(a.periods,k);
  document.getElementById('saved').textContent=aud(Math.max(0,b.interest-a.interest));
  document.getElementById('tsaved').textContent=span(Math.max(0,b.periods-a.periods),k);
  document.getElementById('tot').textContent=aud(P+a.interest);
  var msg='Monthly repayment on '+aud(P)+' at '+rate+'% over '+yrs+' years: '+aud(r.monthly,2)+'.';
  if(k!==12) msg+=(mode==='split'?' Paying '+(k===26?'half':'a quarter')+' of that every '+label+' adds the equivalent of one extra monthly repayment a year, so the loan finishes in '+span(b.periods,k)+' without offset or extras.':' A true '+label+'ly repayment of '+aud(r.payment,2)+' repays the loan over the full '+yrs+' years.');
  if(off>0||extra>0) msg+=' Saved versus no offset or extras: '+aud(Math.max(0,b.interest-a.interest))+' interest and '+span(Math.max(0,b.periods-a.periods),k)+'.';
  if(!a.paidOff) msg+=' Repayments do not cover the interest, so the loan is never repaid.';
  msg+=' Interest is charged on the balance minus the offset each '+label+'; lenders calculate daily, so real figures differ slightly.';
  out.textContent=msg;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/canada-income-tax-calculator.html",
      file: "canada-income-tax-calculator.html",
      category: "calculators",
      title: "Canada Income Tax Calculator 2026 — Federal & Provincial",
      desc: "Estimate 2026 Canadian federal and provincial income tax, CPP, CPP2 and EI on employment income for Ontario, BC, Alberta, Saskatchewan, Nova Scotia and New Brunswick.",
      card: "Canada income tax",
      cardDesc: "2026 tax, CPP, EI & take-home.",
      body: `<h1>Canada income tax calculator (2026)</h1>
<p class="prose" style="font-size:0.9rem">2026 CRA brackets with the federal lowest rate at <strong>14%</strong>, provincial tax for <strong>Ontario, British Columbia, Alberta, Saskatchewan, Nova Scotia and New Brunswick</strong>, plus <strong>CPP, CPP2 and EI</strong> employee contributions. Quebec uses its own return—see the notes below. An estimate, not tax advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="prov">Province of residence on 31 December</label><select id="prov"><option value="ON" selected>Ontario</option><option value="BC">British Columbia</option><option value="AB">Alberta</option><option value="SK">Saskatchewan</option><option value="NS">Nova Scotia</option><option value="NB">New Brunswick</option></select>
<label for="inc">Annual employment income (C$)</label><input id="inc" type="number" min="0" step="100" value="80000" />
<label for="rrsp">RRSP and other deductions (C$)</label><input id="rrsp" type="number" min="0" step="100" value="0" />
<label><input type="checkbox" id="cppei" checked /> Deduct employee CPP and EI</label>
<button type="button" class="primary" id="go">Calculate take-home pay</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="fed">—</strong>Federal tax</div>
<div class="stat"><strong id="prv">—</strong>Provincial tax</div>
<div class="stat"><strong id="cpp">—</strong>CPP + CPP2</div>
<div class="stat"><strong id="ei">—</strong>EI premium</div>
<div class="stat"><strong id="net">—</strong>Take-home a year</div>
<div class="stat"><strong id="mon">—</strong>Per month</div>
<div class="stat"><strong id="bw">—</strong>Every two weeks</div>
<div class="stat"><strong id="avg">—</strong>Average rate</div>
<div class="stat"><strong id="marg">—</strong>Marginal rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
var CA_2026=${CA_JSON};
${caIncomeTax.toString()}
function cad(n,d){ return 'C$'+n.toLocaleString('en-CA',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); }
function num(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
document.getElementById('go').onclick=function(){
  var out=document.getElementById('out');
  var inc=num('inc'), rrsp=num('rrsp'), p=document.getElementById('prov').value, ce=document.getElementById('cppei').checked;
  if(!(inc>=0)||inc>1e9){ out.textContent='Enter annual employment income of C$0 or more.'; return; }
  if(!(rrsp>=0)) rrsp=0;
  if(!CA_2026.prov[p]) p='ON';
  var r=caIncomeTax(inc,rrsp,p,ce,CA_2026);
  var r2=caIncomeTax(inc+100,rrsp,p,ce,CA_2026);
  var take=function(x){ return x.fed+x.prov+x.cpp+x.ei; };
  var marg=(take(r2)-take(r))/100;
  var tax=r.fed+r.prov;
  document.getElementById('fed').textContent=cad(r.fed);
  document.getElementById('prv').textContent=cad(r.prov);
  document.getElementById('cpp').textContent=cad(r.cpp,2);
  document.getElementById('ei').textContent=cad(r.ei,2);
  document.getElementById('net').textContent=cad(r.net);
  document.getElementById('mon').textContent=cad(r.net/12);
  document.getElementById('bw').textContent=cad(r.net/26);
  document.getElementById('avg').textContent=(inc>0?(tax+r.cpp+r.ei)/inc*100:0).toFixed(1)+'%';
  document.getElementById('marg').textContent=(marg*100).toFixed(1)+'%';
  var msg='Taxable income '+cad(r.taxable)+' in '+CA_2026.prov[p].name+'. Income tax '+cad(tax)+' ('+(inc>0?tax/inc*100:0).toFixed(1)+'% of income).';
  if(p==='ON') msg+=' Ontario tax includes surtax '+cad(r.surtax)+' and Health Premium '+cad(r.ohp)+(r.reduction>0?', less the Ontario tax reduction '+cad(r.reduction):'')+'.';
  if(p==='AB'&&r.reduction>0) msg+=' Includes the Alberta supplemental credit of '+cad(r.reduction)+'.';
  if(p==='BC'&&r.reduction>0) msg+=' Includes the BC tax reduction of '+cad(r.reduction)+'.';
  if(ce&&r.cpp2>0) msg+=' CPP2 (4% between $74,600 and $85,000) is '+cad(r.cpp2,2)+'.';
  msg+=' Marginal rate includes CPP/EI where they still apply. Refundable credits (GST/HST credit, Canada Workers Benefit) are not included.';
  out.textContent=msg;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/canada-mortgage-calculator.html",
      file: "canada-mortgage-calculator.html",
      category: "calculators",
      title: "Canada Mortgage Calculator — CMHC, Payments & Stress Test",
      desc: "Canadian mortgage payment calculator with semi-annual compounding, minimum down payment, CMHC insurance premium, accelerated bi-weekly payments and the stress test rate.",
      card: "Canada mortgage",
      cardDesc: "CMHC premium & payments.",
      body: `<h1>Canada mortgage calculator</h1>
<p class="prose" style="font-size:0.9rem">Fixed-rate Canadian mortgages compound <strong>semi-annually</strong>, so the monthly rate is (1 + r/2)<sup>1/6</sup> − 1. This calculator checks the <strong>minimum down payment</strong>, adds the <strong>CMHC insurance premium</strong> when you put down less than 20%, and shows the <strong>stress-test</strong> qualifying payment.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="price">Home price (C$)</label><input id="price" type="number" min="0" step="1000" value="600000" />
<label for="down">Down payment (C$)</label><input id="down" type="number" min="0" step="1000" value="60000" />
<label for="rate">Interest rate (% fixed)</label><input id="rate" type="number" min="0" max="25" step="0.01" value="4.50" />
<label for="amort">Amortization</label><select id="amort"><option value="25" selected>25 years</option><option value="30">30 years</option></select>
<label><input type="checkbox" id="ftb" /> First-time buyer or buying a newly built home (30-year insured amortization allowed)</label>
<label for="freq">Payment frequency</label><select id="freq"><option value="monthly" selected>Monthly</option><option value="biweekly">Bi-weekly</option><option value="accbiweekly">Accelerated bi-weekly</option><option value="weekly">Weekly</option><option value="accweekly">Accelerated weekly</option></select>
<button type="button" class="primary" id="go">Calculate payment</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="pay">—</strong>Payment</div>
<div class="stat"><strong id="mort">—</strong>Total mortgage</div>
<div class="stat"><strong id="prem">—</strong>CMHC premium</div>
<div class="stat"><strong id="int">—</strong>Total interest</div>
<div class="stat"><strong id="mind">—</strong>Minimum down payment</div>
<div class="stat"><strong id="qual">—</strong>Stress-test payment (monthly)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${loanPmt.toString()}
${caMinDown.toString()}
${caPremiumRate.toString()}
${caPeriodRate.toString()}
${caMortgage.toString()}
function cad(n,d){ return 'C$'+n.toLocaleString('en-CA',{minimumFractionDigits:d||0,maximumFractionDigits:d||0}); }
function num(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
function clear(){ ['pay','mort','prem','int','qual','mind'].forEach(function(id){ document.getElementById(id).textContent='—'; }); }
document.getElementById('go').onclick=function(){
  var out=document.getElementById('out');
  var price=num('price'), down=num('down'), rate=num('rate'), yrs=parseInt(document.getElementById('amort').value,10);
  var freq=document.getElementById('freq').value, ftb=document.getElementById('ftb').checked;
  if(!(price>0)||price>1e9){ clear(); out.textContent='Enter a home price above C$0.'; return; }
  if(!(down>=0)||down>=price){ clear(); out.textContent='Enter a down payment of C$0 or more and less than the price.'; return; }
  if(!(rate>=0)||rate>25){ clear(); out.textContent='Enter an interest rate between 0% and 25%.'; return; }
  var minD=caMinDown(price);
  if(down+0.005<minD){ clear(); document.getElementById('mind').textContent=cad(minD); out.textContent='The minimum down payment on '+cad(price)+' is '+cad(minD)+(price>=1500000?' (20% — homes priced at $1.5 million or more cannot be insured).':' (5% of the first $500,000 and 10% of the portion above $500,000).'); return; }
  document.getElementById('mind').textContent=cad(minD);
  var base=price-down, ltv=Math.round(base/price*10000)/10000, insured=ltv>0.8;
  var note='';
  if(insured&&yrs===30&&!ftb){ clear(); document.getElementById('mind').textContent=cad(minD); out.textContent='Insured mortgages (under 20% down) can use a 30-year amortization only for first-time buyers or newly built homes. Tick the box if that applies, or choose 25 years.'; return; }
  var premRate=0;
  if(insured){ premRate=caPremiumRate(ltv)+(yrs>25?0.002:0); }
  var premium=base*premRate, loan=base+premium;
  var m=caMortgage(loan,rate,yrs,freq);
  var qRate=Math.max(rate+2,5.25);
  var q=loanPmt(loan,caPeriodRate(qRate,12),yrs*12);
  var lbl={monthly:'month',biweekly:'2 weeks',accbiweekly:'2 weeks',weekly:'week',accweekly:'week'}[freq];
  document.getElementById('pay').textContent=cad(m.payment,2)+'/'+lbl;
  document.getElementById('mort').textContent=cad(loan);
  document.getElementById('prem').textContent=insured?cad(premium)+' ('+(premRate*100).toFixed(2)+'%)':'Not required';
  document.getElementById('int').textContent=cad(m.interest);
  document.getElementById('qual').textContent=cad(q,2);
  var yrsTaken=m.periods/m.k;
  note='Loan-to-value '+(ltv*100).toFixed(2)+'%. Effective monthly rate '+(caPeriodRate(rate,12)*100).toFixed(4)+'% (semi-annual compounding). Monthly equivalent '+cad(m.monthly,2)+'.';
  if(freq==='accbiweekly'||freq==='accweekly') note+=' Accelerated payments clear the mortgage in about '+yrsTaken.toFixed(1)+' years instead of '+yrs+'.';
  if(insured) note+=' The premium is added to the mortgage'+(yrs>25?' and includes the 0.20% surcharge for amortizations over 25 years':'')+'; in Ontario, Quebec and Saskatchewan provincial sales tax on the premium is paid up front.';
  else note+=' With 20% or more down, mortgage default insurance is normally not required.';
  note+=' Stress test: you must qualify at '+qRate.toFixed(2)+'% (the greater of your rate + 2% or 5.25%). Total interest assumes today\\'s rate for the whole amortization.';
  out.textContent=note;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
