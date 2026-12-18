/** Batch 57 — US "One Big Beautiful Bill" (OBBBA, 2025) Schedule 1-A deductions for tax year 2026:
 *  no tax on tips, no tax on overtime, enhanced $6,000 senior deduction.
 *
 *  Sources checked (December 2026):
 *  - 2026 brackets + standard deduction ($16,100 / $32,200 / $24,150; aged-or-blind add-on $1,650, $2,050 unmarried):
 *    Rev. Proc. 2025-32, sections 3.01 Tables 1–4 and 3.14 — https://www.irs.gov/pub/irs-drop/rp-25-32.pdf
 *  - Caps, MAGI phase-outs and rounding (divide excess by $1,000 and DROP any fraction, × $100; senior 6% of excess),
 *    W-2 box 12 codes TP (tips) and TT (overtime), senior born before Jan 2, 1962 for 2026:
 *    2026 Schedule 1-A — https://www.irs.gov/pub/irs-pdf/f1040s1a.pdf
 *  - Overview (2025–2028, SSN, joint filing, SSTB exclusion, premium-only overtime):
 *    https://www.irs.gov/newsroom/one-big-beautiful-bill-provisions-individuals-and-workers
 *    https://www.irs.gov/newsroom/schedule-1-a-additional-deductions-what-to-know-about-the-new-form
 *    https://www.irs.gov/newsroom/questions-and-answers-about-the-new-deduction-for-qualified-overtime-compensation
 */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

/* Shared in-page helpers (plain JS string — no backticks or template placeholders inside). */
const TAX26 = `
var BR26={
  single:[[12400,0.10],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[640600,0.35],[Infinity,0.37]],
  mfj:[[24800,0.10],[100800,0.12],[211400,0.22],[403550,0.24],[512450,0.32],[768700,0.35],[Infinity,0.37]],
  hoh:[[17700,0.10],[67450,0.12],[105700,0.22],[201750,0.24],[256200,0.32],[640600,0.35],[Infinity,0.37]],
  mfs:[[12400,0.10],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[384350,0.35],[Infinity,0.37]]
};
var STD26={single:16100,mfj:32200,hoh:24150,mfs:16100};
function tax26(t,st){
  var b=BR26[st]||BR26.single, tax=0, prev=0;
  if(!(t>0)) return 0;
  for(var i=0;i<b.length;i++){
    if(t<=prev) break;
    tax+=(Math.min(t,b[i][0])-prev)*b[i][1];
    prev=b[i][0];
  }
  return Math.round(tax*100)/100;
}
function margRate(t,st){
  var b=BR26[st]||BR26.single;
  for(var i=0;i<b.length;i++){ if(t<=b[i][0]) return b[i][1]; }
  return 0.37;
}
function usd(n){ if(!isFinite(n)) n=0; return '$'+Math.round(n).toLocaleString('en-US'); }
function num(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
function stepPhase(amount,magi,st){
  var thr=(st==='mfj')?300000:150000;
  var ex=magi-thr;
  if(ex<=0) return {ded:amount,cut:0};
  var cut=Math.floor(ex/1000)*100;
  return {ded:Math.max(0,amount-cut),cut:Math.min(amount,cut)};
}
`;

export function batch57Tools(ad) {
  return [
    {
      path: "/no-tax-on-tips-calculator.html",
      file: "no-tax-on-tips-calculator.html",
      category: "calculators",
      title: "No Tax on Tips Calculator 2026 — Tips Deduction & Savings",
      desc: "Estimate your 2026 no tax on tips deduction (up to $25,000) after the $150k/$300k MAGI phase-out, and the federal income tax it saves. Free calculator.",
      card: "No tax on tips",
      cardDesc: "Tips deduction & tax saved.",
      body: `<h1>No tax on tips calculator (2026 returns)</h1>
<p class="prose" style="font-size:0.9rem">Estimate the <strong>qualified tips deduction</strong> on Schedule 1-A (tax years 2025–2028): up to <strong>$25,000</strong> a return, cut by <strong>$100 for every full $1,000</strong> of MAGI over $150,000 ($300,000 married filing jointly). Federal income tax only — tips still owe Social Security and Medicare tax. Uses 2026 IRS brackets; an estimate, not tax advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="status">Filing status</label>
<select id="status"><option value="single">Single</option><option value="mfj">Married filing jointly</option><option value="hoh">Head of household</option><option value="mfs">Married filing separately</option></select>
<label for="magi">Modified AGI incl. tips ($ / year)</label><input id="magi" type="number" min="0" step="100" value="55000" />
<label for="tips">Qualified tips received in 2026 ($)</label><input id="tips" type="number" min="0" step="50" value="12000" />
<label for="work">How you earned the tips</label>
<select id="work"><option value="emp">Employee in a listed tipped occupation (W-2 box 12 code TP)</option><option value="se">Self-employed in a listed tipped occupation</option><option value="sstb">Specified service business (health, law, performing arts…)</option></select>
<label for="profit">Self-employed only: net profit of that business ($)</label><input id="profit" type="number" min="0" step="100" placeholder="leave blank if employee" />
<button type="button" class="primary" id="go">Calculate tips deduction</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="ded">—</strong>Tips deduction</div>
<div class="stat"><strong id="cut">—</strong>Phase-out reduction</div>
<div class="stat"><strong id="saved">—</strong>Federal tax saved</div>
<div class="stat"><strong id="taxw">—</strong>Tax with deduction</div>
<div class="stat"><strong id="eff">—</strong>Saved as % of tips</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
<table class="ref-table" style="margin-top:12px"><thead><tr><th scope="col">MAGI</th><th scope="col">Deduction</th><th scope="col">Tax saved</th></tr></thead><tbody id="ptable"></tbody></table>
</div>
<script>
${TAX26}
function tipsDed(tips,magi,st,work,profit){
  if(st==='mfs'||work==='sstb') return {ded:0,cut:0,capped:0};
  var c=Math.min(tips,25000);
  if(work==='se'&&profit>=0) c=Math.min(c,profit);
  var p=stepPhase(c,magi,st);
  return {ded:p.ded,cut:p.cut,capped:c};
}
document.getElementById('go').onclick=function(){
  var st=document.getElementById('status').value;
  var work=document.getElementById('work').value;
  var magi=num('magi'), tips=num('tips');
  var pr=document.getElementById('profit').value.trim();
  var profit=pr===''?-1:parseFloat(pr);
  var out=document.getElementById('out');
  if(!(magi>=0)||!(tips>=0)||(pr!==''&&!(profit>=0))){ out.textContent='Enter MAGI, tips and (if self-employed) net profit as positive numbers.'; return; }
  var r=tipsDed(tips,magi,st,work,profit);
  var base=Math.max(0,magi-STD26[st]);
  var t0=tax26(base,st), t1=tax26(Math.max(0,base-r.ded),st), saved=Math.max(0,t0-t1);
  document.getElementById('ded').textContent=usd(r.ded);
  document.getElementById('cut').textContent=usd(r.cut);
  document.getElementById('saved').textContent=usd(saved);
  document.getElementById('taxw').textContent=usd(t1);
  document.getElementById('eff').textContent=(tips>0?saved/tips*100:0).toFixed(1)+'%';
  var msg;
  if(st==='mfs') msg='Married couples must file jointly to claim the tips deduction, so it is $0 on a separate return.';
  else if(work==='sstb') msg='Tips earned in a specified service trade or business (or working for one) do not qualify — check the IRS instructions.';
  else msg='Taxable income falls from '+usd(base)+' to '+usd(Math.max(0,base-r.ded))+' (standard deduction '+usd(STD26[st])+'). Top bracket '+Math.round(margRate(base,st)*100)+'%. Without the deduction federal income tax is '+usd(t0)+'.'+(tips>25000?' Only $25,000 of tips can count.':'')+' Social Security and Medicare (7.65% for employees) are still due on all tips.';
  out.textContent=msg;
  var thr=(st==='mfj')?300000:150000, rows='';
  [thr-50000,thr,thr+25000,thr+50000,thr+100000,thr+150000,thr+250000].forEach(function(m){
    if(m<0) return;
    var d=tipsDed(tips,m,st,work,profit).ded, b=Math.max(0,m-STD26[st]);
    rows+='<tr><td>'+usd(m)+'</td><td>'+usd(d)+'</td><td>'+usd(tax26(b,st)-tax26(Math.max(0,b-d),st))+'</td></tr>';
  });
  document.getElementById('ptable').innerHTML=rows;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/no-tax-on-overtime-calculator.html",
      file: "no-tax-on-overtime-calculator.html",
      category: "calculators",
      title: "No Tax on Overtime Calculator 2026 — OT Deduction Estimate",
      desc: "Work out the deductible half of time-and-a-half overtime (cap $12,500 / $25,000 joint), the MAGI phase-out and your 2026 federal tax saved. Free tool.",
      card: "No tax on overtime",
      cardDesc: "Overtime premium deduction.",
      body: `<h1>No tax on overtime calculator (2026 returns)</h1>
<p class="prose" style="font-size:0.9rem">Only the <strong>premium half</strong> of FLSA-required time-and-a-half is deductible — not your whole overtime check. The deduction is capped at <strong>$12,500</strong> ($25,000 married filing jointly) and cut by $100 for every full $1,000 of MAGI over $150,000 ($300,000 joint). Federal income tax only; 2026 IRS brackets. An estimate, not tax advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="status">Filing status</label>
<select id="status"><option value="single">Single</option><option value="mfj">Married filing jointly</option><option value="hoh">Head of household</option><option value="mfs">Married filing separately</option></select>
<label for="magi">Modified AGI incl. overtime ($ / year)</label><input id="magi" type="number" min="0" step="100" value="70000" />
<label for="mode">How to enter overtime</label>
<select id="mode"><option value="hours">Overtime hours × hourly rate × weeks</option><option value="total">Total overtime pay (paid at 1.5×)</option><option value="premium">Premium amount already known (W-2 box 12 code TT)</option></select>
<label for="hrs">Overtime hours per week</label><input id="hrs" type="number" min="0" step="0.5" value="10" />
<label for="rate">Regular hourly rate ($)</label><input id="rate" type="number" min="0" step="0.25" value="30" />
<label for="weeks">Weeks with overtime</label><input id="weeks" type="number" min="0" max="53" step="1" value="50" />
<label for="total">Total overtime pay or premium amount ($ — used by the other two options)</label><input id="total" type="number" min="0" step="50" value="22500" />
<button type="button" class="primary" id="go">Calculate overtime deduction</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="otpay">—</strong>Overtime pay (1.5×)</div>
<div class="stat"><strong id="prem">—</strong>Qualified premium</div>
<div class="stat"><strong id="ded">—</strong>Overtime deduction</div>
<div class="stat"><strong id="saved">—</strong>Federal tax saved</div>
<div class="stat"><strong id="eff">—</strong>Saved as % of OT pay</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
<table class="ref-table" style="margin-top:12px"><thead><tr><th scope="col">MAGI</th><th scope="col">Deduction</th><th scope="col">Tax saved</th></tr></thead><tbody id="ptable"></tbody></table>
</div>
<script>
${TAX26}
function otDed(prem,magi,st){
  if(st==='mfs') return {ded:0,cut:0,capped:0};
  var c=Math.min(prem,st==='mfj'?25000:12500);
  var p=stepPhase(c,magi,st);
  return {ded:p.ded,cut:p.cut,capped:c};
}
document.getElementById('go').onclick=function(){
  var st=document.getElementById('status').value, mode=document.getElementById('mode').value;
  var magi=num('magi'), out=document.getElementById('out');
  var otpay, prem;
  if(mode==='hours'){
    var h=num('hrs'), r=num('rate'), w=num('weeks');
    if(!(h>=0)||!(r>=0)||!(w>=0)){ out.textContent='Enter overtime hours, hourly rate and weeks as positive numbers.'; return; }
    otpay=h*r*1.5*w; prem=h*r*0.5*w;
  } else {
    var t=num('total');
    if(!(t>=0)){ out.textContent='Enter the overtime amount as a positive number.'; return; }
    if(mode==='total'){ otpay=t; prem=t/3; } else { prem=t; otpay=t*3; }
  }
  if(!(magi>=0)){ out.textContent='Enter your modified AGI as a positive number.'; return; }
  var d=otDed(prem,magi,st);
  var base=Math.max(0,magi-STD26[st]);
  var t0=tax26(base,st), t1=tax26(Math.max(0,base-d.ded),st), saved=Math.max(0,t0-t1);
  document.getElementById('otpay').textContent=usd(otpay);
  document.getElementById('prem').textContent=usd(prem);
  document.getElementById('ded').textContent=usd(d.ded);
  document.getElementById('saved').textContent=usd(saved);
  document.getElementById('eff').textContent=(otpay>0?saved/otpay*100:0).toFixed(1)+'%';
  var cap=st==='mfj'?25000:12500;
  if(st==='mfs') out.textContent='Married couples must file jointly to claim the overtime deduction, so it is $0 on a separate return.';
  else out.textContent='Premium = one-third of time-and-a-half pay ('+usd(prem)+'). '+(prem>cap?'Capped at '+usd(cap)+'. ':'')+(d.cut>0?'MAGI phase-out removes '+usd(d.cut)+'. ':'')+'Taxable income falls from '+usd(base)+' to '+usd(Math.max(0,base-d.ded))+'; federal tax '+usd(t0)+' → '+usd(t1)+'. Overtime required only by state law or a union contract does not count, and Social Security/Medicare still apply.';
  var thr=(st==='mfj')?300000:150000, rows='';
  [thr-50000,thr,thr+25000,thr+50000,thr+75000,thr+125000,thr+250000].forEach(function(m){
    var dd=otDed(prem,m,st).ded, b=Math.max(0,m-STD26[st]);
    rows+='<tr><td>'+usd(m)+'</td><td>'+usd(dd)+'</td><td>'+usd(tax26(b,st)-tax26(Math.max(0,b-dd),st))+'</td></tr>';
  });
  document.getElementById('ptable').innerHTML=rows;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/senior-deduction-calculator.html",
      file: "senior-deduction-calculator.html",
      category: "calculators",
      title: "Senior Deduction Calculator 2026 — $6,000 Bonus for Age 65+",
      desc: "Estimate the new $6,000 senior deduction per person 65+ after the 6% phase-out over $75k/$150k MAGI, plus your 2026 federal tax saved. Free calculator.",
      card: "Senior $6,000 deduction",
      cardDesc: "65+ bonus deduction & savings.",
      body: `<h1>Senior deduction calculator (extra $6,000 for 65+)</h1>
<p class="prose" style="font-size:0.9rem">The enhanced senior deduction on Schedule 1-A (tax years 2025–2028) is <strong>$6,000 per eligible person</strong> aged 65 or older, reduced by <strong>6% of MAGI over $75,000</strong> ($150,000 married filing jointly). It is on top of the regular extra standard deduction for 65+. For 2026 returns you qualify if born before January 2, 1962. Estimate only — not tax advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="status">Filing status</label>
<select id="status"><option value="single">Single</option><option value="mfj">Married filing jointly</option><option value="hoh">Head of household</option><option value="mfs">Married filing separately</option></select>
<label for="who">Who is 65 or older at the end of 2026?</label>
<select id="who"><option value="1">Me (or one spouse)</option><option value="2">Both spouses (joint return)</option><option value="0">Nobody yet</option></select>
<label for="magi">Modified AGI ($ / year)</label><input id="magi" type="number" min="0" step="100" value="65000" />
<label for="addl">Also take the regular 65+ additional standard deduction?</label>
<select id="addl"><option value="1">Yes — I take the standard deduction</option><option value="0">No — I itemize</option></select>
<label for="item">If itemizing: total itemized deductions ($)</label><input id="item" type="number" min="0" step="100" value="0" />
<button type="button" class="primary" id="go">Calculate senior deduction</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="per">—</strong>Per eligible person</div>
<div class="stat"><strong id="ded">—</strong>Senior deduction</div>
<div class="stat"><strong id="std">—</strong>Standard / itemized</div>
<div class="stat"><strong id="saved">—</strong>Federal tax saved</div>
<div class="stat"><strong id="eff">—</strong>Saved as % of deduction</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
<table class="ref-table" style="margin-top:12px"><thead><tr><th scope="col">MAGI</th><th scope="col">Senior deduction</th><th scope="col">Tax saved</th></tr></thead><tbody id="ptable"></tbody></table>
</div>
<script>
${TAX26}
function seniorCount(st,who){
  if(st==='mfs') return 0;
  var n=parseInt(who,10)||0;
  if(st!=='mfj') n=Math.min(n,1);
  return n;
}
function seniorPer(magi,st){
  var thr=(st==='mfj')?150000:75000;
  return Math.max(0,6000-0.06*Math.max(0,magi-thr));
}
function baseDed(st,n,useStd,item){
  if(!useStd) return item;
  var add=(st==='mfj'||st==='mfs')?1650:2050;
  return STD26[st]+add*n;
}
document.getElementById('go').onclick=function(){
  var st=document.getElementById('status').value, who=document.getElementById('who').value;
  var useStd=document.getElementById('addl').value==='1';
  var magi=num('magi'), item=num('item'), out=document.getElementById('out');
  if(!(magi>=0)){ out.textContent='Enter your modified AGI as a positive number.'; return; }
  if(!useStd&&!(item>=0)){ out.textContent='Enter total itemized deductions as a positive number.'; return; }
  var rawN=parseInt(who,10)||0, oldN=(st==='mfj')?rawN:Math.min(rawN,1);
  var n=seniorCount(st,who);
  var per=seniorPer(magi,st), ded=Math.round(per*n*100)/100;
  var bd=baseDed(st,oldN,useStd,item||0);
  var base=Math.max(0,magi-bd);
  var t0=tax26(base,st), t1=tax26(Math.max(0,base-ded),st), saved=Math.max(0,t0-t1);
  document.getElementById('per').textContent=usd(n>0?per:0);
  document.getElementById('ded').textContent=usd(ded);
  document.getElementById('std').textContent=usd(bd);
  document.getElementById('saved').textContent=usd(saved);
  document.getElementById('eff').textContent=(ded>0?saved/ded*100:0).toFixed(1)+'%';
  if(st==='mfs') out.textContent='Married couples must file jointly to claim the $6,000 senior deduction, so it is $0 on a separate return (the regular 65+ add-on still applies).';
  else if(n===0) out.textContent='No one on the return is 65+ by December 31, 2026, so the senior deduction is $0.';
  else out.textContent=n+' eligible '+(n===1?'person':'people')+' × '+usd(per)+'. '+(per<6000?'Phase-out: 6% of '+usd(Math.max(0,magi-(st==='mfj'?150000:75000)))+' over the threshold. ':'No phase-out at this MAGI. ')+'Taxable income falls from '+usd(base)+' to '+usd(Math.max(0,base-ded))+'; federal tax '+usd(t0)+' → '+usd(t1)+'.';
  var thr=(st==='mfj')?150000:75000, rows='';
  [thr-25000,thr,thr+25000,thr+50000,thr+75000,thr+100000].forEach(function(m){
    var d=Math.round(seniorPer(m,st)*n*100)/100, b=Math.max(0,m-bd);
    rows+='<tr><td>'+usd(m)+'</td><td>'+usd(d)+'</td><td>'+usd(tax26(b,st)-tax26(Math.max(0,b-d),st))+'</td></tr>';
  });
  document.getElementById('ptable').innerHTML=rows;
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
