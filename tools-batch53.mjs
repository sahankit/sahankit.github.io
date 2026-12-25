/** Batch 53 — Middle East + Africa SEO keyword coverage (CT, zakat, Egypt, dedicated VAT, Ghana, UIF). */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

function vatTool({ path, file, title, desc, card, cardDesc, h1, currency, rate, rateLabel, note, fmtLocale, decimals = 2 }) {
  return {
    path,
    file,
    category: "calculators",
    title,
    desc,
    card,
    cardDesc,
    body: `<h1>${h1}</h1>
<p class="prose" style="font-size:0.9rem">${note}</p>
\${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Amount type</label>
<select id="mode"><option value="ex" selected>Amount excludes VAT</option><option value="in">Amount includes VAT</option></select>
<label for="amt">Amount (${currency})</label><input id="amt" type="number" min="0" step="${decimals === 3 ? "0.001" : "0.01"}" value="1000" />
<button type="button" class="primary" id="go">Calculate VAT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>Net (excl. VAT)</div>
<div class="stat"><strong id="vat">—</strong>VAT ${rateLabel}</div>
<div class="stat"><strong id="total">—</strong>Gross (incl. VAT)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '${currency} '+n.toLocaleString('${fmtLocale}',{minimumFractionDigits:${decimals},maximumFractionDigits:${decimals}}); }
document.getElementById('go').onclick=function(){
  const raw=+document.getElementById('amt').value;
  const inc=document.getElementById('mode').value==='in';
  const out=document.getElementById('out');
  const r=${rate};
  if(!(raw>=0)){ out.textContent='Enter a non-negative amount.'; return; }
  let base, vat, total;
  if(inc){ total=raw; base=total/(1+r); vat=total-base; }
  else { base=raw; vat=base*r; total=base+vat; }
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('vat').textContent=fmt(vat);
  document.getElementById('total').textContent=fmt(total);
  out.textContent='Zero-rated and exempt supplies are not modelled. Confirm with your tax authority.';
  ${done}
};
document.getElementById('go').click();
</script>`,
  };
}

export function batch53Tools(ad) {
  const inject = (t) => ({ ...t, body: t.body.replace("${ad}", ad) });

  return [
    inject(
      vatTool({
        path: "/bahrain-vat-calculator.html",
        file: "bahrain-vat-calculator.html",
        title: "Bahrain VAT Calculator 10% — Add or Remove VAT (BHD)",
        desc: "Add or extract 10% Bahrain VAT from a price in BHD. Free Bahrain VAT calculator for invoices.",
        card: "Bahrain VAT",
        cardDesc: "10% NBR VAT add/remove.",
        h1: "Bahrain VAT calculator (10%)",
        currency: "BHD",
        rate: 0.1,
        rateLabel: "10%",
        note: "Bahrain’s standard VAT rate is <strong>10%</strong> (raised from 5% in January 2022). Illustration only—confirm with the National Bureau for Revenue.",
        fmtLocale: "en-BH",
        decimals: 3,
      })
    ),
    inject(
      vatTool({
        path: "/oman-vat-calculator.html",
        file: "oman-vat-calculator.html",
        title: "Oman VAT Calculator 5% — Add or Remove VAT (OMR)",
        desc: "Add or extract 5% Oman VAT from a price in OMR. Free Sultanate of Oman VAT calculator.",
        card: "Oman VAT",
        cardDesc: "5% Oman VAT add/remove.",
        h1: "Oman VAT calculator (5%)",
        currency: "OMR",
        rate: 0.05,
        rateLabel: "5%",
        note: "Oman’s standard VAT rate is <strong>5%</strong>. Add or remove VAT for quotes and invoices—confirm with the Tax Authority.",
        fmtLocale: "en-OM",
        decimals: 3,
      })
    ),
    inject(
      vatTool({
        path: "/egypt-vat-calculator.html",
        file: "egypt-vat-calculator.html",
        title: "Egypt VAT Calculator 14% — Add or Remove VAT (EGP)",
        desc: "Add or extract 14% Egypt VAT from a price in EGP. Free Egyptian VAT / sales tax calculator.",
        card: "Egypt VAT",
        cardDesc: "14% Egypt VAT add/remove.",
        h1: "Egypt VAT calculator (14%)",
        currency: "EGP",
        rate: 0.14,
        rateLabel: "14%",
        note: "Egypt’s standard VAT rate is <strong>14%</strong>. Some goods use schedule tax—confirm with the Egyptian Tax Authority.",
        fmtLocale: "en-EG",
      })
    ),
    inject(
      vatTool({
        path: "/nigeria-vat-calculator.html",
        file: "nigeria-vat-calculator.html",
        title: "Nigeria VAT Calculator 7.5% — FIRS VAT (₦)",
        desc: "Add or extract 7.5% Nigeria VAT from a price in naira. Free FIRS-style VAT calculator for invoices.",
        card: "Nigeria VAT",
        cardDesc: "7.5% VAT add/remove.",
        h1: "Nigeria VAT calculator (7.5%)",
        currency: "₦",
        rate: 0.075,
        rateLabel: "7.5%",
        note: "Nigeria’s standard VAT rate is <strong>7.5%</strong>. Zero-rated and exempt supplies differ—confirm with the Nigeria Revenue Service (NRS).",
        fmtLocale: "en-NG",
      })
    ),
    inject(
      vatTool({
        path: "/kenya-vat-calculator.html",
        file: "kenya-vat-calculator.html",
        title: "Kenya VAT Calculator 16% — KRA VAT (KES)",
        desc: "Add or extract 16% Kenya VAT from a price in KES. Free KRA-style VAT calculator for invoices.",
        card: "Kenya VAT",
        cardDesc: "16% VAT add/remove.",
        h1: "Kenya VAT calculator (16%)",
        currency: "KES",
        rate: 0.16,
        rateLabel: "16%",
        note: "Kenya’s standard VAT rate is <strong>16%</strong>. Confirm zero-rating and exempt categories with KRA.",
        fmtLocale: "en-KE",
      })
    ),
    inject(
      vatTool({
        path: "/south-africa-vat-calculator.html",
        file: "south-africa-vat-calculator.html",
        title: "South Africa VAT Calculator 15% — SARS VAT (R)",
        desc: "Add or extract 15% South Africa VAT from a price in rand. Free SARS-style VAT calculator.",
        card: "South Africa VAT",
        cardDesc: "15% SARS VAT add/remove.",
        h1: "South Africa VAT calculator (15%)",
        currency: "R",
        rate: 0.15,
        rateLabel: "15%",
        note: "South Africa’s standard VAT rate is <strong>15%</strong>. Confirm zero-rated and exempt supplies with SARS.",
        fmtLocale: "en-ZA",
      })
    ),
    {
      path: "/uae-corporate-tax-calculator.html",
      file: "uae-corporate-tax-calculator.html",
      category: "calculators",
      title: "UAE Corporate Tax Calculator 9% — CT Estimate (AED)",
      desc: "Estimate UAE corporate tax: 0% on the first AED 375,000 of taxable income, 9% above. Free UAE CT calculator.",
      card: "UAE corporate tax",
      cardDesc: "0% / 9% CT estimate.",
      body: `<h1>UAE corporate tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Illustration for mainland businesses: <strong>0%</strong> on taxable income up to <strong>AED 375,000</strong>, then <strong>9%</strong> above. Free-zone QFZP rules and small-business relief are not fully modelled—confirm with MoF / FTA.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="income">Taxable income (AED)</label><input id="income" type="number" min="0" step="0.01" value="1000000" />
<label for="threshold">0% band threshold (AED)</label><input id="threshold" type="number" min="0" value="375000" />
<button type="button" class="primary" id="go">Estimate CT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="zero">—</strong>In 0% band</div>
<div class="stat"><strong id="taxable9">—</strong>In 9% band</div>
<div class="stat"><strong id="tax">—</strong>Corporate tax</div>
<div class="stat"><strong id="eff">—</strong>Effective rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'AED '+n.toLocaleString('en-AE',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const inc=+document.getElementById('income').value;
  const thr=+document.getElementById('threshold').value;
  const out=document.getElementById('out');
  if(!(inc>=0)||!(thr>=0)){ out.textContent='Enter taxable income and threshold.'; return; }
  const zero=Math.min(inc,thr);
  const band9=Math.max(0,inc-thr);
  const tax=band9*0.09;
  document.getElementById('zero').textContent=fmt(zero);
  document.getElementById('taxable9').textContent=fmt(band9);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('eff').textContent=(inc?(tax/inc*100):0).toFixed(2)+'%';
  out.textContent='Does not model qualifying free-zone income, participation exemption, or transfer pricing. Not Ministry of Finance advice.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/zakat-calculator.html",
      file: "zakat-calculator.html",
      category: "calculators",
      title: "Zakat Calculator — 2.5% on Zakatable Wealth",
      desc: "Estimate zakat at 2.5% of zakatable assets above nisab. Free zakat calculator for gold, cash, and investments—illustration only.",
      card: "Zakat calculator",
      cardDesc: "2.5% of zakatable wealth.",
      body: `<h1>Zakat calculator (2.5%)</h1>
<p class="prose" style="font-size:0.9rem">Common sunnah rate of <strong>2.5%</strong> (1/40) on zakatable wealth held for a lunar year above <strong>nisab</strong>. Edit nisab to match current gold/silver value. Not a fatwa—ask a scholar for your case.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="cash">Cash & bank (any currency)</label><input id="cash" type="number" min="0" step="0.01" value="50000" />
<label for="gold">Gold / silver value</label><input id="gold" type="number" min="0" step="0.01" value="10000" />
<label for="invest">Investments / receivables (zakatable)</label><input id="invest" type="number" min="0" step="0.01" value="20000" />
<label for="debt">Deductible debts</label><input id="debt" type="number" min="0" step="0.01" value="0" />
<label for="nisab">Nisab threshold</label><input id="nisab" type="number" min="0" step="0.01" value="25000" />
<button type="button" class="primary" id="go">Calculate zakat</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="net">—</strong>Net zakatable</div>
<div class="stat"><strong id="due">—</strong>Zakat due (2.5%)</div>
<div class="stat"><strong id="status">—</strong>Above nisab?</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return n.toLocaleString(undefined,{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const cash=+document.getElementById('cash').value||0;
  const gold=+document.getElementById('gold').value||0;
  const invest=+document.getElementById('invest').value||0;
  const debt=+document.getElementById('debt').value||0;
  const nisab=+document.getElementById('nisab').value||0;
  const out=document.getElementById('out');
  const net=Math.max(0, cash+gold+invest-debt);
  const due=net>=nisab ? net*0.025 : 0;
  document.getElementById('net').textContent=fmt(net);
  document.getElementById('due').textContent=fmt(due);
  document.getElementById('status').textContent=net>=nisab?'Yes':'No';
  out.textContent=net>=nisab?'Zakat ≈ 2.5% of net zakatable wealth. Business inventory and agricultural zakat use different rules.':'Wealth is below the nisab you entered—zakat is typically not due.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/egypt-income-tax-calculator.html",
      file: "egypt-income-tax-calculator.html",
      category: "calculators",
      title: "Egypt Income Tax Calculator — Salary Tax (EGP)",
      desc: "Estimate Egypt personal income tax on annual taxable salary using progressive bands. Free Egypt PAYE / salary tax calculator.",
      card: "Egypt income tax",
      cardDesc: "Progressive EGP bands.",
      body: `<h1>Egypt income tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Progressive illustration on <strong>annual taxable</strong> employment income (EGP). Bands are commonly published planning rates—confirm current Egyptian Tax Authority tables before filing.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Input</label>
<select id="mode"><option value="annual" selected>Annual taxable (EGP)</option><option value="monthly">Monthly taxable (EGP)</option></select>
<label for="inc">Amount (EGP)</label><input id="inc" type="number" min="0" value="240000" />
<button type="button" class="primary" id="go">Estimate tax</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tax">—</strong>Annual tax</div>
<div class="stat"><strong id="mTax">—</strong>Monthly ≈</div>
<div class="stat"><strong id="net">—</strong>Net annual</div>
<div class="stat"><strong id="eff">—</strong>Effective rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'EGP '+Math.round(n).toLocaleString('en-EG'); }
function egyptTax(a){
  // Illustrative progressive bands (verify live ETA tables)
  const bands=[[40000,0],[15000,0.10],[15000,0.15],[130000,0.20],[200000,0.225],[800000,0.25],[Infinity,0.275]];
  let left=a, tax=0;
  for(const [w,r] of bands){ const slice=Math.min(Math.max(left,0),w); tax+=slice*r; left-=slice; if(left<=0) break; }
  return tax;
}
document.getElementById('go').onclick=function(){
  let inc=+document.getElementById('inc').value;
  if(document.getElementById('mode').value==='monthly') inc*=12;
  const out=document.getElementById('out');
  if(!(inc>=0)){ out.textContent='Enter a non-negative amount.'; return; }
  const tax=egyptTax(inc);
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('mTax').textContent=fmt(tax/12);
  document.getElementById('net').textContent=fmt(inc-tax);
  document.getElementById('eff').textContent=(inc?(tax/inc*100):0).toFixed(2)+'%';
  out.textContent='Social insurance (employee/employer) and personal exemptions are not modelled. Confirm payroll with your HR / ETA.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/ghana-paye-calculator.html",
      file: "ghana-paye-calculator.html",
      category: "calculators",
      title: "Ghana PAYE Calculator — GRA Income Tax (GHS)",
      desc: "Estimate Ghana PAYE from monthly taxable income using GRA progressive bands. Free Ghana salary tax calculator.",
      card: "Ghana PAYE",
      cardDesc: "GRA monthly tax bands.",
      body: `<h1>Ghana PAYE calculator</h1>
<p class="prose" style="font-size:0.9rem">Illustrative <strong>monthly</strong> GRA PAYE bands on taxable pay. SSNIT and other deductions should be applied before this step—confirm live GRA notices.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Input</label>
<select id="mode"><option value="monthly" selected>Monthly taxable (GHS)</option><option value="annual">Annual taxable (GHS)</option></select>
<label for="inc">Amount (GHS)</label><input id="inc" type="number" min="0" value="5000" />
<button type="button" class="primary" id="go">Calculate PAYE</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="mTax">—</strong>Monthly PAYE</div>
<div class="stat"><strong id="tax">—</strong>Annual PAYE</div>
<div class="stat"><strong id="net">—</strong>Net monthly</div>
<div class="stat"><strong id="eff">—</strong>Effective rate</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'GHS '+Math.round(n).toLocaleString('en-GH'); }
function ghanaMonthly(m){
  // GRA monthly bands from 1 September 2026 (Act 1178)
  const bands=[[588,0],[80,0.05],[100,0.10],[2900,0.175],[16000,0.25],[30332,0.30],[Infinity,0.35]];
  let left=m, tax=0;
  for(const [w,r] of bands){ const slice=Math.min(Math.max(left,0),w); tax+=slice*r; left-=slice; if(left<=0) break; }
  return tax;
}
document.getElementById('go').onclick=function(){
  let inc=+document.getElementById('inc').value;
  const annual=document.getElementById('mode').value==='annual';
  const monthly=annual?inc/12:inc;
  const out=document.getElementById('out');
  if(!(inc>=0)){ out.textContent='Enter a non-negative amount.'; return; }
  const mTax=ghanaMonthly(monthly);
  document.getElementById('mTax').textContent=fmt(mTax);
  document.getElementById('tax').textContent=fmt(mTax*12);
  document.getElementById('net').textContent=fmt(monthly-mTax);
  document.getElementById('eff').textContent=(monthly?(mTax/monthly*100):0).toFixed(2)+'%';
  out.textContent='SSNIT (employee ~5.5% of basic) and tax reliefs are not deducted here. Confirm with GRA / your payroll provider.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/nigeria-corporate-tax-calculator.html",
      file: "nigeria-corporate-tax-calculator.html",
      category: "calculators",
      title: "Nigeria Corporate Tax Calculator — CIT & Development Levy",
      desc: "Estimate Nigeria companies income tax (0%/30%) plus 4% development levy on taxable profit. Free Nigeria CIT calculator.",
      card: "Nigeria CIT",
      cardDesc: "CIT + development levy.",
      body: `<h1>Nigeria corporate tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Illustration under common Nigeria Tax Act 2025 framing: <strong>small companies</strong> (turnover ≤ ₦100m and assets ≤ ₦250m, excluding some professional services) at <strong>0% CIT</strong>; otherwise <strong>30% CIT</strong> plus <strong>4% development levy</strong> on taxable profit. Not FIRS advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="turnover">Annual turnover (₦)</label><input id="turnover" type="number" min="0" value="250000000" />
<label for="assets">Total fixed assets (₦)</label><input id="assets" type="number" min="0" value="100000000" />
<label for="profit">Taxable profit (₦)</label><input id="profit" type="number" min="0" value="40000000" />
<label for="pro"><input type="checkbox" id="pro" /> Professional services company (may not qualify as small)</label>
<button type="button" class="primary" id="go">Estimate CIT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tier">—</strong>Company tier</div>
<div class="stat"><strong id="cit">—</strong>CIT</div>
<div class="stat"><strong id="levy">—</strong>Development levy</div>
<div class="stat"><strong id="total">—</strong>Total</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₦'+Math.round(n).toLocaleString('en-NG'); }
document.getElementById('go').onclick=function(){
  const t=+document.getElementById('turnover').value;
  const a=+document.getElementById('assets').value;
  const p=+document.getElementById('profit').value;
  const pro=document.getElementById('pro').checked;
  const out=document.getElementById('out');
  if(!(p>=0)){ out.textContent='Enter taxable profit.'; return; }
  const small=!pro && t<=100000000 && a<=250000000;
  const cit=small?0:p*0.30;
  const levy=small?0:p*0.04;
  document.getElementById('tier').textContent=small?'Small (0% CIT)':'Standard';
  document.getElementById('cit').textContent=fmt(cit);
  document.getElementById('levy').textContent=fmt(levy);
  document.getElementById('total').textContent=fmt(cit+levy);
  out.textContent='Minimum effective tax for large groups and capital allowances are not modelled. Confirm with FIRS.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/kenya-corporate-tax-calculator.html",
      file: "kenya-corporate-tax-calculator.html",
      category: "calculators",
      title: "Kenya Corporate Tax Calculator — 30% CIT (KES)",
      desc: "Estimate Kenya resident company income tax at 30% of taxable profit. Free KRA corporate tax calculator.",
      card: "Kenya corporate tax",
      cardDesc: "30% CIT estimate.",
      body: `<h1>Kenya corporate tax calculator</h1>
<p class="prose" style="font-size:0.9rem">Resident companies generally pay <strong>30%</strong> corporation tax on taxable profit. Installments and minimum tax are not fully modelled—confirm with KRA.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="profit">Taxable profit (KES)</label><input id="profit" type="number" min="0" value="5000000" />
<label for="rate">CIT rate (%)</label><input id="rate" type="number" min="0" step="0.1" value="30" />
<button type="button" class="primary" id="go">Estimate CIT</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="tax">—</strong>Corporate tax</div>
<div class="stat"><strong id="q">—</strong>Quarterly ≈</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'KES '+Math.round(n).toLocaleString('en-KE'); }
document.getElementById('go').onclick=function(){
  const p=+document.getElementById('profit').value;
  const r=(+document.getElementById('rate').value)/100;
  const out=document.getElementById('out');
  if(!(p>=0)||!(r>=0)){ out.textContent='Enter profit and rate.'; return; }
  const tax=p*r;
  document.getElementById('tax').textContent=fmt(tax);
  document.getElementById('q').textContent=fmt(tax/4);
  out.textContent='Export-processing / preferential rates and turnover tax for small businesses may differ. Not KRA advice.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/uif-calculator.html",
      file: "uif-calculator.html",
      category: "calculators",
      title: "UIF Calculator South Africa — Employee & Employer 1%",
      desc: "Estimate South Africa UIF contributions at 1% employee + 1% employer on remuneration (with monthly cap). Free UIF calculator.",
      card: "UIF calculator",
      cardDesc: "SA UIF 1% + 1%.",
      body: `<h1>UIF calculator (South Africa)</h1>
<p class="prose" style="font-size:0.9rem">Unemployment Insurance Fund: typically <strong>1% employee + 1% employer</strong> of remuneration, subject to a monthly earnings ceiling (editable). Confirm the live SARS / Department of Employment ceiling.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="pay">Monthly remuneration (R)</label><input id="pay" type="number" min="0" value="25000" />
<label for="cap">Monthly UIF earnings ceiling (R)</label><input id="cap" type="number" min="0" value="17712" />
<button type="button" class="primary" id="go">Calculate UIF</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="base">—</strong>UIF base</div>
<div class="stat"><strong id="emp">—</strong>Employee 1%</div>
<div class="stat"><strong id="er">—</strong>Employer 1%</div>
<div class="stat"><strong id="total">—</strong>Total UIF</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'R'+n.toLocaleString('en-ZA',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const pay=+document.getElementById('pay').value;
  const cap=+document.getElementById('cap').value;
  const out=document.getElementById('out');
  if(!(pay>=0)||!(cap>0)){ out.textContent='Enter pay and a positive ceiling.'; return; }
  const base=Math.min(pay,cap);
  const emp=base*0.01;
  const er=base*0.01;
  document.getElementById('base').textContent=fmt(base);
  document.getElementById('emp').textContent=fmt(emp);
  document.getElementById('er').textContent=fmt(er);
  document.getElementById('total').textContent=fmt(emp+er);
  out.textContent='Ceiling updates periodically—edit the field when SARS publishes a new amount. Some earners are excluded from UIF.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/uae-salary-calculator.html",
      file: "uae-salary-calculator.html",
      category: "calculators",
      title: "UAE Salary Calculator — Basic + Allowances (AED)",
      desc: "Break down UAE / Dubai package: basic, housing, transport and other allowances with annual total. Free UAE salary calculator (no income tax).",
      card: "UAE salary calculator",
      cardDesc: "Basic + allowances package.",
      body: `<h1>UAE / Dubai salary calculator</h1>
<p class="prose" style="font-size:0.9rem">UAE generally has <strong>no personal income tax</strong> on employment. Split your package into basic (used for gratuity) and allowances. Pair with the <a href="/uae-gratuity-calculator/">UAE gratuity calculator</a>.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="basic">Basic salary (AED / month)</label><input id="basic" type="number" min="0" value="8000" />
<label for="housing">Housing allowance</label><input id="housing" type="number" min="0" value="4000" />
<label for="transport">Transport allowance</label><input id="transport" type="number" min="0" value="1000" />
<label for="other">Other allowances</label><input id="other" type="number" min="0" value="500" />
<button type="button" class="primary" id="go">Calculate package</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="monthly">—</strong>Monthly total</div>
<div class="stat"><strong id="annual">—</strong>Annual total</div>
<div class="stat"><strong id="basicShare">—</strong>Basic share</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return 'AED '+n.toLocaleString('en-AE',{maximumFractionDigits:2}); }
document.getElementById('go').onclick=function(){
  const b=+document.getElementById('basic').value||0;
  const h=+document.getElementById('housing').value||0;
  const t=+document.getElementById('transport').value||0;
  const o=+document.getElementById('other').value||0;
  const out=document.getElementById('out');
  const m=b+h+t+o;
  document.getElementById('monthly').textContent=fmt(m);
  document.getElementById('annual').textContent=fmt(m*12);
  document.getElementById('basicShare').textContent=m?(b/m*100).toFixed(1)+'%':'—';
  out.textContent='Gratuity usually uses basic only. Free-zone benefits, school fees, and end-of-service are separate.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
