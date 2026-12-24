/**
 * Extra sections for the guide pages. Worked figures are calculated here, and the income-tax ones use
 * the slabs in india-tax-fy.mjs, so they follow a new financial year.
 */
import {
  CESS_RATE,
  INDIA_INCOME_TAX_FY,
  NEW_REGIME_SLABS,
  OLD_REGIME_SLABS,
  REBATE_87A_NEW_TAXABLE_MAX,
  REBATE_87A_OLD_CAP,
  REBATE_87A_OLD_TAXABLE_MAX,
  STD_DED_NEW,
  STD_DED_OLD,
} from "./india-tax-fy.mjs";

const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const inr2 = (n) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const FY = INDIA_INCOME_TAX_FY.fyLabel;

function slabTax(taxable, slabs) {
  let tax = 0;
  let lower = 0;
  for (const [upper, rate] of slabs) {
    if (taxable <= lower) break;
    tax += (Math.min(taxable, upper) - lower) * rate;
    lower = upper;
  }
  return tax;
}
/** New-regime tax before cess, after the rebate or marginal relief. */
function newTax(taxable) {
  const tax = slabTax(taxable, NEW_REGIME_SLABS);
  return Math.min(tax, Math.max(0, taxable - REBATE_87A_NEW_TAXABLE_MAX));
}
function newTaxNoRelief(taxable) {
  return slabTax(taxable, NEW_REGIME_SLABS);
}
function oldTax(taxable) {
  const tax = slabTax(taxable, OLD_REGIME_SLABS);
  return taxable <= REBATE_87A_OLD_TAXABLE_MAX ? Math.max(0, tax - REBATE_87A_OLD_CAP) : tax;
}
/** Deductions beyond the standard deduction at which the old regime costs the same as the new one. */
function breakeven(gross) {
  const target = newTax(gross - STD_DED_NEW);
  let lo = 0;
  let hi = gross;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (oldTax(gross - STD_DED_OLD - mid) > target) lo = mid;
    else hi = mid;
  }
  return Math.ceil(hi / 10) * 10;
}
/** Taxable income at which marginal relief stops mattering. */
const reliefEnd = (() => {
  let lo = REBATE_87A_NEW_TAXABLE_MAX;
  let hi = lo + 400000;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (newTaxNoRelief(mid) > mid - REBATE_87A_NEW_TAXABLE_MAX) lo = mid;
    else hi = mid;
  }
  return Math.round(lo);
})();

const reliefRows = [1200000, 1205000, 1210000, 1225000, 1250000, 1270000, 1300000].map((t) => [
  inr(t + STD_DED_NEW),
  inr(t),
  inr(newTaxNoRelief(t)),
  inr(newTax(t)),
  inr(newTax(t) * (1 + CESS_RATE)),
]);
const breakRows = [1275000, 1500000, 1800000, 2000000, 2400000, 3000000, 4000000].map((g) => [
  inr(g),
  inr(newTax(g - STD_DED_NEW) * (1 + CESS_RATE)),
  inr(breakeven(g)),
]);
const COMMON_DED = 150000 + 200000 + 50000 + 25000;

// Advance tax: nothing paid until 15 March on a yearly tax of ₹1,00,000.
const late = [
  [15000, 3],
  [45000, 3],
  [75000, 3],
].map(([base, months]) => base * 0.01 * months);
const lateTotal = late.reduce((a, b) => a + b, 0);

const emi = (P, annual, n) => {
  const r = annual / 1200;
  return (P * r * (1 + r) ** n) / ((1 + r) ** n - 1);
};
const sipFv = (() => {
  let fv = 0;
  for (let m = 0; m < 120; m++) fv = (fv + 5000) * 1.01;
  return fv;
})();

export const guidePageDepth = {
  "guides/india-87a-marginal-relief.html": {
    sections: [
      {
        h2: "Tax just above ₹12 lakh, with and without relief",
        paragraphs: [
          "The first column is salary before the ₹75,000 standard deduction. The last column is what you pay, with 4% cess.",
        ],
        table: {
          headers: ["Gross salary", "Taxable income", "Tax from the slabs", "Tax after relief", "You pay with cess"],
          rows: reliefRows,
        },
      },
      {
        h2: "Where the relief ends",
        paragraphs: [
          `Without relief, one extra rupee above ₹12 lakh would create a tax bill of about ${inr(newTaxNoRelief(1200000))}. Relief stops this. Your tax cannot be more than the amount by which you passed ₹12 lakh.`,
          `At a taxable income of about ${inr(reliefEnd)}, the normal slab tax becomes the smaller number. That is a salary of about ${inr(reliefEnd + STD_DED_NEW)}. Above it, only the slabs count.`,
          `Between these two points a pay rise brings almost nothing home. Of a raise from ₹12,75,000 to ₹13,25,000, tax and cess take ${inr(newTax(1250000) * 1.04)}. The cess is added after the relief, so the total can be slightly more than the raise.`,
        ],
      },
      {
        h2: "When the rebate does not help",
        list: [
          "<strong>Capital gains:</strong> gains taxed at a special rate, such as the 20% rate on listed shares held for a short time, do not get the new-regime rebate.",
          "<strong>Non-residents:</strong> the rebate is only for people who are resident in India for tax.",
          "<strong>Old regime:</strong> the limit there is ₹5 lakh of taxable income, and there is no marginal relief above it.",
        ],
        paragraphs: [
          'If you are a little above the limit, ask your employer about its contribution to NPS. It reduces taxable income in the new regime too. You can compare amounts with the <a href="/income-tax-calculator/">income tax calculator</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: "Do I have to file a return if my tax is zero because of the rebate?",
        a: "Usually yes. The rebate is applied when the return is worked out. If your income before the rebate is above the basic exemption limit, you need to file even when the final tax is zero.",
      },
      {
        q: "Is the ₹12 lakh limit before or after the standard deduction?",
        a: "After it. The limit applies to taxable income. A salaried person can therefore earn ₹12.75 lakh before tax starts, while a person with only interest or business income reaches the limit at ₹12 lakh.",
      },
    ],
  },
  "guides/india-new-vs-old-regime-breakeven.html": {
    sections: [
      {
        h2: "Deductions you need before the old regime wins",
        paragraphs: [
          `We calculated these figures with the FY ${FY} slabs for a salaried person under 60. The last column is what you must claim in the old regime, on top of its ₹50,000 standard deduction, to pay the same tax in both.`,
        ],
        table: { headers: ["Gross salary", "New regime tax with cess", "Old regime deductions needed"], rows: breakRows },
      },
      {
        h2: "Worked example: ₹15 lakh salary",
        paragraphs: [
          `The old regime needs about ${inr(breakeven(1500000))} of deductions to match. Full 80C (₹1,50,000), home-loan interest on your own house (₹2,00,000), extra NPS (₹50,000) and family health insurance (₹25,000) come to ${inr(COMMON_DED)}.`,
          `You are still ${inr(breakeven(1500000) - COMMON_DED)} short. If you also pay rent, for example because you work in another city, and can claim at least that much HRA, the old regime becomes cheaper. If not, stay with the new one. Work out your exemption with the <a href="/hra-calculator/">HRA calculator</a> first.`,
        ],
      },
      {
        h2: "What counts in each regime",
        table: {
          headers: ["Item", "Old regime", "New regime"],
          rows: [
            ["Standard deduction on salary", "₹50,000", "₹75,000"],
            ["80C (PF, PPF, ELSS, life insurance)", "Up to ₹1,50,000", "No"],
            ["Health insurance premium", "Yes, with limits", "No"],
            ["HRA exemption", "Yes", "No"],
            ["Interest on a loan for the home you live in", "Up to ₹2,00,000", "No"],
            ["Employer's NPS contribution", "Yes", "Yes"],
          ],
        },
      },
      {
        h2: "Before you choose",
        list: [
          "<strong>The new regime is the default.</strong> To use the old one you must choose it, and you must file your return by the due date.",
          "<strong>Your employer's choice is not final.</strong> A salaried person can pick the other regime when filing, even if tax was cut from salary under the first one.",
          "<strong>Business income is different.</strong> With business or professional income you cannot move back and forth each year. Ask a tax adviser before you switch.",
          "<strong>Count only real spending.</strong> Locking ₹1,50,000 in a product that you do not need only to save tax can cost more than it saves.",
        ],
      },
    ],
    faqs: [
      {
        q: "At what salary is the old regime never useful?",
        a: `Up to a gross salary of ₹12.75 lakh the new regime already gives zero tax, so the old one cannot do better. Above that, it depends on your deductions. From about ₹24 lakh and more you need around ${inr(Math.round(breakeven(3000000) / 1000) * 1000)}.`,
      },
      {
        q: "Does the comparison change for senior citizens?",
        a: "A little. In the old regime, the tax-free amount is ₹3 lakh from age 60 and ₹5 lakh from age 80, so slightly smaller deductions are enough. The new regime has the same slabs at every age.",
      },
    ],
  },
  "guides/india-advance-tax-calendar.html": {
    sections: [
      {
        h2: "Example: ₹1,00,000 of tax after TDS",
        table: {
          headers: ["Pay by", "Total paid by then", "This payment"],
          rows: [
            ["15 June", "₹15,000", "₹15,000"],
            ["15 September", "₹45,000", "₹30,000"],
            ["15 December", "₹75,000", "₹30,000"],
            ["15 March", "₹1,00,000", "₹25,000"],
          ],
        },
        paragraphs: [
          "Start with the tax on your full-year income. Subtract the TDS that others have cut or will cut. If ₹10,000 or more is left, use the percentages on that amount.",
        ],
      },
      {
        h2: "What late payment costs",
        paragraphs: [
          "Interest is 1% a month on the part that is missing. For each of the first three dates it is charged for three months, and for 15 March it is one month.",
          `If you pay nothing until 15 March in the example, the interest is ${inr(late[0])} for June, ${inr(late[1])} for September and ${inr(late[2])} for December. The total is ${inr(lateTotal)}.`,
          "There is a small margin on the first two dates. No interest is charged if you have paid at least 12% by June and 36% by September.",
          "A second interest charge starts on 1 April if you have paid less than 90% of the year's tax by then. It is also 1% a month and runs until you pay.",
        ],
      },
      {
        h2: "Who follows a different rule",
        list: [
          "<strong>Freelancers and small businesses on presumptive tax</strong> can pay the full amount in one payment by 15 March.",
          "<strong>Residents aged 60 or over with no business income</strong> do not pay advance tax.",
          "<strong>People with a salary only</strong> usually owe nothing extra, because the employer cuts TDS each month. Tell the employer about bank interest and it can be included.",
        ],
      },
      {
        h2: "Income you could not predict",
        paragraphs: [
          "You may sell shares or receive a dividend after a date has passed. You are not charged for missing the earlier dates on that income, if you include the tax in the next payments. For income after 15 March, pay by 31 March.",
          'Work out each part first: <a href="/india-capital-gains-tax-calculator/">capital gains</a> have their own rates, and the <a href="/income-tax-calculator/">income tax calculator</a> gives the tax on the rest.',
        ],
      },
    ],
    faqs: [
      {
        q: "What if the due date is a bank holiday?",
        a: "Online payment works on holidays, so it is safest to pay on or before the date. Keep the challan receipt, because you need its number when you file the return.",
      },
      {
        q: "I paid too much advance tax. What happens?",
        a: "The extra amount is returned as a refund after your return is processed. You can also pay less in the next instalment of the same year if your income is lower than you expected.",
      },
    ],
  },
  "guides/india-gst-rates-reference.html": {
    sections: [
      {
        h2: "Old rate and new rate",
        paragraphs: ["The rates changed on 22 September 2025. Old price lists and saved invoices can still show the first column."],
        table: {
          headers: ["Example", "Before", "Now"],
          rows: [
            ["Butter, ghee, cheese", "12%", "5%"],
            ["Soap, shampoo, toothpaste, hair oil", "18%", "5%"],
            ["Air conditioners, large TVs, cement", "28%", "18%"],
            ["Small cars", "28% plus cess", "18%"],
            ["Motorcycles up to 350 cc", "28%", "18%"],
            ["Larger cars, aerated drinks", "28% plus cess", "40%"],
            ["Individual life and health insurance", "18%", "Nil"],
          ],
        },
      },
      {
        h2: "One rate, two names on the invoice",
        paragraphs: [
          "The place of the sale decides the split. For ₹10,000 at 18%, a sale inside one state shows CGST ₹900 and SGST ₹900. A sale to another state shows IGST ₹1,800. The customer pays ₹11,800 in both cases.",
        ],
      },
      {
        h2: "Who must register",
        list: [
          "<strong>Goods:</strong> yearly turnover above ₹40 lakh. Some states use ₹20 lakh.",
          "<strong>Services:</strong> yearly turnover above ₹20 lakh, or ₹10 lakh in some special category states.",
          "<strong>Below the limit:</strong> some sellers must register anyway, for example many who sell goods to other states.",
        ],
        paragraphs: [
          "A small business can choose the composition scheme if its turnover is up to ₹1.5 crore. It pays 1% of turnover for trade and manufacturing or 5% for restaurants. Service providers can use a 6% version up to ₹50 lakh. These sellers cannot show GST on a bill or claim input credit.",
        ],
      },
      {
        h2: "How to find the right rate",
        list: [
          "Find the HSN code for goods or the SAC code for services. A supplier's invoice often shows it.",
          'Look it up in the <a href="/hsn-gst-rate-finder/">HSN GST rate finder</a>.',
          "Check conditions. The rate for clothes and shoes depends on the price of each piece, and for food it can depend on the pack.",
          "Confirm it on the CBIC website before you print invoices.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are 12% and 28% GST completely gone?",
        a: "They ended for almost all goods and services on 22 September 2025. Credit notes and corrections for older sales still use the rate that applied on the date of the sale.",
      },
    ],
  },
  "guides/gst-inclusive-vs-exclusive.html": {
    sections: [
      {
        h2: "Quick multipliers for each rate",
        table: {
          headers: ["Rate", "Add GST: multiply by", "Remove GST: divide by", "GST as a part of the full price"],
          rows: [
            ["3%", "1.03", "1.03", "3/103, about 2.91%"],
            ["5%", "1.05", "1.05", "1/21, about 4.76%"],
            ["18%", "1.18", "1.18", "9/59, about 15.25%"],
            ["40%", "1.40", "1.40", "2/7, about 28.57%"],
          ],
        },
        paragraphs: [
          "The last column shows why you cannot take 18% off a price that includes GST. Only 15.25% of that price is tax.",
        ],
      },
      {
        h2: "Rounding",
        paragraphs: [
          `A price of ₹500 with 18% GST inside gives a base of ${inr2(500 / 1.18)} and GST of ${inr2(500 - 500 / 1.18)}. Keep two decimals in each line. Calculate the base first and take the GST as the rest, so that both always add up to the price.`,
          `Inside one state the GST is split into two equal halves. ${inr2(500 - 500 / 1.18)} becomes ${inr2((500 - 500 / 1.18) / 2)} for CGST and the same for SGST, so one paisa can appear or disappear. This is normal.`,
        ],
      },
      {
        h2: "Two rates in one basket",
        paragraphs: [
          `Suppose a customer pays ₹1,050 for an item taxed at 5% and ₹1,180 for an item taxed at 18%. Split each one alone. The base is ₹1,000 + ₹1,000 and the GST is ₹50 + ₹180 = ₹230. Using one average rate on ₹2,230 gives a wrong number.`,
        ],
      },
      {
        h2: "Words that tell you which one it is",
        table: {
          headers: ["Text on a quote", "Meaning"],
          rows: [
            ["“+ GST”, “GST extra”, “plus taxes”", "Exclusive. Tax is added later"],
            ["“Inclusive of all taxes”, MRP", "Inclusive. You pay this amount"],
            ["No words at all", "Ask in writing before you agree"],
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Which is better for a quote, inclusive or exclusive?",
        a: "For a business customer, use exclusive and show the GST on its own line, because the customer may claim it back. For a private customer, show the full price, because that is what they pay.",
      },
      {
        q: "Can I add GST and then remove it to get the same number?",
        a: "Yes. Multiply by 1.18 to add 18% and divide by 1.18 to remove it. If you subtract 18% instead, ₹1,180 becomes ₹967.60 and not ₹1,000.",
      },
    ],
  },
  "guides/india-id-formats.html": {
    sections: [
      {
        h2: "Common Indian codes and how they are built",
        table: {
          headers: ["Code", "Length", "Pattern", "Check it here"],
          rows: [
            ["PAN", "10", "5 letters, 4 digits, 1 letter", '<a href="/pan-card-validator/">PAN validator</a>'],
            ["GSTIN", "15", "2-digit state code, PAN, 1 character, usually Z, 1 check character", '<a href="/gstin-validator/">GSTIN validator</a>'],
            ["IFSC", "11", "4 letters for the bank, a zero, 6 characters for the branch", '<a href="/ifsc-format/">IFSC checker</a>'],
            ["Aadhaar", "12", "Digits only, never starts with 0 or 1, last digit is a check digit", '<a href="/aadhaar-format-checker/">Aadhaar checker</a>'],
            ["PIN code", "6", "Digits only, first digit shows the postal region", '<a href="/pincode-format/">PIN code checker</a>'],
            ["UPI ID", "Not fixed", "A name, the @ sign and a short bank or app name", '<a href="/upi-id-format/">UPI ID checker</a>'],
          ],
        },
      },
      {
        h2: "What you can read from a PAN and a GSTIN",
        list: [
          "<strong>Fourth letter of a PAN:</strong> the type of holder. P is a person, C a company, F a firm, H a Hindu undivided family and T a trust.",
          "<strong>Fifth letter of a PAN:</strong> for a person, the first letter of the surname.",
          "<strong>First two digits of a GSTIN:</strong> the state, for example 27 for Maharashtra, 29 for Karnataka and 07 for Delhi.",
          "<strong>Characters 3 to 12 of a GSTIN:</strong> the PAN of the business. If a supplier's PAN and GSTIN do not match, ask why.",
        ],
      },
      {
        h2: "Typing mistakes that happen often",
        paragraphs: [
          "The fifth character of an IFSC is the number zero, not the letter O. In a PAN, the letters O and I are often confused with 0 and 1. The position tells you which one is correct, because the first five are always letters and the next four are always digits.",
          "Aadhaar and GSTIN have a check character at the end. It catches most cases of one wrong digit. PAN and IFSC do not have a public check rule, so a wrong letter can still look correct.",
        ],
      },
      {
        h2: "Keep these numbers safe",
        paragraphs: [
          "A bank account number, an IFSC or a UPI ID is safe to give to someone who has to pay you. Your PAN and Aadhaar are more sensitive. Share them only when there is a clear reason, and give a masked Aadhaar if the other side accepts it. Nobody needs your PIN or OTP to send you money.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a valid format mean the number is real?",
        a: "No. It means only that the number is built in the right way. To confirm it, use the e-filing portal for PAN, the GST portal for GSTIN and your bank for an IFSC.",
      },
    ],
  },
  "guides/india-finance-tools.html": {
    sections: [
      {
        h2: "Choose a calculator by question",
        table: {
          headers: ["Your question", "Tool"],
          rows: [
            ["What will my monthly loan payment be?", '<a href="/emi-calculator/">EMI calculator</a>'],
            ["How much interest do I save if I pay early?", '<a href="/home-loan-prepayment-calculator/">Home loan prepayment</a>'],
            ["What could a monthly investment become?", '<a href="/sip-calculator/">SIP calculator</a>'],
            ["What does a bank deposit pay at the end?", '<a href="/fd-calculator/">FD calculator</a>'],
            ["How much income tax will I pay?", '<a href="/income-tax-calculator/">Income tax calculator</a>'],
            ["What reaches my bank account each month?", '<a href="/ctc-to-in-hand-calculator/">CTC to in-hand</a>'],
            ["How much GST is in this price?", '<a href="/gst-calculator/">GST calculator</a>'],
          ],
        },
      },
      {
        h2: "Three worked examples",
        list: [
          `<strong>Loan:</strong> ₹10 lakh at 9% for 15 years has an EMI of ${inr(emi(1000000, 9, 180))}. The total interest is ${inr(emi(1000000, 9, 180) * 180 - 1000000)}.`,
          `<strong>Fixed deposit:</strong> ₹1 lakh at 7% for 5 years, with interest added every quarter, becomes ${inr(100000 * 1.0175 ** 20)}.`,
          `<strong>SIP:</strong> ₹5,000 a month for 10 years is ₹6,00,000 of your own money. At an assumed 12% a year it becomes about ${inr(sipFv)}. The return is not promised.`,
        ],
      },
      {
        h2: "A sensible order for a new earner",
        list: [
          "Find your monthly in-hand salary. Plan with this number and not with the CTC.",
          "Keep money for three to six months of expenses in a savings account or a short deposit.",
          "Pay off credit card debt. Its interest is much higher than any deposit pays.",
          "Compare the two tax regimes before you buy a product only to save tax.",
          "Then plan long-term investments and larger loans.",
        ],
      },
      {
        h2: "Why your bank's number can be different",
        paragraphs: [
          "Banks may count the exact number of days, add interest on another schedule or round each instalment. Fees, insurance and GST on fees are not part of a simple EMI. Use our result to compare offers, and use the bank's written schedule for the final decision.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do these calculators store my salary or loan details?",
        a: "No. The calculation runs in your browser. If you use a share link, the numbers you typed are part of that link, so send it only to people who may see them.",
      },
      {
        q: "Which tax year do the income-tax tools use?",
        a: `They use the slabs for FY ${FY}. We update them when a Union Budget changes the rates.`,
      },
    ],
  },
  "guides/design-pdf-tools.html": {
    sections: [
      {
        h2: "Pick a tool by task",
        table: {
          headers: ["What you want to do", "Tool"],
          rows: [
            ["Join several PDFs into one", '<a href="/pdf-merge/">Merge PDF</a>'],
            ["Make a PDF small enough for a form", '<a href="/compress-pdf/">Compress PDF</a>'],
            ["Turn photos of pages into one PDF", '<a href="/jpg-to-pdf/">JPG to PDF</a>'],
            ["Get a picture of each PDF page", '<a href="/pdf-to-jpg/">PDF to JPG</a>'],
            ["Bring a photo below a KB limit", '<a href="/reduce-image-size-in-kb/">Reduce image size in KB</a>'],
            ["Change the width and height", '<a href="/image-resizer/">Image resizer</a>'],
            ["Cut away the edges", '<a href="/image-cropper/">Image cropper</a>'],
            ["Make a code for a link or Wi-Fi", '<a href="/qr-code-generator/">QR code generator</a>'],
          ],
        },
      },
      {
        h2: "Which image format to use",
        table: {
          headers: ["Format", "Good for", "Weak point"],
          rows: [
            ["JPG", "Photos and upload forms", "No transparent background. Loses a little quality each time you save"],
            ["PNG", "Logos, screenshots, text", "Large files for photos"],
            ["WebP", "Pictures on a website", "Some older programs and forms do not accept it"],
            ["SVG", "Icons and logos at any size", "Not for photos"],
          ],
        },
      },
      {
        h2: "Example: documents for an online form",
        list: [
          "Photograph each page in daylight, from directly above, and crop to the paper.",
          "Put the pages in order with JPG to PDF.",
          "Look at the size. If the form allows 500 KB and you have 1.8 MB, use Compress PDF.",
          "Open the result and zoom in on the smallest text, such as a roll number. If you cannot read it, go back and remove pages instead of making the quality lower.",
        ],
      },
      {
        h2: "Mistakes to avoid",
        list: [
          "<strong>Compressing twice.</strong> Always start again from the original file. Each round removes more detail.",
          "<strong>Making a small picture bigger.</strong> It gets more pixels but not more detail.",
          "<strong>Sending a picture of text when text is needed.</strong> A scan cannot be searched or read aloud. Keep the original document as well.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are my files uploaded?",
        a: "The PDF and image tools open the file in your browser and save the result on your device. Some pages load a program from the internet the first time, but your document is not sent with it.",
      },
      {
        q: "Can I use these tools on a phone?",
        a: "Yes, in a normal mobile browser. Very large PDFs can fail on a phone with little memory. In that case use a computer or split the file.",
      },
    ],
  },
  "guides/writing-tools.html": {
    sections: [
      {
        h2: "Length limits to know",
        table: {
          headers: ["Where", "Limit", "Counter"],
          rows: [
            ["Page title in search results", "About 60 characters are shown", '<a href="/serp-snippet-preview/">Snippet preview</a>'],
            ["Meta description", "About 155 characters are shown", '<a href="/character-counter/">Character counter</a>'],
            ["Post on X, free account", "280 characters", '<a href="/twitter-character-counter/">X counter</a>'],
            ["Instagram caption", "2,200 characters", '<a href="/instagram-caption-counter/">Instagram counter</a>'],
            ["LinkedIn post", "3,000 characters", '<a href="/linkedin-character-counter/">LinkedIn counter</a>'],
            ["YouTube title", "100 characters", '<a href="/youtube-title-character-counter/">YouTube title counter</a>'],
          ],
        },
        paragraphs: [
          "The first two are not hard limits. Google cuts by width, so a title with many wide letters is cut earlier.",
        ],
      },
      {
        h2: "How long does a text take?",
        table: {
          headers: ["Words", "Reading, 200 words a minute", "Speaking, 130 words a minute"],
          rows: [300, 500, 800, 1000, 1500, 2000].map((w) => [
            w.toLocaleString("en-US"),
            `${(w / 200).toFixed(1)} minutes`,
            `${(w / 130).toFixed(1)} minutes`,
          ]),
        },
        paragraphs: [
          'For a five-minute talk, write about 650 words. The <a href="/reading-time/">reading time tool</a> lets you type your own speed.',
        ],
      },
      {
        h2: "Example: cutting a sentence to fit",
        list: [
          "<strong>Before, 97 characters:</strong> In this article we are going to take a look at how you can go about calculating GST on a product.",
          "<strong>After, 43 characters:</strong> How to calculate GST on a product in India.",
        ],
        paragraphs: [
          "Remove the part that only announces the text. Put the subject first. Then count again. Here more than half of the length is gone and no fact is lost.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why do two word counters give different numbers?",
        a: "They use different rules. Our counter splits the text at spaces, so “well-known” is one word. Another program may count it as two, or may leave out numbers and symbols. Use the counter that your school or client uses for the final check.",
      },
    ],
  },
  "guides/seo-checklist.html": {
    sections: [
      {
        h2: "What the Search Console messages mean",
        table: {
          headers: ["Status", "Meaning", "What to do"],
          rows: [
            ["Discovered, currently not indexed", "Google knows the address but has not opened it", "Link to it from pages that are already indexed"],
            ["Crawled, currently not indexed", "Google read the page and did not keep it", "Add something that other pages do not have"],
            ["Duplicate without user-selected canonical", "Google found the same text at two addresses", "Choose one address and add a canonical tag"],
            ["Excluded by noindex", "The page asks not to be listed", "Remove the tag only if you want it in search"],
            ["Not found (404)", "The address does not exist", "Redirect it if the page moved, or leave it if it is gone"],
          ],
        },
      },
      {
        h2: "A plan for the first month",
        list: [
          "<strong>Day 1:</strong> add the site to Search Console and Bing Webmaster Tools, and submit the sitemap.",
          "<strong>Week 1:</strong> open every page on a phone. Fix text that is too small and buttons that are too close together.",
          "<strong>Week 2:</strong> give every page its own title and description. Look for two pages that answer the same question and join them.",
          "<strong>Week 3:</strong> add links between related pages. Each page needs at least one normal link that leads to it.",
          "<strong>Week 4:</strong> read the Performance report. Improve pages that people see but do not click.",
        ],
      },
      {
        h2: "Reading the Performance report",
        paragraphs: [
          "Sort by impressions and look at the average position. A page at position 8 to 20 is close. Add the answer that is missing and improve the title. A page at position 60 needs more than a new title. It usually lacks content or links from other sites.",
          "A page with 2,000 impressions and 10 clicks has a click rate of 0.5%. If its position is good, the title does not match what people want.",
        ],
      },
      {
        h2: "Things that waste time",
        list: [
          "Repeating the same keyword many times in a text.",
          "Buying links. Google can ignore them or act against the site.",
          "Asking for indexing every day. One request for each page is enough.",
          "Publishing many pages that differ only in a city or a number.",
        ],
        paragraphs: [
          'Before you publish, check the length of your title in the <a href="/serp-snippet-preview/">snippet preview</a>.',
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to pay for SEO tools?",
        a: "Not at the start. Search Console and Bing Webmaster Tools are free and use real data about your own site. Paid tools help later, when you want to compare your site with others.",
      },
    ],
  },
  "guides/y-chat-guide.html": {
    sections: [
      {
        h2: "Your first five minutes",
        list: [
          "Open Y-Chat, read the terms and confirm that you are 18 or older.",
          "Choose a nickname. It must start with a letter and can have up to 16 letters, numbers and underscores.",
          "Start in Welcome Lobby. LobbyBot is an automatic helper there, not a person.",
          "Say what you want to talk about. “Anyone watching the match?” gets more answers than “hi”.",
          "Click a name in the list to open a private window.",
        ],
      },
      {
        h2: "Which room to choose",
        table: {
          headers: ["Room", "Good for"],
          rows: [
            ["Welcome Lobby", "First visit, questions about Y-Chat"],
            ["20s Lounge", "General talk between people in their twenties"],
            ["Late Night", "Slow talk late in the day"],
            ["Now Playing and Throwbacks", "Music, new and old"],
            ["Game Day and Fantasy Desk", "Live sport and fantasy teams"],
            ["Gadgets", "Phones, computers and technical help"],
          ],
        },
        paragraphs: ["The rooms are small. If one is empty, try the lobby, or come back in the evening."],
      },
      {
        h2: "What is saved and what is not",
        paragraphs: [
          "A room shows only the messages that arrive while you are in it. There is no history to scroll back to, for you or for others who join later. A message can have up to 500 characters.",
          "Private messages reach only people who are online. An account is not needed to talk. It adds a buddy list and a status, and these stay on the computer where you made it.",
        ],
      },
      {
        h2: "Staying safe",
        list: [
          "Do not use your real name as your nickname.",
          "Never send money, codes, identity documents or your address to a person you met in chat.",
          "Use Ignore if somebody bothers you. After that, neither of you sees the other.",
          "Other people can copy or photograph what you write, even though Y-Chat does not keep it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I get my old Yahoo Messenger account back here?",
        a: "No. Y-Chat is an independent project and has no connection with Yahoo. Old Yahoo names, friends and messages are not available in it.",
      },
      {
        q: "Why can somebody else use my nickname?",
        a: "A guest nickname belongs to you only while you are connected. When you leave, another guest can choose it. Do not trust a person only because the name looks familiar.",
      },
    ],
  },
};
