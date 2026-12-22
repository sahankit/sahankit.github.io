/** Batch 59 — India trending: labour code salary impact, gold jewellery price. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch59Tools(ad) {
  return [
    {
      path: "/labour-code-salary-calculator.html",
      file: "labour-code-salary-calculator.html",
      category: "india",
      title: "Labour Code Salary Calculator 2026 — New In-Hand Pay",
      desc: "See how the new labour codes' 50% wage rule changes your basic, PF, gratuity and monthly in-hand salary. Uses the ₹25,000 EPF wage ceiling and FY 2026–27 new-regime tax.",
      card: "Labour code salary",
      cardDesc: "50% wage rule: in-hand impact.",
      body: `<h1>Labour code salary calculator: will your in-hand pay change?</h1>
<p class="prose" style="font-size:0.9rem">Under the <strong>Code on Wages</strong>, allowances left out of "wages" (HRA, conveyance, bonus, overtime and so on) cannot be more than <strong>50%</strong> of your pay; anything above that is added back to wages. Higher wages mean higher <strong>PF</strong> and <strong>gratuity</strong>, which can lower monthly take-home pay. Enter your current structure to compare. This is an estimate, not payroll advice.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="ctc">Annual CTC (₹)</label><input id="ctc" type="number" min="0" step="1000" value="1200000" />
<label for="basicType">Current basic + DA entered as</label>
<select id="basicType"><option value="pct" selected>% of CTC</option><option value="month">₹ per month</option><option value="year">₹ per year</option></select>
<label for="basic">Current basic + DA</label><input id="basic" type="number" min="0" value="30" />
<label for="hra">HRA (₹ per month)</label><input id="hra" type="number" min="0" value="15000" />
<label for="other">Other allowances: conveyance, LTA, etc. (₹ per month)</label><input id="other" type="number" min="0" value="3000" />
<label for="pfMode">Employer computes PF on</label>
<select id="pfMode"><option value="full" selected>Full basic (12% of all wages)</option><option value="cap">Wage ceiling only (₹25,000/month: max ₹3,000 each side)</option></select>
<label for="gratIn">Is gratuity part of your CTC?</label>
<select id="gratIn"><option value="yes" selected>Yes, CTC includes gratuity</option><option value="no">No, paid on top of CTC</option></select>
<label for="pt">State professional tax</label>
<select id="pt"><option value="2500" selected>Yes: ₹2,500 a year (e.g. Maharashtra, Karnataka)</option><option value="2400">Yes: ₹2,400 a year (e.g. Telangana)</option><option value="0">No professional tax in my state</option></select>
<button type="button" class="primary" id="go">Compare my salary</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="inNow">—</strong>In-hand now / month</div>
<div class="stat"><strong id="inNew">—</strong>In-hand under labour codes</div>
<div class="stat"><strong id="inDiff">—</strong>Change / month</div>
<div class="stat"><strong id="retire">—</strong>Extra retirement savings / year</div>
<div class="stat"><strong id="wagePct">—</strong>Wages as % of pay (after)</div>
</div>
<div id="tbl" style="margin-top:12px;overflow-x:auto"></div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<p class="tool-hint">Tax uses the same FY 2026–27 new-regime engine as the <a href="/income-tax-calculator/">income tax calculator</a> (₹75,000 standard deduction, 87A rebate, 4% cess; surcharge not modelled). Gratuity provision is 15/26 × 1/12 of wages ≈ 4.81%.</p>
<script src="/assets/india-tax.js"></script>
<script>
(function(){
var GR=15/26/12, CAP=25000*12;
function inr(n){ n=Math.round(n); return (n<0?'−₹':'₹')+Math.abs(n).toLocaleString('en-IN'); }
function sgn(n){ n=Math.round(n); return n===0?'₹0':(n>0?'+₹':'−₹')+Math.abs(n).toLocaleString('en-IN'); }
function val(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
function pfOf(w,capped){ return 0.12*(capped?Math.min(w,CAP):w); }
function build(ctc,w,capped,gratIn,pt){
  var pf=pfOf(w,capped), gr=w*GR, gross=ctc-pf-(gratIn?gr:0);
  var tax=window.IndiaTax?IndiaTax.fromGross(Math.max(0,gross),'new',{}).total:0;
  return {w:w,pf:pf,gr:gr,gross:gross,tax:tax,pt:pt,inhand:gross-pf-pt-tax};
}
var outEl=document.getElementById('out'), tbl=document.getElementById('tbl');
function fail(msg){
  outEl.textContent=msg; tbl.innerHTML='';
  ['inNow','inNew','inDiff','retire','wagePct'].forEach(function(id){ document.getElementById(id).textContent='—'; });
}
document.getElementById('go').onclick=function(){
  var ctc=val('ctc'), b=val('basic'), hra=val('hra'), oth=val('other');
  var type=document.getElementById('basicType').value;
  var capped=document.getElementById('pfMode').value==='cap';
  var gratIn=document.getElementById('gratIn').value==='yes';
  var pt=+document.getElementById('pt').value||0;
  if(!(ctc>0)) return fail('Enter your annual CTC in rupees.');
  if(!(b>0)) return fail('Enter your current basic + DA (a percentage of CTC or a rupee amount).');
  if(!(hra>=0)) hra=0;
  if(!(oth>=0)) oth=0;
  var basic=type==='pct'?ctc*b/100:(type==='month'?b*12:b);
  if(type==='pct'&&b>100) return fail('Basic cannot be more than 100% of CTC.');
  var before=build(ctc,basic,capped,gratIn,pt);
  if(basic+12*(hra+oth)>before.gross+0.5) return fail('Basic + HRA + other allowances ('+inr(basic+12*(hra+oth))+' a year) are more than your gross salary after employer PF'+(gratIn?' and gratuity':'')+' ('+inr(before.gross)+'). Check the amounts.');
  var w=basic, i, g;
  for(i=0;i<100;i++){ g=ctc-pfOf(w,capped)-(gratIn?w*GR:0); w=Math.max(basic,0.5*g); }
  var after=build(ctc,w,capped,gratIn,pt);
  if(!(after.gross>0)) return fail('CTC is too small for this structure.');
  var spB=before.gross/12-basic/12-hra-oth;
  var hA=hra, oA=oth, spA=after.gross/12-w/12-hA-oA;
  if(spA<0){ var t=Math.min(oA,-spA); oA-=t; spA+=t; }
  if(spA<0){ var t2=Math.min(hA,-spA); hA-=t2; spA+=t2; }
  var dIn=(after.inhand-before.inhand)/12;
  var dRet=2*(after.pf-before.pf)+(after.gr-before.gr);
  document.getElementById('inNow').textContent=inr(before.inhand/12);
  document.getElementById('inNew').textContent=inr(after.inhand/12);
  document.getElementById('inDiff').textContent=sgn(dIn);
  document.getElementById('retire').textContent=sgn(dRet);
  document.getElementById('wagePct').textContent=(w/after.gross*100).toFixed(1)+'%';
  function row(label,a,c,diff){ return '<tr><td>'+label+'</td><td>'+a+'</td><td>'+c+'</td><td>'+diff+'</td></tr>'; }
  function r3(label,x,y){ return row(label,inr(x),inr(y),sgn(y-x)); }
  tbl.innerHTML='<table class="ref-table"><thead><tr><th scope="col">Per month unless stated</th><th scope="col">Now</th><th scope="col">Under labour codes</th><th scope="col">Change</th></tr></thead><tbody>'+
    r3('Basic + DA (wages)',basic/12,w/12)+
    r3('HRA',hra,hA)+
    r3('Other allowances',oth,oA)+
    r3('Special allowance (balance)',spB,spA)+
    r3('Employee PF (12%)',before.pf/12,after.pf/12)+
    r3('Employer PF (12%)',before.pf/12,after.pf/12)+
    r3('Gratuity provision (≈4.81%)',before.gr/12,after.gr/12)+
    r3('Income tax, new regime (per year)',before.tax,after.tax)+
    r3('Professional tax (per year)',pt,pt)+
    r3('Monthly in-hand',before.inhand/12,after.inhand/12)+
    '</tbody></table>';
  var msg;
  if(w<=basic+0.5){
    msg='Your basic is already at least 50% of your gross pay, so the 50% wage rule should not change your structure.';
  } else {
    msg='Wages must rise from '+inr(basic/12)+' to about '+inr(w/12)+' a month. In-hand pay changes by '+sgn(dIn)+' a month, while PF (both sides) and gratuity build up '+sgn(dRet)+' more a year for retirement.';
    if(capped&&basic>=CAP) msg+=' Because your PF is capped at the ₹25,000 wage ceiling, PF does not change; only the gratuity provision grows.';
  }
  msg+=' Employers may restructure differently (for example by treating special allowance as wages); check your new salary letter.';
  outEl.textContent=msg;
  ${done}
};
document.getElementById('go').click();
})();
</script>`,
    },
    {
      path: "/gold-jewellery-price-calculator.html",
      file: "gold-jewellery-price-calculator.html",
      category: "india",
      title: "Gold Jewellery Price Calculator — 22K, Making & 3% GST",
      desc: "Work out the final price of gold jewellery from today's 24K rate: 22K/18K/14K purity, making charges, 3% GST, HUID hallmark fee and old gold exchange value.",
      card: "Gold jewellery price",
      cardDesc: "Purity, making, GST, exchange.",
      body: `<h1>Gold jewellery price calculator (22K, 18K, making charges and GST)</h1>
<p class="prose" style="font-size:0.9rem">Enter <strong>today's 24K gold rate per 10 grams</strong> from your jeweller or a published rate, then the purity and weight of the piece. The calculator adds <strong>making charges</strong>, <strong>3% GST</strong> and the <strong>HUID hallmarking fee</strong>, and can subtract the value of old gold you exchange. There is no live rate feed: the default rate is only a sample.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="rate">24K (999) gold rate per 10 g (₹)</label><input id="rate" type="number" min="0" step="10" value="130000" />
<label for="purity">Jewellery purity</label>
<select id="purity"><option value="24">24K (99.9%, 999)</option><option value="22" selected>22K (91.6%, 916)</option><option value="18">18K (75%, 750)</option><option value="14">14K (58.5%, 585)</option></select>
<label for="weight">Weight</label><input id="weight" type="number" min="0" step="0.001" value="10" />
<label for="unit">Weight unit</label>
<select id="unit"><option value="g" selected>Grams</option><option value="tola">Tola (11.6638 g)</option><option value="oz">Troy ounce (31.1035 g)</option></select>
<label for="mkType">Making charges as</label>
<select id="mkType"><option value="pct" selected>% of gold value</option><option value="gram">₹ per gram</option></select>
<label for="mk">Making charges</label><input id="mk" type="number" min="0" step="0.1" value="12" />
<label for="stones">Stones / other charges (₹)</label><input id="stones" type="number" min="0" value="0" />
<label for="hm">Hallmarking (HUID) charge per piece (₹)</label><input id="hm" type="number" min="0" step="0.01" value="75" />
<label for="pieces">Number of pieces</label><input id="pieces" type="number" min="0" step="1" value="1" />
<label for="oldW">Old gold to exchange (grams, 0 if none)</label><input id="oldW" type="number" min="0" step="0.001" value="0" />
<label for="oldPur">Old gold purity</label>
<select id="oldPur"><option value="24">24K</option><option value="22" selected>22K</option><option value="18">18K</option><option value="14">14K</option></select>
<label for="ded">Exchange deduction by jeweller (%)</label><input id="ded" type="number" min="0" max="100" step="0.1" value="2" />
<button type="button" class="primary" id="go">Calculate price</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="gold">—</strong>Gold value</div>
<div class="stat"><strong id="making">—</strong>Making charges</div>
<div class="stat"><strong id="gst">—</strong>GST (3%)</div>
<div class="stat"><strong id="final">—</strong>Final price</div>
<div class="stat"><strong id="perg">—</strong>Price per gram</div>
<div class="stat"><strong id="exch">—</strong>Old gold exchange value</div>
<div class="stat"><strong id="net">—</strong>Net payable</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
<div id="tbl" style="margin-top:12px;overflow-x:auto"></div>
</div>
<p class="tool-hint">Purity factors: 24K uses the 999 rate as-is; 22K × 0.916, 18K × 0.75, 14K × 0.585, which is how most Indian jewellers convert the 24K rate.</p>
<script>
(function(){
var UNIT={g:1,tola:11.6638,oz:31.1035};
var PUR={'24':1,'22':0.916,'18':0.75,'14':0.585};
function inr(n){ return '₹'+(Math.round(n*100)/100).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2}); }
function val(id){ var v=parseFloat(document.getElementById(id).value); return isFinite(v)?v:NaN; }
var outEl=document.getElementById('out'), tbl=document.getElementById('tbl');
var ids=['gold','making','gst','final','perg','exch','net'];
function fail(msg){ outEl.textContent=msg; tbl.innerHTML=''; ids.forEach(function(id){ document.getElementById(id).textContent='—'; }); }
document.getElementById('go').onclick=function(){
  var rate=val('rate'), wt=val('weight'), mk=val('mk'), st=val('stones'), hm=val('hm'), pcs=val('pieces'), oldW=val('oldW'), ded=val('ded');
  var pur=PUR[document.getElementById('purity').value]||0.916;
  var unit=document.getElementById('unit').value;
  if(!(rate>0)) return fail('Enter today\\'s 24K gold rate per 10 grams.');
  if(!(wt>0)) return fail('Enter the weight of the jewellery.');
  if(!(mk>=0)) mk=0;
  if(!(st>=0)) st=0;
  if(!(hm>=0)) hm=0;
  if(!(pcs>=0)) pcs=0;
  pcs=Math.round(pcs);
  if(!(oldW>=0)) oldW=0;
  if(!(ded>=0)) ded=0;
  if(ded>100) return fail('Exchange deduction must be between 0% and 100%.');
  var grams=wt*(UNIT[unit]||1);
  var perG24=rate/10;
  var gold=grams*perG24*pur;
  var making=document.getElementById('mkType').value==='gram'?mk*grams:gold*mk/100;
  var gst=0.03*(gold+making+st);
  var hall=hm*pcs;
  var fin=gold+making+st+gst+hall;
  var oldPur=PUR[document.getElementById('oldPur').value]||0.916;
  var exch=oldW*perG24*oldPur*(1-ded/100);
  var net=fin-exch;
  document.getElementById('gold').textContent=inr(gold);
  document.getElementById('making').textContent=inr(making);
  document.getElementById('gst').textContent=inr(gst);
  document.getElementById('final').textContent=inr(fin);
  document.getElementById('perg').textContent=inr(fin/grams);
  document.getElementById('exch').textContent=inr(exch);
  document.getElementById('net').textContent=net>=0?inr(net):inr(-net)+' to you';
  var msg=grams.toLocaleString('en-IN',{maximumFractionDigits:3})+' g = '+(grams/11.6638).toLocaleString('en-IN',{maximumFractionDigits:3})+' tola = '+(grams/31.1035).toLocaleString('en-IN',{maximumFractionDigits:3})+' troy oz. Making charges are '+(gold>0?(making/gold*100).toFixed(2):'0.00')+'% of gold value; the final price is '+((fin/(grams*perG24*pur)-1)*100).toFixed(2)+'% above the bare gold value.';
  if(hall>0) msg+=' Hallmarking '+inr(hall)+' is shown outside GST; some bills include GST on it.';
  if(exch>0) msg+=' GST is charged on the full new jewellery; the exchange value is then subtracted.';
  outEl.textContent=msg;
  var rows='';
  [['24K','24','999'],['22K','22','916'],['18K','18','750'],['14K','14','585']].forEach(function(k){
    var pg=perG24*PUR[k[1]];
    rows+='<tr><td>'+k[0]+' ('+k[2]+')</td><td>'+inr(pg)+'</td><td>'+inr(pg*10)+'</td></tr>';
  });
  tbl.innerHTML='<table class="ref-table"><thead><tr><th scope="col">Purity</th><th scope="col">Gold rate per gram</th><th scope="col">Per 10 g</th></tr></thead><tbody>'+rows+'</tbody></table>';
  ${done}
};
document.getElementById('go').click();
})();
</script>`,
    },
  ];
}
