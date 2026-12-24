/** /freelance/ — English-only page where clients can ask Ankit for paid work. Facts only: no invented clients, reviews or prices. */
import { SITE_PUBLISHER, escapeMeta } from "./seo-build.mjs";

/**
 * Public link of the Google Form ("Send" > link), e.g. https://docs.google.com/forms/d/e/<id>/viewform
 * While it is empty the page offers email only.
 */
export const FREELANCE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSc3s8NU9hXLFU9YyfEDCo2Nij-aHFQ--3M8I6vh2ELprocSOQ/viewform";

const SERVICES = [
  ["Custom calculators", "A price, loan, tax or quote calculator for your own site, with your formulas and your branding.", "/emi-calculator/", "See one working"],
  ["Browser tools", "File, image, PDF or text tools that run on the visitor's device, so no files are sent to a server.", "/pdf-merge/", "See one working"],
  ["Websites and landing pages", "Fast pages that work on phones, from one landing page to a site with hundreds of pages.", "/", "See this site"],
  ["Technical SEO fixes", "Page titles, sitemaps, internal links, structured data, broken pages and indexing problems.", "/seo-lab/", "See the SEO tools"],
  ["Real-time chat", "Chat rooms and live messaging built with Node.js and WebSockets.", "/y-chat/", "See the chat product"],
  ["Multi-language sites", "One site in several languages, with correct language tags and separate pages for search engines.", "/languages/", "See the languages"],
];

const FAQ = [
  ["How much does it cost?", "It depends on the work. Send a short description and you get a written price for a fixed scope before anything starts."],
  ["What should I put in my message?", "What you need, who will use it, any site you like as an example, your deadline and your budget range. A few lines are enough."],
  ["Can you fix or extend a site I already have?", "Yes, if I can work with the code or platform it uses. Send the address and describe the problem."],
  ["Who owns the finished work?", "Ownership and any later support are agreed in writing before the work begins."],
];

export function buildFreelancePage({ toolCount, localeCount, formUrl = FREELANCE_FORM_URL }) {
  const { founder, company, locality, contactEmail } = SITE_PUBLISHER;
  const subject = encodeURIComponent("Project enquiry");
  const body = encodeURIComponent("What I need:\n\nWebsite (if any):\n\nDeadline:\n\nBudget range:\n");
  const mailto = `mailto:${contactEmail}?subject=${subject}&amp;body=${body}`;
  const form = formUrl ? escapeMeta(formUrl.split("?")[0]) : "";

  const services = SERVICES.map(
    ([name, text, href, label]) =>
      `<li class="fl-card"><h3>${name}</h3><p>${text}</p><p><a href="${href}">${label}<span class="sr-only">: ${name}</span></a></p></li>`,
  ).join("\n");

  const contact = form
    ? `<p>Fill in the short form below. If it does not load, <a href="${form}" target="_blank" rel="noopener">open the form in a new tab</a> or email <a href="${mailto}">${contactEmail}</a>.</p>
<iframe class="fl-form" src="${form}?embedded=true" title="Project enquiry form" loading="lazy">Loading the form…</iframe>
<p class="fl-note">The form is hosted by Google Forms. Your answers go only to ${founder} and are used to reply to you. See the <a href="/privacy/">privacy policy</a>.</p>`
    : `<p>Email <a href="${mailto}">${contactEmail}</a> with what you need, your deadline and your budget range.</p>
<p><a class="fl-cta" href="${mailto}">Email about your project</a></p>`;

  return {
    slug: "freelance",
    name: "Freelance work",
    title: `Hire a Freelance Web Developer — Calculators, Tools & Websites | ToolHQ`,
    desc: `Hire ${founder}, the developer behind ToolHQ, for custom calculators, browser tools, websites, technical SEO and real-time chat. Send your project details.`,
    body: `<style>
.fl-cta{display:inline-flex;align-items:center;min-height:48px;padding:0 22px;border-radius:12px;background:var(--brand-700);color:#fff;font-weight:700;text-decoration:none}
.fl-cta:hover{background:var(--brand-800);color:#fff;text-decoration:none}
.fl-actions{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0 0}
.prose .fl-grid{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,250px),1fr))}
.prose .fl-card{margin:0;padding:18px;border:1px solid var(--line);border-radius:var(--radius);background:var(--surface)}
.prose .fl-card h3{margin:0 0 6px}
.prose .fl-card p{margin:0 0 8px}
.prose .fl-card p:last-child{margin:0;font-weight:650}
.fl-form{display:block;width:100%;height:1700px;border:1px solid var(--line);border-radius:var(--radius);background:#fff}
@media (max-width:640px){.fl-form{height:1840px}}
.fl-note{font-size:.88rem;color:var(--muted)}
</style>
<header class="page-hero"><h1>Hire the developer behind ToolHQ</h1>
<p class="page-lead">I'm ${founder}, a web developer in ${locality}, India. I built the ${toolCount}+ tools on this site, and I take on freelance work: calculators, browser tools, websites and technical SEO.</p>
<p class="fl-actions"><a class="fl-cta" href="#contact">Tell me about your project</a><a class="btn-link" href="#services">See what I do</a></p></header>
<div class="prose">
<h2 id="services">What I can build for you</h2>
<ul class="fl-grid">
${services}
</ul>
</div>
<div class="prose prose--page">
<h2>Work you can try now</h2>
<p>The best sample is the site you are on. ToolHQ has ${toolCount}+ working tools and pages in ${localeCount} languages, and most tools run fully in the browser. Test any of them on your phone or computer before you write to me.</p>
<p>I also run <a href="/hiring-signals/">Security Hiring Signals</a>, a weekly list of companies that just opened security roles.</p>
<p>My public code is on <a href="https://github.com/sahankit" rel="noopener">GitHub</a>.</p>
<h2>How it works</h2>
<ol>
<li><strong>You send the details.</strong> What you need, the deadline and a budget range.</li>
<li><strong>You get a written plan.</strong> It lists the scope, the price and the delivery date.</li>
<li><strong>You see progress on a test link.</strong> You can ask for changes before anything goes live.</li>
<li><strong>The finished work goes live</strong> on your site or hosting.</li>
</ol>
<h2 id="contact">Tell me about your project</h2>
${contact}
<h2>Questions clients ask</h2>
${FAQ.map(([q, a]) => `<h3>${q}</h3>\n<p>${a}</p>`).join("\n")}
<p class="fl-note">Freelance work is offered by ${founder}, ${company}, ${locality}. Please do not send passwords or ID numbers in your first message.</p>
</div>`,
  };
}
