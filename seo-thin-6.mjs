/**
 * In-depth guides for thin pages, group 6. Same shape as seo-demand-depth.mjs.
 * Tables use the same formulas and constants as the tools.
 */
const f = (n, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const usd = (n, d = 2) => `$${f(n, d)}`;
const inr = (n, d = 2) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d })}`;

const catYears = (y) => (y <= 1 ? 15 * y : y <= 2 ? 15 + 9 * (y - 1) : 24 + 4 * (y - 2));
const heatIndex = (T, R) => {
  let hi = (T + 0.5 * (T + 61 + (T - 68) * 1.2 + R * 0.094)) / 2;
  if (hi >= 80) {
    hi = -42.379 + 2.04901523 * T + 10.14333127 * R - 0.22475541 * T * R - 0.00683783 * T * T - 0.05481717 * R * R + 0.00122874 * T * T * R + 0.00085282 * T * R * R - 0.00000199 * T * T * R * R;
    if (R < 13 && T >= 80 && T <= 112) hi -= ((13 - R) / 4) * Math.sqrt((17 - Math.abs(T - 95)) / 17);
    else if (R > 85 && T >= 80 && T <= 87) hi += ((R - 85) / 10) * ((87 - T) / 5);
  }
  return hi;
};
const windChill = (T, V) => 35.74 + 0.6215 * T - 35.75 * V ** 0.16 + 0.4275 * T * V ** 0.16;
const pay = (P, rate, years) => {
  const r = rate / 1200, n = years * 12;
  return r ? (P * r * (1 + r) ** n) / ((1 + r) ** n - 1) : P / n;
};
const split = (P, rate, years, from, to) => {
  const m = pay(P, rate, years);
  let bal = P, principal = 0, interest = 0;
  for (let i = 1; i <= to; i++) {
    const int = (bal * rate) / 1200;
    bal -= m - int;
    if (i >= from) { interest += int; principal += m - int; }
  }
  return { principal, interest, bal: Math.max(0, bal) };
};
const factorial = (n) => { let r = 1n; for (let i = 2n; i <= BigInt(n); i++) r *= i; return r; };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const bytes = (s) => [...new TextEncoder().encode(s)];
const hex = (s) => bytes(s).map((b) => b.toString(16).padStart(2, "0")).join(" ");
const bin = (s) => bytes(s).map((b) => b.toString(2).padStart(8, "0")).join(" ");
const rgbHex = (...c) => `#${c.map((x) => x.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
const isoWeek = (y, m, d) => {
  const x = new Date(Date.UTC(y, m - 1, d));
  x.setUTCDate(x.getUTCDate() + 4 - (x.getUTCDay() || 7));
  const yr = x.getUTCFullYear();
  return { y: yr, w: Math.ceil(((x - Date.UTC(yr, 0, 1)) / 86400000 + 1) / 7) };
};
const week1Monday = (y) => {
  const x = new Date(Date.UTC(y, 0, 4));
  x.setUTCDate(4 - ((x.getUTCDay() || 7) - 1));
  return x.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
};
const hm = (mins) => `${Math.floor(mins / 60)} h ${mins % 60} m`;

export const thinPageDepth6 = {
  "aadhaar-format-checker.html": {
    meta: { directAnswer: "A valid Aadhaar number has 12 digits, does not start with 0 or 1, and ends with a Verhoeff check digit. Passing this check does not prove that the number was issued." },
    sections: [
      {
        h2: "What each result means",
        table: {
          headers: ["Message", "Meaning"],
          rows: [
            ["Enter exactly 12 digits", "There are too few or too many digits, or the text has letters, hyphens or other symbols. Spaces are allowed."],
            ["Do not start with 0 or 1", "The first digit is outside the range 2 to 9."],
            ["Check digit failed", "At least one digit is wrong, or two digits are swapped."],
            ["Format check passed", "The digits fit the pattern. Nothing is known about the holder or the status."],
          ],
        },
      },
      {
        h2: "How the check digit catches typing errors",
        paragraphs: [
          "The first 11 digits decide the 12th digit. The Verhoeff method mixes each digit with its position, so moving a digit changes the result. It detects every single wrong digit and every swap of two neighboring digits.",
          "These are the two most common errors when people copy a long number by hand. If the check fails, compare the number with the card in groups of four digits.",
        ],
      },
      {
        h2: "What this check cannot do",
        list: [
          "<strong>Confirm identity:</strong> many unused numbers also pass the pattern test.",
          "<strong>Show the status:</strong> only UIDAI can say if an Aadhaar number is active.",
          "<strong>Check a VID:</strong> a Virtual ID has 16 digits and will be rejected here.",
          "<strong>Check an enrolment ID:</strong> the number on an enrolment slip is a different, longer reference.",
        ],
      },
    ],
    faqs: [
      { q: "Is my Aadhaar number sent anywhere?", a: "No. The calculation runs in your browser. Still, avoid typing it on a shared computer, and share a masked Aadhaar when the full number is not required." },
      { q: "How can I verify a real Aadhaar number?", a: "Use the verification service on the official UIDAI website or app. A format check is only a first step to find typing mistakes." },
    ],
  },

  "ai-blog-intro-writer.html": {
    meta: { directAnswer: "Enter a post title and an outline, and Chrome's on-device AI drafts an introduction of two to three paragraphs. Check every fact before you publish it." },
    sections: [
      {
        h2: "What a useful introduction does",
        paragraphs: ["Readers decide quickly whether a page answers their question. A good opening does three jobs in about 60 to 120 words."],
        list: [
          "<strong>Names the problem:</strong> say what the reader is trying to do or decide.",
          "<strong>Gives the short answer:</strong> put the main point near the top, not at the end.",
          "<strong>Sets the scope:</strong> say what the article covers and who it is for.",
        ],
      },
      {
        h2: "Better outlines give better drafts",
        paragraphs: ["The model only knows your title and outline. The sample outline mentions a rule of 3 to 6 months of expenses, so the draft can use that number. Without it, the text will probably be general."],
        table: {
          headers: ["Weak outline point", "Stronger outline point"],
          rows: [
            ["Saving tips", "Save one month of rent first, then build to three months"],
            ["Where to keep cash", "Savings account versus fixed deposit, and how fast you can withdraw"],
            ["Who it is for", "First job, no dependents, renting"],
          ],
        },
      },
      {
        h2: "Editing the draft",
        paragraphs: [
          "Delete the first sentence if it could open any article on the subject. Then add one detail that only you have, such as a result, a price you paid or a mistake you made.",
          "Look for claims that were not in your outline. A small local model can invent figures that sound correct.",
        ],
      },
    ],
    faqs: [
      { q: "Why do I get a different intro each time?", a: "The model picks words with some randomness. Run it two or three times and combine the best sentences." },
      { q: "Does search ranking suffer if AI wrote the intro?", a: "Google says it judges the quality of content, not how it was made. Generic text that adds nothing for the reader is the real risk." },
    ],
  },

  "ai-cover-letter-writer.html": {
    meta: { directAnswer: "This tool turns a job title and short notes about your background into a formal cover letter draft of three to four paragraphs. Add your own proof and contact details before you send it." },
    sections: [
      {
        h2: "Notes that lead to a strong letter",
        paragraphs: ["The default notes say \"led migration to TypeScript\". That is a good start, but a result makes it stronger. Add the size of the work and what changed because of it."],
        table: {
          headers: ["Include", "Example note"],
          rows: [
            ["A result", "Cut page load time from 4 s to 2 s"],
            ["Scale", "Team of 6, product with 40,000 users"],
            ["A match with the job ad", "The ad asks for Node; I have used it for 5 years"],
            ["A real reason for applying", "I use the company's command line tool every day"],
          ],
        },
      },
      {
        h2: "A paragraph plan to compare with the draft",
        list: [
          "<strong>Paragraph 1:</strong> the role you want and your best reason to be considered.",
          "<strong>Paragraph 2:</strong> one achievement that matches the main need in the job ad.",
          "<strong>Paragraph 3:</strong> why this employer, with one specific detail.",
          "<strong>Closing:</strong> thanks, availability and your contact details.",
        ],
      },
      {
        h2: "Check before you apply",
        paragraphs: [
          "Remove any skill, employer or number that you did not type. You are responsible for every claim, and an interviewer may ask about it.",
          "Replace placeholders such as a hiring manager's name. Keep the letter to one page, which is roughly 250 to 400 words. Read it aloud and change phrases that you would not say.",
        ],
      },
    ],
    faqs: [
      { q: "Can the tool read my resume or the job ad?", a: "It has no file upload. Paste the important lines into the background box as text." },
      { q: "Should I send the same letter to several companies?", a: "No. Change at least the first paragraph and the reason for applying. Run the tool again with new notes for each job." },
    ],
  },

  "ai-email-writer.html": {
    meta: { directAnswer: "Describe the email in one or two sentences, choose formal, neutral or casual, and the tool drafts a subject line and a body on your device." },
    sections: [
      {
        h2: "Put the facts in the brief",
        paragraphs: ["The model cannot see your inbox. If the brief has no amount or date, the draft will be vague or will guess. Compare these two versions of the default request."],
        table: {
          headers: ["Brief", "Likely effect"],
          rows: [
            ["Thank a client for their payment", "Polite but general text"],
            ["Thank Priya for the $450 payment for invoice 1042, received on March 3. The logo files arrive on Friday.", "A message the client can file and act on"],
          ],
        },
      },
      {
        h2: "Which tone to choose",
        list: [
          "<strong>Formal:</strong> first contact, complaints, banks, schools and government offices.",
          "<strong>Neutral:</strong> clients and colleagues you already know. This is the default.",
          "<strong>Casual:</strong> close teammates and friends.",
        ],
        paragraphs: ["Use the context box to say who is writing to whom, for example \"landlord to tenant\". If it is empty, the tool uses \"Professional email\"."],
      },
      {
        h2: "Before you press send",
        paragraphs: [
          "Check names, amounts, dates and attachments first, because those mistakes cost the most. Then check that the email makes one clear request and says when you need the answer.",
          "Cut any opening line that only fills space. Most work emails are easier to answer when they are under about 150 words.",
        ],
      },
    ],
    faqs: [
      { q: "Can this tool send the email?", a: "No. It only writes text. Copy the subject and the body into your own email app." },
      { q: "Is it safe to include private details in the brief?", a: "The text is processed by the AI model in your browser and is not sent to this site. Follow your employer's rules on AI tools before you paste client data." },
    ],
  },

  "ai-formalize-text.html": {
    meta: { directAnswer: "The tool rewrites casual text in a more formal tone and keeps about the same length. It uses Chrome's Rewriter API on your computer." },
    sections: [
      {
        h2: "What usually changes in a formal version",
        table: {
          headers: ["Casual", "Formal"],
          rows: [
            ["Hey", "Hello, or Dear and the name"],
            ["got my files ok?", "Have you received the files?"],
            ["asap", "by Thursday at 3 p.m."],
            ["can't, won't", "cannot, will not"],
            ["thx", "Thank you"],
            ["a lot of", "many, or the exact number"],
          ],
        },
        paragraphs: ["The rows are examples written by hand. The model may choose other words for the same input."],
      },
      {
        h2: "Formal does not mean complicated",
        paragraphs: [
          "Formal writing is complete and polite. It does not need long words. \"Please send the report by Friday\" is formal and short. \"Kindly be advised that the report is requested\" is only longer.",
          "If the result feels stiff, keep the corrected grammar and return some of your plain words.",
        ],
      },
      {
        h2: "Check that the meaning is the same",
        list: [
          "<strong>Urgency:</strong> \"asap\" can become a softer phrase. Add a real deadline.",
          "<strong>Requests:</strong> a direct question can turn into a statement that needs no reply.",
          "<strong>Names and numbers:</strong> compare them with your original line by line.",
          "<strong>Promises:</strong> \"I'll try\" must not become \"I will\".",
        ],
      },
    ],
    faqs: [
      { q: "Is this the same as a grammar checker?", a: "No. A grammar checker keeps your wording and fixes errors. This tool may replace whole sentences to change the tone." },
      { q: "When is a casual tone better?", a: "Use casual text for chat messages, close colleagues and many social posts. Very formal language there can sound cold or annoyed." },
    ],
  },

  "ai-meeting-notes-summarizer.html": {
    meta: { directAnswer: "Paste notes or a transcript and the tool returns the key points as a bullet list, with up to about five bullets. It does not label owners or deadlines, so check those yourself." },
    sections: [
      {
        h2: "How the summary is made",
        paragraphs: [
          "The tool asks Chrome's Summarizer API for key points at medium length. Chrome documents this setting as a maximum of five bullet points. The output uses Markdown, so each point starts with a symbol such as * or -.",
          "Five bullets suit a short team meeting. For a two-hour workshop, split the notes by agenda item and summarize each part separately.",
        ],
      },
      {
        h2: "Prepare the notes first",
        list: [
          "<strong>Put names before statements:</strong> \"Bob: fix login bug\" is clearer than \"he will fix it\".",
          "<strong>Write full dates:</strong> \"Friday, November 15\" stays correct when someone reads it next month.",
          "<strong>Mark decisions:</strong> start the line with the word \"Decision\".",
          "<strong>Remove small talk:</strong> greetings and audio problems use up space in the summary.",
        ],
      },
      {
        h2: "Turn the summary into minutes",
        paragraphs: ["A summary tells people what was discussed. Minutes tell them what happens next. The sample notes contain these actions:"],
        table: { headers: ["Owner", "Action", "Due"], rows: [["Alice", "Launch beta", "November 15"], ["Bob", "Fix login bug (P1)", "Not stated, so ask"], ["Carol", "Update docs", "Not stated, so ask"]] },
      },
    ],
    faqs: [
      { q: "Can it summarize an audio recording?", a: "No. It reads text only. Create a transcript with your meeting software first, then paste the text." },
      { q: "What if an important point is missing?", a: "Summaries leave things out by design. Compare the result with your original notes before you share it, especially for decisions, costs and dates." },
    ],
  },

  "ai-meta-description-generator.html": {
    meta: { directAnswer: "The tool asks Chrome's AI for one meta description of at most 155 characters, then shows the real count. Anything over 160 characters gets a warning to trim it." },
    sections: [
      {
        h2: "What to type in the topic box",
        paragraphs: ["Give facts, not only a keyword. The model has not read your page. Include the main benefit, one specific detail and the audience."],
        table: {
          headers: ["Part", "Example for a BMI page"],
          rows: [
            ["Main task", "Calculate BMI from height and weight"],
            ["Specific detail", "Metric and imperial units, adult ranges shown"],
            ["Difference", "Free, no account needed"],
          ],
        },
      },
      {
        h2: "Why the length is only a guide",
        paragraphs: [
          "Google cuts snippets by the width available on the screen, not at a fixed number of characters. On desktop, about 155 to 160 characters often fit. Mobile results can show fewer, so put the most important words first.",
          "AI models are not good at counting characters. Trust the count under the box, not the instruction in the prompt.",
        ],
      },
      {
        h2: "Review the draft",
        list: [
          "<strong>True:</strong> every feature mentioned exists on the page.",
          "<strong>Unique:</strong> no other page on your site has the same description.",
          "<strong>Natural:</strong> the main phrase appears once, not three times.",
          "<strong>Complete:</strong> the text makes sense if the last words are cut off.",
        ],
      },
    ],
    faqs: [
      { q: "Will Google always show my meta description?", a: "No. Google often builds the snippet from page text when it fits the search better. A clear description is still useful when Google does use it." },
      { q: "Is the meta description a ranking factor?", a: "Google says it is not used directly for ranking. It can affect how many people click the result." },
    ],
  },

  "ai-paraphrase-tool.html": {
    meta: { directAnswer: "The tool rewords your text and tries to keep the original tone and length. It is useful for unclear or repetitive sentences, not for hiding a source." },
    sections: [
      {
        h2: "Paraphrase, quote or summarize",
        table: {
          headers: ["Method", "What it does", "Citation needed for a source?"],
          rows: [
            ["Paraphrase", "Same idea and similar length in new words", "Yes"],
            ["Quote", "Exact words inside quotation marks", "Yes"],
            ["Summary", "Only the main idea, much shorter", "Yes"],
          ],
        },
        paragraphs: ["If the idea came from someone else, cite it. New words do not make it your idea. Many schools treat an uncited paraphrase as plagiarism."],
      },
      {
        h2: "How to get a usable result",
        list: [
          "<strong>Work in short parts:</strong> one paragraph at a time is easier to check.",
          "<strong>Fix the meaning first:</strong> the model cannot repair a sentence that is unclear to you.",
          "<strong>Protect fixed terms:</strong> restore product names, legal wording and technical terms if they change.",
        ],
      },
      {
        h2: "Example of a good paraphrase",
        paragraphs: [
          "Take the sample sentence: \"Our platform helps teams collaborate faster by keeping all project updates in one shared workspace.\" A faithful version is: \"Teams work together more quickly because every project update is in one place.\"",
          "The claim is the same and nothing was added. A version that says \"twice as fast\" would be wrong, because the source gives no number.",
        ],
      },
    ],
    faqs: [
      { q: "Will the result pass a plagiarism or AI detector?", a: "Nobody can promise that. Detectors make mistakes in both directions. Write the final version yourself and cite your sources." },
      { q: "Why is the output almost the same as my text?", a: "The tool is set to keep tone and length, so short or simple sentences change little. Run it again, or edit the sentence order by hand." },
    ],
  },

  "ai-product-description-writer.html": {
    meta: { directAnswer: "Enter a product name and its specifications, and the tool drafts two short paragraphs plus three bullet features. It can only describe what you type, so list real measurements and materials." },
    sections: [
      {
        h2: "Turn features into reasons to buy",
        paragraphs: ["A feature is a fact about the product. A benefit says why the fact matters. Shoppers need both. These examples use the default bottle."],
        table: {
          headers: ["Feature", "Benefit"],
          rows: [
            ["Insulated, 24 h cold", "Ice water is still cold at the end of a long shift"],
            ["Leak-proof lid", "It can lie flat in a bag next to a laptop"],
            ["Fits cup holders", "You can reach it while driving"],
            ["32 oz (about 946 ml)", "Fewer refills during the day"],
          ],
        },
      },
      {
        h2: "Details that shoppers look for",
        list: [
          "<strong>Size and weight:</strong> give both metric and US units.",
          "<strong>Material and care:</strong> for example, hand wash or dishwasher safe.",
          "<strong>What is in the box:</strong> spare parts, lids, batteries and cables.",
          "<strong>What it does not fit:</strong> this reduces returns.",
        ],
      },
      {
        h2: "Claims you must be able to prove",
        paragraphs: [
          "Words such as \"BPA-free\", \"waterproof\", \"organic\" and \"best\" can need evidence under advertising rules. Keep them only if the manufacturer or a test supports them.",
          "Read the draft for added claims. AI text often includes warranties, certificates or eco benefits that were not in the notes.",
        ],
      },
    ],
    faqs: [
      { q: "Can I use the manufacturer's description instead?", a: "Many shops use the same supplied text, so your page adds nothing new. Write your own version and add details from handling the product." },
      { q: "How long should a product description be?", a: "It depends on the price and complexity. A simple bottle may need 80 to 150 words. A camera needs more, with a full specification table." },
    ],
  },

  "ai-simplify-text.html": {
    meta: { directAnswer: "The tool asks Chrome's AI for a shorter and more casual version of your text. Use it as a first draft for plain language, then check that no condition or number was lost." },
    sections: [
      {
        h2: "A before and after example",
        paragraphs: [
          "Before: \"The implementation leverages asynchronous event-driven architecture to optimize throughput across distributed microservices.\"",
          "After: \"The system is split into small services. They send each other messages and do not wait for a reply, so the whole system can handle more work.\"",
          "The second version was written by hand. It is not much shorter, but each sentence has one idea and the technical terms are explained.",
        ],
      },
      {
        h2: "Words you can usually replace",
        table: { headers: ["Complex", "Plain"], rows: [["utilize, leverage", "use"], ["commence", "start"], ["in order to", "to"], ["prior to", "before"], ["in the event that", "if"], ["approximately", "about"], ["terminate", "end"]] },
      },
      {
        h2: "What to check after simplifying",
        list: [
          "<strong>Conditions:</strong> words such as \"unless\", \"only\" and \"up to\" change the meaning when they disappear.",
          "<strong>Limits:</strong> doses, dates, prices and distances must match the original.",
          "<strong>Tone:</strong> the setting is casual, so remove slang from official notices.",
        ],
        paragraphs: ["Do not rely on a simplified version of a contract, a medical leaflet or safety instructions. Read the original and ask a professional when it matters."],
      },
    ],
    faqs: [
      { q: "What reading level should I aim for?", a: "For the general public, many guides suggest about 8th grade level or lower. Short sentences and common words matter more than an exact score." },
      { q: "How long should a sentence be?", a: "An average of 15 to 20 words is a common target. Split any sentence that contains two separate ideas." },
    ],
  },

  "ai-social-post-writer.html": {
    meta: { directAnswer: "Choose LinkedIn, Twitter/X or Instagram and enter your news. The tool drafts one casual post, but it does not count characters, so check the limit of the platform before you post." },
    sections: [
      {
        h2: "Length limits by platform",
        table: {
          headers: ["Platform", "Maximum", "Shown before the text is cut"],
          rows: [
            ["X (standard account)", "280 characters", "All of it"],
            ["LinkedIn post", "3,000 characters", "The first few lines"],
            ["Instagram caption", "2,200 characters", "About the first 125 characters"],
          ],
        },
        paragraphs: ["Platforms change these limits, so confirm them in the app. The tool asks the AI to stay under 280 characters for X, but a model can miss that target."],
      },
      {
        h2: "Give the model something specific",
        paragraphs: [
          "The sample brief works because it has a number, a product and a reason to care: 50 new tools, in the browser, with no signup. A brief such as \"we have big news\" gives an empty post.",
          "Add the action you want at the end of the brief, for example \"ask readers which tool they need next\".",
        ],
      },
      {
        h2: "Adapt one message to three platforms",
        list: [
          "<strong>LinkedIn:</strong> explain what you learned or why it matters at work.",
          "<strong>X:</strong> one point, one sentence, and a link if you need it.",
          "<strong>Instagram:</strong> describe the picture and put the main words first. Links in captions are not clickable.",
        ],
      },
    ],
    faqs: [
      { q: "Can the tool publish the post for me?", a: "No. It has no connection to your accounts. Copy the text and post it yourself." },
      { q: "Should I add hashtags?", a: "One to three relevant hashtags are enough for most posts. The tool tells the AI to avoid too many of them." },
    ],
  },

  "ai-tldr-generator.html": {
    meta: { directAnswer: "TL;DR means \"too long; didn't read\". This tool reduces an article or thread to about one sentence with Chrome's Summarizer API, which has been available in desktop Chrome since version 138." },
    sections: [
      {
        h2: "One sentence is the target",
        paragraphs: [
          "The tool uses the short setting for the tldr summary type. Chrome's documentation gives these maximum lengths:",
        ],
        table: { headers: ["Setting", "TL;DR", "Key points"], rows: [["Short (used here)", "1 sentence", "3 bullets"], ["Medium", "3 sentences", "5 bullets"], ["Long", "5 sentences", "7 bullets"]] },
      },
      {
        h2: "Texts that work well and texts that do not",
        list: [
          "<strong>Good:</strong> news articles, long emails, announcements and blog posts with one main point.",
          "<strong>Weak:</strong> threads with several opinions. One sentence often keeps only one side.",
          "<strong>Weak:</strong> recipes, instructions and price lists. The details are the content.",
          "<strong>Avoid:</strong> contracts, medical results and legal notices. Read those in full.",
        ],
      },
      {
        h2: "If nothing happens or an error appears",
        paragraphs: [
          "The first use downloads an AI model. Chrome asks for at least 22 GB of free disk space for it, plus a graphics card with more than 4 GB of memory, or 16 GB of RAM with four processor cores. Phones are not supported.",
          "Very long text can go over the input limit of the model. Remove menus, comments and image captions, or summarize the article in sections.",
        ],
      },
    ],
    faqs: [
      { q: "Where should I put a TL;DR?", a: "Put it at the top of a long post or email. Readers can then decide if they need the rest." },
      { q: "Can I trust the summary?", a: "Use it to decide what to read. Before you quote it or act on it, find the same statement in the original text." },
    ],
  },

  "amazon-title-character-counter.html": {
    meta: { directAnswer: "Since July 27, 2026, Amazon limits product titles to 75 characters including spaces in all categories except media. This counter shows how many of the 75 you have left." },
    sections: [
      {
        h2: "What changed in 2026",
        paragraphs: [
          "For years, the general limit was 200 characters. Amazon shortened it so that the full title is visible on phones. Details that no longer fit go into a separate field called Item Highlights, which holds up to 125 characters.",
          "A negative number in the tool means the title is too long. Amazon can suggest a shorter version of long titles, so it is better to write your own. Rules can differ by marketplace. Confirm them in Seller Central.",
        ],
      },
      {
        h2: "A title order that fits in 75 characters",
        list: [
          "<strong>Brand:</strong> it counts toward the limit.",
          "<strong>Product type:</strong> the words a shopper would search for.",
          "<strong>Main difference:</strong> material, model or compatibility.",
          "<strong>Size, color or pack count:</strong> use numerals, such as 2 instead of two.",
        ],
      },
      {
        h2: "Example lengths",
        table: {
          headers: ["Title", "Characters"],
          rows: ["Acme Stainless Steel Water Bottle, 32 oz, Black", "Acme Insulated Stainless Steel Water Bottle, Leak-Proof Lid, 32 oz, Black", "Acme Insulated Stainless Steel Water Bottle with Leak-Proof Lid for Gym, Travel and Office, 32 oz, Black"].map((t) => [t, `${t.length}${t.length > 75 ? " (too long)" : ""}`]),
        },
      },
    ],
    faqs: [
      { q: "Do spaces and punctuation count?", a: "Yes. Every space, comma and hyphen is one character. This counter includes them too." },
      { q: "What else can make Amazon reject a title?", a: "Common reasons are promotional phrases such as \"free shipping\", decorative symbols, words in all capitals and the same word repeated many times." },
    ],
  },

  "average-calculator.html": {
    meta: { directAnswer: "Average (mean) = sum of the numbers ÷ how many numbers there are. For 10, 20, 30 and 40, the mean is 100 ÷ 4 = 25." },
    sections: [
      {
        h2: "Mean, median and mode",
        paragraphs: ["This tool calculates the mean. The other two values describe the same list in a different way. Take the salaries 30, 32, 35, 35 and 118 (in thousands)."],
        table: { headers: ["Measure", "How to find it", "Result"], rows: [["Mean", "250 ÷ 5", f((30 + 32 + 35 + 35 + 118) / 5)], ["Median", "Middle value of the sorted list", "35"], ["Mode", "Most frequent value", "35"]] },
      },
      {
        h2: "When the mean gives a wrong picture",
        paragraphs: [
          "One very large or very small number pulls the mean toward it. In the example, four of the five people earn less than the mean of 50. The median of 35 describes a typical person better.",
          "Use the mean when the values are fairly even, or when the total matters, such as average monthly spending.",
        ],
      },
      {
        h2: "Input mistakes to avoid",
        list: [
          "<strong>Thousands separators:</strong> type 1200, not 1,200. The comma splits it into 1 and 200.",
          "<strong>Decimal commas:</strong> type 3.5, not 3,5.",
          "<strong>Text and symbols:</strong> entries such as $20 or 15% are ignored. Check that n matches the count you expect.",
          "<strong>Averages of averages:</strong> two groups of different size need a weighted average. A class of 10 with 80 and a class of 30 with 60 average 65, not 70.",
        ],
      },
    ],
    faqs: [
      { q: "Do zeros count in an average?", a: "Yes. A typed 0 is a value and lowers the mean. Leave it out only if the value is missing and not really zero." },
      { q: "Can I average negative numbers?", a: "Yes. For example, the mean of -5, 0 and 11 is 2. Type the minus sign directly before the number." },
    ],
  },

  "btu-calculator.html": {
    meta: { directAnswer: "This tool uses about 20 BTU per hour for each square foot. A 250 sq ft room with normal sun needs roughly 5,000 BTU/hr, or 5,500 if it is very sunny." },
    sections: [
      {
        h2: "Tool estimate and the ENERGY STAR chart",
        paragraphs: ["The 20 BTU rule is simple, but it is low for small rooms. ENERGY STAR publishes a chart for room air conditioners with 8-foot ceilings. For small rooms, use the higher figure."],
        table: {
          headers: ["Room area", "This tool (normal sun)", "ENERGY STAR chart"],
          rows: [[150, "150 to 250 sq ft: 6,000"], [250, "250 to 300 sq ft: 7,000"], [350, "350 to 400 sq ft: 9,000"], [450, "450 to 550 sq ft: 12,000"], [700, "700 to 1,000 sq ft: 18,000"], [1000, "1,000 to 1,200 sq ft: 21,000"]].map(([s, e]) => [`${f(s)} sq ft`, `${f(s * 20)} BTU/hr`, `${e} BTU/hr`]),
        },
      },
      {
        h2: "Adjust for the room",
        list: [
          "<strong>Sun:</strong> add 10% for a very sunny room and subtract 10% for heavy shade. The menu does this for you.",
          "<strong>People:</strong> add 600 BTU/hr for each regular occupant after the first two.",
          "<strong>Kitchen:</strong> add 4,000 BTU/hr.",
          "<strong>High ceiling:</strong> the area rule assumes about 8 feet, so a taller room needs more.",
        ],
      },
      {
        h2: "Why bigger is not better",
        paragraphs: [
          "An oversized unit cools the air quickly and then stops. It removes less moisture, so the room feels cold and damp. A unit that is too small runs all day and may never reach the set temperature.",
          "For a whole house, ask an installer for a load calculation that includes insulation, windows and climate.",
        ],
      },
    ],
    faqs: [
      { q: "How many BTU is a 1 ton air conditioner?", a: "One ton of cooling is 12,000 BTU per hour, or about 3.5 kW. By the 20 BTU rule, that covers about 600 square feet." },
      { q: "Can I use this result for a heater?", a: "No. Heating needs depend strongly on climate and insulation, and cold regions often need more than 20 BTU per square foot." },
    ],
  },

  "cat-age-calculator.html": {
    meta: { directAnswer: "A 1-year-old cat is about 15 in human years and a 2-year-old cat is about 24. Each later year adds about 4, so a 5-year-old cat is about 36." },
    sections: [
      {
        h2: "Cat years to human years chart",
        table: { headers: ["Cat age", "Human years", "Life stage"], rows: [[0.5, "Kitten"], [1, "Young adult"], [2, "Young adult"], [5, "Young adult"], [7, "Mature adult"], [10, "Mature adult"], [12, "Senior"], [15, "Senior"], [18, "Senior"], [20, "Senior"]].map(([y, s]) => [y === 0.5 ? "6 months" : `${y} year${y > 1 ? "s" : ""}`, String(Math.round(catYears(y))), s]) },
        paragraphs: ["The life stages follow the 2021 feline guidelines of two US veterinary associations, AAHA and AAFP: kitten up to 1 year, young adult 1 to 6, mature adult 7 to 10, and senior over 10."],
      },
      {
        h2: "Why one cat year is not seven human years",
        paragraphs: [
          "Cats grow up fast. Most can have kittens before their first birthday, which does not fit a human age of 7. After the second year, aging is slower and more regular.",
          "Published charts agree on the first two years but differ by a few years later on. Kitten growth is also uneven, so treat results under 1 year as rough.",
        ],
      },
      {
        h2: "Using the result for care",
        paragraphs: ["The human figure helps you see when needs change. A cat of 11 is similar to a person of about 60, even if it still looks young. Ask your vet how often an older cat should have a checkup. Weight loss, more thirst and less jumping are reasons to go sooner."],
      },
    ],
    faqs: [
      { q: "How old is a 15-year-old cat in human years?", a: `About ${catYears(15)}. That is 24 for the first two years plus 13 more years at 4 each.` },
      { q: "Do indoor cats age more slowly?", a: "The conversion is the same. Indoor cats often live longer because they face fewer accidents, fights and infections." },
    ],
  },

  "commission-calculator.html": {
    meta: { directAnswer: "Commission = sale amount × rate ÷ 100. A 5% commission on a $10,000 sale is $500." },
    sections: [
      {
        h2: "Commission by rate and sale size",
        table: { headers: ["Sale", "3%", "5%", "7%", "10%"], rows: [1000, 5000, 10000, 25000, 100000].map((s) => [usd(s, 0), ...[3, 5, 7, 10].map((r) => usd((s * r) / 100, 0))]) },
      },
      {
        h2: "Plans that need more than one step",
        list: [
          "<strong>Tiered:</strong> the rate rises after a target. With 5% on the first $10,000 and 8% above it, a $15,000 month pays $500 + $400 = $900. Calculate each tier separately and add them.",
          "<strong>Base plus commission:</strong> add the fixed salary to the result.",
          "<strong>Draw:</strong> an advance is deducted from later commission. A $700 commission after a $400 draw pays $300.",
          "<strong>Split deal:</strong> multiply the commission by your share. Half of $500 is $250.",
        ],
      },
      {
        h2: "Check which amount the rate applies to",
        paragraphs: [
          "Your agreement may use revenue, the amount collected, or gross profit. The difference is large. On a $10,000 sale with a cost of $7,000, 5% of revenue is $500, but 5% of gross profit is $150.",
          "Also check if discounts, sales tax, shipping and returns are removed first. A refund can cancel a commission that was already paid.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find the rate from the amount paid?", a: "Divide the commission by the sale and multiply by 100. A payment of $450 on $6,000 is a rate of 7.5%." },
      { q: "Does the result include tax?", a: "No. It is the amount before tax. Employers usually withhold tax from commission in the same way as from other wages." },
    ],
  },

  "currency-converter.html": {
    meta: { directAnswer: "Converted amount = amount × exchange rate. With a rate of 83.5, 100 units become 8,350. The tool does not load live rates, so enter the rate that your bank or card offers." },
    sections: [
      {
        h2: "Enter the rate in the right direction",
        paragraphs: [
          "The rate field means: 1 unit of the currency you have equals this many units of the currency you want. If you know only the opposite rate, divide 1 by it.",
          `For example, if 1 dollar is 83.5 rupees, then 1 rupee is 1 ÷ 83.5 = ${(1 / 83.5).toFixed(4)} dollars. The 83.5 in the form is a sample and not today's rate.`,
        ],
      },
      {
        h2: "What a markup costs on 100 units at 83.5",
        paragraphs: ["Search engines show the mid-market rate. Banks, cards and airport counters usually give a worse one. Enter the rate they offer to see the true amount."],
        table: { headers: ["Markup", "Rate you get", "You receive", "Cost"], rows: [0, 1, 3, 5, 8].map((m) => { const r = 83.5 * (1 - m / 100); return [`${m}%`, f(r, 3), f(r * 100, 2), f(8350 - r * 100, 2)]; }) },
      },
      {
        h2: "Compare two offers fairly",
        list: [
          "<strong>Subtract fixed fees first:</strong> if a transfer costs 5, convert 95, not 100.",
          "<strong>Look at the final amount:</strong> \"no commission\" can hide a poor rate.",
          "<strong>Use the same moment:</strong> rates move during the day.",
          "<strong>Pay in local currency abroad:</strong> when a card terminal offers your home currency, its rate is often worse.",
        ],
      },
    ],
    faqs: [
      { q: "Why does my card statement show a different amount?", a: "The card network applies its own rate on the day it processes the payment. Your bank may add a foreign transaction fee." },
      { q: "Which rate should I use for taxes or accounting?", a: "Tax offices often name the source and date to use. Check the official instructions instead of using a rate from a search result." },
    ],
  },

  "decimal-to-percent-converter.html": {
    meta: { directAnswer: "Multiply a decimal by 100 to get a percent, or move the decimal point two places to the right. 0.125 = 12.5%." },
    sections: [
      {
        h2: "Decimal and percent chart",
        table: { headers: ["Decimal", "Percent", "Meaning"], rows: [[0.001, "1 in 1,000"], [0.005, "Half of one percent"], [0.01, "1 in 100"], [0.05, "1 in 20"], [0.125, "1 in 8"], [0.25, "A quarter"], [0.5, "Half"], [1, "The whole amount"], [1.5, "One and a half times"]].map(([d, m]) => [String(d), `${+(d * 100).toFixed(4)}%`, m]) },
      },
      {
        h2: "Where the mistake usually happens",
        list: [
          "<strong>Small values:</strong> 0.5 is 50%, but 0.5% is 0.005. These differ by a factor of 100.",
          "<strong>Values above 1:</strong> 2 is 200%, not 2%.",
          "<strong>Spreadsheets:</strong> a cell with percent format already shows the value times 100. Type 0.08 or 8%, not both.",
          "<strong>Growth:</strong> a multiplier of 1.08 means 8% growth, not 108% growth.",
        ],
      },
      {
        h2: "Using the decimal in a calculation",
        paragraphs: [
          "Formulas need the decimal form. To find 12.5% of 640, type 12.5 in the percent field, read 0.125, and multiply: 640 × 0.125 = 80.",
          "The tool shows four decimal places for percent and six for decimals. A repeating decimal such as 1/3 is therefore rounded. Keep more digits in your own calculation if small differences matter.",
        ],
      },
    ],
    faqs: [
      { q: "How do I convert a percent back to a decimal?", a: "Divide by 100, or move the point two places to the left. 7% becomes 0.07 and 0.4% becomes 0.004." },
      { q: "What is a basis point as a decimal?", a: "One basis point is 0.01%, which is 0.0001. A rate change of 25 basis points is 0.25%, or 0.0025." },
    ],
  },

  "electricity-bill.html": {
    meta: { directAnswer: `Estimated bill = units × rate + fixed charge. For 250 units at ₹8 with a ₹50 fixed charge, the estimate is ${inr(250 * 8 + 50, 0)}.` },
    sections: [
      {
        h2: "Units used by common appliances",
        paragraphs: ["One unit is 1 kWh. Units = watts × hours ÷ 1,000. The wattages below are examples, so read the label on your own appliance."],
        table: {
          headers: ["Appliance and daily use", "Units in 30 days", "Cost at ₹8"],
          rows: [["LED bulb, 9 W, 6 hours", 9, 6], ["Ceiling fan, 75 W, 12 hours", 75, 12], ["TV, 100 W, 4 hours", 100, 4], ["Water heater, 2,000 W, 30 minutes", 2000, 0.5], ["Air conditioner, 1,500 W, 6 hours", 1500, 6]].map(([n, w, h]) => { const u = (w * h * 30) / 1000; return [n, f(u, 1), inr(u * 8, 0)]; }),
        },
      },
      {
        h2: "Slab rates need an average rate",
        paragraphs: [
          "Most Indian states charge more per unit as use rises. This tool has one rate, so work out your average first. Suppose the first 100 units cost ₹4 and the next 150 cost ₹7. The energy charge is 400 + 1,050 = ₹1,450, and the average is ₹5.80 per unit.",
          "The slabs here are only an example. Use the tariff printed on your bill or on the website of your distribution company.",
        ],
      },
      {
        h2: "Why the real bill can be higher",
        list: [
          "<strong>Duty and surcharges:</strong> electricity duty and fuel adjustment are added in many states.",
          "<strong>Fixed charge by load:</strong> it can depend on your sanctioned load in kW.",
          "<strong>Billing period:</strong> some bills cover two months.",
          "<strong>Arrears or an estimated reading:</strong> compare the reading with your meter.",
        ],
      },
    ],
    faqs: [
      { q: "How do I read units from my meter?", a: "Subtract the previous reading in kWh from the current reading. If the old value is 4,320 and the new value is 4,570, you used 250 units." },
      { q: "Can I use this outside India?", a: "Yes. The arithmetic is the same for any currency. Ignore the rupee sign and enter your own price per kWh." },
    ],
  },

  "extract-emails.html": {
    meta: { directAnswer: "Paste any text and the tool lists every email address it finds, one per line, without exact duplicates. It checks the pattern only, not whether the mailbox exists." },
    sections: [
      {
        h2: "What is found and what is missed",
        table: {
          headers: ["Text", "Result"],
          rows: [
            ["name@example.com", "Found"],
            ["first.last+news@mail.example.co.uk", "Found"],
            ["Write to name@example.com.", "Found, without the final period"],
            ["name [at] example [dot] com", "Missed, because there is no @ sign"],
            ["name@localhost", "Missed, because there is no domain ending"],
            ["Addresses with non-Latin letters", "Missed or cut short"],
          ],
        },
      },
      {
        h2: "Clean the list before you use it",
        list: [
          "<strong>Capital letters:</strong> Name@example.com and name@example.com are listed as two addresses. Convert the list to lowercase to merge them.",
          "<strong>Role addresses:</strong> info@ and noreply@ rarely reach one person.",
          "<strong>File names:</strong> an image name such as logo@2x.png can look like an address. Remove it.",
          "<strong>Text only:</strong> copy the text out of a PDF or web page first. The tool does not open files or links.",
        ],
      },
      {
        h2: "Permission matters",
        paragraphs: [
          "Finding an address does not give you the right to send marketing to it. Privacy and anti-spam laws, such as GDPR in the EU and CAN-SPAM in the US, set rules for consent, sender details and unsubscribing.",
          "Good uses are pulling contacts from your own messages, checking a sign-up export, or collecting addresses from a bounce report.",
        ],
      },
    ],
    faqs: [
      { q: "Does an extracted address always work?", a: "No. It only has the right shape. The mailbox may be closed or misspelled. A confirmation email is the reliable test." },
      { q: "How do I put the addresses into a spreadsheet?", a: "Copy the result and paste it into the first cell of a column. Each line becomes one row." },
    ],
  },

  "factorial-calculator.html": {
    meta: { directAnswer: `n! is the product of all whole numbers from 1 to n. 10! = ${f(Number(factorial(10)))}, and 0! = 1. This tool gives exact values up to 170!.` },
    sections: [
      {
        h2: "Factorial table",
        table: { headers: ["n", "n!", "Number of digits"], rows: [0, 1, 3, 5, 7, 10, 12, 15, 20].map((n) => { const v = factorial(n); return [String(n), v.toLocaleString("en-US"), String(String(v).length)]; }) },
        paragraphs: [`Factorials grow very quickly. 52! has ${String(factorial(52)).length} digits, and 170! has ${String(factorial(170)).length}.`],
      },
      {
        h2: "What factorials count",
        list: [
          "<strong>Orders:</strong> five books can stand on a shelf in 5! = 120 ways.",
          "<strong>Orders with a limit:</strong> the first three places in a race of 10 have 10! ÷ 7! = 720 possible results.",
          "<strong>Groups without order:</strong> choosing 3 people from 10 gives 10! ÷ (3! × 7!) = 120 groups.",
          "<strong>Repeated letters:</strong> the letters of LEVEL can be arranged in 5! ÷ (2! × 2!) = 30 ways.",
        ],
      },
      {
        h2: "Why 0! is 1, and other limits",
        paragraphs: [
          "There is exactly one way to arrange nothing, so 0! = 1. The rule n! = n × (n − 1)! also needs it, because 1! = 1 × 0!.",
          "Factorials are defined here for whole numbers from 0. Negative numbers have no factorial. For decimals, mathematicians use the gamma function, which this tool does not calculate.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the tool stop at 170?", a: "170! is the largest factorial that fits in the standard number format of most software. Many calculators show an error or infinity for 171!." },
      { q: "How many zeros are at the end of 100!?", a: "There are 24. Count the factors of 5: 100 ÷ 5 = 20, plus 100 ÷ 25 = 4." },
    ],
  },

  "fraction-to-percent-converter.html": {
    meta: { directAnswer: "Divide the numerator by the denominator and multiply by 100. 3/4 = 0.75 = 75%." },
    sections: [
      {
        h2: "Common fractions as percentages",
        table: { headers: ["Fraction", "Decimal", "Percent"], rows: [[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [1, 6], [1, 8], [3, 8], [5, 8], [7, 8], [1, 12], [1, 16]].map(([n, d]) => [`${n}/${d}`, String(+(n / d).toFixed(4)), `${((n / d) * 100).toFixed(2)}%`]) },
      },
      {
        h2: "Test scores and mixed numbers",
        paragraphs: [
          "For a score, put your points on top and the maximum below. 42 out of 50 is 42/50 = 84%. 17 out of 24 is 70.83%.",
          "A mixed number needs one step first. Change 1 3/4 to 7/4, because 1 × 4 + 3 = 7. The result is 175%. A result above 100% is correct when the top number is larger than the bottom number.",
        ],
      },
      {
        h2: "Do it without a calculator",
        list: [
          "<strong>Scale the bottom to 100:</strong> 7/20 = 35/100 = 35%.",
          "<strong>Start from an easy fraction:</strong> 1/8 is half of 1/4, so it is 12.5%. Then 5/8 is 62.5%.",
          "<strong>Use 10% steps:</strong> for 9/40, 10% of 40 is 4, so 8 is 20% and 1 more is 2.5%. The total is 22.5%.",
        ],
      },
    ],
    faqs: [
      { q: "Why is 1/3 shown as 33.33%?", a: "The digits of 1/3 repeat forever, so the tool rounds to two decimal places. Three thirds add up to exactly 100%, but 3 × 33.33 gives 99.99." },
      { q: "Can the denominator be zero?", a: "No. Division by zero has no value, and the tool shows an error. A numerator of zero is fine and gives 0%." },
    ],
  },

  "gcd-lcm-calculator.html": {
    meta: { directAnswer: "For 48 and 18, the greatest common divisor (GCD) is 6 and the least common multiple (LCM) is 144. For two positive numbers, GCD × LCM equals the product of the numbers." },
    sections: [
      {
        h2: "The Euclidean algorithm for 48 and 18",
        paragraphs: ["Divide the larger number by the smaller one and keep the remainder. Repeat with the smaller number and the remainder. The last remainder that is not zero is the GCD."],
        table: { headers: ["Step", "Division", "Remainder"], rows: [["1", "48 ÷ 18 = 2", "12"], ["2", "18 ÷ 12 = 1", "6"], ["3", "12 ÷ 6 = 2", "0, so the GCD is 6"]] },
      },
      {
        h2: "When to use GCD and when to use LCM",
        list: [
          `<strong>Simplify a fraction (GCD):</strong> 18/48 becomes 3/8 when both parts are divided by 6.`,
          "<strong>Cut equal pieces (GCD):</strong> boards of 48 and 18 inches give equal pieces of at most 6 inches with no waste.",
          "<strong>Add fractions (LCM):</strong> 1/48 and 1/18 have the common denominator 144.",
          "<strong>Repeating events (LCM):</strong> buses that leave every 12 and 18 minutes leave together every 36 minutes.",
        ],
      },
      {
        h2: "More than two numbers",
        paragraphs: [
          `Use the tool in steps. For 12, 18 and 30, first find the GCD of 12 and 18, which is ${gcd(12, 18)}. Then find the GCD of 6 and 30, which is ${gcd(6, 30)}. For the LCM, take 36 and 30, which gives ${(36 * 30) / gcd(36, 30)}.`,
          "GCD is also called HCF, the highest common factor, or GCF, the greatest common factor. All three names mean the same number.",
        ],
      },
    ],
    faqs: [
      { q: "What does a GCD of 1 mean?", a: "The numbers share no factor except 1. They are called coprime. 8 and 15 are an example, and their LCM is simply 8 × 15 = 120." },
      { q: "Can I enter decimals?", a: "No. GCD and LCM are defined for whole numbers. For 1.2 and 1.8, multiply both by 10, find the GCD of 12 and 18, and divide by 10. The answer is 0.6." },
    ],
  },

  "heat-index-calculator.html": {
    meta: { directAnswer: `At 90 °F and 60% relative humidity, the heat index is about ${heatIndex(90, 60).toFixed(0)} °F. Humid air slows the evaporation of sweat, so the body feels hotter than the thermometer shows.` },
    sections: [
      {
        h2: "Heat index table (°F)",
        table: { headers: ["Air temperature", "30% humidity", "40%", "50%", "60%"], rows: [80, 85, 90, 95, 100].map((t) => [`${t} °F`, ...[30, 40, 50, 60].map((r) => heatIndex(t, r).toFixed(0))]) },
      },
      {
        h2: "US National Weather Service risk levels",
        table: {
          headers: ["Heat index", "Level", "Possible effect with long exposure or activity"],
          rows: [
            ["80 to 90 °F", "Caution", "Fatigue"],
            ["90 to 103 °F", "Extreme caution", "Heat cramps or heat exhaustion"],
            ["103 to 124 °F", "Danger", "Heat cramps or heat exhaustion likely, heat stroke possible"],
            ["125 °F or more", "Extreme danger", "Heat stroke highly likely"],
          ],
        },
      },
      {
        h2: "What the number leaves out",
        paragraphs: [
          "The values are for shade and light wind. Full sun can add up to 15 °F. Hard work, heavy clothing, age and some medicines raise the risk further.",
          "The formula is a statistical fit with an error of about 1.3 °F. Below about 80 °F, the tool uses the simpler NWS equation, and the result stays close to the air temperature.",
          "Confusion, fainting or a very high body temperature can mean heat stroke. Call emergency services and cool the person at once.",
        ],
      },
    ],
    faqs: [
      { q: "Can the heat index be lower than the temperature?", a: `Yes, in dry air. At 100 °F and 10% humidity it is about ${heatIndex(100, 10).toFixed(0)} °F, because sweat evaporates quickly.` },
      { q: "Can I enter Celsius?", a: "No. Convert first: °F = °C × 1.8 + 32. For example, 32 °C is 89.6 °F." },
    ],
  },

  "hex-encoder.html": {
    meta: { directAnswer: `Text to hex shows each UTF-8 byte as two hexadecimal digits. "Hello" becomes ${hex("Hello")}.` },
    sections: [
      {
        h2: "Hex values of common characters",
        table: { headers: ["Character", "UTF-8 hex", "Bytes"], rows: [["Space", " "], ["0", "0"], ["A", "A"], ["a", "a"], ["é", "é"], ["€", "€"], ["😀", "😀"]].map(([l, c]) => [l, hex(c), String(bytes(c).length)]) },
        paragraphs: ["Basic English letters use one byte. Accented letters use two, most other scripts use two or three, and most emoji use four or more."],
      },
      {
        h2: "How to read a hex byte",
        paragraphs: [
          "Hex has 16 digits: 0 to 9 and then a to f for 10 to 15. The first digit counts sixteens and the second counts ones. For the letter H, 48 means 4 × 16 + 8 = 72.",
          "One hex digit is exactly four bits. This makes hex much shorter than binary and easy to convert.",
        ],
      },
      {
        h2: "Decoding tips",
        list: [
          "<strong>Use the lower box:</strong> paste hex there and choose To text.",
          "<strong>Accepted forms:</strong> pairs with spaces, one long string, and values with 0x.",
          "<strong>Even number of digits:</strong> an odd count means that a digit is missing.",
          "<strong>Symbols such as �:</strong> the bytes are not valid UTF-8. The source may use another encoding, or it may not be text at all.",
        ],
      },
    ],
    faqs: [
      { q: "Is hex encoding a form of encryption?", a: "No. Anyone can reverse it without a key. Do not use it to hide passwords or private messages." },
      { q: "Is this the same as a hex color code?", a: "The digits work the same way, but a color code holds three numbers for red, green and blue. This tool converts text characters." },
    ],
  },

  "hreflang-tag-generator.html": {
    meta: { directAnswer: "Hreflang tags tell search engines which language or region version of a page to show. Every version must list all versions, including itself." },
    sections: [
      {
        h2: "Correct and incorrect codes",
        paragraphs: ["The format is a two-letter language code, then an optional region code. The tool prints what you type and does not check the code."],
        table: {
          headers: ["Goal", "Correct", "Common mistake"],
          rows: [
            ["English for the United Kingdom", "en-gb", "en-uk"],
            ["Spanish for any country", "es", "sp"],
            ["Japanese", "ja", "jp"],
            ["Portuguese for Brazil", "pt-br", "br"],
            ["All other visitors", "x-default", "default"],
          ],
        },
      },
      {
        h2: "Rules that decide if the tags work",
        list: [
          "<strong>Return links:</strong> if page A lists page B, page B must list page A. Otherwise the pair can be ignored.",
          "<strong>Self-reference:</strong> each page includes its own URL in the set.",
          "<strong>Full URLs:</strong> include the protocol and the domain name.",
          "<strong>Canonical pages only:</strong> each URL should load normally, not redirect, and not point its canonical tag to another language.",
        ],
      },
      {
        h2: "Where to put the code",
        paragraphs: [
          "Generate the set once and add the same block to the head section of every version. For a site in English, Hindi and Spanish with a fallback page, that is four lines on each page.",
          "Large sites often put the same information in the XML sitemap. Use one method, because two sets that disagree cause errors. PDF files can use an HTTP header.",
        ],
      },
    ],
    faqs: [
      { q: "Do I need hreflang for one language and one country?", a: "No. It helps only when you have two or more versions of the same page." },
      { q: "Does hreflang improve rankings?", a: "It does not raise a page by itself. It helps Google swap in the version that suits the searcher's language or region." },
    ],
  },

  "line-numbers.html": {
    meta: { directAnswer: "The tool adds a number and a vertical bar before every line, such as \"  1 | alpha\". Numbering starts at 1 and includes empty lines." },
    sections: [
      {
        h2: "What the output looks like",
        table: { headers: ["Input line", "Output line"], rows: ["alpha", "beta", "gamma"].map((l, i) => [l, `${i + 1} | ${l}`]) },
        paragraphs: [
          "Numbers are padded with spaces to three places, so lines 1 to 999 stay aligned. From line 1,000, the text moves one place to the right.",
          "Alignment only works in a font where all characters have the same width, such as Courier New or Consolas.",
        ],
      },
      {
        h2: "When numbered lines help",
        list: [
          "<strong>Code reviews by email or chat:</strong> \"see line 14\" is faster than quoting code.",
          "<strong>Poems and transcripts:</strong> students and lawyers refer to passages by line.",
          "<strong>Counting records:</strong> the last number is the total number of lines.",
          "<strong>Comparing two lists:</strong> a missing entry shows up where the numbers stop matching.",
        ],
      },
      {
        h2: "Things to know before you paste it somewhere",
        paragraphs: [
          "Keep the original text. Numbered code does not run, because the numbers become part of each line. If you share code that people will copy, send a clean version too.",
          "Long lines that wrap on the screen still count as one line. Only a real line break starts a new number. A line break at the very end adds one empty numbered line.",
        ],
      },
    ],
    faqs: [
      { q: "How do I remove the numbers again?", a: "In an editor with regular expressions, search for ^\\s*\\d+ \\| ? and replace it with nothing. Check the first lines before you replace all." },
      { q: "Can I start from another number?", a: "No. Numbering always starts at 1. Add empty lines above your text to move the count, then delete them from the result." },
    ],
  },

  "mm-to-inches-converter.html": {
    meta: { directAnswer: "1 inch = 25.4 mm exactly, so inches = mm ÷ 25.4. For example, 10 mm is 0.3937 in and 100 mm is 3.937 in." },
    sections: [
      {
        h2: "Millimeters to inches chart",
        table: {
          headers: ["mm", "Decimal inches", "Nearest 1/16 inch"],
          rows: [1, 3, 5, 6, 8, 10, 12, 15, 20, 25, 50, 100].map((m) => {
            const s = Math.round((m / 25.4) * 16), w = Math.floor(s / 16), r = s % 16, g = r ? gcd(r, 16) : 1;
            return [String(m), (m / 25.4).toFixed(4), [w || "", r ? `${r / g}/${16 / g}` : ""].filter(Boolean).join(" ")];
          }),
        },
      },
      {
        h2: "From decimal inches to a tape measure",
        paragraphs: [
          "US tape measures use fractions. Multiply the part after the decimal point by 16 and round to a whole number. For 18 mm, the tool shows 0.7087 in. 0.7087 × 16 is about 11.3, so the nearest mark is 11/16 in.",
          "Rounding to 1/16 inch can be wrong by up to 0.8 mm. That is fine for a shelf, but not for a machine part.",
        ],
      },
      {
        h2: "Sizes that are close but not equal",
        list: [
          "<strong>13 mm and 1/2 in:</strong> 1/2 in is 12.7 mm. A 13 mm wrench is slightly loose on a 1/2 in bolt.",
          "<strong>8 mm and 5/16 in:</strong> 5/16 in is 7.94 mm, so these two nearly match.",
          "<strong>19 mm and 3/4 in:</strong> 3/4 in is 19.05 mm, which is also very close.",
          "<strong>6 mm and 1/4 in:</strong> 1/4 in is 6.35 mm. Do not swap drill bits or shelf pins.",
        ],
      },
    ],
    faqs: [
      { q: "How many mm are in one inch?", a: "Exactly 25.4 mm. This value has been the international definition since 1959, so there is no rounding in it." },
      { q: "How do I convert inch fractions to mm?", a: "Divide the fraction first, then multiply by 25.4. For 3/8 in, 0.375 × 25.4 = 9.525 mm. In the tool, type 0.375 in the inches field." },
    ],
  },

  "morse-code.html": {
    meta: { directAnswer: "SOS in Morse code is ... --- ... The tool converts the letters A to Z and the digits 0 to 9, with a space between letters and a slash between words." },
    sections: [
      {
        h2: "Morse code chart",
        table: { headers: ["Letters A to I", "Letters J to R", "Letters S to Z", "Digits"], rows: [["A .-", "J .---", "S ...", "0 -----"], ["B -...", "K -.-", "T -", "1 .----"], ["C -.-.", "L .-..", "U ..-", "2 ..---"], ["D -..", "M --", "V ...-", "3 ...--"], ["E .", "N -.", "W .--", "4 ....-"], ["F ..-.", "O ---", "X -..-", "5 ....."], ["G --.", "P .--.", "Y -.--", "6 -...."], ["H ....", "Q --.-", "Z --..", "7 --..."], ["I ..", "R .-.", " ", "8 ---.. and 9 ----."]] },
      },
      {
        h2: "Timing when you send it",
        list: [
          "<strong>Dot:</strong> one unit of time.",
          "<strong>Dash:</strong> three units.",
          "<strong>Gap inside a letter:</strong> one unit.",
          "<strong>Gap between letters:</strong> three units.",
          "<strong>Gap between words:</strong> seven units.",
        ],
        paragraphs: ["At 10 words per minute, one unit is 0.12 seconds. At 20 words per minute it is 0.06 seconds."],
      },
      {
        h2: "Decoding Morse with this tool",
        paragraphs: [
          "Paste the Morse code into the upper Text box, then choose To text. Use a period for a dot and a hyphen for a dash. Put one space between letters and a slash with spaces around it between words.",
          "A question mark in the result means that a group was not recognized. Often two letters were joined, or the text uses a different dash symbol. Punctuation and accented letters are left out when you encode.",
        ],
      },
    ],
    faqs: [
      { q: "Does SOS stand for \"save our ship\"?", a: "No. It was chosen because the pattern is easy to recognize. The phrase was added later. As a distress signal, it is sent without gaps between the letters." },
      { q: "Is Morse code still used?", a: "Yes. Amateur radio operators use it, and some navigation beacons for aircraft identify themselves with it. Many countries no longer require it for a radio license." },
    ],
  },

  "mortgage-amortization-calculator.html": {
    meta: { directAnswer: `A $300,000 loan at 6.5% for 30 years costs ${usd(pay(300000, 6.5, 30))} per month for principal and interest. In the first month, ${usd(1625)} of that is interest.` },
    sections: [
      {
        h2: "How the split changes over 30 years",
        paragraphs: ["The payment stays the same, but its parts change. Interest is charged on the balance, so it is highest at the start. This table uses the default loan."],
        table: { headers: ["Year", "Principal paid", "Interest paid", "Balance at year end"], rows: [1, 2, 5, 10, 15, 20, 25, 30].map((y) => { const s = split(300000, 6.5, 30, y * 12 - 11, y * 12); return [String(y), usd(s.principal, 0), usd(s.interest, 0), usd(s.bal, 0)]; }) },
      },
      {
        h2: "How to read the schedule",
        paragraphs: [
          `The tool lists the first 24 months. For the default loan, you repay ${usd(split(300000, 6.5, 30, 1, 24).principal, 0)} of principal in that time and pay ${usd(split(300000, 6.5, 30, 1, 24).interest, 0)} in interest.`,
          `Over the full term, the interest adds up to about ${usd(pay(300000, 6.5, 30) * 360 - 300000, 0)}. "EMI" in the result means equated monthly installment, which is the same as the monthly payment.`,
        ],
      },
      {
        h2: "Ways to pay less interest",
        list: [
          `<strong>Shorter term:</strong> over 15 years at the same rate, the payment is ${usd(pay(300000, 6.5, 15))}, but total interest falls to about ${usd(pay(300000, 6.5, 15) * 180 - 300000, 0)}.`,
          "<strong>Extra principal early:</strong> it removes interest from every later month. Tell the lender to apply it to principal.",
          "<strong>Lower rate:</strong> compare the savings from refinancing with the closing costs.",
        ],
      },
    ],
    faqs: [
      { q: "Why is my real payment higher?", a: "This figure covers principal and interest only. Lenders often collect property tax, home insurance and mortgage insurance with it." },
      { q: "Does this work for an adjustable rate?", a: "Only for the period with a fixed rate. When the rate changes, enter the remaining balance, the new rate and the remaining years." },
    ],
  },

  "mulch-calculator.html": {
    meta: { directAnswer: `Cubic yards = area in sq ft × depth in inches ÷ 324. A 200 sq ft bed at 3 inches needs ${(50 / 27).toFixed(2)} cubic yards, or 25 bags of 2 cubic feet.` },
    sections: [
      {
        h2: "Mulch needed by area and depth",
        table: { headers: ["Bed area", "2 inches", "3 inches", "4 inches"], rows: [50, 100, 200, 300, 500, 1000].map((a) => [`${f(a)} sq ft`, ...[2, 3, 4].map((d) => { const c = (a * d) / 12; return `${(c / 27).toFixed(2)} yd³ (${Math.ceil(c / 2)} bags)`; })]) },
        paragraphs: ["Bags are 2 cubic feet each and rounded up to a whole bag. One cubic yard is 27 cubic feet, or 13.5 such bags."],
      },
      {
        h2: "Choose the depth",
        list: [
          "<strong>New bed:</strong> 3 inches is a common choice, and 2 to 4 inches is the usual range.",
          "<strong>Yearly top-up:</strong> measure what is left. If 2 inches remain, enter 1 inch.",
          "<strong>Fine mulch:</strong> stay near 2 inches, because it packs down and lets less air through.",
          "<strong>Around trees:</strong> keep mulch a few inches away from the trunk. A pile against the bark holds moisture and can cause rot.",
        ],
      },
      {
        h2: "Bags or a bulk delivery",
        paragraphs: [
          "Bags are easy to carry and store. Bulk mulch is often cheaper from about 2 or 3 cubic yards, but you pay for delivery. Multiply the price of one bag by 13.5 to compare it with the price of a yard.",
          "Check the label, because bags also come in 1.5 and 3 cubic feet. For 1.5 cubic foot bags, multiply the bag count by about 1.33.",
        ],
      },
    ],
    faqs: [
      { q: "How do I measure a round bed?", a: "Multiply the radius by itself and by 3.14. A circle 10 feet across has a radius of 5 feet and an area of about 79 square feet." },
      { q: "How much area does one cubic yard cover?", a: "About 162 square feet at 2 inches, 108 at 3 inches and 81 at 4 inches." },
    ],
  },

  "net-pay-calculator.html": {
    meta: { directAnswer: `At 25 per hour and 40 hours per week, monthly gross pay is ${f((25 * 40 * 52) / 12, 2)}. With 22% deductions, monthly net pay is ${f(((25 * 40 * 52) / 12) * 0.78, 2)}.` },
    sections: [
      {
        h2: "Monthly pay at 40 hours and 22% deductions",
        table: { headers: ["Hourly rate", "Monthly gross", "Monthly net", "Yearly net"], rows: [15, 20, 25, 30, 40, 50].map((r) => { const g = (r * 40 * 52) / 12; return [String(r), f(g, 2), f(g * 0.78, 2), f(g * 0.78 * 12, 0)]; }) },
        paragraphs: ["The tool multiplies weekly pay by 52 and divides by 12. This is more accurate than four weeks per month, because an average month has about 4.33 weeks."],
      },
      {
        h2: "How to choose the deduction percentage",
        paragraphs: [
          "The best source is a recent payslip. Subtract net pay from gross pay, divide by gross pay and multiply by 100. If gross is 2,000 and net is 1,560, the rate is 22%.",
          "Include income tax, social contributions, health insurance and pension payments. Real tax has brackets, so a large raise can change the percentage. Work out a new rate when your pay changes.",
        ],
      },
      {
        h2: "When the paycheck does not match",
        list: [
          "<strong>Pay every two weeks:</strong> there are 26 paychecks a year. Divide the yearly amount by 26, not by 24.",
          "<strong>Unpaid leave:</strong> the tool assumes 52 paid weeks.",
          "<strong>Overtime:</strong> hours above the limit often have a higher rate. Calculate them separately.",
          "<strong>Fixed deductions:</strong> a flat insurance cost takes a larger share of a small paycheck.",
        ],
      },
    ],
    faqs: [
      { q: "Is this a tax calculation?", a: "No. It applies one flat percentage that you choose. Use the official calculator of your tax office for exact withholding." },
      { q: "What is the difference between gross and net pay?", a: "Gross pay is what you earn before deductions. Net pay is the amount that reaches your bank account." },
    ],
  },

  "normalize-spaces.html": {
    meta: { directAnswer: "The tool reduces every run of spaces and tabs to one space, trims both ends of each line, and keeps your line breaks." },
    sections: [
      {
        h2: "Exactly what changes",
        table: {
          headers: ["In your text", "After cleaning"],
          rows: [
            ["Two or more spaces between words", "One space"],
            ["Tabs", "One space"],
            ["Non-breaking spaces from web pages", "Normal space"],
            ["Spaces at the start or end of a line", "Removed"],
            ["Empty lines at the start or end of the text", "Removed"],
            ["Empty lines between paragraphs", "Kept"],
          ],
        },
      },
      {
        h2: "Problems this solves",
        list: [
          "<strong>Text copied from a PDF:</strong> justified columns often contain extra gaps between words.",
          "<strong>Failed lookups in a spreadsheet:</strong> \"Smith \" with a final space does not equal \"Smith\".",
          "<strong>Double spaces after periods:</strong> an old typewriter habit that many style guides now reject.",
          "<strong>Login and form errors:</strong> a hidden space at the end of a code can make it invalid.",
        ],
      },
      {
        h2: "When not to use it",
        paragraphs: [
          "Do not clean Python, YAML or Makefiles. In those files, spaces or tabs at the start of a line have a meaning, and trimming breaks them. Tables that are aligned with spaces also lose their columns.",
          "The result replaces the text in the same box. Keep a copy of the original if you may need it again.",
        ],
      },
    ],
    faqs: [
      { q: "Does it join broken lines from a PDF?", a: "No. Line breaks stay where they are. To make one paragraph, replace the line breaks with spaces in a text editor first, then clean the text here." },
      { q: "Does it remove zero-width characters?", a: "Not all of them. The common zero-width space is not treated as a space here, so it stays in the text." },
    ],
  },

  "otp-generator.html": {
    meta: { directAnswer: "The tool creates a random numeric code of 4 to 10 digits in your browser. A 6-digit code has 1,000,000 possible values. The codes are for tests and demos and do not unlock any account." },
    sections: [
      {
        h2: "Code length and guessing risk",
        table: { headers: ["Digits", "Possible codes", "Chance of a correct guess in 5 tries"], rows: [4, 5, 6, 8, 10].map((n) => [String(n), f(10 ** n), `1 in ${f(10 ** n / 5)}`]) },
        paragraphs: ["Length alone does not protect a login. A 6-digit code is safe only if the server limits the number of tries and the code expires soon."],
      },
      {
        h2: "Random codes and authenticator codes",
        paragraphs: [
          "This tool uses the browser's cryptographic random generator. Each code is independent, and leading zeros are kept, so 024527 is a normal result.",
          "Authenticator apps work differently. They combine a shared secret with the current time and usually show a new 6-digit code every 30 seconds. A random code from this page will never match one of them.",
        ],
      },
      {
        h2: "If you build an OTP login",
        list: [
          "<strong>Create the code on the server:</strong> a code made in the user's browser proves nothing.",
          "<strong>Expire it:</strong> a few minutes is a common limit, and one successful use must end it.",
          "<strong>Store it as text:</strong> a number field removes leading zeros.",
          "<strong>Limit tries and resends:</strong> block or slow down after several failures.",
        ],
      },
    ],
    faqs: [
      { q: "Can I get the OTP that my bank sent me?", a: "No. This page has no link to any bank or app. Never share a real OTP with anyone, including a person who says they work for the bank." },
      { q: "Can the same code appear twice?", a: "Yes. The codes are random, so repeats are possible. With 4 digits, a repeat becomes likely after about 120 codes." },
    ],
  },

  "password-strength.html": {
    meta: { directAnswer: "The checker gives one point each for 12 or more characters, mixed case, a number and a symbol. Any password under 8 characters is rated Weak." },
    sections: [
      {
        h2: "How the rating works",
        table: { headers: ["Points", "Rating", "Example (do not use it)"], rows: [["0, or under 8 characters", "Weak", "aA1!"], ["1", "Fair", "password1"], ["2", "Good", "river lamp orbit cactus"], ["3", "Strong", "Password1!"], ["4", "Very strong", "Password1234!"]] },
        paragraphs: ["The last two examples show the limit of any simple checklist. They score well but are easy to guess, because they follow a well-known pattern. The tool does not compare your password with lists of leaked passwords."],
      },
      {
        h2: "What makes a password hard to guess",
        list: [
          "<strong>Length:</strong> each extra random character multiplies the work for an attacker.",
          "<strong>Randomness:</strong> four or more words picked by a generator are better than a phrase from a song.",
          "<strong>Uniqueness:</strong> a reused password fails everywhere when one site is hacked.",
        ],
      },
      {
        h2: "Practical advice",
        paragraphs: [
          "Let a password manager create and store long random passwords. You then need to remember only one strong passphrase. Turn on two-step verification or a passkey where a site offers it.",
          "US NIST guidelines favor length and checks against known leaked passwords. They no longer recommend forced symbols or regular changes without a reason.",
        ],
      },
    ],
    faqs: [
      { q: "Is it safe to type my real password here?", a: "The check runs in your browser and the password is not sent. A safer habit is to test a similar password with the same structure instead." },
      { q: "When should I change a password?", a: "Change it when a service reports a breach, when you have shared it, or when you used it on more than one site." },
    ],
  },

  "pay-raise-calculator.html": {
    meta: { directAnswer: "New salary = current salary × (1 + raise ÷ 100). An 8% raise on 60,000 gives 64,800, which is 4,800 more per year before tax." },
    sections: [
      {
        h2: "What a raise on 60,000 is worth",
        table: { headers: ["Raise", "New salary", "More per year", "More per month"], rows: [2, 3, 5, 8, 10, 15].map((p) => [`${p}%`, f(60000 * (1 + p / 100)), f(600 * p), f(50 * p)]) },
        paragraphs: ["All amounts are before tax. The extra money is taxed at your highest rate, so take-home pay rises by less than the table shows."],
      },
      {
        h2: "Compare the raise with inflation",
        paragraphs: [
          `A raise below the inflation rate is a cut in buying power. With a 3% raise and 4% inflation, real pay changes by 1.03 ÷ 1.04 − 1 = ${((1.03 / 1.04 - 1) * 100).toFixed(2)}%. Use the official inflation figure for the past 12 months.`,
        ],
      },
      {
        h2: "Points that people often miss",
        list: [
          `<strong>Raises compound:</strong> 5% now and 5% next year is ${((1.05 ** 2 - 1) * 100).toFixed(2)}%, not 10%.`,
          "<strong>A bonus is not a raise:</strong> it is paid once and does not lift the base for future raises.",
          "<strong>Cuts and raises do not cancel:</strong> after a 10% cut, you need an 11.1% raise to return to the old salary.",
          "<strong>Other pay may follow:</strong> pension contributions and overtime rates often depend on base salary.",
        ],
      },
    ],
    faqs: [
      { q: "How do I find the percentage from two salaries?", a: "Subtract the old salary from the new one, divide by the old salary and multiply by 100. From 52,000 to 55,000 is a raise of 5.77%." },
      { q: "Can I use it for an hourly rate?", a: "Yes. Enter the hourly rate instead of the salary. A 5% raise on 20 gives 21 per hour. Ignore the words \"per year\" in the result." },
    ],
  },

  "pdf-rotate.html": {
    meta: { directAnswer: "Choose a PDF, pick 90°, 180° or 90° counter-clockwise, and the tool saves a new file called rotated.pdf. All pages turn by the same angle, and your original file does not change." },
    sections: [
      {
        h2: "Which rotation do you need?",
        table: {
          headers: ["How the page looks now", "Choose"],
          rows: [
            ["The top of the text points left", "90° clockwise"],
            ["The top of the text points right", "90° counter-clockwise"],
            ["The page is upside down", "180°"],
          ],
        },
        paragraphs: ["The angle is added to any rotation that the page already has. If the result is wrong, rotate the new file again."],
      },
      {
        h2: "Quality and content",
        paragraphs: [
          "The tool changes the page direction only. It does not redraw text or images, so sharpness stays the same and text can still be selected and searched.",
          "It copies the pages into a new document. Document-level parts, such as bookmarks and fillable form fields, may be lost. Check these if your file uses them. A digital signature will no longer be valid.",
        ],
      },
      {
        h2: "If only some pages are sideways",
        list: [
          "<strong>Split:</strong> save the sideways pages as a separate PDF.",
          "<strong>Rotate:</strong> turn that smaller file here.",
          "<strong>Merge:</strong> join the parts again in the right order.",
        ],
      },
    ],
    faqs: [
      { q: "Why does the page still look wrong after I rotated it in my PDF reader?", a: "Many readers rotate only the view on the screen. The change is lost when you close the file. This tool writes the new direction into the saved file." },
      { q: "Why do I see \"Could not rotate PDF\"?", a: "The usual causes are a password-protected file, a damaged file or no internet connection. The tool loads a PDF library from the internet, but your file stays on your device." },
    ],
  },

  "pregnancy-weight-gain-calculator.html": {
    meta: { directAnswer: "For one baby and a normal BMI before pregnancy (18.5 to 24.9), the recommended total gain is 11.5 to 16 kg (25 to 35 lb). The range is lower for a higher BMI and higher for a lower BMI." },
    sections: [
      {
        h2: "Recommended gain by BMI before pregnancy",
        table: {
          headers: ["BMI", "Total gain, one baby", "Average per week, 2nd and 3rd trimester"],
          rows: [["Under 18.5", "12.5 to 18 kg", "0.51 kg"], ["18.5 to 24.9", "11.5 to 16 kg", "0.42 kg"], ["25 to 29.9", "7 to 11.5 kg", "0.28 kg"], ["30 or more", "5 to 9 kg", "0.22 kg"]],
        },
        paragraphs: ["These ranges come from the US Institute of Medicine (2009). They describe the whole pregnancy, not each month."],
      },
      {
        h2: "Reading the default example",
        paragraphs: [
          `A height of 165 cm and a weight of 62 kg give a BMI of ${(62 / 1.65 ** 2).toFixed(1)}, so the range is 11.5 to 16 kg. Most of the gain comes after the first trimester. Early on, a gain of about 0.5 to 2 kg is typical, and some people lose weight because of nausea.`,
          "Use your weight from before pregnancy or from the first weeks. Your current weight later in pregnancy gives a wrong BMI.",
        ],
      },
      {
        h2: "When these ranges do not apply",
        list: [
          "<strong>Twins:</strong> the provisional range for a normal BMI is 17 to 25 kg. The tool covers one baby only.",
          "<strong>Teenagers and very short people:</strong> a clinician may use other targets.",
          "<strong>Health conditions:</strong> diabetes, high blood pressure or an eating disorder need individual advice.",
        ],
      },
    ],
    faqs: [
      { q: "What if I am above or below the range?", a: "Do not start a weight-loss diet during pregnancy. Speak with your doctor or midwife, who can look at your whole situation." },
      { q: "Which change in weight needs quick attention?", a: "Contact your care team promptly about sudden weight gain, especially with a bad headache, vision changes or swelling of the face or hands." },
    ],
  },

  "pro-rata-calculator.html": {
    meta: { directAnswer: "Pro-rata amount = full amount × days used ÷ days in the period. For $3,000 and 12 of 30 days, the result is $1,200." },
    sections: [
      {
        h2: "The method changes the answer",
        paragraphs: ["Contracts do not all count days in the same way. Here are 12 days of a $3,000 month with four methods."],
        table: {
          headers: ["Method", "Calculation", "Amount"],
          rows: [["30-day month", "3,000 × 12 ÷ 30", usd((3000 * 12) / 30)], ["31-day month", "3,000 × 12 ÷ 31", usd((3000 * 12) / 31)], ["Yearly daily rate", "36,000 ÷ 365 × 12", usd((36000 / 365) * 12)], ["Working days", "3,000 × 8 ÷ 22", usd((3000 * 8) / 22)]],
        },
      },
      {
        h2: "Where pro rata is used",
        list: [
          "<strong>Rent:</strong> a tenant moves in on the 19th of a 30-day month and pays for 12 days.",
          "<strong>Salary:</strong> an employee starts or leaves in the middle of a month.",
          "<strong>Subscriptions:</strong> a plan is upgraded or canceled before the period ends.",
          "<strong>Part-time benefits:</strong> with 25 leave days for full time, 3 days a week out of 5 gives 15 days. Enter 25, 5 and 3.",
        ],
      },
      {
        h2: "Count the days correctly",
        paragraphs: [
          "Count both the first and the last day. From the 19th to the 30th is 12 days, not 11. Use the same type of day in both fields. Working days on top and calendar days below give a wrong result.",
          "Read the contract before you argue about a small difference. If it says nothing, agree on a method in writing.",
        ],
      },
    ],
    faqs: [
      { q: "What does pro rata mean?", a: "It is Latin for \"in proportion\". You pay or receive a share that matches the part of the period you used." },
      { q: "How do I prorate an annual fee by month?", a: "Enter the yearly fee, 12 as the period and the number of months used. A $240 plan used for 5 months costs $100." },
    ],
  },

  "regex-tester.html": {
    meta: { directAnswer: "Enter a pattern and some text to see each match and its position. The default pattern \\w+ finds three matches in \"hello world 123\", at positions 0, 6 and 12." },
    sections: [
      {
        h2: "Patterns you will use often",
        table: {
          headers: ["Pattern", "Matches"],
          rows: [
            ["\\d{4}", "Four digits in a row"],
            ["\\b\\w+\\b", "Whole words"],
            ["^\\s*$", "Text that is empty or has only spaces"],
            ["colou?r", "color and colour"],
            ["\\d{4}-\\d{2}-\\d{2}", "A date shape such as 2026-03-09"],
            ["(cat|dog)s?", "cat, cats, dog, dogs"],
          ],
        },
      },
      {
        h2: "Reading the result",
        paragraphs: [
          "Each line shows the matched text, then @ and the start position. Counting starts at 0. With global on, the tool lists every match. With global off, it shows only the first one.",
          "Type the pattern without slashes at the ends. The tool uses the JavaScript regex engine, and lookbehind or named groups can be different in other languages. There is no multiline option, so ^ and $ mean the start and end of the whole text.",
        ],
      },
      {
        h2: "Why a pattern does not work",
        list: [
          "<strong>Unescaped symbols:</strong> a period matches any character. Write \\. to match a real period.",
          "<strong>Greedy matching:</strong> \".*\" runs to the last quotation mark. Use \".*?\" to stop at the first one.",
          "<strong>Case:</strong> Hello and hello are different unless ignore case is on.",
          "<strong>Doubled backslashes:</strong> \\\\d is correct inside a code string. Here, type \\d.",
        ],
      },
    ],
    faqs: [
      { q: "Does \\w match accented letters?", a: "No. In JavaScript it covers A to Z, a to z, 0 to 9 and the underscore. The word café is matched only as caf." },
      { q: "Can a regex fully validate an email address?", a: "No. It can check the basic shape. Only a confirmation message shows that the address works." },
    ],
  },

  "reverse-percentage-calculator.html": {
    meta: { directAnswer: "Whole = part ÷ (percent ÷ 100). If 20 is 10% of a number, the number is 20 ÷ 0.10 = 200." },
    sections: [
      {
        h2: "Find the price before tax or a discount",
        paragraphs: ["First decide what percent of the original your number represents. That is the value to enter, not the tax or discount rate."],
        table: {
          headers: ["Situation", "Part", "Percent to enter", "Original"],
          rows: [["118 including 18% tax", 118, 118], ["60 after 25% off", 60, 75], ["54,000 after an 8% raise", 54000, 108], ["45 people are 15% of a group", 45, 15]].map(([s, p, c]) => [s, f(p), String(c), f(p / (c / 100), 0)]),
        },
      },
      {
        h2: "The most common mistake",
        paragraphs: [
          "Many people take 18% off a price that includes 18% tax. That gives 118 × 0.82 = 96.76, which is wrong. The tax was calculated on 100, not on 118, so you must divide by 1.18.",
          "The same applies to discounts. Adding 25% to 60 gives 75, but the original price was 80.",
        ],
      },
      {
        h2: "Check your answer",
        list: [
          "<strong>Go forward again:</strong> take the percent of the result. 10% of 200 is 20, so the answer is right.",
          "<strong>Look at the size:</strong> below 100%, the whole is larger than the part. Above 100%, it is smaller.",
          "<strong>Watch rounding:</strong> a rounded price can give an original of 79.99 instead of 80.",
        ],
      },
    ],
    faqs: [
      { q: "How is this different from a normal percentage?", a: "A normal percentage starts with the whole and finds the part. A reverse percentage starts with the part and finds the whole." },
      { q: "Can the percent be more than 100?", a: "Yes. Use it when the number has already grown. After a 30% increase, enter 130." },
    ],
  },

  "rgb-hex-converter.html": {
    meta: { directAnswer: `Convert each of the red, green and blue values from 0 to 255 into two hex digits. RGB 114, 14, 158 is ${rgbHex(114, 14, 158)}.` },
    sections: [
      {
        h2: "Common colors in both formats",
        table: { headers: ["Color", "RGB", "Hex"], rows: [["Black", 0, 0, 0], ["White", 255, 255, 255], ["Red", 255, 0, 0], ["Lime green", 0, 255, 0], ["Blue", 0, 0, 255], ["Yellow", 255, 255, 0], ["Mid gray", 128, 128, 128], ["Orange", 255, 165, 0], ["Navy", 0, 0, 128]].map(([n, ...c]) => [n, c.join(", "), rgbHex(...c)]) },
      },
      {
        h2: "Convert one value by hand",
        paragraphs: [
          "Divide by 16. The whole part is the first digit and the remainder is the second. For 158: 158 ÷ 16 = 9, remainder 14. In hex, 14 is written E, so 158 becomes 9E.",
          "To go back, multiply the first digit by 16 and add the second. 72 in hex is 7 × 16 + 2 = 114.",
        ],
      },
      {
        h2: "Good to know",
        list: [
          "<strong>Short form:</strong> #FFF means #FFFFFF, because each digit is doubled. The tool accepts both.",
          "<strong>Capital letters:</strong> #720e9e and #720E9E are the same color.",
          "<strong>Eight digits:</strong> the last two digits set transparency. Remove them before you use this tool.",
          "<strong>Print:</strong> printers use CMYK inks. Bright screen colors can look duller on paper.",
        ],
      },
    ],
    faqs: [
      { q: "Is hex or RGB better for websites?", a: "They give the same color. Hex is shorter to copy. RGB is easier when you want to change one channel or add transparency in CSS." },
      { q: "How do I make a color lighter?", a: "Move all three values toward 255 by the same share of the distance. Halfway from 114, 14, 158 to white is about 185, 135, 207." },
    ],
  },

  "split-bill.html": {
    meta: { directAnswer: "Each share = bill × (1 + tip ÷ 100) ÷ people. A bill of ₹2,000 with a 10% tip for 4 people is ₹550 each." },
    sections: [
      {
        h2: "Share per person for a ₹2,000 bill",
        table: { headers: ["People", "No tip", "5% tip", "10% tip", "15% tip"], rows: [2, 3, 4, 5, 6, 8].map((p) => [String(p), ...[0, 5, 10, 15].map((t) => inr((2000 * (1 + t / 100)) / p))]) },
      },
      {
        h2: "Before you add a tip",
        list: [
          "<strong>Look for a service charge:</strong> if the bill already has one, set the tip to 0 or a smaller number.",
          "<strong>Tip on the right amount:</strong> many people tip on the price before tax. Enter that amount to find the tip, then add the tax yourself.",
          "<strong>Local habits differ:</strong> 15% to 20% is common in US restaurants, about 10% in many Indian cities, and no tip in Japan.",
        ],
      },
      {
        h2: "When an equal split is not fair",
        paragraphs: [
          "If one person had only a starter, split by items. Add up what each person ordered. Then multiply each amount by the full bill with tip and tax, divided by the total of the items.",
          "Example: the items total ₹2,000 and the final bill is ₹2,200. The factor is 1.1. A person who ordered for ₹300 pays ₹330, and a person who ordered for ₹700 pays ₹770.",
        ],
      },
    ],
    faqs: [
      { q: "What if the shares do not add up exactly?", a: "Rounding can leave a small difference. ₹1,000 for 3 people is ₹333.33 each, which makes ₹999.99. One person pays the last paisa, or everyone rounds up." },
      { q: "Can I use another currency?", a: "Yes. The sign shown is ₹, but the calculation is the same for dollars, euros or any other currency." },
    ],
  },

  "text-to-binary.html": {
    meta: { directAnswer: `Each character becomes one or more groups of 8 bits in UTF-8. "Hi" is ${bin("Hi")}.` },
    sections: [
      {
        h2: "Binary codes for common characters",
        table: { headers: ["Character", "Decimal", "Binary"], rows: ["A", "B", "Z", "a", "b", "z", "0", "9", "!"].map((c) => [c, String(bytes(c)[0]), bin(c)]).concat([["Space", "32", bin(" ")]]) },
        paragraphs: ["A capital letter and its small letter differ in one bit, the third from the left. A is 01000001 and a is 01100001."],
      },
      {
        h2: "How to read one byte",
        paragraphs: [
          "From left to right, the eight positions are worth 128, 64, 32, 16, 8, 4, 2 and 1. Add the values where the bit is 1. For H, 01001000 means 64 + 8 = 72, which is the code for H.",
          "One byte can hold 256 values, which is not enough for all writing systems. In UTF-8, é uses two bytes and most emoji use at least four.",
        ],
      },
      {
        h2: "Turn binary back into text",
        list: [
          "<strong>Paste into the lower box:</strong> then choose To text. The answer appears in the upper box.",
          "<strong>Spacing:</strong> groups separated by spaces work, and so does one long string if its length is a multiple of 8.",
          "<strong>Only 0 and 1:</strong> a letter O or l copied by mistake causes an error.",
          "<strong>Strange symbols:</strong> a bit is probably missing, which shifts every group after it.",
        ],
      },
    ],
    faqs: [
      { q: "Is the binary of the text \"5\" the same as the number 5?", a: "No. The character 5 has the code 53, or 00110101. The number 5 in binary is 101." },
      { q: "How many bits does a sentence need?", a: "For plain English, multiply the number of characters by 8 and count spaces too. \"Hello world\" has 11 characters, so it needs 88 bits." },
    ],
  },

  "time-duration-calculator.html": {
    meta: { directAnswer: "The tool subtracts the start from the end and shows days, hours and minutes. From March 1 at 9:00 AM to March 4 at 5:30 PM is 3 days, 8 hours and 30 minutes." },
    sections: [
      {
        h2: "Elapsed time or number of dates",
        paragraphs: [
          "One day in the result is a full 24 hours. From Monday at noon to Wednesday at noon is 2 days. If you need to count calendar dates, such as days of leave, Monday to Wednesday is 3 dates. Add 1 to a midnight-to-midnight result to include the last date.",
          "A minus sign means that the To value is earlier than the From value. The size of the result is still correct.",
        ],
      },
      {
        h2: "Convert the result to one unit",
        table: {
          headers: ["Duration", "Total hours", "Total minutes"],
          rows: [[0, 8, 30], [1, 0, 0], [2, 6, 15], [3, 8, 30], [7, 0, 0], [30, 0, 0]].map(([d, h, m]) => [`${d} d ${h} h ${m} m`, f(d * 24 + h + m / 60, 2), f((d * 24 + h) * 60 + m)]),
        },
      },
      {
        h2: "Cases that need care",
        list: [
          "<strong>Clock changes:</strong> the tool uses the time zone of your device. If daylight saving time starts or ends in between, the result can differ by one hour from simple counting.",
          "<strong>Flights and calls abroad:</strong> convert both times to one time zone first. The form has no time zone field.",
          "<strong>12-hour clocks:</strong> 12:00 AM is midnight and 12:00 PM is noon.",
          "<strong>Months:</strong> the tool does not show months, because their length changes from 28 to 31 days.",
        ],
      },
    ],
    faqs: [
      { q: "How do I turn minutes into decimal hours?", a: "Divide by 60. 8 hours 30 minutes is 8.5 hours, and 45 minutes is 0.75 hours." },
      { q: "Can it subtract breaks?", a: "No. It measures the full time between two moments. For a shift with a break, use a work hours calculator." },
    ],
  },

  "week-number-calculator.html": {
    meta: { directAnswer: "ISO week 1 is the week that contains the first Thursday of the year. Weeks start on Monday, and a year has 52 or 53 weeks." },
    sections: [
      {
        h2: "First ISO week and number of weeks by year",
        table: { headers: ["Year", "Week 1 starts on Monday", "Weeks in the year"], rows: [2024, 2025, 2026, 2027, 2028, 2029, 2030].map((y) => [String(y), week1Monday(y), String(isoWeek(y, 12, 28).w)]) },
      },
      {
        h2: "Dates near New Year",
        paragraphs: [
          "The first days of January can belong to the last week of the old year. The last days of December can belong to week 1 of the new year. That is why the tool shows a year next to the week.",
        ],
        table: { headers: ["Date", "ISO week"], rows: [["December 30, 2024", 2024, 12, 30], ["January 1, 2026", 2026, 1, 1], ["December 31, 2026", 2026, 12, 31], ["January 1, 2027", 2027, 1, 1], ["January 4, 2027", 2027, 1, 4]].map(([l, ...d]) => { const r = isoWeek(...d); return [l, `Week ${r.w} of ${r.y}`]; }) },
      },
      {
        h2: "Why another calendar shows a different number",
        list: [
          "<strong>US style:</strong> weeks start on Sunday, and the week with January 1 is week 1.",
          "<strong>Excel:</strong> WEEKNUM uses the US style by default. ISOWEEKNUM gives the result shown here.",
          "<strong>Outlook:</strong> the number depends on the settings for the first day and the first week of the year.",
        ],
        paragraphs: ["When you plan with a supplier in another country, send the date as well as the week number."],
      },
    ],
    faqs: [
      { q: "Which years have 53 weeks?", a: "A year has 53 ISO weeks if January 1 is a Thursday, or if it is a leap year that starts on a Wednesday. 2026 is an example. The next one is 2032." },
      { q: "How is an ISO week written?", a: "Write the year, a hyphen, W and two digits, such as 2026-W09. A final digit gives the weekday, with 1 for Monday." },
    ],
  },

  "wind-chill-calculator.html": {
    meta: { directAnswer: `At 30 °F with a 15 mph wind, the wind chill is ${windChill(30, 15).toFixed(0)} °F. The formula is valid at 50 °F or below with wind above 3 mph.` },
    sections: [
      {
        h2: "Wind chill table (°F)",
        table: { headers: ["Air temperature", "5 mph", "10 mph", "20 mph", "30 mph"], rows: [40, 30, 20, 10, 0, -10].map((t) => [`${t} °F`, ...[5, 10, 20, 30].map((v) => windChill(t, v).toFixed(0).replace(/^-0$/, "0"))]) },
      },
      {
        h2: "What the number means",
        paragraphs: [
          "Wind removes the warm layer of air next to the skin. Wind chill is the calm-air temperature that would cool exposed skin at the same rate. It applies to people and animals.",
          "Objects cannot become colder than the air. At 35 °F with a wind chill of 25 °F, a water pipe will not freeze. It only cools down to 35 °F faster.",
        ],
      },
      {
        h2: "Frostbite risk and clothing",
        list: [
          `<strong>About -19 °F:</strong> exposed skin can freeze in 30 minutes. This happens at 0 °F with a 15 mph wind.`,
          "<strong>Lower values:</strong> the safe time drops to minutes. Cover the ears, nose, fingers and toes.",
          "<strong>Wet clothes:</strong> they lose heat much faster than dry ones, and the formula does not include this.",
          "<strong>Warning signs:</strong> numb, pale or hard skin needs gentle warming and medical advice. Do not rub it.",
        ],
        paragraphs: ["The formula assumes a walking adult and no sunshine. Bright sun can make it feel 10 to 18 °F warmer."],
      },
    ],
    faqs: [
      { q: "Why does the tool refuse 60 °F?", a: "The formula was made for cold weather. Above 50 °F it gives misleading values, so use the air temperature instead." },
      { q: "How do I convert my local units?", a: "°F = °C × 1.8 + 32, and mph = km/h ÷ 1.609. For example, -5 °C is 23 °F and 30 km/h is about 18.6 mph." },
    ],
  },

  "work-hours-calculator.html": {
    meta: { directAnswer: "Work hours = end time − start time − break. A shift from 9:00 to 18:00 with a 60-minute break is 8 hours." },
    sections: [
      {
        h2: "Common shifts",
        table: {
          headers: ["Shift", "Break", "Hours and minutes", "Decimal hours"],
          rows: [["9:00 to 17:00", 480, 30], ["9:00 to 17:30", 510, 60], ["9:00 to 18:00", 540, 60], ["7:45 to 16:10", 505, 45], ["22:00 to 6:00 (overnight)", 480, 30]].map(([s, t, b]) => [s, `${b} min`, hm(t - b), ((t - b) / 60).toFixed(2)]),
        },
        paragraphs: ["If the end time is earlier than the start time, the tool assumes that the shift ends on the next day."],
      },
      {
        h2: "Minutes are not decimals",
        paragraphs: [
          "Payroll needs decimal hours. 7 hours 40 minutes is 7.67 hours, not 7.40. Divide the minutes by 60 to convert them.",
          "At 20 per hour, 7.67 hours pays 153.40. If you write 7.40 by mistake, you get 148.00 and lose more than 5 for that day.",
        ],
        list: ["<strong>15 minutes:</strong> 0.25 hours", "<strong>20 minutes:</strong> 0.33 hours", "<strong>30 minutes:</strong> 0.50 hours", "<strong>45 minutes:</strong> 0.75 hours"],
      },
      {
        h2: "Filling in a timesheet",
        paragraphs: [
          "Enter only unpaid breaks. In many workplaces, short rest breaks are paid and meal breaks are not, so check your contract or local law.",
          "Calculate each day separately and add the decimal hours for the week. For a day with two shifts, run the tool twice. Some employers round to the nearest 5 or 15 minutes, which can change the total.",
        ],
      },
    ],
    faqs: [
      { q: "Can I calculate a shift longer than 24 hours?", a: "No. The form has times without dates, so it covers up to one day. Split a longer duty into parts." },
      { q: "Does it calculate overtime pay?", a: "No. It gives the hours only. Overtime rules depend on the country and the contract, and often on the weekly total." },
    ],
  },

  "youtube-tags-generator.html": {
    meta: { directAnswer: "The tool builds up to 15 tags from your keywords by adding \"tutorial\" and \"tips\" to each word. YouTube says tags play a minimal role in discovery, so spend more time on the title and thumbnail." },
    sections: [
      {
        h2: "From a list of words to useful tags",
        paragraphs: ["The default example gives tags such as \"home\", \"workout\" and \"home tips\". Single words are often too broad. Replace them with phrases that match what the video shows."],
        table: {
          headers: ["Generated tag", "Better tag for a dumbbell video"],
          rows: [["home", "home workout with dumbbells"], ["beginners", "dumbbell workout for beginners"], ["workout tutorial", "how to do a dumbbell row"], ["home tips", "Delete it, because it is not about the video"]],
        },
      },
      {
        h2: "When tags really help",
        list: [
          "<strong>Misspelled names:</strong> YouTube says tags are useful when people often spell the subject wrongly.",
          "<strong>Other names:</strong> add short forms and the name in a second language.",
          "<strong>Brand or series name:</strong> it keeps your own videos connected.",
        ],
      },
      {
        h2: "Limits and rules",
        paragraphs: [
          "The tags box in YouTube Studio accepts about 500 characters in total. Five to ten exact tags are better than a full box. The tool ignores words with one or two letters, so add terms such as \"AI\" or \"4K\" yourself.",
          "Do not add names of other creators or trends that are not in the video. Misleading tags, or long lists of tags in the description, can break YouTube's spam policy.",
        ],
      },
    ],
    faqs: [
      { q: "Are tags the same as hashtags?", a: "No. Tags are hidden in the video details. Hashtags start with # and appear as links in the title or description." },
      { q: "Where do I paste the tags?", a: "In YouTube Studio, open the video details, choose Show more and find the Tags field. Commas separate the tags." },
    ],
  },
};
