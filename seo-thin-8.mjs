/**
 * In-depth guide content for thin pages, group 8. Same shape as seo-demand-depth.mjs.
 * Table values use the same formulas and constants as the tools.
 */
const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const pmt = (p, rate, years) => {
  const r = rate / 1200, n = years * 12;
  return r ? (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
};
const fv = (start, monthly, rate, years) => {
  const r = rate / 1200, n = years * 12, g = Math.pow(1 + r, n);
  return start * g + monthly * (r ? (g - 1) / r : n);
};
const bac = (drinks, kg, r, hours) => Math.max(0, (drinks * 14) / (kg * r * 10) - hours * 0.015);
const bands = (income, table) => {
  let tax = 0, prev = 0;
  for (const [cap, rate] of table) {
    tax += Math.max(0, Math.min(income, cap) - prev) * rate;
    prev = cap;
  }
  return tax;
};
const FR = [[11600, 0], [29579, 0.11], [84577, 0.3], [181917, 0.41], [1e15, 0.45]];
const frTax = (income, parts) => bands(income / parts, FR) * parts;
const ES = [[12450, 0.19], [20200, 0.24], [35200, 0.3], [60000, 0.37], [300000, 0.45], [1e15, 0.47]];
const esTax = (income) => Math.max(0, bands(income, ES) - bands(5550, ES));
const deTax = (z) => {
  if (z <= 12348) return 0;
  if (z <= 17799) { const y = (z - 12348) / 10000; return Math.floor((914.51 * y + 1400) * y); }
  if (z <= 69878) { const y = (z - 17799) / 10000; return Math.floor((173.1 * y + 2397) * y + 1034.87); }
  if (z <= 277825) return Math.floor(0.42 * z - 11135.63);
  return Math.floor(0.45 * z - 19470.38);
};
const soli = (t) => (t > 20350 ? Math.min(t * 0.055, (t - 20350) * 0.119) : 0);
// Ireland 2027: Finance (No. 2) Act 2026 (signed 22 December 2026); PRSI 4.35% to September, 4.5% from October
const ie = (inc) => {
  const tax = Math.max(0, bands(inc, [[46500, 0.2], [1e15, 0.4]]) - 4250);
  const usc = inc > 13000 ? bands(inc, [[12012, 0.005], [30300, 0.02], [70044, 0.03], [1e15, 0.08]]) : 0;
  const prsi = inc > 352 * 52 ? inc * 0.043875 : 0;
  return { tax, usc, prsi, net: inc - tax - usc - prsi };
};
const ukTax = (inc) => {
  const pa = inc > 100000 ? Math.max(0, 12570 - (inc - 100000) / 2) : 12570;
  return bands(Math.max(0, inc - pa), [[37700, 0.2], [125140, 0.4], [1e15, 0.45]]);
};
const etsy = (total, [listing, pct, fix]) => listing + total * 0.065 + total * pct + fix;
const day = (iso, add) => new Date(Date.parse(`${iso}T12:00:00Z`) + add * 86400000).toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" });
const gap = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
const roman = (n) => {
  let s = "";
  for (const [v, r] of [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]) while (n >= v) { s += r; n -= v; }
  return s;
};

export const thinPageDepth8 = {
  "ai-writer.html": {
    meta: { directAnswer: "This tool drafts text from a short instruction using the Writer API built into desktop Chrome. The model runs on your computer, so the prompt is not sent to a server." },
    sections: [
      {
        h2: "What your computer needs",
        paragraphs: ["The Writer API is still experimental, so many browsers do not have it. If the tool says the API was not found, open chrome://flags/#writer-api in desktop Chrome, enable the flag and restart the browser. Chrome's documentation lists these requirements for the on-device model:"],
        table: { headers: ["Item", "Requirement"], rows: [["System", "Windows 10 or 11, macOS 13 or later, Linux, or Chromebook Plus"], ["Free disk space", "At least 22 GB on the drive with your Chrome profile"], ["Processor", "GPU with more than 4 GB of memory, or 16 GB of RAM and 4 CPU cores"], ["Phones", "Android and iOS are not supported"]] },
      },
      {
        h2: "Prompts that give a usable draft",
        paragraphs: ["The model only knows what you type. State the type of text, the reader and the facts to include. Put background in the Context field and keep the instruction in the main box."],
        list: [
          "<strong>Weak:</strong> Write an email about the meeting.",
          "<strong>Better:</strong> Write an email to a client. Say Tuesday does not work, and offer Wednesday at 10 or Thursday at 2.",
          "<strong>Context example:</strong> We have worked together for two years, and the topic is the renewal of their contract.",
        ],
      },
      {
        h2: "Check the draft before you send it",
        paragraphs: ["The on-device model is small. It can invent names, dates and figures, and it has no access to the web or to your files. Read every fact in the output. It works best for short emails and messages, not for long articles."],
      },
    ],
    faqs: [
      { q: "Why does the first draft take so long?", a: "Chrome downloads the model the first time a site uses it. The status line shows the progress. Later drafts start much faster because the model stays on your device." },
      { q: "Why do I get a different answer each time?", a: "Language models choose words with some randomness. Press Write again for another version, or add detail to the prompt to narrow the result." },
    ],
  },
  "aspect-ratio.html": {
    meta: { directAnswer: "New height = new width × original height ÷ original width. A 1920 × 1080 image resized to 1280 px wide needs a height of 720 px." },
    sections: [
      {
        h2: "Common ratios and their decimal values",
        paragraphs: ["The result shows the ratio as one number, width divided by height. Use this table to find its usual name. A value above 1 is landscape and a value below 1 is portrait."],
        table: { headers: ["Ratio", "Decimal", "Height at 1080 px wide", "Typical use"], rows: [[16, 9, "Video, monitors"], [4, 3, "Older screens, many camera sensors"], [3, 2, "35 mm photos"], [1, 1, "Square posts"], [4, 5, "Portrait feed posts"], [9, 16, "Vertical video"]].map(([w, h, u]) => [`${w}:${h}`, (w / h).toFixed(4), `${Math.round((1080 * h) / w)} px`, u]) },
      },
      {
        h2: "When you know the height instead",
        paragraphs: ["The tool solves for height. To find a width, swap the two sides: enter the original height as Width, the original width as Height and your target height as New width. For 1920 × 1080 at 600 px high, enter 1080, 1920 and 600. The answer, 1067 px, is the width you need."],
      },
      {
        h2: "Rounding, cropping and stretching",
        list: [
          "<strong>Rounding:</strong> pixels are whole numbers, so 1000 px wide at 16:9 gives 563 px instead of 562.5 px. The difference is not visible.",
          "<strong>Even numbers:</strong> many video encoders need an even width and height. Change 563 to 562 or 564 for video.",
          "<strong>Different shapes:</strong> resizing cannot turn 4:3 into 16:9. You must crop the image, add bars or accept distortion.",
        ],
      },
    ],
    faqs: [
      { q: "Is 1366 × 768 exactly 16:9?", a: `No. Its ratio is ${(1366 / 768).toFixed(4)}, while 16:9 is 1.7778. The difference is less than one pixel in height, so it is sold as 16:9.` },
      { q: "Does a larger size improve quality?", a: "No. Keeping the ratio prevents distortion, but enlarging a small image cannot add detail. Start from the largest original you have." },
    ],
  },
  "barcode-generator.html": {
    meta: { directAnswer: "This tool draws a Code 128 barcode, which can hold letters, digits and symbols from the ASCII set. It does not make UPC or EAN codes for retail products." },
    sections: [
      {
        h2: "Code 128 is not a retail product code",
        paragraphs: ["The sample value has 12 digits, like a UPC number, but the bars use a different pattern. Shop checkouts expect UPC-A or EAN-13 with a number licensed from GS1. Use Code 128 for things you scan yourself."],
        table: { headers: ["Barcode", "Holds", "Typical use"], rows: [["Code 128", "Any ASCII text, variable length", "Stock labels, assets, shipping"], ["UPC-A", "12 digits", "Retail products in North America"], ["EAN-13", "13 digits", "Retail products in most other countries"], ["QR code", "Long text and links", "Phone cameras"]] },
      },
      {
        h2: "How text length changes the width",
        paragraphs: [
          "Each symbol is 11 narrow bars wide. The start, check and stop symbols add 35 more. Digits are packed two per symbol, so numbers make shorter codes than letters.",
          "The 12-digit sample needs 6 × 11 + 35 = 101 units. Twelve letters need 12 × 11 + 35 = 167 units. Keep label text short, because a wide code squeezed onto a small label becomes hard to scan.",
        ],
      },
      {
        h2: "Printing a code that scans",
        list: [
          "<strong>Leave blank space.</strong> Keep an empty margin of at least 10 narrow bars on the left and right.",
          "<strong>Use dark bars on a light background.</strong> Many scanners cannot read light bars on a dark background.",
          "<strong>Do not stretch the image.</strong> Scale the width and height together.",
          "<strong>Test first.</strong> Print one label at final size and scan it before printing the rest.",
        ],
      },
    ],
    faqs: [
      { q: "Why do I get an error for some text?", a: "Code 128 covers ASCII only. Accented letters, emoji and non-Latin scripts are rejected. Use a QR code for that text." },
      { q: "Do I need to add a check digit?", a: "No. Code 128 has its own check symbol, and the tool adds it automatically. It is part of the bars and does not appear in the text below them." },
    ],
  },
  "blood-alcohol-calculator.html": {
    meta: { directAnswer: `Two standard drinks (28 g of alcohol) in a 75 kg man give an estimated BAC of about ${bac(2, 75, 0.68, 1).toFixed(3)}% one hour after the first drink. Real values vary widely, so never use an estimate to decide whether to drive.` },
    sections: [
      {
        h2: "The Widmark estimate, step by step",
        paragraphs: [
          "The tool uses the Widmark formula: BAC % = grams of alcohol ÷ (weight in kg × r × 10) − 0.015 × hours. The factor r is 0.68 for men and 0.55 for women. It reflects the average share of body weight that alcohol spreads through.",
          `With the default values, 28 ÷ (75 × 0.68 × 10) = ${bac(2, 75, 0.68, 0).toFixed(3)}%. One hour of metabolism removes 0.015%, which leaves ${bac(2, 75, 0.68, 1).toFixed(3)}%.`,
        ],
      },
      {
        h2: "Estimated BAC two hours after the first drink",
        table: { headers: ["Standard drinks", "Man, 75 kg", "Woman, 60 kg"], rows: [1, 2, 3, 4, 5].map((d) => [String(d), `${bac(d, 75, 0.68, 2).toFixed(3)}%`, `${bac(d, 60, 0.55, 2).toFixed(3)}%`]) },
        paragraphs: ["Many countries set the driving limit at 0.05%, most US states use 0.08%, and some places use zero for new drivers. Driving ability falls below these limits too."],
      },
      {
        h2: "Count drinks correctly",
        paragraphs: ["One drink here means 14 g of pure alcohol, the US standard. That is about 12 oz of 5% beer, 5 oz of 12% wine or 1.5 oz of 40% spirits. A large glass of wine or a strong beer can be two drinks. Other countries use smaller units, such as 8 g in the UK."],
      },
    ],
    faqs: [
      { q: "Why can my real BAC be higher than the estimate?", a: "Food, body fat, medication, health and drinking speed all matter. People also clear alcohol at different rates. The formula uses averages, so it can be wrong in either direction." },
      { q: "Does coffee or water lower BAC?", a: "No. Only time lowers it, because the liver removes alcohol at a fairly steady rate. If someone is hard to wake, breathing slowly or vomiting while unconscious, call emergency services." },
    ],
  },
  "coast-fire-calculator.html": {
    meta: { directAnswer: `Coast FIRE is the amount that will grow to your retirement target with no more saving. For $50,000 a year at a 4% withdrawal rate, 15 years away and at 7% growth, it is about $${f(1250000 / 1.07 ** 15)}.` },
    sections: [
      {
        h2: "How the default result is built",
        list: [
          "<strong>FIRE number:</strong> $50,000 ÷ 4% = $1,250,000.",
          `<strong>Coast number:</strong> $1,250,000 ÷ 1.07^15 = $${f(1250000 / 1.07 ** 15)}.`,
          `<strong>Today's assets:</strong> $180,000 would grow to only $${f(180000 * 1.07 ** 15)} without new savings, so this person cannot coast yet.`,
          `<strong>With savings:</strong> adding $1,500 a month gives about $${f(fv(180000, 1500, 7, 15))}, which is still below the target.`,
        ],
      },
      {
        h2: "Coast number by years left and return",
        paragraphs: ["All rows use the same $1,250,000 target. The longer the money can grow, the less you need today."],
        table: { headers: ["Years to retirement", "At 5%", "At 7%"], rows: [10, 15, 20, 25, 30].map((y) => [String(y), `$${f(1250000 / 1.05 ** y)}`, `$${f(1250000 / 1.07 ** y)}`]) },
      },
      {
        h2: "Keep inflation consistent",
        paragraphs: [
          "If you enter spending in today's dollars, enter a return after inflation as well. A 7% return with 2.5% inflation is about 4.4% in real terms. Using 7% with today's prices makes the coast number look much too small.",
          "The 4% withdrawal rate comes from US research on retirements of about 30 years. If you plan to stop work early, a lower rate such as 3.5% is more cautious. It raises the target to about $1,428,571.",
        ],
      },
    ],
    faqs: [
      { q: "Does reaching Coast FIRE mean I can stop working?", a: "No. It means you can stop saving for retirement. You still need income to pay your current expenses until the retirement date." },
      { q: "Should I include my home in invested assets?", a: "Only if you plan to sell it and invest the money. The formula assumes that every dollar earns the return you entered." },
    ],
  },
  "coin-flip.html": {
    meta: { directAnswer: "Each flip gives heads or tails with exactly 50% probability. The tool reads one random bit from your browser's cryptographic random generator." },
    sections: [
      {
        h2: "How likely is a streak?",
        paragraphs: ["Streaks look suspicious but are normal. The chance that the next flips all land on heads halves with each flip."],
        table: { headers: ["Heads in a row", "Probability", "About 1 in"], rows: [2, 3, 5, 7, 10].map((n) => [String(n), `${(100 / 2 ** n).toFixed(n > 5 ? 2 : 1)}%`, f(2 ** n)]) },
      },
      {
        h2: "Past flips do not change the next one",
        paragraphs: [
          "After five heads in a row, the chance of tails is still 50%. Believing that tails is now due is called the gambler's fallacy.",
          `A fair coin also does not split evenly in a short run. In 10 flips, the chance of exactly 5 heads is only ${((252 / 1024) * 100).toFixed(1)}%. A result of 6–4 or 7–3 is common.`,
        ],
      },
      {
        h2: "Using a flip to make a fair decision",
        list: [
          "Agree on what heads and tails mean before you press the button.",
          "Decide in advance whether it is one flip or best of three. Both are fair, but changing the rule after seeing a result is not.",
          "If two people are in different places, ask one to share their screen. The tool keeps no record that proves a result.",
          "When the same side comes up twice, the word on the page does not change. The new flip still happened.",
        ],
      },
    ],
    faqs: [
      { q: "Is a virtual flip fairer than a real coin?", a: "It avoids physical bias. A real coin depends on how it is thrown and caught, and a spun coin can favor one side. The random bit here has no such effect." },
      { q: "How can I choose between three options?", a: "Flip twice and give one option to each of three results: heads-heads, heads-tails and tails-heads. If you get tails-tails, start again. Each option then has an equal chance." },
    ],
  },
  "countdown-timer.html": {
    meta: { directAnswer: "Enter the number of minutes and press Start. The page counts down to zero and then shows Done!. Decimals work, so 0.5 is 30 seconds and 1.5 is 90 seconds." },
    sections: [
      {
        h2: "Minutes to enter for common times",
        paragraphs: ["The field takes minutes only. Divide seconds by 60, or multiply hours by 60."],
        table: { headers: ["Time you need", "Enter"], rows: [["30 seconds", 0.5], ["45 seconds", 0.75], ["1 minute 15 seconds", 1.25], ["2 minutes 30 seconds", 2.5], ["1 hour", 60], ["1 hour 45 minutes", 105], ["2 hours 30 minutes", 150]].map(([a, b]) => [a, String(b)]) },
      },
      {
        h2: "What the timer does not do",
        list: [
          "<strong>No sound:</strong> the end is shown on the page only. Keep it visible, or use your phone's alarm when you will not be looking at the screen.",
          "<strong>No pause:</strong> pressing Start again begins a new countdown from the value in the field.",
          "<strong>No saved state:</strong> reloading or closing the tab ends the countdown.",
          "<strong>No hours on the display:</strong> a two-hour countdown starts at 120:00.",
        ],
      },
      {
        h2: "Accuracy in a background tab",
        paragraphs: [
          "Browsers slow down hidden tabs to save power, so the visible digits may update less often. The timer works from the computer's clock. When you return to the tab, it shows the correct time left.",
          "If the computer sleeps, the countdown keeps running by the clock, but nothing can appear on screen until it wakes. Turn off sleep mode for exams, talks and cooking.",
        ],
      },
    ],
    faqs: [
      { q: "Can I show the timer to a class or an audience?", a: "Yes. Open the page on the shared screen and use the browser zoom to enlarge the digits. Full-screen mode hides the browser bars." },
      { q: "Can I run several countdowns together?", a: "Yes. Open the page in a separate tab or window for each one. Every tab keeps its own time." },
    ],
  },
  "csv-to-json.html": {
    meta: { directAnswer: "The first CSV line becomes the property names, and every later line becomes one JSON object. All values are written as text, so 98 becomes \"98\"." },
    sections: [
      {
        h2: "How each CSV case is converted",
        table: { headers: ["In the CSV", "In the JSON"], rows: [["98", "\"98\" (text, not a number)"], ["\"Smith, John\"", "\"Smith, John\" (the comma stays in the value)"], ["\"say \"\"hi\"\"\"", "\"say \\\"hi\\\"\" (doubled quotes become one)"], ["An empty cell", "\"\" (empty text, not null)"], ["A blank line", "Skipped"], ["More cells than headers", "The extra cells are dropped"]] },
      },
      {
        h2: "Why numbers stay as text",
        paragraphs: [
          "CSV has no data types. A converter that guesses can damage your data: the postal code 02134 would become 2134, and a long ID could lose its last digits. Keeping text is the safe choice.",
          "Convert the fields you need in your own code. In JavaScript, use Number(row.score). In Python, use int(row[\"score\"]) or float(row[\"score\"]).",
        ],
      },
      {
        h2: "Problems to check first",
        list: [
          "<strong>Semicolons:</strong> Excel in many European regions saves CSV with semicolons. This tool splits on commas only, so replace the separator or export again.",
          "<strong>Duplicate headers:</strong> two columns with the same name leave only the last one. Rename them first.",
          "<strong>Title rows:</strong> delete any report title above the header row, or it will be used as the headers.",
        ],
      },
    ],
    faqs: [
      { q: "Can I paste cells straight from Excel or Google Sheets?", a: "Not directly. Copied cells are separated by tabs, not commas. Download the sheet as CSV, open the file in a text editor and paste that text." },
      { q: "Can it create nested JSON?", a: "No. The result is a flat array of objects. A header such as address.city stays as one property name with a dot in it." },
    ],
  },
  "days-between-dates-calculator.html": {
    meta: { directAnswer: `The tool counts the days from one date to the other without counting the start date. From January 1 to December 25, 2026 is ${gap("2026-01-01", "2026-12-25")} days.` },
    sections: [
      {
        h2: "Should you add one day?",
        paragraphs: ["The result is the difference between the dates. Monday to Friday of the same week is 4 days. If both the first and last day count, add 1. This is the most common cause of a wrong total."],
        table: { headers: ["Situation", "Use"], rows: [["Hotel nights, days until an event", "The result as shown"], ["Leave days, event days, tablets to take", "The result plus 1"], ["Contract or court deadlines", "Check the rule, because some exclude the first day"]] },
      },
      {
        h2: "Sample spans",
        table: { headers: ["From", "To", "Days"], rows: [["January 1, 2026", "July 1, 2026", "2026-01-01", "2026-07-01"], ["January 1, 2026", "January 1, 2027", "2026-01-01", "2027-01-01"], ["February 1, 2027", "March 1, 2027", "2027-02-01", "2027-03-01"], ["February 1, 2028", "March 1, 2028", "2028-02-01", "2028-03-01"]].map(([a, b, x, y]) => [a, b, String(gap(x, y))]) },
        paragraphs: ["The last two rows differ because 2028 is a leap year and has February 29."],
      },
      {
        h2: "Weeks and months in the result",
        paragraphs: ["Weeks are the days divided by 7. Months are approximate, because the tool divides by an average month of 30.44 days. For rent, notice periods or loan terms, count calendar months from the same day number instead: March 15 to June 15 is three months, whatever the number of days."],
      },
    ],
    faqs: [
      { q: "Does the order of the dates matter?", a: "No. The tool shows the size of the gap, so a start date after the end date gives the same positive number." },
      { q: "Does it leave out weekends and holidays?", a: "No. It counts every calendar day. In a span of full weeks, five sevenths of the days are weekdays. Subtract public holidays yourself." },
    ],
  },
  "discount-calculator.html": {
    meta: { directAnswer: "Sale price = original price × (1 − discount ÷ 100). A 20% discount on 999 saves 199.80 and leaves 799.20." },
    sections: [
      {
        h2: "Sale price at common discounts",
        table: { headers: ["Original price", "10% off", "20% off", "25% off", "50% off"], rows: [50, 100, 250, 999].map((p) => [f(p), ...[10, 20, 25, 50].map((d) => f(p * (1 - d / 100), 2))]) },
      },
      {
        h2: "Two discounts do not add up",
        paragraphs: ["When a shop takes 20% off and then another 10%, the second discount applies to the reduced price. On 100, the price falls to 80 and then to 72. The total saving is 28%, not 30%. To check an offer like this, run the tool twice and enter the first sale price as the new original price."],
      },
      {
        h2: "Comparing offers",
        list: [
          "<strong>Buy one, get one free:</strong> equal to 50% off, but only if you want two.",
          "<strong>Buy two, get one free:</strong> 33.3% off each item when you buy three.",
          "<strong>Second item half price:</strong> 25% off each item across the pair.",
          "<strong>A fixed coupon:</strong> 15 off a price of 60 is 25%. The same coupon on 150 is only 10%.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find the original price from the sale price?", a: "Divide the sale price by 1 minus the discount. An item that costs 60 after 25% off was 60 ÷ 0.75 = 80. Adding 25% to 60 gives 75, which is wrong." },
      { q: "Is sales tax included?", a: "No. In places where tax is added at the checkout, such as most US states, the tax is normally charged on the price after a store discount. Add it to the sale price shown here." },
    ],
  },
  "etsy-fee-calculator.html": {
    meta: { directAnswer: `On a $34.99 item with $5.99 shipping, a US seller pays Etsy about $${etsy(40.98, [0.2, 0.03, 0.25]).toFixed(2)}: a $0.20 listing fee, 6.5% transaction fee, and 3% + $0.25 for payment processing.` },
    sections: [
      {
        h2: "The three fees in the default example",
        table: { headers: ["Fee", "Calculation", "Amount"], rows: [["Listing", "Fixed, per item sold", "$0.20"], ["Transaction", "6.5% of $40.98", `$${(40.98 * 0.065).toFixed(2)}`], ["Payment processing", "3% of $40.98 + $0.25", `$${(40.98 * 0.03 + 0.25).toFixed(2)}`], ["Total", "", `$${etsy(40.98, [0.2, 0.03, 0.25]).toFixed(2)}`]] },
        paragraphs: ["The percentage fees apply to shipping as well as to the item. Moving money from the price to the shipping charge does not reduce them."],
      },
      {
        h2: "What changes with the currency",
        paragraphs: ["The menu sets the payment processing fee for the seller's bank country: 3% + $0.25 in the US, 4% + €0.30 in euro countries and 4% + £0.20 in the UK. The $0.20 listing fee is charged in US dollars. The tool uses about €0.19 or £0.16, and Etsy uses its own exchange rate."],
      },
      {
        h2: "Costs that are not included",
        list: [
          "<strong>Offsite Ads:</strong> 15% or 12% of an order that comes from one of these ads.",
          "<strong>Regulatory operating fee:</strong> a small extra percentage in some countries, including the UK, France, Italy and Spain.",
          "<strong>Sales tax:</strong> payment processing is charged on the full amount the buyer pays, including tax.",
          "<strong>Your own costs:</strong> materials, postage, packaging and time.",
        ],
      },
    ],
    faqs: [
      { q: "Why are fees a larger share of cheap items?", a: `The fixed parts add up to $0.45 in the US. On a $10 order the total is $${etsy(10, [0.2, 0.03, 0.25]).toFixed(2)}, or 14% of the order. On a $100 order it is $${etsy(100, [0.2, 0.03, 0.25]).toFixed(2)}, just under 10%.` },
      { q: "Do I pay the listing fee if an item does not sell?", a: "Yes. A listing costs $0.20 and lasts four months. It is charged again when the listing renews, and each time an item with more than one in stock sells." },
    ],
  },
  "eu-fuel-cost-calculator.html": {
    meta: { directAnswer: `Trip cost = distance ÷ 100 × L/100 km × price per litre. A 450 km trip at 6.2 L/100 km and €1.65 per litre uses ${(27.9).toFixed(1)} L and costs about €46.` },
    sections: [
      {
        h2: "Fuel cost per 100 km",
        paragraphs: ["Find your car's consumption and local price, then multiply by the distance in hundreds of kilometers."],
        table: { headers: ["Consumption", "€1.50 per litre", "€1.65 per litre", "€1.80 per litre"], rows: [5, 6.2, 7.5, 9].map((c) => [`${c} L/100 km`, ...[1.5, 1.65, 1.8].map((p) => `€${f(c * p, 2)}`)]) },
      },
      {
        h2: "Choose a realistic consumption figure",
        list: [
          "<strong>Official figure:</strong> the WLTP value in the brochure is a laboratory result. Most drivers use more.",
          "<strong>High speed:</strong> air resistance rises quickly above 100 km/h. A car uses clearly more at 130 km/h.",
          "<strong>Load:</strong> a roof box, bicycles or a trailer can add a large amount on motorways.",
          "<strong>Best source:</strong> your own average from the last few full tanks.",
        ],
      },
      {
        h2: "Fuel is only part of the trip",
        paragraphs: [
          "Motorway tolls in France, Italy and Spain, or a vignette in Austria, Switzerland and Slovenia, can cost as much as the fuel on some routes. Add them separately.",
          "Prices are usually higher at motorway stations than in nearby towns. On a trip through several countries, calculate each part with its own fuel price.",
        ],
      },
    ],
    faqs: [
      { q: "How do I work out the cost per passenger?", a: "Divide the result by the number of people. The €46 example costs about €11.50 each for four people. For a return trip, double the distance first." },
      { q: "Can I use it for a country without the euro?", a: "Yes. Enter the price in local currency per litre and ignore the euro sign in the result. The calculation is the same." },
    ],
  },
  "euro-to-pound-calculator.html": {
    meta: { directAnswer: "Pounds = euros × the EUR to GBP rate. At a rate of 0.85, €100 is £85.00. The rate in the box is an example, so replace it with today's rate." },
    sections: [
      {
        h2: "Euro amounts at three rates",
        table: { headers: ["Euros", "Rate 0.83", "Rate 0.85", "Rate 0.87"], rows: [10, 50, 100, 500, 1000].map((e) => [`€${f(e)}`, ...[0.83, 0.85, 0.87].map((r) => `£${f(e * r, 2)}`)]) },
      },
      {
        h2: "The rate you see is not the rate you get",
        paragraphs: [
          "Search engines and news sites show the mid-market rate, halfway between the buying and selling price. Banks, card issuers and exchange desks add a margin to it, and some also add a fixed fee.",
          `Suppose the mid-market rate is 0.85 and the provider takes 3%. You then receive 0.8245. On €1,000 that is £824.50 instead of £850.00, a hidden cost of £25.50. Enter the provider's own rate here to see the real amount.`,
        ],
      },
      {
        h2: "Mistakes that change the result",
        list: [
          "<strong>Using the inverse rate:</strong> 1.17 is euros per pound. This page needs pounds per euro, a number below 1 at recent rates.",
          "<strong>Forgetting the fixed fee:</strong> subtract it before you convert if it is charged in euros.",
          "<strong>Accepting pounds on a card terminal abroad:</strong> paying in the local currency is usually cheaper, because the terminal's conversion adds its own margin.",
        ],
      },
    ],
    faqs: [
      { q: "How do I turn a pounds-per-euro rate into euros per pound?", a: `Divide 1 by the rate. For example, 1 ÷ 0.85 = ${(1 / 0.85).toFixed(4)} euros per pound.` },
      { q: "Does the tool load the live rate?", a: "No. It uses the number you type, so the calculation works offline and matches any quote. The European Central Bank publishes reference rates on working days." },
    ],
  },
  "euro-to-usd-calculator.html": {
    meta: { directAnswer: "Dollars = euros × the EUR/USD rate. At a rate of 1.08, €100 is $108.00. Enter the current rate, because the default is only an example." },
    sections: [
      {
        h2: "What a small move in the rate means",
        paragraphs: ["EUR/USD is quoted as dollars per one euro, to four decimals. The fourth decimal is called a pip. It is nothing on a coffee, but it matters on an invoice or a house deposit."],
        table: { headers: ["Euros", "At 1.05", "At 1.08", "At 1.15", "Effect of 0.01"], rows: [100, 1000, 10000, 50000].map((e) => [`€${f(e)}`, ...[1.05, 1.08, 1.15].map((r) => `$${f(e * r)}`), `$${f(e * 0.01)}`]) },
      },
      {
        h2: "Strong euro or weak euro",
        paragraphs: ["A higher number means the euro buys more dollars. That helps Europeans who shop or travel in the US, and it makes Europe more expensive for Americans. If the rate rises from 1.05 to 1.15, a €150 hotel night goes from $157.50 to $172.50 for an American visitor."],
      },
      {
        h2: "Which rate to enter",
        list: [
          "<strong>Card payment:</strong> use the Visa or Mastercard rate for the day, plus any foreign transaction fee from your bank.",
          "<strong>Bank transfer:</strong> use the rate in the bank's quote, not the one from a search engine.",
          "<strong>Tax return or accounts:</strong> use the official rate your tax authority accepts for that date or year.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert dollars back to euros?", a: "Divide the dollars by the same rate. At 1.08, $100 ÷ 1.08 = €92.59. You can also enter the dollar amount as the amount and 0.9259 as the rate, then ignore the currency signs." },
      { q: "Why does my bank statement show a different total?", a: "The card network uses the rate of the day the payment is processed, which can be a few days after the purchase. Your bank may add a percentage fee as well." },
    ],
  },
  "extract-urls.html": {
    meta: { directAnswer: "Paste any text and the tool lists every link that starts with http:// or https://, one per line. Exact duplicates are removed." },
    sections: [
      {
        h2: "What is found and what is missed",
        table: { headers: ["In your text", "Result"], rows: [["A full link starting with http or https", "Listed"], ["The same link twice", "Listed once"], ["A link followed by a period or comma", "Listed without the punctuation"], ["A link inside an HTML href attribute", "Listed"], ["www.example.com with no http", "Not found"], ["Email, ftp and tel links", "Not found"], ["A relative path such as /about", "Not found"]] },
      },
      {
        h2: "Links hidden behind text",
        paragraphs: [
          "When you copy from a web page or a document, only the visible words are copied. A link behind the words Read more is lost. To catch it, paste the HTML source instead: open the page source in your browser, copy it and paste it here.",
          "Page source also contains addresses of images, scripts and style files, so expect a longer list.",
        ],
      },
      {
        h2: "Cleaning the list",
        list: [
          "Links that differ only by a slash at the end, or by a tracking parameter, count as different links.",
          "In HTML source, the & sign in a link is often written as &amp;amp;. Change it back to & before you open the link.",
          "A link broken across two lines, as in some emails and PDF files, is cut at the line break. Join the lines first.",
          "The tool does not open the links, so it cannot tell you whether they work or are safe.",
        ],
      },
    ],
    faqs: [
      { q: "In what order are the links listed?", a: "In the order they first appear in the text. To sort them, paste the list into a spreadsheet column." },
      { q: "Can I use it for a list of pages on my site?", a: "Yes. Paste the content of your XML sitemap and you get the page addresses. The list also includes the namespace address from the top of the file, which you can delete." },
    ],
  },
  "france-income-tax-calculator.html": {
    meta: { directAnswer: `A single person in France with €45,000 of net taxable income owes about €${f(frTax(45000, 1))} on the 2026 scale, which applies to 2025 income.` },
    sections: [
      {
        h2: "The scale and the default example",
        paragraphs: ["Each rate applies only to the income inside its band. The figures are per household share (part)."],
        table: { headers: ["Income per part", "Rate", "Tax on €45,000"], rows: [["Up to €11,600", "0%", "€0"], ["€11,601 to €29,579", "11%", `€${f((29579 - 11600) * 0.11)}`], ["€29,580 to €84,577", "30%", `€${f((45000 - 29579) * 0.3)}`], ["€84,578 to €181,917", "41%", "–"], ["Above €181,917", "45%", "–"]] },
      },
      {
        h2: "How household shares lower the tax",
        paragraphs: [
          `Income is divided by the number of parts, taxed, then multiplied back. The same €45,000 costs €${f(frTax(45000, 1))} with 1 part, €${f(frTax(45000, 2))} with 2 parts and €${f(frTax(45000, 2.5))} with 2.5 parts.`,
          "A single person has 1 part and a married or PACS couple has 2. The first two children add half a part each, and each child from the third adds a full part.",
          "The law caps the saving from children. This tool does not apply the cap, so it shows too little tax for higher-income families.",
        ],
      },
      {
        h2: "Which income to enter",
        list: [
          "<strong>Salary:</strong> use the net taxable amount on your payslips, less the standard 10% deduction for expenses.",
          "<strong>Couples:</strong> enter the income of both partners together.",
          "<strong>Not included:</strong> tax credits, the reduction for low tax bills (décote), and social charges on investment income.",
        ],
      },
    ],
    faqs: [
      { q: "Is my whole income taxed at 30% once I pass €29,579?", a: `No. Only the part above that limit is. At €45,000, the average rate is ${((frTax(45000, 1) / 45000) * 100).toFixed(1)}%, although the highest band reached is 30%.` },
      { q: "Is this the amount taken from my salary each month?", a: "Not exactly. French employers withhold tax at a rate based on your last return, and the balance is settled after you file. Use the simulator on impots.gouv.fr for an official figure." },
    ],
  },
  "germany-income-tax-calculator.html": {
    meta: { directAnswer: `On €55,000 of taxable income, a single person in Germany owes about €${f(deTax(55000))} in income tax for 2026 and no solidarity surcharge.` },
    sections: [
      {
        h2: "Income tax for 2026 by taxable income",
        table: { headers: ["Taxable income", "Income tax", "Solidarity surcharge", "Average rate"], rows: [20000, 35000, 55000, 80000, 120000].map((z) => [`€${f(z)}`, `€${f(deTax(z))}`, `€${f(soli(deTax(z)))}`, `${(((deTax(z) + soli(deTax(z))) / z) * 100).toFixed(1)}%`]) },
        paragraphs: ["The first €12,348 is tax-free. The rate on the next euro then rises smoothly from 14% to 42%, which applies from €69,879. From €277,826 it is 45%."],
      },
      {
        h2: "Taxable income is less than gross pay",
        paragraphs: [
          "Enter taxable income (zu versteuerndes Einkommen), not gross pay, because the tariff applies to taxable income. Your employer deducts allowances first, including €1,230 for work expenses and a large part of your pension and health contributions.",
          "For an employee, taxable income is often many thousands of euros below the gross salary. If you enter gross pay, the result is too high. Use the figure from your last tax assessment if you have one.",
        ],
      },
      {
        h2: "Not in the estimate",
        list: [
          "<strong>Social contributions:</strong> pension, health, care and unemployment insurance. For many employees they cost more than income tax.",
          "<strong>Church tax:</strong> 8% or 9% of the income tax for registered members.",
          "<strong>Child benefit or child allowances.</strong>",
        ],
      },
    ],
    faqs: [
      { q: "How do I calculate tax for a married couple?", a: `With joint assessment, enter half of the joint taxable income and double the result. For €80,000 together, enter €40,000: the tax is 2 × €${f(deTax(40000))} = €${f(2 * deTax(40000))}.` },
      { q: "When is the solidarity surcharge due?", a: "Only when income tax is above €20,350 for a single person, or €40,700 for a couple. The surcharge is then phased in, up to 5.5% of the income tax." },
    ],
  },
  "grammar-checker.html": {
    meta: { directAnswer: "This page checks English text with the Proofreader API in desktop Chrome and shows a corrected version. The check runs on your device, so the text is not uploaded." },
    sections: [
      {
        h2: "If the tool says the API was not found",
        paragraphs: ["The Proofreader API is experimental and not every Chrome version has it switched on. It does not exist in Safari, Firefox or mobile browsers."],
        list: [
          "Open chrome://flags/#proofreader-api in desktop Chrome, enable the flag and restart.",
          "Check your free disk space. Chrome's documentation asks for at least 22 GB for the on-device model.",
          "Check the hardware. Chrome needs a GPU with more than 4 GB of memory, or 16 GB of RAM and 4 CPU cores.",
          "Wait for the first run. Chrome must download the model once, and the status line shows the progress.",
        ],
      },
      {
        h2: "What to look for in the sample",
        table: { headers: ["Written", "Correct", "Rule"], rows: [["I seen him", "I saw him", "Seen needs have or had"], ["two loafs", "two loaves", "Irregular plural"], ["its raining", "it's raining", "It's means it is"], ["less people", "fewer people", "Fewer is for things you can count"]] },
        paragraphs: ["The first two errors are in the sample text. The others are common mistakes that you can paste in to test the checker."],
      },
      {
        h2: "Accept corrections with care",
        paragraphs: ["Automatic checkers miss errors that form valid sentences, such as form instead of from. They can also change names, technical terms or quotations. Compare the suggested text with your original before you copy it. Check long documents one or two paragraphs at a time, because small models handle short text better."],
      },
    ],
    faqs: [
      { q: "Does it work for languages other than English?", a: "This tool requests English only. Other languages may give poor results or none." },
      { q: "What does no corrections returned mean?", a: "The model found nothing to change. That is not proof that the text is correct, so read important text aloud once as a final check." },
    ],
  },
  "hourly-to-salary-calculator.html": {
    meta: { directAnswer: `Annual salary = hourly wage × hours per week × weeks per year. At $28.50 an hour, 40 hours and 52 weeks, that is $${f(28.5 * 2080)} a year or $${f((28.5 * 2080) / 12)} a month before tax.` },
    sections: [
      {
        h2: "Hourly wage to annual pay",
        paragraphs: ["Full-time work of 40 hours for 52 weeks is 2,080 hours. A quick estimate is to double the hourly wage and add three zeros, which is about 4% too low."],
        table: { headers: ["Hourly", "Per week (40 h)", "Per month", "Per year"], rows: [15, 20, 25, 30, 40, 50].map((h) => [`$${h}`, `$${f(h * 40)}`, `$${f((h * 2080) / 12)}`, `$${f(h * 2080)}`]) },
      },
      {
        h2: "Set the weeks to match your paid time",
        list: [
          "<strong>Paid vacation and holidays:</strong> keep 52 weeks, because you are paid for the time off.",
          `<strong>Unpaid time off:</strong> subtract it. With three unpaid weeks, $28.50 an hour gives $${f(28.5 * 40 * 49)} instead of $${f(28.5 * 2080)}.`,
          "<strong>Contract work:</strong> 44 to 48 weeks is more realistic, because there are gaps between jobs.",
          "<strong>Variable hours:</strong> use your average over the last two or three months.",
        ],
      },
      {
        h2: "Comparing an hourly job with a salaried job",
        paragraphs: [
          "The result is gross pay. Taxes and other deductions come off it. A salary may also come with health insurance, a pension contribution and paid leave, which have real value.",
          "Overtime works the other way. Many hourly workers in the US earn 1.5 times their wage above 40 hours a week. The tool applies one rate to all hours, so calculate overtime separately and add it.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my monthly pay different from four weeks of pay?", a: "A month is longer than four weeks. Annual pay divided by 12 equals about 4.33 weeks. If you are paid every two weeks, you get 26 payments a year, so two months have three paydays." },
      { q: "How do I convert a salary back to an hourly wage?", a: "Divide the salary by the hours worked in a year. For example, $60,000 ÷ 2,080 is $28.85 an hour." },
    ],
  },
  "investment-calculator.html": {
    meta: { directAnswer: `Starting with $5,000 and adding $300 a month for 20 years at 7% a year gives about $${f(fv(5000, 300, 7, 20))}. You put in $77,000, and growth adds the rest.` },
    sections: [
      {
        h2: "How the default plan grows",
        table: { headers: ["After", "You paid in", "Value at 7%", "Growth"], rows: [5, 10, 15, 20, 30].map((y) => { const c = 5000 + 3600 * y, v = fv(5000, 300, 7, y); return [`${y} years`, `$${f(c)}`, `$${f(v)}`, `$${f(v - c)}`]; }) },
        paragraphs: ["Growth is slow at first, because the balance is small. Later, the return on past growth becomes larger than your own deposits."],
      },
      {
        h2: "Test more than one return",
        paragraphs: [
          `Nobody knows future returns. Run a low, middle and high case. For the default plan, 4% gives $${f(fv(5000, 300, 4, 20))}, 7% gives $${f(fv(5000, 300, 7, 20))} and 9% gives $${f(fv(5000, 300, 9, 20))}.`,
          "Real markets do not rise by the same amount each year. A large fall shortly before you need the money can leave you well below the projection.",
        ],
      },
      {
        h2: "Costs that reduce the real result",
        list: [
          `<strong>Fees:</strong> subtract the annual fund fee from the return. A 1% fee turns 7% into 6%, and the default plan falls to $${f(fv(5000, 300, 6, 20))}.`,
          `<strong>Inflation:</strong> the result is in future money. With 2.5% inflation, $${f(fv(5000, 300, 7, 20))} in 20 years buys what $${f(fv(5000, 300, 7, 20) / 1.025 ** 20)} buys today.`,
          "<strong>Tax:</strong> gains and dividends may be taxed unless you use a retirement or other tax-free account.",
        ],
      },
    ],
    faqs: [
      { q: "When does the calculator add deposits and growth?", a: "It adds each deposit at the end of the month and applies one twelfth of the annual rate every month. A 7% rate therefore gives an effective yearly return of about 7.23%." },
      { q: "Is the result guaranteed?", a: "No. It shows the mathematics of a constant return. It is not a forecast or financial advice." },
    ],
  },
  "ireland-income-tax-calculator.html": {
    meta: { directAnswer: `A single employee in Ireland on €48,000 takes home about €${f(ie(48000).net)} in 2027, after €${f(ie(48000).tax)} income tax, €${f(ie(48000).usc)} USC and €${f(ie(48000).prsi)} PRSI.` },
    sections: [
      {
        h2: "Take-home pay for 2027",
        table: { headers: ["Gross pay", "Income tax", "USC", "PRSI", "Take-home"], rows: [25000, 35000, 48000, 60000, 80000].map((g) => { const r = ie(g); return [g, r.tax, r.usc, r.prsi, r.net].map((x) => `€${f(x)}`); }) },
      },
      {
        h2: "The three charges",
        list: [
          "<strong>Income tax:</strong> 20% on the first €46,500 and 40% above it. Tax credits of €4,250 are then subtracted: €2,125 personal and €2,125 employee.",
          "<strong>USC:</strong> 0.5% up to €12,012, 2% up to €30,300, 3% up to €70,044 and 8% above that. No USC is due if your income is €13,000 or less.",
          "<strong>PRSI:</strong> 4.35% until September 2027 and 4.5% from October. The tool uses the average for the year, 4.3875%.",
        ],
      },
      {
        h2: "When your result will differ",
        paragraphs: [
          "The estimate is for a single employee under 66 with the two standard credits. Married couples have a wider 20% band. Rent credit, medical expenses and other reliefs lower the bill.",
          "Pension contributions reduce income tax but not USC or PRSI. PRSI is worked out each week, and it is not charged in weeks when you earn €352 or less. Employees who earn slightly more than that get a small PRSI credit, which the tool leaves out.",
        ],
      },
    ],
    faqs: [
      { q: "What changed from 2026 to 2027?", a: "The 20% band rose from €44,000 to €46,500, the 2% USC band from €28,700 to €30,300, and the two main credits from €2,000 to €2,125 each. On €48,000 a year, take-home pay is about €694 higher." },
      { q: "Why is my first payslip in a new job much lower?", a: "You may be on emergency tax. It applies until Revenue sends your employer your tax details. Register the new job in Revenue's myAccount, and any overpaid tax is refunded." },
    ],
  },
  "json-to-csv.html": {
    meta: { directAnswer: "Paste a JSON array of objects. Each object becomes one CSV row, and each property name becomes a column. Values are put in quotes, so commas inside them are safe." },
    sections: [
      {
        h2: "From objects to columns",
        paragraphs: ["The columns are all property names found in any object, in the order they first appear. If an object lacks a property, its cell is empty. This is useful for API data where some fields are optional."],
        table: { headers: ["JSON value", "CSV cell"], rows: [["\"Ada\"", "\"Ada\""], ["98", "\"98\""], ["true", "\"true\""], ["null or missing", "\"\""], ["\"5\" screen\" (escaped quote)", "\"5\"\" screen\""], ["[1,2]", "\"[1,2]\" (JSON text in one cell)"]] },
      },
      {
        h2: "Nested data",
        paragraphs: ["CSV is a flat table, so nested objects and arrays have no natural place in it. The tool writes them as JSON text inside one cell. For separate columns, flatten the data first. For example, change {\"user\":{\"name\":\"Ada\"}} to {\"user_name\":\"Ada\"}."],
      },
      {
        h2: "Fixing error messages",
        list: [
          "<strong>Need non-empty JSON array:</strong> your data is a single object. Put it inside square brackets, or paste only the array, which is often under a key such as data or items.",
          "<strong>Unexpected token:</strong> the text is not valid JSON. Look for single quotes, a comma after the last item, or comments.",
          "<strong>One object per line:</strong> this format is called JSON Lines. Add a comma after each line except the last, and add brackets around everything.",
        ],
      },
    ],
    faqs: [
      { q: "How do I open the result in Excel?", a: "Copy the text into a plain text file and save it with the .csv ending, in UTF-8. In Excel, use Data, then From Text/CSV. This keeps accented letters correct." },
      { q: "Why did Excel remove the zeros at the start of my codes?", a: "Excel reads digits as numbers, even when they are in quotes. Import the file and set that column to Text before loading it." },
    ],
  },
  "l-per-100km-calculator.html": {
    meta: { directAnswer: "Consumption = litres used ÷ kilometers driven × 100. Using 24 litres over 320 km is 7.50 L/100 km. A lower number means better fuel economy." },
    sections: [
      {
        h2: "Measure it with two full tanks",
        list: [
          "Fill the tank until the pump stops, and set the trip meter to zero.",
          "Drive normally for at least a few hundred kilometers.",
          "Fill up again, at the same pump if possible. The litres on the receipt are the fuel you used.",
          "Enter those litres and the distance on the trip meter. Repeat over several tanks for a reliable average.",
        ],
        paragraphs: ["Do not use the tank size as the fuel used. Few people drive until the tank is completely empty."],
      },
      {
        h2: "L/100 km compared with mpg and km/L",
        paragraphs: ["Miles per gallon and km per litre work in the opposite direction: a higher number is better. The UK gallon is larger than the US gallon, so the same car has two mpg figures."],
        table: { headers: ["L/100 km", "km per litre", "mpg (US)", "mpg (UK)"], rows: [4, 5, 6, 7.5, 9, 12].map((c) => [String(c), (100 / c).toFixed(1), (235.215 / c).toFixed(1), (282.481 / c).toFixed(1)]) },
      },
      {
        h2: "Why your figure is above the brochure",
        paragraphs: ["Official WLTP values come from a laboratory cycle. Short trips with a cold engine, winter weather, city traffic, low tire pressure and fast motorway driving all use more. Compare your result with your own earlier figures. A sudden rise without a change in driving can point to a fault."],
      },
    ],
    faqs: [
      { q: "Can I average the consumption of two trips?", a: "Not directly. Add the litres of both trips and divide by the total distance. A simple average gives a short trip too much weight." },
      { q: "Is the trip computer in my car accurate?", a: "It is an estimate and often shows a value slightly lower than the real one. The full-tank method checks it." },
    ],
  },
  "language-detector.html": {
    meta: { directAnswer: "The tool guesses the language of a text and gives a confidence score for each candidate. The sample, Bonjour, comment allez-vous?, is French and should appear as fr." },
    sections: [
      {
        h2: "Reading the result",
        paragraphs: ["Results are short language codes with a percentage. The first line is the best guess. The lines below it are alternatives, often with a score close to zero."],
        table: { headers: ["Code", "Language", "Code", "Language"], rows: [["en", "English", "de", "German"], ["es", "Spanish", "fr", "French"], ["pt", "Portuguese", "it", "Italian"], ["hi", "Hindi", "ar", "Arabic"], ["ja", "Japanese", "zh", "Chinese"], ["ru", "Russian", "und", "Undetermined"]] },
      },
      {
        h2: "How to get a reliable answer",
        list: [
          "<strong>Paste at least one or two full sentences.</strong> Chrome's documentation warns that single words and very short phrases give low accuracy.",
          "<strong>Remove names, links and code.</strong> They say little about the language.",
          "<strong>Test one language at a time.</strong> Split a mixed text and check each part.",
          "<strong>Be careful with close relatives.</strong> Danish and Norwegian, or Spanish and Galician, share many words.",
        ],
      },
      {
        h2: "Browser support",
        paragraphs: ["The page uses Chrome's Language Detector API, available on desktop from version 138. Chrome downloads a small model on first use, so press Detect again if the first attempt shows an error. Safari and Firefox do not offer this API. The text stays on your device."],
      },
    ],
    faqs: [
      { q: "Can it recognize a language written in Latin letters, such as Hindi?", a: "Sometimes, but do not rely on it. Detection works best when a language uses its usual script." },
      { q: "Does it translate the text?", a: "No. It only names the language. Once you know the code, you can choose the right source language in a translation tool." },
    ],
  },
  "mean-median-mode-calculator.html": {
    meta: { directAnswer: "For 3, 5, 5, 5, 7, 9, 11, the mean is 6.4286, the median is 5, the mode is 5 and the range is 8." },
    sections: [
      {
        h2: "The four results for the sample data",
        table: { headers: ["Measure", "How it is found", "Result"], rows: [["Mean", "Sum 45 ÷ 7 values", "6.4286"], ["Median", "The 4th of 7 sorted values", "5"], ["Mode", "5 appears three times", "5"], ["Range", "11 − 3", "8"]] },
        paragraphs: ["With an even number of values, the median is halfway between the two middle ones. For 2, 4, 6, 10 it is 5, a number that is not in the list."],
      },
      {
        h2: "Which average should you report?",
        list: [
          "<strong>Mean:</strong> good for values without extremes, such as heights or repeated measurements.",
          "<strong>Median:</strong> better for incomes, house prices and waiting times, where a few large values pull the mean up.",
          "<strong>Mode:</strong> the most common value, useful for shoe sizes or survey answers.",
        ],
      },
      {
        h2: "One extreme value changes the picture",
        paragraphs: [
          `Five people earn 30, 32, 35, 38 and 40 thousand. The mean and the median are both 35. If the last person earns 400 instead, the mean jumps to ${(535 / 5).toFixed(0)}, but the median is still 35.`,
          "When the mean and median are far apart, look for an outlier or a typing error. The range is affected even more, because it uses only the smallest and largest values.",
        ],
      },
    ],
    faqs: [
      { q: "What if there is more than one mode?", a: "The tool lists all of them. The set 1, 1, 2, 2, 3 has two modes, 1 and 2. When every value appears once, it shows none." },
      { q: "Can I paste a column from a spreadsheet?", a: "Yes. New lines, spaces and commas all separate values. Use a point for decimals and remove thousands separators, because 1,200 is read as 1 and 200." },
    ],
  },
  "netherlands-mortgage-calculator.html": {
    meta: { directAnswer: `A €385,000 annuity mortgage (annuïteitenhypotheek) at 3.9% over 30 years costs about €${f(pmt(385000, 3.9, 30), 2)} gross per month.` },
    sections: [
      {
        h2: "Gross monthly payment by rate",
        paragraphs: ["All figures are for a 30-year annuity mortgage, before any tax benefit."],
        table: { headers: ["Loan", "3.5%", "3.9%", "4.5%"], rows: [250000, 325000, 385000, 450000].map((l) => [`€${f(l)}`, ...[3.5, 3.9, 4.5].map((r) => `€${f(pmt(l, r, 30))}`)]) },
      },
      {
        h2: "Annuity or linear repayment",
        paragraphs: [
          `This tool calculates the annuity type. The payment stays the same, but the split changes. In the first month of the example, €${f((385000 * 0.039) / 12)} is interest and only €${f(pmt(385000, 3.9, 30) - (385000 * 0.039) / 12)} repays the loan.`,
          `A linear mortgage (lineaire hypotheek) repays the same amount of the loan each month. It would start at about €${f(385000 / 360 + (385000 * 0.039) / 12)} and fall every month. It costs less interest in total but more at the start.`,
        ],
      },
      {
        h2: "From gross to net cost",
        list: [
          "<strong>Mortgage interest deduction:</strong> in 2026 the maximum rate is 37.56%. For new loans, it applies only if you repay the loan fully within 30 years.",
          "<strong>Home value addition (eigenwoningforfait):</strong> a small part of the home's value is added to your income, which reduces the benefit.",
          "<strong>National Mortgage Guarantee (NHG):</strong> possible for homes up to €470,000 in 2026, for a one-time fee of 0.4% of the loan. It usually lowers the rate.",
        ],
      },
    ],
    faqs: [
      { q: "Does my payment stay the same for 30 years?", a: "Only while the interest rate is fixed. Dutch loans often have a fixed period of 10 or 20 years. After that, the payment is recalculated with the new rate." },
      { q: "How much can I borrow?", a: "Lenders use national income tables and will not lend more than 100% of the home's value, or slightly more for energy-saving work. You pay buying costs such as the notary from savings." },
    ],
  },
  "number-base-converter.html": {
    meta: { directAnswer: "Decimal 255 is 11111111 in binary and FF in hexadecimal. Type in any of the three fields, and the other two update at once." },
    sections: [
      {
        h2: "Reference table",
        table: { headers: ["Decimal", "Binary", "Hex", "Where you see it"], rows: [[10, "First hex letter"], [15, "Largest single hex digit"], [64, "Power of two"], [127, "Largest signed 8-bit value"], [255, "Largest byte, color channels"], [1024, "One kibibyte in bytes"], [65535, "Largest 16-bit value"]].map(([n, u]) => [String(n), n.toString(2), n.toString(16).toUpperCase(), u]) },
      },
      {
        h2: "Converting by hand",
        list: [
          "<strong>Binary to decimal:</strong> add the place values of the 1 digits. 1011 = 8 + 2 + 1 = 11.",
          "<strong>Hex to decimal:</strong> multiply each digit by its power of 16. 2F = 2 × 16 + 15 = 47.",
          "<strong>Hex to binary:</strong> replace each hex digit with four bits. 2F = 0010 1111.",
          "<strong>Decimal to binary:</strong> divide by 2 repeatedly and read the remainders from last to first.",
        ],
      },
      {
        h2: "What the fields accept",
        paragraphs: [
          "Spaces are ignored, so 1111 0000 works. The prefixes 0b and 0x are optional. Whole numbers of any length convert exactly, including 64-bit values such as FFFFFFFFFFFFFFFF.",
          "If a digit is not valid for the base, such as a 2 in the binary field, the other fields become empty. Negative numbers are not supported. Computers usually store them in two's complement, where the result depends on the number of bits.",
        ],
      },
    ],
    faqs: [
      { q: "Why do programmers use hexadecimal?", a: "One hex digit stands for exactly four bits, so a byte is always two digits. It is much shorter than binary and easier to convert than decimal." },
      { q: "Do zeros at the start matter?", a: "They do not change the value. 00001111 and 1111 are both 15. Leading zeros are used only to show a fixed width, such as 8 bits." },
    ],
  },
  "paragraph-splitter.html": {
    meta: { directAnswer: "The tool breaks text into paragraphs in two ways: at blank lines, or after every N sentences. Use the second mode for one long block with no breaks." },
    sections: [
      {
        h2: "Choosing a mode",
        table: { headers: ["Your text", "Mode", "Result"], rows: [["Has empty lines but uneven spacing", "Blank lines", "One clean empty line between paragraphs"], ["One long block, such as a transcript", "Every N sentences", "New paragraphs of equal sentence count"], ["Single line breaks only", "Every N sentences", "Each line counts as at least one sentence"]] },
        paragraphs: ["In blank-line mode, a single line break does not start a new paragraph. The line stays inside the current one."],
      },
      {
        h2: "How many sentences per paragraph?",
        list: [
          "<strong>Web pages and email:</strong> 2 to 3 sentences. Short blocks are easier to read on a phone.",
          "<strong>Reports and essays:</strong> 4 to 6 sentences, with one main idea in each paragraph.",
          "<strong>Subtitles or slides:</strong> 1 sentence.",
        ],
      },
      {
        h2: "Edit the result by meaning",
        paragraphs: [
          "The tool counts sentences. It does not understand the topic, so a break can fall in the middle of an idea. Read the result and move sentences that belong together.",
          "Abbreviations can also shift the count. A period after Dr. or No. may be read as the end of a sentence, which makes one paragraph shorter than the others. Sentence mode uses English rules, so check the breaks carefully in other languages.",
        ],
      },
    ],
    faqs: [
      { q: "What happens to the last paragraph if the count does not divide evenly?", a: "It holds the sentences that are left. Ten sentences with N set to 3 give three paragraphs of three and one of one." },
      { q: "Are headings and bullet lists kept?", a: "Blank-line mode keeps them as they are. Sentence mode joins lines with spaces, so remove headings and lists first and add them back later." },
    ],
  },
  "percentage-change-calculator.html": {
    meta: { directAnswer: "Percentage change = (new − old) ÷ old × 100. From 80 to 92 is an increase of 15%, because 12 ÷ 80 = 0.15." },
    sections: [
      {
        h2: "A rise and a fall of the same percentage do not cancel",
        paragraphs: ["The old value is always the base. After a fall, the base is smaller, so you need a larger percentage to get back."],
        table: { headers: ["Fall", "100 becomes", "Rise needed to return to 100"], rows: [10, 20, 25, 50, 75].map((p) => [`${p}%`, String(100 - p), `${((p / (100 - p)) * 100).toFixed(2)}%`]) },
      },
      {
        h2: "Percent or percentage points",
        paragraphs: ["If an interest rate goes from 4% to 5%, it rises by 1 percentage point, but by 25 percent. Both statements are true and they mean different things. When your old and new values are already percentages, say which one you are reporting."],
      },
      {
        h2: "Common errors",
        list: [
          "<strong>Dividing by the new value:</strong> 12 ÷ 92 gives 13.04%, which is not the change from 80.",
          "<strong>Swapping the fields:</strong> 92 to 80 is a decrease of 13.04%, not 15%.",
          "<strong>Adding yearly changes:</strong> +10% and then +10% is +21% in total, because the second rise applies to a larger number.",
          "<strong>Starting from zero:</strong> a change from 0 has no percentage. Report the plain difference instead.",
        ],
      },
    ],
    faqs: [
      { q: "Can a change be more than 100%?", a: "Yes. A value that doubles rises by 100%, and one that triples rises by 200%. A fall from a positive value to another positive value is always less than 100%." },
      { q: "What if the old value is negative?", a: "The tool divides by its size without the sign. From −50 to −25 is shown as an increase of 50%. Such figures are easy to misread, so for profit and loss it is clearer to state the amounts." },
    ],
  },
  "percentage-difference-calculator.html": {
    meta: { directAnswer: `Percentage difference = |A − B| ÷ average of A and B × 100. For 45 and 52, that is 7 ÷ 48.5 = ${((7 / 48.5) * 100).toFixed(2)}%.` },
    sections: [
      {
        h2: "Use it when neither value is the starting point",
        paragraphs: ["Percentage difference compares two values as equals, such as the prices in two shops or two laboratory readings. The order does not matter. If one value came first or is a reference, use percentage change or percentage error instead."],
        table: { headers: ["Question", "Measure", "Result for 45 and 52"], rows: [["How far apart are two shops?", "Difference", `${((7 / 48.5) * 100).toFixed(2)}%`], ["How much did a price rise from 45?", "Change", `${((7 / 45) * 100).toFixed(2)}%`], ["How much did a price fall from 52?", "Change", `${((7 / 52) * 100).toFixed(2)}% decrease`]] },
      },
      {
        h2: "The scale stops at 200%",
        paragraphs: ["The result grows more slowly than most people expect. If one value is double the other, the difference is 66.67%, not 100%. If it is ten times the other, the difference is 163.64%. When one value is zero, the result is always 200%. For very unequal values, a statement such as three times as large is clearer."],
      },
      {
        h2: "Practical notes",
        list: [
          "Use the same unit for both values. Convert before you compare.",
          "Name the measure in your report, because many readers assume a percentage change.",
          "Values with opposite signs have no meaningful percentage difference, so the tool asks for two values with the same sign.",
          "For lab duplicates, this figure is often called relative percent difference (RPD).",
        ],
      },
    ],
    faqs: [
      { q: "Why divide by the average?", a: "It treats both values the same. Dividing by A or by B would give two different answers for the same pair." },
      { q: "Is it the same as percentage error?", a: "No. Percentage error compares a measurement with a known true value and divides by that true value." },
    ],
  },
  "pomodoro-timer.html": {
    meta: { directAnswer: "The timer runs 25 minutes of focus, then 5 minutes of break, and repeats until you press Reset. One full cycle takes 30 minutes." },
    sections: [
      {
        h2: "Planning a work session",
        paragraphs: ["Count in focus blocks instead of hours. This table assumes that you do not stop between cycles and leave after the last focus block."],
        table: { headers: ["Focus blocks", "Focus time", "Total time"], rows: [1, 2, 4, 6, 8].map((n) => { const t = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ""}`); return [String(n), t(25 * n), t(25 * n + 5 * (n - 1))]; }) },
      },
      {
        h2: "Making each block count",
        list: [
          "Write down one task before you press Start.",
          "When another thought comes up, note it on paper and return to the task.",
          "Split a task that needs more than four blocks.",
          "Join small tasks, such as three short emails, into one block.",
          "Stand up in the break. Looking at your phone does not rest your eyes.",
        ],
      },
      {
        h2: "How this timer behaves",
        paragraphs: [
          "The switch from Focus to Break is automatic and silent, so keep the page where you can see it. There is no pause button. Reset returns to a new 25-minute focus block.",
          "The original method, created by Francesco Cirillo, adds a longer break of 15 to 30 minutes after four blocks. The timer does not do this. Press Reset after the fourth block, rest, and start again.",
        ],
      },
    ],
    faqs: [
      { q: "Does it stay accurate in a hidden tab?", a: "Yes. It follows the computer's clock, so the time is right when you come back, even if the browser slowed the tab down." },
      { q: "Is 25 minutes the best length for everyone?", a: "No. It is a convention that makes starting easy. Some people prefer 50 minutes of work and 10 of rest for deep tasks. This timer has fixed lengths." },
    ],
  },
  "pound-to-euro-calculator.html": {
    meta: { directAnswer: "Euros = pounds × the GBP to EUR rate. At a rate of 1.17, £100 is €117.00. Type the rate your bank or card gives you, because the default is only an example." },
    sections: [
      {
        h2: "Pounds to euros for travel budgets",
        table: { headers: ["Pounds", "Rate 1.13", "Rate 1.17", "Rate 1.20"], rows: [20, 50, 200, 500, 1000].map((p) => [`£${f(p)}`, ...[1.13, 1.17, 1.2].map((r) => `€${f(p * r, 2)}`)]) },
      },
      {
        h2: "Working backward from a euro price",
        paragraphs: [
          `To see what a euro price costs you, divide by the rate. A €90 dinner at 1.17 is £${f(90 / 1.17, 2)}. For a quick estimate in a shop, take the euro price and remove about 15%.`,
          `To receive an exact amount, such as €1,500 for a holiday rental, you need £${f(1500 / 1.17, 2)} at this rate, plus any transfer fee.`,
        ],
      },
      {
        h2: "Ways to get euros from the UK",
        list: [
          "<strong>Card without foreign fees:</strong> usually close to the market rate. Check the terms before you travel.",
          "<strong>Ordinary debit or credit card:</strong> many UK banks add almost 3% to purchases abroad.",
          "<strong>Cash ordered in advance:</strong> normally a better rate than walking up to an airport desk.",
          "<strong>Cash machine abroad:</strong> choose to be charged in euros and refuse the machine's own conversion.",
        ],
      },
    ],
    faqs: [
      { q: "Is a higher rate better for me?", a: "Yes, if you are changing pounds into euros. At 1.20 instead of 1.13, £1,000 buys €70 more. If you are bringing euros back to the UK, a lower rate is better." },
      { q: "What does zero commission mean?", a: "It means there is no separate fee. The seller earns money from a weaker rate instead. Compare the final number of euros you receive, not the wording of the offer." },
    ],
  },
  "pregnancy-due-date-calculator.html": {
    meta: { directAnswer: `The estimated due date is 280 days (40 weeks) after the first day of your last period. For a period that began on January 1, 2026, it is ${day("2026-01-01", 280)}.` },
    sections: [
      {
        h2: "Example timeline from the last period",
        paragraphs: ["Pregnancy weeks are counted from the last period, about two weeks before conception. This example starts on January 1, 2026."],
        table: { headers: ["Stage", "Weeks", "Date in the example"], rows: [["Likely conception (28-day cycle)", "2", 14], ["Second trimester starts", "14", 98], ["Third trimester starts", "28", 196], ["Full term starts", "39", 273], ["Estimated due date", "40", 280], ["Post-term starts", "42", 294]].map(([a, b, d]) => [a, b, day("2026-01-01", d)]) },
      },
      {
        h2: "If your cycle is not 28 days",
        paragraphs: [
          "The 280-day rule assumes ovulation on day 14. With a longer cycle, ovulation is usually later, so the due date moves later too. Add one day for each day your cycle is longer than 28, or subtract one for each day it is shorter. For a 32-day cycle, add 4 days to the result.",
          "The rule does not work well if your periods are irregular, if you recently stopped hormonal birth control, or if you are not sure of the date.",
        ],
      },
      {
        h2: "Why your clinician may give another date",
        list: [
          "An ultrasound in the first trimester measures the embryo and is the most accurate way to date a pregnancy.",
          "After IVF, the due date is calculated from the transfer date and the age of the embryo.",
          "Once your care team sets a date, use that date for tests and appointments, not this estimate.",
        ],
      },
    ],
    faqs: [
      { q: "Will my baby be born on the due date?", a: "Probably not on that exact day. The date is the middle of a range, and births in the weeks around it are normal. Ask your clinician what is right for your pregnancy." },
      { q: "I only know the conception date. What should I enter?", a: "Subtract 14 days from it and enter that date as the first day of the last period. The result is then 266 days after conception." },
    ],
  },
  "reverse-vat-calculator.html": {
    meta: { directAnswer: "Net price = gross price ÷ (1 + VAT rate ÷ 100). A price of €120 that includes 20% VAT is €100 net plus €20 VAT." },
    sections: [
      {
        h2: "Do not subtract the percentage from the gross price",
        paragraphs: ["VAT is added to the net price, so 20% VAT is not 20% of the price you paid. Taking 20% off €120 gives €96, which is wrong by €4. Divide by 1.20 instead."],
      },
      {
        h2: "VAT inside a gross price of €100",
        table: { headers: ["VAT rate", "Net", "VAT", "VAT as a share of gross"], rows: [5, 10, 19, 20, 21, 22, 25].map((r) => { const n = 100 / (1 + r / 100); return [`${r}%`, `€${n.toFixed(2)}`, `€${(100 - n).toFixed(2)}`, `${(100 - n).toFixed(2)}%`]; }) },
        paragraphs: ["For quick checks, the VAT in a gross price is one sixth at 20%, one fifth at 25% and one eleventh at 10%."],
      },
      {
        h2: "Finding the right rate",
        list: [
          "<strong>Standard rates:</strong> 19% in Germany, 20% in France and Austria, 21% in Spain and the Netherlands, 22% in Italy, 25% in Denmark and Sweden.",
          "<strong>Reduced rates:</strong> food, books, medicine and hotels often have a lower rate. Look at the receipt.",
          "<strong>Mixed receipts:</strong> split the total by rate and calculate each part alone.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my result one cent different from the invoice?", a: "Some sellers round VAT on each line and others round once on the total. Both can be allowed. For your accounts, use the VAT amount printed on the invoice." },
      { q: "Can I reclaim the VAT shown here?", a: "Only a VAT-registered business can normally reclaim it, and only with a valid invoice. Visitors from outside the EU may use a tax-free shopping scheme for goods they take home." },
    ],
  },
  "roman-numerals.html": {
    meta: { directAnswer: "2026 is MMXXVI: MM = 2000, XX = 20 and VI = 6. The converter handles whole numbers from 1 to 3999 in both directions." },
    sections: [
      {
        h2: "The seven symbols and the six pairs",
        table: { headers: ["Symbol", "Value", "Subtractive pair", "Value"], rows: [["I", "1", "IV", "4"], ["V", "5", "IX", "9"], ["X", "10", "XL", "40"], ["L", "50", "XC", "90"], ["C", "100", "CD", "400"], ["D", "500", "CM", "900"], ["M", "1000", "", ""]] },
        paragraphs: ["Write symbols from largest to smallest and add them. A smaller symbol before a larger one is subtracted, but only in the six pairs above. That is why 99 is XCIX and not IC."],
      },
      {
        h2: "Years people often look up",
        table: { headers: ["Year", "Roman numeral"], rows: [1066, 1776, 1984, 1999, 2000, 2010, 2025, 2026, 2030].map((y) => [String(y), roman(y)]) },
      },
      {
        h2: "Check a numeral before you engrave it",
        paragraphs: [
          "The → Arabic button adds up the letters, but it does not check whether the numeral is written correctly. IIII returns 4 and IC returns 99, although the standard forms are IV and XCIX. Other letters are ignored.",
          "To test a numeral, convert it to a number and then press → Roman. If the result differs from what you typed, use the new version. Do this before you order a tattoo, a ring or a sign.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the converter stop at 3999?", a: "The next number would need four M symbols or a line above the letters, which multiplies them by 1000. Standard keyboards cannot type that line easily." },
      { q: "Is there a Roman numeral for zero?", a: "No. The system had no symbol for zero, and it cannot show negative numbers. It is used for counting, order and dates." },
    ],
  },
  "roof-pitch-calculator.html": {
    meta: { directAnswer: "A 6:12 roof rises 6 inches for every 12 inches of horizontal run. Its angle is 26.6°, and its surface is 1.118 times the flat area below it." },
    sections: [
      {
        h2: "Pitch, angle and area factor",
        table: { headers: ["Pitch", "Angle", "Area factor", "Roof over 1,000 sq ft"], rows: [2, 3, 4, 6, 8, 10, 12].map((r) => { const a = Math.atan(r / 12), k = 1 / Math.cos(a); return [`${r}:12`, `${((a * 180) / Math.PI).toFixed(1)}°`, k.toFixed(3), `${f(1000 * k)} sq ft`]; }) },
      },
      {
        h2: "Measuring the rise safely",
        list: [
          "Work in the attic if you can. Hold a level against the underside of a rafter so that it is horizontal.",
          "Mark a point 12 inches along the level from where it touches the rafter.",
          "Measure straight up from that mark to the rafter. That distance in inches is the rise.",
          "From outside, take the measurement at the edge of the gable from a stable ladder, and do not climb on the roof.",
        ],
      },
      {
        h2: "Estimating material",
        paragraphs: [
          `Multiply the flat footprint, including the overhangs, by the area factor. A 1,500 sq ft footprint at 6:12 is about ${f(1500 * Math.sqrt(1.25))} sq ft of roof. Roofers count in squares of 100 sq ft, so that is about 17 squares before waste.`,
          "Add roughly 10% for waste on a simple roof and more for one with many valleys. If the parts of a roof have different pitches, calculate each part alone.",
        ],
      },
    ],
    faqs: [
      { q: "What pitch do asphalt shingles need?", a: "US building codes generally require at least 2:12, with extra underlayment between 2:12 and 4:12. Flatter roofs need a membrane or another system. Check your local code and the product instructions." },
      { q: "Does it work in centimeters?", a: "Yes, because pitch is a ratio. Measure the rise over a run of 12 cm, or multiply the rise over 100 cm by 0.12. The angle and factor are the same." },
    ],
  },
  "sentence-splitter.html": {
    meta: { directAnswer: "Paste text and each sentence goes on its own line, with a total count below. The tool uses the sentence rules built into your browser, so no text is uploaded." },
    sections: [
      {
        h2: "Where the splits happen",
        table: { headers: ["In the text", "What to expect"], rows: [["Period, ? or ! followed by a space and a capital", "New line"], ["A decimal such as 3.5", "Stays together"], ["An abbreviation such as Dr. Smith", "Often split by mistake after Dr."], ["A line break in the source", "New line, even in the middle of a sentence"], ["A heading without a period", "Its own line if it is on its own line"]] },
      },
      {
        h2: "Prepare text copied from a PDF",
        paragraphs: ["PDF text often has a line break at the end of every printed line. The tool treats each break as an end, so one sentence becomes several pieces. Replace the line breaks with spaces before you paste. If words are divided by a hyphen at the end of a line, join them too."],
      },
      {
        h2: "What people use the list for",
        list: [
          "<strong>Editing:</strong> very long sentences stand out when each one has its own line.",
          "<strong>Translation:</strong> many translation tools work with one sentence per line.",
          "<strong>Subtitles and voice recording:</strong> a line is easier to read and to record again.",
          "<strong>Data work:</strong> each line can become one row in a spreadsheet.",
        ],
      },
    ],
    faqs: [
      { q: "What should I type in the Language field?", a: "A short language code, such as en, de, fr, es, hi or ja. The code matters most for languages with their own punctuation. If the code is not valid, the tool uses English rules." },
      { q: "How do I calculate average sentence length?", a: "Divide the word count of the text by the sentence count shown here. Many style guides for general readers suggest an average of about 15 to 20 words." },
    ],
  },
  "simple-interest.html": {
    meta: { directAnswer: "Simple interest = principal × yearly rate × years. On 10,000 at 8% for 2 years, the interest is 1,600 and the total is 11,600." },
    sections: [
      {
        h2: "Simple and compound interest side by side",
        paragraphs: ["Simple interest is always calculated on the original amount. Compound interest is also charged on earlier interest. The table uses 10,000 at 8%, compounded once a year."],
        table: { headers: ["Years", "Simple interest", "Compound interest", "Difference"], rows: [1, 2, 5, 10, 20].map((y) => { const s = 800 * y, c = 10000 * (1.08 ** y - 1); return [String(y), f(s, 2), f(c, 2), f(c - s, 2)]; }) },
      },
      {
        h2: "Entering months or days",
        list: [
          "<strong>Months:</strong> divide by 12. For 9 months, enter 0.75.",
          `<strong>Days:</strong> divide by 365. For 90 days, enter ${(90 / 365).toFixed(4)}. Some loans and bonds use 360 days, so check the contract.`,
          "<strong>Monthly rate:</strong> multiply it by 12. A loan at 1.5% a month is 18% a year.",
        ],
      },
      {
        h2: "Solving for the other values",
        paragraphs: [
          "To find the rate, divide the interest by the principal and by the years. If 5,000 earned 450 in 18 months, the rate is 450 ÷ 5,000 ÷ 1.5 = 6% a year.",
          "To find the time, divide the interest by the principal and by the rate. At 8%, an amount doubles in 1 ÷ 0.08 = 12.5 years.",
        ],
      },
    ],
    faqs: [
      { q: "Where is simple interest used?", a: "In many car loans, short-term loans, personal loans between people and some bonds. Savings accounts and credit cards normally use compound interest." },
      { q: "Can I use this for a loan with monthly payments?", a: "Not for the total cost. With monthly payments, the balance falls over time, so the real interest is lower than this formula shows. Use an EMI or loan payment calculator." },
    ],
  },
  "slug-generator.html": {
    meta: { directAnswer: "A slug is the readable last part of a web address. My Blog Post Title! becomes my-blog-post-title: lowercase, with hyphens and no punctuation." },
    sections: [
      {
        h2: "What the tool changes",
        table: { headers: ["Title", "Slug", "Rule"], rows: [["Crème Brûlée Recipe", "creme-brulee-recipe", "Accents are removed"], ["Tips & Tricks", "tips-tricks", "Symbols become one hyphen"], ["Don't Panic", "don-t-panic", "An apostrophe becomes a hyphen"], ["C++ or C#?", "c-or-c", "Signs with meaning are lost"], ["你好", "Empty", "Only a–z and 0–9 are kept"]] },
        paragraphs: ["Delete apostrophes from the title first to get dont-panic. For titles in Chinese, Arabic, Hindi or another script, type a version in Latin letters."],
      },
      {
        h2: "Editing for a better address",
        list: [
          "<strong>Keep it short.</strong> Three to six words are enough. The tool cuts at 80 characters, which can break a word.",
          "<strong>Leave out dates and counts.</strong> A slug such as 7-tips-2026 looks old after an update.",
          "<strong>Drop filler words</strong> such as the, a and of when the meaning stays clear.",
          "<strong>Make it unique.</strong> Two pages in the same folder cannot share a slug.",
        ],
      },
      {
        h2: "Changing the slug of a published page",
        paragraphs: ["A new slug is a new address. Old links and search results will show an error unless you add a permanent (301) redirect from the old address to the new one. If the page already gets visitors, a slightly better slug is rarely worth the change."],
      },
    ],
    faqs: [
      { q: "Should I use hyphens or underscores?", a: "Hyphens. Google recommends them for separating words in addresses, and they stay visible when a link is underlined." },
      { q: "Do keywords in the slug improve ranking?", a: "Only very slightly. The main benefit is that people can see what the page is about before they click." },
    ],
  },
  "spain-income-tax-calculator.html": {
    meta: { directAnswer: `On €38,000 of taxable income, the estimated Spanish IRPF is about €${f(esTax(38000))}. This uses the general scale and the €5,550 personal minimum.` },
    sections: [
      {
        h2: "The general IRPF scale",
        paragraphs: ["Half of each rate below belongs to the state. The other half is the standard regional part."],
        table: { headers: ["Taxable income", "Combined rate", "Tax on €38,000"], rows: [["Up to €12,450", "19%", `€${f(12450 * 0.19, 2)}`], ["€12,450 to €20,200", "24%", `€${f(7750 * 0.24, 2)}`], ["€20,200 to €35,200", "30%", `€${f(15000 * 0.3, 2)}`], ["€35,200 to €60,000", "37%", `€${f(2800 * 0.37, 2)}`], ["€60,000 to €300,000", "45%", "–"], ["Above €300,000", "47%", "–"]] },
      },
      {
        h2: "How the personal minimum works",
        paragraphs: [
          `Spain does not subtract the personal minimum from income. It calculates the tax on €5,550, which is €${f(5550 * 0.19, 2)}, and takes that off the bill. In the example, €${f(bands(38000, ES), 2)} − €${f(5550 * 0.19, 2)} = €${f(esTax(38000), 2)}.`,
          "The minimum is higher from age 65 and for people with children, dependent parents or a disability. The tool uses only the basic amount.",
        ],
      },
      {
        h2: "Your region can change the result",
        list: [
          "<strong>Regional scale:</strong> each autonomous community sets its own half. Madrid is lower than many others, and Catalonia and Valencia are higher at some levels.",
          "<strong>Basque Country and Navarre:</strong> they run their own income tax, so this estimate does not apply.",
          "<strong>Savings income:</strong> interest, dividends and capital gains use a separate scale.",
        ],
      },
    ],
    faqs: [
      { q: "Is taxable income the same as my salary?", a: "No. Subtract your social security contributions, €2,000 of general work expenses and any other reductions first. Entering gross salary makes the tax look too high." },
      { q: "Does this apply to new residents under the Beckham law?", a: "No. That special regime taxes work income at a flat 24% up to €600,000. Non-residents also have different rules." },
    ],
  },
  "square-root-calculator.html": {
    meta: { directAnswer: "The square root of a number is the value that gives that number when multiplied by itself. √144 = 12, because 12 × 12 = 144." },
    sections: [
      {
        h2: "Perfect squares and nearby roots",
        table: { headers: ["Number", "Square root", "Exact?"], rows: [2, 3, 5, 10, 16, 50, 81, 144, 200, 225, 400].map((n) => { const s = Math.sqrt(n); return [String(n), Number.isInteger(s) ? String(s) : s.toFixed(6), Number.isInteger(s) ? "Yes" : "Rounded"]; }) },
      },
      {
        h2: "Simplifying a root by hand",
        paragraphs: [
          "Look for the largest perfect square that divides the number. For √72, use 36 × 2, so √72 = 6√2. The calculator shows the decimal 8.485281…, while homework often asks for the simplified form.",
          "To estimate without a calculator, find the perfect squares on both sides. 50 lies between 49 and 64, and very close to 49, so √50 is a little above 7.",
        ],
      },
      {
        h2: "Where square roots appear",
        list: [
          "<strong>Side of a square:</strong> a square room of 20 m² has sides of √20 = 4.47 m.",
          "<strong>Right triangles:</strong> the long side is √(a² + b²). With sides 3 and 4, it is √25 = 5.",
          "<strong>Statistics:</strong> standard deviation is the square root of variance.",
          "<strong>Screens:</strong> the diagonal of a 1920 × 1080 display is about 2203 pixels.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the tool reject negative numbers?", a: "No real number gives a negative result when multiplied by itself. In complex numbers, √−9 is 3i. Enter 9 and add the i yourself." },
      { q: "Does 144 have two square roots?", a: "Yes, 12 and −12 both give 144 when squared. The √ symbol means the positive one, called the principal root. When you solve x² = 144, give both answers." },
    ],
  },
  "standard-deviation-calculator.html": {
    meta: { directAnswer: "For 12, 15, 18, 20, 22, 25, 30, the mean is 20.2857 and the sample standard deviation is 6.0749. The tool divides by n − 1." },
    sections: [
      {
        h2: "The calculation for the sample data",
        list: [
          "<strong>Mean:</strong> 142 ÷ 7 = 20.2857.",
          "<strong>Squared distances from the mean:</strong> they add up to 221.4286.",
          "<strong>Variance:</strong> 221.4286 ÷ 6 = 36.9048.",
          "<strong>Standard deviation:</strong> √36.9048 = 6.0749.",
        ],
      },
      {
        h2: "Sample or population?",
        paragraphs: [
          "Use the sample version, shown here, when your numbers are part of a larger group. Dividing by n − 1 corrects for the fact that a sample usually shows too little spread. In Excel this is STDEV.S.",
          `If your list contains every member of the group, you need the population version, STDEV.P. Multiply the result by √((n − 1) ÷ n). For the sample data, 6.0749 × √(6 ÷ 7) = ${Math.sqrt(221.428571 / 7).toFixed(4)}.`,
        ],
      },
      {
        h2: "What the number tells you",
        paragraphs: ["The result has the same unit as your data. A small value means that the numbers are close to the mean. For data with a bell-shaped distribution, these shares are typical:"],
        table: { headers: ["Distance from the mean", "Share of values"], rows: [["Within 1 standard deviation", "About 68%"], ["Within 2 standard deviations", "About 95%"], ["Within 3 standard deviations", "About 99.7%"]] },
      },
    ],
    faqs: [
      { q: "What does a standard deviation of 0 mean?", a: "All the values are identical. The result can never be negative." },
      { q: "How do I compare the spread of two groups with different means?", a: `Divide each standard deviation by its mean to get the coefficient of variation. For the sample data, that is 6.0749 ÷ 20.2857 = ${((6.0749 / 20.2857) * 100).toFixed(1)}%.` },
    ],
  },
  "strip-html.html": {
    meta: { directAnswer: "Paste HTML and the tool returns only the readable text. Tags, scripts and styles are removed, and character codes become normal characters." },
    sections: [
      {
        h2: "What is kept and what is removed",
        table: { headers: ["In the HTML", "In the plain text"], rows: [["Paragraphs, headings, list items", "Text, each on a new line"], ["Line break tags", "A line break"], ["Bold, italic and link text", "The words only"], ["Link addresses", "Removed"], ["Images and their alt text", "Removed"], ["Scripts and styles", "Removed"], ["Codes for &, quotes and accents", "The real character"], ["Table cells", "Text separated by spaces"]] },
      },
      {
        h2: "When plain text is useful",
        list: [
          "Moving an article from an old site into a new editor without its old formatting.",
          "Counting the words of a page without counting its code.",
          "Writing the plain text version of a marketing email.",
          "Cleaning product descriptions before you import them into a spreadsheet.",
        ],
      },
      {
        h2: "Limits to know about",
        paragraphs: [
          "The tool reads the HTML you paste. It cannot open a web address, and it cannot see text that a page loads later with JavaScript. For such pages, copy the text from the browser window instead.",
          "Do not use the result as a security filter in your own software. To protect a site from harmful code in user comments, clean the input on your server with a tested library.",
        ],
      },
    ],
    faqs: [
      { q: "Can I keep the link addresses?", a: "Not with this tool. Use the page that extracts URLs on the same HTML first, and save that list next to the plain text." },
      { q: "Why are hidden menu items in my result?", a: "The tool does not apply page styles, so it cannot tell what is hidden on screen. Paste only the part of the HTML that you need, such as the article." },
    ],
  },
  "text-rewriter.html": {
    meta: { directAnswer: "The tool rewrites your text in a more formal or casual tone, or makes it shorter or longer. It uses the Rewriter API in desktop Chrome, and the text stays on your device." },
    sections: [
      {
        h2: "Which settings to choose",
        table: { headers: ["Goal", "Tone", "Length"], rows: [["Turn a chat message into a work email", "More formal", "As-is"], ["Cut a long paragraph", "As-is", "Shorter"], ["Make a stiff notice friendlier", "More casual", "As-is"], ["Expand short notes", "As-is", "Longer"]] },
        paragraphs: ["For the sample, Hey, can u send me the report asap? thx, a formal version should read like this: Could you please send me the report as soon as possible? Thank you. The exact words change from run to run."],
      },
      {
        h2: "Get a rewrite you can use",
        list: [
          "Change one setting at a time, so you can see its effect.",
          "Rewrite one or two paragraphs at once. Long text is more likely to lose details.",
          "Use Longer with care, because the model may add claims that you did not make.",
          "Compare names, numbers, dates and negative words such as not with your original.",
        ],
      },
      {
        h2: "If nothing happens",
        paragraphs: [
          "The Rewriter API is experimental. In desktop Chrome, enable chrome://flags/#rewriter-api and restart. Chrome then needs enough disk space for the model, and at least 22 GB must be free. Phones, Safari and Firefox are not supported.",
          "The tool asks for English input. Other languages may be refused or give weak results.",
        ],
      },
    ],
    faqs: [
      { q: "Will a rewrite avoid plagiarism?", a: "No. Changing the words of another person's text does not make the ideas yours. Name your source, and follow the rules of your school or publisher." },
      { q: "How is this different from the AI writer?", a: "The rewriter changes text that you already have. The AI writer creates new text from an instruction. Use the rewriter when the facts are already right." },
    ],
  },
  "time-card-calculator.html": {
    meta: { directAnswer: "Hours worked = clock-out time − clock-in time − unpaid break. From 9:00 AM to 5:30 PM with a 30-minute break is 8 hours." },
    sections: [
      {
        h2: "Minutes as decimal hours",
        paragraphs: ["Payroll uses decimal hours, and 7 hours 30 minutes is 7.50, not 7.30. The tool shows both forms. Multiply the decimal form by your hourly wage."],
        table: { headers: ["Minutes", "Decimal hours", "Minutes", "Decimal hours"], rows: [[5, 35], [10, 40], [15, 45], [20, 50], [30, 55]].map(([a, b]) => [String(a), (a / 60).toFixed(2), String(b), (b / 60).toFixed(2)]) },
      },
      {
        h2: "Night shifts and split shifts",
        list: [
          "<strong>Past midnight:</strong> enter the times as they are. If the clock-out time is earlier than the clock-in time, the tool adds 24 hours. From 10:00 PM to 6:15 AM with a 45-minute break is 7.50 hours.",
          "<strong>Split shift:</strong> calculate each part with a break of 0, then add the results.",
          "<strong>Several breaks:</strong> enter the total of all unpaid minutes.",
          "<strong>Paid breaks:</strong> do not subtract them.",
        ],
      },
      {
        h2: "Adding up a week",
        paragraphs: [
          "Calculate each day and add the decimal values. Five days of 8.25 hours are 41.25 hours. In the US, most hourly workers then have 1.25 hours of overtime at 1.5 times their normal rate.",
          "Some states, such as California, also count overtime by the day. The tool does not calculate pay or overtime.",
        ],
      },
    ],
    faqs: [
      { q: "My result differs from payroll by a few minutes. Why?", a: "Many employers round clock times, for example to the nearest 5 or 15 minutes. Ask which rule applies, and enter the rounded times to compare." },
      { q: "Is a lunch break always unpaid?", a: "Not always. Under US federal rules, a meal break of 30 minutes or more can be unpaid if you do no work during it. Short breaks of up to 20 minutes are normally paid. State law may add more rights." },
    ],
  },
  "uk-income-tax-calculator.html": {
    meta: { directAnswer: `On £52,000 a year in England, Wales or Northern Ireland, income tax for 2026/27 is £${f(ukTax(52000))}. National Insurance is not included.` },
    sections: [
      {
        h2: "How £52,000 is taxed",
        table: { headers: ["Band", "Income in the band", "Rate", "Tax"], rows: [["Personal allowance", "£12,570", "0%", "£0"], ["Basic rate, to £50,270", "£37,700", "20%", "£7,540"], ["Higher rate, to £125,140", "£1,730", "40%", "£692"], ["Additional rate, above £125,140", "£0", "45%", "£0"], ["Total", "£52,000", "", `£${f(ukTax(52000))}`]] },
        paragraphs: ["Crossing £50,270 does not raise the tax on the income below it. Only the £1,730 above the limit is taxed at 40%."],
      },
      {
        h2: "The 60% zone above £100,000",
        paragraphs: [
          "Above £100,000, you lose £1 of personal allowance for every £2 you earn. The allowance is gone at £125,140. Between those two points, each extra £100 costs £60 in income tax.",
          `Income of £100,000 is taxed at £${f(ukTax(100000))}, and £110,000 at £${f(ukTax(110000))}. A pension contribution that brings your income back to £100,000 avoids this effect.`,
        ],
      },
      {
        h2: "What to add or change",
        list: [
          "<strong>National Insurance:</strong> employees pay 8% between £12,570 and £50,270 and 2% above that.",
          "<strong>Scotland:</strong> earned income uses different bands and rates, so do not use this result.",
          "<strong>Student loan and pension:</strong> these come off your pay separately.",
          "<strong>Dividends and savings:</strong> they have their own rates and allowances.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my payslip show a different amount?", a: "Your tax code may not be 1257L, for example because of a company car or unpaid tax from an earlier year. PAYE also spreads the allowance over the year, so a bonus month looks high." },
      { q: "Which income should I enter?", a: "Enter yearly income before tax. If your pension is paid by salary sacrifice, enter the amount after the sacrifice, because that is the pay that is taxed." },
    ],
  },
  "uk-mortgage-calculator.html": {
    meta: { directAnswer: `A £320,000 repayment mortgage at 4.75% over 25 years costs about £${f(pmt(320000, 4.75, 25), 2)} a month. The total interest is about £${f(pmt(320000, 4.75, 25) * 300 - 320000)} if the rate never changes.` },
    sections: [
      {
        h2: "Term against total interest",
        paragraphs: ["A longer term lowers the monthly payment but adds a lot of interest. These figures are for £320,000 at 4.75%."],
        table: { headers: ["Term", "Monthly payment", "Total interest"], rows: [20, 25, 30, 35].map((y) => [`${y} years`, `£${f(pmt(320000, 4.75, y))}`, `£${f(pmt(320000, 4.75, y) * y * 12 - 320000)}`]) },
      },
      {
        h2: "Plan for the end of the fixed rate",
        paragraphs: [
          "Most UK mortgages have a fixed rate for two to five years and then move to the lender's standard variable rate, which is usually higher. The tool assumes one rate for the whole term.",
          `Test your budget with a higher rate. At 5.75%, the same loan costs £${f(pmt(320000, 5.75, 25))} a month, which is £${f(pmt(320000, 5.75, 25) - pmt(320000, 4.75, 25))} more. At 6.75%, it costs £${f(pmt(320000, 6.75, 25))}.`,
        ],
      },
      {
        h2: "What to enter",
        list: [
          "<strong>Loan amount:</strong> the property price less your deposit, plus any fee you add to the loan.",
          "<strong>Interest rate:</strong> the initial rate of the deal. The APRC in an offer also includes fees and later rates, so it does not give your first payment.",
          "<strong>Not included:</strong> stamp duty, legal costs, building insurance and service charges.",
        ],
      },
    ],
    faqs: [
      { q: "How do I calculate an interest-only mortgage?", a: `Multiply the loan by the rate and divide by 12. For the default loan, that is £${f((320000 * 0.0475) / 12, 2)} a month. You must still repay the full £320,000 at the end.` },
      { q: "Do overpayments help?", a: "Yes. They reduce the balance, so less interest is charged. Many fixed deals allow up to 10% of the balance each year without a charge. Check your own terms first." },
    ],
  },
  "user-agent.html": {
    meta: { directAnswer: "Your user agent is a line of text that your browser sends with each request. It names the browser, its version and the operating system. Yours is shown in the box above." },
    sections: [
      {
        h2: "Reading the parts",
        paragraphs: ["A Chrome user agent on Windows contains these pieces. Most of them are there only for compatibility with old websites."],
        table: { headers: ["Part", "Meaning"], rows: [["Mozilla/5.0", "A historic prefix that almost every browser sends"], ["Windows NT 10.0; Win64; x64", "Operating system and processor type"], ["AppleWebKit/537.36 (KHTML, like Gecko)", "Compatibility text for the page engine"], ["Chrome/ and a number", "The browser and its main version"], ["Safari/537.36", "More compatibility text, not the Safari browser"], ["Edg/ or OPR/", "Added by Edge and Opera"]] },
      },
      {
        h2: "Why some details look wrong",
        list: [
          "<strong>Windows 11 shows as Windows NT 10.0.</strong> Browsers did not change this value.",
          "<strong>macOS shows 10_15_7 on newer versions.</strong> The number was frozen because old sites failed with newer ones.",
          "<strong>Chrome shows zeros after the main version.</strong> This hides details that could help to track you.",
          "<strong>An iPad can look like a Mac.</strong> Safari on iPad asks for desktop sites by default.",
          "<strong>Platform says Win32 on 64-bit Windows.</strong> It is an old value kept for compatibility.",
        ],
      },
      {
        h2: "When you need it",
        paragraphs: [
          "Support teams ask for this text to reproduce a problem in the same browser. Copy the whole line, not only the version.",
          "If you build websites, do not use it to decide what a browser can do. The text is easy to change, so test for the feature itself.",
        ],
      },
    ],
    faqs: [
      { q: "Does the user agent identify me personally?", a: "Not alone, because many people send the same text. Together with screen size, language, fonts and IP address, it can help sites recognize a browser." },
      { q: "Can I change it?", a: "Yes. In Chrome, open the developer tools, then Network conditions, and clear the default setting. This lasts while the tools are open. Some sites may not work correctly with a changed value." },
    ],
  },
};
