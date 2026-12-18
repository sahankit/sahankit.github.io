/** SEO for batch 58 — Australia & Canada income tax and mortgage calculators.
 * Reference tables are computed with the same functions the live calculators embed (tools-batch58.mjs). */

import {
  AU_TAX_YEARS,
  auIncomeTax,
  auMortgage,
  CA_2026,
  caIncomeTax,
  caMortgage,
  caPeriodRate,
  loanPmt,
} from "./tools-batch58.mjs";

const aud = (n, d = 0) =>
  "A$" + n.toLocaleString("en-AU", { minimumFractionDigits: d, maximumFractionDigits: d });
const cad = (n, d = 0) =>
  "C$" + n.toLocaleString("en-CA", { minimumFractionDigits: d, maximumFractionDigits: d });
const yrsMo = (periods, k) => {
  const m = Math.round((periods * 12) / k);
  const y = Math.floor(m / 12);
  const mo = m % 12;
  return (y ? `${y} yr ` : "") + `${mo} mo`;
};

/* ---------- Australia income tax ---------- */
const AU26 = AU_TAX_YEARS["2026-27"];
const AU25 = AU_TAX_YEARS["2025-26"];
const au90 = auIncomeTax(90000, 0, 0, false, false, AU26);
const au90prev = auIncomeTax(90000, 0, 0, false, false, AU25);
const auTaxRows = [45000, 60000, 75000, 90000, 100000, 120000, 150000, 200000].map((s) => {
  const r = auIncomeTax(s, 0, 0, false, false, AU26);
  const p = auIncomeTax(s, 0, 0, false, false, AU25);
  return [
    aud(s),
    aud(r.incomeTax),
    aud(r.medicare),
    aud(r.net),
    aud(r.net / 26),
    "+" + aud(r.net - p.net),
  ];
});

/* ---------- Australia mortgage ---------- */
const AU_RATE = 6;
const auMortRows = [400000, 500000, 600000, 750000, 900000, 1000000].map((p) => {
  const m = auMortgage(p, AU_RATE, 30, 12, "split", 0, 0);
  const f = auMortgage(p, AU_RATE, 30, 26, "split", 0, 0);
  return [
    aud(p),
    aud(m.payment, 2),
    aud(f.payment, 2),
    aud(m.base.interest),
    aud(m.base.interest - f.base.interest),
    yrsMo(f.base.periods, 26),
  ];
});
const auOffsetRows = [0, 25000, 50000, 100000].map((o) => {
  const r = auMortgage(600000, AU_RATE, 30, 12, "split", o, 0);
  return [aud(o), aud(r.actual.interest), aud(r.base.interest - r.actual.interest), yrsMo(r.actual.periods, 12)];
});
const au600 = auMortgage(600000, AU_RATE, 30, 12, "split", 0, 0);
const auOff50 = auMortgage(600000, AU_RATE, 30, 12, "split", 50000, 0);

/* ---------- Canada income tax ---------- */
const caProvs = ["ON", "BC", "AB", "SK", "NS", "NB"];
const caTaxRows = [50000, 75000, 100000, 150000].map((inc) => [
  cad(inc),
  ...caProvs.map((p) => cad(caIncomeTax(inc, 0, p, true, CA_2026).net)),
]);
const caOn80 = caIncomeTax(80000, 0, "ON", true, CA_2026);

/* ---------- Canada mortgage ---------- */
const CA_LOAN = 500000;
const caMortRows = [3.5, 4, 4.5, 5, 5.5].map((rate) => {
  const m25 = caMortgage(CA_LOAN, rate, 25, "monthly");
  const m30 = caMortgage(CA_LOAN, rate, 30, "monthly");
  const acc = caMortgage(CA_LOAN, rate, 25, "accbiweekly");
  return [
    rate.toFixed(2) + "%",
    cad(m25.payment, 2),
    cad(m30.payment, 2),
    cad(acc.payment, 2),
    (acc.periods / 26).toFixed(1) + " yrs",
    cad(loanPmt(CA_LOAN, caPeriodRate(Math.max(rate + 2, 5.25), 12), 300), 2),
  ];
});
const ca500at5 = caMortgage(500000, 5, 25, "monthly");

export const batch58PageSeo = {
  "australia-income-tax-calculator.html": {
    metaTitle: "Australia Income Tax Calculator 2026–27 — Take-Home Pay",
    metaDescription:
      "Free Australian tax calculator for 2026–27: income tax at the new 15% rate, Medicare levy, LITO, HELP and take-home pay per week, fortnight or month.",
    keywords:
      "australia income tax calculator, tax calculator australia 2026-27, take home pay calculator australia, pay calculator australia, ato tax calculator, salary calculator australia, medicare levy calculator, hecs help repayment calculator",
    sitemapPriority: "0.92",
    directAnswer: `On a ${aud(90000)} salary in 2026–27, an Australian resident pays ${aud(au90.incomeTax)} income tax plus ${aud(au90.medicare)} Medicare levy, leaving ${aud(au90.net)} a year (${aud(au90.net / 26)} a fortnight). That is ${aud(au90.net - au90prev.net)} more than in 2025–26 because the 16% rate fell to 15% on 1 July 2026.`,
    sections: [
      {
        h2: "Australian resident tax rates for 2026–27",
        paragraphs: [
          "The ATO's resident tax rates for the 2026–27 income year (1 July 2026 to 30 June 2027) keep the same thresholds as 2025–26. The only change is the first rate, cut from 16% to 15% by the Treasury Laws Amendment (More Cost of Living Relief) Act 2025. The same Act cuts it again to 14% from 1 July 2027.",
          "Anyone with taxable income above $45,000 saves $268 a year: 1 cent on each of the 26,800 dollars between $18,201 and $45,000. Choose 2025–26 in the year selector for the return you lodge after 30 June 2026.",
        ],
        table: {
          headers: ["Taxable income", "2026–27 tax", "2025–26 tax"],
          rows: [
            ["$0 – $18,200", "Nil", "Nil"],
            ["$18,201 – $45,000", "15c for each $1 over $18,200", "16c for each $1 over $18,200"],
            ["$45,001 – $135,000", "$4,020 + 30c for each $1 over $45,000", "$4,288 + 30c for each $1 over $45,000"],
            ["$135,001 – $190,000", "$31,020 + 37c for each $1 over $135,000", "$31,288 + 37c for each $1 over $135,000"],
            ["$190,001 and over", "$51,370 + 45c for each $1 over $190,000", "$51,638 + 45c for each $1 over $190,000"],
          ],
        },
      },
      {
        h2: "Take-home pay at common salaries (2026–27)",
        paragraphs: [
          "Calculated with this tool's own formula for a resident with no deductions, no HELP debt and the full tax-free threshold. The last column is the extra take-home pay compared with 2025–26.",
        ],
        table: {
          headers: ["Salary", "Income tax", "Medicare levy", "Take-home / year", "Per fortnight", "vs 2025–26"],
          rows: auTaxRows,
        },
      },
      {
        h2: "What the calculator includes",
        list: [
          "<strong>Low income tax offset (LITO):</strong> up to $700 for taxable income to $37,500, reducing by 5c per dollar to $45,000 and then 1.5c per dollar until it runs out at $66,667. It only reduces income tax, not the Medicare levy.",
          "<strong>Medicare levy:</strong> 2% of taxable income. Singles pay nothing up to $28,011 and a reduced levy (10c per dollar over that) up to $35,013 — the ATO's 2025–26 thresholds, reused for 2026–27 until new ones are published. The Medicare levy surcharge is not included.",
          "<strong>HELP / HECS repayments:</strong> since 2025–26 compulsory repayments are marginal. In 2026–27 you repay nothing up to $69,528, 15c per dollar above that to $129,717, $9,028 plus 17c per dollar to $186,050, and 10% of all repayment income above that. The ATO adds reportable super, fringe benefits and net investment losses to repayment income. This tool uses taxable income only, so your real repayment can be higher.",
          "<strong>$1,000 standard deduction:</strong> from 2026–27 you can claim a flat $1,000 for work-related expenses instead of itemising them (Treasury Laws Amendment (Tax Reform No. 1) Act 2026). Tick the box and the calculator uses whichever is higher: $1,000 or the expenses you entered.",
          "<strong>Superannuation guarantee:</strong> your employer pays 12% of your earnings into super on top of your salary, up to the maximum contribution base ($270,830 for 2026–27). Tick 'includes super' if you were quoted a total package.",
        ],
      },
      {
        h2: "Average rate vs marginal rate",
        paragraphs: [
          "Your average rate is everything taken out (income tax, Medicare levy and HELP) divided by your salary. Your marginal rate is what you lose on the next $100 earned: usually 32% between $45,001 and $135,000 (30% tax plus 2% Medicare), a little more inside the LITO phase-out, and 47% or more with a HELP debt.",
          "These are estimates for full-year residents. Foreign residents and working holiday makers are taxed differently; check your actual return with the ATO's tools or a registered tax agent.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the tax-free threshold in Australia for 2026–27?",
        a: "It stays at $18,200 for Australian residents. You pay no income tax on the first $18,200, and 15c per dollar from $18,201 to $45,000.",
      },
      {
        q: "How much tax do I pay on $90,000 in Australia?",
        a: `In 2026–27: ${aud(au90.incomeTax)} income tax plus ${aud(au90.medicare)} Medicare levy, so take-home pay is about ${aud(au90.net)} a year, or ${aud(au90.net / 12)} a month.`,
      },
      {
        q: "Is super included in my take-home pay?",
        a: "No. The 12% super guarantee is paid by your employer into your super fund on top of your salary. It is shown separately. If your offer was a total package including super, tick 'my figure includes super'.",
      },
      {
        q: "Does the low income tax offset reduce the Medicare levy?",
        a: "No. LITO is a non-refundable offset that can only reduce income tax to zero. The Medicare levy is calculated separately.",
      },
      {
        q: "How are HELP repayments calculated from 2025–26?",
        a: "Repayments are now marginal: you pay 15% (then 17%) only on income above the threshold, not a percentage of your whole income. Above the top threshold ($186,050 in 2026–27) the repayment is 10% of total repayment income.",
      },
      {
        q: "When does the 14% tax rate start?",
        a: "From 1 July 2027 (the 2027–28 income year), the rate on income between $18,201 and $45,000 falls from 15% to 14%. A $250 Working Australians Tax Offset also starts in 2027–28.",
      },
    ],
    related: [
      { href: "/australia-mortgage-calculator/", label: "Australia mortgage calculator" },
      { href: "/canada-income-tax-calculator/", label: "Canada income tax calculator" },
      { href: "/salary-calculator/", label: "Salary calculator" },
      { href: "/paycheck-calculator/", label: "Paycheck calculator" },
      { href: "/uk-income-tax-calculator/", label: "UK income tax calculator" },
      { href: "/hourly-to-salary-calculator/", label: "Hourly to salary" },
      { href: "/compound-interest/", label: "Compound interest (super growth)" },
    ],
  },

  "australia-mortgage-calculator.html": {
    metaTitle: "Australia Mortgage Calculator — Repayments & Offset",
    metaDescription:
      "Australian home loan repayment calculator: monthly, fortnightly or weekly repayments, offset and extra repayment savings, total interest and time saved.",
    keywords:
      "mortgage calculator australia, home loan repayment calculator, home loan calculator australia, offset account calculator, extra repayment calculator, fortnightly mortgage repayments, mortgage repayments australia",
    sitemapPriority: "0.92",
    directAnswer: `A ${aud(600000)} home loan at ${AU_RATE}% over 30 years costs ${aud(au600.payment, 2)} a month and ${aud(au600.base.interest)} in total interest. Paying half the monthly amount every fortnight (${aud(au600.payment / 2, 2)}) clears it years earlier because you make 26 half-payments, the equivalent of 13 monthly repayments a year.`,
    sections: [
      {
        h2: "How home loan repayments are calculated",
        paragraphs: [
          "A principal-and-interest loan is repaid in equal instalments. Each repayment covers that period's interest first, and the rest reduces the balance. Early on most of the repayment is interest. The formula is repayment = P × r ÷ (1 − (1 + r)<sup>−n</sup>), where P is the loan, r is the annual rate divided by the number of repayments a year and n is the total number of repayments.",
          "Australian lenders usually calculate interest daily and charge it monthly, so real figures differ by a few dollars. Use this calculator to compare scenarios, and your lender's key facts sheet for exact numbers.",
        ],
      },
      {
        h2: "Fortnightly repayments: two different methods",
        paragraphs: [
          "<strong>Half the monthly repayment</strong> (the default) is what most Australian lenders mean by fortnightly repayments. Because a year has 26 fortnights, you pay the equivalent of 13 monthly repayments instead of 12. The extra repayment goes straight to principal, cutting years off the loan.",
          "A <strong>true fortnightly</strong> repayment is worked out so the loan still runs the full term. It is about monthly × 12 ÷ 26, and it saves only a little interest because interest is charged more often on a balance that falls slightly faster. Pick either in the calculator to see the difference.",
        ],
        table: {
          headers: ["Loan", "Monthly", "Fortnightly (half)", "Total interest (monthly)", "Interest saved (fortnightly)", "Paid off in"],
          rows: auMortRows,
        },
      },
      {
        h2: "Offset accounts and extra repayments",
        paragraphs: [
          "An offset account is a transaction account linked to your loan. Interest is charged on the loan balance minus the offset balance, so A$50,000 in offset on a A$600,000 loan means you pay interest on A$550,000. Because your repayment stays the same, more of each repayment reduces principal and the loan finishes sooner. The table below holds the offset balance constant at 6% over 30 years.",
          "Extra repayments work the same way but the money goes into the loan. You can usually redraw it, but it is less accessible than an offset. Fixed-rate loans often cap extra repayments, so check your contract.",
        ],
        table: {
          headers: ["Offset balance", "Total interest", "Interest saved", "Loan paid off in"],
          rows: auOffsetRows,
        },
      },
      {
        h2: "Other costs to budget for",
        list: [
          "<strong>Lenders mortgage insurance (LMI):</strong> usually charged when you borrow more than 80% of the property's value (LVR above 80%). It protects the lender, not you, and is often added to the loan. Government guarantee schemes can let eligible buyers avoid it. Ask your lender for a quote.",
          "<strong>Stamp duty:</strong> transfer duty is set by each state and territory, with different rates and first-home-buyer concessions. Check your state revenue office's calculator before you set a budget.",
          "<strong>Comparison rate:</strong> a single figure that combines the interest rate with most fees. For home loans it is calculated on a standard $150,000 loan over 25 years, so it is a guide for comparing lenders, not your personal cost.",
          "<strong>Rate changes:</strong> variable rates move with lenders' funding costs and the RBA cash rate. Check the current RBA cash rate and test your budget at a rate 2–3 points higher, since that is roughly the buffer banks use when assessing serviceability.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the repayments on a A$600,000 mortgage?",
        a: `At ${AU_RATE}% over 30 years: about ${aud(au600.payment, 2)} a month, or ${aud(au600.payment / 2, 2)} a fortnight if you pay half the monthly amount. Each 0.25% change in rate moves the monthly repayment by roughly A$100.`,
      },
      {
        q: "Is it better to pay fortnightly or monthly?",
        a: "Paying half your monthly repayment every fortnight means 26 half-payments a year, the same as 13 monthly repayments. That extra month's repayment each year can cut several years and tens of thousands of dollars of interest from a 30-year loan.",
      },
      {
        q: "How much does an offset account save?",
        a: `Every dollar in offset saves interest at your loan rate, tax-free. On a A$600,000 loan at ${AU_RATE}%, keeping A$50,000 in offset for the life of the loan saves about ${aud(auOff50.base.interest - auOff50.actual.interest)} in interest and ${yrsMo(auOff50.base.periods - auOff50.actual.periods, 12)}. Offset loans can carry higher fees, so compare the comparison rate.`,
      },
      {
        q: "When do I pay lenders mortgage insurance?",
        a: "Usually when your deposit is under 20% of the property value (an LVR above 80%). The premium depends on the lender, the loan size and the LVR.",
      },
      {
        q: "Does this calculator include stamp duty or fees?",
        a: "No. It covers principal and interest only. Add stamp duty, LMI, lender fees and conveyancing separately.",
      },
    ],
    related: [
      { href: "/australia-income-tax-calculator/", label: "Australia income tax calculator" },
      { href: "/canada-mortgage-calculator/", label: "Canada mortgage calculator" },
      { href: "/mortgage-calculator/", label: "Mortgage calculator" },
      { href: "/uk-mortgage-calculator/", label: "UK mortgage calculator" },
      { href: "/amortization-calculator/", label: "Amortization schedule" },
      { href: "/loan-to-value-calculator/", label: "Loan-to-value (LVR)" },
      { href: "/refinance-calculator/", label: "Refinance calculator" },
      { href: "/rent-vs-buy-calculator/", label: "Rent vs buy" },
    ],
  },

  "canada-income-tax-calculator.html": {
    metaTitle: "Canada Income Tax Calculator 2026 — Federal & Provincial",
    metaDescription:
      "Free 2026 Canadian income tax calculator: federal tax at the new 14% rate, provincial tax for ON, BC, AB, SK, NS and NB, CPP, CPP2, EI and take-home pay.",
    keywords:
      "canada income tax calculator, income tax calculator canada 2026, ontario tax calculator, bc tax calculator, alberta tax calculator, take home pay calculator canada, salary after tax canada, cpp ei calculator",
    sitemapPriority: "0.92",
    directAnswer: `On ${cad(80000)} of 2026 employment income in Ontario you pay about ${cad(caOn80.fed)} federal tax, ${cad(caOn80.prov)} Ontario tax (including the Health Premium), ${cad(caOn80.cpp, 2)} CPP and ${cad(caOn80.ei, 2)} EI, leaving roughly ${cad(caOn80.net)} a year, or ${cad(caOn80.net / 26)} every two weeks.`,
    sections: [
      {
        h2: "2026 federal tax brackets",
        paragraphs: [
          "For 2026 the lowest federal rate is 14% for the full year, down from 15% (2025 used a blended 14.5% because the cut started on 1 July 2025). Non-refundable credits such as the basic personal amount, CPP, EI and the Canada employment amount are also worth 14%.",
        ],
        table: {
          headers: ["Taxable income", "Federal rate"],
          rows: [
            ["$0 – $58,523", "14%"],
            ["$58,523 – $117,045", "20.5%"],
            ["$117,045 – $181,440", "26%"],
            ["$181,440 – $258,482", "29%"],
            ["Over $258,482", "33%"],
          ],
        },
      },
      {
        h2: "Take-home pay by province (2026)",
        paragraphs: [
          "Annual take-home pay for an employee with no other income or deductions, after federal and provincial tax, CPP, CPP2 and EI, calculated with this tool's formula.",
        ],
        table: {
          headers: ["Income", "Ontario", "British Columbia", "Alberta", "Saskatchewan", "Nova Scotia", "New Brunswick"],
          rows: caTaxRows,
        },
      },
      {
        h2: "How the calculation works",
        list: [
          "<strong>CPP:</strong> 5.95% of earnings between $3,500 and the 2026 YMPE of $74,600 (max $4,230.45), plus <strong>CPP2</strong> at 4% on earnings from $74,600 to $85,000 (max $416). The base 4.95% part earns a 14% tax credit; the enhanced 1% part and CPP2 are deducted from income.",
          "<strong>EI:</strong> 1.63% of insurable earnings up to $68,900 (max $1,123.07) outside Quebec.",
          "<strong>Basic personal amount:</strong> $16,452 federally, reduced to $14,829 between $181,440 and $258,482 of net income. Provincial BPAs: Ontario $12,989, BC $13,216, Alberta $22,769, Saskatchewan $20,381, Nova Scotia $11,932, New Brunswick $13,664.",
          "<strong>Ontario:</strong> surtax of 20% of basic Ontario tax over $5,818 plus 36% over $7,446, the Ontario Health Premium (up to $900), and the Ontario tax reduction for low incomes.",
          "<strong>British Columbia:</strong> the lowest rate rose to 5.60% for 2026, and the BC tax reduction for low incomes is $690. <strong>Alberta:</strong> the new 8% bracket on the first $61,200 and the supplemental credit are included.",
          "<strong>Not included:</strong> refundable credits (GST/HST credit, Canada Workers Benefit), the Nova Scotia and New Brunswick low-income tax reductions, pension income, dividends, capital gains and the federal top-up credit for very large credit claims.",
        ],
      },
      {
        h2: "Quebec and other provinces",
        paragraphs: [
          "Quebec residents file a separate provincial return with Revenu Québec, pay QPP (6.30% base rate) instead of CPP, have a lower EI rate (1.30%) plus QPIP, and get a 16.5% abatement on federal tax. Those rules are not modelled here. Manitoba, PEI, Newfoundland and Labrador and the territories are also not yet included. Manitoba is left out because the CRA's published 2026 bracket figures conflict between sources.",
          "Your actual tax depends on your full return. Use this as a planning estimate and check CRA's My Account or your payslip for withholding.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the lowest federal tax rate in Canada for 2026?",
        a: "14% on the first $58,523 of taxable income. It was 15% until 30 June 2025 and 14.5% for 2025 as a whole.",
      },
      {
        q: "How much tax do I pay on $80,000 in Ontario?",
        a: `About ${cad(caOn80.fed + caOn80.prov)} of combined federal and Ontario income tax in 2026, plus ${cad(caOn80.cpp + caOn80.ei)} of CPP, CPP2 and EI. Take-home pay is roughly ${cad(caOn80.net)}.`,
      },
      {
        q: "What is CPP2?",
        a: "The second additional CPP contribution: 4% on earnings between the YMPE ($74,600) and the YAMPE ($85,000) in 2026, up to $416 for employees. Your employer matches it.",
      },
      {
        q: "Do RRSP contributions reduce my tax?",
        a: "Yes. RRSP deductions reduce taxable income, so they save tax at your marginal rate. Enter them in the deductions box to see the effect.",
      },
      {
        q: "What is a marginal tax rate?",
        a: "The share of your next $100 of income lost to tax, CPP and EI. Because CPP and EI stop once you hit their maximums, the marginal rate can fall slightly above $68,900 and $85,000.",
      },
      {
        q: "Does this work for Quebec?",
        a: "No. Quebec has its own income tax, QPP and QPIP. Use Revenu Québec's tools for Quebec residents.",
      },
    ],
    related: [
      { href: "/canada-mortgage-calculator/", label: "Canada mortgage calculator" },
      { href: "/australia-income-tax-calculator/", label: "Australia income tax calculator" },
      { href: "/salary-calculator/", label: "Salary calculator" },
      { href: "/paycheck-calculator/", label: "Paycheck calculator" },
      { href: "/income-tax-calculator/", label: "Income tax calculator" },
      { href: "/uk-take-home-pay-calculator/", label: "UK take-home pay" },
      { href: "/hourly-to-salary-calculator/", label: "Hourly to salary" },
    ],
  },

  "canada-mortgage-calculator.html": {
    metaTitle: "Canada Mortgage Calculator — CMHC, Payments & Stress Test",
    metaDescription:
      "Canadian mortgage calculator with semi-annual compounding, minimum down payment, CMHC premium, accelerated bi-weekly payments and the stress-test rate.",
    keywords:
      "canada mortgage calculator, mortgage calculator canada, cmhc insurance calculator, mortgage payment calculator ontario, accelerated bi-weekly mortgage calculator, mortgage stress test calculator, minimum down payment canada",
    sitemapPriority: "0.92",
    directAnswer: `A ${cad(500000)} Canadian mortgage at 5% over 25 years costs ${cad(ca500at5.payment, 2)} a month, because fixed rates compound semi-annually: the monthly rate is (1 + 0.05/2)<sup>1/6</sup> − 1 = ${(caPeriodRate(5, 12) * 100).toFixed(4)}%, not 5% ÷ 12. Put down less than 20% and a CMHC premium of 2.80%–4.00% is added to the loan.`,
    sections: [
      {
        h2: "Why Canadian mortgage payments differ from US calculators",
        paragraphs: [
          "Under the federal Interest Act, fixed-rate mortgage interest is quoted compounded semi-annually, not in advance. A 5% rate therefore works out to an effective monthly rate of about 0.4124%, slightly less than 5% ÷ 12 = 0.4167%. On a $500,000 loan that is roughly $15 a month less than a US-style calculator shows. Variable-rate mortgages are often compounded monthly, so check your commitment letter.",
        ],
      },
      {
        h2: "Minimum down payment and CMHC insurance",
        paragraphs: [
          "Since 15 December 2024 insured mortgages are available on homes priced under $1.5 million (up from $1 million). The minimum down payment is 5% of the first $500,000 and 10% of the portion above that. At $1.5 million or more you need 20%. With less than 20% down you need mortgage default insurance. The premium is a percentage of the loan, it is usually added to the mortgage, and Ontario, Quebec and Saskatchewan charge provincial sales tax on it, payable at closing.",
        ],
        table: {
          headers: ["Loan-to-value", "CMHC premium (total loan)"],
          rows: [
            ["Up to 65%", "0.60%"],
            ["65.01% – 75%", "1.70%"],
            ["75.01% – 80%", "2.40%"],
            ["80.01% – 85%", "2.80%"],
            ["85.01% – 90%", "3.10%"],
            ["90.01% – 95%", "4.00%"],
            ["Amortization over 25 years", "+0.20% surcharge"],
          ],
        },
      },
      {
        h2: "Payments on a C$500,000 mortgage",
        paragraphs: [
          "Calculated with this tool's semi-annual compounding formula. Accelerated bi-weekly means half the monthly payment every two weeks, which adds roughly one extra monthly payment a year. The last column is the monthly payment at the stress-test rate over 25 years.",
        ],
        table: {
          headers: ["Rate", "Monthly (25 yr)", "Monthly (30 yr)", "Accelerated bi-weekly", "Paid off in", "Stress-test payment"],
          rows: caMortRows,
        },
      },
      {
        h2: "The mortgage stress test and 30-year amortizations",
        paragraphs: [
          "Lenders must check that you could afford payments at the minimum qualifying rate: the greater of your contract rate plus 2% or 5.25%. OSFI sets this for uninsured mortgages at federally regulated lenders, and insured mortgages use the same test. A 4.5% offer means qualifying at 6.5%, so the stress-test payment, not your actual payment, limits how much you can borrow.",
          "Since 15 December 2024, first-time buyers and anyone buying a newly built home can take a 30-year amortization on an insured mortgage. Other insured borrowers are limited to 25 years. With 20% or more down, 30-year amortizations are generally available at the lender's discretion. A longer amortization lowers the payment but adds a lot of interest, as the table shows.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the monthly payment on a $500,000 mortgage in Canada?",
        a: `At 5% over 25 years, about ${cad(ca500at5.payment, 2)} a month with semi-annual compounding. Total interest over 25 years is about ${cad(ca500at5.interest)} if the rate never changes.`,
      },
      {
        q: "How much is CMHC insurance?",
        a: "2.80% of the loan with 15%–19.99% down, 3.10% with 10%–14.99% down, and 4.00% with 5%–9.99% down, plus 0.20% if the amortization is longer than 25 years.",
      },
      {
        q: "What is the minimum down payment for a $700,000 home?",
        a: "5% of $500,000 ($25,000) plus 10% of the remaining $200,000 ($20,000), so $45,000.",
      },
      {
        q: "What is accelerated bi-weekly?",
        a: "Half of your monthly payment every two weeks. There are 26 bi-weekly periods a year, so you pay the equivalent of 13 monthly payments and the mortgage is repaid about 3–4 years sooner on a 25-year amortization.",
      },
      {
        q: "What rate do I need to qualify at?",
        a: "The greater of your contract rate plus 2 percentage points or 5.25%. A 4% offer qualifies at 6%.",
      },
      {
        q: "Can I get a 30-year mortgage with less than 20% down?",
        a: "Yes, if you are a first-time buyer or buying a newly built home (since 15 December 2024). The CMHC premium then includes a 0.20% surcharge.",
      },
    ],
    related: [
      { href: "/canada-income-tax-calculator/", label: "Canada income tax calculator" },
      { href: "/australia-mortgage-calculator/", label: "Australia mortgage calculator" },
      { href: "/mortgage-calculator/", label: "Mortgage calculator" },
      { href: "/down-payment-calculator/", label: "Down payment calculator" },
      { href: "/amortization-calculator/", label: "Amortization schedule" },
      { href: "/loan-to-value-calculator/", label: "Loan-to-value" },
      { href: "/uk-mortgage-calculator/", label: "UK mortgage calculator" },
      { href: "/rent-vs-buy-calculator/", label: "Rent vs buy" },
    ],
  },
};
