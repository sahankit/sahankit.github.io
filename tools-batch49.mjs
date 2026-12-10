/** Batch 49 — no-cost EMI true cost and llms.txt generator. */

const done =
  "window.__toolCompleteFired=true;document.dispatchEvent(new CustomEvent('tool:complete'));";

export function batch49Tools(ad) {
  return [
    {
      path: "/no-cost-emi-calculator.html",
      file: "no-cost-emi-calculator.html",
      category: "india",
      title: "No-Cost EMI True Cost Calculator India — GST on Interest",
      desc: "See the real extra cost of Amazon/Flipkart no-cost EMI: 18% GST on the interest component plus processing fee. Effective APR vs paying cash.",
      card: "No-cost EMI true cost",
      cardDesc: "GST on interest + fees.",
      body: `<h1>No-cost EMI true cost calculator (India)</h1>
<p class="prose" style="font-size:0.9rem">“No-cost” means EMIs add up to the cash price. The bank still charges interest; <strong>18% GST on that interest</strong> and any processing fee are extra. Illustration—not a card statement.</p>
${ad}
<div class="tool-panel" data-share-calc data-copy-summary>
<label for="price">Cash / listed price (₹)</label><input id="price" type="number" min="1" value="49999" />
<label for="months">Tenure (months)</label>
<select id="months"><option>3</option><option selected>6</option><option>9</option><option>12</option><option>18</option><option>24</option></select>
<label for="annualRate">Card / lender interest (% p.a.)</label><input id="annualRate" type="number" step="0.1" value="15" />
<label for="processingFee">Processing fee (₹, ex-GST)</label><input id="processingFee" type="number" min="0" value="199" />
<button type="button" class="primary" id="go">Calculate true cost</button>
<div class="stats" style="margin-top:12px">
<div class="stat"><strong id="emi">—</strong>Monthly EMI</div>
<div class="stat"><strong id="interest">—</strong>Bank interest</div>
<div class="stat"><strong id="gstI">—</strong>GST 18% on interest</div>
<div class="stat"><strong id="extra">—</strong>Extra vs cash</div>
<div class="stat"><strong id="apr">—</strong>Simple effective APR</div>
<div class="stat"><strong id="total">—</strong>Total you pay</div>
</div>
<p id="out" class="prose" style="margin-top:12px;font-size:0.9rem"></p>
</div>
<script>
function pv(emi,i,n){ if(!n) return 0; if(!i) return emi*n; return emi*(1-Math.pow(1+i,-n))/i; }
function fmt(n){ return '₹'+Math.round(n).toLocaleString('en-IN'); }
document.getElementById('go').onclick=function(){
  const price=+document.getElementById('price').value;
  const n=+document.getElementById('months').value;
  const annual=+document.getElementById('annualRate').value;
  const fee=Math.max(0,+document.getElementById('processingFee').value||0);
  const out=document.getElementById('out');
  if(!(price>0)||!(n>=1)||!(annual>=0)){ out.textContent='Enter a positive price, tenure, and rate.'; return; }
  const i=annual/100/12, emi=price/n, financed=pv(emi,i,n), interest=Math.max(0,price-financed);
  const gstI=interest*0.18, gstF=fee*0.18, extra=gstI+fee+gstF;
  document.getElementById('emi').textContent=fmt(emi);
  document.getElementById('interest').textContent=fmt(interest);
  document.getElementById('gstI').textContent=fmt(gstI);
  document.getElementById('extra').textContent=fmt(extra);
  document.getElementById('apr').textContent=(financed>0?((extra/financed)*(12/n)*100):0).toFixed(2)+'%';
  document.getElementById('total').textContent=fmt(price+extra);
  out.innerHTML='You pay '+n+' × '+fmt(emi)+' = '+fmt(price)+' of principal/price, plus <strong>'+fmt(extra)+'</strong> in GST and fees. Merchant discount that funds “no-cost” ≈ '+fmt(interest)+'.';
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
    {
      path: "/llms-txt-generator.html",
      file: "llms-txt-generator.html",
      category: "seo",
      title: "llms.txt Generator & Validator — AI Crawler Index",
      desc: "Create a clean /llms.txt Markdown index of your site’s important URLs for LLM crawlers. Validate heading, https links, and length. Runs locally.",
      card: "llms.txt generator",
      cardDesc: "AI crawler Markdown index.",
      body: `<h1>llms.txt generator &amp; validator</h1>
<p class="prose" style="font-size:0.9rem">llms.txt is a proposed Markdown file at your site root that lists canonical pages for AI assistants. This builder stays in your browser—<a href="/llms.txt">see ToolHQ’s own /llms.txt</a>.</p>
${ad}
<div class="tool-panel" data-share-calc>
<label for="name">Site name</label><input id="name" type="text" value="Example Co" />
<label for="tag">One-line summary</label><input id="tag" type="text" value="Docs and product pages for developers." />
<label for="base">Canonical origin</label><input id="base" type="url" value="https://example.com" spellcheck="false" />
<label for="pages">Pages (one per line: Title | /path | optional note)</label>
<textarea id="pages" rows="8" spellcheck="false">Home | /
Docs | /docs/
Pricing | /pricing/ | Plans and limits</textarea>
<button type="button" class="primary" id="go">Generate llms.txt</button>
<p id="val" class="tool-feedback" role="status"></p>
<label for="out">Generated Markdown</label>
<textarea id="out" rows="16" readonly style="font-family:monospace;font-size:0.85rem"></textarea>
</div>
<script>
function validate(text){
  const issues=[];
  if(!text.trim()) issues.push('Empty file.');
  if(!/^# /m.test(text)) issues.push('Missing a top-level # heading.');
  if(!text.includes('https://')) issues.push('Include at least one absolute https:// URL.');
  if(text.length>100000) issues.push('Over 100 KB — shorten it.');
  if(text.split(/\\n/).length>2000) issues.push('Over 2,000 lines.');
  return issues;
}
document.getElementById('go').onclick=function(){
  const name=document.getElementById('name').value.trim()||'Site';
  const tag=document.getElementById('tag').value.trim();
  let base=document.getElementById('base').value.trim().replace(/\\/+$/,'');
  if(!/^https:\\/\\//i.test(base)) base='https://'+base.replace(/^https?:\\/\\//i,'');
  const lines=document.getElementById('pages').value.split(/\\n/).map(s=>s.trim()).filter(Boolean);
  const items=lines.map(line=>{
    const parts=line.split('|').map(s=>s.trim());
    const title=parts[0]||'Page';
    let path=parts[1]||'/';
    if(!path.startsWith('http')){ if(path[0]!=='/') path='/'+path; }
    const note=parts[2]||'';
    const url=path.startsWith('http')?path:base+path;
    return '- ['+title+']('+url+')'+(note?' — '+note:'');
  });
  const md=['# '+name, tag?('> '+tag):'', '', '## Pages', ...items, '', '## Optional', '- [llms.txt]('+base+'/llms.txt)'].filter(function(x,i,a){ return !(x===''&&a[i-1]===''); }).join('\\n');
  document.getElementById('out').value=md;
  const issues=validate(md);
  const val=document.getElementById('val');
  val.className=issues.length?'error':'ok';
  val.textContent=issues.length?('Fix: '+issues.join(' ')):('Looks valid ('+md.length+' chars). Host this file at '+base+'/llms.txt');
  ${done}
};
document.getElementById('go').click();
</script>`,
    },
  ];
}
