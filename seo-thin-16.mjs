/** More depth for short converter, code and test pages. Results are calculated with the same rules as the tools. */
const f = (x, d = 0) => x.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const upTo = (x, d = 2) => x.toLocaleString("en-US", { maximumFractionDigits: d });
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const code = (s) => `<code>${esc(s)}</code>`;

const ip = (s) => s.split(".").reduce((n, p) => n * 256 + Number(p), 0);

const caseParts = (s) => (/\s/.test(s.trim()) ? s : s.replace(/([\p{Ll}\p{N}])(\p{Lu})/gu, "$1 $2").replace(/(\p{Lu})(\p{Lu}\p{Ll})/gu, "$1 $2")).replace(/[^\p{L}\p{M}\p{N}\s_-]/gu, " ").split(/[\s_\-]+/).filter(Boolean).map((w) => w.toLowerCase());
const camel = (s) => caseParts(s).map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w)).join("");
const snake = (s) => caseParts(s).join("_");

const STR = `"(?:\\\\[^]|[^"\\\\])*"|'(?:\\\\[^]|[^'\\\\])*'`;
const minCss = (c) => c.replace(new RegExp(`(${STR})|\\/\\*[^]*?\\*\\/`, "g"), (m, q) => q || "").replace(new RegExp(`(${STR})|\\s*([{};,])\\s*|(:)\\s+|\\s+`, "g"), (m, q, p, k) => q || p || k || " ").trim();
const cssIn = "/* Card */\n.card > h2 {\n  margin: 0 0 8px;\n  color: #333333;\n}\n\n.card p {\n  line-height: 1.5;\n}\n";
const cssOut = minCss(cssIn);

const u1 = new URL("HTTPS://Example.COM:443/a/../b page?q=red+shoes");

const mdWords = (s) => s.split(/\s+/).filter(Boolean).length;
const mdRaw = "## Plan\n\n- Read the [guide](https://example.com/start)\n- Call **Asha** before 5 pm\n\n![map](map.png)";
const mdOut = "Plan\n\nRead the guide\nCall Asha before 5 pm";

const recMb = (min) => (4e6 * 60 * min) / 8 / 1048576;
const kn = (k) => [String(k), f(k * 1.852, 1), f(k * 1.15078, 1), `${f(60 / k, 1)} min`];

const recover = (p) => (100 / (100 - p) - 1) * 100;
const tyre = (c) => (2.2 + 1.01325) * ((c + 273.15) / 293.15) - 1.01325;
const newton = (n, x) => (x + n / x) / 2;

const tagWords = ["home", "workout", "dumbbells", "beginners"];
const tagsFor = (w) => w.concat(w.map((x) => `${x} tutorial`), w.map((x) => `${x} tips`)).slice(0, 15);
const tagText = tagsFor(tagWords).join(", ");
const tagRow = (n) => { const t = tagsFor(Array.from({ length: n }, (_, i) => `w${i}`)); const c = (s) => String(t.filter((x) => x.endsWith(s)).length); return [String(n), String(Math.min(n, 15)), c(" tutorial"), c(" tips"), String(t.length)]; };

const cagr = (b, e, y) => (Math.pow(e / b, 1 / y) - 1) * 100;
const recs = Array.from({ length: 100 }, (_, i) => ({ id: i + 1, name: "Asha", active: true, city: "Pune" }));
const jMin = JSON.stringify(recs).length;
const jRow = (label, ind) => { const len = JSON.stringify(recs, null, ind).length; return [label, f(len), `${f((1 - jMin / len) * 100, 1)}%`]; };

const heat = (T, R) => {
  let hi = (T + 0.5 * (T + 61 + (T - 68) * 1.2 + R * 0.094)) / 2;
  if (hi >= 80) {
    hi = -42.379 + 2.04901523 * T + 10.14333127 * R - 0.22475541 * T * R - 0.00683783 * T * T - 0.05481717 * R * R + 0.00122874 * T * T * R + 0.00085282 * T * R * R - 0.00000199 * T * T * R * R;
    if (R < 13 && T >= 80 && T <= 112) hi -= ((13 - R) / 4) * Math.sqrt((17 - Math.abs(T - 95)) / 17);
    else if (R > 85 && T >= 80 && T <= 87) hi += ((R - 85) / 10) * ((87 - T) / 5);
  }
  return hi;
};
const heatC = (c, r) => String(Math.round((heat(c * 1.8 + 32, r) - 32) / 1.8));
const fixedPoint = (n) => { let s = 0, t = 1; for (let k = 0; k <= n; k++) { if (k) t *= -1 / k; s += t; } return 1 - s; };

const jp = { status: "ok", data: { users: [{ name: "Ana", emails: ["ana@example.com", "a.diaz@example.org"] }, { name: "Raj", emails: [] }] } };

export const thinPageDepth16 = {
  "ipv4-to-decimal.html": {
    sections: [
      { h2: "Check if an address is inside a block", paragraphs: ["Convert the first and the last address of the block, then compare. Take the block 203.0.113.0/24. It starts at " + ip("203.0.113.0") + " and ends at " + ip("203.0.113.255") + ".", "The address 203.0.113.77 is " + ip("203.0.113.77") + ". This lies between the two values, so it belongs to the block. The address 203.0.114.1 is " + ip("203.0.114.1") + ", which is above the end. The <a href=\"/cidr-calculator/\">CIDR calculator</a> gives you the first and last address of any block."] },
      { h2: "How far apart start and end are", table: { headers: ["Prefix", "Addresses in the block", "Add to the start value"], rows: [30, 28, 24, 22, 16, 8].map((p) => [`/${p}`, f(2 ** (32 - p)), f(2 ** (32 - p) - 1)]) }, paragraphs: ["The start of a block is always a multiple of its size. If your start value divided by 256 leaves a remainder, it cannot be the start of a /24."] },
      { h2: "The number gives a strange address", list: ["<strong>The parts are backwards:</strong> some programs store the last byte first. Then 192.168.0.1 is saved as " + ip("1.0.168.192") + ", and this page turns that number into 1.0.168.192. Read the four parts from right to left.", "<strong>The number is negative:</strong> it came from a signed column. Add 4,294,967,296 and convert again. For example, " + (ip("192.168.0.1") - 2 ** 32) + " becomes " + ip("192.168.0.1") + ".", "<strong>There are zeros in front:</strong> 010 is read as 10 here, but some command-line programs read it as octal 8. Write the parts without extra zeros."] },
    ],
    faqs: [{ q: "Can a browser open an address written as a number?", a: `Yes. Browsers read http://${ip("127.0.0.1")} as http://127.0.0.1. Dishonest links sometimes use this form to hide the real address, so convert the number before you click.` }],
  },
  "fraction-to-percent-converter.html": {
    sections: [
      { h2: "Which fraction is larger?", paragraphs: ["Fractions with different bottom numbers are hard to compare by eye. As percentages, the answer is clear."], table: { headers: ["Pair", "First", "Second", "Larger"], rows: [[5, 8, 7, 11], [3, 7, 4, 9], [11, 15, 8, 11], [9, 16, 5, 9]].map(([a, b, c, d]) => [`${a}/${b} or ${c}/${d}`, `${f((a / b) * 100, 2)}%`, `${f((c / d) * 100, 2)}%`, a / b > c / d ? `${a}/${b}` : `${c}/${d}`]) } },
      { h2: "Do not average the percentages of two tests", paragraphs: [`A student gets 8/10 in a quiz and 45/90 in an exam. The two results are 80% and 50%, and their average is 65%. But the student earned 53 of 100 points in total, which is 53%.`, "The average of 65% is right only if the teacher gives both tests the same weight. If every point counts the same, add the top numbers, add the bottom numbers, and convert the new fraction."] },
      { h2: "From percent back to a fraction", list: ["Put the percentage over 100: 35% is 35/100.", "Divide both numbers by the largest number that fits into both. Here it is 5, so 35/100 = 7/20.", "With a decimal, multiply first: 12.5% is 12.5/100 = 125/1000 = 1/8.", "A rounded value does not lead back to the start. 33.33% gives 3333/10000, not 1/3."] },
      { h2: "What goes into the two boxes", paragraphs: ["Type 3 in the first box and 4 in the second one. A slash in one box does not work. Decimals are allowed, so 2.5 out of 4 gives 62.50%. The result keeps the numbers as you typed them and does not reduce the fraction, so 6/8 and 3/4 both show 75.00%."] },
    ],
  },
  "string-case-converter.html": {
    sections: [
      { h2: "Names that surprise people", table: { headers: ["You type", "camelCase", "snake_case"], rows: ["userID", "iPhone15Pro", "2nd place", "user's name", "version2Beta", "price (USD)"].map((s) => [code(s), code(camel(s)), code(snake(s))]) }, paragraphs: ["An apostrophe splits a word into two parts, as the table shows, so remove it before you convert. A name that starts with a digit is not allowed as a variable in most languages. Put a word in front, such as <code>secondPlace</code>."] },
      { h2: "Convert one name at a time", paragraphs: ["The box holds a single line. If you paste a column of field names, the browser removes the line breaks and all the words run together into one very long name. For a long list, use the rename function of your code editor or a small script."] },
      { h2: "Before you rename something that is in use", list: ["<strong>Two names can become one:</strong> <code>user-id</code> and <code>user_id</code> both turn into <code>userId</code>. Look for such pairs first.", "<strong>File names:</strong> Windows and most Macs treat <code>UserCard.js</code> and <code>usercard.js</code> as the same file, but Linux servers do not. An import that works on your laptop can fail after the upload.", "<strong>Public addresses and API fields:</strong> other people may use the old name. Keep it working for a while.", "<strong>Text inside quotes:</strong> an editor may not rename it. Search the project for the old name afterwards."] },
    ],
    faqs: [{ q: "How do I write a constant such as MAX_FILE_SIZE?", a: "Choose snake_case first, then change the result to capitals with the <a href=\"/case-converter/\">case converter</a>. There is no separate button for this style here." }],
  },
  "favicon-generator.html": {
    sections: [
      { h2: "How much room the letters get", paragraphs: ["One character is drawn larger than two or three. In the smallest icon, only a few pixels remain."], table: { headers: ["Icon size", "Font size for 1 character", "Largest font size for 2 or 3"], rows: [16, 32, 48, 180].map((s) => [`${s} px`, `${f(s * 0.66, 1)} px`, `${f(s * 0.5, 1)} px`]) } },
      { h2: "Finish the manifest before you upload", paragraphs: ["The file <code>site.webmanifest</code> in the ZIP has an empty <code>name</code> and an empty <code>short_name</code>. Open it in a text editor and fill in both. The short name appears under the icon when somebody adds your site to a phone's home screen, so about 12 characters are enough. The theme color is taken from the background that you chose."] },
      { h2: "If your site is in a subfolder", paragraphs: ["The tags point to the root of the domain, for example <code>/favicon.ico</code>. For a site at example.com/shop/, either place the files at the root or change every address to <code>/shop/favicon.ico</code>. Do the same with the two icon addresses in the manifest."] },
      { h2: "Pictures and search results", list: ["A picture that is not square is placed in the middle, with empty space on two sides. Crop it first if you want it to fill the icon.", "Check a transparent logo against a light and a dark browser theme. A black logo disappears on a dark tab.", "Google asks for a square icon and recommends more than 48 × 48 pixels. The <code>favicon-32x32.png</code> is below that size, so add a tag for the 192 px icon if you want to offer a larger one.", "Do not block the icon or the home page in robots.txt."] },
    ],
  },
  "minify-css.html": {
    sections: [
      { h2: "How many characters does it save?", paragraphs: [`This is a small, normally formatted file: <code>${esc(cssIn.trim()).replace(/\n/g, "<br>")}</code>`, `It becomes <code>${esc(cssOut)}</code>`], table: { headers: ["Version", "Characters"], rows: [["Original", String(cssIn.length)], ["Minified", String(cssOut.length)], ["Saved", `${cssIn.length - cssOut.length} (${f((1 - cssOut.length / cssIn.length) * 100)}%)`]] } },
      { h2: "Put the small file on your site", list: ["Save the result under a new name, such as <code>style.min.css</code>, next to the original.", "Change the link in your HTML to the new file.", "When you publish a change, add a version to the link, such as <code>style.min.css?v=2</code>. Otherwise visitors may keep the old file from their browser cache."] },
      { h2: "Joining several files", paragraphs: ["You can paste several stylesheets one after another and minify them together. Keep them in the order in which the page loads them, because a later rule wins over an earlier one of the same strength.", "Two lines need a fixed place. <code>@charset</code> must be the very first thing in the file, and <code>@import</code> must come before normal rules. If one of them ends up in the middle, the browser ignores it without showing a message."] },
      { h2: "When a build tool is the better choice", paragraphs: ["This page removes only comments and space. Tools such as cssnano or Lightning CSS also shorten colors and merge rules, and they run on every build. For a single widget, an email or a theme setting, copy and paste is enough."] },
    ],
  },
  "url-parser.html": {
    sections: [
      { h2: "What changes when an address is parsed", paragraphs: ["The tool uses the browser's own rules, so you see the address as the browser understands it. Try <code>HTTPS://Example.COM:443/a/../b page?q=red+shoes</code>."], table: { headers: ["You typed", "Result", "Reason"], rows: [["HTTPS and Example.COM", `${u1.protocol} and ${u1.host}`, "Protocol and host ignore capitals"], [":443", "Not shown", "It is the default port for https"], ["/a/../b page", u1.pathname, ".. goes up one folder, and a space becomes %20"], ["q=red+shoes", `q=${u1.searchParams.get("q")}`, "A plus sign in the query means a space"]] } },
      { h2: "A plus sign that disappears", paragraphs: ["A phone number such as +4912345 in a query arrives as a space and digits. The sender must write the plus as <code>%2B</code>. The same is true for an email address like name+news@example.com. If you see a space in the list of parameters where a plus should be, the link was built without encoding. The <a href=\"/url-encoder/\">URL encoder</a> fixes the value."] },
      { h2: "Two tricks in false links", list: ["<strong>A name before @:</strong> in <code>https://mybank.com@example.net/login</code> the host is example.net. Everything before the @ is only a user name.", `<strong>Foreign letters that look the same:</strong> the host is then shown with <code>xn--</code> at the start. With a Cyrillic а in the word, аpple.com becomes <code>${new URL("https://\u0430pple.com").host}</code>.`] },
      { h2: "Compare two addresses", paragraphs: ["Parse both and compare them part by part. <code>/shoes</code> and <code>/shoes/</code> are different paths, and so are <code>/Shoes</code> and <code>/shoes</code> on many servers. If both show the same page, choose one form and redirect the other to it."] },
    ],
  },
  "markdown-to-text.html": {
    sections: [
      { h2: "A note before and after", paragraphs: ["This short note has a heading, a list, a link, bold text and a picture:", `<code>${esc(mdRaw).replace(/\n/g, "<br>")}</code>`, "The plain version is:", `<code>${esc(mdOut).replace(/\n/g, "<br>")}</code>`], table: { headers: ["Count", "Markdown", "Plain text"], rows: [["Characters", String(mdRaw.length), String(mdOut.length)], ["Pieces separated by spaces", String(mdWords(mdRaw)), String(mdWords(mdOut))]] } },
      { h2: "Marks that are left in the text", paragraphs: ["The tool handles the common marks. These less common ones stay, so search for them in the result:"], table: { headers: ["Markdown", "What you get"], rows: [["<code>- [x] Pay rent</code>", "[x] Pay rent"], ["<code>[guide][1]</code>", "[guide][1]"], ["<code>&lt;https://example.com&gt;</code>", "&lt;https://example.com&gt;"], ["<code>Text[^1]</code>", "Text[^1]"], ["<code>5 \\* 3</code>", "5 \\* 3"]] } },
      { h2: "Before you strip a README or an AI answer", list: ["Copy shell commands first if they stand in a code block, because the block will be gone.", "Bullets disappear, so a list of short items becomes a stack of loose lines. Add numbers or commas if the reader must see that they belong together.", "Headings look like normal sentences afterwards. Leave an empty line above each one, or write them in capitals.", "Delete the block between two <code>---</code> lines at the top of a blog file. It holds settings and not text."] },
    ],
  },
  "screen-recorder.html": {
    sections: [
      { h2: "How large will the file be?", paragraphs: ["The recorder asks the browser for about 4 megabits per second. The table shows the size at that rate. A screen that hardly moves often needs less."], table: { headers: ["Length", "Size at 4 Mbps"], rows: [1, 5, 15, 30, 60].map((m) => [`${m} min`, `about ${f(recMb(m))} MB`]) } },
      { h2: "Tab, window or whole screen?", table: { headers: ["Choice", "Good for", "Watch out for"], rows: [["Browser tab", "Web tutorials, sound from a page", "Other programs are not visible"], ["Window", "One program", "Menus or pop-ups that open outside the window may be missing"], ["Entire screen", "Steps in several programs", "Messages and private files are visible"]] } },
      { h2: "Two minutes of preparation", list: ["Turn on “do not disturb”, so that no message appears in the picture.", "Zoom the page to 125% or 150%. Small text is hard to read on a phone.", "Record ten seconds with your microphone and play them back before the real take.", "Use headphones. Without them the microphone also picks up the sound of the speakers, and you hear an echo."] },
      { h2: "Long recordings", paragraphs: ["The video is kept in memory until you press the download link. If the tab crashes or you close it, the recording is lost. For a lesson of one hour, make several parts of 10 to 15 minutes and download each one before you start the next."] },
    ],
    faqs: [{ q: "How do I send the video to somebody with an iPhone?", a: "A WebM file does not open everywhere. Upload it to YouTube as unlisted and send the link, or convert it to MP4 with a program such as VLC or HandBrake." }],
  },
  "sha1-hash.html": {
    sections: [
      { h2: "Check the SHA-1 of a file", paragraphs: ["The page hashes text that you type or paste. It does not open files. For a download, use a command that is already on your computer:"], table: { headers: ["System", "Command"], rows: [["Windows PowerShell", "<code>Get-FileHash file.zip -Algorithm SHA1</code>"], ["Windows command prompt", "<code>certutil -hashfile file.zip SHA1</code>"], ["macOS", "<code>shasum file.zip</code>"], ["Linux", "<code>sha1sum file.zip</code>"]] }, list: ["PowerShell prints capital letters. A1 and a1 are the same value.", "Compare all 40 characters, not only the first and last few."] },
      { h2: "Which hash do I have?", paragraphs: ["The length of a hex value gives a strong hint."], table: { headers: ["Hex characters", "Bits", "Probably"], rows: [[32, "MD5"], [40, "SHA-1"], [64, "SHA-256"], [128, "SHA-512"]].map(([c, n]) => [String(c), String(c * 4), n]) } },
      { h2: "Same text, different hash", list: ["<strong>A space at the end:</strong> you cannot see it, but it is hashed.", "<strong>Windows line breaks:</strong> a text file from Windows has two characters at the end of each line. A browser text box keeps only one.", "<strong>Accented letters:</strong> é can be one character or an e plus an accent mark. Both look the same and give different hashes.", "<strong>Another encoding:</strong> this page uses UTF-8. An old program may use Windows-1252, which changes every letter outside basic English."] },
    ],
    faqs: [{ q: "Does a longer text give a longer hash?", a: "No. One letter and a whole book both give 40 characters. That is why the text cannot be calculated back from the hash." }],
  },
  "nautical-mile-converter.html": {
    sections: [
      { h2: "Use it for knots as well", paragraphs: ["The factor for speed is the same as for distance. Type the knots in the first box, and read the other boxes as miles per hour and kilometers per hour."], table: { headers: ["Knots", "km/h", "mph", "Time for 1 nautical mile"], rows: [5, 10, 15, 25, 35].map(kn) } },
      { h2: "Read a distance from a chart", paragraphs: ["Use the latitude scale on the left or right edge. One minute there is one nautical mile. A trip due north from 50°10′ N to 50°34′ N is 24 minutes, so it is 24 nautical miles or " + f(24 * 1.852, 2) + " km.", `Do not measure on the longitude scale at the top or bottom. A minute of longitude gets shorter towards the poles. At 60° north it is only about half a nautical mile, or ${f(1.852 * Math.cos(Math.PI / 3), 2)} km.`] },
      { h2: "Range with a reserve", paragraphs: [`A motor boat has 60 liters in the tank, burns 12 liters an hour and runs at 8 knots. The full tank lasts 5 hours, which is 40 nautical miles. A common rule is one third out, one third back and one third in reserve. Then the farthest point is ${f(40 / 3, 1)} nautical miles away, or ${f((40 / 3) * 1.852, 1)} km. Wind and current can shorten this a lot.`] },
      { h2: "Three units with similar names", list: ["<strong>NM, nmi or M:</strong> nautical mile. The small letters nm officially mean nanometer, but many people use them for miles at sea.", "<strong>mi:</strong> the statute mile on road signs.", "<strong>Knots per hour:</strong> this is a mistake for speed. A knot already contains the hour."] },
    ],
  },
  "image-compress.html": {
    sections: [
      { h2: "Where to put the slider", paragraphs: ["The slider goes from 0.1 to 1 in steps of 0.05 and starts at 0.8. These are starting points, because every picture reacts differently."], table: { headers: ["Quality", "Use it for", "What you may see"], rows: [["0.85 to 0.95", "Photos for printing", "Hardly any difference"], ["0.7 to 0.8", "Websites, email, chat", "Small marks if you zoom in"], ["0.5 to 0.65", "Upload forms with a tight limit", "Soft edges and blocks around text"], ["Below 0.4", "Small previews", "Clear blocks and bands in the sky"]] } },
      { h2: "Fewer pixels help more than low quality", paragraphs: [`A phone photo of 4000 × 3000 pixels has 12 million pixels. At 1600 × 1200 only ${f((1600 * 1200 * 100) / (4000 * 3000))}% of them are left, and that is still enough for most websites and emails. Make the picture smaller with the <a href="/image-resizer/">image resizer</a> first, then compress it here at 0.8. The result looks better than the full size at 0.3.`] },
      { h2: "Get the best result from one original", list: ["Always start from the original photo. Each new JPEG save loses a little more detail.", "The size before and after is shown under the slider. If the new file is larger, the original was already compressed more strongly. Keep the original.", "Screenshots and logos with sharp letters often look dirty as JPEG. A PNG can be smaller and cleaner for them.", "The download is always called <code>compressed.jpg</code>. Rename it at once if you work on several photos."] },
    ],
    faqs: [{ q: "Does the new file still contain the place where the photo was taken?", a: "No. Only the pixels are copied into the new file. Location, camera model and date are left out. Keep the original if you need this information." }],
  },
  "extract-emails.html": {
    sections: [
      { h2: "Example: a copied mail header", paragraphs: ["You paste this text: <code>To: Asha Rao &lt;asha@example.com&gt;, sales@example.org; Cc: asha@example.com</code>", "The result has two lines, <code>asha@example.com</code> and <code>sales@example.org</code>. Names, angle brackets and semicolons are gone, and the second copy of the first address is dropped."] },
      { h2: "Results to check by eye", paragraphs: ["Text from PDF files and web pages often loses its spaces. The tool then takes too much:"], table: { headers: ["Text", "Extracted", "Problem"], rows: [["<code>asha@example.comPhone 555</code>", "asha@example.comPhone", "The next word is stuck to the end"], ["<code>Mailasha@example.com</code>", "Mailasha@example.com", "The word before it is included"], ["<code>asha@exam- ple.com</code>", "Nothing", "The address was broken at the end of a line"]] }, list: ["Look at the endings first. An ending such as .comPhone or .orgTel is never real."] },
      { h2: "Group the addresses by company", paragraphs: ["Paste the list into column A of a spreadsheet and split it at the @ sign, with “Split text to columns” in Google Sheets or “Text to Columns” in Excel. Sort by the second column. All people from one company now stand together, and free mail services such as gmail.com are easy to see."] },
      { h2: "Do the same with files on your computer", paragraphs: ["For a large log file, the terminal on a Mac or Linux computer is faster than a text box. This command prints every address once:", "<code>grep -oE '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}' mail.log | sort -u</code>", "To collect links and not addresses, use the page <a href=\"/extract-urls/\">extract URLs</a>."] },
    ],
  },
  "hex-encoder.html": {
    sections: [
      { h2: "Find a character that you cannot see", paragraphs: ["Two words look the same, but a search or a comparison fails. Convert both to hex and look for these bytes:"], table: { headers: ["Hex", "Character", "Where it comes from"], rows: [["09", "Tab", "Spreadsheets and code"], ["0a", "Line break", "The end of a pasted line"], ["c2 a0", "Non-breaking space", "Web pages and Word"], ["e2 80 8b", "Zero-width space", "Chat programs and web pages"], ["e2 80 99", "Curly apostrophe", "Word and phone keyboards"]] } },
      { h2: "Example: a password that is refused", paragraphs: ["You copied the test word <code>Hello</code> from a web page and it does not match. The tool shows <code>48 65 6c 6c 6f c2 a0</code>. A normal Hello has five bytes, but here are seven. The last two are a non-breaking space that was copied by accident. Delete the end of the word and type it again."] },
      { h2: "The first bytes tell the file type", paragraphs: ["A hex editor shows the start of a file. Many formats begin with a fixed mark, even if the file has the wrong name:"], table: { headers: ["Starts with", "File"], rows: [["25 50 44 46", "PDF (the letters %PDF)"], ["89 50 4e 47", "PNG picture"], ["ff d8 ff", "JPEG photo"], ["47 49 46 38", "GIF picture (GIF8)"], ["50 4b 03 04", "ZIP, and also DOCX and XLSX"]] } },
      { h2: "Hex or Base64?", paragraphs: ["Hex needs two characters for each byte, and Base64 needs four characters for three bytes. For 300 bytes this is 600 characters against 400. Hex is better for reading and comparing. Base64 is better for sending data inside JSON or email."] },
    ],
  },
  "palindrome-checker.html": {
    sections: [
      { h2: "Dates that read the same both ways", paragraphs: ["Write the date with eight digits, day first. These are the next ones after 2026, and you can test them here:"], table: { headers: ["Date (day/month/year)", "Digits"], rows: (() => { const r = []; for (let y = 2027; r.length < 5; y++) { const s = String(y).split("").reverse().join(""); const d = +s.slice(0, 2), m = +s.slice(2); if (m >= 1 && m <= 12 && d >= 1 && d <= new Date(y, m, 0).getDate()) r.push([`${s.slice(0, 2)}/${s.slice(2)}/${y}`, `${s}${y}`]); } return r; })() }, list: ["In the American order, with the month first, other dates are palindromes."] },
      { h2: "Make a palindrome from a number", paragraphs: ["Turn the number around and add both. Repeat this until the sum reads the same from both sides. With 57: 57 + 75 = 132, then 132 + 231 = 363. Two steps are enough.", "Try 89 only if you have time. It needs 24 steps. For 196, nobody has found an end, even with computers."] },
      { h2: "Write your own sentence", list: ["Start in the middle and not at the beginning. Choose a word that turns around well, such as “level” or “noon”.", "Add one letter on the left and the same letter on the right until words appear.", "Collect pairs that make another word backwards: stop and pots, live and evil, drawer and reward.", "Check after every change. One wrong letter is easier to find in a short text."] },
      { h2: "How many are there?", paragraphs: ["There are 9 palindromes with two digits, 90 with three and also 90 with four. In a number with four digits, the last two digits are fixed by the first two. All palindromes with four digits can be divided by 11: 2,002 = 11 × 182."] },
    ],
  },
  "percentage-calculator.html": {
    sections: [
      { h2: "Which of the four boxes do I need?", table: { headers: ["Your question", "Box", "Enter"], rows: [["How much is the 12% service charge on 850?", "What is X% of Y?", "12 and 850 = " + 850 * 0.12], ["I answered 34 of 40 questions correctly", "X is what percent of Y?", "34 and 40 = " + (34 / 40) * 100 + "%"], ["My rent went from 900 to 963", "Percentage increase or decrease", "900 and 963 = +" + f(7) + "%"], ["A jacket for 80 is 35% off", "Add or subtract a percentage", "80, minus, 35 = " + f(80 * 0.65)]] } },
      { h2: "Taking a percentage off again", paragraphs: [`A bill of 1,416 includes 18% tax. Subtracting 18% gives ${f(1416 * 0.82, 2)}, and this is wrong. The tax was calculated from the smaller price, so divide by 1.18. The price without tax is 1,200. The <a href="/reverse-percentage-calculator/">reverse percentage calculator</a> helps with questions of this kind.`] },
      { h2: "A loss needs a larger gain", paragraphs: ["If a value falls by 20% and then rises by 20%, you are not back at the start. The second percentage is taken from a smaller number."], table: { headers: ["Fall", "100 becomes", "Rise needed to get back to 100"], rows: [10, 20, 25, 50, 75].map((p) => [`${p}%`, String(100 - p), `${f(recover(p), 1)}%`]) } },
      { h2: "Two discounts are not added", paragraphs: [`“30% off, and 20% more at the checkout” is not 50% off. A price of 100 falls to 70, and then to ${f(70 * 0.8)}. The real discount is 44%. The order does not matter.`] },
    ],
    faqs: [{ q: "Is there a trick for mental arithmetic?", a: "Yes. X% of Y is the same as Y% of X. 4% of 75 looks hard, but 75% of 4 is 3." }],
  },
  "bar-to-psi-converter.html": {
    sections: [
      { h2: "Other pressure units on gauges", table: { headers: ["Unit", "1 bar equals", "Often used for"], rows: [["kPa", "100", "Tire labels in Canada and Australia"], ["MPa", "0.1", "Hydraulics and material data"], ["kgf/cm²", f(1e5 / 98066.5, 3), "Older pumps and compressors, also in India"], ["mbar or hPa", "1,000", "Weather reports"], ["mmHg", f(1e5 / 133.322, 1), "Blood pressure"]] }, paragraphs: ["For a label in kPa, divide by 100 and type the result in the bar box. 240 kPa is 2.4 bar or " + f(2.4 * 14.5038, 1) + " psi."] },
      { h2: "Why the tire warning comes on a cold morning", paragraphs: ["Air loses pressure when it cools. A tire filled to 2.2 bar in a garage at 20 °C shows about:"], table: { headers: ["Tire temperature", "Bar", "PSI"], rows: [30, 20, 10, 0, -10].map((c) => [`${c === -10 ? "−10" : c} °C`, f(tyre(c), 2), f(tyre(c) * 14.5038, 1)]) }, list: ["The values assume that no air escapes and that the volume of the tire stays the same."] },
      { h2: "How much air is in a tank?", paragraphs: ["Multiply the volume by the pressure in bar. A 12-liter diving tank at 200 bar holds about 2,400 liters of air at surface pressure. At 50 bar, only 600 liters are left. With psi the sum is less simple, because psi is not close to one atmosphere."] },
      { h2: "A decimal point in the wrong place", paragraphs: ["Car tires are near 2 to 3 bar or 30 to 45 psi. If a result says 22 bar or 3 psi for a car tire, a digit is wrong. Also look at the switch on a digital pump before you start. A pump that is set to 32 bar and not to 32 psi would try to reach " + f(32 * 14.5038) + " psi."] },
    ],
  },
  "square-root-calculator.html": {
    sections: [
      { h2: "What you may and may not do with roots", table: { headers: ["Rule", "Example", "Correct?"], rows: [["√(a × b) = √a × √b", "√36 = √4 × √9 = 2 × 3 = 6", "Yes"], ["√(a ÷ b) = √a ÷ √b", "√(9/16) = 3/4", "Yes"], ["√(a + b) = √a + √b", "√(9 + 16) = 5, but 3 + 4 = 7", "No"], ["√(a²) = a", "√((−5)²) = 5, not −5", "Only if a is not negative"]] }, paragraphs: ["The third rule in the table is false, and it is a very common mistake in school. Add first, and take the root afterwards."] },
      { h2: "Find a root with simple division", paragraphs: ["Guess a value, divide the number by it, and take the average of both. Each round roughly doubles the number of correct digits. For √50, start with 7:"], table: { headers: ["Round", "Calculation", "Result"], rows: (() => { const a = newton(50, 7), b = newton(50, a); return [["1", "(7 + 50 ÷ 7) ÷ 2", a.toFixed(6)], ["2", `(${a.toFixed(6)} + 50 ÷ ${a.toFixed(6)}) ÷ 2`, b.toFixed(6)], ["Calculator", "√50", Math.sqrt(50).toFixed(6)]]; })() } },
      { h2: "Numbers between 0 and 1", paragraphs: ["Here the root is larger than the number: √0.25 = 0.5 and √0.01 = 0.1. This is correct, because half of a half is a quarter. Many people expect a smaller value and think that they made a typing mistake."] },
      { h2: "Twice the area is not twice the side", paragraphs: [`To double the area of a square garden, multiply its side by √2, about ${Math.SQRT2.toFixed(3)}. A side of 10 m becomes ${(10 * Math.SQRT2).toFixed(2)} m. Paper sizes use the same number. An A3 sheet has twice the area of A4, and each side is about 1.41 times as long.`] },
    ],
  },
  "youtube-tags-generator.html": {
    sections: [
      { h2: "How many words should you enter?", paragraphs: ["The list stops at 15 tags. Your single words come first, then the versions with “tutorial”, then those with “tips”. With many words, the last group is cut off."], table: { headers: ["Words entered", "Single words", "With “tutorial”", "With “tips”", "Total"], rows: [2, 4, 5, 8, 12].map(tagRow) }, list: ["Three to five words give a complete set. If your topic has more, run the tool twice."] },
      { h2: "The full list for one example", paragraphs: [`Enter <code>${tagWords.join(" ")}</code> and you get ${tagsFor(tagWords).length} tags:`, `<code>${tagText}</code>`, `Together they have ${tagText.length} characters. Four or five of them are worth keeping, such as “workout” and “beginners tips”. The phrase “home workout” is not in the list, because the tool never joins two of your own words. Add it by hand.`] },
      { h2: "Words that work badly here", list: ["<strong>“tips” or “tutorial” as a keyword:</strong> you get “tips tips” and “tutorial tutorial”. Leave both out.", "<strong>Small words:</strong> “for”, “the” and “with” have three letters or more and become tags. Enter only nouns and verbs that matter.", "<strong>Videos in another language:</strong> the tool adds English words. For a Hindi or Spanish video, keep the single words and write the rest yourself.", "<strong>Model names:</strong> “RTX-4070” is split at the hyphen into “rtx” and “4070”."] },
      { h2: "Better use of the same words", paragraphs: ["Take the two strongest words and put them in the first half of your title and in the first sentence of the description. Viewers see both of these, but YouTube does not show them the tags."] },
    ],
  },
  "xml-to-json-converter.html": {
    sections: [
      { h2: "A complete example with attributes", paragraphs: ["Paste this order:", `<code>${esc('<order id="A17"><customer>Ada</customer><item sku="P1">Pen</item><item sku="P2">Ink</item><note/></order>')}</code>`, "The result, written here in one line, is:", `<code>${JSON.stringify({ "@id": "A17", customer: "Ada", item: [{ "@sku": "P1", "#text": "Pen" }, { "@sku": "P2", "#text": "Ink" }], note: "" })}</code>`], table: { headers: ["You want", "In JavaScript"], rows: [["The order number", '<code>data["@id"]</code>'], ["The first product name", '<code>data.item[0]["#text"]</code>'], ["The code of the second product", '<code>data.item[1]["@sku"]</code>']] }, list: ["Keys with @ or # need square brackets and quotes. A dot does not work with them."] },
      { h2: "Where to look in common files", table: { headers: ["File", "Path in the result"], rows: [["RSS feed", "<code>channel.item</code>, then <code>title</code> and <code>link</code>"], ["Sitemap", "<code>url</code>, then <code>loc</code>"], ["Atom feed", '<code>entry</code>, then <code>link["@href"]</code>']] }, paragraphs: ["The names rss, urlset and feed do not appear, because they are the outer element. The declaration of a namespace shows up as a key such as <code>@xmlns</code>. You can ignore it."] },
      { h2: "Can you go back to the same XML?", paragraphs: ["Not exactly. The name of the outer element and all comments are lost. If a file has the order item, note, item, both items are now in one array and you no longer see that the note stood between them. Keep the XML file if another program still needs it."] },
      { h2: "Codes and CDATA", paragraphs: ["<code>&amp;amp;</code> becomes a normal &amp;, and text inside a CDATA block arrives as plain text. HTML in an RSS description is therefore one long string with tags in it."] },
    ],
  },
  "list-shuffler.html": {
    sections: [
      { h2: "Draw names for a gift exchange", list: ["Write one name on each line and shuffle.", "Each person gives a present to the name on the next line.", "The last person gives to the first.", "With the result Mia, Tom, Ravi, Eva: Mia gives to Tom, Tom to Ravi, Ravi to Eva, and Eva to Mia."], paragraphs: [`Many people shuffle two lists and put them side by side. This often goes wrong. With 10 people, the chance that at least one person gets their own name is ${f(fixedPoint(10) * 100)}%. One list in a circle avoids the problem:`] },
      { h2: "Your chance to be near the top", paragraphs: ["Each name has the same chance for every place. For the first three places, divide 3 by the number of names."], table: { headers: ["Names in the list", "First place", "One of the first three"], rows: [5, 10, 20, 50, 100].map((k) => [String(k), `${upTo(100 / k, 1)}%`, `${upTo(300 / k, 1)}%`]) } },
      { h2: "Pairs, groups and tests", list: ["<strong>Learning partners:</strong> lines 1 and 2 are a pair, then 3 and 4. With an odd number, make one group of three.", "<strong>Two versions of an exam:</strong> shuffle the questions once, save the text, and shuffle again for the second version. Write the answer key for each version separately.", "<strong>A fair test of two products:</strong> shuffle the testers. The first half gets A and the second half gets B."] },
      { h2: "Something must stay in its place?", paragraphs: ["The tool moves every line. Take a heading or a fixed first speaker out of the box, shuffle the rest and put the line back. If you need only one name and the order does not matter, the <a href=\"/random-picker/\">random picker</a> is quicker."] },
    ],
  },
  "json-path-finder.html": {
    sections: [
      { h2: "Build a path step by step", paragraphs: ["Take this answer from an API:", `<code>${JSON.stringify(jp)}</code>`, "You want the second email address of Ana. Start short and add one step at a time:"], table: { headers: ["Path", "You see"], rows: [["<code>data</code>", "An object with the key users"], ["<code>data.users</code>", "An array with two people"], ["<code>data.users[0]</code>", "The object for Ana"], ["<code>data.users[0].emails[1]</code>", jp.data.users[0].emails[1]], ["<code>data.users[1].emails[0]</code>", "No value at that path."]] }, list: ["If a long path fails, delete the last step and try again. The first path that works shows you where the name is different."] },
      { h2: "The same path in other languages", table: { headers: ["Where", "How to write orders[1].id"], rows: [["Python", '<code>data["orders"][1]["id"]</code>'], ["PHP, decoded as an array", '<code>$data["orders"][1]["id"]</code>'], ["jq in the terminal", "<code>jq '.orders[1].id' file.json</code>"], ["MySQL", "<code>JSON_EXTRACT(doc, '$.orders[1].id')</code>"], ["Postman test", "<code>pm.response.json().orders[1].id</code>"]] } },
      { h2: "Small helpers", list: ["Leave the path empty to print the whole document in one line.", "Add <code>.length</code> to an array to count its items, or to a text to count its characters.", "An empty array is shown as <code>[]</code>. The path is right, but there is no data in it.", "The tool shows <code>42</code> for the number 42 and also for the text \"42\". If a comparison in your code fails, look for quotes in the original JSON."] },
      { h2: "You see quotes with backslashes", paragraphs: ["Text such as <code>{\\\"id\\\":7}</code> is JSON that was stored as a text inside other JSON. Get the value with its path first. Paste that result into the JSON box, then ask for <code>id</code>."] },
    ],
  },
  "commission-calculator.html": {
    sections: [
      { h2: "How much must you sell?", paragraphs: ["Turn the formula around: sales = target ÷ rate × 100. For $3,000 a month at 5%, you need $60,000 in sales."], table: { headers: ["Commission you want", "At 3%", "At 5%", "At 8%", "At 12%"], rows: [1000, 3000, 5000].map((t) => [`$${f(t)}`, ...[3, 5, 8, 12].map((r) => `$${f((t / r) * 100)}`)]) } },
      { h2: "Fixed salary or a higher rate?", paragraphs: [`Offer A pays $2,000 a month plus 3%. Offer B pays 8% and no salary. Divide the salary by the difference between the rates: 2,000 ÷ 0.05 = $${f(2000 / 0.05)}. Below that amount of sales, A pays more. Above it, B pays more.`], table: { headers: ["Sales in the month", "Offer A", "Offer B"], rows: [20000, 40000, 60000].map((s) => [`$${f(s)}`, `$${f(2000 + s * 0.03)}`, `$${f(s * 0.08)}`]) }, list: ["Use your weakest month for this comparison, not your best one."] },
      { h2: "What a discount costs you", paragraphs: ["You give a customer 10% off a $20,000 order. At a rate of 5% on revenue, your commission falls from $1,000 to $900. The seller loses $2,000 and you lose only $100, so some companies reduce the rate when a discount is given. Look for such a rule in your contract."] },
      { h2: "Selling a home", paragraphs: [`Say a home sells for $300,000 with a total commission of 5%. That is $15,000. If two agencies share it equally, each gets $7,500. An agent who keeps 60% of the agency's part receives $${f(7500 * 0.6)}, or ${f((4500 / 300000) * 100, 1)}% of the price. All of these rates can be negotiated.`] },
    ],
  },
  "cagr-calculator.html": {
    sections: [
      { h2: "Count the years correctly", paragraphs: [`You have values for the end of 2020 and the end of 2025. These are six numbers but only five years of growth. From 10,000 to 18,000 the CAGR is ${f(cagr(10000, 18000, 5), 2)}% for five years. If you type 6 by mistake, you get ${f(cagr(10000, 18000, 6), 2)}%. For months, divide by 12: 30 months are 2.5 years.`] },
      { h2: "Compare results over different periods", table: { headers: ["Investment", "From", "To", "Years", "Total growth", "CAGR"], rows: [["A", 10000, 15000, 3], ["B", 10000, 20000, 6], ["C", 10000, 26000, 9]].map(([n, b, e, y]) => [n, f(b), f(e), String(y), `${f((e / b - 1) * 100)}%`, `${f(cagr(b, e, y), 2)}%`]) }, paragraphs: ["In the table, C has the largest total growth, but A grew fastest per year. This does not mean that A would keep that speed for nine years."] },
      { h2: "Look ahead with care", paragraphs: [`To see where a rate leads, multiply the last value by (1 + CAGR)^years. At the same pace, 18,000 would grow to ${f(18000 * 1.8)} after five more years, because 1.8 × 18,000 repeats the first period. This is arithmetic and not a forecast. Very high rates from a small start almost never last.`] },
      { h2: "In Excel or Google Sheets", list: ["With the start in A1, the end in B1 and the years in C1, write <code>=(B1/A1)^(1/C1)-1</code> and format the cell as a percentage.", "<code>=RRI(C1,A1,B1)</code> gives the same number.", "Use it for other things than money too, such as customers, website visits or the population of a town.", "A start value of zero has no CAGR, and neither does a change from a loss to a profit. Say “from a loss of 5,000 to a profit of 8,000” instead."] },
    ],
  },
  "bytes-converter.html": {
    sections: [
      { h2: "How many files fit?", paragraphs: ["Convert the free space to MB and divide by the size of one file. With 64 GB you have 65,536 MB in binary units."], table: { headers: ["One file", "Fit in 16 GB", "Fit in 64 GB", "Fit in 256 GB"], rows: [["Photo, 4 MB", 4], ["Song, 8 MB", 8], ["Raw photo, 30 MB", 30]].map(([n, m]) => [n, ...[16, 64, 256].map((g) => f(Math.floor((g * 1024) / m)))]) }, list: ["Leave at least a tenth free. A phone or a memory card also needs space for its own system."] },
      { h2: "“Size” and “size on disk”", paragraphs: ["File properties in Windows show two numbers. A disk is divided into blocks, often of 4 KB, and a file always uses whole blocks. A text of 100 bytes takes 4 KB. A folder with 10,000 tiny files of 100 bytes contains " + f((10000 * 100) / 1048576, 2) + " MB of data, but uses about " + f((10000 * 4) / 1024) + " MB on the disk."] },
      { h2: "Why an email attachment is refused below the limit", paragraphs: ["Email turns each file into text, with four characters for three bytes. The message becomes about a third larger. With a limit of 25 MB for the whole message, a file of about " + f((25 * 3) / 4, 1) + " MB is already the maximum. Send a link for larger files."] },
      { h2: "Which menu to use", list: ["You have a plain number of bytes from a program or a log: choose Bytes on the left.", "You need the exact number of bytes: this is not in the menu on the right. Convert to KB and multiply by 1,024.", "You have TB: enter the value times 1,024 and choose GB on the left."] },
    ],
    faqs: [{ q: "How long does a file of this size take to download?", a: "It depends on the speed of your line. Enter the size and the speed in the <a href=\"/download-time-calculator/\">download time calculator</a>." }],
  },
  "json-minifier.html": {
    sections: [
      { h2: "How much smaller does it get?", paragraphs: [`We took a list of 100 records with four short fields each and wrote it in three ways. Without spaces it has ${f(jMin)} characters.`], table: { headers: ["Indentation", "Characters", "Saved"], rows: [jRow("2 spaces", 2), jRow("4 spaces", 4), jRow("Tabs", "\t")] }, list: ["Files with long texts save much less, because the text itself does not shrink."] },
      { h2: "Put the JSON into one variable", paragraphs: ["Many services want a key file as a single line in a <code>.env</code> file or in the settings of a build server. Minify it, then put single quotes around it: <code>CONFIG='{\"host\":\"db1\",\"port\":5432}'</code>.", "A single quote inside the data would end the text too early. Such a value needs special care in a shell. The two characters \\n in a private key are part of the data, and they stay as they are."] },
      { h2: "One record per line", paragraphs: ["Log systems and some import tools expect a file with one object in each line, often with the ending .jsonl or .ndjson. The minifier reads exactly one JSON value, so it reports an error for such a file. The records in it are normally in short form already. To create one, minify each object on its own and put it on a new line, without commas between them."] },
      { h2: "Do it in a script", list: ["With jq: <code>jq -c . data.json &gt; data.min.json</code>", "With Python: <code>json.dumps(data, separators=(\",\", \":\"))</code>. Without the separators, Python leaves a space after each comma and colon.", "With JavaScript: <code>JSON.stringify(data)</code> is already short."] },
      { h2: "Compare before and after", paragraphs: ["The result replaces your text. If you want to check that nothing was lost, format both versions with the <a href=\"/json-formatter/\">JSON formatter</a> and compare them in the <a href=\"/text-diff/\">text diff</a>."] },
    ],
  },
  "sort-lines.html": {
    sections: [
      { h2: "Prepare the list for the order you want", table: { headers: ["You want", "Write each line like this", "Button"], rows: [["Newest entry first", "2026-03-14 Meeting", "Z → A"], ["Highest score first", "095 Mia, 087 Tom, 100 Eva", "Z → A"], ["Tasks by importance", "1 Pay rent, 2 Call bank", "A → Z"], ["Files by type", "pdf invoice, png logo", "A → Z"]] }, paragraphs: ["The rule is always the same: the part that decides must stand at the start. Remove the help numbers after sorting if you do not need them."] },
      { h2: "Compare two lists", list: ["Sort the first list and copy it.", "Sort the second list in the same direction.", "Put both into the <a href=\"/text-diff/\">text diff</a>. Now only the names that are really missing or new are marked.", "Without sorting, a moved line looks like one deletion and one addition."] },
      { h2: "Lines that end up in the wrong place", list: ["<strong>The heading:</strong> “Name, City” is sorted into the middle of the data. Take it out first and put it back on top.", "<strong>Notes under an entry:</strong> an address with three lines is torn apart. Join each entry to one line before you sort.", "<strong>Articles in titles:</strong> “The Hobbit” is placed under T. Libraries write “Hobbit, The”.", "<strong>Lines with only spaces:</strong> they are not empty for the tool, so they stay and appear at the top."] },
      { h2: "Sorted or grouped?", paragraphs: ["Sorting also shows spelling differences. In a list of cities, “New Delhi”, “New Delhi ” with a space and “New-Delhi” stand close together, and you can correct them. Do this before you count the entries or remove duplicates."] },
    ],
  },
  "reaction-time-test.html": {
    sections: [
      { h2: "What the text after five tries means", table: { headers: ["Your average", "Rating on this page"], rows: [["Under 200 ms", "Exceptional reflexes"], ["200 to 249 ms", "Faster than most people"], ["250 to 299 ms", "About average"], ["300 to 399 ms", "A little slow"], ["400 ms or more", "Slow, check for input lag"]] }, paragraphs: ["The rating uses the average and not your best try. One slow click changes it a lot: four tries at 240 ms and one at 440 ms give an average of " + (240 * 4 + 440) / 5 + " ms."] },
      { h2: "How far a car goes in this time", paragraphs: ["The car keeps its speed until you begin to react."], table: { headers: ["Speed", "In 250 ms", "In 1 second"], rows: [30, 50, 100, 130].map((v) => [`${v} km/h`, `${f((v / 3.6) * 0.25, 1)} m`, `${f(v / 3.6, 1)} m`]) }, list: ["On a road you need much longer than in this test. You must notice the danger, decide and move your foot."] },
      { h2: "How much the screen adds", paragraphs: [`A screen with 60 Hz draws a new picture every ${f(1000 / 60, 1)} ms, one with 144 Hz every ${f(1000 / 144, 1)} ms and one with 240 Hz every ${f(1000 / 240, 1)} ms. The green box can appear only with the next picture. A difference of 10 ms between two computers therefore says little about the people.`] },
      { h2: "Make a fair comparison", list: ["Do one round to warm up and do not count it.", "Then play three rounds and use the middle average.", "Take the same device and the same hand.", "Do not guess the moment. A lucky click just after green gives a value near 100 ms, which is too fast for a real reaction.", "“Best ever” is saved in this browser. For a new player, use a private window."] },
    ],
  },
  "heat-index-calculator.html": {
    sections: [
      { h2: "Table for Celsius", paragraphs: ["The values come from the same formula and are converted and rounded. The humidity is in the top row."], table: { headers: ["Air", "40%", "50%", "60%", "70%"], rows: [28, 30, 32, 34, 36].map((c) => [`${c} °C`, ...[40, 50, 60, 70].map((r) => `${heatC(c, r)} °C`)]) } },
      { h2: "Do not mix values from different hours", paragraphs: [`Humidity is usually highest in the early morning and falls when the air warms up. A weather app may show 85% at 6 a.m. and 92 °F for the afternoon. Together they give ${f(heat(92, 85))} °F, which is far too high. With the afternoon humidity of 45%, the heat index is ${f(heat(92, 45))} °F. Use two numbers from the same time and place.`] },
      { h2: "A cooler day can feel worse", table: { headers: ["Day", "Air", "Humidity", "Heat index"], rows: [["Dry", 97, 25], ["Humid", 90, 65]].map(([n, t, r]) => [n, `${t} °F`, `${r}%`, `${f(heat(t, r))} °F`]) }, paragraphs: ["A dry inland town can be easier to bear than a coast with a lower temperature. Compare these two days:"] },
      { h2: "Plan a hot day", list: ["Calculate the value for the hour of your activity and not for now.", "Move sport and heavy work to the early morning.", "Drink regularly, also before you are thirsty, and take breaks in the shade.", "Give your body one or two weeks to get used to the heat, and start with short periods.", "Never leave children or animals in a parked car. It becomes much hotter than the air outside."], paragraphs: ["These are general tips. People with an illness or regular medicine should ask their doctor about heat."] },
    ],
  },
  "number-to-words.html": {
    sections: [
      { h2: "Words that are often misspelled", table: { headers: ["Number", "Correct", "Common mistake"], rows: [["4, 14, 40", "four, fourteen, forty", "fourty"], ["8, 18, 80", "eight, eighteen, eighty", "eightteen"], ["9, 19, 90", "nine, nineteen, ninety", "ninty"], ["12th", "twelfth", "twelveth"]] } },
      { h2: "From “twenty-one” to “twenty-first”", paragraphs: ["The tool writes counting numbers. For a date or a rank, change only the last word:"], table: { headers: ["Number", "Tool result", "Ordinal"], rows: [["3", "three", "third"], ["21", "twenty-one", "twenty-first"], ["40", "forty", "fortieth"], ["105", "one hundred five", "one hundred fifth"]] } },
      { h2: "Amounts in contracts", paragraphs: ["Many contracts give an amount twice: 15,000 (fifteen thousand). A wrong zero is hard to see in digits, but the words make it clear. If both differ, courts in many countries follow the words, so check them with care.", "Convert the number again after every change. A typical mistake is a new amount in digits with the old amount in words."] },
      { h2: "When people say it differently", list: ["<strong>Years:</strong> 1999 is read “nineteen ninety-nine”, not “one thousand nine hundred ninety-nine”.", "<strong>Hundreds:</strong> 1,500 is often spoken as “fifteen hundred”. In a contract, write “one thousand five hundred”.", "<strong>Phone and room numbers:</strong> read each digit on its own.", "<strong>Decimals with a zero at the end:</strong> 2.50 becomes “two point five” here, because the last zero has no value. For money, write the cents yourself."] },
      { h2: "Check a long number", paragraphs: ["Use the tool to count zeros. If you type 10000000 and read “ten million”, but you meant one million, there is one zero too many. This is quicker than counting digits on the screen."] },
    ],
  },
  "mic-test.html": {
    sections: [
      { h2: "Read the level while you speak", table: { headers: ["Level", "Meaning", "What to do"], rows: [["silent", "No signal at all", "Check the mute switch and the selected device"], ["Below −50", "Too quiet, counted as no sound", "Raise the input volume in the system"], ["−50 to −30", "Quiet", "Move closer, to about a hand's width"], ["−30 to −10", "Good for calls", "Nothing"], ["Peak near 0", "Too loud, may crackle", "Lower the input volume or move back"]] }, paragraphs: ["The table shows what the numbers mean. The scale is not linear. " + `At −20 dBFS the signal has ${f(10 ** (-20 / 20) * 100)}% of the largest possible amplitude, at −40 only ${f(10 ** (-40 / 20) * 100)}%. A step of 6 dB roughly doubles or halves it.`] },
      { h2: "Listen for this in the five seconds", list: ["<strong>Humming:</strong> often a cable or a power supply. Try another USB port, or run the laptop on battery.", "<strong>Bursts of air on P and B:</strong> speak past the microphone and not straight into it.", "<strong>An empty room sound:</strong> you are too far away. Curtains and carpets help too.", "Stay quiet for the first second. What you hear then is the noise of your room."] },
      { h2: "What the sample rate tells you", table: { headers: ["Value", "Typical for"], rows: [["8 or 16 kHz", "Bluetooth headset in call mode"], ["44.1 kHz", "The setting for music CDs"], ["48 kHz", "Most built-in and USB microphones"]] }, paragraphs: ["A Bluetooth headset may switch to a simpler sound mode when its microphone is in use. Music then sounds dull too. One channel, called mono, is normal for a voice."] },
      { h2: "It works here but not in the call", paragraphs: ["Then the microphone itself is fine. Open the audio settings of Zoom, Teams or Meet and choose the same device by name, because each program remembers its own choice. On a computer, also check that the system allows this program to use the microphone."] },
    ],
  },
};
