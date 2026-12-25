/** Guides for the last short pages. Tax and contribution figures are calculated here, so tables and rules stay in step. */
const num = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/** Net, VAT and total for a list of net prices. */
const vatRows = (rate, prices, d = 2) => prices.map((p) => [num(p, d), num(p * rate, d), num(p * (1 + rate), d)]);

/* Ghana: monthly PAYE bands of Act 1178, in force from 1 September 2026, and the bands before it. */
export const GHANA_BANDS = [[588, 0], [80, 0.05], [100, 0.1], [2900, 0.175], [16000, 0.25], [30332, 0.3], [Infinity, 0.35]];
const GHANA_OLD = [[490, 0], [110, 0.05], [130, 0.1], [3166.67, 0.175], [16000, 0.25], [30520, 0.3], [Infinity, 0.35]];
function bandTax(income, bands) {
  let left = income;
  let tax = 0;
  for (const [width, rate] of bands) {
    const part = Math.min(left, width);
    tax += part * rate;
    left -= part;
    if (left <= 0) break;
  }
  return tax;
}
const ghana = (basic) => {
  const ssnit = basic * 0.055;
  const paye = bandTax(basic - ssnit, GHANA_BANDS);
  return { ssnit, paye, home: basic - ssnit - paye, old: bandTax(basic - ssnit, GHANA_OLD) };
};

/* Philippines: SSS table in force since January 2025. */
export const sssMsc = (salary) => Math.min(35000, Math.max(5000, Math.floor((salary + 250) / 500) * 500));
const sssRow = (salary) => {
  const msc = sssMsc(salary);
  const ec = msc < 15000 ? 10 : 30;
  return [num(salary), num(msc), num(msc * 0.05), num(msc * 0.1 + ec), num(msc * 0.15 + ec)];
};

const KE_PROFIT = 2_400_000;

export const thinPageDepth12 = {
  "nigeria-vat-calculator.html": {
    meta: { directAnswer: "Nigeria charges 7.5% VAT. Multiply a net price by 1.075 to add it. To take it out of a total, divide the total by 1.075." },
    sections: [
      {
        h2: "7.5% VAT on common amounts",
        table: { headers: ["Net price (₦)", "VAT (₦)", "Total (₦)"], rows: vatRows(0.075, [1000, 5000, 20000, 150000, 1000000]) },
        paragraphs: ["A total of ₦10,000 has ₦697.67 of VAT in it, not ₦750. The 7.5% is counted on the net price, which is ₦9,302.33."],
      },
      {
        h2: "What changed in January 2026",
        paragraphs: ["The Nigeria Tax Act 2025 replaced the old VAT law on 1 January 2026. The rate stayed at 7.5%. The tax office also has a new name: the Nigeria Revenue Service (NRS), before that FIRS."],
        list: [
          "A business can now recover the VAT that it pays on services and equipment, not only on goods for resale.",
          "Basic food, medicines, medical services, books and other teaching material are at 0%.",
          "Small companies do not have to charge VAT. Ask the NRS for the present turnover limit.",
        ],
      },
      {
        h2: "0% and exempt are not the same",
        paragraphs: [
          "In both cases the customer pays no VAT. The difference is for the seller. With 0% you can recover the VAT on your own costs. With an exempt sale, such as rent for a home, you cannot.",
          "A government order in late 2026 gave relief to more goods. Check the current list before you put VAT on food, medical or farm products.",
        ],
      },
    ],
    faqs: [
      { q: "When is the VAT return due in Nigeria?", a: "By the 21st day of the next month. VAT for March is reported and paid by 21 April." },
      { q: "Do I charge VAT to a customer abroad?", a: "Exported goods and services are normally at 0%. Keep the contract, the invoice and proof of payment from abroad." },
    ],
  },

  "south-africa-vat-calculator.html": {
    meta: { directAnswer: "South Africa charges 15% VAT. Multiply a price without VAT by 1.15 to add it. To find the VAT in a shop price, multiply the price by 3 and divide by 23." },
    sections: [
      {
        h2: "15% VAT on common amounts",
        table: { headers: ["Price without VAT (R)", "VAT (R)", "Price with VAT (R)"], rows: vatRows(0.15, [100, 450, 2000, 12500, 80000]) },
        paragraphs: ["Prices in shops and adverts must already include VAT. If a business gives you a quote, ask if VAT is in it."],
      },
      {
        h2: "Who must register",
        table: {
          headers: ["Sales in 12 months", "Until March 2026", "From 1 April 2026"],
          rows: [["You must register above", "R1 million", "R2.3 million"], ["You may register above", "R50,000", "R120,000"]],
        },
        paragraphs: [
          "A business that is not registered must not add VAT to its invoices. If your sales are now below R2.3 million, you can ask SARS to cancel your registration. First check how much VAT you would lose on your costs, and whether tax is due on the stock and equipment that you keep.",
        ],
      },
      {
        h2: "Food and other items at 0%",
        paragraphs: ["These basic items carry no VAT when they are sold for home use:"],
        list: [
          "Brown bread, maize meal, samp, rice, dried beans and lentils",
          "Fresh fruit and vegetables",
          "Milk, milk powder, eggs, and pilchards in tins",
          "Vegetable oil, but not olive oil",
          "White bread flour, cake flour and sanitary pads, since April 2019",
          "Petrol, diesel and illuminating paraffin",
        ],
      },
    ],
    faqs: [
      { q: "Did VAT in South Africa go up to 15.5%?", a: "No. The increase was planned for May 2025 and was cancelled before it started. The rate is still 15%." },
      { q: "Which invoice do I need to claim VAT back?", a: "A full tax invoice with your name and VAT number for amounts above R5,000. From R50 to R5,000 a shorter tax invoice is enough." },
    ],
  },

  "egypt-vat-calculator.html": {
    meta: { directAnswer: "Egypt charges 14% VAT on most goods and services. Multiply a net price by 1.14 to add it, or divide a total by 1.14 to take it out." },
    sections: [
      {
        h2: "14% VAT on common amounts",
        table: { headers: ["Net price (EGP)", "VAT (EGP)", "Total (EGP)"], rows: vatRows(0.14, [100, 750, 3000, 25000, 200000]) },
      },
      {
        h2: "When 14% is the wrong rate",
        table: {
          headers: ["Sale", "Tax"],
          rows: [
            ["Machines and equipment for a production line", "5%, but not for buses and cars"],
            ["Professional services, for example an accountant or a lawyer", "Schedule tax, normally in place of the 14%"],
            ["Some products, for example air conditioners", "Schedule tax and the 14% on top"],
            ["Exports", "0%, with export documents"],
            ["Goods and services on the exempt list", "No VAT"],
          ],
        },
        paragraphs: ["Schedule tax is a separate tax on a fixed list of items. A buyer cannot recover it like normal VAT. This tool does not add it, so use the result only for sales at the standard rate."],
      },
      {
        h2: "Registration and returns",
        paragraphs: [
          "A business must register when its taxable sales pass EGP 500,000 in a year. Importers, exporters and sellers of schedule goods must register from the first sale.",
          "The return is filed online each month. It is due, with the payment, on the last day of the next month. VAT for May must be paid by 30 June.",
        ],
      },
      {
        h2: "New rules in 2026",
        paragraphs: ["Law 149 of 2026 lowered the VAT on some medical devices, changed several exemptions and made refunds faster. The detailed rules came out in November 2026. If you sell medical, financial or transport services, check the new text before you set prices."],
      },
    ],
    faqs: [
      { q: "Do foreign online services charge Egyptian VAT?", a: "Yes, when they sell to private customers in Egypt. A foreign company can register in a simpler way for this. If the buyer is a business, the buyer reports the VAT." },
    ],
  },

  "bahrain-vat-calculator.html": {
    meta: { directAnswer: "Bahrain charges 10% VAT. Move the decimal point one place to the left to find the VAT on a net price. To find the VAT in a total, divide the total by 11." },
    sections: [
      {
        h2: "10% VAT on common amounts",
        table: { headers: ["Net price (BHD)", "VAT (BHD)", "Total (BHD)"], rows: vatRows(0.1, [1.5, 12.75, 80, 640, 5000], 3) },
        paragraphs: ["The dinar has 1,000 fils, so this tool shows three decimals. A receipt can differ by a few fils if the shop rounds each item."],
      },
      {
        h2: "Old contracts and receipts",
        paragraphs: ["Bahrain started VAT on 1 January 2019 at 5% and doubled it on 1 January 2022. For a purchase from 2019 to 2021, this calculator gives too much. Use 5% in the general <a href=\"/vat-calculator/\">VAT calculator</a> for it."],
      },
      {
        h2: "Sales without the 10%",
        table: {
          headers: ["Treatment", "Examples", "Can the seller recover VAT on costs?"],
          rows: [
            ["0%", "Basic food on the official list, healthcare, education, exports, international transport", "Yes"],
            ["Exempt", "Sale or rent of land and buildings, many financial services", "No"],
          ],
        },
      },
      {
        h2: "Do you need to register?",
        paragraphs: [
          "Registration is required when yearly taxable sales pass BHD 37,500. You may register from BHD 18,750, which makes sense if you pay a lot of VAT on your costs. A business from outside Bahrain has no such limit and normally registers with its first taxable sale.",
        ],
      },
    ],
    faqs: [
      { q: "Is VAT charged on rent in Bahrain?", a: "Renting a home or an office is normally exempt. Extra services on the same bill, for example cleaning or parking, can have 10% VAT." },
      { q: "Who collects VAT in Bahrain?", a: "The National Bureau for Revenue (NBR). You can check there whether a seller's VAT number is real." },
    ],
  },

  "oman-vat-calculator.html": {
    meta: { directAnswer: "Oman charges 5% VAT. Multiply a net price by 1.05 to add it. To find the VAT in a total, divide the total by 21." },
    sections: [
      {
        h2: "5% VAT on common amounts",
        table: { headers: ["Net price (OMR)", "VAT (OMR)", "Total (OMR)"], rows: vatRows(0.05, [0.9, 7.5, 45, 380, 2600], 3) },
        paragraphs: ["One rial has 1,000 baisa. The tool shows three decimals, so 0.045 is 45 baisa."],
      },
      {
        h2: "What has no VAT",
        list: [
          "<strong>At 0%:</strong> basic food on the official list, exports, and international transport of people and goods.",
          "<strong>Exempt:</strong> rent for a home, local passenger transport, education and certain financial services.",
        ],
        paragraphs: ["A restaurant meal is not basic food, so it has 5% VAT. A hotel bill can also have a tourism tax and a service charge. Add those first if the hotel counts VAT on them."],
      },
      {
        h2: "Rules for a business",
        table: {
          headers: ["Rule", "Figure"],
          rows: [
            ["Must register", "Yearly sales above OMR 38,500"],
            ["May register", "Yearly sales or costs above OMR 19,250"],
            ["Return and payment", "Every quarter, within 30 days of its end"],
            ["Paying late", "1% for each month"],
            ["Keep records", "10 years, and longer for real estate"],
          ],
        },
        paragraphs: ["For the quarter from January to March, the return and the money are due by 30 April."],
      },
    ],
    faqs: [
      { q: "When did VAT start in Oman?", a: "On 16 April 2021. The rate has been 5% since then." },
      { q: "Is VAT in Oman the same as in the UAE?", a: "The standard rate is the same, 5%, but the lists of 0% and exempt items differ. Bahrain charges 10% and Saudi Arabia 15%." },
    ],
  },

  "kenya-corporate-tax-calculator.html": {
    meta: { directAnswer: "Companies in Kenya pay 30% tax on their taxable profit. Branches of foreign companies pay the same rate. Enter the taxable profit, not the profit from your accounts." },
    sections: [
      {
        h2: "From accounting profit to taxable profit",
        table: {
          headers: ["Step", "Example (KES)"],
          rows: [
            ["Profit in the accounts", num(2_100_000)],
            ["Add depreciation from the accounts", `+ ${num(500_000)}`],
            ["Add fines and private costs", `+ ${num(100_000)}`],
            ["Take off the capital allowances of the tax law", `− ${num(300_000)}`],
            ["Taxable profit", num(KE_PROFIT)],
            ["Tax at 30%", num(KE_PROFIT * 0.3)],
          ],
        },
        paragraphs: ["Depreciation is added back because the tax law has its own rates for machines, vehicles and buildings. This step often changes the tax more than any other."],
      },
      {
        h2: "When to pay",
        table: {
          headers: ["What", "Rule", "Year ending 31 December"],
          rows: [
            ["1st instalment", "20th day of month 4", "20 April"],
            ["2nd instalment", "20th day of month 6", "20 June"],
            ["3rd instalment", "20th day of month 9", "20 September"],
            ["4th instalment", "20th day of month 12", "20 December"],
            ["Rest of the tax", "Within 4 months after the year", "30 April"],
            ["Tax return", "Within 6 months after the year", "30 June"],
          ],
        },
        paragraphs: [`Each instalment is a quarter of the expected tax. In the example it is KES ${num((KE_PROFIT * 0.3) / 4)}. You can base it on this year's estimate or on 110% of last year's tax, whichever is lower. Farming companies pay in two parts, 75% and 25%.`],
      },
      {
        h2: "Companies with another rate",
        list: [
          "<strong>Export processing zone:</strong> 0% for ten years, then 25% for ten years.",
          "<strong>Special economic zone:</strong> 10% for ten years, then 15% for ten years.",
          "<strong>Local vehicle assembly:</strong> 15% for the first five years.",
          "<strong>Home builders:</strong> the 15% rate for large projects ended with the Finance Act 2026.",
        ],
        paragraphs: ["Type the other rate into the second field. Small businesses may pay turnover tax on their sales instead of tax on profit. The KRA has the present limits."],
      },
    ],
    faqs: [
      { q: "Does a company with a loss have to file a return?", a: "Yes. File it within six months of the year end, even if no tax is due. The return also records the loss, so you can use it later." },
      { q: "Is a sole trader taxed at 30%?", a: "No. A sole trader adds the business profit to personal income and pays the personal rates. This tool is for limited companies." },
    ],
  },

  "ghana-paye-calculator.html": {
    meta: { directAnswer: "Since 1 September 2026 the first GH₵588 of monthly taxable pay in Ghana is free of tax. The rates then rise from 5% to 35%. Take off SSNIT before you enter your pay." },
    sections: [
      {
        h2: "Monthly PAYE bands from September 2026",
        table: {
          headers: ["Taxable pay in the month (GH₵)", "Rate"],
          rows: [["First 588", "0%"], ["Next 80", "5%"], ["Next 100", "10%"], ["Next 2,900", "17.5%"], ["Next 16,000", "25%"], ["Next 30,332", "30%"], ["Above 50,000", "35%"]],
        },
        paragraphs: ["The bands come from the Income Tax (Amendment) Act, 2026 (Act 1178). Before September the free amount was GH₵490. For a payslip from August 2026 or earlier, this tool gives a slightly different result."],
      },
      {
        h2: "Take-home pay with SSNIT",
        table: {
          headers: ["Basic pay", "SSNIT 5.5%", "PAYE", "Take-home"],
          rows: [1000, 2000, 3000, 5000, 10000].map((b) => {
            const g = ghana(b);
            return [num(b), num(g.ssnit, 2), num(g.paye, 2), num(g.home, 2)];
          }),
        },
        paragraphs: ["For a basic pay of GH₵3,000, type 2,835 into the calculator. That is the pay after SSNIT. Your employer pays another 13% to SSNIT, but this does not come out of your pay."],
      },
      {
        h2: "Bonus and overtime have their own rates",
        list: [
          "<strong>Bonus:</strong> 5% tax, as long as all bonuses in the year are at most 15% of your yearly basic pay. The part above this is taxed with your salary.",
          "<strong>Overtime for junior staff:</strong> 5% on overtime up to half of the monthly basic pay, and 10% on the rest. It applies only if you earn GH₵18,000 a year or less.",
          "<strong>Non-residents:</strong> 25% on salary and 20% on bonus and overtime.",
        ],
        paragraphs: ["Do not type a bonus into this tool together with your salary. The result would be too high."],
      },
    ],
    faqs: [
      { q: "What else lowers PAYE in Ghana?", a: "Payments to a provident fund count up to 16.5% of basic pay. Mortgage interest on one home and gifts to approved causes can also count. Your employer needs the papers to use them." },
      { q: "Are allowances taxed?", a: "Yes, most cash allowances, such as transport or rent, are added to basic pay before tax. SSNIT is counted on basic pay only." },
    ],
  },

  "sss-contribution-calculator.html": {
    meta: { directAnswer: "The SSS contribution is 15% of your monthly salary credit. You pay 5% and your employer pays 10%. The employer also pays ₱10 or ₱30 for Employees' Compensation." },
    sections: [
      {
        h2: "SSS contribution table with examples",
        table: { headers: ["Monthly pay (₱)", "Salary credit (₱)", "You pay (₱)", "Employer pays (₱)", "Total (₱)"], rows: [5000, 10000, 14500, 18300, 25000, 30000, 35000, 60000].map(sssRow) },
        paragraphs: ["These amounts have applied since January 2025. No higher rate is planned in the law. Above ₱35,000 the contribution stops rising, so somebody with ₱60,000 pays the same as somebody with ₱35,000."],
      },
      {
        h2: "How the salary credit works",
        paragraphs: [
          "SSS does not use your exact pay. It puts you in a bracket of ₱500. Pay from ₱18,250 to ₱18,749.99 has a salary credit of ₱18,500. A small raise changes your contribution only when it takes you to the next bracket.",
          "The part of the salary credit above ₱20,000 goes to your own savings account at SSS, the MySSS Pension Booster. The part up to ₱20,000 pays for the normal pension and benefits.",
        ],
      },
      {
        h2: "If you have no employer",
        table: {
          headers: ["Member", "Who pays"],
          rows: [["Employee", "5% from pay, 10% from the employer"], ["Self-employed or voluntary member", "The full 15%"], ["Household worker with low pay", "The employer may have to pay everything"]],
        },
        paragraphs: [`A self-employed person with a salary credit of ₱20,000 pays ₱${num(20000 * 0.15)} a month, plus the small Employees' Compensation amount.`],
      },
    ],
    faqs: [
      { q: "How do I check that my employer paid?", a: "Log in to My.SSS and open your contribution record. Compare the months with your payslips. If a month is missing, ask payroll first and then SSS." },
      { q: "Does the 13th month pay have an SSS contribution?", a: "No. The contribution is based on your monthly pay. The 13th month pay is not added to it." },
    ],
  },

  "ai-translator.html": {
    sections: [
      {
        h2: "How to get a better translation",
        list: [
          "Write short sentences with one idea each.",
          "Replace idioms. “It is raining heavily” works better than “it is raining cats and dogs”.",
          "Write names, dates and amounts in full. “5 March 2027” is clear in every country, but “5/3/27” is not.",
          "Translate one paragraph at a time and check it before you go on.",
        ],
      },
      {
        h2: "Check a text in a language you cannot read",
        paragraphs: [
          "Copy the translation, press <strong>Swap languages</strong>, paste it into the text box and translate it back. If the meaning has changed, make your first sentence simpler and try again. This finds large mistakes. It does not show if the tone is polite enough.",
        ],
        table: {
          headers: ["Good use", "Ask a person instead"],
          rows: [
            ["Understanding an email or a web page", "Contracts and court papers"],
            ["A message to a guest or a seller", "Medical instructions"],
            ["A first draft of a product text", "Papers for a visa office, which often need a certified translator"],
          ],
        },
      },
      {
        h2: "If nothing happens",
        paragraphs: ["The first translation in a language pair can take a while, because Chrome downloads that pair. Keep the tab open. After that it also works without internet. On a phone, or in Firefox and Safari, the button cannot work, because those browsers do not have this function."],
      },
    ],
    faqs: [{ q: "Is my text sent to a server?", a: "No. Chrome translates it on your computer. This makes the tool useful for private notes that you do not want to paste into an online translator." }],
  },

  "summariser.html": {
    sections: [
      {
        h2: "How long the result will be",
        table: {
          headers: ["Type", "Short", "Medium", "Long"],
          rows: [["Key points", "About 3 points", "About 5 points", "About 7 points"], ["TL;DR or teaser", "1 sentence", "3 sentences", "5 sentences"], ["Headline", "About 12 words", "About 17 words", "About 22 words"]],
        },
        paragraphs: ["Use key points for meeting notes and reports, TL;DR for the top of a long email, and headline to find a title for your own article."],
      },
      {
        h2: "Check these three things",
        list: [
          "<strong>Numbers:</strong> compare each amount and date with the original.",
          "<strong>The word “not”:</strong> a short summary can lose it and turn the meaning around.",
          "<strong>Who said it:</strong> an opinion in the text can look like a fact in the summary.",
        ],
        paragraphs: ["For a very long text, summarise each chapter alone. Then paste the short results together and summarise them again."],
      },
    ],
  },

  "speech-to-text.html": {
    sections: [
      {
        h2: "Words that become punctuation",
        table: {
          headers: ["Say", "You get"],
          rows: [["comma", ","], ["full stop or period", "."], ["question mark", "?"], ["exclamation mark", "!"], ["new line", "The next line"], ["new paragraph", "An empty line, then the next line"]],
        },
        paragraphs: ["This works in English when the box for spoken punctuation is ticked. If you want to write the word “comma” itself, untick the box first."],
      },
      {
        h2: "If words are wrong or missing",
        list: [
          "Choose your own accent. English (India) understands Indian names and places better than English (US).",
          "Use a headset, or hold the phone about 20 cm from your mouth.",
          "Speak whole sentences. The browser uses the words around it to choose between “their” and “there”.",
          "If nothing appears, click the icon next to the web address and allow the microphone.",
          "Check that another app, such as a video call, is not using the microphone.",
        ],
      },
    ],
  },

  "yes-or-no.html": {
    sections: [
      {
        h2: "Why you sometimes get the same answer many times",
        table: {
          headers: ["Clicks", "Chance that all answers are the same"],
          rows: [2, 3, 5, 7, 10].map((n) => [String(n), `${num(100 / 2 ** (n - 1), n > 7 ? 1 : n > 3 ? 2 : 0)}%`]),
        },
        paragraphs: ["Five equal answers in a row look wrong, but this happens about once in 16 tries. After four times “yes”, the next answer is still 50% yes and 50% no."],
      },
      {
        h2: "Use it for a decision",
        list: [
          "Write the question so that yes means one clear action: “Do I cook tonight?”",
          "Decide before you click that you will accept the answer.",
          "Notice how you feel when you see it. If you are disappointed, you already know what you want.",
        ],
        paragraphs: ["It is a good way to choose a film, who goes first in a game, or which task to start with. Do not use it for health, money or safety. If you have more than two options, the <a href=\"/team-generator/\">team generator</a> can put a list of names into groups."],
      },
    ],
    faqs: [{ q: "Can I ask for the best of three?", a: "Yes. Click three times and take the answer that comes up twice. The chance is still 50% for each side, so it is no fairer than one click." }],
  },

  "username-generator.html": {
    sections: [
      {
        h2: "Example: Priya Sharma",
        table: {
          headers: ["Idea", "How it is made"],
          rows: [["priyasharma", "Both words together"], ["priya.sharma", "With a dot"], ["priya_sharma", "With an underscore"], ["priyasharma472", "With a random number"], ["psharma", "First letter and last word"]],
        },
        paragraphs: ["Add a third word, such as your city or your hobby, if all of these are taken. “priyabakes” is easier to remember than “priyasharma472”."],
      },
      {
        h2: "What the big sites allow",
        table: {
          headers: ["Site", "Length", "Characters"],
          rows: [
            ["Instagram", "Up to 30", "Letters, numbers, dots, underscores"],
            ["X", "Up to 15", "Letters, numbers, underscores"],
            ["Gmail", "6 to 30", "Letters, numbers, dots"],
            ["Reddit", "3 to 20", "Letters, numbers, underscores, hyphens"],
          ],
        },
        paragraphs: ["Gmail ignores dots. If priyasharma is taken, priya.sharma is taken too. For the same name on every site, choose one with up to 15 characters and no dot."],
      },
      {
        h2: "Keep private things out of it",
        paragraphs: ["Do not use your birth year, phone number or address. A public name with “1994” in it tells strangers your age. For your bank, choose a name that you use nowhere else."],
      },
    ],
  },

  "resume-builder.html": {
    sections: [
      {
        h2: "Turn a duty into a result",
        table: {
          headers: ["Weak line", "Better line"],
          rows: [
            ["Responsible for customer support", "Answered about 40 customer emails a day and cut the reply time from 2 days to 6 hours"],
            ["Worked on the company website", "Rebuilt the checkout page, and completed orders rose by 12%"],
            ["Handled accounts", "Closed the monthly books for 3 branches by the 5th of each month"],
          ],
        },
        paragraphs: ["Start with a verb, say what you did, and add a number. Use only numbers that you can explain in an interview."],
      },
      {
        h2: "Fill in the form step by step",
        list: [
          "<strong>Headline:</strong> the job that you want, for example “Accountant, 4 years in retail”.",
          "<strong>Summary:</strong> two or three lines. Name your field, your years of work and your strongest skill.",
          "<strong>Experience:</strong> the newest job first, with three to five lines each. Old jobs need only one line.",
          "<strong>Skills:</strong> use the same words as the job advert, if they are true for you.",
        ],
        paragraphs: ["One page is enough for up to about ten years of work. Leave out your date of birth, religion, marital status and ID numbers unless the employer must have them."],
      },
      {
        h2: "Before you send the PDF",
        paragraphs: ["Open the file and copy its text into an empty note. If the order is right there, most application systems can read it too. On a shared computer, press <strong>Clear draft</strong> when you finish, because the draft stays in the browser."],
      },
    ],
  },

  "box-shadow-generator.html": {
    sections: [
      {
        h2: "Values to start with",
        table: {
          headers: ["Look", "CSS"],
          rows: [
            ["Card that lies flat", "<code>0 1px 3px 0 rgba(0,0,0,0.2)</code>"],
            ["Card under the mouse", "<code>0 8px 20px -4px rgba(0,0,0,0.25)</code>"],
            ["Pop-up window", "<code>0 24px 48px -12px rgba(0,0,0,0.35)</code>"],
            ["Pressed button", "<code>inset 0 2px 4px 0 rgba(0,0,0,0.25)</code>"],
            ["Ring around a field", "<code>0 0 0 3px rgba(15,118,110,0.4)</code>"],
          ],
        },
        paragraphs: ["A shadow looks natural when the blur is two or three times the vertical offset and the spread is a little below zero. Use the same direction of light on the whole page."],
      },
      {
        h2: "Two shadows look better than one",
        paragraphs: ["Real objects have a small dark shadow near the edge and a wide soft one. Make both here and join them with a comma: <code>box-shadow: 0 1px 2px rgba(0,0,0,0.2), 0 12px 24px rgba(0,0,0,0.12);</code>"],
      },
      {
        h2: "Common problems",
        list: [
          "<strong>The shadow is cut off:</strong> a parent element has <code>overflow: hidden</code>.",
          "<strong>It is square around a round picture:</strong> put the same <code>border-radius</code> on the element that has the shadow.",
          "<strong>A transparent PNG gets a box:</strong> use <code>filter: drop-shadow()</code>, which follows the shape.",
          "<strong>Scrolling is slow:</strong> avoid a very large blur on many elements, and do not animate the shadow itself.",
          "<strong>You cannot see it in dark mode:</strong> use a lighter surface or a thin border there.",
        ],
      },
    ],
  },
};
