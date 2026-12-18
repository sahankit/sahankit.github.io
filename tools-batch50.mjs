/** Batch 50 — India SEO keyword tools: salary hike, 8th CPC estimate, GST interest/late fee. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch50Tools(ad) {
  return [
    {
      path: "/salary-hike-calculator.html",
      file: "salary-hike-calculator.html",
      category: "india",
      title: "Salary Hike Calculator India — Increment % to New CTC",
      desc: "Calculate new CTC and monthly increase from current salary and hike percent. Free India salary increment calculator—no signup.",
      card: "Salary hike calculator",
      cardDesc: "CTC after % increment.",
      body: `<h1>Salary hike calculator (India)</h1>
<p class="prose" style="font-size:0.9rem">Enter current CTC (or monthly salary) and the hike % from your appraisal letter. Illustration only—tax and deductions change take-home.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="mode">Input type</label>
<select id="mode"><option value="ctc" selected>Annual CTC (₹)</option><option value="monthly">Monthly gross (₹)</option></select>
<label for="current">Current amount (₹)</label><input id="current" type="number" min="0" value="1200000" />
<label for="hike">Hike (%)</label><input id="hike" type="number" step="0.1" min="0" value="12" />
<label for="abs">Or absolute raise (₹ / year) — optional</label><input id="abs" type="number" min="0" value="" placeholder="Leave blank to use %" />
<button type="button" class="primary" id="go">Calculate new salary</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="newAmt">—</strong>New annual CTC</div>
<div class="stat"><strong id="raise">—</strong>Annual raise</div>
<div class="stat"><strong id="pctOut">—</strong>Effective hike</div>
<div class="stat"><strong id="monthly">—</strong>New monthly (÷12)</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
document.getElementById('go').onclick=function(){
  const mode=document.getElementById('mode').value;
  let current=+document.getElementById('current').value;
  const hike=+document.getElementById('hike').value;
  const absRaw=document.getElementById('abs').value;
  const out=document.getElementById('out');
  if(!(current>0)){ out.textContent='Enter a positive current salary.'; return; }
  if(mode==='monthly') current*=12;
  let raise, pct;
  if(absRaw!=='' && Number.isFinite(+absRaw) && +absRaw>=0){
    raise=+absRaw;
    pct=current>0?(raise/current)*100:0;
  }else{
    if(!(hike>=0)){ out.textContent='Enter a hike % or an absolute raise.'; return; }
    pct=hike; raise=current*(hike/100);
  }
  const next=current+raise;
  document.getElementById('newAmt').textContent=fmt(next);
  document.getElementById('raise').textContent=fmt(raise);
  document.getElementById('pctOut').textContent=pct.toFixed(2)+'%';
  document.getElementById('monthly').textContent=fmt(next/12);
  out.textContent='From '+fmt(current)+'/year to '+fmt(next)+'/year (+'+fmt(raise)+'). Compare offers with the CTC to in-hand calculator.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/eighth-pay-commission-calculator.html",
      file: "eighth-pay-commission-calculator.html",
      category: "india",
      title: "8th Pay Commission Salary Calculator — Fitment Factor Estimate",
      desc: "Estimate revised basic and gross under 8th CPC scenarios. Enter current basic, DA, HRA and a fitment factor—illustration only; fitment not officially announced.",
      card: "8th Pay Commission",
      cardDesc: "Fitment scenario estimate.",
      body: `<h1>8th Pay Commission salary calculator</h1>
<p class="prose" style="font-size:0.9rem"><strong>Not official.</strong> The 8th CPC has not published a fitment factor. This tool multiplies current basic by a scenario factor, resets DA after revision (typical), and recalculates HRA. Use for planning only.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="basic">Current basic pay (₹ / month)</label><input id="basic" type="number" min="0" value="44900" />
<label for="da">Current DA (%)</label><input id="da" type="number" step="0.1" min="0" value="63" />
<label for="hra">Current HRA (%)</label>
<select id="hra"><option value="30">X city 30%</option><option value="20" selected>Y city 20%</option><option value="10">Z city 10%</option><option value="0">0% (optional)</option></select>
<label for="fit">Fitment factor (scenario)</label>
<select id="fit">
<option value="1.83" selected>1.83× (bank research base case, Dec 2026)</option>
<option value="2.00">2.00×</option>
<option value="2.28">2.28×</option>
<option value="2.57">2.57× (7th CPC, for reference)</option>
<option value="2.86">2.86×</option>
<option value="3.00">3.00×</option>
<option value="3.83">3.83× (staff side demand)</option>
</select>
<label for="newDa">DA after revision (%)</label><input id="newDa" type="number" step="0.1" min="0" value="0" />
<label for="newHra">HRA after revision (%)</label>
<select id="newHra"><option value="30">30%</option><option value="20" selected>20%</option><option value="10">10%</option><option value="0">0%</option></select>
<button type="button" class="primary" id="go">Estimate revised pay</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="curGross">—</strong>Current gross</div>
<div class="stat"><strong id="newBasic">—</strong>New basic</div>
<div class="stat"><strong id="newGross">—</strong>New gross</div>
<div class="stat"><strong id="delta">—</strong>Gross increase</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
document.getElementById('go').onclick=function(){
  const basic=+document.getElementById('basic').value;
  const da=+document.getElementById('da').value;
  const hra=+document.getElementById('hra').value;
  const fit=+document.getElementById('fit').value;
  const newDa=+document.getElementById('newDa').value;
  const newHra=+document.getElementById('newHra').value;
  const out=document.getElementById('out');
  if(!(basic>0)||!(fit>0)){ out.textContent='Enter a positive basic and fitment factor.'; return; }
  const curGross=basic*(1+da/100+hra/100);
  const nb=basic*fit;
  const ng=nb*(1+newDa/100+newHra/100);
  const d=ng-curGross;
  document.getElementById('curGross').textContent=fmt(curGross);
  document.getElementById('newBasic').textContent=fmt(nb);
  document.getElementById('newGross').textContent=fmt(ng);
  document.getElementById('delta').textContent=fmt(d)+' ('+(curGross?((d/curGross)*100):0).toFixed(1)+'%)';
  out.textContent='Scenario only. DA default '+da+'% reflects recent Cabinet updates for 7th CPC pay; confirm live rates and wait for the official 8th CPC report.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/gst-interest-late-fee-calculator.html",
      file: "gst-interest-late-fee-calculator.html",
      category: "india",
      title: "GST Interest & Late Fee Calculator India — GSTR-3B",
      desc: "Estimate GSTR-3B/GSTR-1 late fee (CGST+SGST) and Section 50 interest at 18% p.a. on cash tax paid late. Free India GST delay calculator.",
      card: "GST interest & late fee",
      cardDesc: "Late fee + 18% interest.",
      body: `<h1>GST interest & late fee calculator</h1>
<p class="prose" style="font-size:0.9rem">Estimates late fee under GST return delay rules and interest at <strong>18% p.a.</strong> on tax paid late in cash (Section 50 / Rule 88B illustration). Confirm with the GST portal—caps and notifications change.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="due">Due date</label><input id="due" type="date" />
<label for="filed">Filing / payment date</label><input id="filed" type="date" />
<label for="nil">Return type</label>
<select id="nil"><option value="0" selected>Taxable return (not nil)</option><option value="1">Nil return</option></select>
<label for="to">Aggregate turnover (previous FY)</label>
<select id="to">
<option value="1.5">Up to ₹1.5 crore</option>
<option value="5" selected>Above ₹1.5 cr up to ₹5 crore</option>
<option value="99">Above ₹5 crore</option>
</select>
<label for="cash">Tax paid late in cash (₹)</label><input id="cash" type="number" min="0" value="50000" />
<button type="button" class="primary" id="go">Calculate late fee & interest</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="days">—</strong>Days late</div>
<div class="stat"><strong id="fee">—</strong>Late fee (CGST+SGST)</div>
<div class="stat"><strong id="interest">—</strong>Interest @ 18%</div>
<div class="stat"><strong id="total">—</strong>Fee + interest</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
function ymd(d){ return d.toISOString().slice(0,10); }
(function initDates(){
  const today=new Date();
  const due=new Date(today.getFullYear(), today.getMonth(), 20);
  if(due>today) due.setMonth(due.getMonth()-1);
  document.getElementById('due').value=ymd(due);
  document.getElementById('filed').value=ymd(today);
})();
document.getElementById('go').onclick=function(){
  const due=new Date(document.getElementById('due').value+'T00:00:00');
  const filed=new Date(document.getElementById('filed').value+'T00:00:00');
  const isNil=document.getElementById('nil').value==='1';
  const to=+document.getElementById('to').value;
  const cash=Math.max(0,+document.getElementById('cash').value||0);
  const out=document.getElementById('out');
  if(isNaN(due)||isNaN(filed)){ out.textContent='Pick valid dates.'; return; }
  const ms=filed-due;
  const days=Math.max(0, Math.round(ms/86400000));
  const perDay=isNil?20:50; // CGST+SGST
  let cap;
  if(isNil) cap=500;
  else if(to<=1.5) cap=2000;
  else if(to<=5) cap=5000;
  else cap=10000;
  const fee=Math.min(days*perDay, cap);
  const interest=Math.round(cash*0.18*days/365);
  document.getElementById('days').textContent=String(days);
  document.getElementById('fee').textContent=fmt(fee);
  document.getElementById('interest').textContent=fmt(interest);
  document.getElementById('total').textContent=fmt(fee+interest);
  out.textContent=days===0
    ? 'Filed on or before the due date — no late fee or interest in this estimate.'
    : 'Late fee uses ₹'+(isNil?10:25)+' CGST + ₹'+(isNil?10:25)+' SGST per day (capped). Interest ≈ cash tax × 18% × days ÷ 365 (nearest rupee). ITC-settled tax is usually excluded from interest on a late return.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
