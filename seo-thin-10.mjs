/**
 * Extra guidance on the category pages (English pages only). Rates mirror the constants in the tools
 * the tables point to, and every worked figure is calculated here with the same formulas.
 */

import { seoLabDepth } from "./seo-thin-14.mjs";

const n0 = (n, loc = "en-US") => Math.round(n).toLocaleString(loc);
const n2 = (n, loc = "en-US") => n.toLocaleString(loc, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Tax on `amount` from [band width, rate] pairs. */
function banded(amount, bands) {
  let left = amount;
  let tax = 0;
  for (const [width, rate] of bands) {
    const slice = Math.min(Math.max(left, 0), width);
    tax += slice * rate;
    left -= slice;
  }
  return tax;
}

// Kenya PAYE on KES 100,000 a month (kenya-paye-calculator).
const KE_GROSS = 100000;
const keNssf = Math.min(KE_GROSS, 108000) * 0.06;
const keShif = Math.max(300, KE_GROSS * 0.0275);
const keAhl = KE_GROSS * 0.015;
const keTaxable = KE_GROSS - keNssf - keShif - keAhl;
const kePaye = Math.max(0, banded(keTaxable, [[24000, 0.1], [8333, 0.25], [467667, 0.3], [300000, 0.325], [Infinity, 0.35]]) - 2400);
const keNet = keTaxable - kePaye;

// UK take-home pay on £42,000 (uk-take-home-pay-calculator).
const UK_GROSS = 42000;
const ukTax = banded(UK_GROSS - 12570, [[37700, 0.2], [87440, 0.4], [Infinity, 0.45]]);
const ukNi = (Math.min(UK_GROSS, 50270) - 12570) * 0.08;
const ukNet = UK_GROSS - ukTax - ukNi;

// Gulf end-of-service pay: 7 years on a monthly basic wage of 10,000.
const EOS_WAGE = 10000;
const EOS_YEARS = 7;
const uaeEos = ((Math.min(EOS_YEARS, 5) * 21 + Math.max(0, EOS_YEARS - 5) * 30) * EOS_WAGE) / 30;
const ksaEos = Math.min(EOS_YEARS, 5) * (EOS_WAGE / 2) + Math.max(0, EOS_YEARS - 5) * EOS_WAGE;
const ksaResign = (ksaEos * 2) / 3;
const qatarEos = (EOS_YEARS * 21 * EOS_WAGE) / 30;

// Philippines net pay on ₱40,000 a month (philippines-salary-calculator).
const PH_GROSS = 40000;
const phSss = Math.min(1750, Math.min(35000, Math.max(5000, PH_GROSS)) * 0.05);
const phHealth = Math.min(100000, Math.max(10000, PH_GROSS)) * 0.025;
const phFund = Math.min(200, Math.min(PH_GROSS, 10000) * 0.02);
const phTaxable = PH_GROSS - phSss - phHealth - phFund;
const phTax = 1875 + (phTaxable - 33333) * 0.2;
const phNet = phTaxable - phTax;

// Student examples (attendance, final grade and CGPA tools).
const HELD = 50;
const ATTENDED = 33;
const needClasses = Math.ceil((0.75 * HELD - ATTENDED) / (1 - 0.75) - 1e-9);
const attendedAfter = ((ATTENDED + needClasses) / (HELD + needClasses)) * 100;
const courseGrade = (78 * 40 + 85 * 20 + 70 * 40) / 100;

// Password strength in bits: length × log2(pool).
const bits = (len, pool) => (len * Math.log2(pool)).toFixed(0);

export const hubPageDepth = {
  "seo-lab/index.html": seoLabDepth,
  "africa/index.html": {
    sections: [
      {
        h2: "Rates each country tool uses",
        paragraphs: ["Pick the country first. Then check that the rule in this table matches your case."],
        table: {
          headers: ["Country", "Income tax on pay", "Standard VAT"],
          rows: [
            ['<a href="/nigeria-paye-calculator/">Nigeria</a>', "0% on the first ₦800,000 a year, then 15% to 25%", "7.5%"],
            ['<a href="/kenya-paye-calculator/">Kenya</a>', "10% to 35% a month, less KES 2,400 relief", "16%"],
            ['<a href="/south-africa-paye-calculator/">South Africa</a>', "18% to 45% a year, less an age rebate", "15%"],
            ['<a href="/ghana-paye-calculator/">Ghana</a>', "0% on the first GHS 588 a month, then 5% to 35%", "15%, plus 5% in levies"],
            ['<a href="/egypt-income-tax-calculator/">Egypt</a>', "0% on the first EGP 40,000 a year, then 10% to 27.5%", "14%"],
          ],
        },
      },
      {
        h2: "Worked example: KES 100,000 a month in Kenya",
        list: [
          `<strong>NSSF:</strong> 6% is KES ${n0(keNssf)}.`,
          `<strong>SHIF:</strong> 2.75% is KES ${n0(keShif)}.`,
          `<strong>Housing levy:</strong> 1.5% is KES ${n0(keAhl)}.`,
          `<strong>Taxable pay:</strong> KES ${n0(keTaxable)} is left after those three.`,
          `<strong>PAYE:</strong> KES ${n0(kePaye)} after the monthly relief.`,
          `<strong>Take-home pay:</strong> about KES ${n0(keNet)}.`,
        ],
      },
      {
        h2: "Gross pay or taxable pay?",
        paragraphs: [
          "The tools do not all start from the same number. The Kenya tool takes gross pay and removes the contributions for you. The Nigeria, South Africa, Ghana and Egypt tools expect taxable pay. Take off pension and other allowed deductions before you type the figure, or the tax will look too high. High earners in Egypt can lose the lowest bands, which the tool does not show.",
          "In Ghana, invoices also carry two levies of 2.5% each, so the total added is 20%. Enter 20 as a custom rate in the <a href=\"/africa-vat-calculator/\">Africa VAT tool</a> to include them.",
          'For South African unemployment insurance, use the separate <a href="/uif-calculator/">UIF calculator</a>. For a business, use the <a href="/nigeria-corporate-tax-calculator/">Nigeria</a> or <a href="/kenya-corporate-tax-calculator/">Kenya</a> company tax tool. These need taxable profit, not sales.',
        ],
      },
    ],
    faqs: [
      { q: "Can I compare take-home pay between two African countries here?", a: "Only roughly. Each tool works in its own currency and deducts different things. Compare the tax as a percentage of pay, and add pension and health contributions by hand where the tool leaves them out." },
      { q: "Why is VAT inside a price less than the VAT rate?", a: `The rate applies to the price before tax. A Kenyan price of KES 1,160 contains KES 160 of VAT. That is 16% of 1,000, but only ${((160 / 1160) * 100).toFixed(1)}% of 1,160.` },
    ],
  },
  "ai-writing/index.html": {
    sections: [
      {
        h2: "Which tool for which job",
        table: {
          headers: ["You have", "You want", "Tool", "Chrome feature used"],
          rows: [
            ["Nothing yet", "A first draft", '<a href="/ai-writer/">AI writer</a>, <a href="/ai-email-writer/">email writer</a>', "Writer"],
            ["A draft", "A new tone or simpler words", '<a href="/text-rewriter/">Rewriter</a>, <a href="/ai-simplify-text/">simplify text</a>', "Rewriter"],
            ["A draft", "Spelling and grammar fixes", '<a href="/grammar-checker/">Grammar checker</a>', "Proofreader"],
            ["A long article", "The main points", '<a href="/summariser/">Summariser</a>, <a href="/ai-tldr-generator/">TL;DR</a>', "Summarizer"],
            ["Text in another language", "A translation", '<a href="/ai-translator/">AI translator</a>', "Translator"],
            ["Text in an unknown language", "The language name", '<a href="/language-detector/">Language detector</a>', "Language Detector"],
          ],
        },
      },
      {
        h2: "What happens when a feature is missing",
        paragraphs: [
          "Each page looks for its Chrome feature when you press the button. If your browser does not have it, you see a message and nothing is sent anywhere. We do not switch to a cloud service in the background.",
          'Two tools need no AI at all. The <a href="/sentence-splitter/">sentence splitter</a> and <a href="/paragraph-splitter/">paragraph splitter</a> work in any modern browser, on a phone too.',
        ],
      },
      {
        h2: "How to get a usable result",
        list: [
          "<strong>Say who will read it.</strong> “Email to a landlord about a broken heater” works better than “write an email”.",
          "<strong>Give the facts yourself.</strong> Add names, dates and amounts. The model cannot know them, and it may invent them.",
          "<strong>Work in short parts.</strong> Paste one section at a time if the text is long.",
          "<strong>Read every line before you send it.</strong> Check numbers, quotes and names against your source.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use these tools on my phone?", a: "The AI tools need desktop Chrome, because the built-in model is not part of mobile browsers. The sentence and paragraph splitters do work on a phone." },
      { q: "Why is the first run slow?", a: "Chrome may need to download the model before the first use. The page shows the progress. Later runs start faster because the model is already on your computer." },
    ],
  },
  "brief/index.html": {
    sections: [
      {
        h2: "What is on a headline card",
        table: {
          headers: ["Part of the card", "Where it comes from"],
          rows: [
            ["Headline", "The publisher's title, as listed in the India edition of Google News"],
            ["Short text", "Text from the same feed, cut at 55 words. We do not write or edit it, and it may only repeat the headline"],
            ["Publisher", "The name given in the feed"],
            ["Age, such as 2h ago", "The publishing time in the feed, compared with the clock on your device"],
            ["Read full story", "A link that leaves this site"],
          ],
        },
        paragraphs: [
          "Each tab shows up to 25 stories. The line above the cards starts with “Live” when the list has just been fetched. It starts with “Snapshot” when you see our last saved copy, and the time next to it tells you how old that copy is.",
        ],
      },
      {
        h2: "How to check a story before you share it",
        list: [
          "<strong>Open the article.</strong> A headline is written to be short. The detail that changes its meaning is often in the text.",
          "<strong>Look at the date.</strong> An older story can return after an update.",
          "<strong>Find who said it.</strong> Look for a named person, a document or an official statement. Be careful with “sources say”.",
          "<strong>Go to the origin.</strong> For a court order, a match score or a company result, read the court, league or company page.",
          "<strong>Compare two publishers.</strong> Several reports can all repeat one agency story, so check that the second one has its own source.",
        ],
      },
      {
        h2: "What this page cannot tell you",
        paragraphs: [
          "The order comes from the feed. It is not our ranking, and a place at the top does not mean a story is more important or more accurate. We do not check the facts in the stories. For storms or health alerts, use the official website or app.",
        ],
      },
    ],
    faqs: [
      { q: "Who chooses the headlines?", a: "Google News does. The page shows its India edition for general news, sports and business. ToolHQ does not add, remove or rewrite stories." },
      { q: "Why does a story ask me to pay or sign in?", a: "The link opens the publisher's own site, and some publishers charge for articles. Another publisher may cover the same event for free." },
    ],
  },
  "eu/index.html": {
    sections: [
      {
        h2: "Which income tax tool includes what",
        paragraphs: ["The country tools do not all stop at the same point. Check what is included before you compare two results."],
        table: {
          headers: ["Tool", "Included", "Not included"],
          rows: [
            ['<a href="/uk-take-home-pay-calculator/">UK take home pay</a>', "Income tax and employee National Insurance", "Scottish rates, pension, student loan"],
            ['<a href="/ireland-income-tax-calculator/">Ireland</a>', "Income tax, USC and PRSI for a single employee", "Married bands, extra credits, pension"],
            ['<a href="/germany-income-tax-calculator/">Germany</a>', "Income tax and solidarity surcharge", "Church tax, social contributions, tax class"],
            ['<a href="/france-income-tax-calculator/">France</a>', "Income tax by household shares", "Tax credits, social contributions"],
            ['<a href="/spain-income-tax-calculator/">Spain</a>', "General IRPF scale and personal minimum", "Regional differences, social security"],
          ],
        },
      },
      {
        h2: "Worked example: £42,000 salary in England",
        list: [
          `<strong>Taxable pay:</strong> £42,000 less the £12,570 allowance is £${n0(UK_GROSS - 12570)}.`,
          `<strong>Income tax:</strong> 20% of that is £${n0(ukTax)}.`,
          `<strong>National Insurance:</strong> 8% of the same amount is £${n0(ukNi)}.`,
          `<strong>Take-home pay:</strong> £${n0(ukNet)} a year, or about £${n0(ukNet / 12)} a month.`,
        ],
      },
      {
        h2: "Choose a VAT tool",
        list: [
          'You know the price before tax: use the <a href="/vat-calculator/">VAT calculator</a>.',
          'You have a receipt total: use the <a href="/reverse-vat-calculator/">reverse VAT calculator</a>.',
          'You need the rate of a country: use <a href="/eu-vat-calculator/">EU VAT by country</a>.',
        ],
        paragraphs: [
          'Buying a home? The <a href="/uk-stamp-duty-calculator/">stamp duty tool</a> covers England and Northern Ireland. Scotland and Wales have their own property taxes. For a bank transfer, the <a href="/iban-validator/">IBAN validator</a> finds typing mistakes. It cannot show who owns the account.',
        ],
      },
    ],
    faqs: [
      { q: "Which country result can I treat as take-home pay?", a: "The UK take home pay and Ireland tools subtract both tax and social contributions. The Germany, France and Spain tools show income tax, so real take-home pay is lower than the salary minus that figure." },
      { q: "Are the currency converters live?", a: "No. You type the exchange rate yourself, so look up the rate for today first. Banks and card companies add their own margin, so the amount you receive can differ." },
    ],
  },
  "middle-east/index.html": {
    sections: [
      {
        h2: "Rates and rules by country",
        table: {
          headers: ["Country", "Standard VAT", "End-of-service rule in our tool"],
          rows: [
            ["UAE", '<a href="/uae-vat-calculator/">5%</a>', "21 days of basic wage a year for five years, then 30 days"],
            ["Saudi Arabia", '<a href="/saudi-vat-calculator/">15%</a>', "Half a month of wage a year for five years, then a full month"],
            ["Qatar", "No standard VAT in force", "At least three weeks of basic wage a year"],
            ["Bahrain", '<a href="/bahrain-vat-calculator/">10%</a>', "No tool here"],
            ["Oman", '<a href="/oman-vat-calculator/">5%</a>', "No tool here"],
            ["Egypt", '<a href="/egypt-vat-calculator/">14%</a>', "No tool here"],
          ],
        },
      },
      {
        h2: "Same job, three countries",
        paragraphs: [`Take ${EOS_YEARS} years of service and a monthly wage of ${n0(EOS_WAGE)} in the local currency. The three end-of-service tools give these amounts.`],
        table: {
          headers: ["Tool", "Result"],
          rows: [
            ['<a href="/uae-gratuity-calculator/">UAE gratuity</a>', `AED ${n0(uaeEos)}`],
            ['<a href="/saudi-end-of-service-calculator/">Saudi award</a>, contract ended by the employer', `SAR ${n0(ksaEos)}`],
            ["Saudi award, employee resigned", `SAR ${n0(ksaResign)}, two thirds of the full award`],
            ['<a href="/qatar-gratuity-calculator/">Qatar gratuity</a>, legal minimum', `QAR ${n0(qatarEos)}`],
          ],
        },
      },
      {
        h2: "Before you type a wage",
        list: [
          "<strong>UAE and Qatar:</strong> enter the basic wage only. Leave out housing and transport.",
          "<strong>Saudi Arabia:</strong> the legal wage often includes regular allowances, so check your contract.",
          "<strong>All three:</strong> use the last wage, not an average of past years.",
          '<strong>UAE offers:</strong> the <a href="/uae-salary-calculator/">salary tool</a> shows what share of a package is basic. A low share means a smaller gratuity.',
        ],
        paragraphs: [
          'The <a href="/zakat-calculator/">zakat calculator</a> applies 2.5% to wealth above the nisab you enter. Update the nisab yourself, because it follows the price of gold or silver.',
        ],
      },
    ],
    faqs: [
      { q: "Is unused leave part of the end-of-service result?", a: "No. The tools calculate the service award only. Unused leave, notice pay and unpaid salary are separate lines in a final settlement." },
      { q: "I worked less than one year. Do I get gratuity?", a: "The UAE and Qatar tools show zero below one year of service. The Saudi tool shows a part-year amount if the employer ends the contract, and zero if you resign before two years." },
    ],
  },
  "philippines/index.html": {
    sections: [
      {
        h2: "What comes out of a monthly salary",
        table: {
          headers: ["Deduction", "Employee share", "Most you pay a month"],
          rows: [
            ['<a href="/sss-contribution-calculator/">SSS</a>', "5% of the monthly salary credit", "₱1,750, reached at ₱35,000"],
            ['<a href="/philhealth-contribution-calculator/">PhilHealth</a>', "2.5% of basic salary", "₱2,500, reached at ₱100,000"],
            ['<a href="/pag-ibig-contribution-calculator/">Pag-IBIG</a>', "2% of pay up to ₱10,000", "₱200"],
            ['<a href="/bir-withholding-tax-calculator/">BIR withholding tax</a>', "0% to 35% of what is left", "No limit"],
          ],
        },
      },
      {
        h2: "Worked example: ₱40,000 a month",
        list: [
          `<strong>SSS:</strong> ₱${n2(phSss)}. The salary is above the ₱35,000 cap.`,
          `<strong>PhilHealth:</strong> ₱${n2(phHealth)}.`,
          `<strong>Pag-IBIG:</strong> ₱${n2(phFund)}.`,
          `<strong>Taxable pay:</strong> ₱${n2(phTaxable)}.`,
          `<strong>Withholding tax:</strong> ₱1,875 plus 20% of the part above ₱33,333, which is ₱${n2(phTax)}.`,
          `<strong>Take-home pay:</strong> about ₱${n2(phNet)}.`,
        ],
        paragraphs: ["Contributions come off first. That is why the tax is worked out on a smaller amount than your salary."],
      },
      {
        h2: "Pick the right tool",
        list: [
          'You want net pay from gross: <a href="/philippines-salary-calculator/">salary calculator</a>.',
          'You have annual taxable income: <a href="/philippines-income-tax-calculator/">income tax calculator</a>. The first ₱250,000 is taxed at 0%.',
          'You want your year-end pay: <a href="/13th-month-pay-calculator/">13th month pay calculator</a>. It divides the basic salary you earned in the year by 12.',
        ],
        paragraphs: ["Allowances, overtime, night pay, loans and the 8% option for freelancers are not included."],
      },
    ],
    faqs: [
      { q: "Why does my payslip differ from the result?", a: "Many companies pay twice a month and use half-month tax tables. Overtime, absences, allowances and loan payments also change the amount." },
      { q: "Is 13th month pay taxed?", a: `The tool treats 13th month pay and other bonuses up to ₱90,000 in total as tax free. Basic pay of ₱40,000 for all 12 months gives ₱${n0((40000 * 12) / 12)}, so there is no tax on it unless other bonuses take the total above the limit.` },
      { q: "Can self-employed people use these tools?", a: "Only the annual income tax tool, after deductions. The contribution tools show the employee share, and self-employed members pay different rates." },
    ],
  },
  "productivity/index.html": {
    sections: [
      {
        h2: "Find the tool by task",
        table: {
          headers: ["Task", "Tool", "Good to know"],
          rows: [
            ["Plan a call with people abroad", '<a href="/meeting-planner/">Meeting time zones</a>', "Shows your local time in the city you pick"],
            ["Convert one time to another zone", '<a href="/time-zone-converter/">Time zone converter</a>', "Covers every time zone your browser knows"],
            ["Stay focused", '<a href="/pomodoro-timer/">Pomodoro timer</a>', "25 minutes of work, then a 5 minute break"],
            ["Keep quick notes", '<a href="/online-notepad/">Online notepad</a>', "Saved in this browser only"],
            ["Record a demo", '<a href="/screen-recorder/">Screen recorder</a>', "The browser asks which screen to share"],
            ["Choose fairly", '<a href="/spin-the-wheel/">Spin the wheel</a>, <a href="/list-shuffler/">list shuffler</a>', "One winner, or a random order"],
            ["Add up a timesheet", '<a href="/hours-calculator/">Hours calculator</a>', "Type times as 7:45"],
          ],
        },
      },
      {
        h2: "Worked example: three days on a timesheet",
        paragraphs: [
          `You worked 7:45, 8:10 and 6:35. Added together that is 21 hours and 90 minutes, which is 22 hours 30 minutes, or ${((465 + 490 + 395) / 60).toFixed(2)} decimal hours. Payroll and invoices usually need the decimal figure. A common mistake is to write 22.30, which would be 22 hours and 18 minutes.`,
        ],
      },
      {
        h2: "Plan a working hour with the timer",
        paragraphs: [
          "Two rounds of 25 minutes with a 5 minute break after each fill exactly one hour. Write down one task before you press Start. If something else comes to mind, put it in the notepad and continue.",
        ],
      },
      {
        h2: "Limits to know about",
        list: [
          "<strong>Alarms and timers need an open tab.</strong> If the computer sleeps, the sound may come late or not at all. Use your phone for anything important.",
          "<strong>Recordings are not stored by us.</strong> Download the file before you close the page.",
          "<strong>Notes do not move between devices.</strong> Clearing the browser data deletes them.",
        ],
      },
    ],
    faqs: [
      { q: "Do these tools work offline?", a: "Some may keep working after the page has loaded, because the timers and calculators run in your browser. Loading a page needs a connection, so do not rely on them offline." },
      { q: "Which tool gives a random team?", a: "Use the team generator to split names into groups. Use the random picker or the wheel when you need one name." },
    ],
  },
  "security/index.html": {
    sections: [
      {
        h2: "Hash, encode or sign?",
        paragraphs: ["These words are often mixed up."],
        table: {
          headers: ["Job", "Use", "Do not use"],
          rows: [
            ["Check that a file or text did not change", '<a href="/hash-generator/">SHA-256</a>', "MD5 or SHA-1, if someone could tamper with it"],
            ["Match an old published checksum", '<a href="/md5-hash/">MD5</a> or <a href="/sha1-hash/">SHA-1</a>', "Either one for new security work"],
            ["Prove a message came from someone with the key", '<a href="/hmac-sha256-generator/">HMAC-SHA256</a>', "A plain hash, because anyone can make it"],
            ["Send binary data as text", '<a href="/base64-encoder/">Base64</a>', "Base64 to hide a secret"],
            ["Store user passwords in an app", "Argon2, scrypt or bcrypt in your own server code", "Any tool on this page"],
          ],
        },
      },
      {
        h2: "Encoding is not encryption",
        paragraphs: [
          'Base64, Base32, hex and ROT13 have no key. Anyone can turn them back into the original in a second. The same is true of a JWT. The <a href="/jwt-decoder/">JWT decoder</a> reads the contents without a password, so never put a secret inside a token. It also does not check the signature, so a readable token is not proof that the token is real.',
        ],
      },
      {
        h2: "How strong is a random password?",
        paragraphs: ["Strength is measured in bits. Each extra bit doubles the number of guesses. These figures are only for random choices."],
        table: {
          headers: ["Example", "Strength"],
          rows: [
            ["8 random lowercase letters", `${bits(8, 26)} bits`],
            ["12 random letters and digits", `${bits(12, 62)} bits`],
            ["16 random letters and digits", `${bits(16, 62)} bits`],
            ['6 words from our <a href="/passphrase-generator/">passphrase generator</a>', `${bits(6, 737)} bits`],
          ],
        },
      },
      {
        h2: "Good habits with these tools",
        list: [
          "The text you type is processed in the page. Even so, use test data when you can, and never paste a live production key into any website.",
          'A pass in the <a href="/luhn-checker/">Luhn checker</a> means the digits fit the pattern. It does not mean the card exists.',
        ],
      },
    ],
    faqs: [
      { q: "Can I turn a hash back into the text?", a: "Not directly, because a hash has no key and no reverse step. Short or common texts can still be found by hashing many guesses and comparing the results. This is why a plain hash is not enough for passwords." },
      { q: "Is a long passphrase better than a short complex password?", a: "It can be, if the words are chosen at random. Six random words from our generator are as strong as about nine random letters and digits, and easier to remember. Add words to make it stronger. A quote or song line is much weaker, because it can be guessed." },
    ],
  },
  "student/index.html": {
    sections: [
      {
        h2: "Pick a tool by question",
        table: {
          headers: ["Your question", "Tool"],
          rows: [
            ["Can I miss the next class?", '<a href="/attendance-calculator/">Attendance calculator</a>'],
            ["What is my grade so far?", '<a href="/final-grade-calculator/">Final grade calculator</a>'],
            ["What do I need in the last exam?", '<a href="/test-grade-calculator/">Test grade calculator</a>'],
            ["What is my CGPA as a percentage?", '<a href="/cgpa-calculator/">CGPA to percentage</a>'],
            ["What is my GPA on a 4.0 scale?", '<a href="/gpa-calculator/">GPA calculator</a>'],
            ["How many people should my survey have?", '<a href="/sample-size-calculator/">Sample size calculator</a>'],
            ["Is my essay the right length?", '<a href="/word-counter/">Word counter</a>'],
          ],
        },
      },
      {
        h2: "Worked examples",
        list: [
          `<strong>Attendance:</strong> you attended ${ATTENDED} of ${HELD} classes, which is ${((ATTENDED / HELD) * 100).toFixed(0)}%. To reach 75% you must attend the next ${needClasses} classes without a miss. That gives ${ATTENDED + needClasses} of ${HELD + needClasses}, or ${attendedAfter.toFixed(0)}%.`,
          `<strong>Course grade:</strong> coursework 78% (weight 40), project 85% (weight 20) and exam 70% (weight 40) give 31.2 + 17 + 28 = ${courseGrade.toFixed(1)}%.`,
          `<strong>CGPA:</strong> a CGPA of 7.6 is ${(7.6 * 9.5).toFixed(1)}% with the 9.5 rule and ${(7.6 * 10).toFixed(1)}% with the 10 rule.`,
        ],
        paragraphs: ["The attendance example shows why it helps to check early. Falling behind by a few classes takes many classes to repair."],
      },
      {
        h2: "Mistakes to avoid",
        list: [
          "<strong>Using the wrong CGPA rule.</strong> Use the rule from your own university. Write the rule next to the percentage on a form.",
          "<strong>Mixing marks and weights.</strong> Enter 18 out of 20 as 90%, not as 18.",
          "<strong>Averaging semester GPAs.</strong> If semesters have different credits, weight each one by its credits.",
          "<strong>Counting on one missed class.</strong> Ask whether medical leave or extra lessons count, because colleges differ.",
        ],
      },
    ],
    faqs: [
      { q: "Will my college accept these results?", a: "Use them to plan. For an application or a complaint, use the figure on your transcript or from the exam office." },
      { q: "My course uses points, not percentages. What do I do?", a: "Divide the points you got by the points available and multiply by 100. Enter that number as the grade, and the share of the course as the weight." },
    ],
  },
};
