/** Guides for the money tools that only had general text. Tables are calculated from the same rules as the tools. */
import { indexedCost } from "./india-cii.mjs";

const f = (n, d = 0, loc = "en-US") => n.toLocaleString(loc, { minimumFractionDigits: d, maximumFractionDigits: d });
const f2 = (n) => f(n, 2);
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
function bands(amount, list) {
  let left = amount;
  let tax = 0;
  for (const [width, rate] of list) {
    const part = Math.min(left, width);
    tax += part * rate;
    left -= part;
    if (left <= 0) break;
  }
  return tax;
}

/* Philippines (TRAIN law table since January 2023) */
const phAnnual = (a) => bands(a, [[250000, 0], [150000, 0.15], [400000, 0.2], [1200000, 0.25], [6000000, 0.3], [Infinity, 0.35]]);
const phMonthly = (t) =>
  t <= 20833 ? 0 : t <= 33332 ? (t - 20833) * 0.15 : t <= 66666 ? 1875 + (t - 33333) * 0.2 : t <= 166666 ? 8541.8 + (t - 66667) * 0.25 : t <= 666666 ? 33541.8 + (t - 166667) * 0.3 : 183541.8 + (t - 666667) * 0.35;
const phPay = (g) => {
  const sss = Math.min(35000, Math.max(5000, Math.floor((g + 250) / 500) * 500)) * 0.05;
  const health = Math.min(100000, Math.max(10000, g)) * 0.025;
  const fund = Math.min(g, 10000) * 0.02;
  const tax = phMonthly(g - sss - health - fund);
  return [g, g - sss - health - fund - tax, tax, sss, health, fund].map((n) => f(n));
};

/* Egypt, Kenya, Nigeria, South Africa */
const egypt = (a) => bands(a, [[40000, 0], [15000, 0.1], [15000, 0.15], [130000, 0.2], [200000, 0.225], [800000, 0.25], [Infinity, 0.275]]);
const kenyaPay = (g) => {
  const nssf = Math.min(g, 108000) * 0.06;
  const shif = Math.max(300, g * 0.0275);
  const ahl = g * 0.015;
  const paye = Math.max(0, bands(g - nssf - shif - ahl, [[24000, 0.1], [8333, 0.25], [467667, 0.3], [300000, 0.325], [Infinity, 0.35]]) - 2400);
  return [g, g - nssf - shif - ahl - paye, paye, nssf, shif, ahl].map((n) => f(n));
};
const nigeria = (a) => bands(a, [[800000, 0], [2200000, 0.15], [9000000, 0.18], [13000000, 0.21], [25000000, 0.23], [Infinity, 0.25]]);
const saTax = (a) => bands(a, [[245100, 0.18], [138000, 0.26], [147100, 0.31], [165600, 0.36], [191200, 0.39], [991600, 0.41], [Infinity, 0.45]]);

/* India */
const newSlabs = (t) => bands(t, [[400000, 0], [400000, 0.05], [400000, 0.1], [400000, 0.15], [400000, 0.2], [400000, 0.25], [Infinity, 0.3]]);
const newTax = (gross) => {
  const t = Math.max(0, gross - 75000);
  return t <= 1200000 ? 0 : Math.min(newSlabs(t), t - 1200000) * 1.04;
};
const emi = (p, rate, years) => {
  const r = rate / 1200;
  const n = years * 12;
  return (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);
};
const property = (buy, year, sale) => {
  const cost = indexedCost(buy, year, "2026-27");
  return { cost, flat: (sale - buy) * 0.125 * 1.04, indexed: Math.max(0, sale - cost) * 0.2 * 1.04 };
};
const noCost = (price, months, rate, fee) => {
  const i = rate / 1200;
  const interest = price - ((price / months) * (1 - (1 + i) ** -months)) / i;
  return { interest, gst: interest * 0.18, extra: interest * 0.18 + fee * 1.18 };
};
const nc = noCost(30000, 6, 15, 199);
const fund = (p, rate, years, kind) => {
  const gain = p * (1 + rate / 100) ** years - p;
  if (kind === "slab") return p + gain * (1 - 0.3 * 1.04);
  return p + gain - (years > 1 ? Math.max(0, gain - 125000) * 0.125 : gain * 0.2) * 1.04;
};

/* United States */
const fica = (w) => {
  const ss = Math.min(w, 184500) * 0.062;
  const med = w * 0.0145;
  const add = Math.max(0, w - 200000) * 0.009;
  return [w, ss, med, add, ss + med + add].map((n) => `$${f(n)}`);
};
const seTax = (net) => {
  const base = net * 0.9235;
  return Math.min(base, 184500) * 0.124 + base * 0.029;
};

/* Gulf end-of-service pay */
const uaeDays = (y) => Math.min(y, 5) * 21 + Math.max(0, y - 5) * 30;
const ksaFull = (w, y) => Math.min(y, 5) * (w / 2) + Math.max(0, y - 5) * w;

export const thinPageDepth13 = {
  "philippines-income-tax-calculator.html": {
    meta: { directAnswer: "In the Philippines the first ₱250,000 of yearly taxable income is free of tax. The rates above it rise from 15% to 35%." },
    sections: [
      {
        h2: "Income tax table for one year",
        table: {
          headers: ["Taxable income (₱)", "Tax"],
          rows: [["Up to 250,000", "0"], ["250,000 to 400,000", "15% of the part above 250,000"], ["400,000 to 800,000", "22,500 + 20% above 400,000"], ["800,000 to 2,000,000", "102,500 + 25% above 800,000"], ["2,000,000 to 8,000,000", "402,500 + 30% above 2,000,000"], ["Above 8,000,000", "2,202,500 + 35% above 8,000,000"]],
        },
        paragraphs: [`With a taxable income of ₱600,000 the tax is ₱${f(phAnnual(600000))}. That is ${f((phAnnual(600000) / 600000) * 100, 1)}% of the income, although the last peso is taxed at 20%.`],
      },
      {
        h2: "Freelancers can choose 8%",
        paragraphs: [
          "If you work for yourself and your yearly sales are at most ₱3 million, you may pay 8% on the part above ₱250,000. This replaces the table and the percentage tax. You must not be registered for VAT.",
          `Example with sales of ₱900,000: 8% of ₱650,000 is ₱${f(52000)}. With the table and 40% standard deduction, taxable income is ₱540,000 and the tax is ₱${f(phAnnual(540000))}, plus percentage tax of 3% on sales. The 8% option is cheaper here. With high costs the table can win.`,
        ],
      },
      { h2: "What to take off first", list: ["SSS, PhilHealth and Pag-IBIG contributions that you paid", "13th month pay and other benefits, up to ₱90,000 in total", "The whole pay, if you earn only the minimum wage"] },
    ],
    faqs: [{ q: "When is the yearly return due?", a: "On 15 April for the year before. An employee with one employer and correct withholding normally does not have to file one." }],
  },

  "bir-withholding-tax-calculator.html": {
    meta: { directAnswer: "No tax is withheld from monthly taxable pay up to ₱20,833. Above that, the BIR table takes 15% to 35% of the part in each bracket." },
    sections: [
      {
        h2: "Monthly BIR table with examples",
        table: {
          headers: ["Taxable pay in the month (₱)", "Tax (₱)", "Share of pay"],
          rows: [20000, 25000, 35000, 50000, 80000, 150000].map((t) => [f(t), f2(phMonthly(t)), `${f((phMonthly(t) / t) * 100, 1)}%`]),
        },
        paragraphs: ["Taxable pay is your gross pay minus SSS, PhilHealth and Pag-IBIG. If you type the gross pay, the result is too high."],
      },
      {
        h2: "Why your payslip shows another amount",
        list: [
          "<strong>Paid twice a month:</strong> payroll uses a table with half the limits. The two amounts together are close to the monthly figure.",
          "<strong>A bonus in this month:</strong> tax-free benefits up to ₱90,000 a year must be left out.",
          "<strong>Last pay of the year:</strong> the employer calculates the whole year again and takes or returns the difference.",
          "<strong>Minimum wage:</strong> it has no withholding tax at all.",
        ],
      },
    ],
    faqs: [{ q: "Which paper shows the tax that was withheld?", a: "BIR Form 2316. Your employer gives it to you by the end of January. Keep it, because a new employer asks for it." }],
  },

  "philippines-salary-calculator.html": {
    meta: { directAnswer: "Take-home pay in the Philippines is gross pay minus SSS, PhilHealth, Pag-IBIG and withholding tax. Up to about ₱22,700 a month there is no tax, only the three contributions." },
    sections: [
      { h2: "Take-home pay by monthly salary (₱)", table: { headers: ["Gross", "Take-home", "Tax", "SSS", "PhilHealth", "Pag-IBIG"], rows: [18000, 25000, 35000, 50000, 80000, 120000].map(phPay) }, paragraphs: ["The whole salary is treated as basic pay here. The contributions stop rising at a pay of ₱35,000 for SSS, ₱100,000 for PhilHealth and ₱10,000 for Pag-IBIG."] },
      {
        h2: "Basic pay and allowances",
        paragraphs: [
          "PhilHealth is counted on basic pay, and tax is counted on nearly everything. This is why the tool has two fields. If your contract says ₱30,000 basic and ₱5,000 allowance, type 35,000 in the first field and 30,000 in the second.",
          "Some small benefits, such as a rice or clothing allowance within the BIR limits, are free of tax. Leave them out of the gross pay and add them to the result.",
        ],
      },
    ],
  },

  "13th-month-pay-calculator.html": {
    meta: { directAnswer: "13th month pay is the basic salary that you earned in the calendar year, divided by 12. If you worked the whole year, it is one month of basic pay." },
    sections: [
      {
        h2: "Examples for a full and a part year",
        table: { headers: ["Basic pay a month (₱)", "Months worked", "13th month pay (₱)"], rows: [[20000, 12], [20000, 7], [35000, 12], [35000, 4.5]].map(([b, m]) => [f(b), String(m), f((b * m) / 12)]) },
        paragraphs: ["Everybody who is a rank-and-file employee and worked at least one month in the year must get it. It must be paid by 24 December. Many companies pay half in May or June."],
      },
      {
        h2: "What counts as basic salary",
        table: { headers: ["Counts", "Does not count"], rows: [["Regular pay for days worked", "Overtime, night and holiday pay"], ["Paid leave", "Allowances, for example meals or transport"], ["", "Days without pay"], ["", "Bonuses and profit sharing"]] },
        paragraphs: ["If your contract or a company habit includes more, the better rule for you applies."],
      },
      { h2: "Tax on a larger amount", paragraphs: [`13th month pay and other bonuses are free of tax up to ₱90,000 together. With a 13th month pay of ₱80,000 and a bonus of ₱40,000, the tax is counted on ₱${f(30000)}.`] },
    ],
    faqs: [{ q: "Do I get it if I resign in August?", a: "Yes, for the months that you worked. It should be part of your final pay." }],
  },

  "egypt-income-tax-calculator.html": {
    meta: { directAnswer: "Egypt taxes yearly income in bands from 0% to 27.5%. Employees also get EGP 20,000 a year free of tax. Take it off before you type your salary." },
    sections: [
      {
        h2: "Income tax bands for a year",
        table: { headers: ["Taxable income (EGP)", "Rate"], rows: [["Up to 40,000", "0%"], ["40,000 to 55,000", "10%"], ["55,000 to 70,000", "15%"], ["70,000 to 200,000", "20%"], ["200,000 to 400,000", "22.5%"], ["400,000 to 1,200,000", "25%"], ["Above 1,200,000", "27.5%"]] },
      },
      {
        h2: "From monthly salary to tax",
        table: { headers: ["Monthly pay (EGP)", "Yearly pay", "After the 20,000", "Tax a year", "Tax a month"], rows: [8000, 12000, 20000, 35000].map((m) => { const t = m * 12 - 20000; return [f(m), f(m * 12), f(t), f(egypt(t)), f(egypt(t) / 12)]; }) },
        paragraphs: ["The monthly pay in this table is after social insurance. Your own part of social insurance lowers the taxable pay."],
      },
      { h2: "High incomes", paragraphs: ["If your taxable income is above EGP 600,000, the law takes away the lowest bands step by step. This tool does not do that, so the real tax is a little higher than the result. Ask your payroll office for the exact figure."] },
      { h2: "Check your payslip", list: ["Employers take the tax every month and pay it to the tax authority. You normally do not file a return if salary is your only income.", "A bonus is added to the income of the year, so more tax is taken in that month.", "If you changed your job during the year, tell the new employer what you earned before. Otherwise the free amount can be used twice, and you have to pay the difference later.", "Add up the 12 payslips in December and compare the total with this calculator."] },
    ],
    faqs: [{ q: "Do foreigners in Egypt pay the same rates?", a: "Yes, for work that is done in Egypt the same bands apply. A tax treaty with your own country can change where you pay." }],
  },

  "uif-calculator.html": {
    meta: { directAnswer: "UIF is 1% of your pay from you and 1% from your employer. It is counted on at most R17,712 a month, so nobody pays more than R177.12." },
    sections: [
      { h2: "UIF by monthly pay", table: { headers: ["Pay (R)", "You pay (R)", "Employer pays (R)", "Together (R)"], rows: [4500, 8000, 12000, 17712, 30000].map((p) => { const b = Math.min(p, 17712) * 0.01; return [f(p), f2(b), f2(b), f2(b * 2)]; }) }, paragraphs: ["The limit of R17,712 has applied since 1 June 2021. If SARS changes it, type the new number into the second field."] },
      {
        h2: "What you get for it",
        paragraphs: ["If you lose your job, the fund pays between 38% and 60% of your pay for a time. People with low pay get the higher share. For every four days that you worked, you collect one day of benefits, up to 365 days."],
        list: ["It pays when you are dismissed, laid off or your contract ends.", "It pays for maternity, parental and adoption leave, and for long illness.", "It normally does not pay if you resign."],
      },
      { h2: "Who does not pay UIF", list: ["Someone who works less than 24 hours a month for the employer", "Workers who are paid only by commission", "Public servants in national and provincial government"], paragraphs: ["Domestic workers and gardeners are included. Their employer must register and pay each month."] },
    ],
    faqs: [{ q: "How fast must I claim after I lose my job?", a: "Claim as soon as you can, at a labour centre or on the uFiling website. Claims for unemployment are accepted for up to 12 months after the job ends." }],
  },

  "kenya-paye-calculator.html": {
    meta: { directAnswer: "Kenyan pay has four deductions: NSSF, SHIF, the housing levy and PAYE. The first three come off before PAYE is counted, which makes the tax lower." },
    sections: [
      { h2: "Net pay by monthly salary (KES)", table: { headers: ["Gross", "Net", "PAYE", "NSSF", "SHIF", "Housing levy"], rows: [20000, 35000, 50000, 80000, 150000, 300000].map(kenyaPay) } },
      {
        h2: "The rules behind the table",
        table: { headers: ["Deduction", "Rate", "Limit"], rows: [["NSSF", "6%", "KES 6,480 a month since February 2026"], ["SHIF", "2.75%", "At least KES 300, no upper limit"], ["Housing levy", "1.5%", "No upper limit"], ["PAYE", "10% to 35%", "KES 2,400 personal relief each month"]] },
        paragraphs: ["The PAYE bands for a month are 10% on the first 24,000, 25% on the next 8,333, 30% up to 500,000, 32.5% up to 800,000 and 35% above."],
      },
      { h2: "How to pay less tax legally", list: ["Pay into a registered pension scheme. The payment lowers taxable pay up to a yearly limit.", "Tell your employer about the interest on the loan for your own home.", "Check that your payslip takes off SHIF and the housing levy before tax. This has been the rule since December 2024."] },
    ],
    faqs: [{ q: "Does my employer pay something too?", a: "Yes. The employer pays the same NSSF amount and another 1.5% housing levy. There is no employer part for SHIF." }],
  },

  "nigeria-paye-calculator.html": {
    meta: { directAnswer: "Since January 2026 the first ₦800,000 of yearly taxable income in Nigeria is free of tax. The rates above it go from 15% to 25%." },
    sections: [
      { h2: "Tax by yearly taxable income", table: { headers: ["Taxable income (₦)", "Tax a year (₦)", "Tax a month (₦)", "Share"], rows: [800000, 1500000, 3000000, 6000000, 12000000, 30000000].map((a) => [f(a), f(nigeria(a)), f(nigeria(a) / 12), `${f((nigeria(a) / a) * 100, 1)}%`]) }, paragraphs: ["The bands are 0% on the first 800,000, 15% on the next 2.2 million, 18% on the next 9 million, 21% on the next 13 million, 23% on the next 25 million and 25% above 50 million."] },
      {
        h2: "From gross pay to taxable income",
        list: ["Take off your pension payment, normally 8% of basic pay, housing and transport.", "Take off payments to the National Housing Fund and to health insurance.", "Take off rent relief: 20% of the rent that you pay in a year, up to ₦500,000."],
        paragraphs: [`Example: gross pay of ₦4,800,000, pension of ₦384,000 and rent of ₦1,200,000. The rent relief is ₦240,000. Taxable income is ₦${f(4176000)} and the tax is ₦${f(nigeria(4176000))} a year.`],
      },
      { h2: "What the new law ended", paragraphs: ["The old consolidated relief allowance is gone. The tax-free ₦800,000 and rent relief came in its place. Somebody who earns no more than the national minimum wage of ₦70,000 a month pays no PAYE."] },
    ],
    faqs: [{ q: "Who gets my PAYE?", a: "The tax office of the state where you live. Your employer pays it there each month and must give you proof of the tax." }],
  },

  "nigeria-corporate-tax-calculator.html": {
    meta: { directAnswer: "A company in Nigeria pays 30% tax on its taxable profit and a 4% development levy. A small company with sales up to ₦100 million and assets up to ₦250 million pays 0%." },
    sections: [
      {
        h2: "Small or standard company?",
        table: { headers: ["Sales (₦)", "Fixed assets (₦)", "Result", "Tax and levy on ₦20 million profit"], rows: [["80 million", "150 million", "Small", "0"], ["80 million", "300 million", "Standard", f(6800000)], ["150 million", "50 million", "Standard", f(6800000)]] },
        paragraphs: ["Both limits must be met. One naira above either of them makes the whole profit taxable. A firm of lawyers, accountants or other professionals is not a small company, even with low sales."],
      },
      {
        h2: "The development levy replaced several taxes",
        paragraphs: ["The 4% levy took the place of the tertiary education tax, the information technology levy and some smaller charges. It is counted on profit before some deductions, so the base can be higher than the profit for the 30% tax. This tool uses one profit figure for both."],
      },
      { h2: "What a small company still has to do", list: ["Register for tax and file a return each year, even with 0% tax.", "Keep books that prove the sales and the value of the assets.", "Take PAYE from the pay of employees and send it to the state.", "Check the VAT rules, which are separate."] },
    ],
    faqs: [{ q: "When is the company tax return due?", a: "Within six months after the end of the accounting year. For a year that ends on 31 December, this is 30 June. A new company has its own first date." }],
  },

  "south-africa-paye-calculator.html": {
    meta: { directAnswer: "South Africa taxes yearly income from 18% to 45%. A rebate of R17,820 is taken off the tax, so people under 65 pay nothing on the first R99,000." },
    sections: [
      { h2: "Tax by yearly income, under 65", table: { headers: ["Taxable income (R)", "Tax a year (R)", "Tax a month (R)", "Share"], rows: [99000, 180000, 300000, 480000, 750000, 1200000].map((a) => { const t = Math.max(0, saTax(a) - 17820); return [f(a), f(t), f(t / 12), `${f((t / a) * 100, 1)}%`]; }) }, paragraphs: ["These are the rates for 1 March 2026 to 28 February 2027."] },
      { h2: "Income that is free of tax, by age", table: { headers: ["Age at the end of the tax year", "Rebate (R)", "No tax up to (R)"], rows: [["Under 65", "17,820", f(17820 / 0.18)], ["65 to 74", "27,585", f(27585 / 0.18)], ["75 or older", "30,834", f(30834 / 0.18)]] } },
      { h2: "What lowers the amount", list: ["<strong>Retirement fund:</strong> payments lower the taxable income, up to 27.5% of income and a yearly limit.", "<strong>Medical aid:</strong> a fixed credit for each member comes off the tax each month.", "<strong>Travel for work:</strong> keep a logbook, because SARS does not accept an estimate."], paragraphs: ["Type the income after the retirement payment. UIF is separate. The <a href=\"/uif-calculator/\">UIF calculator</a> shows it."] },
    ],
    faqs: [{ q: "Why is more tax taken in a month with a bonus?", a: "Payroll counts the bonus as extra yearly income, so all of it is taxed at your highest rate. Over the full year the tax is correct." }],
  },

  "mpesa-fee-calculator.html": {
    meta: { directAnswer: "Sending up to KES 100 on M-Pesa is free. Above that the fee is KES 7 to KES 108, depending on the amount. The sender pays it." },
    sections: [
      { h2: "Fee for sending money", table: { headers: ["Amount (KES)", "Fee (KES)"], rows: [["1 to 100", "0"], ["101 to 500", "7"], ["501 to 1,000", "13"], ["1,001 to 1,500", "23"], ["1,501 to 2,500", "33"], ["2,501 to 3,500", "53"], ["3,501 to 5,000", "57"], ["5,001 to 7,500", "78"], ["7,501 to 10,000", "90"], ["10,001 to 15,000", "100"], ["15,001 to 20,000", "105"], ["20,001 to 250,000", "108"]] }, paragraphs: ["The app shows the fee before you type your PIN. If it differs from this table, the app is right."] },
      {
        h2: "One payment or several?",
        paragraphs: ["One large payment is nearly always cheaper. KES 10,000 at once costs 90. Ten payments of KES 1,000 cost 130. One payment may be up to KES 250,000."],
        list: ["The person who takes out cash at an agent pays another fee. Add it if you want them to have a round amount in cash.", "Paying in at an agent is free.", "Paying a shop through a till number normally costs the customer nothing."],
      },
      { h2: "If you sent it to the wrong number", paragraphs: ["Forward the M-Pesa message to 456 at once. Safaricom can hold the money if it is still in the other person's account. Check the name in the app before you confirm, because this is easier than getting money back."] },
    ],
  },

  "africa-vat-calculator.html": {
    meta: { directAnswer: "Standard VAT is 7.5% in Nigeria, 14% in Egypt, 15% in South Africa and 16% in Kenya. In Ghana an invoice carries 15% VAT and two levies, 20% in total." },
    sections: [
      { h2: "The same price in five countries", table: { headers: ["Country", "Added in total", "Price of 10,000 with VAT", "VAT inside a total of 10,000"], rows: [["Nigeria", 7.5], ["Egypt", 14], ["South Africa", 15], ["Kenya", 16], ["Ghana with levies", 20]].map(([c, r]) => [c, `${r}%`, f(10000 * (1 + r / 100)), f2(10000 - 10000 / (1 + r / 100))]) }, paragraphs: ["The last column shows why you cannot simply take the rate off a total. In Kenya, 16% of 10,000 is 1,600, but only 1,379.31 of the total is VAT."] },
      { h2: "Selling to another African country", list: ["Goods that you export normally have 0% VAT in your country. Keep the customs papers.", "The buyer pays import VAT at the border, at the rate of the country where the goods arrive.", "Import duty comes first, and VAT is then counted on the price and the duty together.", "For online services, many countries want the seller to register even without an office there."] },
      { h2: "Which Ghana rate to choose", paragraphs: ["Choose 20% for a normal invoice. It holds 15% VAT, 2.5% health insurance levy and 2.5% education levy. Choose 15% only to see the VAT part alone. The tools for <a href=\"/nigeria-vat-calculator/\">Nigeria</a>, <a href=\"/kenya-vat-calculator/\">Kenya</a>, <a href=\"/south-africa-vat-calculator/\">South Africa</a> and <a href=\"/egypt-vat-calculator/\">Egypt</a> explain the rules of one country."] },
    ],
  },

  "saudi-vat-calculator.html": {
    meta: { directAnswer: "Saudi Arabia charges 15% VAT. Multiply a net price by 1.15 to add it. To find the VAT in a total, multiply the total by 3 and divide by 23." },
    sections: [
      { h2: "15% VAT on common amounts", table: { headers: ["Net price (SAR)", "VAT (SAR)", "Total (SAR)"], rows: [50, 230, 1000, 7500, 40000].map((p) => [f2(p), f2(p * 0.15), f2(p * 1.15)]) }, paragraphs: ["The rate was 5% from January 2018 to June 2020. Use 5% for an invoice from that time."] },
      { h2: "Sales with another treatment", table: { headers: ["Treatment", "Examples"], rows: [["0%", "Exports, international transport, approved medicines and medical equipment"], ["Exempt", "Rent of a home, interest and life insurance"], ["Another tax", "The sale of land or a building has a transaction tax in place of VAT"]] }, paragraphs: ["Basic food is not at 0% here. Bread, milk and rice have the full 15%, which is different from Bahrain and Oman."] },
      { h2: "Rules for a business", list: ["You must register when yearly taxable sales pass SAR 375,000. You may register from SAR 187,500.", "File each month if your sales are above SAR 40 million a year, and each quarter if they are lower.", "Invoices must be electronic. An invoice to a private customer needs a QR code."] },
    ],
    faqs: [{ q: "How do I check that a shop may charge VAT?", a: "Look for a 15-digit VAT number on the receipt. You can check it on the ZATCA website or in its app by scanning the QR code." }],
  },

  "uae-vat-calculator.html": {
    meta: { directAnswer: "The UAE charges 5% VAT. Multiply a net price by 1.05 to add it. To find the VAT in a total, divide the total by 21." },
    sections: [
      { h2: "5% VAT on common amounts", table: { headers: ["Net price (AED)", "VAT (AED)", "Total (AED)"], rows: [35, 180, 1000, 6400, 50000].map((p) => [f2(p), f2(p * 0.05), f2(p * 1.05)]) }, paragraphs: ["Prices in shops must already include VAT. A quote from another business is often shown without it, so ask before you compare two offers."] },
      { h2: "What has no 5%", table: { headers: ["Treatment", "Examples"], rows: [["0%", "Exports, international transport, first sale of a new home, most schools, basic healthcare"], ["Exempt", "Rent of a home, bare land, local taxis and buses, some financial services"], ["5%", "Food, clothes, phones, restaurants, office rent, hotel rooms"]] }, paragraphs: ["The 0% rate and an exemption look the same to a customer. For a business they differ: with 0% it can recover the VAT on its costs."] },
      { h2: "Registration and returns", list: ["Register when taxable sales pass AED 375,000 in 12 months. You may register from AED 187,500.", "Most businesses file every three months. The return and the money are due 28 days after the period ends.", "Keep invoices for at least five years, and longer for property."] },
    ],
    faqs: [{ q: "Can tourists get the VAT back?", a: "Yes, on goods from shops that take part, when the bill is AED 250 or more. Show the goods and the passport at the airport before you check in your bags." }],
  },

  "gcc-vat-calculator.html": {
    meta: { directAnswer: "VAT is 5% in the UAE and Oman, 10% in Bahrain and 15% in Saudi Arabia. Qatar and Kuwait do not charge VAT." },
    sections: [
      { h2: "VAT in the six Gulf countries", table: { headers: ["Country", "Rate", "Since", "1,000 with VAT", "Must register above"], rows: [["UAE", "5%", "January 2018", "1,050", "AED 375,000"], ["Saudi Arabia", "15%", "5% in 2018, 15% from July 2020", "1,150", "SAR 375,000"], ["Bahrain", "10%", "5% in 2019, 10% from 2022", "1,100", "BHD 37,500"], ["Oman", "5%", "April 2021", "1,050", "OMR 38,500"], ["Qatar", "None", "A law is planned", "1,000", "–"], ["Kuwait", "None", "–", "1,000", "–"]] } },
      { h2: "Selling from one Gulf country to another", list: ["To a business: the goods leave as an export with 0% VAT. The buyer pays VAT when they arrive.", "To a private customer: the customer pays VAT, and often duty, when the parcel arrives.", "A service for a foreign business is normally at 0%. A service about a building is taxed where the building is."], paragraphs: ["A free zone does not mean free of VAT. Only some zones in the UAE and Saudi Arabia have special rules, and only for goods."] },
      { h2: "Decimals matter in two countries", paragraphs: ["The dinar of Bahrain and the rial of Oman have three decimals. This tool rounds to two. For a small amount in these countries, use the <a href=\"/bahrain-vat-calculator/\">Bahrain</a> or the <a href=\"/oman-vat-calculator/\">Oman</a> tool."] },
    ],
  },

  "uae-corporate-tax-calculator.html": {
    meta: { directAnswer: "UAE corporate tax is 0% on the first AED 375,000 of taxable income and 9% on the rest. A small business with sales up to AED 3 million can choose to pay nothing." },
    sections: [
      { h2: "Tax by taxable income", table: { headers: ["Taxable income (AED)", "Tax (AED)", "Share"], rows: [300000, 500000, 1000000, 2500000, 10000000].map((i) => { const t = Math.max(0, i - 375000) * 0.09; return [f(i), f(t), `${f((t / i) * 100, 2)}%`]; }) } },
      {
        h2: "Small business relief until 2029",
        paragraphs: ["If your sales are AED 3 million or less in this and in every earlier tax period, you can ask to be treated as having no taxable income. The relief was due to end in 2026 and now covers tax periods that end by 31 December 2029."],
        list: ["The test looks at sales, not at profit.", "You must choose it in the return each year. It does not come by itself.", "A free zone company with the special 0% rate cannot use it.", "You still have to register and file."],
      },
      { h2: "Dates and people", list: ["The return and the payment are due nine months after the tax year ends. For a year that ends on 31 December, this is 30 September.", "A person with a business licence or freelance permit is included only when yearly sales pass AED 1 million.", "Salary, private investments and rent that you earn as a private person are not included."] },
    ],
    faqs: [{ q: "Does a company with a loss need to register?", a: "Yes. Every company must register for corporate tax. Late registration can cost a penalty of AED 10,000." }],
  },

  "uae-salary-calculator.html": {
    meta: { directAnswer: "There is no income tax on a salary in the UAE. What matters is how the package is split, because end-of-service pay is counted on the basic salary only." },
    sections: [
      { h2: "Two offers with the same total", table: { headers: ["", "Offer A", "Offer B"], rows: [["Basic salary (AED)", "9,000", "6,000"], ["Housing and other allowances", "6,000", "9,000"], ["Total each month", "15,000", "15,000"], ["End-of-service pay after 5 years", f((9000 / 30) * uaeDays(5)), f((6000 / 30) * uaeDays(5))], ["Pay for 10 days of unused leave", f(3000), f(2000)]] }, paragraphs: ["Offer A is worth AED 10,500 more after five years, although the monthly money is the same. Ask for a basic salary of at least half of the total."] },
      { h2: "Questions to ask before you sign", list: ["Is housing paid in cash, or does the company give a flat?", "Who pays for family visas, health insurance and the yearly flight home?", "Is there help with school fees? They can cost more than the rent.", "Is the salary paid through the official wage system (WPS)?"] },
      { h2: "What still leaves your account", paragraphs: ["Citizens of the UAE and other Gulf countries pay into a pension. Other employees do not. Everybody in the private sector must have the job loss insurance, which costs only a few dirhams a month. You may also owe tax in your home country, so check its rules on residence."] },
    ],
  },

  "uae-gratuity-calculator.html": {
    meta: { directAnswer: "After one year of work in the UAE you get 21 days of basic pay for each of the first five years and 30 days for each later year." },
    sections: [
      { h2: "Gratuity with a basic salary of AED 8,000", table: { headers: ["Years", "Days of pay", "Gratuity (AED)"], rows: [1, 2, 3.5, 5, 7, 10].map((y) => [String(y), f(uaeDays(y), uaeDays(y) % 1 ? 1 : 0), f((8000 / 30) * uaeDays(y))]) }, paragraphs: ["Part years count in proportion once the first year is complete. The total cannot be more than two years of pay."] },
      { h2: "What changes the amount", list: ["<strong>Basic salary:</strong> only the last basic pay counts. Housing and transport do not.", "<strong>Resigning:</strong> since the law of 2022 you get the same amount if you resign.", "<strong>Leave without pay:</strong> these days are not part of your service.", "<strong>Money you owe the employer:</strong> it can be taken from the payment."] },
      { h2: "After the last day", paragraphs: ["The employer must pay everything within 14 days after the contract ends. Check that unused leave and open salary are on the list too. If the money does not come, you can complain to the labour ministry, MOHRE. The financial centres DIFC and ADGM have their own rules, and in DIFC the employer pays into a savings plan each month."] },
    ],
    faqs: [{ q: "I worked for 11 months. Do I get anything?", a: "No gratuity, because the law needs one full year. You still get your salary and the money for unused leave." }],
  },

  "saudi-end-of-service-calculator.html": {
    meta: { directAnswer: "The Saudi end-of-service award is half a month of pay for each of the first five years and a full month for each later year. If you resign early, you get only a part." },
    sections: [
      { h2: "Award with a wage of SAR 10,000", table: { headers: ["Years", "Contract ended by employer", "You resign"], rows: [[1.5, 0], [3, 1 / 3], [5, 2 / 3], [8, 2 / 3], [10, 1], [15, 1]].map(([y, k]) => [String(y), f(ksaFull(10000, y)), f(ksaFull(10000, y) * k)]) }, paragraphs: ["Look at the jump at two, five and ten years. If you plan to resign a few weeks before one of these dates, waiting can bring you much more money."] },
      { h2: "Which wage to type", paragraphs: ["Use the last full wage, with regular allowances such as housing and transport. This is different from the UAE, where only basic pay counts. Employer and employee can agree in the contract to leave out commissions that change from month to month."] },
      { h2: "When you get the full award after resigning", list: ["You leave because of something outside your control.", "A woman leaves within six months after her wedding or three months after giving birth.", "The employer broke the contract in a serious way."], paragraphs: ["The employer must pay within one week if it ended the contract, and within two weeks if you did."] },
    ],
  },

  "qatar-gratuity-calculator.html": {
    meta: { directAnswer: "In Qatar you get at least three weeks of basic pay for every year of work, once you have completed one year." },
    sections: [
      { h2: "Gratuity by salary and years (QAR)", table: { headers: ["Basic pay a month", "2 years", "5 years", "10 years"], rows: [2000, 5000, 9000, 15000].map((b) => [f(b), ...[2, 5, 10].map((y) => f((b / 30) * 21 * y))]) }, paragraphs: ["The result is 21 days × basic pay ÷ 30 × years. Part of a year counts in proportion."] },
      { h2: "How Qatar differs from its neighbours", table: { headers: ["Country", "First 5 years", "Later years", "Pay that counts"], rows: [["Qatar", "21 days", "21 days", "Basic"], ["<a href=\"/uae-gratuity-calculator/\">UAE</a>", "21 days", "30 days", "Basic"], ["<a href=\"/saudi-end-of-service-calculator/\">Saudi Arabia</a>", "Half a month", "One month", "Full wage"]] }, paragraphs: ["Three weeks is the lowest amount that the law allows. Some contracts give four weeks or more after five years. Type your number into the third field."] },
      { h2: "Check your final payment", list: ["Gratuity, open salary and unused leave should be separate lines.", "The employer can take off money that you owe, but should show how much.", "The company must also pay your flight home, unless you move to another employer in Qatar.", "Get everything in writing before you sign that you have been paid."] },
    ],
  },

  "zakat-calculator.html": {
    meta: { directAnswer: "Zakat on money, gold and trade goods is 2.5% of what you own, after debts that are due now. You pay it if you had at least the nisab for one lunar year." },
    sections: [
      { h2: "Worked example", table: { headers: ["Item", "Amount"], rows: [["Money at home and in the bank", "12,000"], ["Gold", "+ 6,000"], ["Shares held for trading", "+ 4,000"], ["Bills and debts due now", "− 2,000"], ["Total", "20,000"], ["Zakat at 2.5%", "500"]] }, paragraphs: ["The currency does not matter, but use the same one in every field."] },
      { h2: "How to find the nisab today", paragraphs: ["The nisab is the value of about 85 grams of pure gold or about 595 grams of silver. Some scholars use 87.48 and 612.36 grams. Multiply the grams by the price of one gram today and type the result into the last field.", "Silver gives a much lower limit, so more people pay. Many charities advise silver for this reason. Follow the view of your own school or mosque."] },
      { h2: "What to include", table: { headers: ["Include", "Leave out"], rows: [["Cash, savings and foreign money", "The home that you live in"], ["Gold and silver, bars and coins", "Your car, furniture and clothes"], ["Goods that you want to sell", "Tools and machines for your work"], ["Money that others will surely pay back", "Money that you do not expect to get back"]] }, paragraphs: ["Scholars differ on gold jewellery that you wear, on pension funds and on long loans. Ask somebody you trust about these three."] },
    ],
    faqs: [{ q: "Can I pay in parts during the year?", a: "Many scholars allow paying early in monthly parts. Calculate the full amount on your zakat date and pay what is still missing." }],
  },

  "self-employment-tax-calculator.html": {
    meta: { directAnswer: "Self-employment tax is 15.3% of 92.35% of your profit. It pays for Social Security and Medicare and comes on top of income tax." },
    sections: [
      { h2: "Self-employment tax by yearly profit (2026)", table: { headers: ["Profit", "Self-employment tax", "Half that you can deduct"], rows: [5000, 25000, 60000, 100000, 220000].map((n) => [`$${f(n)}`, `$${f(seTax(n))}`, `$${f(seTax(n) / 2)}`]) }, paragraphs: ["The Social Security part, 12.4%, stops when the taxed amount reaches $184,500 in 2026. The Medicare part, 2.9%, has no limit."] },
      { h2: "How a $60,000 profit is taxed", list: [`$60,000 × 92.35% = $${f(55410)}`, `Social Security: 12.4% = $${f2(55410 * 0.124)}`, `Medicare: 2.9% = $${f2(55410 * 0.029)}`, `Total: $${f2(seTax(60000))}. Half of it lowers the income on which you pay income tax.`] },
      { h2: "Pay during the year", table: { headers: ["Income from", "Pay by"], rows: [["January to March", "15 April"], ["April and May", "15 June"], ["June to August", "15 September"], ["September to December", "15 January"]] }, paragraphs: ["If you expect to owe $1,000 or more, the IRS wants these four payments. A date on a weekend or holiday moves to the next working day. Many freelancers put 25% to 30% of each payment into a separate account."] },
    ],
    faqs: [
      { q: "From which profit do I pay it?", a: "From $400 of profit in a year. Below that there is no self-employment tax, but you may still have to report the income." },
      { q: "I also have a normal job. What changes?", a: "Your wages use up the Social Security limit first. If you earn $150,000 as an employee in 2026, only $34,500 is left for the 12.4% part. Type 34,500 as the wage base in this tool." },
    ],
  },

  "fica-tax-calculator.html": {
    meta: { directAnswer: "FICA takes 7.65% from most US paychecks: 6.2% for Social Security and 1.45% for Medicare. Your employer pays the same again." },
    sections: [
      { h2: "FICA by yearly wages (2026, single)", table: { headers: ["Wages", "Social Security", "Medicare", "Additional Medicare", "You pay"], rows: [30000, 60000, 100000, 184500, 250000].map(fica) }, paragraphs: ["Social Security stops at wages of $184,500 in 2026 and $192,300 in 2027. After that your paycheck gets larger for the rest of the year."] },
      { h2: "What lowers FICA and what does not", table: { headers: ["Payment", "Income tax", "FICA"], rows: [["401(k), traditional", "Lower", "No change"], ["Health insurance through the employer's plan", "Lower", "Lower"], ["HSA through payroll", "Lower", "Lower"], ["Roth 401(k)", "No change", "No change"]] }, paragraphs: ["If you pay for health insurance before tax, type your wages minus that amount."] },
      { h2: "Two jobs in one year", paragraphs: ["Each employer starts at zero. If your wages together pass the Social Security limit, too much is taken. You get it back as a credit on your tax return. With the additional 0.9% for Medicare it is the other way round: each employer looks only at its own $200,000, and you may owe more in April."] },
    ],
    faqs: [{ q: "Who does not pay FICA?", a: "Some students who work for their own college, many foreign students on F-1 visas in their first five years, and some public employees with their own pension system." }],
  },

  "paycheck-calculator.html": {
    meta: { directAnswer: "Your net pay is gross pay minus federal tax, state tax, FICA and what you put into a 401(k). On a gross pay of $2,000 it is often between $1,400 and $1,600." },
    sections: [
      { h2: "Example: $2,000 every two weeks", table: { headers: ["Line", "Amount"], rows: [["Gross pay", "$2,000.00"], ["401(k), 5%", "− $100.00"], ["Federal tax, 12% of $1,900", "− $228.00"], ["State tax, 4% of $1,900", "− $76.00"], ["FICA, 7.65% of $2,000", "− $153.00"], ["Net pay", "$1,443.00"]] }, paragraphs: ["FICA is counted on the full gross pay. The 401(k) lowers only the two income taxes."] },
      { h2: "Which federal percentage to type", paragraphs: ["Do not type your tax bracket. It applies only to the last part of your pay, so the result would be too low. Take your last paycheck and divide the federal tax by the taxable pay. If you have a new job, use the <a href=\"/federal-income-tax-calculator/\">federal income tax calculator</a> and divide the yearly tax by your yearly pay."] },
      { h2: "Pay periods in a year", table: { headers: ["Paid", "Paychecks", "Gross pay from $60,000 a year"], rows: [["Every week", 52], ["Every two weeks", 26], ["Twice a month", 24], ["Every month", 12]].map(([n, k]) => [n, String(k), `$${f2(60000 / k)}`]) }, paragraphs: ["With pay every two weeks, two months in the year have three paychecks. Plan your rent and bills with two."] },
    ],
    faqs: [{ q: "Which states have no tax on wages?", a: "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington and Wyoming. Type 0 for the state if you work in one of them." }],
  },

  "nsc-calculator.html": {
    sections: [
      { h2: "₹1,00,000 in NSC, year by year", table: { headers: ["After year", "Interest in the year", "Value"], rows: [1, 2, 3, 4, 5].map((y) => [String(y), inr(100000 * (1.077 ** y - 1.077 ** (y - 1))), inr(100000 * 1.077 ** y)]) }, paragraphs: ["You receive all of it in one payment at the end. Nothing is paid out during the five years."] },
      { h2: "Tax on the interest", list: ["The interest of each year is taxable income, even though you do not receive it yet.", "In the old regime, the deposit counts toward the ₹1.5 lakh limit. The interest of the first four years counts too, because it is invested again.", "The interest of the fifth year has no deduction.", "The post office does not take TDS, so you must report the interest yourself."] },
      { h2: "NSC or a five-year tax-saving FD?", table: { headers: ["", "NSC", "Tax-saving FD"], rows: [["Safety", "Government of India", "Bank, insured up to ₹5 lakh"], ["Lock-in", "5 years", "5 years"], ["Regular interest", "No", "Possible"], ["TDS", "No", "Yes, above the yearly limit"], ["Use for a loan", "Yes, as security", "No"]] }, paragraphs: ["Compare the interest rates on the day you invest. Use the <a href=\"/fd-calculator/\">FD calculator</a> for the bank offer."] },
    ],
    faqs: [{ q: "Can I close an NSC early?", a: "Only when the holder dies, when a court orders it, or when a lender takes a pledged certificate." }],
  },

  "nps-tier-1-calculator.html": {
    sections: [
      { h2: "Tax saved by the employer's part", table: { headers: ["Basic pay a year", "14% from the employer", "Saved at 20%", "Saved at 30%"], rows: [600000, 900000, 1500000].map((b) => [inr(b), inr(b * 0.14), inr(b * 0.14 * 0.2 * 1.04), inr(b * 0.14 * 0.3 * 1.04)]) }, paragraphs: ["The rate is the slab of your last rupee, and 4% cess is included. If your new-regime tax is already zero, NPS saves you no tax this year."] },
      { h2: "Which part works in which regime", table: { headers: ["Payment", "Old regime", "New regime"], rows: [["Employer's part", "Up to 10% of basic and DA in private jobs, 14% in government jobs", "Up to 14%"], ["Your own part, inside the ₹1.5 lakh limit", "Yes", "No"], ["Your extra ₹50,000", "Yes", "No"]] } },
      { h2: "Before you ask HR for it", list: ["The employer's part usually comes out of your CTC, so your monthly pay goes down.", "The money is locked until you are 60, with a few exceptions for part payments.", "At the end, a part must buy a pension. The pension is taxed as income.", "Payments by the employer to EPF, NPS and superannuation above ₹7.5 lakh a year together are taxed."] },
    ],
  },

  "india-capital-gains-tax-calculator.html": {
    sections: [
      {
        h2: "When indexation wins for a property",
        table: {
          headers: ["Bought", "Price", "Sold in 2026–27 for", "Tax at 12.5%", "Tax at 20% with index"],
          rows: [["2005-06", 2000000, 9000000], ["2012-13", 4000000, 9000000], ["2020-21", 5000000, 9000000]].map(([y, b, s]) => { const p = property(b, y, s); return [y.replace("-", "–"), inr(b), inr(s), inr(p.flat), inr(p.indexed)]; }),
        },
        paragraphs: ["Both columns include 4% cess. The index for 2026–27 is 384. Indexation wins when you held the property for long and the price rose slowly. After a fast rise, the flat 12.5% is lower. You may choose the lower one only as a resident, and only for land or a building bought before 23 July 2024."],
      },
      { h2: "Rates for other investments", table: { headers: ["Investment", "Long-term after", "Short-term", "Long-term"], rows: [["Listed shares and equity funds", "12 months", "20%", "12.5% above ₹1.25 lakh a year"], ["Property and gold", "24 months", "Your slab", "12.5%"], ["Debt funds bought since April 2023", "Never", "Your slab", "Your slab"], ["Crypto", "Never", "30%", "30%"]] } },
      { h2: "Ways to pay less", list: ["Buy or build a home with the gain from another home within the time limits of the law.", "Put up to ₹50 lakh of a property gain into the special bonds of REC or PFC within six months.", "Set a loss on shares against a gain. A long-term loss can be used only against long-term gains.", "Add the cost of improvements, the broker's fee and stamp duty to the purchase price. Keep the bills."] },
    ],
    faqs: [{ q: "Which index do I use for a home bought before 2001?", a: "Use its fair market value on 1 April 2001 as the price and 100 as the index. For land and buildings this value may not be higher than the stamp duty value of that day." }],
  },

  "fd-vs-liquid-fund-calculator.html": {
    sections: [
      { h2: "₹5,00,000 at 7% with a 30% slab", table: { headers: ["Time", "FD after tax", "Liquid fund after tax", "Arbitrage fund after tax"], rows: [1, 2, 3].map((y) => [y === 1 ? "1 year" : `${y} years`, inr(fund(500000, 7, y, "slab")), inr(fund(500000, 7, y, "slab")), inr(fund(500000, 7, y, "eq"))]) }, paragraphs: ["All three use the same 7% to show only the effect of tax. In real life the returns differ, so type the numbers that you find today."] },
      { h2: "How each one is taxed", table: { headers: ["Product", "Tax", "When"], rows: [["FD", "Your slab", "Every year, also if the bank pays the interest at the end"], ["Liquid fund bought since April 2023", "Your slab", "Only when you sell"], ["Arbitrage fund, up to 12 months", "20%", "When you sell"], ["Arbitrage fund, more than 12 months", "12.5% above ₹1.25 lakh of gains a year", "When you sell"]] }, paragraphs: ["The ₹1.25 lakh limit is for all your shares and equity funds together. If you already use it for other gains, the arbitrage fund brings less."] },
      { h2: "Which one fits", list: ["<strong>Emergency money:</strong> a liquid fund pays out in about one working day.", "<strong>A fixed date and a fixed amount:</strong> an FD. The rate cannot change.", "<strong>High slab and more than one year:</strong> an arbitrage fund, but its return moves and some months can be negative.", "<strong>5% slab:</strong> tax hardly matters, so choose the best rate and the safest bank."] },
    ],
  },

  "no-cost-emi-calculator.html": {
    meta: { directAnswer: "No-cost EMI is rarely free. The shop pays the interest with a discount, but you pay 18% GST on that interest and often a processing fee." },
    sections: [
      { h2: "A ₹30,000 phone on 6-month no-cost EMI", table: { headers: ["Line", "Amount"], rows: [["Monthly EMI", inr(5000)], ["Interest that the shop covers, at 15%", inr(nc.interest)], ["18% GST on this interest", inr(nc.gst)], ["Processing fee of ₹199 with GST", inr(199 * 1.18)], ["What you pay on top of ₹30,000", inr(nc.extra)]] }, paragraphs: ["A real no-cost offer would add nothing. Here you pay about 1.4% more than the price. The longer the plan, the larger the GST part."] },
      { h2: "Compare it with paying at once", list: ["Ask for the price without EMI. A cash or card discount that you lose is also a cost of the EMI.", "Reward points are often not given for EMI purchases.", "The full price blocks your card limit at the start.", "If you return the product, the GST and the fee may not come back."] },
      { h2: "When it makes sense", paragraphs: ["It is a fair choice when no discount is lost, the fee is small and you keep the cash in savings. It is a poor one if you would not buy the product without it. If you miss a payment, the bank charges late fees and normal card interest, which can be more than 40% a year."] },
    ],
  },

  "salary-hike-calculator.html": {
    sections: [
      { h2: "New CTC after a hike", table: { headers: ["Current CTC", "8%", "12%", "20%", "30%"], rows: [600000, 1000000, 1500000, 2500000].map((c) => [inr(c), ...[8, 12, 20, 30].map((h) => inr(c * (1 + h / 100)))]) } },
      { h2: "How much of the raise you keep", table: { headers: ["From", "To", "Raise", "Extra income tax", "Left"], rows: [[1000000, 1200000], [1500000, 1680000], [2500000, 2800000]].map(([a, b]) => { const t = newTax(b) - newTax(a); return [inr(a), inr(b), inr(b - a), inr(t), inr(b - a - t)]; }) }, paragraphs: ["This uses the new regime and treats the CTC as salary. Provident fund and gratuity make the real amount a little lower."] },
      { h2: "Before you accept the number", list: ["Take off inflation. With prices up 5%, a hike of 8% makes you about 2.9% richer.", "Ask how much of the raise is fixed. A bonus depends on results.", "Check if the joining bonus must be paid back when you leave early.", "Ask from which month the new pay counts. Three months of delay cost a quarter of the first year's raise."] },
    ],
  },

  "advance-tax-calculator.html": {
    sections: [
      { h2: "Example with ₹1,20,000 of tax", table: { headers: ["Pay by", "Total paid by then", "This payment"], rows: [["15 June", 0.15, 0.15], ["15 September", 0.45, 0.3], ["15 December", 0.75, 0.3], ["15 March", 1, 0.25]].map(([d, c, p]) => [d, inr(120000 * c), inr(120000 * p)]) }, paragraphs: ["Take off the TDS of the year first. If your tax is ₹1,20,000 and ₹80,000 is taken by TDS, plan only ₹40,000."] },
      { h2: "Who has to pay", list: ["Anyone whose tax after TDS is ₹10,000 or more in the year.", "Employees with other income, such as rent, interest or gains from shares.", "Freelancers and business owners. With the presumptive scheme, one payment by 15 March is enough.", "People aged 60 or older without business income do not have to pay."] },
      { h2: "What a late payment costs", paragraphs: ["The interest is 1% for each month on the missing amount. If you miss the first payment of ₹18,000, it is three months of 1%, or ₹540. If less than 90% of the tax is paid by 31 March, another 1% a month runs from April until you pay.", "A gain from shares or a dividend cannot be planned. No interest is due if you include it in the next payment."] },
    ],
  },

  "car-loan-calculator.html": {
    sections: [
      { h2: "A loan of ₹8,00,000 at 10%", table: { headers: ["Time", "EMI", "Interest in total"], rows: [3, 4, 5, 7].map((y) => { const e = emi(800000, 10, y); return [`${y} years`, inr(e), inr(e * y * 12 - 800000)]; }) }, paragraphs: [`Seven years lower the EMI by ${inr(emi(800000, 10, 5) - emi(800000, 10, 7))} compared with five years, but the interest grows by ${inr(emi(800000, 10, 7) * 84 - emi(800000, 10, 5) * 60)}.`] },
      { h2: "How much car can you afford?", list: ["Pay at least 20% of the on-road price yourself.", "Choose four years or less if you can.", "Keep the EMI, fuel, insurance and service together below 15% of your take-home pay."], paragraphs: ["A car loses value faster than a long loan goes down. After three years of a seven-year loan you can owe more than the car is worth."] },
      { h2: "Costs that the EMI does not show", list: ["The processing fee, plus 18% GST", "Insurance for the first year, and cover that the dealer adds without asking", "Road tax and registration", "A charge for paying a fixed-rate loan early. Ask for this number before you sign."] },
    ],
    faqs: [{ q: "Is the interest on a car loan tax-free?", a: "Not for a private car. A business or a freelancer can count the interest as a cost for the part of the use that is for work." }],
  },

  "gst-inclusive-calculator.html": {
    sections: [
      { h2: "GST inside common prices", table: { headers: ["Price with GST", "GST at 5%", "GST at 18%", "GST at 40%"], rows: [100, 499, 1000, 25000].map((p) => [inr(p), ...[5, 18, 40].map((r) => `₹${f(p - p / (1 + r / 100), 2, "en-IN")}`)]) }, paragraphs: ["Do not take 18% off the price. 18% of ₹1,000 is ₹180, but the GST inside ₹1,000 is ₹152.54, because the 18% was added to ₹847.46."] },
      { h2: "Put it on an invoice", list: ["Write the value without GST first, here ₹847.46.", "Customer in the same state: 9% CGST of ₹76.27 and 9% SGST of ₹76.27.", "Customer in another state: 18% IGST of ₹152.54.", "Round the total of the invoice to the nearest rupee, not each line."] },
      { h2: "MRP and discounts", paragraphs: ["The MRP on a pack always includes GST. A shop may not add GST on top of it. If a shop gives 10% off an MRP of ₹1,180, the customer pays ₹1,062, and the GST inside at 18% is ₹162. The discount lowers the tax too, as long as it is shown on the bill."] },
    ],
  },

  "attendance-calculator.html": {
    sections: [
      {
        h2: "How many classes can you miss at 75%?",
        table: {
          headers: ["Held", "Attended", "Now", "What it means"],
          rows: [[40, 36], [40, 32], [40, 30], [40, 28], [60, 40]].map(([h, a]) => {
            const miss = Math.floor(a / 0.75 - h + 1e-9);
            const need = Math.ceil((0.75 * h - a) / 0.25 - 1e-9);
            return [String(h), String(a), `${f((a / h) * 100, 1)}%`, a / h >= 0.75 ? (miss ? `You can miss the next ${miss}` : "Exactly at the limit. Miss none") : `Attend the next ${need}`];
          }),
        },
        paragraphs: ["Below 75% each missed class costs three attended ones. That is why a small gap takes so long to close."],
      },
      { h2: "Before you skip a class", list: ["Check the number in the college portal. A late entry by a teacher can make it lower than your own count.", "Count the classes that are still left. If you need 15 and only 10 are left, you cannot reach 75% this term.", "Keep two or three classes in reserve for illness.", "A double lab often counts as two or three classes."] },
      { h2: "If you cannot reach the limit", paragraphs: ["Many colleges accept a lower figure, often 65%, with a medical certificate or for official events. Hand in the papers in the same week and not at the end of the term. Talk to the class adviser before the list for the exam is made."] },
    ],
  },

  "budget-50-30-20.html": {
    sections: [
      { h2: "The split for different take-home pay", table: { headers: ["Pay a month", "Needs 50%", "Wants 30%", "Savings 20%"], rows: [30000, 50000, 80000, 150000].map((p) => [inr(p), inr(p * 0.5), inr(p * 0.3), inr(p * 0.2)]) } },
      { h2: "Change the shares to fit your life", table: { headers: ["Situation", "Needs", "Wants", "Savings"], rows: [["Low pay or high rent", "65", "20", "15"], ["Living with parents", "30", "30", "40"], ["Paying off a credit card", "50", "10", "40"], ["Pay above ₹2 lakh a month", "35", "30", "35"]] }, paragraphs: ["These are starting points and not rules. The smallest payment on a loan is a need. Everything that you pay above it counts as savings, because it reduces what you owe."] },
      { h2: "Make it work each month", list: ["Move the savings on the day the salary comes, not at the end of the month.", "Divide yearly bills, such as insurance, by 12 and put them into needs.", "Build an emergency fund of three to six months of needs first.", "Check the three totals once a month. Ten minutes are enough."] },
    ],
  },

  "rent-receipt-generator.html": {
    meta: { directAnswer: "Your employer needs rent receipts before it gives you the HRA exemption. Fill in the names, the address and the rent, and print one receipt for each month." },
    sections: [
      { h2: "What a valid receipt shows", table: { headers: ["Item", "Rule"], rows: [["Names of tenant and landlord", "As in the rent agreement"], ["Address and month", "One receipt can cover one month or a quarter"], ["Signature of the landlord", "Needed on every receipt"], ["PAN of the landlord", "Needed when the rent is above ₹1 lakh a year"], ["Revenue stamp of ₹1", "Only when more than ₹5,000 is paid in cash"]] }, paragraphs: ["The tool prints the receipt. It cannot sign it. Give the pages to your landlord for a signature."] },
      { h2: "What the tax office checks", list: ["The rent should go from your bank account to the landlord. Cash is hard to prove.", "The landlord must show the rent as income. The PAN connects both returns.", "You may pay rent to your parents if they own the home. Pay it by bank transfer and make an agreement.", "HRA counts only in the old tax regime. In the new regime receipts bring no tax saving."] },
      { h2: "Rent above ₹50,000 a month", paragraphs: ["You must take 2% TDS from the rent and pay it to the government once a year, or when you move out. Write the rent before TDS on the receipt. Use the <a href=\"/hra-calculator/\">HRA calculator</a> to see how much of your HRA is free of tax."] },
    ],
    faqs: [{ q: "Are false receipts found?", a: "Often, yes. The tax office compares the PAN of the landlord with the rent that he or she reports. A false claim can cost the tax, interest and a penalty of up to 200% of the tax." }],
  },

  "guides/india-income-tax-slabs-fy-2026-27.html": {
    sections: [
      { h2: "Tax by salary in the new regime", table: { headers: ["Salary", "Taxable after ₹75,000", "Tax with 4% cess", "Tax a month"], rows: [1000000, 1275000, 1500000, 1800000, 2000000, 2500000, 3000000].map((g) => [inr(g), inr(g - 75000), inr(newTax(g)), inr(newTax(g) / 12)]) }, paragraphs: ["Pages with the full calculation: <a href=\"/income-tax-on-10-lpa-fy-2026-27/\">₹10 lakh</a>, <a href=\"/income-tax-on-15-lpa-fy-2026-27/\">₹15 lakh</a>, <a href=\"/income-tax-on-20-lpa-fy-2026-27/\">₹20 lakh</a>, <a href=\"/income-tax-on-25-lpa-fy-2026-27/\">₹25 lakh</a> and <a href=\"/income-tax-on-30-lpa-fy-2026-27/\">₹30 lakh</a>."] },
      { h2: "How to read the slabs", paragraphs: [`Each rate applies only to the income inside its slab. With a taxable income of ₹14,25,000 you do not pay 15% on everything. You pay nothing on the first 4 lakh, ₹20,000 on the next 4 lakh, ₹40,000 on the next 4 lakh and ₹33,750 on the last ₹2,25,000. Together this is ${inr(newSlabs(1425000))}, and ${inr(newTax(1500000))} with cess.`] },
      { h2: "Old regime for older people", table: { headers: ["Age", "No tax up to"], rows: [["Under 60", "₹2.5 lakh"], ["60 to 79", "₹3 lakh"], ["80 or older", "₹5 lakh"]] }, paragraphs: ["The new regime has the same slabs for every age."] },
    ],
  },
};
