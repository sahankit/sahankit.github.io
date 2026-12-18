/** Batch 55 — India money tools: term cover, card EMI, LAP, PO MIS, KVP, crypto tax, stock average. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

/** Shared client helpers (plain JS string, no template placeholders inside). */
const inrHelpers = `function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
function fmt2(n){ return '₹'+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function lakhCr(n){ const a=Math.abs(n); if(a>=1e7) return '₹'+(n/1e7).toLocaleString('en-IN',{maximumFractionDigits:2})+' crore'; if(a>=1e5) return '₹'+(n/1e5).toLocaleString('en-IN',{maximumFractionDigits:2})+' lakh'; return fmt(n); }
function num(id){ const el=document.getElementById(id); const v=el.value.trim(); if(v==='') return NaN; return Number(v); }
function setText(id,t){ document.getElementById(id).textContent=t; }
function okNum(v){ return typeof v==='number' && isFinite(v); }`;

const tableStyle =
  'style="width:100%;border-collapse:collapse;font-size:0.85rem;margin-top:10px"';

export function batch55Tools(ad) {
  return [
    {
      path: "/term-insurance-calculator.html",
      file: "term-insurance-calculator.html",
      category: "india",
      title: "Term Insurance Calculator — How Much Cover Do I Need?",
      desc: "Find how much term insurance you need: Human Life Value, 10–15× income rule, loans and goals minus existing cover and savings. Free India calculator.",
      card: "Term insurance calculator",
      cardDesc: "Life cover you need (HLV).",
      body: `<h1>Term insurance calculator: how much cover do I need?</h1>
<p class="prose" style="font-size:0.9rem">Estimates the life cover your family would need if your income stopped today. It uses the <strong>Human Life Value (HLV)</strong> method: the present value of the money you would have spent on your family until retirement. It then adds loans and big goals, subtracts the cover and savings you already have, and checks the answer against the <strong>10–15× income</strong> rule of thumb.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="age">Your age (years)</label><input id="age" type="number" min="18" max="65" value="30" />
<label for="ret">Retirement age</label><input id="ret" type="number" min="40" max="75" value="60" />
<label for="income">Your annual income (₹)</label><input id="income" type="number" min="0" step="10000" value="1200000" />
<label for="expMode">Family expenses entered as</label>
<select id="expMode"><option value="amt" selected>₹ per year</option><option value="pct">% of your income</option></select>
<label for="exp">Family’s annual expenses paid from your income</label><input id="exp" type="number" min="0" step="1000" value="600000" />
<label for="growth">Expected yearly growth in those expenses / income (%)</label><input id="growth" type="number" min="0" max="20" step="0.5" value="5" />
<label for="disc">Discount rate — return the payout could earn (%)</label><input id="disc" type="number" min="0" max="20" step="0.5" value="6" />
<label for="loans">Outstanding loans (home, car, personal) (₹)</label><input id="loans" type="number" min="0" step="10000" value="3000000" />
<label for="goals">Future goals in today’s money — children’s education, marriage (₹)</label><input id="goals" type="number" min="0" step="10000" value="2500000" />
<label for="cover">Existing life cover — term + employer group cover (₹)</label><input id="cover" type="number" min="0" step="100000" value="5000000" />
<label for="assets">Savings and investments the family could use (₹)</label><input id="assets" type="number" min="0" step="10000" value="1000000" />
<button type="button" class="primary" id="go">Calculate cover needed</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="hlv">—</strong>Human Life Value</div>
<div class="stat"><strong id="needs">—</strong>Total needs (HLV + loans + goals)</div>
<div class="stat"><strong id="gap">—</strong>Gap after cover &amp; savings</div>
<div class="stat"><strong id="rec">—</strong>Recommended new cover</div>
<div class="stat"><strong id="mult">—</strong>10–15× income + loans</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${inrHelpers}
function clearT(){ ['hlv','needs','gap','rec','mult'].forEach(function(i){ setText(i,'—'); }); }
document.getElementById('expMode').onchange=function(){
  const e=document.getElementById('exp');
  if(this.value==='pct' && Number(e.value)>100) e.value='50';
  if(this.value==='amt' && Number(e.value)<=100) e.value=String(Math.round((Number(document.getElementById('income').value)||0)*0.5));
};
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  const age=num('age'), ret=num('ret'), inc=num('income'), mode=document.getElementById('expMode').value;
  const expIn=num('exp'), g=num('growth')/100, d=num('disc')/100;
  const loans=num('loans')||0, goals=num('goals')||0, cover=num('cover')||0, assets=num('assets')||0;
  if(!(age>=18 && age<=65)){ clearT(); out.textContent='Enter an age between 18 and 65.'; return; }
  if(!(ret>age && ret<=75)){ clearT(); out.textContent='Retirement age must be above your current age (and at most 75).'; return; }
  if(!(inc>0)){ clearT(); out.textContent='Enter your annual income.'; return; }
  if(!(expIn>=0) || (mode==='pct' && expIn>100)){ clearT(); out.textContent=mode==='pct'?'Enter a percentage between 0 and 100.':'Enter the family’s annual expenses.'; return; }
  if(!(g>=0 && g<=0.2) || !(d>=0 && d<=0.2)){ clearT(); out.textContent='Growth and discount rates must be between 0% and 20%.'; return; }
  if(!(loans>=0 && goals>=0 && cover>=0 && assets>=0)){ clearT(); out.textContent='Loans, goals, cover and savings cannot be negative.'; return; }
  const C=mode==='pct'?inc*expIn/100:expIn;
  const n=Math.round(ret-age);
  let hlv;
  if(Math.abs(d-g)<1e-9) hlv=C*n/(1+d);
  else hlv=C*(1-Math.pow((1+g)/(1+d),n))/(d-g);
  const needs=hlv+loans+goals;
  const gap=needs-cover-assets;
  const rec=gap>0?Math.ceil(gap/2500000)*2500000:0;
  setText('hlv',lakhCr(hlv));
  setText('needs',lakhCr(needs));
  setText('gap',gap>0?lakhCr(gap):'No gap');
  setText('rec',rec>0?lakhCr(rec):'None needed');
  setText('mult',lakhCr(inc*10+loans)+' – '+lakhCr(inc*15+loans));
  out.textContent='Your family relies on about '+fmt(C)+' a year from you for '+n+' more working years. Recommended cover is rounded up to the next ₹25 lakh'+(rec>0?' — choose a policy term that runs at least to age '+ret+'.':'; your current cover and savings already meet the estimated need. Review it after a new loan, marriage or child.');
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/credit-card-emi-calculator.html",
      file: "credit-card-emi-calculator.html",
      category: "india",
      title: "Credit Card EMI Calculator — Interest, GST & Fee",
      desc: "Convert a credit card purchase to EMI: monthly EMI, total interest, 18% GST on interest and processing fee, and the true extra cost. Free India calculator.",
      card: "Credit card EMI",
      cardDesc: "EMI + GST + fee cost.",
      body: `<h1>Credit card EMI calculator</h1>
<p class="prose" style="font-size:0.9rem">Card issuers convert a purchase into EMIs at a monthly reducing-balance rate, add <strong>18% GST on every month’s interest</strong>, and usually charge a one-time <strong>processing fee</strong> (also with 18% GST). This calculator shows the EMI and what the conversion really costs. For a zero-interest offer, use the <a href="/credit-card-no-cost-emi-calculator/">no-cost EMI calculator</a>.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="amt">Purchase amount to convert (₹)</label><input id="amt" type="number" min="500" step="500" value="50000" />
<label for="rate">Annual interest rate (%)</label><input id="rate" type="number" min="0" max="48" step="0.1" value="16" />
<label for="tenure">Tenure</label>
<select id="tenure"><option value="3">3 months</option><option value="6" selected>6 months</option><option value="9">9 months</option><option value="12">12 months</option><option value="18">18 months</option><option value="24">24 months</option></select>
<label for="feeType">Processing fee type</label>
<select id="feeType"><option value="pct" selected>% of amount</option><option value="flat">Flat ₹ amount</option><option value="none">No processing fee</option></select>
<label for="fee">Processing fee (% or ₹)</label><input id="fee" type="number" min="0" step="0.1" value="1" />
<label for="gst">GST on interest and fee (%)</label><input id="gst" type="number" min="0" max="28" step="1" value="18" />
<button type="button" class="primary" id="go">Calculate EMI</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="emi">—</strong>Monthly EMI (before GST)</div>
<div class="stat"><strong id="int">—</strong>Total interest</div>
<div class="stat"><strong id="gstInt">—</strong>GST on interest</div>
<div class="stat"><strong id="feeOut">—</strong>Processing fee + GST</div>
<div class="stat"><strong id="extra">—</strong>Total extra cost</div>
<div class="stat"><strong id="pct">—</strong>Extra cost % of purchase</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
<div id="sched" style="overflow-x:auto"></div>
</div>
<script>
${inrHelpers}
function clearT(){ ['emi','int','gstInt','feeOut','extra','pct'].forEach(function(i){ setText(i,'—'); }); document.getElementById('sched').innerHTML=''; }
document.getElementById('feeType').onchange=function(){
  const f=document.getElementById('fee');
  if(this.value==='flat' && Number(f.value)<=5) f.value='199';
  if(this.value==='pct' && Number(f.value)>5) f.value='1';
  if(this.value==='none') f.value='0';
};
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  const P=num('amt'), rate=num('rate'), n=Number(document.getElementById('tenure').value);
  const ft=document.getElementById('feeType').value, feeIn=ft==='none'?0:num('fee'), gst=num('gst')/100;
  if(!(P>0)){ clearT(); out.textContent='Enter the purchase amount.'; return; }
  if(!(rate>=0 && rate<=48)){ clearT(); out.textContent='Enter an interest rate between 0% and 48% a year.'; return; }
  if(!(feeIn>=0) || (ft==='pct' && feeIn>10)){ clearT(); out.textContent='Enter a valid processing fee (0–10% or a ₹ amount).'; return; }
  if(!(gst>=0 && gst<=0.28)){ clearT(); out.textContent='Enter GST between 0% and 28%.'; return; }
  const r=rate/1200;
  const emi=r>0?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n;
  let bal=P, ti=0, tg=0, rows='';
  for(let m=1;m<=n;m++){
    const i=bal*r, pr=emi-i, g=i*gst;
    bal=Math.max(0,bal-pr); ti+=i; tg+=g;
    rows+='<tr><td>'+m+'</td><td>'+fmt2(emi)+'</td><td>'+fmt2(i)+'</td><td>'+fmt2(g)+'</td><td>'+fmt2(emi+g)+'</td><td>'+fmt2(bal)+'</td></tr>';
  }
  const fee=ft==='pct'?P*feeIn/100:feeIn;
  const feeG=fee*gst;
  const extra=ti+tg+fee+feeG;
  setText('emi',fmt2(emi));
  setText('int',fmt2(ti));
  setText('gstInt',fmt2(tg));
  setText('feeOut',fmt2(fee+feeG));
  setText('extra',fmt2(extra));
  setText('pct',(extra/P*100).toFixed(2)+'%');
  out.textContent='You repay '+fmt2(P+extra)+' in total for a '+fmt(P)+' purchase over '+n+' months. The card statement shows the EMI plus that month’s GST, so the first bill is about '+fmt2(emi+(P*r*gst))+'; the fee and its GST usually appear on the first statement.';
  document.getElementById('sched').innerHTML='<table ${tableStyle}><thead><tr><th>Month</th><th>EMI</th><th>Interest</th><th>GST</th><th>Billed</th><th>Balance</th></tr></thead><tbody>'+rows+'</tbody></table>';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/loan-against-property-calculator.html",
      file: "loan-against-property-calculator.html",
      category: "india",
      title: "Loan Against Property Calculator — LAP EMI & Eligibility",
      desc: "Loan against property EMI and eligibility: max loan by LTV (50–70% of property value) and by income (FOIR), total interest and EMI. Free LAP calculator.",
      card: "Loan against property",
      cardDesc: "LAP EMI + LTV eligibility.",
      body: `<h1>Loan against property (LAP) calculator</h1>
<p class="prose" style="font-size:0.9rem">A loan against property is limited twice: by the <strong>loan-to-value (LTV)</strong> ratio the lender allows on your property (typically <strong>50–70%</strong> of market value) and by your <strong>income</strong> — lenders cap all EMIs at a share of monthly income called FOIR (often 50–60%). The smaller of the two is what you can usually borrow.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="pv">Market value of the property (₹)</label><input id="pv" type="number" min="0" step="100000" value="10000000" />
<label for="ltv">Loan-to-value allowed (%)</label><input id="ltv" type="number" min="1" max="90" step="1" value="60" />
<label for="req">Loan amount you want (₹)</label><input id="req" type="number" min="0" step="100000" value="5000000" />
<label for="rate">Interest rate (% a year)</label><input id="rate" type="number" min="0" max="30" step="0.05" value="9.5" />
<label for="yrs">Tenure (years, up to 15)</label><input id="yrs" type="number" min="1" max="15" step="1" value="10" />
<label for="inc">Net monthly income (₹)</label><input id="inc" type="number" min="0" step="1000" value="150000" />
<label for="emis">Existing EMIs per month (₹)</label><input id="emis" type="number" min="0" step="500" value="0" />
<label for="foir">FOIR — share of income lenders allow for all EMIs (%)</label><input id="foir" type="number" min="10" max="80" step="5" value="50" />
<button type="button" class="primary" id="go">Calculate LAP</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="ltvCap">—</strong>Max loan by LTV</div>
<div class="stat"><strong id="incCap">—</strong>Max loan by income</div>
<div class="stat"><strong id="elig">—</strong>Likely eligible loan</div>
<div class="stat"><strong id="emi">—</strong>EMI on loan considered</div>
<div class="stat"><strong id="ti">—</strong>Total interest</div>
<div class="stat"><strong id="tp">—</strong>Total repayment</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${inrHelpers}
function clearT(){ ['ltvCap','incCap','elig','emi','ti','tp'].forEach(function(i){ setText(i,'—'); }); }
function emiOf(P,r,n){ return r>0?P*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):P/n; }
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  const pv=num('pv'), ltv=num('ltv'), req=num('req'), rate=num('rate'), yrs=num('yrs'), inc=num('inc'), ex=num('emis')||0, foir=num('foir');
  if(!(pv>0)){ clearT(); out.textContent='Enter the property’s market value.'; return; }
  if(!(ltv>0 && ltv<=90)){ clearT(); out.textContent='Enter an LTV between 1% and 90% (most lenders allow 50–70% for LAP).'; return; }
  if(!(req>0)){ clearT(); out.textContent='Enter the loan amount you want.'; return; }
  if(!(rate>=0 && rate<=30)){ clearT(); out.textContent='Enter an interest rate between 0% and 30%.'; return; }
  if(!(yrs>=1 && yrs<=15)){ clearT(); out.textContent='Enter a tenure between 1 and 15 years.'; return; }
  if(!(inc>=0) || !(ex>=0) || !(foir>=10 && foir<=80)){ clearT(); out.textContent='Enter income, existing EMIs and a FOIR between 10% and 80%.'; return; }
  const r=rate/1200, n=Math.round(yrs*12);
  const ltvCap=pv*ltv/100;
  const loan=Math.min(req,ltvCap);
  const emi=emiOf(loan,r,n);
  const maxEmi=inc*foir/100-ex;
  const factor=emiOf(1,r,n);
  const incCap=maxEmi>0?maxEmi/factor:0;
  const elig=Math.min(ltvCap,incCap);
  setText('ltvCap',lakhCr(ltvCap));
  setText('incCap',lakhCr(incCap));
  setText('elig',lakhCr(elig));
  setText('emi',fmt(emi));
  setText('ti',lakhCr(emi*n-loan));
  setText('tp',lakhCr(emi*n));
  let msg='EMI shown is for '+lakhCr(loan)+(req>ltvCap?' — your request was capped at '+ltv+'% of the property value.':'.');
  if(maxEmi<=0) msg+=' Your existing EMIs already use the full '+foir+'% FOIR limit, so a lender is unlikely to approve more credit.';
  else if(emi>maxEmi) msg+=' This EMI ('+fmt(emi)+') is above the '+fmt(maxEmi)+' your income supports at '+foir+'% FOIR — choose a longer tenure, a smaller loan or add a co-applicant.';
  else msg+=' This EMI fits within the '+fmt(maxEmi)+' a month your income supports at '+foir+'% FOIR.';
  out.textContent=msg;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/post-office-mis-calculator.html",
      file: "post-office-mis-calculator.html",
      category: "india",
      title: "Post Office MIS Calculator — Monthly Income Scheme 2026",
      desc: "Post Office Monthly Income Scheme calculator: monthly interest on up to ₹9 lakh (single) or ₹15 lakh (joint), 5-year total and early-closure penalty.",
      card: "Post Office MIS",
      cardDesc: "Monthly income on deposit.",
      body: `<h1>Post Office MIS calculator (Monthly Income Scheme)</h1>
<p class="prose" style="font-size:0.9rem">The Post Office Monthly Income Scheme (POMIS) takes a one-time deposit for <strong>5 years</strong> and pays interest <strong>every month</strong>; the deposit comes back in full at maturity. Limits: minimum ₹1,000 in multiples of ₹1,000, maximum <strong>₹9 lakh</strong> in a single account and <strong>₹15 lakh</strong> in a joint account.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="type">Account type</label>
<select id="type"><option value="single" selected>Single (max ₹9 lakh)</option><option value="joint">Joint, up to 3 adults (max ₹15 lakh)</option></select>
<label for="dep">Deposit amount (₹)</label><input id="dep" type="number" min="1000" step="1000" value="900000" />
<label for="rate">Interest rate for the current quarter (% a year) — check India Post; 7.4% has applied since April 2023</label><input id="rate" type="number" min="0" max="15" step="0.1" value="7.4" />
<label for="hold">Months you keep the account (12–60; 60 = full term)</label><input id="hold" type="number" min="12" max="60" step="1" value="60" />
<button type="button" class="primary" id="go">Calculate monthly income</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="mon">—</strong>Monthly interest</div>
<div class="stat"><strong id="ann">—</strong>Interest per year</div>
<div class="stat"><strong id="tot">—</strong>Interest while held</div>
<div class="stat"><strong id="pen">—</strong>Early-closure deduction</div>
<div class="stat"><strong id="back">—</strong>Deposit returned</div>
<div class="stat"><strong id="all">—</strong>Total received</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${inrHelpers}
function clearT(){ ['mon','ann','tot','pen','back','all'].forEach(function(i){ setText(i,'—'); }); }
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  const joint=document.getElementById('type').value==='joint';
  const dep=num('dep'), rate=num('rate'), hold=num('hold');
  const max=joint?1500000:900000;
  if(!(dep>=1000)){ clearT(); out.textContent='Minimum deposit is ₹1,000.'; return; }
  if(dep%1000!==0){ clearT(); out.textContent='Deposits must be in multiples of ₹1,000.'; return; }
  if(dep>max){ clearT(); out.textContent='Maximum for a '+(joint?'joint':'single')+' account is '+fmt(max)+'.'; return; }
  if(!(rate>0 && rate<=15)){ clearT(); out.textContent='Enter the interest rate (for example 7.4).'; return; }
  if(!(hold>=0 && hold<=60) || Math.round(hold)!==hold){ clearT(); out.textContent='Enter whole months between 12 and 60.'; return; }
  if(hold<12){ clearT(); out.textContent='An MIS account cannot be closed before 1 year from the date of deposit.'; return; }
  const mon=dep*rate/1200;
  const tot=mon*hold;
  const penPct=hold>=60?0:(hold<36?2:1);
  const pen=dep*penPct/100;
  setText('mon',fmt2(mon));
  setText('ann',fmt(mon*12));
  setText('tot',fmt(tot));
  setText('pen',pen?fmt(pen)+' ('+penPct+'%)':'None');
  setText('back',fmt(dep-pen));
  setText('all',fmt(tot+dep-pen));
  out.textContent=(hold>=60?'At maturity after 5 years you get your '+fmt(dep)+' back after receiving '+fmt(tot)+' as monthly interest.':'Closing after '+hold+' months deducts '+penPct+'% of the deposit ('+(penPct===2?'between 1 and 3 years':'after 3 years but before 5')+').')+' Interest is fully taxable at your slab rate; the post office does not deduct TDS on MIS interest, so declare it in your return.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/kvp-calculator.html",
      file: "kvp-calculator.html",
      category: "india",
      title: "KVP Calculator — Kisan Vikas Patra Maturity 2026",
      desc: "Kisan Vikas Patra calculator: money doubles in 115 months at 7.5% compounded yearly. See maturity value, year-by-year growth and value after 2.5 years.",
      card: "KVP calculator",
      cardDesc: "Doubles in 115 months.",
      body: `<h1>KVP calculator (Kisan Vikas Patra)</h1>
<p class="prose" style="font-size:0.9rem">Kisan Vikas Patra is a post-office savings certificate that <strong>doubles your money</strong>. At 7.5% a year compounded annually the doubling period is <strong>115 months</strong> (9 years 7 months). Minimum ₹1,000, in multiples of ₹100, with <strong>no upper limit</strong>. Change the rate to match the quarter you invest in — the doubling period changes with it.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="amt">Amount invested (₹)</label><input id="amt" type="number" min="1000" step="100" value="100000" />
<label for="rate">Interest rate (% a year, compounded annually)</label><input id="rate" type="number" min="1" max="15" step="0.1" value="7.5" />
<button type="button" class="primary" id="go">Calculate maturity</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="mat">—</strong>Maturity amount (2×)</div>
<div class="stat"><strong id="int">—</strong>Interest earned</div>
<div class="stat"><strong id="months">—</strong>Doubling period</div>
<div class="stat"><strong id="early">—</strong>Approx. value at 2.5 years</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
<div id="tbl" style="overflow-x:auto"></div>
</div>
<script>
${inrHelpers}
function clearT(){ ['mat','int','months','early'].forEach(function(i){ setText(i,'—'); }); document.getElementById('tbl').innerHTML=''; }
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  const A=num('amt'), rate=num('rate');
  if(!(A>=1000)){ clearT(); out.textContent='Minimum KVP investment is ₹1,000.'; return; }
  if(A%100!==0){ clearT(); out.textContent='KVP is bought in multiples of ₹100.'; return; }
  if(!(rate>=1 && rate<=15)){ clearT(); out.textContent='Enter an interest rate between 1% and 15%.'; return; }
  const r=rate/100;
  const yrs=Math.log(2)/Math.log(1+r);
  const months=Math.round(yrs*12);
  const mat=2*A;
  setText('mat',fmt(mat));
  setText('int',fmt(mat-A));
  setText('months',months+' months ('+Math.floor(months/12)+' y '+(months%12)+' m)');
  setText('early',fmt(A*Math.pow(1+r,2.5)));
  let rows='';
  for(let y=1;y*12<months;y++){
    const v=A*Math.pow(1+r,y);
    rows+='<tr><td>Year '+y+'</td><td>'+fmt(v)+'</td><td>'+fmt(v-A)+'</td></tr>';
  }
  rows+='<tr><td><strong>Maturity ('+months+' months)</strong></td><td><strong>'+fmt(mat)+'</strong></td><td><strong>'+fmt(mat-A)+'</strong></td></tr>';
  document.getElementById('tbl').innerHTML='<table ${tableStyle}><thead><tr><th>Time</th><th>Value</th><th>Interest so far</th></tr></thead><tbody>'+rows+'</tbody></table>';
  out.textContent='Doubling time from the rate = ln 2 ÷ ln(1 + '+rate+'%) = '+yrs.toFixed(2)+' years. Encashment is allowed after 2 years 6 months at the value in the post office’s published table (the 2.5-year figure here is an annual-compounding estimate). Interest is taxable — either each year on accrual or in full at maturity.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/crypto-tax-calculator.html",
      file: "crypto-tax-calculator.html",
      category: "india",
      title: "Crypto Tax Calculator India — 30% VDA Tax + 1% TDS",
      desc: "India crypto tax calculator: 30% tax plus 4% cess on gains from virtual digital assets, 1% TDS on sale value and why losses and fees can’t be deducted.",
      card: "Crypto tax India",
      cardDesc: "30% VDA tax + 1% TDS.",
      body: `<h1>Crypto tax calculator (India)</h1>
<p class="prose" style="font-size:0.9rem">Gains on crypto and other <strong>virtual digital assets (VDAs)</strong> are taxed at a flat <strong>30%</strong> plus 4% health and education cess — the regime introduced in Budget 2022. Only the <strong>cost of acquisition</strong> is deductible; exchange, gas and transfer fees are not, and a loss gives no tax benefit. A <strong>1% TDS</strong> is deducted on the sale value, which you adjust against the final tax.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="sale">Sale value — what you received (₹)</label><input id="sale" type="number" min="0" step="100" value="500000" />
<label for="cost">Cost of acquisition — what you paid (₹)</label><input id="cost" type="number" min="0" step="100" value="300000" />
<label for="fee">Exchange / transfer / gas fees (₹) — not deductible</label><input id="fee" type="number" min="0" step="10" value="2000" />
<label for="tdsOn">Was 1% TDS deducted on this sale?</label>
<select id="tdsOn"><option value="yes" selected>Yes — sale above the yearly threshold</option><option value="no">No</option></select>
<label for="ti">Your total income for the year, optional (₹) — for the surcharge note</label><input id="ti" type="number" min="0" step="10000" value="" placeholder="e.g. 1800000" />
<button type="button" class="primary" id="go">Calculate crypto tax</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="gain">—</strong>Taxable gain</div>
<div class="stat"><strong id="tax">—</strong>Tax at 30%</div>
<div class="stat"><strong id="cess">—</strong>Cess 4%</div>
<div class="stat"><strong id="total">—</strong>Total tax</div>
<div class="stat"><strong id="tds">—</strong>TDS deducted (1%)</div>
<div class="stat"><strong id="due">—</strong>Still payable after TDS</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${inrHelpers}
function clearT(){ ['gain','tax','cess','total','tds','due'].forEach(function(i){ setText(i,'—'); }); }
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  const sale=num('sale'), cost=num('cost'), fee=num('fee')||0, tdsOn=document.getElementById('tdsOn').value==='yes';
  const tiRaw=document.getElementById('ti').value.trim(), ti=tiRaw===''?0:Number(tiRaw);
  if(!(sale>=0)){ clearT(); out.textContent='Enter the sale value.'; return; }
  if(!(cost>=0)){ clearT(); out.textContent='Enter the cost of acquisition (0 if received free, for example an airdrop taxed earlier).'; return; }
  if(!(fee>=0)){ clearT(); out.textContent='Fees cannot be negative.'; return; }
  if(!(ti>=0)){ clearT(); out.textContent='Total income must be a positive number or left blank.'; return; }
  const g=sale-cost;
  const gain=Math.max(0,g);
  const tax=gain*0.30, cess=tax*0.04, total=tax+cess;
  const tds=tdsOn?sale*0.01:0;
  const due=total-tds;
  setText('gain',g<0?'Loss '+fmt(-g):fmt(gain));
  setText('tax',fmt(tax));
  setText('cess',fmt(cess));
  setText('total',fmt(total));
  setText('tds',fmt(tds));
  setText('due',due>=0?fmt(due):'Excess TDS '+fmt(-due));
  let msg;
  if(g<0) msg='Loss of '+fmt(-g)+': no tax on this transfer, but the loss cannot be set off against salary, other income or gains on other crypto, and cannot be carried forward.';
  else msg='Effective rate on the gain is 31.2% (30% + 4% cess). The '+fmt(fee)+' in fees is ignored — only the cost of acquisition is deductible.';
  if(tds>0) msg+=' The '+fmt(tds)+' TDS appears in your Form 26AS/AIS and is credited against your total tax when you file'+(due<0?'; the excess can be claimed as a refund.':'.');
  if(ti>5000000) msg+=' Your total income is above ₹50 lakh, so a surcharge may also apply on this tax — check with a tax professional (not computed here).';
  out.textContent=msg;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/stock-average-calculator.html",
      file: "stock-average-calculator.html",
      category: "calculators",
      title: "Stock Average Calculator — Average Down Share Price",
      desc: "Average share price across multiple buys, profit or loss at today’s price, and how many shares to buy to reach a target average. Free stock calculator.",
      card: "Stock average calculator",
      cardDesc: "Average buy price + target.",
      body: `<h1>Stock average calculator</h1>
<p class="prose" style="font-size:0.9rem">Find your <strong>average buy price</strong> after buying the same share at different prices (averaging down or up), see profit or loss at the current price, or work out <strong>how many shares to buy</strong> at today’s price to bring your average to a target. Works for shares, ETFs, mutual fund units and crypto.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">What do you want to calculate?</label>
<select id="mode"><option value="avg" selected>Average price of my purchases</option><option value="target">Shares to buy for a target average</option></select>
<label for="cur">Currency symbol</label>
<select id="cur"><option value="₹" selected>₹ Rupee</option><option value="$">$ Dollar</option><option value="€">€ Euro</option><option value="£">£ Pound</option></select>
<div id="avgBox">
<div id="rows"></div>
<button type="button" id="add" style="margin-top:10px">+ Add purchase</button>
<label for="cmp">Current market price, optional (for profit / loss)</label><input id="cmp" type="number" min="0" step="0.05" value="" placeholder="e.g. 450" />
</div>
<div id="tgtBox" hidden>
<label for="cq">Shares you hold now</label><input id="cq" type="number" min="1" step="1" value="100" />
<label for="ca">Your current average price</label><input id="ca" type="number" min="0" step="0.05" value="500" />
<label for="np">Price you can buy at now</label><input id="np" type="number" min="0" step="0.05" value="400" />
<label for="ta">Target average price</label><input id="ta" type="number" min="0" step="0.05" value="450" />
</div>
<button type="button" class="primary" id="go">Calculate</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="s1">—</strong><span id="l1">Total shares</span></div>
<div class="stat"><strong id="s2">—</strong><span id="l2">Total invested</span></div>
<div class="stat"><strong id="s3">—</strong><span id="l3">Average price</span></div>
<div class="stat"><strong id="s4">—</strong><span id="l4">Profit / loss</span></div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
${inrHelpers}
const MAXROWS=10;
function cur(){ return document.getElementById('cur').value; }
function money(n){ return cur()+n.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function qtyFmt(n){ return n.toLocaleString('en-IN',{maximumFractionDigits:4}); }
function rowCount(){ return document.querySelectorAll('#rows .buy-row').length; }
function renumber(){
  document.querySelectorAll('#rows .buy-row').forEach(function(row,i){
    const k=i+1, q=row.querySelector('.q'), p=row.querySelector('.p');
    q.id='q'+k; p.id='p'+k;
    row.querySelector('.ql').setAttribute('for','q'+k); row.querySelector('.ql').textContent='Buy '+k+' — quantity';
    row.querySelector('.pl').setAttribute('for','p'+k); row.querySelector('.pl').textContent='Buy '+k+' — price per share';
    row.querySelector('.rm').hidden=rowCount()<=1;
  });
  document.getElementById('add').disabled=rowCount()>=MAXROWS;
}
function addRow(q,p){
  if(rowCount()>=MAXROWS) return;
  const row=document.createElement('div');
  row.className='buy-row';
  row.style.cssText='display:grid;grid-template-columns:1fr 1fr auto;gap:8px;align-items:end;margin-top:6px';
  row.innerHTML='<div><label class="ql"></label><input class="q" type="number" min="0" step="1"></div><div><label class="pl"></label><input class="p" type="number" min="0" step="0.05"></div><button type="button" class="rm" aria-label="Remove purchase" style="min-height:46px">✕</button>';
  row.querySelector('.q').value=q; row.querySelector('.p').value=p;
  row.querySelector('.rm').onclick=function(){ row.remove(); renumber(); };
  document.getElementById('rows').appendChild(row);
  renumber();
}
(function initRows(){
  const sp=new URLSearchParams(location.search);
  addRow(sp.get('q1')||'100', sp.get('p1')||'500');
  addRow(sp.get('q2')||'50', sp.get('p2')||'400');
  for(let k=3;k<=MAXROWS;k++){ if(sp.has('q'+k)||sp.has('p'+k)) addRow(sp.get('q'+k)||'', sp.get('p'+k)||''); }
})();
document.getElementById('add').onclick=function(){ addRow('',''); };
function setLabels(a){ for(let i=0;i<4;i++) setText('l'+(i+1),a[i]); }
function clearT(){ ['s1','s2','s3','s4'].forEach(function(i){ setText(i,'—'); }); }
function syncMode(){
  const t=document.getElementById('mode').value==='target';
  document.getElementById('avgBox').hidden=t;
  document.getElementById('tgtBox').hidden=!t;
  setLabels(t?['Shares to buy','Money needed','New total shares','New average price']:['Total shares','Total invested','Average price','Profit / loss']);
  clearT(); setText('out','');
}
document.getElementById('mode').onchange=function(){ syncMode(); document.getElementById('go').click(); };
document.getElementById('go').onclick=function(){
  const out=document.getElementById('out');
  if(document.getElementById('mode').value==='target'){
    const cq=num('cq'), ca=num('ca'), np=num('np'), ta=num('ta');
    if(!(cq>0) || !(ca>0) || !(np>0) || !(ta>0)){ clearT(); out.textContent='Enter shares held, current average, buy price and target average (all above zero).'; return; }
    if(np===ca){ clearT(); out.textContent='Buying at your current average does not change it — pick a lower or higher buy price.'; return; }
    const lo=Math.min(np,ca), hi=Math.max(np,ca);
    if(!(ta>lo && ta<hi)){ clearT(); out.textContent='The target average must lie strictly between the new buy price ('+money(np)+') and your current average ('+money(ca)+'). Any other target cannot be reached by buying at '+money(np)+'.'; return; }
    const exact=cq*(ca-ta)/(ta-np);
    const buy=Math.ceil(exact-1e-9);
    const newQ=cq+buy, newAvg=(cq*ca+buy*np)/newQ;
    setText('s1',qtyFmt(buy));
    setText('s2',money(buy*np));
    setText('s3',qtyFmt(newQ));
    setText('s4',money(newAvg));
    out.textContent='Exact quantity = '+qtyFmt(cq)+' × ('+money(ca)+' − '+money(ta)+') ÷ ('+money(ta)+' − '+money(np)+') = '+exact.toLocaleString('en-IN',{maximumFractionDigits:2})+', rounded up to '+qtyFmt(buy)+' whole shares. Brokerage, STT and other charges are not included.';
  } else {
    let Q=0, C=0, used=0, bad=false;
    document.querySelectorAll('#rows .buy-row').forEach(function(row){
      const qs=row.querySelector('.q').value.trim(), ps=row.querySelector('.p').value.trim();
      if(qs==='' && ps==='') return;
      const q=Number(qs), p=Number(ps);
      if(!(q>0) || !(p>=0) || qs==='' || ps===''){ bad=true; return; }
      Q+=q; C+=q*p; used++;
    });
    if(bad){ clearT(); out.textContent='Each purchase needs a quantity above zero and a price (or leave both blank).'; return; }
    if(!used || !(Q>0)){ clearT(); out.textContent='Enter at least one purchase.'; return; }
    const avg=C/Q;
    setText('s1',qtyFmt(Q));
    setText('s2',money(C));
    setText('s3',money(avg));
    const cmpRaw=document.getElementById('cmp').value.trim(), cmp=Number(cmpRaw);
    if(cmpRaw!=='' && cmp>=0 && isFinite(cmp)){
      const pl=Q*cmp-C, plp=C>0?pl/C*100:0;
      setText('s4',(pl>=0?'+':'−')+money(Math.abs(pl))+' ('+(pl>=0?'+':'−')+Math.abs(plp).toFixed(2)+'%)');
      out.textContent='Average = total invested ÷ total shares = '+money(C)+' ÷ '+qtyFmt(Q)+'. At '+money(cmp)+' your holding is worth '+money(Q*cmp)+'. Break-even price is your average, '+money(avg)+', before brokerage and taxes.';
    } else {
      setText('s4','Add market price');
      out.textContent='Average = total invested ÷ total shares = '+money(C)+' ÷ '+qtyFmt(Q)+'. Enter the current market price to see unrealised profit or loss.';
    }
  }
  ${done}
};
document.getElementById('cur').onchange=function(){ document.getElementById('go').click(); };
syncMode();
document.getElementById('go').click();
</script>`,
    },
  ];
}
