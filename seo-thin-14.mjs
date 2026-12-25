/** Guides for the everyday tools that only had general text. */
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return Math.floor(((hi + 0.05) / (lo + 0.05)) * 100) / 100;
};
const mb = (kbps, min) => `${((kbps * 60 * min) / 8000).toFixed(1)} MB`;
const n = (x) => Math.round(x).toLocaleString("en-US");
const nin = (x) => Math.round(x).toLocaleString("en-IN");

export const thinPageDepth14 = {
  "word-counter.html": {
    sections: [
      { h2: "How long is a text with this many words?", table: { headers: ["Words", "A4 pages, single spacing", "Reading time", "Speaking time"], rows: [250, 500, 1000, 1500, 3000].map((w) => [n(w), String(w / 500), `${Math.max(1, Math.round(w / 230))} min`, `${Math.round((w / 130) * 2) / 2} min`]) }, paragraphs: ["Pages are for 12-point text. With double spacing you need twice as many. Reading is counted at 230 words a minute and speaking at 130."] },
      { h2: "Why Word can show another number", list: ["A word with a hyphen, such as “well-known”, is one word here.", "Text in headers, footnotes and text boxes may be counted in Word but is missing if you did not copy it.", "A dash with spaces around it counts as a word here, because it stands alone.", "Your school may leave out the title, quotes or the list of sources. Ask which rule applies."] },
      { h2: "Cut a text that is too long", list: ["Delete “very”, “really” and “in order to”.", "Turn “made a decision” into “decided”.", "Remove a sentence that only repeats the one before it.", "Read the text aloud. Where you run out of breath, split the sentence."] },
    ],
  },
  "character-counter.html": {
    sections: [
      { h2: "Character limits you may need", table: { headers: ["Where", "Limit"], rows: [["Post on X, free account", "280"], ["Instagram caption", "2,200"], ["Instagram bio", "150"], ["LinkedIn post", "3,000"], ["YouTube title", "100"], ["One SMS in English", "160"], ["One SMS with emoji or Hindi", "70"], ["Page title in Google", "About 60 are shown"], ["Description in Google", "About 155 are shown"]] }, paragraphs: ["Google cuts by width and not by number, so a title with many wide letters is cut earlier."] },
      { h2: "Emoji and Indian scripts", paragraphs: ["Most emoji count as two characters here, and a family or a flag can count as four or more. In Hindi, a letter and its vowel sign are two characters, although they look like one. Websites count in different ways. If you are close to the limit, leave a few characters free."] },
      { h2: "A form refuses your text?", list: ["Look for spaces at the end. They count too.", "A line break counts as one character here and as two in some old forms.", "Compare the two numbers in the tool. Some forms count without spaces."] },
    ],
  },
  "json-formatter.html": {
    sections: [
      { h2: "Find the mistake", paragraphs: ["The error message gives a position. The real mistake is often just before it: a missing comma in line 4 is reported at the start of line 5. If the message says “Unexpected end”, a closing bracket is missing."] },
      { h2: "Two things that change without a warning", list: ["<strong>Long numbers:</strong> above 9,007,199,254,740,991 the last digits can change. Put long IDs in quotes.", "<strong>The same key twice:</strong> only the last value stays."], paragraphs: ["The order of the keys stays the same, except that keys that are whole numbers move to the front."] },
      { h2: "Before you paste real data", paragraphs: ["This page works on your own computer, but an API answer can hold tokens, passwords or customer names. Remove them before you share the formatted text in a chat or a ticket. If you copy JSON from a log, check that the quotes are straight. A chat program or Word often turns them into curly quotes, and then the text is no longer valid JSON."] },
      { h2: "Format or minify?", table: { headers: ["", "Format", "Minify"], rows: [["Good for", "Reading and comparing", "Sending and storing"], ["Size", "Often 20% to 50% larger", "As small as possible"], ["Data", "The same", "The same"]] } },
    ],
  },
  "qr-code-generator.html": {
    sections: [
      { h2: "What to type for each kind of code", table: { headers: ["Purpose", "Text"], rows: [["Website", "https://example.com/menu"], ["Phone call", "tel:+919800000000"], ["Email", "mailto:hello@example.com"], ["Wi-Fi", "WIFI:T:WPA;S:Cafe Guest;P:coffee123;;"], ["Message", "Any text up to a few hundred characters"]] }, paragraphs: ["For the web, always start with https://. Without it some phones search for the text and do not open the page."] },
      { h2: "How large to print it", table: { headers: ["Seen from", "Smallest width"], rows: [["Business card, 20 cm", "2 cm"], ["Table or menu, 40 cm", "4 cm"], ["Poster, 2 m", "20 cm"], ["Shop window, 3 m", "30 cm"]] }, paragraphs: ["Divide the distance by ten. The largest image here is 512 pixels, which prints sharply up to about 5 cm. For a poster, the squares can be enlarged in a design program without smoothing."] },
      { h2: "Make sure it can be read", list: ["Dark squares on a light background. Many scanners fail with light on dark.", "Leave white space of four squares on every side.", "A short address gives fewer and larger squares.", "Test the printed code with an old phone and with a new one."] },
    ],
  },
  "qr-code-scanner.html": {
    sections: [
      { h2: "What the text in a code means", table: { headers: ["It starts with", "It does this"], rows: [["https://", "Opens a website"], ["upi://pay", "Opens a payment app with a payee"], ["WIFI:", "Joins a wireless network"], ["BEGIN:VCARD", "Saves a contact"], ["tel: or sms:", "Starts a call or a message"]] } },
      { h2: "If the code is not read", list: ["Move the phone back until the whole code and its white border are visible.", "Turn off the torch if the paper reflects.", "Make a screenshot brighter, then upload it again.", "Cut out everything around the code if a photo shows several codes."] },
      { h2: "Signs of a false code", paragraphs: ["You never scan a code or type a UPI PIN to receive money. Anyone who asks for it wants to take money from you. On a parking meter or a shop counter, check if a sticker covers the original code. Read the domain name from right to left: in “bank.example-login.com” the owner is example-login.com, not the bank."] },
    ],
  },
  "text-repeater.html": {
    sections: [
      { h2: "Settings for common jobs", table: { headers: ["Job", "Text", "Separator"], rows: [["Birthday message", "Happy birthday! 🎂", "New line"], ["Row of emoji", "❤️", "Nothing"], ["Test data for a table", "test@example.com", "New line"], ["Placeholder words", "lorem", "Space"], ["Numbered list", "Item", "New line, with numbers on"]] } },
      { h2: "How many repeats fit?", table: { headers: ["Where", "Limit", "Repeats of “Happy birthday! ”"], rows: [["Post on X", "280", String(Math.floor(280 / 16))], ["Instagram caption", "2,200", String(Math.floor(2200 / 16))], ["WhatsApp message", "65,536", n(Math.floor(65536 / 16))]] }, paragraphs: ["A long message can freeze an old phone. A few hundred lines are enough for a joke."] },
      { h2: "Test a form with it", paragraphs: ["Repeat one letter 256 or 1,000 times and paste it into a field. You see at once if the form cuts the text, shows a clear message or breaks the page. Use numbered lines to see where the text was cut."] },
    ],
  },
  "upi-payment-link-generator.html": {
    meta: { directAnswer: "Type your UPI ID, your name and an amount to get a payment link and a QR code. The money goes straight from the payer's app to your account." },
    sections: [
      { h2: "Link or QR code?", table: { headers: ["Situation", "Better choice"], rows: [["Customer in your shop", "Printed QR code"], ["Invoice as a PDF", "QR code in the PDF"], ["Chat with somebody on a phone", "Link, or the QR code as a picture"], ["Website seen on a computer", "QR code, because a computer has no UPI app"]] }, paragraphs: ["Some chat apps do not make a upi:// link clickable. In that case send the picture of the code or your plain UPI ID."] },
      { h2: "Fill in the fields", list: ["<strong>UPI ID:</strong> copy it from your payment app. One wrong letter sends the money to somebody else.", "<strong>Name:</strong> write it as in your bank account. The payer compares it with the name in the app.", "<strong>Amount:</strong> leave it empty for tips or donations.", "<strong>Note:</strong> an invoice number helps you to find the payment later."] },
      { h2: "What it cannot do", paragraphs: ["The link does not tell you if somebody has paid. Check your bank account or your app, and do not trust a screenshot. A normal UPI ID is meant for private payments. If you receive many payments as a business, ask your bank for a merchant QR code, which has higher limits and a daily report."] },
    ],
  },
  "spin-the-wheel.html": {
    sections: [
      { h2: "Ideas for the wheel", table: { headers: ["Use", "Entries", "Remove the winner?"], rows: [["Who answers next in class", "Names of the pupils", "Yes, until everyone had a turn"], ["Prize draw", "Names or ticket numbers", "Yes"], ["What to eat", "Five places that you like", "No"], ["Housework", "Tasks", "Yes"], ["Fitness game", "20 squats, 10 push-ups, rest", "No"]] } },
      { h2: "Give one entry a larger chance", table: { headers: ["Lines", "Chance of A"], rows: [["A, B, C, D", "25%"], ["A, A, B, C, D", "40%"], ["A, A, A, B, C, D", "50%"]] }, paragraphs: ["Write an entry on two lines to double its slices. In a prize draw, tell people about this rule before you start."] },
      { h2: "A draw that people trust", list: ["Show the complete list on the screen first.", "Say how many winners there are and what happens if somebody does not answer.", "Record the screen from the list to the last winner.", "Do not spin again because you do not like the result."] },
    ],
  },
  "video-to-mp3.html": {
    sections: [
      { h2: "File size by quality", table: { headers: ["Quality", "10 minutes", "1 hour", "Good for"], rows: [[96, "Speech and lectures"], [128, "Podcasts"], [192, "Most music"], [320, "Music on good speakers"]].map(([k, u]) => [`${k} kbps`, mb(k, 10), mb(k, 60), u]) }, paragraphs: ["The size depends only on the length and the quality, not on the size of the video. A higher number cannot repair poor sound in the original."] },
      { h2: "If the conversion stops", list: ["Close other tabs. A video of more than 1 GB can need more memory than a phone has.", "Try a computer with Chrome or Edge for long videos.", "Check that the video has sound at all. A screen recording is often silent.", "Films from a shop are protected and cannot be converted."] },
      { h2: "What people use it for", paragraphs: ["A lecture as sound takes about 45 MB for an hour, so you can listen on the way to work. Musicians take the sound of a rehearsal from a phone video. For a written text, play the MP3 aloud next to the <a href=\"/speech-to-text/\">speech to text</a> tool. Use only videos that are yours or that you may copy."] },
    ],
  },
  "meme-generator.html": {
    sections: [
      { h2: "A joke that works", list: ["Put the normal situation on top and the surprise at the bottom.", "Use at most eight words in each line.", "Do not explain the picture. The text should add something new.", "Show it to one friend. If you must explain it, change it."] },
      { h2: "Picture sizes for sharing", table: { headers: ["Where", "Shape", "Pixels"], rows: [["Instagram or Facebook post", "Square", "1080 × 1080"], ["Instagram portrait", "4:5", "1080 × 1350"], ["Story or WhatsApp status", "9:16", "1080 × 1920"], ["X", "16:9", "1200 × 675"]] }, paragraphs: ["Cut the picture to its shape first with the <a href=\"/image-cropper/\">image cropper</a>. If you crop after adding the text, you can cut off the words."] },
      { h2: "JPG or PNG?", paragraphs: ["Choose JPG for a photo and PNG for a drawing or a screenshot. WhatsApp and Instagram make the file smaller again. Large letters stay readable after that, and thin ones do not."] },
      { h2: "Other people's pictures", paragraphs: ["A photo from the web belongs to somebody. A private joke is rarely a problem, but a company needs permission for an advert. Do not make fun of private people or children."] },
    ],
  },
  "color-contrast-checker.html": {
    sections: [
      { h2: "Common colours on white", table: { headers: ["Text colour", "Contrast on white", "Small text", "Large text"], rows: ["#767676", "#999999", "#0066CC", "#E60000", "#FF6600", "#008A00"].map((c) => { const r = ratio(c, "#FFFFFF"); return [`<code>${c}</code>`, `${r.toFixed(2)}:1`, r >= 4.5 ? "Pass" : "Fail", r >= 3 ? "Pass" : "Fail"]; }) }, paragraphs: ["<code>#767676</code> is the lightest grey that is still allowed for small text on white. Many websites use <code>#999999</code>, which is too light."] },
      { h2: "Repair a pair that fails", list: ["Make the text darker first. This changes the look less than a new background.", "Try the text in white on a darker button colour.", "Larger and bolder text needs only 3:1.", "Test the state under the mouse and the state after a click too."] },
      { h2: "What the number does not tell", paragraphs: ["Good contrast is not enough if colour is the only sign. Red and green look alike to about one man in twelve. Add a word, an icon or a line under links. Logos and buttons that are switched off do not need to reach the limit."] },
    ],
  },
  "fancy-text-generator.html": {
    sections: [
      { h2: "Which style works where", table: { headers: ["Place", "Good choice", "Avoid"], rows: [["Instagram bio", "Bold for one line", "The whole bio in script"], ["WhatsApp", "Its own bold: *word*", "Bubbles, hard to read"], ["Email subject", "Normal letters", "Any style, spam filters dislike it"], ["User names", "Normal letters", "Most sites refuse the characters"], ["School or job papers", "Normal letters", "Every style"]] } },
      { h2: "Why it can harm your reach", paragraphs: ["For a computer, a bold letter from this tool is not the letter A. A search for your name does not find it in script, and a hashtag in fancy letters does not work. Keep your name, your city, your job and all hashtags in normal letters. Use a style only for decoration."] },
      { h2: "Think of people who listen", paragraphs: ["Many blind people let the phone read a text aloud. The phone may say “mathematical bold capital H” for each letter, or say nothing. One styled word is fine. A full sentence is not."] },
    ],
    faqs: [{ q: "How do I turn it back into normal text?", a: "Type the text again. Some programs can do it for you, because the characters have a link to the normal letters, but a simple change of font does not help." }],
  },
  "llms-txt-generator.html": {
    meta: { directAnswer: "llms.txt is a short Markdown file that lists the most important pages of your website for AI tools. Fill in the fields, copy the result and save it as /llms.txt." },
    sections: [
      { h2: "How the file looks", list: ["<code># Example Shop</code> is the name of the site.", "<code>&gt; Handmade lamps, sent within India.</code> is one sentence about it.", "<code>## Pages</code> starts a list.", "<code>- [Prices](https://example.com/prices/): delivery included</code> is a link with a note."] },
      { h2: "Three files with different jobs", table: { headers: ["File", "For", "Job"], rows: [["robots.txt", "Crawlers", "Says what they may read"], ["sitemap.xml", "Search engines", "Lists every page"], ["llms.txt", "AI tools", "Explains the best pages"]] }, paragraphs: ["llms.txt cannot block anyone. To keep an AI crawler out, use the <a href=\"/robots-txt-generator/\">robots.txt</a> file."] },
      { h2: "What to expect", paragraphs: ["It is a proposal and not an official standard. Google has said that it does not use the file for search. Some coding tools and chat programs read it when a user gives them the address. It takes ten minutes, so it does no harm, but clear pages help you more."], list: ["List 10 to 30 pages, not all of them.", "Write notes that say what the page answers.", "Update the file when an address changes."] },
    ],
  },
  "percentile-calculator.html": {
    sections: [
      { h2: "What a percentile means with 12 lakh candidates", table: { headers: ["Percentile", "Candidates above you, about", "Rank, about"], rows: [99.9, 99, 97, 95, 90, 80].map((p) => [String(p), nin(((100 - p) / 100) * 1200000), nin(((100 - p) / 100) * 1200000 + 1)]) }, paragraphs: ["Rank ≈ (100 − percentile) ÷ 100 × number of candidates + 1. Use the number of people who sat the exam, not the number who registered."] },
      { h2: "Exams with several shifts", paragraphs: ["JEE Main compares you only with the people in your own shift. The best score in each shift gets 100, even if one shift had a harder paper. This is why two people with the same marks can have different percentiles. You cannot find your official percentile from your marks alone, only an estimate."] },
      { h2: "Percent, percentile and rank", table: { headers: ["Number", "Question it answers"], rows: [["72%", "How many of the marks did I get?"], ["95th percentile", "How many people did I beat or equal?"], ["Rank 60,001", "How many people are in front of me?"]] } },
    ],
  },
  "image-cropper.html": {
    sections: [
      { h2: "Sizes for common places", table: { headers: ["Use", "Shape", "At least (pixels)"], rows: [["Instagram post", "1:1 or 4:5", "1080 × 1080 or 1080 × 1350"], ["Story, reel or short", "9:16", "1080 × 1920"], ["YouTube thumbnail", "16:9", "1280 × 720"], ["Photo print, 10 × 15 cm", "3:2", "1800 × 1200"], ["Profile picture", "1:1", "400 × 400"]] }, paragraphs: ["The size of your crop is shown while you drag. If it is smaller than the number in the table, the picture will look soft."] },
      { h2: "Where to cut", list: ["Do not cut a person at the neck, elbows, knees or ankles.", "Leave more space on the side to which the person looks.", "Put the horizon on the upper or lower third.", "For a round profile picture, keep the face in the middle. The corners disappear."] },
      { h2: "Cropping is not hiding", paragraphs: ["The part outside the box is really gone from the new file, so you can use the tool to remove a name or an address at the edge. For something in the middle, crop is no help. Cropping does not change the number of KB to a fixed value. If a form has a limit, use the <a href=\"/image-compress/\">image compressor</a> after this step."] },
    ],
  },
  "voice-recorder.html": {
    sections: [
      { h2: "Which file to download", table: { headers: ["File", "Size", "Good for"], rows: [["Browser format (WebM or M4A)", "Small, often under 1 MB a minute", "Notes, sending to a friend"], ["WAV", "Several MB a minute", "Editing, music, old programs"]] }, paragraphs: ["If a program cannot open the WebM file, download the WAV file. WhatsApp and email often refuse large files, so use the small one there."] },
      { h2: "If you hear nothing", list: ["Look at the level bar while you speak. If it does not move, another microphone is chosen.", "Click the icon next to the web address and allow the microphone.", "Close a video call. It can block the microphone.", "On a Mac or a Windows PC, allow the browser in the privacy settings of the system."] },
      { h2: "Before a long recording", list: ["Make a test of ten seconds and listen to it.", "Put the phone on silent and plug in the laptop.", "Do not close or reload the tab. The recording exists only there until you download it.", "Ask everybody in the room if they agree. In many countries this is the law."] },
    ],
  },
  "html-formatter.html": {
    sections: [
      { h2: "What each button does", table: { headers: ["Language", "Beautify", "Minify"], rows: [["HTML", "Yes", "Yes, keeps pre, textarea and script"], ["CSS", "Yes", "Yes"], ["JavaScript", "Yes", "No, use a build tool"], ["JSON", "Yes", "Yes"]] } },
      { h2: "Use it to find mistakes", paragraphs: ["After Beautify each closing tag should stand under its opening tag. If the rest of the page moves to the right and never comes back, a tag was not closed just before that place. In CSS a missing bracket has the same effect: the next rule appears inside the one before."] },
      { h2: "When a space changes the page", paragraphs: ["A line break between two inline elements, such as links or buttons, is shown as a small gap. After a format or minify step, look at menus and rows of icons once in the browser. In a team, agree on one style and format all files in one separate commit. Otherwise every change shows hundreds of lines."] },
    ],
  },
  "pdf-to-jpg.html": {
    sections: [
      { h2: "Size of an A4 page as a picture", table: { headers: ["Quality", "Pixels", "Good for"], rows: [["96 dpi", "794 × 1123", "Preview on a screen"], ["150 dpi", "1240 × 1754", "WhatsApp, email, websites"], ["300 dpi", "2480 × 3508", "Printing and small text"]] } },
      { h2: "JPG, PNG or WebP?", table: { headers: ["Format", "File size", "Choose it for"], rows: [["JPG", "Small for photos", "Forms and old programs"], ["PNG", "Large", "Text, tables, drawings"], ["WebP", "Smallest", "Websites"]] }, paragraphs: ["Many upload forms accept only JPG. If the form has a limit in KB, convert the page here and then use the <a href=\"/image-compress/\">image compressor</a>."] },
      { h2: "Good to know", list: ["The text in the picture can no longer be selected or searched. Keep the PDF.", "Links and form fields do not work in the picture.", "A PDF with a password must be opened and saved without it first.", "For 50 pages or more at 300 dpi, convert them in groups. This needs less memory."] },
    ],
  },
  "pdf-to-word.html": {
    sections: [
      { h2: "What arrives in the Word file", table: { headers: ["In the PDF", "In the DOCX"], rows: [["Paragraphs of text", "Yes, you can edit them"], ["Page breaks", "Yes"], ["Bold text, fonts and colours", "No"], ["Tables", "Only the words, without lines and cells"], ["Pictures and logos", "No"], ["Scanned pages", "Nothing, because they hold no text"]] } },
      { h2: "Test your PDF in five seconds", paragraphs: ["Open the PDF and try to select one word with the mouse. If you can select it, this tool can read it. If the whole page turns blue, it is a scan. For a scan, open the file in Google Drive with Google Docs, which can read text in pictures."] },
      { h2: "Clean up the result", list: ["Two columns can be mixed line by line. Check the order of the sentences first.", "Join lines that end too early. In Word, search for ^p and replace it with a space in the marked part.", "Give headings a style again, so that you can make a table of contents.", "Compare names, numbers and dates with the PDF."] },
    ],
    faqs: [{ q: "I need the same layout. What can I do?", a: "Open the PDF directly in Microsoft Word. It tries to rebuild tables and pictures. If you only need to sign or fill in the file, do not convert it at all." }],
  },
  "tds-calculator.html": {
    sections: [
      { h2: "From which amount must you deduct?", table: { headers: ["Payment", "Old section", "Rate", "Deduct when it is above"], rows: [["Contractor, person or HUF", "194C", "1%", "₹30,000 once or ₹1 lakh a year"], ["Contractor, company or firm", "194C", "2%", "₹30,000 once or ₹1 lakh a year"], ["Professional fees", "194J", "10%", "₹50,000 a year"], ["Commission", "194H", "2%", "₹20,000 a year"], ["Rent for land, building or furniture", "194-I", "10%", "₹50,000 a month"], ["Rent for machines", "194-I", "2%", "₹50,000 a month"]] }, paragraphs: ["The commission rate was 5% until 30 September 2024. Since 1 April 2026 these payments are all in section 393 of the Income-tax Act, 2025. The old numbers are still used in daily work, so the tool shows them."] },
      { h2: "Take TDS from the amount before GST", paragraphs: ["If the invoice shows GST in a separate line, deduct TDS only from the value without it. For a fee of ₹1,00,000 plus ₹18,000 GST, the TDS at 10% is ₹10,000. You pay ₹1,08,000 to the consultant and ₹10,000 to the government."] },
      { h2: "After you deduct", list: ["Pay the TDS by the 7th of the next month. For March you have until 30 April.", "File the TDS return every quarter.", "Give the other person the TDS certificate, so that they can claim the amount.", "Without a PAN, the rate is normally 20%. Ask for the PAN before the first payment.", "Private persons deduct only in some cases, for example for rent above ₹50,000 a month."] },
    ],
  },
  "pdf-merge.html": {
    sections: [
      { h2: "Get the order right at once", list: ["Rename the files 01, 02, 03 before you choose them. Most file windows then list them in this order.", "If you select files one by one, check the list before you press the button.", "Open the result and look at the first page of each part."], paragraphs: ["If two pages are in the wrong place, you do not have to start again. Split the file, change the order and merge the parts once more."] },
      { h2: "Size of the new file", paragraphs: ["The new file is about as large as all files together, because nothing is compressed. Five scans of 2 MB make a file of 10 MB. If the website has a limit, merge first and compress last. In this way you need to compress only once, and you can see if the text is still readable."] },
      { h2: "What can go wrong", list: ["A file with a password cannot be merged. Open it with the password and print it to a new PDF first.", "A digital signature is no longer valid after merging. Send a signed contract as its own file.", "Pages keep their size, so A4 and Letter can stand next to each other. For printing, choose “Fit to page”.", "Form fields with the same name can show the same text. Print filled forms to a PDF before you merge them."] },
    ],
  },
  "domain-age.html": {
    sections: [
      { h2: "How to read the four results", table: { headers: ["Field", "What it tells you"], rows: [["Registered", "Start of the present registration. An older owner may have let the name expire before"], ["Age", "Time since that day"], ["Expires", "The owner must renew by then"], ["Last changed", "New server, new company or a renewal"]] } },
      { h2: "Check a shop before you pay", list: ["A shop that claims “20 years of experience” with a domain of three weeks is a warning.", "Many false shops use a domain that is only a few weeks or months old.", "An old domain is no proof. Criminals buy old names too.", "Look for a full address, search the name with the word “scam”, and pay by card."] },
      { h2: "Buying a used domain", paragraphs: ["Look at old versions of the site on web.archive.org. If it once sold pills or casino games, search engines and mail filters may still distrust it. Search Google for “site:” and the name. No result for an old domain can mean a penalty. Check also that the name is not a trademark."] },
    ],
  },
};

export const seoLabDepth = {
  sections: [
    { h2: "Which tool for which step", table: { headers: ["Step", "Question", "Tool"], rows: [["1. Before writing", "Which words do people use?", '<a href="/keyword-density-checker/">Keyword density</a> of the pages that rank now'], ["2. Title and description", "Will Google cut them?", '<a href="/meta-description-checker/">Meta description checker</a>'], ["3. Address", "Is it short and readable?", '<a href="/slug-generator/">Slug generator</a>'], ["4. Before publishing", "How does a shared link look?", '<a href="/open-graph-tag-generator/">Open Graph generator</a>'], ["5. After publishing", "Can search engines find all pages?", '<a href="/sitemap-xml-generator/">Sitemap generator</a>']] } },
    { h2: "What brings visitors to a small site", list: ["One page for one question. Answer it in the first two sentences.", "Something that others do not have: your own numbers, photos or a worked example.", "Links between your pages, with words that say what follows.", "A page that is quick and easy to read on a phone."], paragraphs: ["Do not repeat a word to reach a certain percentage. Google does not use such a number, and the text gets worse."] },
    { h2: "How long it takes", paragraphs: ["A new page is often found within days, but it can take weeks until it is shown, and months until it ranks well. Look at Google Search Console once a week. If a page gets many impressions and few clicks, write a better title. If it gets no impressions, the page may not be in the index yet."] },
  ],
};
