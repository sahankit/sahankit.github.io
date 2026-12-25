/** About, privacy, terms, disclaimer, and contact — built into every deploy. */
import { SITE_PUBLISHER } from "./seo-build.mjs";

export function buildInfoPages({ siteName, toolCount }) {
  const { brand, founder, persona, company, locality, contactEmail } = SITE_PUBLISHER;
  const mail = contactEmail || `contact@${siteName.toLowerCase().replace(/\s+/g, "")}.com`;
  const founderLine = persona ? `${founder} (${persona})` : founder;

  return [
    {
      slug: "about",
      name: "About",
      title: `About ${siteName} — Free Browser Calculators & Utilities`,
      desc: `What ${siteName} is, how the free tools work, and how calculations and files are handled in your browser.`,
      body: `<header class="page-hero"><h1>About ${siteName}</h1>
<p class="page-lead">A collection of ${toolCount}+ free calculators and utilities for everyday work—finance, documents, writing, development, and study.</p></header>
<div class="prose prose--page">
<h2>How the tools work</h2>
<p>Most tools run as JavaScript in your browser. Text you type and files you open (PDFs, images, Word documents, videos) are processed on your device and are not uploaded to this website.</p>
<p>A few tools need a public service to answer a question—for example the domain age checker queries public RDAP records and the IP lookup asks ipify.org for your public IP address.</p>
<h2>Accuracy</h2>
<p>Calculators give estimates based on the formulas and rates shown on each page. They are not financial, tax, legal, or medical advice—confirm important numbers with a qualified professional or the official source. See our <a href="/disclaimer/">disclaimer</a>.</p>
<h2>Where the numbers come from</h2>
<p>Each calculator shows its formula and a worked example on the page, so you can check the arithmetic yourself. Tax and payroll calculators follow published government rules: India income-tax slabs and deductions from the Income Tax Department and the Finance Act, GST rates from the CBIC and GST Council notifications, and loan EMIs from the standard reducing-balance formula. Country pages for the UK, EU, Africa, the Middle East and the Philippines use the official tax authority rates for that country. Rates change, so check the figures against the official source before filing or signing anything.</p>
<h2>Corrections</h2>
<p>If you find a wrong figure, an outdated rate or a bug, email <a href="mailto:${mail}">${mail}</a> with the page address and what you expected. Verified errors are fixed in the next site update.</p>
<h2>Cost</h2>
<p>Every tool is free with no account. The site is supported by advertising; see the <a href="/privacy/">privacy policy</a> for how ads work.</p>
<h2>Publisher</h2>
<p><strong>${siteName}</strong> is published by <strong>${company}</strong>, ${locality}, India. Founder and editor: <strong>${founderLine}</strong>.</p>
<p>Editorial and support: <a href="mailto:${mail}">${mail}</a> · <a href="/contact/">Contact page</a>. Outputs are educational estimates, not professional tax, legal, or medical advice.</p>
<h2>Start here</h2>
<ul><li><a href="/finance/">India finance calculators</a></li><li><a href="/design/">PDF, image &amp; design tools</a></li><li><a href="/writing/">Writing tools</a></li><li><a href="/dev/">Developer utilities</a></li></ul>
</div>`,
    },
    {
      slug: "privacy",
      name: "Privacy policy",
      title: `Privacy Policy — ${siteName}`,
      desc: `How ${siteName} handles your data: browser-based processing, advertising cookies from Google AdSense, and third-party services.`,
      body: `<header class="page-hero"><h1>Privacy policy</h1>
<p class="page-lead">Short version: tools process your input in your browser. This site uses Google Analytics and AdSense, which may use cookies when you allow them.</p></header>
<div class="prose prose--page">
<h2>Data you enter in tools</h2>
<p>Text, numbers, and files you use in the tools are processed locally in your browser and are not sent to or stored by this website. Some tools load open-source libraries from a public CDN (jsDelivr) to do this work; the libraries run on your device.</p>
<p>A few tools need an outside service: the domain age checker queries public RDAP servers (rdap.org), the IP lookup asks ipify.org for your public IP, and the news brief may call rss2json.com on load, when you tap Refresh, and about every 5 minutes while the page is open (otherwise it uses a snapshot file on this site). Those requests go from your browser directly to that service.</p>
<h2>Cookie consent</h2>
<p>Visitors in the European Economic Area, the UK and Switzerland see a consent message from Google before advertising cookies are used. Google records the choice. You can change it at any time with the privacy and cookie settings link that Google shows on pages with ads. In these countries, Google Analytics sets no cookies unless you agree.</p>
<h2>Analytics</h2>
<p>We use <a href="https://analytics.google.com/" rel="noopener">Google Analytics 4</a> to understand aggregate traffic (pages viewed, approximate location, device type). Analytics runs via Google’s gtag.js script; page URLs and referrer may be sent to Google when you accept analytics cookies and the measurement ID is configured. You can also opt out with a browser add-on such as the <a href="https://tools.google.com/dlpage/gaoptout" rel="noopener">Google Analytics Opt-out Browser Add-on</a>.</p>
<h2>Advertising and cookies</h2>
<p>This site uses <a href="https://www.google.com/adsense/" rel="noopener">Google AdSense</a> and may use Google <a href="https://policies.google.com/technologies/ads" rel="noopener">DoubleClick</a> cookies to serve and measure ads. Google and its partners may use cookies or similar technologies to serve ads based on your visits to this and other websites. You can learn how Google uses this information at <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">How Google uses information from sites that use its services</a>, and you can turn off personalised ads in <a href="https://adssettings.google.com/" rel="noopener">Google Ads Settings</a>.</p>
<h2>Local storage</h2>
<p>A few tools (for example the resume builder) can save drafts in your browser's local storage so you don't lose work. That data stays on your device; clear it any time from your browser settings.</p>
<h2>Accounts</h2>
<p>The calculators need no account and collect no names or email addresses on this site. Y-Chat is a separate chat product with its own <a href="/y-chat/">terms</a>.</p>
<p>The optional project enquiry form on the freelance work page is a Google Form that asks for your name and email address. Google stores your answers and may set cookies when the form loads. Only the site owner reads the answers, to reply to you.</p>
<h2>Changes</h2>
<p>If this policy changes, the updated version will be posted on this page with a revised date.</p>
<p>Related: <a href="/terms/">Terms of use</a> · <a href="/disclaimer/">Disclaimer</a> · <a href="/contact/">Contact</a></p>
</div>`,
    },
    {
      slug: "terms",
      name: "Terms of use",
      title: `Terms of Use — ${siteName}`,
      desc: `Rules for using ${siteName} calculators and utilities: acceptable use, age, disclaimers, and advertising.`,
      body: `<header class="page-hero"><h1>Terms of use</h1>
<p class="page-lead">By using ${siteName} you agree to these terms. If you do not agree, please do not use the site.</p></header>
<div class="prose prose--page">
<h2>In short</h2>
<ul>
<li>The tools are free and need no account.</li>
<li>Results are estimates. Check important ones with an expert or the official source.</li>
<li>Use the tools only for legal purposes and with data that you may use.</li>
<li>The full terms are below. They count if this summary and the terms differ.</li>
</ul>
<h2>Service</h2>
<p>${siteName} provides free browser-based calculators, converters, and reference pages. We may change, add, or remove tools without notice.</p>
<h2>No professional advice</h2>
<p>Output from tax, finance, health, legal, or similar tools is for general information and planning only. It is not a substitute for advice from a qualified professional or an official government source. See the <a href="/disclaimer/">disclaimer</a>.</p>
<h2>Acceptable use</h2>
<ul>
<li>Use tools only for lawful purposes and on data you are allowed to process.</li>
<li>Do not attempt to disrupt the site, scrape it in ways that impair service, or misrepresent affiliation with ${siteName}.</li>
<li>OSINT, lookup, and security utilities link to public resources—you are responsible for complying with law and third-party terms when you use them.</li>
<li>Y-Chat and chat landing pages are separate; user-generated chat content is not moderated by ${siteName} in real time.</li>
</ul>
<h2>Advertising</h2>
<p>We may show ads via Google AdSense. Ads are labeled “Advertisement” and placed outside primary tool controls where possible. Accidental clicks should not be encouraged—do not place ads on your own pages in misleading ways if you embed our tools.</p>
<h2>Intellectual property</h2>
<p>The site design, branding, and original text belong to ${company}. Calculator logic and open-source libraries remain subject to their respective licenses.</p>
<h2>Limitation of liability</h2>
<p>The site is provided “as is.” To the fullest extent permitted by law, we are not liable for decisions you make based on tool output or for outages, errors, or third-party services.</p>
<h2>Governing law</h2>
<p>These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have exclusive jurisdiction, subject to mandatory consumer protections.</p>
<h2>Contact</h2>
<p>Questions about these terms: <a href="mailto:${mail}">${mail}</a> or <a href="/contact/">contact</a>.</p>
<p>Related: <a href="/privacy/">Privacy policy</a> · <a href="/disclaimer/">Disclaimer</a></p>
</div>`,
    },
    {
      slug: "disclaimer",
      name: "Disclaimer",
      title: `Disclaimer — ${siteName}`,
      desc: `Important limits on tax, finance, health, and utility calculators on ${siteName}. Not professional advice.`,
      body: `<header class="page-hero"><h1>Disclaimer</h1>
<p class="page-lead">Read this before relying on any calculator, converter, or guide on ${siteName}.</p></header>
<div class="prose prose--page">
<h2>Estimates only</h2>
<p>All numeric results are estimates based on the formulas, rates, and assumptions described on each page. Rounding, missing inputs, law changes, employer policy, and individual circumstances can change real outcomes.</p>
<h2>Tax and finance (India and other regions)</h2>
<p>Income tax, GST, EMI, SIP, salary breakup, HRA, advance tax, and similar tools do not file returns, issue Form 16, or replace a chartered accountant or the Income Tax Department portal. Slab and rebate rules are simplified for education; surcharge, special incomes, and perquisites may not be included.</p>
<h2>Health and fitness</h2>
<p>BMI, BMR, calorie, pregnancy, and related tools are not medical advice. Do not use them to diagnose or treat conditions. Consult a healthcare provider for personal guidance.</p>
<h2>Documents and IDs</h2>
<p>Validators and generators check format—they do not prove that a PAN, IFSC, GSTIN, or other ID is valid, active, or issued to a particular person or business.</p>
<h2>Third-party links and services</h2>
<p>Some tools open or call external sites (RDAP, ipify, chat, OSINT search helpers). We do not control those services and are not responsible for their content or policies.</p>
<h2>Before you use a result</h2>
<ul>
<li><strong>Look at the year:</strong> tax rates change. The page names the tax year or the date of its last update.</li>
<li><strong>Look at the country:</strong> many tools are made for one country only.</li>
<li><strong>Read what is left out:</strong> the text next to the tool names the cases that it does not cover.</li>
<li><strong>Try a number you know:</strong> compare the tool with an old payslip, bill or bank letter.</li>
<li><strong>Ask before you sign or pay:</strong> for a loan, a tax return or a health decision, use the figures of your bank, tax adviser or doctor.</li>
</ul>
<p>If a result looks wrong, <a href="/contact/">tell us</a>. We correct mistakes.</p>
<h2>No endorsement</h2>
<p>${siteName} is not affiliated with Google, Yahoo, any bank, or any government. Trademarks belong to their owners.</p>
<p>Related: <a href="/terms/">Terms of use</a> · <a href="/about/">About</a> · <a href="/contact/">Contact</a></p>
</div>`,
    },
    {
      slug: "contact",
      name: "Contact",
      title: `Contact — ${siteName}`,
      desc: `How to reach the team behind ${siteName} for feedback, corrections, or policy questions.`,
      body: `<header class="page-hero"><h1>Contact</h1>
<p class="page-lead">We read feedback about broken tools, outdated tax years, and policy questions.</p></header>
<div class="prose prose--page">
<h2>Email</h2>
<p>Write to <a href="mailto:${mail}">${mail}</a>. Include the page URL and, if relevant, a screenshot or the inputs you used (no need to send PAN, Aadhaar, or other sensitive IDs).</p>
<p>Want to hire the developer for a project? See <a href="/freelance/">freelance work</a>.</p>
<h2>What to send</h2>
<ul>
<li><strong>Calculator bug:</strong> tool name, expected vs actual result, FY or rate you expected.</li>
<li><strong>Content correction:</strong> link to the official source (CBDT, RBI, GST portal, etc.).</li>
<li><strong>Privacy or ads:</strong> describe the issue; see also <a href="/privacy/">privacy policy</a>.</li>
<li><strong>Abuse:</strong> report unlawful use of embedded tools or impersonation of ${siteName}.</li>
</ul>
<h2>A report that we can act on</h2>
<p>With these four lines we can repeat the problem at once:</p>
<ul>
<li>Page: thetoolhq.com/vat-calculator/</li>
<li>I entered: 100, rate 20%</li>
<li>I got: 125. I expected: 120</li>
<li>Browser: Chrome on an Android phone</li>
</ul>
<h2>Ideas for a new tool</h2>
<p>Tell us what you want to work out, which numbers you have and which result you need. An example with the correct answer helps most, because we can test the tool with it. For a tax or fee tool, add the country and a link to the official rule.</p>
<p>Please do not send passwords, bank details, ID numbers or private documents. We do not need them to find a problem.</p>
<h2>Questions we cannot answer</h2>
<p>We cannot tell you which tax option to choose, look up a PAN, a parcel or a bank account, or change a record at a government office. For those, contact your adviser, the bank or the office itself.</p>
<h2>Publisher</h2>
<p><strong>${founderLine}</strong><br /><strong>${company}</strong> (${brand})<br />${locality}, India<br /><a href="mailto:${mail}">${mail}</a></p>
<p>We do not offer phone support. Response times vary; critical security issues are prioritised.</p>
<p>Related: <a href="/about/">About</a> · <a href="/terms/">Terms</a> · <a href="/privacy/">Privacy</a></p>
</div>`,
    },
  ];
}