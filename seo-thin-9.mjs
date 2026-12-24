/**
 * Guides for tool pages that carried ads with under 300 words of text.
 * Every figure is calculated here with the same formula and constants as the tool on the page.
 */
import { indiaTaxEngineJs } from "./india-tax-fy.mjs";

const f = (n, d = 0) => Number(n).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const inr = (n, d = 0) => `₹${Number(n).toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d })}`;

const win = {};
new Function("window", indiaTaxEngineJs())(win);
const IndiaTax = win.IndiaTax;

const bmr = (male, kg, cm, age) => 10 * kg + 6.25 * cm - 5 * age + (male ? 5 : -161);
const ACTIVITY = [["Sedentary", 1.2], ["Light exercise", 1.375], ["Moderate", 1.55], ["Very active", 1.725], ["Athlete", 1.9]];
const calBase = bmr(true, 72, 175, 30);

const marginOf = (cost, price) => ((price - cost) / price) * 100;

/** salary-calculator: PF on 40% basic, tax on the full CTC. ctc-to-in-hand also takes out employer PF. */
function simpleHand(ctc) {
  const pf = ctc * 0.4 * 0.12;
  const tax = IndiaTax.fromGross(ctc, "new", {}).total;
  return { pf, tax, month: (ctc - pf - tax) / 12 };
}
function stricterHand(ctc) {
  const pf = ctc * 0.4 * 0.12;
  const gross = ctc - pf;
  return (gross - pf - IndiaTax.fromGross(gross, "new", {}).total) / 12;
}

function ukPay(inc) {
  const pa = inc > 100000 ? Math.max(0, 12570 - (inc - 100000) / 2) : 12570;
  let rem = Math.max(0, inc - pa);
  let tax = 0;
  for (const [w, r] of [[37700, 0.2], [87440, 0.4], [Infinity, 0.45]]) {
    const s = Math.min(rem, w);
    tax += s * r;
    rem -= s;
  }
  const ni = Math.max(0, Math.min(inc, 50270) - 12570) * 0.08 + Math.max(0, inc - 50270) * 0.02;
  return { tax, ni, net: inc - tax - ni };
}
const ukKeep = (from, to) => ukPay(to).net - ukPay(from).net;

/** Last day of notice, counted as the tool does: the start date is day 1. */
function noticeEnd(y, m, d, days) {
  return new Date(Date.UTC(y, m - 1, d + days - 1)).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const IFSC = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const verdict = (re, s) => (re.test(s.trim().toUpperCase()) ? "Valid format" : "Invalid");

const metaTitle = "GST Calculator India — Add or Remove GST";
const waMsg = "Hi, is this available?";
const waLink = `https://wa.me/919876543210?text=${encodeURIComponent(waMsg)}`;

export const thinPageDepth9 = {
  "bmr-calculator.html": {
    sections: [
      {
        h2: "The formula, with the default numbers",
        paragraphs: [
          "The tool uses the Mifflin-St Jeor equation: 10 × weight in kg + 6.25 × height in cm − 5 × age. It then adds 5 for a man or subtracts 161 for a woman.",
          `For a man of 70 kg, 170 cm and 30 years, that is 700 + 1,062.5 − 150 + 5, or about ${f(bmr(true, 70, 170, 30))} kcal a day. For a woman with the same details it is about ${f(bmr(false, 70, 170, 30))} kcal. The gap is always 166 kcal.`,
        ],
        table: {
          headers: ["Age (70 kg, 170 cm)", "Man", "Woman"],
          rows: [20, 30, 40, 50, 60, 70].map((a) => [`${a}`, `${f(bmr(true, 70, 170, a))} kcal`, `${f(bmr(false, 70, 170, a))} kcal`]),
        },
      },
      {
        h2: "What changes the result",
        list: [
          "<strong>Weight:</strong> each kilogram adds or removes 10 kcal a day.",
          "<strong>Height:</strong> each centimetre adds 6.25 kcal. Height in feet must be changed to centimetres first.",
          "<strong>Age:</strong> each year takes away 5 kcal, so ten years make a difference of 50 kcal.",
        ],
      },
      {
        h2: "BMR is not your daily calorie need",
        paragraphs: [
          'BMR is the energy your body uses at complete rest. Walking, work and exercise come on top. For a full day, use the <a href="/calorie-calculator/">calorie calculator</a>, which multiplies BMR by an activity factor.',
          "The formula does not know how much of your weight is muscle, so it can be too low for very muscular people. It was made for adults. Do not use it for children or during pregnancy.",
        ],
      },
    ],
    faqs: [
      { q: "Why do two BMR calculators give different numbers?", a: "They may use different equations, such as Harris-Benedict or Katch-McArdle. This page uses Mifflin-St Jeor. Compare results only when the equation is the same." },
      { q: "Does losing weight lower my BMR?", a: "Yes. In this formula, losing 5 kg lowers BMR by 50 kcal a day. Calculate it again after a large change in weight." },
    ],
  },

  "border-radius-generator.html": {
    sections: [
      {
        h2: "Common shapes and the values to enter",
        table: {
          headers: ["Shape", "Element size", "Radius to enter"],
          rows: [
            ["Slightly soft button", "120 × 40 px", "4 to 8 px on every corner"],
            ["Pill button", "120 × 40 px", "20 px, half of the height"],
            ["Circle", "80 × 80 px", "40 px, half of the side"],
            ["Tab with a flat bottom", "Any", "8 px on the top corners, 0 on the bottom corners"],
            ["Chat bubble", "Any", "16 px on three corners, 4 px on the corner next to the sender"],
          ],
        },
      },
      {
        h2: "Rounding a box inside another box",
        paragraphs: [
          "If a card and the image inside it have the same radius, the inner corner looks too round. Subtract the padding: inner radius = outer radius − padding. A card with a 20 px radius and 8 px padding needs a 12 px radius on the image.",
          "An image can also cover the rounded corners of its parent. Add <code>overflow: hidden</code> to the parent, or give the image its own radius.",
        ],
      },
      {
        h2: "What happens when the radius is too large",
        paragraphs: [
          "Two corners on one side cannot use more space than the side has. The browser then makes all corners smaller by the same ratio. This is why 999 px on a 40 px high button still gives a clean pill.",
          'The tool writes pixel values only and treats negative numbers as zero. It does not make percentages or ellipses with a slash. To add depth, copy a shadow from the <a href="/box-shadow-generator/">box shadow generator</a>.',
        ],
      },
    ],
    faqs: [
      { q: "Should I use 50% or pixels for a circle?", a: "On a square element, 50% always gives a circle, even if the size changes. On a rectangle, 50% gives an oval, and a large pixel value gives a pill." },
      { q: "Can I write one value when all corners are equal?", a: "Yes. The rule border-radius: 12px 12px 12px 12px means the same as border-radius: 12px. You can shorten the copied line." },
    ],
  },

  "calorie-calculator.html": {
    sections: [
      {
        h2: "How activity changes the answer",
        paragraphs: [
          `The tool finds your BMR with the Mifflin-St Jeor equation and multiplies it by an activity factor. A man of 72 kg, 175 cm and 30 years has a BMR of about ${f(calBase)} kcal. His need for a full day depends on how much he moves.`,
        ],
        table: { headers: ["Activity setting", "Multiplier", "Calories a day"], rows: ACTIVITY.map(([n, m]) => [n, `${m}`, f(calBase * m)]) },
      },
      {
        h2: "Choosing the right setting",
        list: [
          "<strong>Sedentary:</strong> desk work and little walking.",
          "<strong>Light:</strong> easy exercise on a few days a week.",
          "<strong>Moderate:</strong> proper training on about half of the days.",
          "<strong>Very active or athlete:</strong> hard training on most days, or heavy physical work.",
        ],
        paragraphs: [
          `Most errors come from this choice. In the example, one step from light to moderate adds ${f(calBase * 1.55 - calBase * 1.375)} kcal. If you are between two settings, take the lower one and check your weight after two or three weeks.`,
        ],
      },
      {
        h2: "Using the number",
        paragraphs: [
          'The result keeps your weight about the same. To lose weight, continue with the <a href="/calorie-deficit-calculator/">calorie deficit calculator</a>. To divide the calories into protein, carbohydrate and fat, use the <a href="/macro-calculator/">macro calculator</a>.',
          "Do not add exercise calories again. The activity factor already includes them. The formula is for adults and does not cover pregnancy, breastfeeding or illness.",
        ],
      },
    ],
    faqs: [
      { q: "Is this the same as TDEE?", a: "Yes. TDEE means total daily energy expenditure. It is BMR multiplied by an activity factor, which is what this page shows." },
      { q: "My weight changes although I eat this amount. Why?", a: "The result is an average for people with your details, and food records often miss oil, drinks and snacks. Trust the trend on your scale over several weeks and adjust by 100 to 200 kcal." },
    ],
  },

  "dpi-calculator.html": {
    sections: [
      {
        h2: "Pixels needed for common print sizes",
        paragraphs: ["Multiply each side in inches by the DPI. One inch is 25.4 mm."],
        table: {
          headers: ["Print size", "At 150 DPI", "At 300 DPI"],
          rows: [["Passport photo 35 × 45 mm", 35 / 25.4, 45 / 25.4], ["2 × 2 inch photo", 2, 2], ["4 × 6 inch photo", 4, 6], ["8 × 10 inch photo", 8, 10], ["A4, 210 × 297 mm", 210 / 25.4, 297 / 25.4], ["A3, 297 × 420 mm", 297 / 25.4, 420 / 25.4]].map(([n, w, h]) => [n, `${Math.round(w * 150)} × ${Math.round(h * 150)}`, `${Math.round(w * 300)} × ${Math.round(h * 300)}`]),
        },
      },
      {
        h2: "How large can I print my photo?",
        paragraphs: [
          `A 12-megapixel phone photo is often 4000 × 3000 pixels. At 300 DPI it prints up to ${f(4000 / 300, 1)} × ${f(3000 / 300, 1)} inches. At 150 DPI, which is enough for a poster seen from a distance, it prints up to ${f(4000 / 150, 1)} × ${f(3000 / 150, 1)} inches.`,
        ],
      },
      {
        h2: "Mistakes to avoid",
        list: [
          "<strong>Changing only the DPI tag:</strong> a photo editor can change 72 to 300 without adding pixels. The print does not become sharper.",
          "<strong>Enlarging a small file:</strong> new pixels are guessed, so the picture stays soft. Scan or photograph again if you can.",
          "<strong>Mixing cm and inches:</strong> the width box needs inches. Divide centimetres by 2.54 first.",
        ],
        paragraphs: ['This tool calculates the width only and does not change a file. Do the same sum for the height, or change the picture with the <a href="/image-resizer/">image resizer</a>.'],
      },
    ],
    faqs: [
      { q: "A form asks for 200 DPI and a size in cm. How many pixels is that?", a: `Divide the centimetres by 2.54 and multiply by 200. A width of 3.5 cm is ${Math.round((3.5 / 2.54) * 200)} pixels and a height of 4.5 cm is ${Math.round((4.5 / 2.54) * 200)} pixels.` },
      { q: "Does DPI matter for a website?", a: "No. A browser uses the pixel size and ignores the DPI value in the file. Only the width and height in pixels matter on a screen." },
    ],
  },

  "ifsc-format.html": {
    sections: [
      {
        h2: "Codes that pass and fail",
        paragraphs: ["These made-up codes show what the checker looks at. Small letters are changed to capitals first."],
        table: {
          headers: ["Code typed", "Result", "Reason"],
          rows: [
            ["sbin0001234", verdict(IFSC, "sbin0001234"), "Four letters, a zero and six characters"],
            ["SBINO001234", verdict(IFSC, "SBINO001234"), "The fifth character is the letter O, not a zero"],
            ["SBIN001234", verdict(IFSC, "SBIN001234"), "Only 10 characters"],
            ["SBI00001234", verdict(IFSC, "SBI00001234"), "The fourth character is a digit"],
            ["SBIN 0001234", verdict(IFSC, "SBIN 0001234"), "There is a space inside the code"],
          ],
        },
      },
      {
        h2: "Before you send money",
        list: [
          "Copy the code from the passbook, a cheque or the bank's app. Do not type it from memory.",
          "Read the account number twice. A correct IFSC does not protect you from a wrong account number.",
          "Check the branch name that your bank app shows after you enter the code.",
          "For a large payment, send a small amount first and ask the receiver to confirm it.",
        ],
      },
      {
        h2: "This checker or the IFSC validator",
        paragraphs: [
          'Both pages test the same pattern. This one gives a quick yes or no. The <a href="/ifsc-validator/">IFSC validator</a> also removes spaces, separates the bank code from the branch part and lists the codes of common banks. Neither page looks up the branch.',
        ],
      },
    ],
    faqs: [
      { q: "Can two branches have the same IFSC?", a: "No. Each code points to one branch. Some banks use the code of one main branch for many online accounts, so your code may not match the branch near you." },
      { q: "I used an old IFSC after a bank merger. What should I do?", a: "Ask your bank what happened to the payment. It may be returned or passed to the new branch. Then update the saved payee with the new code." },
    ],
  },

  "image-converter.html": {
    sections: [
      {
        h2: "Which format should you choose?",
        table: {
          headers: ["Format", "Good for", "Transparency", "Quality slider"],
          rows: [
            ["JPEG", "Photos, forms and email", "No, it becomes white", "Yes"],
            ["PNG", "Logos, screenshots and text", "Yes", "No, nothing is lost"],
            ["WebP", "Pictures on websites", "Yes", "Yes"],
            ["AVIF", "Small photos on modern websites", "Yes", "Yes, but few browsers can create it"],
          ],
        },
      },
      {
        h2: "What does not survive the conversion",
        list: [
          "<strong>Animation:</strong> an animated GIF or WebP becomes one still picture.",
          "<strong>Photo details:</strong> the camera model, date and GPS location are not copied. This is useful before you share a picture in public.",
          "<strong>Lost quality:</strong> changing a JPEG to PNG makes a larger file, but it cannot bring back detail that the JPEG already lost.",
        ],
        paragraphs: ["The width and height stay the same. Only the format and the quality change."],
      },
      {
        h2: "If the new file is larger",
        paragraphs: [
          'A photo saved as PNG is often several times larger than the JPEG. Choose JPEG or WebP and lower the quality to about 80%. If a form has a strict limit, use the tool to <a href="/reduce-image-size-in-kb/">reduce an image to a size in KB</a>. For smaller dimensions, use the <a href="/image-resizer/">image resizer</a>.',
          "The page can only open formats that your browser can show. If an iPhone HEIC photo does not load, export it as JPEG from the Photos app first.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert many images at the same time?", a: "No. The tool converts one file at a time. Choose the next file after the download." },
      { q: "What does 92% quality mean?", a: "It is a setting for the encoder, not a share of the original. At 92%, changes in a photo are hard to see. Below about 60%, blocks and halos appear around edges and text." },
      { q: "Can I just rename .webp to .jpg?", a: "No. The name changes, but the data inside stays WebP. Some programs and upload forms will refuse the file. Convert it instead." },
    ],
  },

  "kenya-vat-calculator.html": {
    sections: [
      {
        h2: "VAT at 16% on common amounts",
        paragraphs: ["VAT in Kenya is 16%. To add it, multiply by 1.16. To take it out of a price that includes VAT, divide by 1.16. Do not subtract 16%, because the tax was not calculated on the full price."],
        table: {
          headers: ["Amount (KES)", "VAT if the amount excludes VAT", "Total", "VAT inside if the amount includes it"],
          rows: [500, 1000, 5000, 10000, 50000, 116000].map((a) => [f(a), f(a * 0.16, 2), f(a * 1.16, 2), f(a - a / 1.16, 2)]),
        },
      },
      {
        h2: "Zero-rated is not the same as exempt",
        paragraphs: [
          "Both add no VAT to the price, but the seller is treated differently. A seller of zero-rated goods can normally claim back the VAT paid on purchases. A seller of exempt goods normally cannot, so that VAT becomes a cost.",
          "The calculator uses 16% only. If an invoice mixes taxed, zero-rated and exempt items, calculate each group alone. The lists change with the yearly Finance Act, so check your item with KRA.",
        ],
      },
      {
        h2: "Who has to charge VAT",
        paragraphs: [
          "A business must register when its taxable sales reach, or are expected to reach, KES 5 million in 12 months. A smaller business may ask to register. In 2026 KRA proposed to remove this limit, so check the current rule before you decide.",
          "If a seller is not registered, the price should not show VAT as a separate line.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find 16% VAT inside KES 1,000?", a: `Divide 1,000 by 1.16. The price before VAT is KES ${f(1000 / 1.16, 2)} and the VAT is KES ${f(1000 - 1000 / 1.16, 2)}.` },
      { q: "Why does my receipt differ by a few cents?", a: "A shop can round the tax on each item, while this tool rounds once at the end. Use the VAT amount printed on the tax invoice for your records." },
    ],
  },

  "margin-calculator.html": {
    sections: [
      {
        h2: "Reading the default example",
        paragraphs: [
          `An item costs 40 and sells for 79.99. The profit is 39.99. Divided by the price, the margin is ${f(marginOf(40, 79.99), 2)}%. Divided by the cost, the markup is ${f((39.99 / 40) * 100, 2)}%. It is the same profit, measured against two different numbers.`,
        ],
      },
      {
        h2: "What a price cut really costs",
        paragraphs: ["A lower price takes its full amount from your profit. The table shows how many more units you must sell to earn the same total profit, starting from a cost of 60 and a price of 100."],
        table: {
          headers: ["New price", "Margin", "Profit per unit", "Extra units needed"],
          rows: [100, 95, 90, 85, 80, 75].map((p) => [f(p), `${f(marginOf(60, p), 1)}%`, f(p - 60), p === 100 ? "None" : `${f((40 / (p - 60) - 1) * 100)}%`]),
        },
      },
      {
        h2: "When your supplier raises the cost",
        paragraphs: [
          `Suppose the cost goes from 60 to 66 and the price stays at 100. The margin falls from 40% to ${f(marginOf(66, 100))}%. To keep a 40% margin, divide the new cost by 0.6. The new price is ${f(66 / 0.6, 2)}. Adding only the extra 6 gives 106 and a margin of ${f(marginOf(66, 106), 1)}%.`,
          'If you know the cost and want to add a percentage, use the <a href="/markup-calculator/">markup calculator</a>. The <a href="/profit-margin/">profit margin page</a> has a table of the markup you need for each target margin. To include rent and other fixed costs, use the <a href="/break-even-calculator/">break-even calculator</a>.',
        ],
      },
    ],
    faqs: [
      { q: "Should I include tax in the selling price?", a: "No. Use the price without sales tax, VAT or GST. You pass that money to the tax office, so it is not part of your margin." },
      { q: "Can I average the margins of two products?", a: "Only if both have the same sales value. Otherwise add all the profits and divide by all the sales. A 50% margin on 100 and a 10% margin on 900 together make 14%, not 30%." },
    ],
  },

  "meta-length-checker.html": {
    sections: [
      {
        h2: "Reading the result",
        paragraphs: [
          `The sample title, “${metaTitle}”, has ${metaTitle.length} characters. The tool calls it short because its range is 50 to 60. That is not an error. A clear title of 40 characters is better than one filled with extra words.`,
        ],
        table: {
          headers: ["Text", "Short", "In range", "Long"],
          rows: [["Title", "Under 50", "50 to 60", "Over 60"], ["Description", "Under 120", "120 to 160", "Over 160"]],
        },
      },
      {
        h2: "How to shorten a long title",
        list: [
          "Put the main subject first, so that it stays visible if the end is cut.",
          "Remove words such as “best”, “complete” and “ultimate” if they add no fact.",
          "Move the brand name to the end. It is the part you can lose most easily.",
          "Use a number or a year only when the page really contains it.",
        ],
        paragraphs: [
          "Example: “The Complete Guide to Calculating the GST on Any Invoice in India” has 65 characters. “How to Calculate GST on an Invoice in India” has 43 and says the same thing.",
        ],
      },
      {
        h2: "What the count includes",
        paragraphs: [
          "Spaces and punctuation count. Spaces at the start and end are removed. Most emoji count as two characters or more. Google cuts text by its width on the screen, so capital letters use up the space faster.",
          'The <a href="/meta-description-checker/">meta description checker</a> counts as you type and accepts titles from 30 characters. To see how the lines look in a result, open the <a href="/serp-snippet-preview/">SERP preview</a>.',
        ],
      },
    ],
    faqs: [
      { q: "Does a title of the right length rank higher?", a: "No. Length only affects how much of the title people can read. The words, and whether the page answers the search, matter more." },
      { q: "What if I leave the description empty?", a: "Google takes a piece of text from the page. That can work well for long articles. For your most important pages, write the description yourself." },
    ],
  },

  "notice-period-calculator.html": {
    sections: [
      {
        h2: "Last day for common notice periods",
        paragraphs: ["The examples start on two different dates. The resignation date is counted as day 1, as in the tool."],
        table: {
          headers: ["Notice", "From 15 January 2027", "From 1 April 2027"],
          rows: [15, 30, 45, 60, 90].map((d) => [`${d} days`, noticeEnd(2027, 1, 15, d), noticeEnd(2027, 4, 1, d)]),
        },
      },
      {
        h2: "Days and months are different",
        paragraphs: [
          `Read the exact words in your appointment letter. From 1 April 2027, a notice of 90 days ends on ${noticeEnd(2027, 4, 1, 90)}. A notice of three months would normally end on 30 June 2027. The tool counts days only, so do not change months into 30 days each without asking HR.`,
        ],
      },
      {
        h2: "Things that can move the date",
        list: [
          "<strong>Start of the count:</strong> some employers start on the day after you resign, or on the day your manager accepts it.",
          "<strong>Leave:</strong> many companies extend the notice if you take leave during it. Check the policy.",
          "<strong>Buyout:</strong> if both sides agree, you may leave early and pay for the missing days. Ask if the amount is based on basic or gross pay.",
          "<strong>Early release:</strong> get the new last day in writing before you give it to your next employer.",
        ],
        paragraphs: ['To count only weekdays, use the <a href="/business-days-calculator/">business days calculator</a>. For the leave you did not use, see the <a href="/leave-encashment-calculator/">leave encashment calculator</a>.'],
      },
    ],
    faqs: [
      { q: "What if the last day is a Sunday or a holiday?", a: "The tool does not move the date. Many companies treat the last working day before it as your final day in the office. Ask HR which date will be on your relieving letter." },
      { q: "Is the date of the email or of the meeting my resignation date?", a: "Use the date on the written resignation, because it is the easiest to prove. If HR records a different date in its system, ask for it to be corrected early." },
    ],
  },

  "online-notepad.html": {
    sections: [
      {
        h2: "What happens to your note",
        table: {
          headers: ["Situation", "Is the note still there?"],
          rows: [
            ["You reload the page or restart the computer", "Yes, in the same browser"],
            ["You open the page in a second tab", "Yes, and both tabs show the same note"],
            ["You use another browser or phone", "No, each browser has its own note"],
            ["You wrote it in a private window", "No, it is lost when all private windows close"],
            ["You clear the site data of the browser", "No, it cannot be recovered"],
          ],
        },
      },
      {
        h2: "One note, plain text",
        paragraphs: [
          "The notepad holds one note. If you want to start a new one, first press Download .txt. The file gets a name with the date, such as note-2027-01-15.txt. Then press Clear note. The tool asks before it deletes anything.",
          "Bold text, colours, pictures and tables are not kept. Text that you paste loses its format. This is useful when you want to clean text from a website or a PDF before you put it in an email.",
        ],
      },
      {
        h2: "Good uses, and one bad one",
        paragraphs: [
          'It works well for call notes, a shopping list, a draft reply or text that you move between two programs. For the length of an article, the <a href="/word-counter/">word counter</a> gives more detail. To see what changed between two versions, use <a href="/text-diff/">text diff</a>.',
          "Do not keep passwords or card numbers here. Anyone who uses the same browser on your computer can open the page and read the note.",
        ],
      },
    ],
    faqs: [
      { q: "Can I open a .txt file in the notepad?", a: "There is no open button. Open the file in any text program, copy the text and paste it here." },
      { q: "How much text can I store?", a: "Browsers usually allow about 5 MB for each site, which is far more than a long book chapter. If the space is full or blocked, the page shows that it could not save." },
      { q: "Does it work without an internet connection?", a: "You can continue to write if the connection drops while the page is open. You need a connection to open the page again." },
    ],
  },

  "pag-ibig-contribution-calculator.html": {
    sections: [
      {
        h2: "Monthly share by salary",
        paragraphs: ["Your share is 2% of your pay, but only the first ₱10,000 counts. From ₱10,000 upward, everybody pays the same ₱200."],
        table: {
          headers: ["Monthly pay", "Pay that counts", "Your share", "Employer share", "Total"],
          rows: [5000, 8000, 10000, 20000, 50000].map((s) => {
            const b = Math.min(s, 10000);
            return [`₱${f(s)}`, `₱${f(b)}`, `₱${f(b * 0.02)}`, `₱${f(b * 0.02)}`, `₱${f(b * 0.04)}`];
          }),
        },
      },
      {
        h2: "Why older tables show ₱100",
        paragraphs: [
          "The limit was ₱5,000 until January 2024, so the highest share was ₱100. Pag-IBIG Circular No. 460 raised the limit to ₱10,000 from February 2024. If your payslip still shows ₱100 and you earn ₱10,000 or more, ask payroll about it.",
          "The lower 1% rate is only for workers who earn ₱1,500 a month or less. The official table still sets the employer share at 2% for them.",
        ],
      },
      {
        h2: "Over a year, and other savings",
        paragraphs: [
          `At the maximum, you pay ₱${f(200 * 12)} a year and your employer adds ₱${f(200 * 12)}. The money is your savings in the fund. It is not a tax. MP2 is a separate, voluntary savings program, and the calculator does not include it or any dividends.`,
          'To see your full deductions, add the results from the <a href="/sss-contribution-calculator/">SSS</a> and <a href="/philhealth-contribution-calculator/">PhilHealth</a> pages, or use the <a href="/philippines-salary-calculator/">Philippines salary calculator</a> for net pay.',
        ],
      },
    ],
    faqs: [
      { q: "Is the ₱200 for each payday or each month?", a: "It is for each month. A company that pays twice a month may take ₱100 from each payday or the full ₱200 from one of them." },
      { q: "I have two employers. Do both deduct Pag-IBIG?", a: "Each employer normally calculates the share on the salary it pays you. Give both the same Pag-IBIG number, so that all payments go to one record." },
    ],
  },

  "pan-format.html": {
    sections: [
      {
        h2: "Examples that pass and fail",
        paragraphs: ["All of these are samples, not real numbers. The checker changes small letters to capitals before it tests them."],
        table: {
          headers: ["Text typed", "Result", "Reason"],
          rows: [
            ["aaapl1234c", verdict(PAN, "aaapl1234c"), "Five letters, four digits and one letter"],
            ["ABCDE1234F", verdict(PAN, "ABCDE1234F"), "The pattern is right, but D is not a real holder type"],
            ["AAAPL12345", verdict(PAN, "AAAPL12345"), "The last character must be a letter"],
            ["AAAPLI234C", verdict(PAN, "AAAPLI234C"), "The letter I was typed in place of the digit 1"],
            ["AAAPL 1234C", verdict(PAN, "AAAPL 1234C"), "There is a space inside the number"],
          ],
        },
      },
      {
        h2: "Your PAN inside a GSTIN",
        paragraphs: [
          'A GSTIN has 15 characters, and characters 3 to 12 are the PAN of the business. If a supplier gives you both numbers, compare them. If they do not match, ask before you pay. You can test the longer number with the <a href="/gstin-validator/">GSTIN validator</a>.',
        ],
      },
      {
        h2: "This page or the PAN validator",
        paragraphs: [
          'This page gives a simple yes or no. The <a href="/pan-card-validator/">PAN validator</a> uses the same pattern, removes spaces and explains the fourth letter, for example P for a person or C for a company. Use it when you want to know who holds the number.',
          "Neither tool contacts the Income Tax Department. To confirm a real PAN, use the verification service on the official e-filing portal.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to type my PAN here?", a: "The check runs in your browser, and the number is not sent to us. On a shared computer, close the page when you finish." },
      { q: "Which character shows my surname?", a: "The fifth one. For a person it is the first letter of the surname. For a company, firm or trust it is the first letter of its name." },
    ],
  },

  "philhealth-contribution-calculator.html": {
    sections: [
      {
        h2: "Contribution by monthly salary",
        paragraphs: ["The premium is 5% of your basic salary. You and your employer pay half each."],
        table: {
          headers: ["Basic salary", "Salary used", "Your half", "Employer half", "Total"],
          rows: [8000, 10000, 20000, 30000, 50000, 100000, 150000].map((s) => {
            const b = Math.min(100000, Math.max(10000, s));
            return [`₱${f(s)}`, `₱${f(b)}`, `₱${f(b * 0.025)}`, `₱${f(b * 0.025)}`, `₱${f(b * 0.05)}`];
          }),
        },
      },
      {
        h2: "The floor and the ceiling",
        paragraphs: [
          "If you earn less than ₱10,000, the premium is still calculated on ₱10,000. The total is ₱500, and your half is ₱250. If you earn more than ₱100,000, the calculation stops there. The total is ₱5,000, and your half is ₱2,500.",
          "Between these limits, each extra ₱1,000 of basic salary adds ₱25 to your share.",
        ],
      },
      {
        h2: "Common mistakes",
        list: [
          "<strong>Using gross pay:</strong> enter the basic salary, without overtime and allowances.",
          "<strong>Using pay for half a month:</strong> if you are paid twice a month, add both basic amounts first.",
          "<strong>Halving it when you pay alone:</strong> self-employed members have no employer to share with. The Total 5% line is the one to look at.",
        ],
        paragraphs: ['For the other deductions, open the <a href="/sss-contribution-calculator/">SSS</a> and <a href="/pag-ibig-contribution-calculator/">Pag-IBIG</a> calculators. The <a href="/bir-withholding-tax-calculator/">BIR withholding tax calculator</a> then works on the pay that remains.'],
      },
    ],
    faqs: [
      { q: "Did the rate go up in 2026?", a: "No. It stayed at 5%, with the same ₱10,000 floor and ₱100,000 ceiling as in 2025." },
      { q: "Does PhilHealth lower my income tax?", a: "Yes. Your mandatory share is taken off your pay before withholding tax is calculated, so your taxable pay is lower." },
    ],
  },

  "regex-builder.html": {
    sections: [
      {
        h2: "What the presets really accept",
        paragraphs: ["The presets find text that looks right. They do not prove that it is right."],
        table: {
          headers: ["Preset", "Also matches", "Why"],
          rows: [
            ["IPv4 address", "999.999.999.999", "It checks one to three digits, not the limit of 255"],
            ["Date YYYY-MM-DD", "2026-99-99", "It checks digits, not real months or days"],
            ["Phone", "2026-03-15", "It accepts any 10 to 18 digits, spaces and hyphens"],
            ["Email address", "name@site.invalid", "It checks the shape, not whether the mailbox exists"],
          ],
        },
      },
      {
        h2: "Finding text or checking a whole field",
        paragraphs: [
          "Without anchors, a pattern can match a part of the text. The username preset finds a match inside “hello world!”, although the full text is not a valid username. To check a form field, put <code>^</code> at the start and <code>$</code> at the end.",
          "The chips add their part to the end of the pattern. For <code>^</code>, clear the box first or type it at the beginning.",
        ],
      },
      {
        h2: "Small changes that fix most patterns",
        list: [
          "<strong>Escape the dot:</strong> <code>.</code> means any character. Write <code>\\.</code> for a real dot. The Add literal button does this for you.",
          "<strong>Use a lazy match:</strong> <code>&lt;.+&gt;</code> takes everything up to the last bracket. <code>&lt;.+?&gt;</code> stops at the first one.",
          "<strong>Use the m flag for lines:</strong> then <code>^</code> and <code>$</code> work on each line, not only on the full text.",
        ],
        paragraphs: ['When the pattern is finished, try it on longer text in the <a href="/regex-tester/">regex tester</a>.'],
      },
    ],
    faqs: [
      { q: "Will the pattern work in Python or PHP?", a: "Simple patterns usually do. The page uses the JavaScript engine of your browser. Named groups, lookbehind and flags can be written differently in other languages, so test there too." },
      { q: "Why does the copied pattern fail inside a string?", a: "In many languages a backslash in a string must be doubled, so \\d becomes \\\\d. In JavaScript, a pattern between two slashes does not need this." },
    ],
  },

  "reverse-gst-calculator.html": {
    sections: [
      {
        h2: "GST inside a price of ₹999",
        paragraphs: ["Divide the price by 1 plus the rate. The rest is GST."],
        table: {
          headers: ["Rate", "Divide by", "Taxable value", "GST inside", "GST as a share of the price"],
          rows: [3, 5, 18, 40].map((r) => {
            const base = 999 / (1 + r / 100);
            return [`${r}%`, f(1 + r / 100, 2), inr(base, 2), inr(999 - base, 2), `${f((r / (100 + r)) * 100, 2)}%`];
          }),
        },
      },
      {
        h2: "The common mistake",
        paragraphs: [
          `Many people take 18% of the full price. For ₹1,180 that gives ${inr(1180 * 0.18, 2)}, but the GST is only ₹180. The tax was added to the lower taxable value, not to the final price. At 18%, GST is about 15.25% of what the customer pays.`,
        ],
      },
      {
        h2: "Reverse GST is not reverse charge",
        paragraphs: [
          "Reverse GST is only a calculation that works backwards from the final price. Reverse charge is a rule under which the buyer, not the seller, pays the GST to the government. This tool does not handle reverse charge.",
          'The <a href="/gst-inclusive-calculator/">GST inclusive calculator</a> uses the same formula and shows the three amounts in separate boxes. To add GST to a price, use the <a href="/gst-calculator/">GST calculator</a>. If you do not know the rate, look in the <a href="/hsn-gst-rate-finder/">HSN GST rate finder</a>.',
        ],
      },
      {
        h2: "Putting it on an invoice",
        paragraphs: ["For a sale inside one state, divide the GST into two equal parts, CGST and SGST. ₹180 becomes ₹90 and ₹90. For a sale to another state, show the full ₹180 as IGST."],
      },
    ],
    faqs: [
      { q: "Does the MRP on a packet include GST?", a: "Yes. The maximum retail price includes all taxes, so a shop cannot add GST on top of it. Use this tool to see the tax part." },
      { q: "When do I need the old 12% and 28% rates?", a: "Use them for older bills. Most goods and services moved to other rates on 22 September 2025, so the date of the invoice decides which rate is right." },
    ],
  },

  "salary-calculator.html": {
    sections: [
      {
        h2: "Estimated monthly pay by CTC",
        paragraphs: ["Basic pay is taken as 40% of CTC, your PF is 12% of basic, and tax follows the new regime for FY 2026–27."],
        table: {
          headers: ["CTC a year", "Your PF a year", "Income tax a year", "This estimate, monthly", "CTC to in-hand page, monthly"],
          rows: [600000, 900000, 1200000, 1500000, 2000000, 3000000].map((c) => {
            const s = simpleHand(c);
            return [`₹${c / 100000} lakh`, inr(s.pf), inr(s.tax), inr(s.month), inr(stricterHand(c))];
          }),
        },
      },
      {
        h2: "Why the two pages differ",
        paragraphs: [
          'This page removes only your own PF and income tax. It treats the full CTC as salary. The <a href="/ctc-to-in-hand-calculator/">CTC to in-hand calculator</a> also removes the PF that your employer pays, because that money is usually part of the CTC but never reaches your bank account.',
          "If your offer letter lists employer PF inside the CTC, trust the lower number. If the letter shows a gross salary without employer PF, this page is closer.",
        ],
      },
      {
        h2: "What is not included",
        list: [
          "<strong>Professional tax:</strong> some states deduct it every month.",
          "<strong>Variable pay and bonus:</strong> take them out of the CTC first, because they are not paid monthly.",
          "<strong>Gratuity and insurance:</strong> these can be part of the CTC, but you do not receive them as cash each month.",
          "<strong>PF limit:</strong> some employers calculate PF only up to the legal wage limit, not on the full basic pay. Your deduction is then lower and your monthly pay is higher.",
        ],
        paragraphs: ['To compare the old and new tax regimes with HRA and 80C, use the <a href="/salary-breakup-calculator/">salary breakup calculator</a>.'],
      },
    ],
    faqs: [
      { q: "What can I enter if I have no PF deduction?", a: "Enter 0 in the PF box. The monthly result then shows your pay after income tax only." },
      { q: "Why is there no tax on ₹12 lakh?", a: "In the new regime, the ₹75,000 standard deduction brings the taxable income to ₹11.25 lakh. The rebate removes the tax up to ₹12 lakh of taxable income." },
    ],
  },

  "sales-tax-calculator.html": {
    sections: [
      {
        h2: "State rates and average combined rates",
        paragraphs: ["Add US sales tax to a price, or see how much tax is due. The state rate is only one part, because counties and cities often add their own. The rates below are those of 1 July 2026 from the Tax Foundation."],
        table: {
          headers: ["State", "State rate", "Average with local tax", "Tax on $100 at the average"],
          rows: [["California", 7.25, 9.03], ["Texas", 6.25, 8.2], ["Florida", 6, 6.98], ["New York", 4, 8.54], ["Illinois", 6.25, 8.98], ["Pennsylvania", 6, 6.34], ["Washington", 6.5, 9.57], ["Ohio", 5.75, 7.29], ["Tennessee", 7, 9.61], ["Oregon", 0, 0]].map(([s, a, b]) => [s, `${f(a, 2)}%`, `${f(b, 2)}%`, `$${f(b, 2)}`]),
        },
      },
      {
        h2: "Which rate to enter",
        paragraphs: [
          "Use the full combined rate for the address, not the state rate. For an online order, this is normally the delivery address. A ZIP code can contain more than one tax area, so check the lookup page of the state tax department when the amount matters.",
          "Alaska, Delaware, Montana, New Hampshire and Oregon have no state sales tax. Some places in Alaska charge a local one.",
        ],
      },
      {
        h2: "What to leave out of the subtotal",
        list: [
          "<strong>Exempt items:</strong> many states do not tax groceries or prescription medicine, or tax them at a lower rate.",
          "<strong>Store discounts:</strong> take them off first. Tax is normally calculated on the reduced price.",
          "<strong>Shipping:</strong> some states tax it and others do not.",
        ],
        paragraphs: ['If you only have the final total, use the <a href="/reverse-sales-tax-calculator/">reverse sales tax calculator</a>. For a restaurant bill, add the tip with the <a href="/tip-calculator/">tip calculator</a>.'],
      },
    ],
    faqs: [
      { q: "Is sales tax the same as VAT?", a: "No. US sales tax is added once, at the sale to the final customer, and price tags usually do not include it. VAT is collected at each step and is normally included in shop prices." },
      { q: "How much is 8.25% tax on $100?", a: "It is $8.25, so the total is $108.25. For any amount, multiply the subtotal by 1.0825." },
    ],
  },

  "uk-take-home-pay-calculator.html": {
    sections: [
      {
        h2: "Take-home pay by salary",
        paragraphs: ["See what is left of a UK salary after income tax and National Insurance. We use the 2026–27 bands for England, Wales and Northern Ireland, and National Insurance at 8%, then 2% above £50,270."],
        table: {
          headers: ["Salary", "Income tax", "National Insurance", "Take home a year", "A month"],
          rows: [20000, 30000, 42000, 50270, 60000, 80000, 100000, 125140].map((s) => {
            const p = ukPay(s);
            return [`£${f(s)}`, `£${f(p.tax)}`, `£${f(p.ni)}`, `£${f(p.net)}`, `£${f(p.net / 12)}`];
          }),
        },
      },
      {
        h2: "How much of a pay rise you keep",
        paragraphs: [
          `A rise of £1,000 does not have the same value at every salary. From £30,000 you keep £${f(ukKeep(30000, 31000))}. From £60,000 you keep £${f(ukKeep(60000, 61000))}. From £105,000 you keep only £${f(ukKeep(105000, 106000))}.`,
          "The last case happens because you lose £1 of the £12,570 personal allowance for each £2 you earn above £100,000. At £125,140 the allowance is gone.",
        ],
      },
      {
        h2: "What can make your payslip different",
        list: [
          "<strong>Pension:</strong> your own contributions lower the pay you receive, and most people have them.",
          "<strong>Student loan:</strong> repayments are taken from your pay and are not in this result.",
          "<strong>Scotland:</strong> Scottish taxpayers have different income tax bands. National Insurance is the same.",
          "<strong>Tax code:</strong> the tool assumes the standard allowance. A company car or unpaid tax from an earlier year changes your code.",
        ],
        paragraphs: ['To see each part alone, use the <a href="/uk-income-tax-calculator/">UK income tax</a> and <a href="/uk-national-insurance-calculator/">National Insurance</a> calculators.'],
      },
    ],
    faqs: [
      { q: "Is a bonus taxed at a higher rate?", a: "Not by a special rate. The bonus is added to your pay for that month, so more of it can fall into a higher band. Any income tax paid too early is normally corrected later in the year." },
      { q: "Does this work for self-employed people?", a: "No. Self-employed people pay a different class of National Insurance and are taxed on profit, not on salary." },
    ],
  },

  "vat-calculator.html": {
    sections: [
      {
        h2: "Standard and reduced rates in the EU",
        paragraphs: ["VAT is added to the net price: multiply it by 1 plus the rate. At 20%, a net price of €100 becomes €120. To remove VAT from a full price, divide by the same number."],
        table: {
          headers: ["Country", "Standard rate", "Reduced rates", "€100 net becomes"],
          rows: [["Luxembourg", 17, "8% and 3%"], ["Germany", 19, "7%"], ["Austria", 20, "10% and 13%"], ["France", 20, "5.5%, 10% and 2.1%"], ["Spain", 21, "10% and 4%"], ["Netherlands", 21, "9%"], ["Italy", 22, "5%, 10% and 4%"], ["Ireland", 23, "9% and 13.5%"], ["Poland", 23, "5% and 8%"], ["Finland", 25.5, "10% and 13.5%"], ["Hungary", 27, "5% and 18%"]].map(([c, r, red]) => [c, `${r}%`, red, `€${f(100 + r, 2)}`]),
        },
      },
      {
        h2: "Adding VAT step by step",
        paragraphs: [
          `Multiply the net price by the rate to get the VAT, then add both. For €249 at 21%, the VAT is €${f(249 * 0.21, 2)} and the gross price is €${f(249 * 1.21, 2)}. You can also multiply once by 1.21.`,
          'If you have the final price and need the net amount, do not subtract the percentage. Use the <a href="/reverse-vat-calculator/">reverse VAT calculator</a>. For other regions there are pages for <a href="/africa-vat-calculator/">Africa</a> and the <a href="/gcc-vat-calculator/">Gulf states</a>.',
        ],
      },
      {
        h2: "Which country's rate applies",
        list: [
          "<strong>Shop sale:</strong> the rate of the country where the shop is.",
          "<strong>Online sale to a consumer in another EU country:</strong> usually the rate of the buyer's country. Very small sellers can have an exception.",
          "<strong>Sale to a VAT-registered business in another EU country:</strong> often no VAT on the invoice, because the buyer accounts for it.",
        ],
        paragraphs: ["The euro sign is only a label. The sum is the same in pounds, kroner or any other currency."],
      },
    ],
    faqs: [
      { q: "Can I add two rates in one calculation?", a: "No. Calculate the items at each rate alone and add the results. An invoice should also show the VAT for each rate on its own line." },
      { q: "Do I add VAT before or after a discount?", a: "After. If the discount is given at the time of sale, reduce the net price first and calculate VAT on what is left." },
    ],
  },

  "whatsapp-link.html": {
    sections: [
      {
        h2: "Writing the number correctly",
        paragraphs: ["Use the country code and the number, with no plus sign, no zero in front, no brackets and no hyphens. The tool removes signs and spaces, but it cannot guess a missing country code or remove an extra zero."],
        table: {
          headers: ["Country", "Number as people write it", "What to enter"],
          rows: [["India (91)", "098765 43210", "919876543210"], ["United States (1)", "(555) 010-1234", "15550101234"], ["United Kingdom (44)", "07700 900123", "447700900123"], ["UAE (971)", "050 123 4567", "971501234567"]],
        },
      },
      {
        h2: "What the message looks like in the link",
        paragraphs: [
          `Spaces and signs are changed to codes, so that the link does not break. The message “${waMsg}” gives this link: <code>${waLink}</code>`,
          "The customer sees normal text and must still press send. Nothing is sent when somebody only opens the link.",
        ],
      },
      {
        h2: "Ideas that save you questions",
        list: [
          "Make one link for each product and put the product name or code in the message.",
          "Use a different message for Instagram, your website and your shop window. You then know where each customer comes from.",
          "Keep the message short. People often delete a long text before they send it.",
        ],
        paragraphs: ['To print the link on a card or menu, change it into a picture with the <a href="/qr-code-generator/">QR code generator</a>. Test the link on a phone that does not have your number saved.'],
      },
    ],
    faqs: [
      { q: "Will people see my phone number?", a: "Yes. The number is part of the link, and it also appears in the chat. Use a business number if you do not want to share your private one." },
      { q: "Does it work on a computer?", a: "Yes. The link opens a WhatsApp page that continues in WhatsApp Web or the desktop app. The person must be signed in there." },
      { q: "Can I use it for a WhatsApp group?", a: "No. A group has its own invite link, which a group admin creates in the app." },
    ],
  },

  "word-to-pdf.html": {
    sections: [
      {
        h2: "What stays and what changes",
        table: {
          headers: ["In your Word file", "In the PDF"],
          rows: [
            ["Headings, bold, italics and lists", "Kept"],
            ["Pictures inside the text and simple tables", "Usually kept, but the size and borders can change"],
            ["Your fonts, colours and text size", "Replaced by the simple style of the page"],
            ["Headers, footers and page numbers", "Not included"],
            ["Columns, text boxes and page breaks", "Can move or disappear"],
            ["Page size", "Always A4, upright, with 10 mm margins"],
          ],
        },
      },
      {
        h2: "The text becomes a picture",
        paragraphs: [
          "Each page of the PDF is saved as an image. You can read and print it, but you cannot select or search the words, and a screen reader cannot read them. A job portal that scans a CV may find no text in it.",
          "For a CV, a contract or any document that must keep its exact look, export it from the program itself. In Word, choose Save As and then PDF. In Google Docs, choose File, Download and PDF Document. Both keep real text.",
        ],
      },
      {
        h2: "When this page is useful",
        paragraphs: [
          'It helps when you receive a simple .docx file and have no Word program on the device. Letters, notes and lists work well. To join the result with other files, use <a href="/pdf-merge/">Merge PDF</a>. If the file is too large for a form, try <a href="/compress-pdf/">Compress PDF</a>.',
          "Your document stays on your device, but the page loads two conversion programs from the internet. You need a connection for the first file.",
        ],
      },
    ],
    faqs: [
      { q: "Why is a line cut between two pages?", a: "The document is first drawn as one long picture and then divided into A4 pages. A cut can fall in the middle of a line. Add some space before that place in the Word file and convert it again." },
      { q: "Can I convert a file with a password?", a: "No. Open the file in Word, remove the password, save a copy and convert the copy." },
    ],
  },
};
