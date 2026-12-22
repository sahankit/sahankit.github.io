/**
 * In-depth guide content for thin pages, group 7 (developer, text, money and everyday tools).
 * Same shape as seo-demand-depth.mjs. Titles are left alone so the translated copies keep their
 * translated titles. Tables use the same formulas and constants as the tools.
 */
const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const emi = (p, rate, n) => {
  const i = rate / 1200;
  return i ? (p * i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1) : p / n;
};
const balance = (p, rate, n, paid) => {
  const i = rate / 1200;
  return p * Math.pow(1 + i, paid) - (emi(p, rate, n) * (Math.pow(1 + i, paid) - 1)) / i;
};
const interest = (p, rate, n) => emi(p, rate, n) * n - p;
const cagr = (b, e, y) => (Math.pow(e / b, 1 / y) - 1) * 100;
const ML = { cup: 236.588, tbsp: 14.787, tsp: 4.929 };
const mifflin = (male, kg, cm, age) => 10 * kg + 6.25 * cm - 5 * age + (male ? 5 : -161);
const ipNum = (s) => s.split(".").reduce((a, x) => a * 256 + Number(x), 0);
const choose = (n, k) => {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
};
const rot13 = (s) => s.replace(/[a-z]/gi, (c) => String.fromCharCode(((c.charCodeAt(0) - (c <= "Z" ? 65 : 97) + 13) % 26) + (c <= "Z" ? 65 : 97)));
const twoDice = (t) => 6 - Math.abs(7 - t);
const repeatChance = (range, draws) => {
  let p = 1;
  for (let i = 0; i < draws; i++) p *= (range - i) / range;
  return (1 - p) * 100;
};
const rows = (xs, fn) => xs.map(fn);

export const thinPageDepth7 = {
  "amortization-schedule.html": {
    meta: { directAnswer: `Each payment covers one month of interest on the balance, and the rest repays principal. On ₹10,00,000 at 10% for 120 months, the payment is ${inr(emi(1e6, 10, 120))}, of which ${inr(1e6 * 0.1 / 12)} is interest in month 1.` },
    sections: [
      {
        h2: "How the balance falls over the whole loan",
        paragraphs: ["The tool lists the first 12 months. This table shows the default loan of ₹10,00,000 at 10% for 120 months at the end of selected years."],
        table: { headers: ["After year", "Balance left", "Principal repaid"], rows: rows([1, 3, 5, 7, 9, 10], (y) => { const b = Math.abs(balance(1e6, 10, 120, y * 12)); return [String(y), inr(b), `${f(100 - b / 1e4, 1)}%`]; }) },
      },
      {
        h2: "Reading a row",
        list: [
          "<strong>Interest:</strong> the balance after the previous payment × the annual rate ÷ 12.",
          "<strong>Principal:</strong> the payment minus that interest.",
          "<strong>Balance:</strong> the previous balance minus the principal part.",
        ],
        paragraphs: [`In month 1, interest is ${inr(1e6 / 120)} and principal is ${inr(emi(1e6, 10, 120) - 1e6 / 120)}. In month 2 the balance is lower, so interest drops a little and principal rises by the same amount. The payment itself does not change.`],
      },
      {
        h2: "What the schedule tells you",
        paragraphs: [
          `Over the full term this loan costs ${inr(interest(1e6, 10, 120))} in interest. More than half of the balance is still owed at the halfway point, because early payments are mostly interest.`,
          "This is why an extra payment in the first years saves more interest than the same payment near the end. Check your loan agreement for prepayment charges first.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my bank's schedule differ by a few rupees?", a: "Lenders may round each payment, count actual days in the month or start interest on the payout date. This tool uses 12 equal months and rounds only what it displays." },
      { q: "Can I use it for a floating-rate loan?", a: "Only while the rate stays the same. After a rate change, enter the current balance, the new rate and the months that remain." },
    ],
  },
  "anagram-checker.html": {
    meta: { directAnswer: "Two phrases are anagrams when they use exactly the same letters the same number of times. \"Listen\" and \"silent\" both contain E, I, L, N, S and T once, so they match." },
    sections: [
      {
        h2: "What is compared",
        list: [
          "<strong>Counted:</strong> letters and digits, including letters from other scripts.",
          "<strong>Ignored:</strong> spaces, punctuation, capital letters and accents on Latin letters. É is treated as E.",
          "<strong>Not checked:</strong> spelling. The tool compares letters and does not look words up in a dictionary.",
        ],
      },
      {
        h2: "Known anagram pairs to try",
        table: { headers: ["Phrase A", "Phrase B", "Letters"], rows: rows([["listen", "silent"], ["dormitory", "dirty room"], ["astronomer", "moon starer"], ["the eyes", "they see"], ["conversation", "voices rant on"], ["eleven plus two", "twelve plus one"]], ([a, b]) => { const n = (s) => [...s.replace(/ /g, "")].sort().join(""); if (n(a) !== n(b)) throw new Error(a); return [a, b, String(n(a).length)]; }) },
      },
      {
        h2: "Checking a near miss by hand",
        paragraphs: [
          "Sort the letters of each phrase alphabetically. \"Listen\" and \"silent\" both become EILNST. If the sorted strings differ, the phrases are not anagrams.",
          "The most common reason for a failure is a repeated letter. \"Letter\" has two Ts and two Es, so \"tree lt\" matches but \"tree l\" does not. Count the length first: phrases with a different number of letters can never be anagrams.",
          "The same word entered twice also passes, because its letters are identical. Word puzzles usually require a different order.",
        ],
      },
    ],
    faqs: [
      { q: "Can this tool find anagrams of a word?", a: "No. It tests two phrases that you supply. It does not search a word list." },
      { q: "What is the difference between an anagram and a palindrome?", a: "An anagram rearranges letters to make another phrase. A palindrome is a single phrase that reads the same in both directions." },
    ],
  },
  "base32-encoder.html": {
    meta: { directAnswer: "Base32 writes data with the 32 characters A–Z and 2–7, using 8 characters for every 5 bytes. The text \"hi\" becomes NBUQ." },
    sections: [
      {
        h2: "Encoded examples",
        table: { headers: ["Text", "This tool's output", "Standard form with padding"], rows: [["f", "MY", "MY======"], ["fo", "MZXQ", "MZXQ===="], ["foo", "MZXW6", "MZXW6==="], ["foob", "MZXW6YQ", "MZXW6YQ="], ["fooba", "MZXW6YTB", "MZXW6YTB"], ["foobar", "MZXW6YTBOI", "MZXW6YTBOI======"]] },
        paragraphs: ["The equals signs are padding. They fill the last group to 8 characters and carry no data. This encoder leaves them out, and the decoder accepts text with or without them. Add them yourself if another system requires the padded form."],
      },
      {
        h2: "Where Base32 is used",
        list: [
          "<strong>Authenticator secrets:</strong> two-factor setup keys are normally shown in Base32 because they are easy to type.",
          "<strong>File names and DNS labels:</strong> the text still works when a system ignores upper and lower case.",
          "<strong>Codes read by people:</strong> the digits 0 and 1 are left out, so they cannot be confused with O and I.",
        ],
      },
      {
        h2: "Common decoding problems",
        paragraphs: [
          "The digits 0, 1, 8 and 9 are not in the alphabet, so they cause an \"invalid char\" error. Hyphens cause the same error. Spaces and lowercase letters are fine.",
          "The decoder shows the result as text. An authenticator secret is random bytes, so its decoded form looks like broken characters. That does not mean the secret is wrong.",
        ],
      },
    ],
    faqs: [
      { q: "Is Base32 encryption?", a: "No. Anyone can decode it without a key. It only changes how the data is written." },
      { q: "How much longer does the text get?", a: "About 60% longer, because 5 bytes become 8 characters. Base64 adds about 33% but needs upper and lower case." },
    ],
  },
  "cagr-calculator.html": {
    meta: { directAnswer: `CAGR = (ending value ÷ beginning value)^(1 ÷ years) − 1. Growth from 10,000 to 18,000 in 5 years is a CAGR of ${f(cagr(10000, 18000, 5), 2)}%.` },
    sections: [
      {
        h2: "CAGR by growth multiple and time",
        table: { headers: ["Money grows to", "3 years", "5 years", "10 years", "20 years"], rows: rows([1.5, 2, 3, 5, 10], (m) => [`${m}×`, ...[3, 5, 10, 20].map((y) => `${f(cagr(1, m, y), 2)}%`)]) },
      },
      {
        h2: "CAGR is not the average yearly return",
        paragraphs: [
          "Suppose 100 rises 50% to 150 and then falls 50% to 75. The simple average return is 0%, but you lost money. CAGR for the two years is −13.40%, which matches the real result.",
          "In the default example, total growth is 80%. Dividing 80% by 5 gives 16% a year, which is too high because it ignores compounding.",
        ],
      },
      {
        h2: "What CAGR leaves out",
        list: [
          "<strong>Ups and downs:</strong> it uses only the first and last values. Two investments with the same CAGR can have very different risk.",
          "<strong>Deposits and withdrawals:</strong> if you added money along the way, CAGR overstates the return. Use XIRR in a spreadsheet instead.",
          "<strong>Inflation, tax and fees:</strong> subtract these separately.",
          "<strong>Choice of dates:</strong> starting from a market low makes any CAGR look better.",
        ],
      },
    ],
    faqs: [
      { q: "Can I enter part of a year?", a: "Yes. Enter 2.5 for two and a half years. For periods under one year, the result assumes the same growth continues for a full year, so treat it with care." },
      { q: "Can CAGR be negative?", a: "Yes. If the ending value is lower than the beginning value, the result is a negative yearly rate." },
    ],
  },
  "chmod-calculator.html": {
    meta: { directAnswer: "In chmod, read = 4, write = 2 and execute = 1. Add them for the owner, the group and everyone else: 755 is rwxr-xr-x and 644 is rw-r--r--." },
    sections: [
      {
        h2: "Common permission values",
        table: { headers: ["Number", "Symbolic", "Typical use"], rows: [["755", "rwxr-xr-x", "Folders and programs others may run"], ["644", "rw-r--r--", "Ordinary files that others may read"], ["600", "rw-------", "Private files such as SSH private keys"], ["700", "rwx------", "Private folders such as .ssh"], ["750", "rwxr-x---", "Folders shared with one group"], ["640", "rw-r-----", "Config files a group may read"], ["400", "r--------", "Read-only secret files"], ["777", "rwxrwxrwx", "Full access for everyone; avoid it"]] },
      },
      {
        h2: "Files and folders behave differently",
        list: [
          "<strong>Read on a folder:</strong> you can list the names inside it.",
          "<strong>Write on a folder:</strong> you can create, rename and delete files in it, if you also have execute.",
          "<strong>Execute on a folder:</strong> you can enter it and open files inside. This is why folders use 755 and files use 644.",
        ],
      },
      {
        h2: "Reading ls -l output",
        paragraphs: [
          "A line such as -rw-r--r-- has ten characters. The first one is the file type: a hyphen for a file, d for a folder and l for a link. The other nine are the permissions. You can paste all ten here and the first is ignored.",
          "Some lines show s or t in place of x. These are the setuid, setgid and sticky bits, which need a fourth digit, as in 4755 or 1777. This calculator covers the three basic digits only.",
        ],
      },
    ],
    faqs: [
      { q: "Why is 777 a bad fix for a permission error?", a: "It lets every account on the machine change the file. Find out which user runs the program, then change the owner with chown or give access to one group." },
      { q: "Does chmod work on Windows?", a: "Windows uses access control lists instead. chmod applies inside Linux environments such as WSL, and on macOS and Linux." },
    ],
  },
  "cidr-calculator.html": {
    meta: { directAnswer: "The number after the slash is how many bits are fixed as the network part. A /24 has the mask 255.255.255.0 and 256 addresses, of which 254 are usable for hosts." },
    sections: [
      {
        h2: "Prefix, mask and host count",
        table: { headers: ["Prefix", "Subnet mask", "Total addresses", "Usable hosts"], rows: rows([8, 16, 20, 22, 24, 25, 26, 27, 28, 29, 30, 31, 32], (p) => { const m = 2 ** 32 - 2 ** (32 - p); return [`/${p}`, [24, 16, 8, 0].map((s) => Math.floor(m / 2 ** s) % 256).join("."), f(2 ** (32 - p)), f(p >= 31 ? 2 ** (32 - p) : 2 ** (32 - p) - 2)]; }) },
      },
      {
        h2: "Working out the address range",
        paragraphs: [
          "The tool gives the network address. Add the total number of addresses minus 1 to get the last address. For 192.168.1.0/24 the last address is 192.168.1.255, which is the broadcast address. Hosts use 192.168.1.1 to 192.168.1.254.",
          "You can enter any address in the subnet. For example, 172.16.5.130/26 belongs to network 172.16.5.128. Its block has 64 addresses, so it ends at 172.16.5.191.",
        ],
      },
      {
        h2: "Exceptions to the minus 2 rule",
        list: [
          "<strong>/31:</strong> both addresses can be used on a link between two routers.",
          "<strong>/32:</strong> one single address, often used in firewall rules and routes.",
          "<strong>Cloud networks:</strong> providers reserve more. AWS keeps 5 addresses in every subnet, so a /28 leaves 11.",
        ],
      },
    ],
    faqs: [
      { q: "Is a /16 larger than a /24?", a: "Yes. A smaller prefix number means a larger network. One /16 contains 256 networks of size /24." },
      { q: "Which ranges are private?", a: "10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Home and office networks use them, and they are not routed on the public internet." },
    ],
  },
  "cooking-converter.html": {
    meta: { directAnswer: "1 US cup = 236.6 ml = 16 tablespoons = 48 teaspoons. 1 tablespoon is about 14.8 ml and 1 teaspoon is about 4.9 ml." },
    sections: [
      {
        h2: "US cup fractions",
        table: { headers: ["Cups", "Milliliters", "Tablespoons", "Teaspoons"], rows: rows([["1/8", 1 / 8], ["1/4", 1 / 4], ["1/3", 1 / 3], ["1/2", 1 / 2], ["2/3", 2 / 3], ["3/4", 3 / 4], ["1", 1], ["2", 2]], ([l, c]) => [l, f(c * ML.cup, 0), f((c * ML.cup) / ML.tbsp, 1), f((c * ML.cup) / ML.tsp, 0)]) },
        paragraphs: ["One third of a cup is 5 tablespoons plus 1 teaspoon. Enter fractions as decimals, for example 0.333."],
      },
      {
        h2: "Check which cup the recipe uses",
        list: [
          "<strong>US cup:</strong> 236.6 ml. This converter uses it.",
          "<strong>Metric cup:</strong> 250 ml, used in Australia and in many newer recipes. It is about 6% larger.",
          "<strong>Australian tablespoon:</strong> 20 ml, or four teaspoons. In the US and UK a tablespoon is close to 15 ml.",
        ],
        paragraphs: ["The difference rarely matters in a soup. It can matter for baking powder, salt and yeast."],
      },
      {
        h2: "Volume is not weight",
        paragraphs: ["This tool converts volume to volume. It cannot turn cups into grams, because a cup of flour weighs much less than a cup of sugar or honey. Only water is simple: 1 ml weighs about 1 gram. For baking, use a scale when the recipe gives grams."],
      },
    ],
    faqs: [
      { q: "How many tablespoons are in a quarter cup?", a: "Four US tablespoons, or about 59 ml." },
      { q: "Can I use a table spoon from the drawer?", a: "Not for accurate work. Table cutlery varies in size. Use a measuring spoon and level the top." },
    ],
  },
  "cpm-calculator.html": {
    meta: { directAnswer: "CPM = spend ÷ impressions × 1,000. Spending 100 for 50,000 impressions is a CPM of 2.00." },
    sections: [
      {
        h2: "Impressions you get for a budget",
        paragraphs: ["Turn the formula around to plan a campaign: impressions = budget ÷ CPM × 1,000."],
        table: { headers: ["Budget", "CPM 2", "CPM 5", "CPM 10", "CPM 20"], rows: rows([100, 500, 1000, 5000], (b) => [f(b), ...[2, 5, 10, 20].map((c) => f((b / c) * 1000))]) },
      },
      {
        h2: "CPM, CPC and CPA together",
        paragraphs: ["CPM is the price of being shown. It says nothing about results, so compare it with the cost per click and the cost per sale."],
        list: [
          "<strong>CPC from CPM:</strong> CPM ÷ (1,000 × click-through rate). At a CPM of 2.00 and a 1% click-through rate, each click costs 0.20.",
          "<strong>CPA from CPC:</strong> CPC ÷ conversion rate. If 4% of those clicks buy, each sale costs 5.00.",
        ],
      },
      {
        h2: "Reading the number",
        paragraphs: [
          "A low CPM is not always good. Cheap impressions may be below the visible part of the page or may reach people outside your market. A higher CPM with a better click-through rate can cost less per sale.",
          "Compare campaigns with the same ad format, country and season. Prices often rise before major holidays because more advertisers bid.",
          "The tool has no currency setting. The result is in the currency of the spend you enter.",
        ],
      },
    ],
    faqs: [
      { q: "What does the M in CPM mean?", a: "It comes from mille, the Latin word for one thousand. CPM is the cost per thousand impressions, not per million." },
      { q: "What is the difference between CPM and RPM?", a: "CPM is what an advertiser pays per 1,000 ad impressions. RPM is what a publisher earns per 1,000 page views, after the ad network takes its share." },
    ],
  },
  "ctr-calculator.html": {
    meta: { directAnswer: "CTR = clicks ÷ impressions × 100. With 120 clicks from 10,000 impressions, the click-through rate is 1.20%." },
    sections: [
      {
        h2: "Clicks at different click-through rates",
        table: { headers: ["Impressions", "0.5% CTR", "1% CTR", "3% CTR", "10% CTR"], rows: rows([1000, 5000, 10000, 100000], (i) => [f(i), ...[0.5, 1, 3, 10].map((c) => f((i * c) / 100))]) },
      },
      {
        h2: "What counts as an impression depends on the channel",
        list: [
          "<strong>Search results:</strong> your link appeared on a results page that someone loaded.",
          "<strong>Display ads:</strong> the ad was served, even if nobody looked at it.",
          "<strong>Email:</strong> CTR is normally clicks ÷ delivered emails. Clicks ÷ opens is a different measure, called click-to-open rate.",
        ],
        paragraphs: ["Because of this, a rate that is weak for a search result can be strong for a banner. Compare each channel only with its own history."],
      },
      {
        h2: "Avoid conclusions from small numbers",
        paragraphs: [
          "With 50 impressions, one extra click moves the rate by 2 percentage points. Wait for a few hundred clicks before you choose between two ads.",
          "In a search report, position has a strong effect. If your average position falls, CTR usually falls too, even when the title has not changed. Compare the same query at a similar position.",
          "If CTR rises but sales do not, the title or ad may promise something the page does not provide.",
        ],
      },
    ],
    faqs: [
      { q: "Can CTR be above 100%?", a: "Yes, if total clicks are counted and one person clicks several times on one impression. Use unique clicks to avoid it." },
      { q: "How do I average CTR over several pages?", a: "Add all clicks and all impressions, then divide. Averaging the percentages gives small pages too much weight." },
    ],
  },
  "dedupe-lines.html": {
    meta: { directAnswer: "The tool keeps the first copy of each line, deletes later copies and leaves the order unchanged. Spaces at the start or end of a line are ignored when comparing." },
    sections: [
      {
        h2: "Which lines count as duplicates",
        table: { headers: ["Line 1", "Line 2", "Result"], rows: [["apple", "apple", "Second line removed"], ["apple", "apple with a space before it", "Second line removed"], ["apple", "Apple", "Both kept: case matters"], ["red apple", "red  apple (two spaces)", "Both kept: inner spaces matter"], ["empty line", "empty line", "Only the first empty line is kept"]] },
      },
      {
        h2: "Clean the list first for better results",
        list: [
          "<strong>Different capitals:</strong> convert the text to lowercase first. This is usually safe for email addresses and tags.",
          "<strong>Trailing commas:</strong> \"apple,\" and \"apple\" are different lines. Remove the commas before you start.",
          "<strong>Several values on one line:</strong> put each value on its own line, because the tool compares whole lines.",
        ],
      },
      {
        h2: "Limits to keep in mind",
        paragraphs: [
          "The result replaces your text in the same box. Keep a copy of the original if you may need the removed lines. The tool does not show how many lines were deleted, so note the line count before and after if you need it.",
          "Do not use it on code or on a poem with a chorus. Repeated lines there are intentional, and blank lines after the first one will also disappear.",
          "For a table, remember that two rows with the same name but a different date are not duplicates. The full line must match.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need to sort the list first?", a: "No. Duplicates are found anywhere in the list, not only when they are next to each other." },
      { q: "Is my list uploaded?", a: "No. The comparison runs in your browser." },
    ],
  },
  "dice-roller.html": {
    meta: { directAnswer: "Each die gives every side the same chance. With two six-sided dice, 7 is the most likely total, at 6 in 36 or 16.67%." },
    sections: [
      {
        h2: "Chances for two six-sided dice",
        table: { headers: ["Total", "Ways to roll it", "Chance"], rows: rows([2, 3, 4, 5, 6, 7], (t) => [t === 7 ? "7" : `${t} or ${14 - t}`, t === 7 ? "6" : `${twoDice(t)} each`, `${f((twoDice(t) / 36) * 100, 2)}%${t === 7 ? "" : " each"}`]) },
        paragraphs: ["The most common mistake is to treat all totals as equal. One die is flat, but two or more dice favor the middle."],
      },
      {
        h2: "Average roll for common dice",
        paragraphs: ["The average of one die is (sides + 1) ÷ 2. Multiply it by the number of dice."],
        table: { headers: ["Dice", "Range", "Average"], rows: rows([[1, 4], [1, 6], [2, 6], [3, 6], [1, 20], [8, 6]], ([n, s]) => [`${n}d${s}`, `${n}–${n * s}`, f((n * (s + 1)) / 2, 1)]) },
      },
      {
        h2: "Using it for tabletop games",
        list: [
          "<strong>Notation:</strong> 3d6 means three dice with 6 sides. Enter 6 for sides and 3 for dice.",
          "<strong>Modifiers:</strong> for 2d6+3, add 3 to the sum yourself.",
          "<strong>Advantage:</strong> roll 2 dice with 20 sides and use the higher number, not the sum.",
          "<strong>Coin or d3:</strong> set sides to 2 or 3. No physical die is needed.",
        ],
        paragraphs: ["The tool rolls up to 20 dice at a time. All dice in one roll have the same number of sides."],
      },
    ],
    faqs: [
      { q: "Are the rolls fair?", a: "Yes for games. They come from the browser's cryptographic random generator, and earlier rolls do not affect later ones." },
      { q: "After several low rolls, is a high roll due?", a: "No. A six-sided die has a 1 in 6 chance of each number on every roll." },
    ],
  },
  "flesch-reading.html": {
    meta: { directAnswer: "Flesch Reading Ease = 206.835 − 1.015 × (words ÷ sentences) − 84.6 × (syllables ÷ words). Higher is easier, and 60–70 is regarded as plain English." },
    sections: [
      {
        h2: "What the score means",
        table: { headers: ["Score", "Difficulty", "Approximate US school level"], rows: [["90–100", "Very easy", "5th grade"], ["80–90", "Easy", "6th grade"], ["70–80", "Fairly easy", "7th grade"], ["60–70", "Plain English", "8th to 9th grade"], ["50–60", "Fairly difficult", "10th to 12th grade"], ["30–50", "Difficult", "College"], ["0–30", "Very difficult", "College graduate"]] },
        paragraphs: ["Scores above 100 or below 0 are possible for very short texts."],
      },
      {
        h2: "The sample text step by step",
        paragraphs: [
          `The sample has 13 words, 2 sentences and about 21 syllables. That is 6.5 words per sentence and 1.62 syllables per word. The score is 206.835 − 6.60 − 136.66 = ${f(206.835 - 1.015 * 6.5 - 84.6 * (21 / 13), 1)}.`,
          "The sentences are short, yet the score is not very high. The word \"readability\" alone adds five syllables. Word length has a strong effect in this formula.",
        ],
      },
      {
        h2: "How to raise a low score",
        list: [
          "Split any sentence longer than about 25 words.",
          "Replace long words: \"use\" for \"utilize\", \"help\" for \"facilitate\".",
          "End list items and headings with a period before you paste them. Otherwise the tool joins them into one long sentence.",
        ],
        paragraphs: ["Syllables are estimated from vowel groups, so other tools may differ by a few points. An abbreviation such as \"e.g.\" can be counted as the end of a sentence."],
      },
    ],
    faqs: [
      { q: "Does it work for other languages?", a: "No. The constants were set for English, and the syllable count reads only the letters A to Z." },
      { q: "Is this the same as Flesch–Kincaid grade level?", a: "No. The grade level uses the same two ratios with other constants and gives a school grade, where a lower number is easier." },
    ],
  },
  "fraction-calculator.html": {
    meta: { directAnswer: "To add fractions, use a common denominator: 1/2 + 1/3 = 3/6 + 2/6 = 5/6, or about 0.8333." },
    sections: [
      {
        h2: "The four operations on 1/2 and 1/3",
        table: { headers: ["Operation", "Working", "Result", "Decimal"], rows: [["1/2 + 1/3", "(1×3 + 1×2) / (2×3)", "5/6", "0.8333"], ["1/2 − 1/3", "(1×3 − 1×2) / (2×3)", "1/6", "0.1667"], ["1/2 × 1/3", "(1×1) / (2×3)", "1/6", "0.1667"], ["1/2 ÷ 1/3", "(1×3) / (2×1)", "3/2", "1.5000"]] },
        paragraphs: ["Only addition and subtraction need a common denominator. For division, turn the second fraction upside down and multiply."],
      },
      {
        h2: "Mixed numbers and whole numbers",
        paragraphs: [
          "Enter a mixed number as one fraction. Multiply the whole part by the denominator and add the numerator: 2 3/4 becomes (2×4 + 3)/4 = 11/4.",
          "To turn a result back, divide. 11/4 is 2 with a remainder of 3, so it is 2 3/4. A whole number such as 5 is entered as 5/1.",
        ],
      },
      {
        h2: "Mistakes to avoid",
        list: [
          "<strong>Adding the bottoms:</strong> 1/2 + 1/3 is not 2/5. That is less than 1/2, so it cannot be right.",
          "<strong>Losing a minus sign:</strong> put the minus sign on the numerator. The result also shows it there.",
          "<strong>Rounding too early:</strong> keep the fraction for the next step. The decimal shown is rounded to four places.",
        ],
        paragraphs: ["The answer is always reduced to lowest terms. A denominator of 0 has no meaning, and neither does division by a fraction equal to 0."],
      },
    ],
    faqs: [
      { q: "How do I add three fractions?", a: "Add the first two, then enter the result as the first fraction and add the third." },
      { q: "How do I simplify one fraction?", a: "Multiply it by 1/1. For example, 18/24 × 1/1 gives 3/4." },
    ],
  },
  "grade-calculator.html": {
    meta: { directAnswer: "Weighted grade = sum of (score × weight) ÷ sum of weights. Scores of 90, 85 and 78 with weights of 40, 30 and 30 give 84.90%." },
    sections: [
      {
        h2: "The default example worked out",
        table: { headers: ["Score", "Weight", "Score × weight"], rows: [["90", "40", "3,600"], ["85", "30", "2,550"], ["78", "30", "2,340"], ["Total", "100", "8,490"]] },
        paragraphs: ["8,490 ÷ 100 = 84.90. A plain average of the three scores is 84.33. The weighted result is higher because the best score has the largest weight."],
      },
      {
        h2: "When the weights do not add up to 100",
        paragraphs: [
          "The tool divides by the weights you enter. In the middle of a term this is useful: list only the graded work and you get your grade so far.",
          "For example, 90 with a weight of 40 and 85 with a weight of 30 give 87.86%, based on 70% of the course. The remaining 30% can still change it. If you expected 100 and see another total, check for a missing row.",
        ],
      },
      {
        h2: "Preparing your numbers",
        list: [
          "<strong>Convert points first:</strong> 42 out of 50 is 84. Enter 84, not 42.",
          "<strong>Split group weights:</strong> if homework is 20% and has 5 equal tasks, give each task a weight of 4.",
          "<strong>Enter a zero for missed work:</strong> if you leave the row out, the result is too high.",
          "<strong>Numbers only:</strong> a row that starts with a name, such as \"Quiz 80 10\", is skipped.",
        ],
      },
    ],
    faqs: [
      { q: "Can a score be above 100?", a: "Yes. Enter 105 if extra credit took the score past full marks." },
      { q: "How do I find the score I need on the final?", a: "Needed score = (target × 100 − sum of score × weight so far) ÷ weight of the final. For a target of 85 with the first two default rows done, it is (8,500 − 6,150) ÷ 30 = 78.33." },
    ],
  },
  "html-to-markdown.html": {
    meta: { directAnswer: "The converter turns HTML tags into Markdown marks. For example, text in a strong tag becomes **text** and an h3 heading becomes a line that starts with ###." },
    sections: [
      {
        h2: "How each tag is converted",
        table: { headers: ["HTML", "Markdown output"], rows: [["h1, h2", "Text with a line of = or - under it"], ["h3 to h6", "### to ######"], ["strong, b", "**text**"], ["em, i", "_text_"], ["ul, ol", "* item, 1. item"], ["a", "[text](address)"], ["img", "![alt text](address)"], ["blockquote", "> text"], ["code", "`text`"], ["hr", "* * *"]] },
        paragraphs: ["The underlined heading style is valid Markdown. GitHub and most editors show it exactly like # and ##."],
      },
      {
        h2: "What is lost",
        list: [
          "<strong>Tables:</strong> cells become separate paragraphs. Rebuild the table by hand with | characters.",
          "<strong>Styling:</strong> classes, colors, fonts and alignment have no Markdown form.",
          "<strong>Strikethrough and underline:</strong> the text stays but the mark is removed.",
        ],
      },
      {
        h2: "Get a cleaner result",
        paragraphs: [
          "Copy only the main content of the page, for example the article element. Menus and footers add long lists of links that you will have to delete.",
          "Delete script and style blocks first, because their code can appear as plain text in the output.",
          "Relative links are kept as they are. A link to /about works on the original site but not in a README, so change it to the full address.",
        ],
      },
    ],
    faqs: [
      { q: "Is my HTML sent to a server?", a: "The conversion runs in your browser. The page loads an open-source library called Turndown from a public CDN, so you need an internet connection." },
      { q: "Can I keep some HTML in the Markdown?", a: "Most Markdown editors accept raw HTML. Paste the original table code back into the output if you need the exact layout." },
    ],
  },
  "iban-validator.html": {
    meta: { directAnswer: "A valid IBAN has a two-letter country code, two check digits and up to 30 more characters, and its MOD-97 remainder is 1. DE89 3704 0044 0532 0130 00 is a standard example." },
    sections: [
      {
        h2: "IBAN length by country",
        paragraphs: ["The tool accepts 15 to 34 characters and does not compare the length with the country. Use this table for that check."],
        table: { headers: ["Country", "Code", "Total characters"], rows: [["Norway", "NO", "15"], ["Belgium", "BE", "16"], ["Netherlands", "NL", "18"], ["Switzerland", "CH", "21"], ["Germany", "DE", "22"], ["United Kingdom", "GB", "22"], ["United Arab Emirates", "AE", "23"], ["Spain", "ES", "24"], ["France", "FR", "27"], ["Italy", "IT", "27"], ["Poland", "PL", "28"], ["Malta", "MT", "31"]] },
      },
      {
        h2: "How the MOD-97 check works",
        list: [
          "Move the first four characters to the end.",
          "Replace each letter with a number: A = 10, B = 11, up to Z = 35.",
          "Divide the long number by 97. The remainder must be 1.",
        ],
        paragraphs: ["This finds any single wrong character and nearly all swapped characters. A random typing error has roughly a 1 in 97 chance of passing."],
      },
      {
        h2: "What a valid result does not prove",
        paragraphs: ["The check does not contact a bank. It cannot tell you that the account exists, is open or belongs to the right person. Before a large transfer, confirm the IBAN with the recipient by phone, using a number you already know. Fraudsters send changed bank details that pass this test."],
      },
    ],
    faqs: [
      { q: "Do the United States and India use IBAN?", a: "No. US transfers use a routing number and account number. India uses an IFSC and account number. International transfers to both usually need a SWIFT/BIC code." },
      { q: "Do spaces matter?", a: "No. Printed IBANs are grouped in fours for reading, and the tool removes the spaces." },
    ],
  },
  "ipv4-to-decimal.html": {
    meta: { directAnswer: `An IPv4 address a.b.c.d equals a × 16,777,216 + b × 65,536 + c × 256 + d. So 192.168.0.1 is ${ipNum("192.168.0.1")}.` },
    sections: [
      {
        h2: "Useful addresses in decimal",
        table: { headers: ["IPv4", "Decimal", "Note"], rows: rows([["0.0.0.0", "Lowest address"], ["10.0.0.0", "Start of a private range"], ["10.255.255.255", "End of that range"], ["127.0.0.1", "This computer (localhost)"], ["172.16.0.0", "Start of a private range"], ["172.31.255.255", "End of that range"], ["192.168.0.0", "Start of a private range"], ["192.168.255.255", "End of that range"], ["255.255.255.255", "Highest address"]], ([ip, n]) => [ip, String(ipNum(ip)), n]) },
      },
      {
        h2: "Worked example: 192.168.0.1",
        list: ["192 × 16,777,216 = 3,221,225,472", "168 × 65,536 = 11,010,048", "0 × 256 = 0", "1 × 1 = 1"],
        paragraphs: ["The total is 3,232,235,521. Each part of the address is one byte, so the whole address is a 32-bit number."],
      },
      {
        h2: "Why store an IP as a number",
        paragraphs: [
          "Text sorts badly: 10.0.0.10 comes before 10.0.0.9. Numbers sort correctly, and a range check becomes a simple comparison between a start and an end value.",
          "Use an unsigned 32-bit or a 64-bit column. In a signed 32-bit column, addresses from 128.0.0.0 upward do not fit or appear as negative numbers. In MySQL, INET_ATON and INET_NTOA do the same conversion as this page.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert IPv6 this way?", a: "Not with this tool. IPv6 addresses have 128 bits and need much larger numbers." },
      { q: "What is the largest valid decimal?", a: "4,294,967,295, which is 255.255.255.255. Enter it without commas. Higher values are rejected." },
    ],
  },
  "isbn-validator.html": {
    meta: { directAnswer: "The last character of an ISBN is a check digit. ISBN-13 uses weights 1 and 3 with modulo 10. ISBN-10 uses weights 10 to 1 with modulo 11, so it can end in X, which means 10." },
    sections: [
      {
        h2: "The same book in both formats",
        table: { headers: ["Format", "Number", "Check"], rows: [["ISBN-10", "0-306-40615-2", "Weighted sum 132 = 11 × 12, so it is valid"], ["ISBN-13", "978-0-306-40615-7", "Sum of first 12 digits is 93, and 100 − 93 = 7"]] },
        paragraphs: ["The middle nine digits are the same. The check digit differs because each format calculates it in its own way."],
      },
      {
        h2: "ISBN-13 step by step",
        list: [
          "Take the first 12 digits: 978030640615.",
          "Multiply them by 1, 3, 1, 3 and so on, then add: 9 + 21 + 8 + 0 + 3 + 0 + 6 + 12 + 0 + 18 + 1 + 15 = 93.",
          "The check digit is what you add to reach the next multiple of 10. Here it is 7.",
        ],
      },
      {
        h2: "If the number fails",
        paragraphs: [
          "Look for a missing digit or two swapped digits first. Hyphens and spaces do not matter, because the tool removes them.",
          "A 13-digit ISBN must start with 978 or 979. A barcode with another start belongs to a different product, or it is a store label placed over the ISBN barcode.",
          "Some older books carry a 9-digit SBN. Put a 0 in front to make an ISBN-10.",
          "A pass means only that the digits agree with each other. It does not prove that a book with this number was published. Search a library catalog for the title.",
        ],
      },
    ],
    faqs: [
      { q: "Can every ISBN-13 be changed to ISBN-10?", a: "No. Only numbers that start with 978 have an ISBN-10 form. Numbers that start with 979 do not." },
      { q: "Is the X at the end a mistake?", a: "No. In an ISBN-10, X stands for a check value of 10. It can appear only in the last position." },
    ],
  },
  "json-to-yaml.html": {
    meta: { directAnswer: "YAML shows the same data as JSON with indentation in place of braces and with hyphens for list items. {\"tags\":[\"free\"]} becomes a tags: line followed by an indented - free." },
    sections: [
      {
        h2: "How values change",
        table: { headers: ["JSON", "YAML output", "Reason"], rows: [["\"name\": \"Asha\"", "name: Asha", "Plain text needs no quotes"], ["\"ok\": true", "ok: true", "Booleans stay the same"], ["\"id\": \"123\"", "id: '123'", "Quotes keep it as text"], ["\"answer\": \"yes\"", "answer: 'yes'", "Older parsers read a bare yes as true"], ["\"v\": \"1.10\"", "v: '1.10'", "Without quotes it would become 1.1"], ["\"x\": null", "x: null", "Null is kept"], ["\"list\": []", "list: []", "Empty lists stay on one line"]] },
      },
      {
        h2: "Do not remove the quotes",
        paragraphs: ["The converter adds quotes only where the type would change. Version numbers, country code NO and dates are typical cases. If you delete those quotes by hand, a config file may load with the wrong type and no error message."],
      },
      {
        h2: "Before you use the file",
        list: [
          "<strong>Indentation:</strong> the output uses two spaces per level. Never replace them with tabs, because YAML does not allow tabs for indentation.",
          "<strong>Comments:</strong> JSON has none, so add your own with # after converting.",
          "<strong>Large numbers:</strong> integers above 9,007,199,254,740,991 can lose digits in a browser. Keep long IDs as quoted strings.",
          "<strong>Numeric keys:</strong> keys such as \"10\" move to the top of their object.",
        ],
        paragraphs: ["If the output starts with \"Error\", the JSON is not valid. Trailing commas, single quotes and comments are the usual causes."],
      },
    ],
    faqs: [
      { q: "Is JSON already valid YAML?", a: "Almost always. YAML 1.2 was designed so that JSON files can be read as YAML. Converting is for people who read and edit the file." },
      { q: "Why is a long text split over several lines?", a: "Text with line breaks is written as a block after a | mark, and lines over about 120 characters can be folded. The value is the same when it is loaded." },
    ],
  },
  "jwt-decoder.html": {
    meta: { directAnswer: "A JWT has three parts separated by dots: header.payload.signature. The first two are Base64URL-encoded JSON, so anyone can read them without the secret." },
    sections: [
      {
        h2: "Standard claims in the payload",
        table: { headers: ["Claim", "Meaning", "What to check"], rows: [["iss", "Issuer", "Is it your login server?"], ["sub", "Subject", "Usually the user ID"], ["aud", "Audience", "Is the token meant for this API?"], ["exp", "Expiry time", "Must be later than now"], ["nbf", "Not before", "Must be earlier than now"], ["iat", "Issued at", "When the token was created"], ["jti", "Token ID", "Used to block repeated use"]] },
        paragraphs: ["Times are Unix seconds, not milliseconds. For example, 1516239022 is January 18, 2018, 01:30:22 UTC. The decoder shows the raw number and does not tell you whether the token has expired."],
      },
      {
        h2: "Finding the cause of a 401 error",
        list: [
          "Compare exp with the current time. This is the most common cause.",
          "Compare aud and iss with the values your API expects, including any slash at the end.",
          "Look at alg in the header. The server must allow exactly that algorithm.",
          "Look for a missing scope or role claim. This often gives a 403 error instead.",
        ],
      },
      {
        h2: "Decoding is not verifying",
        paragraphs: [
          "Anyone can write a token with any payload. Only the signature shows that it came from your server, and this page does not check it. Your backend must verify the signature before it trusts a claim.",
          "A live token works like a password until it expires. Decoding here happens in your browser, but it is still safer to use a test token.",
        ],
      },
    ],
    faqs: [
      { q: "Why do I get \"Invalid JWT\"?", a: "Check that you copied the whole token without the word Bearer and without quotes. A token with five parts is encrypted (JWE), and its payload cannot be read without the key." },
      { q: "Should I put private data in a JWT?", a: "No. The payload is readable by anyone who has the token. Store an ID and look up the details on the server." },
    ],
  },
  "jwt-generator.html": {
    meta: { directAnswer: "An HS256 token is Base64URL(header) + \".\" + Base64URL(payload) + \".\" + signature. The signature is an HMAC-SHA256 of the first two parts, made with your secret." },
    sections: [
      {
        h2: "What this tool puts in the token",
        table: { headers: ["Part", "Content", "Can you change it?"], rows: [["Header", "{\"alg\":\"HS256\",\"typ\":\"JWT\"}", "No, it is fixed"], ["Payload", "Your JSON, with extra spaces removed", "Yes"], ["Signature", "HMAC-SHA256 with the secret as UTF-8 text", "Only through the secret or payload"]] },
        paragraphs: ["The same secret and payload always give the same token. Changing one character in either gives a completely different signature."],
      },
      {
        h2: "Useful tokens for testing an API",
        list: [
          "<strong>Expired:</strong> set exp to a past Unix time. The API should refuse it.",
          "<strong>Valid for an hour:</strong> set exp to the current Unix time plus 3600.",
          "<strong>Wrong secret:</strong> sign with another secret. If the API accepts it, the signature is not being checked.",
          "<strong>Wrong audience:</strong> change aud and confirm that the token is refused.",
        ],
        paragraphs: ["The tool adds no claims for you. A payload without exp makes a token that never expires, unless the server applies its own limit."],
      },
      {
        h2: "Choosing a secret",
        paragraphs: [
          "The HS256 standard asks for a key of at least 256 bits, which is 32 bytes. The default secret here is shorter and is public, so use it only for local tests. Some libraries refuse short secrets.",
          "If your server stores the secret in Base64 and decodes it before use, the signature will not match, because this tool uses the secret exactly as typed.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between HS256 and RS256?", a: "HS256 uses one shared secret to sign and verify. RS256 signs with a private key and verifies with a public key, which suits systems where many services check tokens. This tool makes HS256 only." },
      { q: "Can I use this for production tokens?", a: "No. Create production tokens on your server with a tested library, and keep the secret out of web pages." },
    ],
  },
  "list-shuffler.html": {
    meta: { directAnswer: "The tool puts your lines in random order, and every possible order is equally likely. A list of 4 items has 24 possible orders." },
    sections: [
      {
        h2: "Number of possible orders",
        table: { headers: ["Items in the list", "Possible orders"], rows: rows([3, 4, 5, 6, 8, 10, 12], (n) => { let x = 1; for (let i = 2; i <= n; i++) x *= i; return [String(n), f(x)]; }) },
        paragraphs: ["With a short list, you will sometimes get the same order back. For 4 items this happens once in 24 shuffles on average. It is not an error."],
      },
      {
        h2: "Ways to use the shuffled list",
        list: [
          "<strong>Pick winners:</strong> shuffle once and take the first lines. Use the first three for three prizes.",
          "<strong>Make teams:</strong> for 12 people in 3 teams, take lines 1–4, 5–8 and 9–12.",
          "<strong>Speaking order:</strong> shuffle names before a class or a meeting.",
          "<strong>Quiz questions:</strong> put one question on each line and keep the answers on the same line.",
        ],
      },
      {
        h2: "Keep the draw fair",
        paragraphs: [
          "Decide the rules before you press the button, and shuffle only once. If you repeat it until you like the result, it is no longer random.",
          "A name that appears twice has twice the chance to come first. Remove duplicates first, unless extra entries are part of the rules.",
          "The shuffled text replaces the original order, and blank lines are removed. Keep a copy if you need the old order. For a public draw, record the screen, because the page saves no history.",
        ],
      },
    ],
    faqs: [
      { q: "Which method does it use?", a: "The Fisher–Yates shuffle with random numbers from the browser's cryptographic generator. It is a standard unbiased method." },
      { q: "Can I shuffle words that are separated by commas?", a: "Not directly. The tool moves whole lines, so put each word on its own line first." },
    ],
  },
  "loan-comparison.html": {
    meta: { directAnswer: `On ₹5,00,000 for 60 months, the EMI is ${inr(emi(5e5, 9, 60))} at 9% and ${inr(emi(5e5, 10.5, 60))} at 10.5%. The gap is ${inr(emi(5e5, 10.5, 60) - emi(5e5, 9, 60))} a month, or about ${inr((emi(5e5, 10.5, 60) - emi(5e5, 9, 60)) * 60)} over the loan.` },
    sections: [
      {
        h2: "A lower EMI can cost more",
        paragraphs: ["The tool compares monthly payments only. Multiply each EMI by its number of months to see the full cost. This table uses ₹5,00,000 at 9%."],
        table: { headers: ["Months", "EMI", "Total interest"], rows: rows([24, 36, 48, 60, 84], (n) => [String(n), inr(emi(5e5, 9, n)), inr(interest(5e5, 9, n))]) },
      },
      {
        h2: "Include the fees",
        paragraphs: [
          "Suppose loan A has the lower rate but charges a processing fee of ₹15,000, and loan B has no fee. In the default example, A saves about ₹22,000 in payments, so it still wins by about ₹7,000. With a fee above ₹22,000, B is cheaper.",
          "The gap also shrinks if you repay early, because a fee is paid at the start and is not returned.",
        ],
      },
      {
        h2: "Questions to ask both lenders",
        list: [
          "Is the rate fixed or floating? If floating, how often does it change?",
          "Is the rate on a reducing balance? A flat rate charges interest on the full amount for the whole term and costs much more.",
          "What is the charge for early repayment?",
          "Is insurance added to the loan, and can you refuse it?",
        ],
      },
    ],
    faqs: [
      { q: "Can I compare loans with different amounts?", a: "Yes, but the EMI gap then mixes the amount and the rate. Compare the total interest per ₹1,00,000 borrowed instead." },
      { q: "Which matters more, the rate or the term?", a: "For total cost, both matter. In the table above, going from 36 to 60 months at the same 9% rate raises the interest by about 70%." },
    ],
  },
  "lottery-numbers.html": {
    meta: { directAnswer: `A 6-from-49 lottery has ${f(choose(49, 6))} possible combinations, so one ticket has a 1 in ${f(choose(49, 6))} chance of the top prize. Random picks do not change that chance.` },
    sections: [
      {
        h2: "Odds of matching every number",
        table: { headers: ["Format", "Combinations"], rows: [["5 from 35", f(choose(35, 5))], ["6 from 42", f(choose(42, 6))], ["6 from 45", f(choose(45, 6))], ["6 from 49", f(choose(49, 6))], ["6 from 59", f(choose(59, 6))], ["5 from 69 plus 1 from 26", f(choose(69, 5) * 26)]] },
        paragraphs: ["The last row is the Powerball format in the US. Game formats change, so confirm yours on the official website."],
      },
      {
        h2: "Games with a bonus ball",
        paragraphs: [
          "Run the tool twice. For a 5 from 69 plus 1 from 26 game, first set the maximum to 69 and pick 5. Then set the maximum to 26 and pick 1.",
          "Do not generate six numbers in one run for such a game. The bonus ball comes from a separate drum, so it may repeat one of the main numbers.",
        ],
      },
      {
        h2: "What random picks can and cannot do",
        list: [
          "<strong>Same odds:</strong> 1, 2, 3, 4, 5, 6 is exactly as likely as any other set.",
          "<strong>No memory:</strong> numbers that have not appeared for weeks are not more likely to come next.",
          "<strong>Possible benefit:</strong> many people choose birthdays, which stop at 31. A random set is less likely to match other players, so a shared jackpot may be split fewer ways.",
        ],
        paragraphs: ["Lotteries pay out less than they take in, so expect to lose money over time. Set a limit before you play. If gambling is causing you harm, contact a support service in your country."],
      },
    ],
    faqs: [
      { q: "Can the same number appear twice in one set?", a: "No. Each number in a set is unique, and the set is sorted from low to high." },
      { q: "Does the tool predict winning numbers?", a: "No. Nothing can predict a fair draw. The tool only makes a random selection." },
    ],
  },
  "mailto-link-builder.html": {
    meta: { directAnswer: "A mailto link looks like mailto:hello@example.com?subject=Hello&body=Message%20here. Clicking it opens the visitor's email app with those fields filled in." },
    sections: [
      {
        h2: "How special characters are written",
        table: { headers: ["Character", "Code in the link"], rows: [["Space", "%20"], ["New line", "%0D%0A"], ["&", "%26"], ["?", "%3F"], ["#", "%23"], ["%", "%25"], ["+", "%2B"]] },
        paragraphs: ["The tool encodes the subject and body for you. Do not write a space as a plus sign: many email apps show the plus sign in the message."],
      },
      {
        h2: "Adding the link to a page",
        list: [
          "<strong>As a link:</strong> put the result in the href attribute of an a tag. Show the email address as the link text, so people can also copy it.",
          "<strong>In HTML code:</strong> write the & between fields as &amp;amp; to keep the code valid.",
          "<strong>Copy recipients:</strong> the tool has no cc field. Add &cc=second@example.com to the end by hand.",
          "<strong>Several recipients:</strong> separate the addresses in the To field with commas and no spaces.",
        ],
      },
      {
        h2: "When to use a form instead",
        paragraphs: [
          "The link does not send anything. The visitor must have an email app set up and must press Send. On a shared computer, nothing useful may open.",
          "An address on a public page can also be collected by spam programs. A contact form avoids both problems.",
          "Keep the body short. Some browsers and apps cut very long links. Attachments and formatted text are not possible with mailto.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the link open the wrong app?", a: "The device decides which app handles mailto links. You can change it in the browser settings or in the default app settings of the system." },
      { q: "Can I leave the To field empty?", a: "Yes. The link then opens a message with the subject and body but no recipient, which is useful for a \"share by email\" link." },
    ],
  },
  "markdown-preview.html": {
    meta: { directAnswer: "Type Markdown and the formatted result appears below as you type. **bold** becomes bold text, # starts a heading and a hyphen starts a list item." },
    sections: [
      {
        h2: "Markdown syntax reference",
        table: { headers: ["You want", "You type"], rows: [["Heading 2", "## Title"], ["Bold", "**text**"], ["Italic", "*text*"], ["Strikethrough", "~~text~~"], ["Link", "[text](address)"], ["Image", "![description](address)"], ["Numbered list", "1. item"], ["Task list", "- [x] done"], ["Quote", "> text"], ["Inline code", "`code`"], ["Code block", "``` on the lines before and after"], ["Table row", "| A | B |"]] },
        paragraphs: ["A table also needs a line such as | --- | --- | below its header row."],
      },
      {
        h2: "Why the preview looks wrong",
        list: [
          "<strong>Lines join together:</strong> one line break does not start a new line. Leave an empty line for a new paragraph, or end the line with two spaces.",
          "<strong>The heading does not work:</strong> put a space after the # signs.",
          "<strong>The list does not start:</strong> leave an empty line before the first item.",
          "<strong>Text turns into a code block:</strong> remove the four spaces at the start of the line.",
        ],
      },
      {
        h2: "Differences from GitHub and other sites",
        paragraphs: [
          "The preview supports the common GitHub additions: tables, task lists and strikethrough. It does not show footnotes, emoji short codes, math or colored code. Fonts and spacing follow this site, so the final page will look different.",
          "Raw HTML in the text is also rendered. Do not paste Markdown from a source you do not trust. GitHub removes many HTML tags that this preview shows.",
        ],
      },
    ],
    faqs: [
      { q: "Is my text saved?", a: "No. It disappears when you reload or close the page. Copy it to a file before you leave." },
      { q: "Can I copy the HTML code?", a: "The page shows the rendered result, not the code. You can select and copy the formatted text into an email or a document." },
    ],
  },
  "markdown-to-text.html": {
    meta: { directAnswer: "The tool removes Markdown marks and keeps the words. \"Some **bold** and [link](address)\" becomes \"Some bold and link\"." },
    sections: [
      {
        h2: "What is removed and what stays",
        table: { headers: ["Markdown", "Plain text result"], rows: [["# Title", "Title"], ["**bold**, *italic*, ~~old~~", "bold, italic, old"], ["[text](address)", "text (the address is removed)"], ["![photo](address)", "Nothing: images are removed"], ["`code`", "code"], ["Code block between ``` lines", "Nothing: the whole block is removed"], ["> quote", "quote"], ["- item or 1. item", "item"], ["snake_case_name", "snake_case_name"]] },
      },
      {
        h2: "When plain text is the better choice",
        list: [
          "<strong>Word counts:</strong> marks and link addresses raise the count of the raw file.",
          "<strong>Plain email and SMS:</strong> readers would see the stars and brackets.",
          "<strong>Form fields and old editors:</strong> many do not understand Markdown.",
          "<strong>Text to speech:</strong> some readers say the symbols aloud.",
        ],
      },
      {
        h2: "Check these points in the output",
        paragraphs: [
          "Link addresses are lost. If the reader needs them, copy the addresses from the original before you send the text.",
          "Numbers in ordered lists are removed too. If your text says \"see step 3\", add the numbers again.",
          "Tables keep their | characters, and horizontal lines such as --- stay. HTML tags inside the Markdown also stay. Delete these by hand.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my code missing?", a: "Blocks between ``` lines are removed on purpose, because code is not normal reading text. Copy the code separately if you need it. Short code between single backticks is kept." },
      { q: "Can I turn plain text back into Markdown?", a: "No. The marks are gone, and the tool cannot guess which words were bold or linked. Keep the original file." },
    ],
  },
  "meta-description-checker.html": {
    meta: { directAnswer: "Aim for a title of about 30–60 characters and a meta description of about 120–160 characters. These are practical guides, not official limits." },
    sections: [
      {
        h2: "How the ranges work",
        table: { headers: ["Text", "Range marked as good", "Too short", "Too long"], rows: [["Title", "30–60 characters", "Space is left unused", "The end may be cut"], ["Description", "120–160 characters", "Google may choose other text", "The end may be cut"]] },
        paragraphs: ["Google cuts text by its width on the screen, not by a character count. Wide letters such as W and M use more space than i and l. A title of 60 capital letters can be cut, while 65 narrow letters may fit. Phones and computers also cut at different points."],
      },
      {
        h2: "Writing a description that earns the click",
        list: [
          "Put the most useful fact in the first 100 characters, so that it survives if the text is cut.",
          "Use the words that people search for. Matching words are often shown in bold.",
          "Say what is on the page: a price, a number, a list or a tool.",
          "Write a different description for each page. If you have thousands of pages, begin with those that get the most impressions.",
        ],
      },
      {
        h2: "Why Google shows different text",
        paragraphs: [
          "Google can replace your description with a sentence from the page if that answers the search better. This is normal and happens often. The same page can show different text for different searches.",
          "Titles can be changed as well, for example when the title tag is very long or repeats the same words. A clear main heading that agrees with the title makes this less likely.",
        ],
      },
    ],
    faqs: [
      { q: "Is the meta description a ranking factor?", a: "Google says it does not use the description for ranking. It can affect how many people click your result." },
      { q: "Do spaces count?", a: "Yes. The tool counts every character, including spaces and punctuation." },
    ],
  },
  "meta-tag-generator.html": {
    meta: { directAnswer: "The generator makes six tags for the head of a page: title, meta description, canonical link, and the Open Graph title, description and URL." },
    sections: [
      {
        h2: "What each tag does",
        table: { headers: ["Tag", "Used for"], rows: [["title", "The browser tab and the usual headline in search results"], ["meta description", "A suggested summary for search results"], ["link rel=canonical", "The preferred address when several URLs show the same content"], ["og:title", "The headline when the page is shared on social media"], ["og:description", "The summary under that headline"], ["og:url", "The address that shares are counted against"]] },
      },
      {
        h2: "Tags you may need to add yourself",
        list: [
          "<strong>og:image:</strong> without it, shared links often have no picture. A common size is 1200 × 630 pixels.",
          "<strong>viewport:</strong> needed for a correct layout on phones.",
          "<strong>charset:</strong> use utf-8, close to the top of the head.",
          "<strong>robots:</strong> add noindex only on pages that must stay out of search results.",
        ],
      },
      {
        h2: "Mistakes that cost traffic",
        paragraphs: [
          "The canonical tag is the riskiest line. If you copy the same block to every page, each page tells Google that another URL is the real one, and it may leave the index. Change the canonical URL on every page and use the full address with https.",
          "Check that the page does not already have these tags. WordPress themes and SEO plugins often add them, and two titles or two canonicals give mixed signals.",
          "Place the tags inside the head element. After you publish, open the page source and confirm that the tags are there.",
        ],
      },
    ],
    faqs: [
      { q: "Should og:title match the title tag?", a: "It can, and the tool uses the same text for both. You may edit og:title to a friendlier version for social media." },
      { q: "Do I need the meta keywords tag?", a: "No. Google does not use it, so the generator leaves it out." },
    ],
  },
  "palindrome-checker.html": {
    meta: { directAnswer: "A palindrome reads the same in both directions. \"Racecar\" is one, and so is \"Never odd or even\" when spaces and capitals are ignored." },
    sections: [
      {
        h2: "Examples to test",
        table: { headers: ["Text", "Letters compared", "Result"], rows: rows(["Racecar", "Never odd or even", "Step on no pets", "Was it a car or a cat I saw?", "12321", "Palindrome", "2026"], (s) => { const x = s.toLowerCase().replace(/[^a-z0-9]/g, ""); return [s, x, x === [...x].reverse().join("") ? "Palindrome" : "Not a palindrome"]; }) },
      },
      {
        h2: "Rules this checker follows",
        list: [
          "Spaces, punctuation and symbols are removed.",
          "Capital and small letters are equal.",
          "Accents on Latin letters are ignored, as is usual for French and Spanish palindromes.",
          "Digits count, so dates and numbers can be tested.",
        ],
        paragraphs: ["The rules match those used for phrase palindromes. If a programming exercise treats spaces or capitals as different, the answer may not agree with this page."],
      },
      {
        h2: "Writing the check in code",
        paragraphs: [
          "The simple way is to clean the text, reverse it and compare. This is what the tool does.",
          "A second way uses two positions, one at each end. Compare the characters, move both positions inward and stop at the first difference. It uses less memory because no reversed copy is made.",
          "Decide what to do with empty text. Many code exercises call an empty string a palindrome. This page asks for some text instead.",
        ],
      },
    ],
    faqs: [
      { q: "Can a palindrome have an even number of letters?", a: "Yes. \"Noon\" has four letters. With an odd number, the middle letter has no partner and can be anything." },
      { q: "Does it work in scripts such as Hindi?", a: "Only partly. Vowel signs are separate characters in the computer, so a word that looks symmetrical may fail." },
    ],
  },
  "pincode-format.html": {
    meta: { directAnswer: "An Indian PIN code has exactly 6 digits and never starts with 0. For example, 110001 is in New Delhi and 400001 is in Mumbai." },
    sections: [
      {
        h2: "What the first digit tells you",
        table: { headers: ["First digit", "Region"], rows: [["1", "Delhi, Haryana, Punjab, Himachal Pradesh, Jammu and Kashmir, Ladakh, Chandigarh"], ["2", "Uttar Pradesh, Uttarakhand"], ["3", "Rajasthan, Gujarat"], ["4", "Maharashtra, Goa, Madhya Pradesh, Chhattisgarh"], ["5", "Andhra Pradesh, Telangana, Karnataka"], ["6", "Tamil Nadu, Kerala, Puducherry"], ["7", "West Bengal, Odisha and the north-eastern states"], ["8", "Bihar, Jharkhand"], ["9", "Army Postal Service"]] },
        paragraphs: ["The first two digits narrow the area, the first three identify a sorting district and the last three identify the delivery post office."],
      },
      {
        h2: "What the check covers",
        list: [
          "<strong>Passes:</strong> six digits, with the first from 1 to 9.",
          "<strong>Fails:</strong> five digits, letters, or a first digit of 0.",
          "<strong>Type it without a space:</strong> 110 001 is a common way to print the code, but the box takes six characters only.",
        ],
      },
      {
        h2: "A correct format is not a real address",
        paragraphs: [
          "The number 999999 passes the test, although it is not a normal delivery area. To confirm that a code exists and matches a locality, use the PIN code search on the India Post website.",
          "For an online form, check the format first and then compare the PIN with the state. A code that starts with 6 for an address in Bihar is almost certainly a typing mistake.",
          "Store PIN codes as text in spreadsheets and databases. They are labels, and you never add them.",
        ],
      },
    ],
    faqs: [
      { q: "What does PIN stand for?", a: "Postal Index Number. India introduced the system on August 15, 1972." },
      { q: "Can two localities share a PIN code?", a: "Yes. One code covers the area of a delivery post office, which can include several localities or villages." },
    ],
  },
  "profit-margin.html": {
    meta: { directAnswer: "Margin = profit ÷ selling price. Markup = profit ÷ cost. An item that costs 50 and sells for 80 has a profit of 30, a margin of 37.50% and a markup of 60.00%." },
    sections: [
      {
        h2: "Markup needed for a target margin",
        table: { headers: ["Target margin", "Markup on cost", "Price if cost is 50"], rows: rows([10, 20, 25, 30, 40, 50, 60, 75], (m) => [`${m}%`, `${f((m / (100 - m)) * 100, 2)}%`, f(50 / (1 - m / 100), 2)]) },
        paragraphs: ["Price = cost ÷ (1 − margin). For a 40% margin on a cost of 50, divide 50 by 0.6. The price is 83.33."],
      },
      {
        h2: "The mistake that loses money",
        paragraphs: ["Adding 30% to the cost does not give a 30% margin. A cost of 50 plus 30% is 65. The profit is 15, and 15 ÷ 65 is a margin of only 23.08%. For a true 30% margin, the price must be 71.43."],
      },
      {
        h2: "Effect of a discount",
        paragraphs: ["A discount comes straight out of profit. In the default example, 10% off reduces the price from 80 to 72. The profit falls from 30 to 22, which is 26.7% less. The margin drops to 30.56%."],
        list: [
          "<strong>Before tax:</strong> use the price without GST, VAT or sales tax. That money is not yours.",
          "<strong>Full unit cost:</strong> include shipping, packaging and payment fees.",
          "<strong>Gross and net:</strong> the result is a gross margin. Rent, salaries and advertising are not included.",
        ],
      },
    ],
    faqs: [
      { q: "Can a margin be more than 100%?", a: "No, unless the cost is negative. Markup has no upper limit: buying at 10 and selling at 50 is a 400% markup and an 80% margin." },
      { q: "What does a negative result mean?", a: "The selling price is below the cost, so each sale loses money." },
    ],
  },
  "quadratic-solver.html": {
    meta: { directAnswer: "For ax² + bx + c = 0, x = (−b ± √(b² − 4ac)) ÷ 2a. With a = 1, b = −3 and c = 2, the roots are x = 2 and x = 1." },
    sections: [
      {
        h2: "What the discriminant tells you",
        paragraphs: ["The discriminant is D = b² − 4ac. It decides how many real roots there are."],
        table: { headers: ["Equation", "D", "Real roots"], rows: rows([[1, -3, 2, "x² − 3x + 2 = 0"], [1, -4, 4, "x² − 4x + 4 = 0"], [1, 2, 5, "x² + 2x + 5 = 0"], [2, 3, -2, "2x² + 3x − 2 = 0"]], ([a, b, c, t]) => { const D = b * b - 4 * a * c, s = Math.sqrt(D); return [t, String(D).replace("-", "−"), D < 0 ? "None" : D === 0 ? `One double root: ${-b / (2 * a)}` : `${(-b + s) / (2 * a)} and ${(-b - s) / (2 * a)}`.replace("-", "−")]; }) },
      },
      {
        h2: "Worked example with the default values",
        list: [
          "D = (−3)² − 4 × 1 × 2 = 9 − 8 = 1.",
          "√D = 1.",
          "x1 = (3 + 1) ÷ 2 = 2 and x2 = (3 − 1) ÷ 2 = 1.",
          "Check: 2² − 3 × 2 + 2 = 0 and 1² − 3 × 1 + 2 = 0.",
        ],
        paragraphs: ["The sum of the roots is always −b ÷ a and their product is c ÷ a. Here that is 3 and 2, which is a quick way to check any answer."],
      },
      {
        h2: "Before you enter the numbers",
        paragraphs: [
          "Move everything to one side first. For x² = 5x − 6, enter a = 1, b = −5 and c = 6. If a term is missing, its value is 0. The most common mistake is a wrong sign on b or c.",
          "Two real roots are shown with six decimals. √2, for example, appears as 1.414214, so keep the root form if your teacher asks for an exact answer.",
        ],
      },
    ],
    faqs: [
      { q: "What if there are no real roots?", a: "The graph does not touch the x-axis. The complex roots are −b ÷ 2a ± (√(−D) ÷ 2a) i. For x² + 2x + 5 = 0, they are −1 ± 2i." },
      { q: "Why can a not be 0?", a: "Without the x² term the equation is linear. Solve bx + c = 0 as x = −c ÷ b." },
    ],
  },
  "random-number.html": {
    meta: { directAnswer: "The tool returns one whole number between the minimum and the maximum, and both ends are included. From 1 to 100, each number has a 1% chance." },
    sections: [
      {
        h2: "Useful ranges",
        table: { headers: ["Purpose", "Min", "Max", "Chance of each number"], rows: rows([["Coin flip", 0, 1], ["Six-sided die", 1, 6], ["Month", 1, 12], ["One of 30 students", 1, 30], ["Percentage roll", 1, 100], ["Four-digit code", 1000, 9999]], ([n, a, b]) => [n, String(a), String(b), `1 in ${f(b - a + 1)}`]) },
      },
      {
        h2: "Repeats are normal",
        paragraphs: [
          "Every press is independent, so the same number can come up again. It happens sooner than most people expect. This table shows the chance of at least one repeat when you draw from 1 to 100."],
        table: { headers: ["Number of draws", "Chance of a repeat"], rows: rows([5, 10, 13, 20, 30], (d) => [String(d), `${f(repeatChance(100, d), 1)}%`]) },
      },
      {
        h2: "Running a fair draw",
        list: [
          "Give each entry a number, starting at 1 with no gaps.",
          "Set the maximum to the number of entries.",
          "Decide in advance what happens if a number repeats. The usual rule is to draw again.",
          "Press the button once for each prize and write the result down, because the page keeps no history.",
        ],
        paragraphs: ["If you need several different numbers at the same time, shuffle a list of numbers instead. If you enter decimals, the tool uses only the whole numbers inside the range."],
      },
    ],
    faqs: [
      { q: "Is the result really random?", a: "It comes from the browser's cryptographic generator, which is designed to be unpredictable. That is suitable for games, samples and prize draws." },
      { q: "Can I use negative numbers?", a: "Yes. A range from −10 to 10 has 21 possible results, including 0." },
    ],
  },
  "ratio-simplifier.html": {
    meta: { directAnswer: "Divide both numbers by their greatest common divisor. For 10:15 the divisor is 5, so the ratio is 2:3." },
    sections: [
      {
        h2: "Examples from everyday use",
        table: { headers: ["Ratio", "Divide by", "Simplest form", "Where you see it"], rows: rows([[1920, 1080, "Full HD screen"], [1024, 768, "Older monitor or tablet"], [3000, 2000, "Photo from many cameras"], [250, 1000, "Concentrate and water in ml"], [18, 24, "Students in two classes"], [7, 9, "Already in simplest form"]], ([a, b, n]) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return [`${a}:${b}`, String(x), `${a / x}:${b / x}`, n]; }) },
      },
      {
        h2: "Finding the divisor by hand",
        list: [
          "Divide the larger number by the smaller one and keep the remainder: 15 ÷ 10 leaves 5.",
          "Divide the previous divisor by the remainder: 10 ÷ 5 leaves 0.",
          "When the remainder is 0, the last divisor is the answer. Here it is 5.",
        ],
      },
      {
        h2: "Using a simplified ratio",
        paragraphs: [
          "To scale up, multiply both sides by the same number. A 2:3 mix with 8 parts of the first item needs 12 parts of the second.",
          "To split a total, add the parts. Sharing 500 in the ratio 2:3 gives 5 parts of 100, so the shares are 200 and 300. The ratio 2:3 does not mean two thirds of the total: the first share is 2/5.",
          "Use the same unit on both sides. 50 cm to 2 m is 50:200, which is 1:4, not 25:1. Order also matters, because 2:3 and 3:2 are different.",
        ],
      },
    ],
    faqs: [
      { q: "Can I enter decimals?", a: "Yes. 1.5 and 2 give 3:4. The tool first multiplies both numbers by a power of 10 to make them whole." },
      { q: "How do I simplify a ratio with three numbers?", a: "Find a number that divides all three. For 12:18:30 it is 6, so the result is 2:3:5. This tool handles two numbers at a time." },
    ],
  },
  "reverse-text.html": {
    meta: { directAnswer: "Reverse characters turns \"Hello world\" into \"dlrow olleH\". Reverse word order turns it into \"world Hello\"." },
    sections: [
      {
        h2: "The two modes compared",
        table: { headers: ["Input", "Reverse characters", "Reverse word order"], rows: rows(["Hello world", "one two three", "stressed", "2026-01-31", "Step on no pets"], (s) => [s, [...s].reverse().join(""), s.split(" ").reverse().join(" ")]) },
        paragraphs: ["Word order mode works on spaces only. Text joined by hyphens counts as one word."],
      },
      {
        h2: "Details that may surprise you",
        list: [
          "<strong>Several lines, characters:</strong> the whole text is reversed, so the last line comes first.",
          "<strong>Several lines, words:</strong> line breaks and double spaces become single spaces.",
          "<strong>Capitals and punctuation:</strong> they move with their characters. \"Hi!\" becomes \"!iH\".",
          "<strong>Emoji and accents:</strong> each visible character is kept whole in current browsers.",
        ],
        paragraphs: ["The result replaces your text. Press the character button again to get the original back. Word order can be undone the same way, but lost line breaks do not return."],
      },
      {
        h2: "What people use it for",
        paragraphs: [
          "Common uses are word games, simple puzzles, test data for programmers and checking whether a phrase is a palindrome.",
          "Reversed text is not a way to hide information. Anyone can read it back in seconds, so do not use it for passwords or private notes.",
          "It is also not mirror writing. The letters change order but are not flipped. Mirror writing needs special characters or an image editor.",
        ],
      },
    ],
    faqs: [
      { q: "Can I reverse the order of lines only?", a: "Not with this tool. Both modes work on characters or words, not on lines." },
      { q: "Will Arabic or Hebrew look right?", a: "The characters are reversed in memory, but the screen still shows them from right to left. The letters may also join differently, so the result can look odd." },
    ],
  },
  "robots-txt-generator.html": {
    meta: { directAnswer: "robots.txt is a plain text file at the root of a site, for example example.com/robots.txt. It tells crawlers which paths they may request. It does not remove pages from search results." },
    sections: [
      {
        h2: "What each line means",
        table: { headers: ["Line", "Meaning"], rows: [["User-agent: *", "The rules below apply to all crawlers"], ["Allow: /", "Everything may be crawled unless a longer rule blocks it"], ["Disallow: /admin/", "Do not crawl addresses that start with /admin/"], ["Disallow: /*.pdf$", "Do not crawl addresses that end in .pdf (Google and Bing)"], ["Disallow: /", "Do not crawl anything on this site"], ["Sitemap: ...", "Full address of your sitemap"]] },
        paragraphs: ["Google follows the most specific matching rule. That is why Allow: / and Disallow: /admin/ can be used together. Paths are case-sensitive, so /Admin/ and /admin/ are different."],
      },
      {
        h2: "Blocking crawling is not blocking indexing",
        paragraphs: [
          "Google can still list a blocked address if other sites link to it, usually without a description. To keep a page out of results, allow crawling and add a noindex tag to the page.",
          "The file is public, so do not list secret folders in it. Bad bots ignore it. Use a password for private areas.",
        ],
      },
      {
        h2: "Check before you upload",
        list: [
          "If you clear the \"Allow all\" box, the file blocks the entire site. Use that only for a test site.",
          "Do not block CSS and JavaScript folders. Google needs them to see the page as visitors do.",
          "Each subdomain needs its own file.",
          "The tool assumes your sitemap is at /sitemap.xml. Change the line if it is somewhere else.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need a robots.txt file?", a: "No. Without one, crawlers may visit everything. It is useful for pointing to a sitemap and for keeping crawlers out of endless search or filter pages." },
      { q: "How soon do changes take effect?", a: "Google generally keeps a cached copy for up to 24 hours, so allow about a day." },
    ],
  },
  "roi-calculator.html": {
    meta: { directAnswer: "ROI = (amount returned − cost) ÷ cost × 100. If you invest 1,000 and get back 1,500, the ROI is 50%." },
    sections: [
      {
        h2: "Enter the full amount returned, not the profit",
        paragraphs: ["The field called \"Gain from investment\" means everything you received, including your original money. The tool subtracts the cost for you. If you enter only the profit of 500 with a cost of 1,000, you get −50%, which is wrong."],
        table: { headers: ["Cost", "Amount returned", "Profit", "ROI"], rows: rows([[1000, 1500], [1000, 1000], [1000, 750], [2000, 5000], [25000, 28000]], ([c, g]) => [f(c), f(g), f(g - c).replace("-", "−"), `${f(((g - c) / c) * 100, 2)}%`.replace("-", "−")]) },
      },
      {
        h2: "ROI ignores time",
        paragraphs: ["A 50% return in one year is much better than 50% in ten years, yet the ROI is the same. To compare fairly, convert it to a yearly rate: (1 + ROI)^(1 ÷ years) − 1."],
        table: { headers: ["Time to earn 50%", "Yearly rate"], rows: rows([1, 2, 3, 5, 10], (y) => [y === 1 ? "1 year" : `${y} years`, `${f(cagr(1, 1.5, y), 2)}%`]) },
      },
      {
        h2: "Costs that people forget",
        list: [
          "<strong>Investments:</strong> trading fees, fund charges and tax on the gain.",
          "<strong>Property:</strong> repairs, insurance, agent fees and empty months.",
          "<strong>Marketing:</strong> staff time and the cost of the goods sold. Revenue alone makes a campaign look better than it was.",
          "<strong>Equipment:</strong> training, maintenance and resale value at the end.",
        ],
      },
    ],
    faqs: [
      { q: "What is a good ROI?", a: "It depends on the risk, the time and your other options. Compare it with what the same money could earn elsewhere over the same period." },
      { q: "Is ROI the same as ROAS?", a: "No. ROAS is revenue ÷ ad spend. A ROAS of 4 means 4 of revenue for each 1 spent, before the cost of the goods is counted." },
    ],
  },
  "rot13-encoder.html": {
    meta: { directAnswer: "ROT13 replaces each letter with the one 13 places further on in the alphabet. \"Hello World\" becomes \"Uryyb Jbeyq\". Applying it twice returns the original." },
    sections: [
      {
        h2: "Letter table",
        table: { headers: ["Original", "ROT13"], rows: rows(["ABCDEFGHIJKLM", "NOPQRSTUVWXYZ", "abcdefghijklm", "nopqrstuvwxyz"], (s) => [s, rot13(s)]) },
        paragraphs: ["The alphabet has 26 letters and 13 is exactly half, so the same step encodes and decodes. That is why the tool has only one button."],
      },
      {
        h2: "Example words",
        table: { headers: ["Text", "Result"], rows: rows(["spoiler", "The answer is 42", "why?", "café"], (s) => [s, rot13(s)]) },
        paragraphs: ["Digits, spaces, punctuation and accented letters do not change. Capitals stay capitals. Text in Hindi, Arabic or other scripts is not affected at all."],
      },
      {
        h2: "What ROT13 is good for",
        list: [
          "<strong>Spoilers and puzzle answers:</strong> readers must choose to decode them.",
          "<strong>Geocaching hints:</strong> the game has long used ROT13 for its hints.",
          "<strong>Learning:</strong> it is a simple first example of a substitution cipher.",
          "<strong>Not for security:</strong> there is no key, and anyone can decode the text at once. Never use it for passwords, API keys or personal data.",
        ],
      },
    ],
    faqs: [
      { q: "Is ROT13 the same as a Caesar cipher?", a: "It is a Caesar cipher with a fixed shift of 13. A Caesar cipher with another shift needs the opposite shift to decode." },
      { q: "Does using it twice make it stronger?", a: "No. Two rounds give back the original text, so double ROT13 is no change at all." },
    ],
  },
  "rule-of-72.html": {
    meta: { directAnswer: "Years to double ≈ 72 ÷ annual return in percent. At 8% a year, money doubles in about 9 years." },
    sections: [
      {
        h2: "Estimate and exact time",
        table: { headers: ["Annual return", "Rule of 72", "Exact, compounded yearly"], rows: rows([1, 2, 4, 6, 8, 10, 12, 18, 24, 36], (r) => [`${r}%`, `${f(72 / r, 1)} years`, `${f(Math.log(2) / Math.log(1 + r / 100), 1)} years`]) },
        paragraphs: ["The rule is closest at about 8%. It is slightly too long at low rates and too short at high rates, but the error is small between 4% and 12%."],
      },
      {
        h2: "Other ways to use it",
        list: [
          "<strong>Needed return:</strong> 72 ÷ years. To double your money in 6 years, you need about 12% a year.",
          "<strong>Inflation:</strong> at 6% inflation, prices double in about 12 years, so cash loses half its buying power.",
          "<strong>Debt:</strong> a card balance at 36% a year doubles in a little over 2 years if nothing is paid.",
          "<strong>Fees:</strong> a fund that earns 8% and charges 2% leaves 6%. Doubling then takes 12 years, not 9.",
        ],
      },
      {
        h2: "Limits",
        paragraphs: [
          "The rule assumes the same return every year and that all gains are reinvested. Shares and funds do not grow evenly, so the real time can be much shorter or longer.",
          "It covers a single amount. If you add money each month, use a savings or SIP calculator. Use the return after tax to see how fast your own money grows.",
        ],
      },
    ],
    faqs: [
      { q: "Why 72 and not 69.3?", a: "69.3 is exact for continuous compounding. 72 fits yearly compounding at common rates and divides easily by 2, 3, 4, 6, 8, 9 and 12." },
      { q: "How long does it take to grow four times?", a: "Two doublings. At 8% that is about 18 years." },
    ],
  },
  "sort-lines.html": {
    meta: { directAnswer: "The tool sorts lines A to Z or Z to A. Capital and small letters are treated as equal, and empty lines are removed." },
    sections: [
      {
        h2: "Numbers are sorted as text",
        paragraphs: ["The sort compares character by character. \"10\" comes before \"2\" because 1 comes before 2. Add leading zeros to fix this, so that all numbers have the same length."],
        table: { headers: ["You enter", "Sorted A to Z", "With leading zeros"], rows: [["item 1", "item 1", "item 01"], ["item 2", "item 10", "item 02"], ["item 10", "item 2", "item 10"]] },
      },
      {
        h2: "Order of different characters",
        list: [
          "<strong>First:</strong> lines that start with a space or a symbol such as - or #.",
          "<strong>Next:</strong> lines that start with a digit.",
          "<strong>Then:</strong> letters, with apple before Banana.",
          "<strong>Accented letters:</strong> É is normally placed with E. The exact position follows the language of your browser.",
        ],
        paragraphs: ["If a line appears at the top for no clear reason, look for a space at its start."],
      },
      {
        h2: "Sorting names and dates",
        paragraphs: [
          "The sort begins at the first character of each line. To sort people by last name, write \"Khan, Asha\" and not \"Asha Khan\".",
          "Dates sort correctly only in the form 2026-01-31. Dates such as 31/01/2026 are ordered by day first, which mixes months and years.",
          "Rows copied from a spreadsheet stay together, because each row is one line. They are sorted by the first column.",
        ],
      },
    ],
    faqs: [
      { q: "Does sorting remove duplicates?", a: "No, but it puts equal lines next to each other, so they are easy to see." },
      { q: "Can I undo the sort?", a: "No. The sorted text replaces your list, so keep a copy if the original order matters." },
    ],
  },
  "tdee-calculator.html": {
    meta: { directAnswer: `TDEE = BMR × activity factor. For a 30-year-old man of 70 kg and 170 cm with moderate activity, BMR is about ${f(Math.round(mifflin(true, 70, 170, 30)))} kcal and TDEE is about ${f(Math.round(mifflin(true, 70, 170, 30) * 1.55))} kcal a day.` },
    sections: [
      {
        h2: "TDEE by activity level",
        paragraphs: ["Both examples are 30 years old, 70 kg and 170 cm. The numbers are kcal per day."],
        table: { headers: ["Activity", "Factor", "Man", "Woman"], rows: rows([["Sedentary: desk work, little exercise", 1.2], ["Light: exercise 1–3 days a week", 1.375], ["Moderate: exercise 3–5 days a week", 1.55], ["Very active: exercise 6–7 days a week", 1.725], ["Athlete: hard daily training or physical work", 1.9]], ([n, a]) => [n, String(a), f(Math.round(mifflin(true, 70, 170, 30) * a)), f(Math.round(mifflin(false, 70, 170, 30) * a))]) },
      },
      {
        h2: "The Mifflin-St Jeor formula",
        list: [
          "<strong>Men:</strong> 10 × weight (kg) + 6.25 × height (cm) − 5 × age + 5.",
          "<strong>Women:</strong> 10 × weight (kg) + 6.25 × height (cm) − 5 × age − 161.",
        ],
        paragraphs: ["BMR is the energy your body uses at complete rest. TDEE adds movement, exercise and digestion. For pounds, divide by 2.205 to get kilograms. For inches, multiply by 2.54 to get centimeters."],
      },
      {
        h2: "How to use the estimate",
        paragraphs: [
          "Treat TDEE as a starting point for keeping your weight stable. Eat close to that amount for two to three weeks and watch your average weight. If it changes, adjust by 100 to 200 kcal.",
          "The activity level is the largest source of error. Many people choose one that is too high. If you are between two levels, start with the lower one.",
          "The formula is for adults. It can be wrong for very muscular people, during pregnancy or breastfeeding, and with some medical conditions. Ask a doctor or dietitian before a large change in what you eat.",
        ],
      },
    ],
    faqs: [
      { q: "Should I add exercise calories to my TDEE?", a: "No. The activity factor already includes your usual exercise. Adding it again counts it twice." },
      { q: "Should I recalculate after my weight changes?", a: "Yes. Each kilogram changes BMR by 10 kcal a day, so a new estimate after a change of about 5 kg is reasonable." },
    ],
  },
  "test-credit-card-generator.html": {
    meta: { directAnswer: "The tool makes 16-digit numbers that pass the Luhn check: Visa numbers start with 4 and Mastercard numbers with 51. They are for testing forms and cannot be used to pay." },
    sections: [
      {
        h2: "Which numbers to use for which test",
        table: { headers: ["Test", "Use"], rows: [["Form accepts a valid number", "A number from this page"], ["Form shows the right card logo", "One Visa and one Mastercard number from this page"], ["Form rejects a typing mistake", "Change the last digit of a generated number"], ["Payment succeeds in a sandbox", "The test numbers published by your payment provider"], ["Payment is declined or needs 3-D Secure", "The provider's special test numbers"]] },
        paragraphs: ["Payment sandboxes normally accept only their own list. Stripe, for example, publishes 4242 4242 4242 4242 for a successful Visa payment. A random number will usually be refused there."],
      },
      {
        h2: "How the Luhn digit is calculated",
        list: [
          "Start from the right of the first 15 digits.",
          "Double every second digit, beginning with the rightmost. If the result is above 9, subtract 9.",
          "Add all digits. The last digit is what you add to reach a multiple of 10.",
        ],
        paragraphs: ["The check finds typing mistakes. It does not show that a card exists or has money."],
      },
      {
        h2: "Rules for safe testing",
        paragraphs: [
          "Use these numbers only in development and test systems. Do not enter them on a live website or use them to start free trials. A random number could by chance match a number that a bank has issued.",
          "Never use real customer cards in a test system. The tool gives no expiry date, security code or name. In most sandboxes, any future date and any three digits work, but read your provider's guide.",
        ],
      },
    ],
    faqs: [
      { q: "Can I buy something with a generated number?", a: "No. The number is not linked to an account, a bank or a balance. Trying to pay with it can be treated as fraud." },
      { q: "Do all Mastercard numbers start with 51?", a: "No. They start with 51 to 55 or with 2221 to 2720. Test your form with the 2-series too, because older validation rules reject it." },
    ],
  },
  "text-joiner.html": {
    meta: { directAnswer: "The tool joins separate lines into one line and puts your delimiter between them. With \", \" the lines apple, banana and cherry become \"apple, banana, cherry\"." },
    sections: [
      {
        h2: "Delimiters for common jobs",
        table: { headers: ["Job", "Delimiter", "Result"], rows: rows([["Sentence or tags", ", "], ["Email recipients in Outlook", "; "], ["Search with alternatives", " OR "], ["Regular expression", "|"], ["Path or breadcrumb", " > "], ["No gap", ""]], ([j, d]) => [j, d === "" ? "(empty)" : d === ", " ? "comma and space" : d === "; " ? "semicolon and space" : d.trim(), ["apple", "banana", "cherry"].join(d)]) },
      },
      {
        h2: "Making a quoted list for SQL",
        list: [
          "Set the delimiter to ', ' including both quote marks.",
          "Join the lines. The middle of the list is now correct.",
          "Add one quote mark at the start and one at the end: 'apple', 'banana', 'cherry'.",
        ],
        paragraphs: ["If a value contains a quote mark itself, such as O'Brien, write it twice in SQL. In program code, use query parameters instead of a joined string."],
      },
      {
        h2: "Behavior to know about",
        paragraphs: [
          "Empty lines are skipped, so you do not get two delimiters in a row. A line that contains only spaces is not empty and is kept. Spaces at the start or end of a line are also kept.",
          "The delimiter goes between items only. There is none after the last one.",
          "The delimiter is used exactly as typed. Typing \\n or \\t adds those two characters, not a line break or a tab. For CSV files, values that contain a comma must be in double quotes, and the tool does not add them.",
        ],
      },
    ],
    faqs: [
      { q: "How do I join a column from Excel?", a: "Copy the column and paste it into the box. Each cell becomes one line. Then choose the delimiter and join." },
      { q: "Can I add text before every item?", a: "Put it in the delimiter, then add it once by hand before the first item. For hashtags, use a space and # as the delimiter." },
    ],
  },
  "unit-converter.html": {
    meta: { directAnswer: `10 km = ${f(10 * 0.621371, 2)} miles, 10 kg = ${f(10 * 2.20462, 2)} lb and 10 °C = 50 °F. Use the Direction menu to convert the other way.` },
    sections: [
      {
        h2: "Distance and weight table",
        table: { headers: ["Value", "km to miles", "miles to km", "kg to lb", "lb to kg"], rows: rows([1, 5, 10, 25, 50, 100], (v) => [String(v), f(v * 0.621371, 2), f(v / 0.621371, 2), f(v * 2.20462, 2), f(v / 2.20462, 2)]) },
      },
      {
        h2: "Temperature reference points",
        table: { headers: ["Celsius", "Fahrenheit", "Meaning"], rows: rows([[-40, "Both scales show the same number"], [0, "Water freezes"], [20, "Room temperature"], [37, "Typical body temperature"], [100, "Water boils at sea level"], [180, "Common oven setting"]], ([c, n]) => [`${c} °C`.replace("-", "−"), `${f((c * 9) / 5 + 32, 1)} °F`.replace("-", "−"), n]) },
        paragraphs: ["Temperature needs two steps because the scales start at different points: multiply by 9/5, then add 32. A change of 10 °C is a change of 18 °F, without adding 32."],
      },
      {
        h2: "Quick estimates without the tool",
        list: [
          "<strong>Miles to km:</strong> multiply by 1.6. 60 mph is about 96 km/h.",
          "<strong>kg to lb:</strong> double the number and add 10%. 70 kg is about 154 lb.",
          "<strong>°C to °F:</strong> double it and add 30. This is close for weather, but not for ovens.",
        ],
        paragraphs: ["The tool shows four decimals. That is more than most measurements justify, so round the answer to match your input. Conversion factors are accurate to six digits."],
      },
    ],
    faqs: [
      { q: "Is a nautical mile the same as a mile?", a: "No. This tool uses the land mile, which is 1.609 km. A nautical mile is 1.852 km." },
      { q: "Is a pound a weight or a mass?", a: "In daily use and in this tool, it is a unit of mass: 1 lb = 0.4536 kg. Pound-force is a different unit used in engineering." },
    ],
  },
  "upi-id-format.html": {
    meta: { directAnswer: "A UPI ID has the form name@handle, for example name@oksbi. The part after @ identifies the bank or payment app and has no dot, unlike an email address." },
    sections: [
      {
        h2: "What passes and what fails",
        table: { headers: ["Entry", "Result", "Reason"], rows: rows([["name@oksbi", "Two valid parts"], ["asha.k-22@ybl", "Dots, hyphens and digits are allowed before @"], ["asha@gmail.com", "This is an email address: the handle has a dot"], ["asha k@oksbi", "A space is not allowed"], ["9876543210", "There is no @handle"], ["a@ybl", "The first part needs at least 2 characters"]], ([s, r]) => [s, /^[a-z0-9.\-_]{2,256}@[a-z]{2,64}$/.test(s) ? "Valid" : "Invalid", r]) },
        paragraphs: ["Capital letters are accepted, because the tool changes them to small letters first. The check allows only letters in the handle."],
      },
      {
        h2: "Format is not proof of an account",
        paragraphs: ["The page does not contact NPCI or any bank. A well-formed ID may not exist, or it may belong to someone else. The real check happens in your UPI app, which shows the registered name before you pay. Compare that name with the person you expect."],
      },
      {
        h2: "Staying safe with UPI",
        list: [
          "<strong>Receiving money needs no PIN.</strong> If someone asks you to enter your UPI PIN to receive a payment, it is a scam.",
          "<strong>Look at similar names:</strong> fraudsters use IDs that look like those of shops or support desks.",
          "<strong>Send a small amount first</strong> when you pay a new person a large sum.",
          "<strong>Never share</strong> your PIN or a one-time password. Sharing your UPI ID alone does not let anyone take money.",
        ],
      },
    ],
    faqs: [
      { q: "Where do I find my UPI ID?", a: "Open your UPI app and look in your profile or bank account settings. One person can have several IDs in different apps." },
      { q: "Is a UPI ID the same as a VPA?", a: "Yes. VPA means Virtual Payment Address and is the technical name for a UPI ID." },
    ],
  },
  "url-parser.html": {
    meta: { directAnswer: "A URL is made of a protocol, host, path, query and hash. In https://thetoolhq.com/word-counter/?ref=home, the host is thetoolhq.com, the path is /word-counter/ and the query is ref=home." },
    sections: [
      {
        h2: "Parts of a longer URL",
        paragraphs: ["Example: https://shop.example.com:8080/items?id=42&sort=price%20low#reviews"],
        table: { headers: ["Part", "Value", "Note"], rows: [["Protocol", "https:", "Decides how to connect"], ["Host", "shop.example.com:8080", "Includes the port if it is not the default"], ["Path", "/items", "Can be case-sensitive"], ["Query params", "id=42 and sort=price low", "Shown decoded: %20 is a space"], ["Hash", "#reviews", "Stays in the browser and is not sent to the server"]] },
      },
      {
        h2: "Problems this page helps you find",
        list: [
          "<strong>Tracking tags:</strong> check that utm_source, utm_medium and utm_campaign are present and spelled correctly.",
          "<strong>Two question marks:</strong> only the first starts the query. The second becomes part of a value, so use & for later parameters.",
          "<strong>Parameters after the #:</strong> they belong to the hash, and the server never receives them.",
          "<strong>Repeated names:</strong> tag=a&tag=b is allowed, and both values are listed. Servers handle this in different ways.",
        ],
      },
      {
        h2: "Reading a suspicious link",
        paragraphs: [
          "Look at the end of the host, just before the first slash. In paypal.com.example.net, the real domain is example.net. A familiar name on the left proves nothing.",
          "The page only reads the text of the address. It does not open it, follow redirects or check it for malware.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my address reported as invalid?", a: "The protocol is probably missing. Enter https://example.com, not example.com." },
      { q: "What does %2F mean in a URL?", a: "It is an encoded slash. Special characters inside a value are written as % and two hexadecimal digits." },
    ],
  },
  "word-frequency.html": {
    meta: { directAnswer: "The tool counts how often each word appears and lists the 30 most frequent words. Capitals are ignored, so \"The\" and \"the\" are one word." },
    sections: [
      {
        h2: "How words are counted",
        table: { headers: ["In your text", "Counted as"], rows: [["Apple, apple, APPLE", "apple, 3 times"], ["don't", "One word"], ["well-known", "well and known"], ["run, runs, running", "Three different words"], ["café", "café, with its accent"], ["2026", "2026, as a word"]] },
        paragraphs: ["Languages without spaces between words, such as Chinese, Japanese and Thai, are not split correctly."],
      },
      {
        h2: "What to look for in the list",
        list: [
          "<strong>Function words on top:</strong> the, of, and, to and a lead almost every English text. This is normal.",
          "<strong>The first topic word:</strong> it should match the subject of your page or essay. If it does not, the text may have lost its focus.",
          "<strong>Filler words:</strong> very, really, just and actually can often be deleted.",
          "<strong>Unusual repeats:</strong> if a rare word appears five times on one page, readers notice it. Use a synonym or restructure the sentence.",
        ],
      },
      {
        h2: "Frequency and keyword density",
        paragraphs: [
          "Density = count of the word ÷ total words × 100. A word used 12 times in 800 words has a density of 1.5%.",
          "There is no ideal density for search engines. Repeating a phrase to reach a target makes the text worse, and Google treats obvious keyword stuffing as spam. Use the list to find words that you repeat too often, not to add more.",
        ],
      },
    ],
    faqs: [
      { q: "Can it count phrases?", a: "No. It counts single words. Use the search function of your editor to count a phrase." },
      { q: "What order is used for equal counts?", a: "Words with the same count appear in the order in which they first occur in your text." },
    ],
  },
  "world-clock.html": {
    meta: { directAnswer: "The page shows the current date and time in Kolkata, New York, Los Angeles, London, Berlin, Tokyo, Sydney and UTC. It adjusts for daylight saving time automatically." },
    sections: [
      {
        h2: "Time difference from UTC",
        table: { headers: ["City", "Standard time", "Summer time"], rows: [["Los Angeles", "UTC−8", "UTC−7"], ["New York", "UTC−5", "UTC−4"], ["London", "UTC+0", "UTC+1"], ["Berlin", "UTC+1", "UTC+2"], ["Kolkata", "UTC+5:30", "Not used"], ["Tokyo", "UTC+9", "Not used"], ["Sydney", "UTC+10", "UTC+11"]] },
      },
      {
        h2: "When the clocks change",
        list: [
          "<strong>United States:</strong> second Sunday in March to the first Sunday in November.",
          "<strong>United Kingdom and Germany:</strong> last Sunday in March to the last Sunday in October.",
          "<strong>Sydney:</strong> first Sunday in October to the first Sunday in April, because its summer is at the end of the year.",
        ],
        paragraphs: ["The dates differ, so for a few weeks each year the usual gap is wrong. New York and London are normally 5 hours apart, but only 4 hours apart for part of March and for about a week around the end of October."],
      },
      {
        h2: "Reading the list",
        paragraphs: [
          "Names such as Asia/Kolkata come from the time zone database that computers use. Any place in the same zone has the same time, so Asia/Kolkata is correct for all of India.",
          "Check the date as well as the hour. When it is Monday evening in New York, it is already Tuesday in Tokyo and Sydney.",
          "The list updates every 30 seconds and depends on the clock of your device. If your device is wrong, every city is wrong by the same amount.",
        ],
      },
    ],
    faqs: [
      { q: "Is UTC the same as London time?", a: "Only in winter. In summer, London is one hour ahead of UTC." },
      { q: "Can I add another city?", a: "No, the list is fixed. Use a city in the same zone: Berlin for Paris, Rome and Madrid, or New York for Toronto." },
    ],
  },
};
