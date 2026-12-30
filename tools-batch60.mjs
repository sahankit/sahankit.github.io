/** Batch 60 — sign, reorder, number, lock and watermark PDFs; HEIC to JPG; exam photo resizer; photo details; citations; checksums.
 *  Bodies use String.raw, so backslashes reach the page unchanged. Everything runs in the browser; libraries come from jsDelivr. */

/* Shared in-page helpers. */
const LIB = String.raw`
const $=id=>document.getElementById(id);
const CDN='https://cdn.jsdelivr.net/npm/';
/* Every message in an underscore call is moved into hidden page text by localize(), so translated pages show their own language. */
const _=(k,o)=>document.querySelector('[data-k="'+k+'"]').textContent.replace(/\{(\w+)\}/g,(m,x)=>o&&x in o?o[x]:m);
const kb=n=>n>=1048576?(n/1048576).toFixed(2)+' MB':n>=10240?Math.round(n/1024)+' KB':(n/1024).toFixed(1)+' KB';
function msg(t,c){ const s=$('status'); s.className='tool-feedback '+(c||''); s.textContent=t; }
function save(blob,name){ const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),10000); }
function done(){ window.__toolCompleteFired=true; document.dispatchEvent(new CustomEvent('tool:complete')); }
function toBlob(c,type,q){ return new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(new Error(_('Your browser could not create the image.'))),type,q)); }
function loadImg(file){ return new Promise((res,rej)=>{ const u=URL.createObjectURL(file), i=new Image(); i.onload=()=>{ URL.revokeObjectURL(u); res(i); }; i.onerror=()=>{ URL.revokeObjectURL(u); rej(new Error(_('This image could not be opened. Try a JPG or PNG file.'))); }; i.src=u; }); }
function loadZip(){ return window.JSZip?Promise.resolve(window.JSZip):new Promise((res,rej)=>{ const s=document.createElement('script'); s.src=CDN+'jszip@3.10.1/dist/jszip.min.js'; s.onload=()=>res(window.JSZip); s.onerror=()=>rej(new Error(_('Could not load the ZIP library.'))); document.head.appendChild(s); }); }
`;
const PDF = String.raw`
const isPdf=f=>/pdf$/i.test(f.type)||/[.]pdf$/i.test(f.name);
const stem=f=>f.name.replace(/[.][^.]+$/,'')||'document';
const pdfLib=()=>import(CDN+'pdf-lib@1.17.1/+esm');
async function pdfJs(){ const m=await import(CDN+'pdfjs-dist@4.10.38/build/pdf.min.mjs'); m.GlobalWorkerOptions.workerSrc=CDN+'pdfjs-dist@4.10.38/build/pdf.worker.min.mjs'; return m; }
function why(e){ const m=(e&&e.message)||''; if((e&&e.name==='PasswordException')||/password|encrypt/i.test(m)) return _('This PDF is password-protected. Unlock it first with the Lock or unlock PDF tool.'); if(/fetch|import|load failed/i.test(m)) return _('A part of the tool could not be loaded. Check your connection and try again.'); if(/No PDF header|Invalid PDF|parse/i.test(m)) return _('This file could not be read as a PDF.'); return m||_('Something went wrong. Try another file.'); }
async function draw(pdf,n,width){ const p=await pdf.getPage(n), b=p.getViewport({scale:1}), v=p.getViewport({scale:width/b.width}), c=document.createElement('canvas'); c.width=Math.ceil(v.width); c.height=Math.ceil(v.height); const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); await p.render({canvasContext:x,viewport:v}).promise; p.cleanup(); return c; }
/* Turns a point on the page as people see it (origin bottom left) into PDF coordinates, also when the page is stored rotated. */
function seen(page){ const b=page.getCropBox(), r=((page.getRotation().angle%360)+360)%360, side=r===90||r===270; return {r,w:side?b.height:b.width,h:side?b.width:b.height,at(x,y){ if(r===90) return {x:b.x+b.width-y,y:b.y+x}; if(r===180) return {x:b.x+b.width-x,y:b.y+b.height-y}; if(r===270) return {x:b.x+y,y:b.y+b.height-x}; return {x:b.x+x,y:b.y+y}; }}; }
function pageList(s,n){ s=s.trim(); if(!s) return Array.from({length:n},(_,i)=>i+1); const out=new Set(); for(const part of s.split(',')){ const m=part.trim().match(/^(\d+)(?:\s*[-–]\s*(\d+))?$/); if(!m) throw new Error(_('Check the page range: {a}',{a:part.trim()})); const a=Math.min(+m[1],+(m[2]||m[1])), b=Math.max(+m[1],+(m[2]||m[1])); for(let i=Math.max(1,a);i<=Math.min(b,n);i++) out.add(i); } if(!out.size) throw new Error(_('This PDF ends at page {n}, so no page is in that range.',{n})); return [...out]; }
`;
const wrap = (js, helpers = LIB) => `<script type="module">\n${helpers}${js}</script>`;
const status = '<p id="status" class="tool-feedback" role="status" aria-live="polite"></p>';

/** Moves the English of every _('text') call into hidden page text and leaves its number in the script. */
function localize(body) {
  const texts = [];
  const script = body.indexOf('<script type="module">');
  if (script < 0) return body;
  const js = body.slice(script).replace(/\b_\('((?:[^'\\]|\\.)+)'/g, (m, text) => {
    if (!texts.includes(text)) texts.push(text);
    return `_('${texts.indexOf(text)}'`;
  });
  return `${body.slice(0, script)}<div hidden>${texts.map((t, i) => `<p data-k="${i}">${t}</p>`).join("")}</div>\n${js}`;
}

export function batch60Tools(ad) {
  return tools(ad).map((tool) => ({ ...tool, body: localize(tool.body) }));
}

function tools(ad) {
  return [
    {
      path: "/sign-pdf.html", file: "sign-pdf.html", category: "documents",
      title: "Sign PDF Online Free — Add Your Signature",
      desc: "Sign a PDF in your browser: draw, type or upload your signature, drag it into place on any page and download. Free, and your file is not uploaded.",
      card: "Sign PDF", cardDesc: "Add your signature to a PDF.",
      body: String.raw`<h1>Sign PDF</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">1. Choose a PDF</label>
<input id="file" type="file" accept="application/pdf,.pdf" />
<label for="mode">2. Make your signature</label>
<select id="mode"><option value="draw">Draw it</option><option value="type">Type my name</option><option value="image">Use an image</option></select>
<div id="drawBox"><canvas id="pad" class="sig-pad" aria-label="Signature pad. Draw with your mouse, finger or stylus."></canvas><div class="row"><button type="button" class="btn-link" id="clear">Clear drawing</button></div></div>
<div id="typeBox" hidden><label for="name">Your name</label><input id="name" type="text" maxlength="40" autocomplete="name" /></div>
<div id="imageBox" hidden><label for="img">Signature image (PNG or JPG)</label><input id="img" type="file" accept="image/png,image/jpeg,image/webp" /></div>
<div class="two-col">
<div><label for="ink">Ink colour</label><select id="ink"><option value="#111111">Black</option><option value="#1a3fa8">Blue</option></select></div>
<div><label for="size">Signature width</label><input id="size" type="range" min="8" max="70" value="28" /></div>
</div>
<div id="stage" hidden>
<div class="row"><button type="button" class="btn-link" id="prev">Previous page</button><span id="pageNo"></span><button type="button" class="btn-link" id="next">Next page</button></div>
<div id="sheet" style="position:relative;max-width:620px;margin:12px 0;border:1px solid var(--line);touch-action:none"><img id="sig" alt="Your signature. Drag it into place." draggable="false" hidden style="position:absolute;cursor:move;touch-action:none;outline:1px dashed #1a3fa8" /></div>
<div class="row"><button type="button" class="primary" id="put">Place signature on this page</button><button type="button" class="btn-link" id="off">Remove from this page</button></div>
<label><input type="checkbox" id="all" /> Put it in the same place on every page</label>
</div>
<div class="row"><button type="button" class="primary" id="go" disabled>Download signed PDF</button></div>
${status}
</div>
${wrap(String.raw`
let file=null, bytes=null, pdf=null, n=1, src='', ratio=3, strokes=[], cur=null, uploaded=null; const spots=new Map();
const pad=$('pad'), g=pad.getContext('2d'), sheet=$('sheet'), sig=$('sig');
function ink(){ g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,pad.width,pad.height); strokes.forEach(s=>stroke(g,s)); }
function stroke(x,s){ x.strokeStyle=x.fillStyle=$('ink').value; x.lineCap=x.lineJoin='round'; x.lineWidth=3*s.k; const p=s.p; x.beginPath(); if(p.length<2){ x.arc(p[0][0],p[0][1],1.6*s.k,0,7); x.fill(); return; } x.moveTo(p[0][0],p[0][1]); for(let i=1;i<p.length-1;i++) x.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2); x.lineTo(p[p.length-1][0],p[p.length-1][1]); x.stroke(); }
function fit(){ const k=2; if(!pad.clientWidth||pad.width===Math.round(pad.clientWidth*k)) return; const old=pad.width, w=Math.round(pad.clientWidth*k); if(strokes.length){ const f=w/old; strokes.forEach(s=>{ s.p.forEach(p=>{ p[0]*=f; p[1]*=f; }); s.k*=f; }); } pad.width=w; pad.height=Math.round(pad.clientHeight*k); ink(); }
const at=e=>{ const r=pad.getBoundingClientRect(); return [(e.clientX-r.left)*pad.width/r.width,(e.clientY-r.top)*pad.height/r.height]; };
pad.addEventListener('pointerdown',e=>{ e.preventDefault(); fit(); pad.setPointerCapture(e.pointerId); cur={k:2,p:[at(e)]}; strokes.push(cur); ink(); });
pad.addEventListener('pointermove',e=>{ if(cur){ cur.p.push(at(e)); ink(); } });
['pointerup','pointercancel'].forEach(t=>pad.addEventListener(t,()=>{ if(cur){ cur=null; make(); } }));
function trim(c){ const x=c.getContext('2d'), d=x.getImageData(0,0,c.width,c.height).data; let a=c.width,b=c.height,r=-1,s=-1; for(let y=0;y<c.height;y++) for(let i=0;i<c.width;i++) if(d[(y*c.width+i)*4+3]>8){ if(i<a)a=i; if(i>r)r=i; if(y<b)b=y; if(y>s)s=y; } if(r<0) return null; const o=document.createElement('canvas'); o.width=r-a+9; o.height=s-b+9; o.getContext('2d').drawImage(c,a-4,b-4,o.width,o.height,0,0,o.width,o.height); return o; }
async function make(){
  const m=$('mode').value; let c=null;
  if(m==='draw') c=strokes.length?trim(pad):null;
  else if(m==='type'){ const t=$('name').value.trim(); if(t){ const f='italic 90px "Snell Roundhand","Segoe Script","Brush Script MT","Dancing Script",cursive'; c=document.createElement('canvas'); let x=c.getContext('2d'); x.font=f; c.width=Math.ceil(x.measureText(t).width)+120; c.height=220; x=c.getContext('2d'); x.font=f; x.fillStyle=$('ink').value; x.fillText(t,60,140); c=trim(c); } }
  else if(uploaded){ const k=Math.min(1,1200/uploaded.naturalWidth); c=document.createElement('canvas'); c.width=Math.max(1,Math.round(uploaded.naturalWidth*k)); c.height=Math.max(1,Math.round(uploaded.naturalHeight*k)); c.getContext('2d').drawImage(uploaded,0,0,c.width,c.height); }
  src=c?c.toDataURL('image/png'):''; if(c) ratio=c.width/c.height; if(src) sig.src=src; show();
}
function spot(){ return $('all').checked?[...spots.values()][0]:spots.get(n); }
function show(){ const s=spot(); sig.hidden=!(s&&src); $('go').disabled=!(pdf&&src&&spots.size); if(!s||!src) return; sig.style.width=s.w*100+'%'; sig.style.left=s.x*100+'%'; sig.style.top=s.y*100+'%'; $('size').value=Math.round(s.w*100); }
async function page(){ $('pageNo').textContent=_('Page {a} of {b}',{a:n,b:pdf.numPages}); $('prev').disabled=n<2; $('next').disabled=n>=pdf.numPages; const mine=n, c=await draw(pdf,n,1000); if(mine!==n) return; c.style.cssText='display:block;width:100%;height:auto'; const old=sheet.querySelector('canvas'); if(old) old.remove(); sheet.prepend(c); show(); }
$('file').onchange=async()=>{ file=$('file').files[0]; pdf=null; spots.clear(); $('stage').hidden=true; show(); if(!file) return msg(''); if(!isPdf(file)) return msg(_('Please choose a PDF file.'),'error'); msg(_('Opening the PDF…')); try{ bytes=new Uint8Array(await file.arrayBuffer()); const lib=await pdfJs(); pdf=await lib.getDocument({data:bytes.slice()}).promise; n=1; $('stage').hidden=false; await page(); msg(_('Make your signature, then place it on the page.')); }catch(e){ msg(why(e),'error'); } };
$('mode').onchange=()=>{ const m=$('mode').value; $('drawBox').hidden=m!=='draw'; $('typeBox').hidden=m!=='type'; $('imageBox').hidden=m!=='image'; make(); };
$('name').oninput=make; $('ink').onchange=()=>{ ink(); make(); }; $('clear').onclick=()=>{ strokes=[]; ink(); make(); };
$('img').onchange=async()=>{ uploaded=null; try{ if($('img').files[0]) uploaded=await loadImg($('img').files[0]); await make(); }catch(e){ msg(e.message,'error'); } };
$('prev').onclick=()=>{ if(n>1){ n--; page(); } }; $('next').onclick=()=>{ if(n<pdf.numPages){ n++; page(); } };
$('put').onclick=()=>{ if(!src) return msg(_('Make your signature first.'),'error'); const w=$('size').value/100; if($('all').checked) spots.clear(); spots.set(n,{x:Math.max(0,0.95-w),y:0.82,w}); show(); msg(_('Drag the signature into place.')); };
$('off').onclick=()=>{ if($('all').checked) spots.clear(); else spots.delete(n); show(); };
$('all').onchange=show; $('size').oninput=()=>{ const s=spot(); if(s){ s.w=$('size').value/100; s.x=Math.min(s.x,1-s.w); show(); } };
let grab=null;
sig.addEventListener('pointerdown',e=>{ e.preventDefault(); sig.setPointerCapture(e.pointerId); const s=spot(); grab={x:e.clientX,y:e.clientY,sx:s.x,sy:s.y}; });
sig.addEventListener('pointermove',e=>{ if(!grab) return; const r=sheet.getBoundingClientRect(), s=spot(), h=s.w*r.width/ratio/r.height; s.x=Math.min(1-s.w,Math.max(0,grab.sx+(e.clientX-grab.x)/r.width)); s.y=Math.min(1-h,Math.max(0,grab.sy+(e.clientY-grab.y)/r.height)); show(); });
['pointerup','pointercancel'].forEach(t=>sig.addEventListener(t,()=>{ grab=null; }));
$('go').onclick=async()=>{ $('go').disabled=true; msg(_('Adding your signature…')); try{ const { PDFDocument, degrees }=await pdfLib(); const doc=await PDFDocument.load(bytes), im=await doc.embedPng(src), all=$('all').checked, one=[...spots.values()][0]; let k=0; doc.getPages().forEach((p,i)=>{ const s=all?one:spots.get(i+1); if(!s) return; const v=seen(p), w=s.w*v.w, h=w/ratio, a=v.at(s.x*v.w,v.h-s.y*v.h-h); p.drawImage(im,{x:a.x,y:a.y,width:w,height:h,rotate:degrees(v.r)}); k++; }); save(new Blob([await doc.save()],{type:'application/pdf'}),stem(file)+'-signed.pdf'); msg(_('Pages signed: {n}. Open the file and check it before you send it.',{n:k}),'ok'); done(); }catch(e){ msg(why(e),'error'); } $('go').disabled=false; };
fit(); addEventListener('resize',fit);
`, LIB + PDF)}`,
    },
    {
      path: "/reorder-pdf-pages.html", file: "reorder-pdf-pages.html", category: "documents",
      title: "Reorder PDF Pages — Move, Delete or Rotate Pages",
      desc: "Reorder PDF pages online for free. Move, delete or rotate pages with previews, then download the new PDF. It works in your browser without an upload.",
      card: "Reorder PDF pages", cardDesc: "Move, delete or rotate pages.",
      body: String.raw`<h1>Reorder PDF pages</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose a PDF</label>
<input id="file" type="file" accept="application/pdf,.pdf" />
<p class="tool-hint">Drag a page to move it, or use the buttons under each page.</p>
<div class="thumbs" id="pages"></div>
<div class="row"><button type="button" class="primary" id="go" disabled>Download new PDF</button><button type="button" class="btn-link" id="rev" disabled>Reverse order</button><button type="button" class="btn-link" id="reset" disabled>Start again</button></div>
${status}
</div>
${wrap(String.raw`
let file=null, bytes=null, items=[], total=0, run=0, drag=null;
const box=$('pages');
function card(i){ const f=document.createElement('figure'); f.className='thumb'; f.draggable=true; const c=document.createElement('div'); c.style.cssText='aspect-ratio:3/4;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#f1f6f5'; const cap=document.createElement('figcaption'); cap.style.flexWrap='wrap'; const label=document.createElement('span'); label.style.width='100%'; label.textContent=_('Page {n}',{n:i}); cap.append(label); const it={i,turn:0,el:f,view:c};
  [['←',_('Move page {n} earlier',{n:i}),()=>move(it,-1)],['→',_('Move page {n} later',{n:i}),()=>move(it,1)],['⟳',_('Rotate page {n}',{n:i}),()=>{ it.turn=(it.turn+90)%360; paint(it); }],['✕',_('Delete page {n}',{n:i}),()=>{ items=items.filter(x=>x!==it); f.remove(); tell(); }]].forEach(b=>{ const e=document.createElement('button'); e.type='button'; e.className='btn-link'; e.style.cssText='padding:2px 7px;margin:0'; e.textContent=b[0]; e.setAttribute('aria-label',b[1]); e.title=b[1]; e.onclick=b[2]; cap.append(e); });
  f.append(c,cap); f.ondragstart=e=>{ drag=it; e.dataTransfer.effectAllowed='move'; e.dataTransfer.setData('text/plain',String(i)); }; f.ondragover=e=>e.preventDefault(); f.ondrop=e=>{ e.preventDefault(); if(!drag||drag===it) return; const a=items.indexOf(drag), b=items.indexOf(it); items.splice(a,1); items.splice(b,0,drag); place(); drag=null; }; return it; }
function paint(it){ const c=it.view.firstChild; if(c) c.style.transform='rotate('+it.turn+'deg)'+(it.turn%180?' scale(.72)':''); }
function place(){ items.forEach(x=>box.appendChild(x.el)); tell(); }
function move(it,d){ const a=items.indexOf(it), b=a+d; if(b<0||b>=items.length) return; items.splice(a,1); items.splice(b,0,it); const from=document.activeElement; place(); if(from&&from.focus) from.focus(); }
function tell(){ $('go').disabled=!items.length; $('rev').disabled=items.length<2; $('reset').disabled=!total; msg(items.length?_('{a} of {b} pages will be in the new PDF.',{a:items.length,b:total}):total?_('All pages are deleted. Press Start again to bring them back.'):'',items.length||!total?'':'error'); }
async function open(){ const mine=++run; box.innerHTML=''; items=[]; total=0; tell(); if(!file) return; if(!isPdf(file)) return msg(_('Please choose a PDF file.'),'error'); msg(_('Opening the PDF…'));
  try{ bytes=new Uint8Array(await file.arrayBuffer()); const lib=await pdfJs(), pdf=await lib.getDocument({data:bytes.slice()}).promise; if(mine!==run) return; total=pdf.numPages; items=Array.from({length:total},(_,k)=>card(k+1)); place(); const list=[...items];
    for(const it of list){ if(mine!==run) return; const c=await draw(pdf,it.i,260); c.style.cssText='max-width:100%;max-height:100%'; it.view.replaceChildren(c); paint(it); } }catch(e){ if(mine===run) msg(why(e),'error'); } }
$('file').onchange=()=>{ file=$('file').files[0]; open(); };
$('reset').onclick=open; $('rev').onclick=()=>{ items.reverse(); place(); };
$('go').onclick=async()=>{ $('go').disabled=true; msg(_('Making the new PDF…')); try{ const { PDFDocument, degrees }=await pdfLib(), src=await PDFDocument.load(bytes), out=await PDFDocument.create(), pages=await out.copyPages(src,items.map(x=>x.i-1)); pages.forEach((p,k)=>{ if(items[k].turn) p.setRotation(degrees((p.getRotation().angle+items[k].turn)%360)); out.addPage(p); }); save(new Blob([await out.save()],{type:'application/pdf'}),stem(file)+'-reordered.pdf'); msg(_('Saved. Pages in the new PDF: {n}. Your original file has not changed.',{n:pages.length}),'ok'); done(); }catch(e){ msg(why(e),'error'); } $('go').disabled=!items.length; };
`, LIB + PDF)}`,
    },
    {
      path: "/add-page-numbers-to-pdf.html", file: "add-page-numbers-to-pdf.html", category: "documents",
      title: "Add Page Numbers to PDF — Free, No Upload",
      desc: "Add page numbers to a PDF in your browser. Choose the position, style, size and first number, skip the cover, and download the numbered file for free.",
      card: "Add page numbers to PDF", cardDesc: "Number PDF pages, skip the cover.",
      body: String.raw`<h1>Add page numbers to PDF</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose a PDF</label>
<input id="file" type="file" accept="application/pdf,.pdf" />
<div class="two-col">
<div><label for="pos">Position</label><select id="pos"><option value="bc">Bottom centre</option><option value="br">Bottom right</option><option value="bl">Bottom left</option><option value="tc">Top centre</option><option value="tr">Top right</option><option value="tl">Top left</option></select></div>
<div><label for="style">Style</label><select id="style"><option value="n">1</option><option value="p">Page 1</option><option value="t">1 / 10</option><option value="pt">Page 1 of 10</option><option value="r">i, ii, iii</option></select></div>
<div><label for="range">Pages to number (optional)</label><input id="range" type="text" placeholder="All pages, or e.g. 2-20" autocomplete="off" /></div>
<div><label for="first">First number</label><input id="first" type="number" min="0" step="1" value="1" /></div>
<div><label for="size">Text size</label><input id="size" type="number" min="6" max="36" step="1" value="11" /></div>
<div><label for="margin">Distance from the edge (mm)</label><input id="margin" type="number" min="3" max="40" step="1" value="10" /></div>
</div>
<div class="row"><button type="button" class="primary" id="go" disabled>Add page numbers</button></div>
${status}
</div>
${wrap(String.raw`
let file=null;
$('file').onchange=()=>{ file=$('file').files[0]; const ok=!!file&&isPdf(file); $('go').disabled=!ok; msg(!file?'':ok?file.name+' · '+kb(file.size):_('Please choose a PDF file.'),ok||!file?'':'error'); };
function roman(n){ if(n<1) return String(n); let o=''; [[1000,'m'],[900,'cm'],[500,'d'],[400,'cd'],[100,'c'],[90,'xc'],[50,'l'],[40,'xl'],[10,'x'],[9,'ix'],[5,'v'],[4,'iv'],[1,'i']].forEach(r=>{ while(n>=r[0]){ o+=r[1]; n-=r[0]; } }); return o; }
$('go').onclick=async()=>{ $('go').disabled=true; msg(_('Adding page numbers…')); try{
  const { PDFDocument, StandardFonts, degrees, rgb }=await pdfLib(), doc=await PDFDocument.load(await file.arrayBuffer()), font=await doc.embedFont(StandardFonts.Helvetica), pages=doc.getPages();
  const list=pageList($('range').value,pages.length).sort((a,b)=>a-b), first=Math.max(0,Math.floor(+$('first').value||0)), size=Math.min(36,Math.max(6,+$('size').value||11)), m=Math.min(40,Math.max(3,+$('margin').value||10))*72/25.4, last=first+list.length-1, st=$('style').value, pos=$('pos').value;
  list.forEach((num,k)=>{ const v=first+k, t=st==='p'?'Page '+v:st==='t'?v+' / '+last:st==='pt'?'Page '+v+' of '+last:st==='r'?roman(v):String(v), p=pages[num-1], s=seen(p), w=font.widthOfTextAtSize(t,size), x=pos[1]==='l'?m:pos[1]==='r'?s.w-m-w:(s.w-w)/2, y=pos[0]==='b'?m:s.h-m-size*0.72, a=s.at(x,y); p.drawText(t,{x:a.x,y:a.y,size,font,color:rgb(.1,.1,.1),rotate:degrees(s.r)}); });
  save(new Blob([await doc.save()],{type:'application/pdf'}),stem(file)+'-numbered.pdf'); msg(_('Numbered pages: {a} of {b}, from {c} to {d}.',{a:list.length,b:pages.length,c:st==='r'?roman(first):first,d:st==='r'?roman(last):last}),'ok'); done();
}catch(e){ msg(why(e),'error'); } $('go').disabled=false; };
`, LIB + PDF)}`,
    },
    {
      path: "/protect-pdf.html", file: "protect-pdf.html", category: "documents",
      title: "Password Protect or Unlock a PDF — Free, No Upload",
      desc: "Lock a PDF with a password, or remove a password you know. AES-256 encryption runs in your browser, so the file and the password are not uploaded.",
      card: "Lock or unlock PDF", cardDesc: "Add or remove a PDF password.",
      body: String.raw`<h1>Lock or unlock a PDF</h1>${ad}
<div class="tool-panel" data-no-live>
<div class="seg" role="radiogroup" aria-label="What do you want to do?"><label><input type="radio" name="mode" value="lock" checked /> Add a password</label><label><input type="radio" name="mode" value="unlock" /> Remove a password I know</label></div>
<label for="file">Choose a PDF</label>
<input id="file" type="file" accept="application/pdf,.pdf" />
<label for="pw" id="pwLabel">New password</label>
<input id="pw" type="password" autocomplete="off" maxlength="120" />
<div id="again"><label for="pw2">Repeat the password</label><input id="pw2" type="password" autocomplete="off" maxlength="120" /></div>
<label><input type="checkbox" id="see" /> Show the password</label>
<div class="row"><button type="button" class="primary" id="go" disabled>Lock PDF</button></div>
<p class="tool-hint">We can't recover a forgotten password. Keep a copy of the original file.</p>
${status}
</div>
${wrap(String.raw`
let file=null; const mode=()=>document.querySelector('input[name="mode"]:checked').value;
const lib=()=>import(CDN+'@cantoo/pdf-lib@2.11.1/+esm');
$('file').onchange=()=>{ file=$('file').files[0]; const ok=!!file&&isPdf(file); $('go').disabled=!ok; msg(!file?'':ok?file.name+' · '+kb(file.size):_('Please choose a PDF file.'),ok||!file?'':'error'); };
document.querySelectorAll('input[name="mode"]').forEach(r=>r.addEventListener('change',()=>{ const l=mode()==='lock'; $('again').hidden=!l; $('pwLabel').textContent=l?_('New password'):_('Current password'); $('go').textContent=l?_('Lock PDF'):_('Unlock PDF'); msg(''); }));
$('see').onchange=()=>{ $('pw').type=$('pw2').type=$('see').checked?'text':'password'; };
$('go').onclick=async()=>{ const l=mode()==='lock', pw=$('pw').value; if(!pw) return msg(_('Type the password first.'),'error'); if(l&&pw!==$('pw2').value) return msg(_('The two passwords are not the same.'),'error');
  $('go').disabled=true; msg(l?_('Locking the PDF…'):_('Unlocking the PDF…'));
  try{ const { PDFDocument }=await lib(), data=await file.arrayBuffer();
    if(l){ let doc; try{ doc=await PDFDocument.load(data); }catch(e){ if(/encrypt|password/i.test(e.message||'')) throw new Error(_('This PDF already has a password. Remove it first.')); throw e; } doc.encrypt({userPassword:pw,ownerPassword:pw}); save(new Blob([await doc.save()],{type:'application/pdf'}),stem(file)+'-locked.pdf'); msg(_('Locked. Open the new file once to test the password.'),'ok'); done(); }
    else { const probe=await PDFDocument.load(data,{ignoreEncryption:true}); if(!probe.isEncrypted) throw new Error(_('This PDF has no password.')); let doc; try{ doc=await PDFDocument.load(data,{password:pw}); }catch(e){ throw new Error(/password|decrypt|incorrect/i.test(e.message||'')?_('The password is not correct.'):(e.message||_('This PDF could not be unlocked.'))); } save(new Blob([await doc.save()],{type:'application/pdf'}),stem(file)+'-unlocked.pdf'); msg(_('Unlocked. The new file opens without a password.'),'ok'); done(); }
  }catch(e){ const m=e.message||''; msg(/already has|not correct|has no/.test(m)?m:why(e),'error'); } $('go').disabled=false; };
`, LIB + PDF)}`,
    },
    {
      path: "/add-watermark.html", file: "add-watermark.html", category: "documents",
      title: "Add Watermark to PDF or Photo — Free Text Watermark",
      desc: "Add a text watermark to a PDF or photo in your browser. Set the text, size, angle, colour and transparency, or repeat it across the page. No upload.",
      card: "Add watermark", cardDesc: "Text watermark on PDFs and photos.",
      body: String.raw`<h1>Add a watermark to a PDF or photo</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose a PDF, JPG or PNG</label>
<input id="file" type="file" accept="application/pdf,.pdf,image/jpeg,image/png,image/webp" />
<label for="text">Watermark text</label>
<input id="text" type="text" maxlength="80" value="COPY" autocomplete="off" />
<div class="two-col">
<div><label for="where">Where</label><select id="where"><option value="c">Once, in the middle</option><option value="t">Repeated across the page</option><option value="br">Bottom right corner</option></select></div>
<div><label for="color">Colour</label><input id="color" type="color" value="#b00020" /></div>
<div><label for="size">Size</label><input id="size" type="range" min="2" max="20" step="0.5" value="9" /></div>
<div><label for="alpha">Strength</label><input id="alpha" type="range" min="5" max="100" step="5" value="25" /></div>
<div><label for="angle">Angle</label><input id="angle" type="range" min="-90" max="90" step="5" value="45" /></div>
</div>
<canvas id="view" hidden style="display:block;max-width:100%;height:auto;margin:12px 0;border:1px solid var(--line)" aria-label="Preview of the first page"></canvas>
<div class="row"><button type="button" class="primary" id="go" disabled>Download with watermark</button></div>
${status}
</div>
${wrap(String.raw`
let file=null, base=null, pdf=false, count=0, run=0; const view=$('view'); view.style.display='none';
/* Draws only the watermark on a transparent canvas, so any script the browser can show also works in a PDF. */
function mark(w,h){ const c=document.createElement('canvas'); c.width=Math.max(1,Math.round(w)); c.height=Math.max(1,Math.round(h)); const x=c.getContext('2d'), t=$('text').value.trim(); if(!t) return c; const s=Math.max(6,Math.min(c.width,c.height)*$('size').value/100), a=-$('angle').value*Math.PI/180, where=$('where').value; x.font='700 '+s+'px system-ui,Arial,sans-serif'; x.fillStyle=$('color').value; x.globalAlpha=$('alpha').value/100; x.textBaseline='middle'; const tw=x.measureText(t).width;
  if(where==='br'){ x.textAlign='right'; x.fillText(t,c.width-s*.6,c.height-s*.9); return c; }
  x.textAlign='center'; x.translate(c.width/2,c.height/2); x.rotate(a); if(where==='c'){ x.fillText(t,0,0); return c; }
  const d=Math.hypot(c.width,c.height), gx=tw+s*2, gy=s*3.4; for(let r=-Math.ceil(d/2/gy);r<=Math.ceil(d/2/gy);r++) for(let k=-Math.ceil(d/2/gx)-1;k<=Math.ceil(d/2/gx)+1;k++) x.fillText(t,k*gx+(r%2?gx/2:0),r*gy); return c; }
function show(){ if(!base) return; const w=Math.min(700,base.width), h=w*base.height/base.width; view.width=Math.round(w); view.height=Math.round(h); const x=view.getContext('2d'); x.drawImage(base,0,0,view.width,view.height); x.drawImage(mark(view.width,view.height),0,0); view.style.display='block'; view.hidden=false; }
$('file').onchange=async()=>{ const mine=++run; file=$('file').files[0]; base=null; view.style.display='none'; $('go').disabled=true; if(!file) return msg(''); msg(_('Opening the file…')); try{ pdf=isPdf(file); if(pdf){ const m=await pdfJs(), d=await m.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise; const c=await draw(d,1,700); if(mine!==run) return; count=d.numPages; base=c; } else { if(!/^image[/]/.test(file.type)) throw new Error(_('Please choose a PDF, JPG or PNG file.')); const i=await loadImg(file); if(mine!==run) return; const c=document.createElement('canvas'); c.width=i.naturalWidth; c.height=i.naturalHeight; c.getContext('2d').drawImage(i,0,0); base=c; } $('go').disabled=false; show(); msg(pdf?_('Pages: {n}. The preview shows page 1.',{n:count}):base.width+' × '+base.height+' px'); }catch(e){ if(mine===run) msg(why(e),'error'); } };
['text','where','color','size','alpha','angle'].forEach(i=>$(i).addEventListener('input',show));
$('go').onclick=async()=>{ if(!$('text').value.trim()) return msg(_('Type the watermark text first.'),'error'); $('go').disabled=true; msg(_('Adding the watermark…')); try{
  if(pdf){ const { PDFDocument, degrees }=await pdfLib(), doc=await PDFDocument.load(await file.arrayBuffer()), made=new Map(); for(const p of doc.getPages()){ const s=seen(p), key=Math.round(s.w)+'x'+Math.round(s.h); if(!made.has(key)){ const k=Math.min(2,3000/Math.max(s.w,s.h)); made.set(key,await doc.embedPng(await (await toBlob(mark(s.w*k,s.h*k),'image/png')).arrayBuffer())); } const a=s.at(0,0); p.drawImage(made.get(key),{x:a.x,y:a.y,width:s.w,height:s.h,rotate:degrees(s.r)}); } save(new Blob([await doc.save()],{type:'application/pdf'}),stem(file)+'-watermark.pdf'); msg(_('Watermark added. Pages: {n}.',{n:doc.getPageCount()}),'ok'); }
  else { const png=file.type==='image/png', c=document.createElement('canvas'); c.width=base.width; c.height=base.height; const x=c.getContext('2d'); if(!png){ x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); } x.drawImage(base,0,0); x.drawImage(mark(c.width,c.height),0,0); save(await toBlob(c,png?'image/png':'image/jpeg',.92),stem(file)+'-watermark.'+(png?'png':'jpg')); msg(_('Saved at the original size, {w} × {h} px.',{w:c.width,h:c.height}),'ok'); }
  done(); }catch(e){ msg(why(e),'error'); } $('go').disabled=false; };
`, LIB + PDF)}`,
    },
    {
      path: "/heic-to-jpg.html", file: "heic-to-jpg.html", category: "documents",
      title: "HEIC to JPG Converter — iPhone Photos, No Upload",
      desc: "Convert HEIC photos from an iPhone to JPG or PNG in your browser. Convert many at once, choose the quality and download a ZIP. No upload or sign-up.",
      card: "HEIC to JPG", cardDesc: "Convert iPhone photos to JPG.",
      body: String.raw`<h1>HEIC to JPG converter</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose HEIC or HEIF photos</label>
<input id="file" type="file" accept=".heic,.heif,image/heic,image/heif" multiple />
<div class="two-col">
<div><label for="fmt">Save as</label><select id="fmt"><option value="image/jpeg">JPG</option><option value="image/png">PNG</option></select></div>
<div><label for="q">JPG quality</label><select id="q"><option value="0.95">High</option><option value="0.85" selected>Good, smaller file</option><option value="0.7">Small file</option></select></div>
</div>
<div class="row"><button type="button" class="primary" id="go" disabled>Convert</button><button type="button" class="btn-link" id="zip" hidden>Download all (ZIP)</button></div>
${status}
<div class="thumbs" id="thumbs"></div>
</div>
${wrap(String.raw`
let files=[], out=[], urls=[];
function reset(){ urls.forEach(u=>URL.revokeObjectURL(u)); urls=[]; out=[]; $('thumbs').innerHTML=''; $('zip').hidden=true; }
$('file').onchange=()=>{ reset(); files=[...$('file').files]; $('go').disabled=!files.length; msg(files.length?files.length+' photo'+(files.length>1?'s':'')+' · '+kb(files.reduce((a,f)=>a+f.size,0)):''); };
$('go').onclick=async()=>{ reset(); $('go').disabled=true; msg(_('Loading the converter…')); const type=$('fmt').value, ext=type==='image/png'?'png':'jpg', bad=[]; try{
  const { heicTo, isHeic }=await import(CDN+'heic-to@1.6.7/dist/heic-to.js'); const used={};
  for(let i=0;i<files.length;i++){ const f=files[i]; msg(_('Converting {a} of {b}…',{a:i+1,b:files.length})); try{ if(!(await isHeic(f))) throw new Error('not heic'); const b=await heicTo({blob:f,type,quality:+$('q').value}); let base=f.name.replace(/[.][^.]+$/,''); used[base]=(used[base]||0)+1; if(used[base]>1) base+='-'+used[base]; const name=base+'.'+ext, u=URL.createObjectURL(b); out.push({name,b}); urls.push(u); const fig=document.createElement('figure'); fig.className='thumb'; const im=document.createElement('img'); im.src=u; im.alt=name; const cap=document.createElement('figcaption'), sp=document.createElement('span'), a=document.createElement('a'); sp.textContent=name+' · '+kb(b.size); a.className='thumb-dl'; a.href=u; a.download=name; a.textContent=_('Download'); cap.append(sp,a); fig.append(im,cap); $('thumbs').append(fig); }catch(e){ bad.push(f.name); } }
  $('zip').hidden=out.length<2; msg((out.length?_('Photos converted: {n}.',{n:out.length})+' ':'')+(bad.length?_('Could not convert: {a}. Check that these are HEIC files.',{a:bad.join(', ')}):''),bad.length?'error':'ok'); if(out.length) done();
}catch(e){ msg(_('The converter could not be loaded. Check your connection and try again.'),'error'); } $('go').disabled=false; };
$('zip').onclick=async()=>{ try{ const Z=await loadZip(), z=new Z(); out.forEach(o=>z.file(o.name,o.b)); save(await z.generateAsync({type:'blob'}),'converted-photos.zip'); }catch(e){ msg(e.message,'error'); } };
`)}`,
    },
    {
      path: "/exam-photo-resizer.html", file: "exam-photo-resizer.html", category: "documents",
      title: "Exam Photo and Signature Resizer — Exact Pixels and KB",
      desc: "Resize a photo or signature for an exam form. Set the exact pixels and the KB range, crop with a preview and download a JPG. Free, with no upload.",
      card: "Exam photo resizer", cardDesc: "Exact pixels and KB for exam forms.",
      body: String.raw`<h1>Exam photo and signature resizer</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose your photo or signature</label>
<input id="file" type="file" accept="image/*" />
<label for="preset">Size</label>
<select id="preset"><option value="200,230,20,50,200">Photo: 200 × 230 px, 20 to 50 KB</option><option value="140,60,10,20,200">Signature: 140 × 60 px, 10 to 20 KB</option><option value="413,531,20,100,300">Photo: 3.5 × 4.5 cm at 300 dpi, 20 to 100 KB</option><option value="">Type my own size</option></select>
<div class="two-col">
<div><label for="w">Width (px)</label><input id="w" type="number" min="20" max="4000" value="200" /></div>
<div><label for="h">Height (px)</label><input id="h" type="number" min="20" max="4000" value="230" /></div>
<div><label for="min">Smallest size (KB)</label><input id="min" type="number" min="0" max="5000" value="20" /></div>
<div><label for="max">Largest size (KB)</label><input id="max" type="number" min="1" max="5000" value="50" /></div>
<div><label for="dpi">Print resolution (dpi)</label><input id="dpi" type="number" min="72" max="600" value="200" /></div>
<div><label for="zoom">Zoom</label><input id="zoom" type="range" min="1" max="4" step="0.01" value="1" /></div>
</div>
<p class="tool-hint">Check the notice of your exam for the exact numbers. Drag the picture to move it inside the frame.</p>
<canvas id="view" style="display:none;max-width:100%;touch-action:none;cursor:move;border:1px solid var(--line)" aria-label="Preview. Drag to move the picture."></canvas>
<div class="row"><button type="button" class="primary" id="go" disabled>Make the JPG</button></div>
${status}
</div>
${wrap(String.raw`
let img=null, name='photo', px=.5, py=.5, grab=null; const view=$('view'); const num=(i,a,b,d)=>{ const v=Math.round(+$(i).value); return isFinite(v)&&$(i).value!==''?Math.min(b,Math.max(a,v)):d; };
const W=()=>num('w',20,4000,200), H=()=>num('h',20,4000,230);
function crop(){ const w=W(), h=H(), k=Math.min(img.naturalWidth/w,img.naturalHeight/h)/$('zoom').value, sw=w*k, sh=h*k; return [(img.naturalWidth-sw)*px,(img.naturalHeight-sh)*py,sw,sh]; }
function paint(c,w,h){ const x=c.getContext('2d'); c.width=w; c.height=h; x.fillStyle='#fff'; x.fillRect(0,0,w,h); x.imageSmoothingQuality='high'; const r=crop(); let s=img, a=r; /* halve large photos in steps, for a sharp small picture */ if(r[2]>w*2){ let cw=Math.round(r[2]/2), ch=Math.round(r[3]/2), t=document.createElement('canvas'); t.width=cw; t.height=ch; let y=t.getContext('2d'); y.fillStyle='#fff'; y.fillRect(0,0,cw,ch); y.imageSmoothingQuality='high'; y.drawImage(img,r[0],r[1],r[2],r[3],0,0,cw,ch); while(cw>w*2){ const n=document.createElement('canvas'); n.width=Math.round(cw/2); n.height=Math.round(ch/2); y=n.getContext('2d'); y.imageSmoothingQuality='high'; y.drawImage(t,0,0,n.width,n.height); t=n; cw=n.width; ch=n.height; } s=t; a=[0,0,cw,ch]; } x.drawImage(s,a[0],a[1],a[2],a[3],0,0,w,h); }
function show(){ if(!img) return; const w=W(), h=H(), k=Math.min(420/w,420/h); view.style.display='block'; paint(view,Math.max(1,Math.round(w*k)),Math.max(1,Math.round(h*k))); }
$('file').onchange=async()=>{ const f=$('file').files[0]; img=null; $('go').disabled=true; view.style.display='none'; if(!f) return msg(''); try{ img=await loadImg(f); name=f.name.replace(/[.][^.]+$/,''); px=py=.5; $('zoom').value=1; $('go').disabled=false; show(); msg(_('Your picture is {w} × {h} px, {k}.',{w:img.naturalWidth,h:img.naturalHeight,k:kb(f.size)})); }catch(e){ msg(/hei[cf]/i.test(f.name+f.type)?_('This is a HEIC photo. Convert it to JPG first with the HEIC to JPG tool.'):e.message,'error'); } };
$('preset').onchange=()=>{ const v=$('preset').value; if(v){ const a=v.split(','); ['w','h','min','max','dpi'].forEach((i,k)=>{ $(i).value=a[k]; }); show(); } };
['w','h','min','max','dpi'].forEach(i=>$(i).addEventListener('input',()=>{ $('preset').value=''; show(); })); $('zoom').oninput=show;
view.addEventListener('pointerdown',e=>{ view.setPointerCapture(e.pointerId); grab={x:e.clientX,y:e.clientY,px,py}; });
view.addEventListener('pointermove',e=>{ if(!grab||!img) return; const r=view.getBoundingClientRect(), c=crop(), fx=img.naturalWidth-c[2], fy=img.naturalHeight-c[3]; if(fx>1) px=Math.min(1,Math.max(0,grab.px-(e.clientX-grab.x)/r.width*c[2]/fx)); if(fy>1) py=Math.min(1,Math.max(0,grab.py-(e.clientY-grab.y)/r.height*c[3]/fy)); show(); });
['pointerup','pointercancel'].forEach(t=>view.addEventListener(t,()=>{ grab=null; }));
async function stamp(b,d){ const u=new Uint8Array(await b.arrayBuffer()); if(u[2]===255&&u[3]===224&&u[6]===74&&u[7]===70){ u[13]=1; u[14]=u[16]=d>>8; u[15]=u[17]=d&255; } return new Blob([u],{type:'image/jpeg'}); }
$('go').onclick=async()=>{ if(!img) return; const w=W(), h=H(), lo=num('min',0,5000,0)*1024, hi=num('max',1,5000,50)*1000, d=num('dpi',72,600,200); if(lo>hi) return msg(_('The smallest size is larger than the largest size.'),'error'); $('go').disabled=true; try{ const c=document.createElement('canvas'); paint(c,w,h); let best=await toBlob(c,'image/jpeg',1); if(best.size>hi){ let a=.02, z=1; best=null; for(let i=0;i<9;i++){ const q=(a+z)/2, b=await toBlob(c,'image/jpeg',q); if(b.size<=hi){ best=b; a=q; } else z=q; } }
  if(!best) msg(_('This many pixels does not fit in {n} KB. Use fewer pixels or a larger limit.',{n:$('max').value}),'error');
  else { best=await stamp(best,d); save(best,name+'-'+w+'x'+h+'.jpg'); if(best.size<lo) msg(_('Saved, but the file is only {k}. The form asks for at least {n} KB. Use more pixels if the form allows it, or a photo with more detail.',{k:kb(best.size),n:$('min').value}),'error'); else { msg(_('Saved: {w} × {h} px, {k}. Open it and check that it is clear.',{w,h,k:kb(best.size)}),'ok'); done(); } } }catch(e){ msg(e.message,'error'); } $('go').disabled=false; };
`)}`,
    },
    {
      path: "/photo-metadata-viewer.html", file: "photo-metadata-viewer.html", category: "documents",
      title: "Photo Metadata Viewer — See and Remove EXIF and Location",
      desc: "See the camera, date and GPS location hidden in a photo, then remove them without losing quality. It works in your browser and the photo is not uploaded.",
      card: "Photo metadata viewer", cardDesc: "See and remove EXIF and GPS data.",
      body: String.raw`<h1>Photo metadata viewer and remover</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose a photo</label>
<input id="file" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,image/tiff,.heic,.heif,.tif,.tiff" />
${status}
<div class="table-wrap"><table id="table" hidden><tbody id="rows"></tbody></table></div>
<p id="map" hidden><a id="mapLink" target="_blank" rel="noopener noreferrer">Open this location on a map</a></p>
<div class="row"><button type="button" class="primary" id="go" disabled>Download without metadata</button></div>
<p class="tool-hint">You can remove data from JPG, PNG and WebP photos. The picture itself is not compressed again.</p>
</div>
${wrap(String.raw`
let file=null;
function clean(u){ const cat=(a)=>{ let n=0; a.forEach(x=>n+=x.length); const o=new Uint8Array(n); n=0; a.forEach(x=>{ o.set(x,n); n+=x.length; }); return o; }, txt=(o,n)=>String.fromCharCode(...u.subarray(o,o+n)), v=new DataView(u.buffer,u.byteOffset,u.byteLength);
  if(u[0]===255&&u[1]===216){ const keep=[]; let p=2, turn=1; while(p<u.length){ if(u[p]!==255) throw new Error('broken'); while(u[p+1]===255) p++; const m=u[p+1]; if(m===217){ keep.push(u.subarray(p,p+2)); break; } const len=v.getUint16(p+2), end=p+2+len; if(m===225&&txt(p+4,4)==='Exif') turn=facing(u.subarray(p+10,end))||turn; const icc=m===226&&txt(p+4,11)==='ICC_PROFILE', drop=(m>=225&&m<=239&&!icc&&m!==238)||m===254; if(!drop) keep.push(u.subarray(p,end)); p=end; if(m===218){ let q=p; while(q<u.length-1&&!(u[q]===255&&u[q+1]!==0&&u[q+1]!==255&&!(u[q+1]>=208&&u[q+1]<=215))) q++; if(q>=u.length-1) q=u.length; keep.push(u.subarray(p,q)); p=q; } }
    const head=[u.subarray(0,2)]; let rest=keep; if(rest[0]&&rest[0][1]===224){ head.push(rest[0]); rest=rest.slice(1); } if(turn>1) head.push(new Uint8Array([255,225,0,34,69,120,105,102,0,0,77,77,0,42,0,0,0,8,0,1,1,18,0,3,0,0,0,1,0,turn,0,0,0,0,0,0])); return {b:cat([...head,...rest]),type:'image/jpeg',ext:'jpg'}; }
  if(txt(1,3)==='PNG'){ const keep=[u.subarray(0,8)]; let p=8; while(p+8<=u.length){ const n=v.getUint32(p)+12, t=txt(p+4,4); if(!['eXIf','tEXt','iTXt','zTXt','tIME'].includes(t)) keep.push(u.subarray(p,p+n)); p+=n; if(t==='IEND') break; } return {b:cat(keep),type:'image/png',ext:'png'}; }
  if(txt(0,4)==='RIFF'&&txt(8,4)==='WEBP'){ const keep=[]; let p=12; while(p+8<=u.length){ const s=v.getUint32(p+4,true), n=8+s+(s&1), t=txt(p,4); let c=u.slice(p,p+n); if(t==='VP8X') c[8]&=~12; if(t!=='EXIF'&&t!=='XMP ') keep.push(c); p+=n; } const body=cat(keep), h=new Uint8Array(12); h.set(u.subarray(0,12)); new DataView(h.buffer).setUint32(4,body.length+4,true); return {b:cat([h,body]),type:'image/webp',ext:'webp'}; }
  return null; }
function facing(t){ const v=new DataView(t.buffer,t.byteOffset,t.byteLength), le=t[0]===73; try{ const o=v.getUint32(4,le), n=v.getUint16(o,le); for(let i=0;i<n;i++) if(v.getUint16(o+2+i*12,le)===274) return v.getUint16(o+10+i*12,le); }catch(e){} return 0; }
const when=d=>d instanceof Date&&!isNaN(d)?d.toLocaleString('en-GB',{dateStyle:'long',timeStyle:'short'}):d;
async function read(f){ const x=await import(CDN+'exifr@7.1.3/dist/full.esm.mjs'), e=x.default||x; return {d:(await e.parse(f,{tiff:true,exif:true,gps:true,iptc:true,xmp:true,icc:false}).catch(()=>null))||{},g:await e.gps(f).catch(()=>null)}; }
$('file').onchange=async()=>{ file=$('file').files[0]; $('table').hidden=$('map').hidden=true; $('go').disabled=true; if(!file) return msg(''); msg(_('Reading the photo…')); try{ const {d,g}=await read(file), rows=[], add=(k,v)=>{ if(v!==undefined&&v!==null&&v!=='') rows.push([k,String(v)]); }; const gps=g&&isFinite(g.latitude)&&isFinite(g.longitude);
  add(_('Location'),gps?g.latitude.toFixed(5)+', '+g.longitude.toFixed(5):null); add(_('Date taken'),when(d.DateTimeOriginal||d.CreateDate)); add(_('Camera or phone'),[d.Make,d.Model].filter(Boolean).join(' ')); add(_('Lens'),d.LensModel); add(_('Exposure'),d.ExposureTime?(d.ExposureTime<1?'1/'+Math.round(1/d.ExposureTime):d.ExposureTime)+' s':null); add(_('Aperture'),d.FNumber?'f/'+d.FNumber:null); add('ISO',d.ISO); add(_('Focal length'),d.FocalLength?d.FocalLength+' mm':null); add(_('Software'),d.Software||d.CreatorTool); add(_('Author'),d.Artist||d.Byline||(d.creator&&String(d.creator))); add(_('Copyright'),d.Copyright||d.CopyrightNotice); add(_('Description'),d.ImageDescription||(d.description&&(d.description.value||d.description))); add(_('Changed on'),when(d.ModifyDate)); const hidden=rows.length; add(_('File size'),kb(file.size));
  $('rows').replaceChildren(...rows.map(r=>{ const tr=document.createElement('tr'), a=document.createElement('th'), b=document.createElement('td'); a.scope='row'; a.textContent=r[0]; b.textContent=r[1]; tr.append(a,b); return tr; })); $('table').hidden=false; if(gps){ $('mapLink').href='https://www.openstreetmap.org/?mlat='+g.latitude+'&mlon='+g.longitude+'#map=15/'+g.latitude+'/'+g.longitude; $('map').hidden=false; }
  const u=new Uint8Array(await file.arrayBuffer()); const can=(u[0]===255&&u[1]===216)||u[0]===137||(u[0]===82&&u[8]===87); $('go').disabled=!can; msg(gps?_('This photo contains the place where it was taken.'):hidden?_('Details found: {n}. There is no location in this photo.',{n:hidden}):_('No camera details or location found in this photo.'),gps?'error':'ok'); done(); if(!can) msg($('status').textContent+' '+_('To remove data from this format, convert it to JPG first.'),gps?'error':''); }catch(e){ msg(_('This photo could not be read.'),'error'); } };
$('go').onclick=async()=>{ try{ const r=clean(new Uint8Array(await file.arrayBuffer())); if(!r) throw 0; const blob=new Blob([r.b],{type:r.type}); await createImageBitmap(blob); save(blob,file.name.replace(/[.][^.]+$/,'')+'-clean.'+r.ext); msg(_('Saved a copy without the location, date and camera details. Data removed: {k}.',{k:kb(file.size-r.b.length)}),'ok'); }catch(e){ msg(_('The data could not be removed from this file.'),'error'); } };
`)}`,
    },
    {
      path: "/citation-generator.html", file: "citation-generator.html", category: "student",
      title: "Citation Generator — APA 7, MLA 9 and Chicago",
      desc: "Create a citation for a website, book or journal article in APA 7, MLA 9 or Chicago style, with the in-text citation. Free, with no sign-up.",
      card: "Citation generator", cardDesc: "APA, MLA and Chicago references.",
      body: String.raw`<h1>Citation generator</h1>${ad}
<div class="tool-panel" data-no-live>
<div class="two-col">
<div><label for="style">Style</label><select id="style"><option value="apa">APA 7</option><option value="mla">MLA 9</option><option value="chi">Chicago 18 (author-date)</option></select></div>
<div><label for="type">Source</label><select id="type"><option value="web">Website</option><option value="book">Book</option><option value="art">Journal article</option></select></div>
</div>
<label for="authors">Authors, one on each line (First Last)</label>
<textarea id="authors" rows="3" placeholder="Meera K. Joshi"></textarea>
<label for="title">Title</label><input id="title" type="text" autocomplete="off" />
<label for="box" id="boxLabel">Website name</label><input id="box" type="text" autocomplete="off" />
<div class="two-col">
<div><label for="year">Year</label><input id="year" type="text" inputmode="numeric" maxlength="4" autocomplete="off" /></div>
<div data-for="web"><label for="date">Month and day (optional)</label><input id="date" type="text" placeholder="January 5" autocomplete="off" /></div>
<div data-for="book"><label for="ed">Edition (optional)</label><input id="ed" type="text" placeholder="2nd" autocomplete="off" /></div>
<div data-for="art"><label for="vol">Volume</label><input id="vol" type="text" autocomplete="off" /></div>
<div data-for="art"><label for="iss">Issue</label><input id="iss" type="text" autocomplete="off" /></div>
<div data-for="art"><label for="pp">Pages</label><input id="pp" type="text" placeholder="45-67" autocomplete="off" /></div>
</div>
<div data-for="web art"><label for="url" id="urlLabel">Web address</label><input id="url" type="text" autocomplete="off" /></div>
<div class="row"><button type="button" class="primary" id="go">Create citation</button><button type="button" class="btn-link" id="copy" hidden>Copy reference</button></div>
${status}
<div id="result" hidden><p><strong>Reference list</strong></p><p id="ref" style="padding-left:2em;text-indent:-2em;overflow-wrap:anywhere"></p><p><strong>In the text</strong></p><p id="cite"></p></div>
</div>
${wrap(String.raw`
const val=i=>$(i).value.trim(), esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])), it=s=>'<em>'+s+'</em>', end=s=>/[.?!]$/.test(s.replace(/<[^>]+>|[”"]/g,''))?s:s+'.';
const M=['January','February','March','April','May','June','July','August','September','October','November','December'], S=['Jan.','Feb.','Mar.','Apr.','May','June','July','Aug.','Sept.','Oct.','Nov.','Dec.'];
function type(){ const t=$('type').value; document.querySelectorAll('[data-for]').forEach(e=>{ e.hidden=!e.dataset.for.split(' ').includes(t); }); $('boxLabel').textContent=t==='web'?_('Website name'):t==='book'?_('Publisher'):_('Journal name'); $('urlLabel').textContent=t==='art'?_('DOI or web address (optional)'):_('Web address'); }
$('type').onchange=type; type();
function people(){ const small=/^(de|da|di|del|della|van|von|der|den|la|le|bin|al|el)$/i; return val('authors').split(/\n|[;；؛]/).map(s=>s.trim().replace(/[，،]/g,',')).filter(Boolean).map(s=>{ if(s.includes(',')){ const i=s.indexOf(','); return {l:s.slice(0,i).trim(),f:s.slice(i+1).trim()}; } const w=s.split(/\s+/); if(w.length===1) return {l:s,f:''}; let k=w.length-1; while(k>1&&small.test(w[k-1])) k--; return {l:w.slice(k).join(' '),f:w.slice(0,k).join(' ')}; }); }
const ini=f=>f.split(/\s+/).filter(Boolean).map(w=>w.split('-').map(x=>x[0].toUpperCase()+'.').join('-')).join(' '), turned=p=>esc(p.f?p.l+', '+p.f:p.l), plain=p=>esc(p.f?p.f+' '+p.l:p.l);
function apaNames(a){ const n=a.map(p=>esc(p.f?p.l+', '+ini(p.f):p.l)); if(n.length<2) return n[0]||''; if(n.length>20) return n.slice(0,19).join(', ')+', . . . '+n[n.length-1]; return n.slice(0,-1).join(', ')+', &amp; '+n[n.length-1]; }
function mlaNames(a){ return !a.length?'':a.length===1?turned(a[0]):a.length===2?turned(a[0])+', and '+plain(a[1]):turned(a[0])+', et al'; }
function chiNames(a){ if(!a.length) return ''; if(a.length===1) return turned(a[0]); const many=a.length>6, u=many?a.slice(0,3):a, n=u.map((p,i)=>i?plain(p):turned(p)); return many?n.join(', ')+', et al':n.slice(0,-1).join(', ')+', and '+n[n.length-1]; }
function day(s){ const m=s.match(/([A-Za-z]+)\.?\s*(\d{1,2})?|(\d{1,2})\s+([A-Za-z]+)/); if(!s||!m) return null; const x=s.match(/^(\d{1,2})\s+([A-Za-z]+)/), w=(x?x[2]:m[1]||'').slice(0,3).toLowerCase(), i=M.findIndex(k=>k.slice(0,3).toLowerCase()===w); if(i<0) return null; return {m:i,d:x?x[1]:m[2]||''}; }
function build(){ const st=$('style').value, t=$('type').value, a=people(), ti=esc(val('title')), b=esc(val('box')), y=esc(val('year')), d=t==='web'?day(val('date')):null, pp=esc(val('pp')).replace(/\s*[-–]\s*/g,'–'), vol=esc(val('vol')), iss=esc(val('iss')), ed=esc(val('ed').replace(/\s*ed(ition)?\.?$/i,'')); let u=t==='book'?'':val('url'); if(/^(doi:\s*)?10\.\d{4,}/i.test(u)) u='https://doi.org/'+u.replace(/^doi:\s*/i,''); u=esc(u); const now=new Date(), L=a.map(p=>esc(p.l)), org=a.length===1&&!a[0].f&&a[0].l===val('box'); let r='', c='';
  if(st==='apa'){ const yr=y||'n.d.', full=d&&y?yr+', '+M[d.m]+(d.d?' '+d.d:''):yr, head=t==='art'?ti:it(ti), who=apaNames(a), start=who?end(who)+' ('+full+'). ':'';
    const body=t==='book'?head+(ed?' ('+ed+' ed.)':''):head; r=start?start+end(body)+' ':end(body)+' ('+full+'). '; if(t==='web') r+=(b&&!org?end(b)+' ':'')+u; if(t==='book') r+=b?end(b):''; if(t==='art') r+=it(b)+(vol?', '+it(vol):'')+(iss?(vol?'':', ')+'('+iss+')':'')+(pp?', '+pp:'')+'.'+(u?' '+u:'');
    const n=!L.length?(t==='art'?'“'+ti+',”':it(ti)+','):(L.length===1?L[0]:L.length===2?L[0]+' &amp; '+L[1]:L[0]+' et al.')+','; c='('+n+' '+yr+')'; }
  else if(st==='mla'){ const who=mlaNames(a), q='“'+end(ti)+'” ', date=(d&&y?(d.d?d.d+' ':'')+S[d.m]+' ':'')+y; r=who&&!org?end(who)+' ':''; if(t==='web'){ const bits=[b?it(b):'',date,u].filter(Boolean).join(', '); r+=q+end(bits); if(u) r+=' Accessed '+now.getDate()+' '+S[now.getMonth()]+' '+now.getFullYear()+'.'; } if(t==='book') r+=end(it(ti))+' '+end([ed?ed+' ed.':'',b,y].filter(Boolean).join(', ')); if(t==='art') r+=q+end([it(b),vol?'vol. '+vol:'',iss?'no. '+iss:'',y,pp?(/–|,/.test(pp)?'pp. ':'p. ')+pp:'',u].filter(Boolean).join(', '));
    c='('+(!L.length||org?(t==='book'?it(ti):'“'+ti+'”'):L.length===1?L[0]:L.length===2?L[0]+' and '+L[1]:L[0]+' et al.')+(t==='web'?'':' 45')+')'; }
  else { const yr=y||'n.d.', who=chiNames(a)||(t==='web'?b:''), q='“'+end(ti)+'” '; const lead=who?end(who)+' '+end(yr)+' ':''; if(t==='web'){ r=lead+q+(!lead?end(yr)+' ':'')+(b&&a.length&&!org?end(b)+' ':'')+(d&&y?end(M[d.m]+(d.d?' '+d.d+', ':' ')+y)+' ':y?'':'Accessed '+M[now.getMonth()]+' '+now.getDate()+', '+now.getFullYear()+'. ')+(u?u+'.':''); } if(t==='book') r=(lead||'')+end(it(ti))+' '+(lead?'':end(yr)+' ')+(ed?ed+' ed. ':'')+(b?end(b):''); if(t==='art') r=lead+q+(lead?'':end(yr)+' ')+it(b)+(vol?' '+vol:'')+(iss?' ('+iss+')':'')+(pp?': '+pp:'')+'.'+(u?' '+u+'.':'');
    c='('+(L.length?(L.length===1?L[0]:L.length===2?L[0]+' and '+L[1]:L[0]+' et al.'):(t==='web'&&b?b:t==='book'?it(ti):'“'+ti+'”'))+' '+yr+(t==='web'?'':', 45')+')'; }
  return [r.trim(),c]; }
$('go').onclick=()=>{ if(!val('title')) return msg(_('Type the title first.'),'error'); if($('type').value!=='web'&&!val('box')) return msg($('type').value==='book'?_('Type the publisher.'):_('Type the journal name.'),'error'); if(val('year')&&!/^\d{4}$/.test(val('year'))) return msg(_('Type the year with four digits.'),'error'); if($('type').value==='web'&&val('date')&&!day(val('date'))) return msg(_('Type the month in English, for example January 5.'),'error'); const r=build(); $('ref').innerHTML=r[0]; $('cite').innerHTML=r[1]; $('result').hidden=false; $('copy').hidden=false; msg($('type').value!=='web'&&$('style').value!=='apa'?_('In the text, replace 45 with the page you used.'):_('Check names and capital letters against your source.'),'ok'); done(); };
$('copy').onclick=async()=>{ const h=$('ref').innerHTML, t=$('ref').textContent; try{ await navigator.clipboard.write([new ClipboardItem({'text/html':new Blob([h],{type:'text/html'}),'text/plain':new Blob([t],{type:'text/plain'})})]); msg(_('Copied with italics.'),'ok'); }catch(e){ try{ await navigator.clipboard.writeText(t); msg(_('Copied.'),'ok'); }catch(x){ msg(_('Select the reference and copy it by hand.'),'error'); } } };
`)}`,
    },
    {
      path: "/file-checksum-checker.html", file: "file-checksum-checker.html", category: "developer",
      title: "File Checksum Checker — SHA-256, SHA-1 and MD5",
      desc: "Get the SHA-256, SHA-512, SHA-1 or MD5 checksum of a file and compare it with the one on the download page. Large files work, and nothing is uploaded.",
      card: "File checksum checker", cardDesc: "SHA-256 of any file, compare it.",
      body: String.raw`<h1>File checksum checker</h1>${ad}
<div class="tool-panel" data-no-live>
<label for="file">Choose a file</label>
<input id="file" type="file" />
<label for="want">Checksum from the download page (optional)</label>
<input id="want" type="text" autocomplete="off" spellcheck="false" />
<div class="row"><button type="button" class="primary" id="go" disabled>Calculate checksum</button></div>
<div class="progress" id="prog" hidden><span id="bar"></span></div>
${status}
<div class="table-wrap"><table id="table" hidden><tbody id="rows"></tbody></table></div>
</div>
${wrap(String.raw`
let file=null, sums=null, run=0;
$('file').onchange=()=>{ run++; file=$('file').files[0]; sums=null; $('table').hidden=true; $('go').disabled=!file; msg(file?file.name+' · '+kb(file.size):''); };
function compare(){ if(!sums) return; const w=$('want').value.toLowerCase().replace(/^\s*(sha-?\d+|md5)\s*[:=]\s*/,'').trim().split(/\s+/)[0]; if(!w) return msg(_('Done. Paste the checksum from the download page to compare.'),'ok'); if(!/^[0-9a-f]+$/.test(w)||![32,40,64,128].includes(w.length)) return msg(_('This is not a full MD5, SHA-1, SHA-256 or SHA-512 checksum. Copy it again.'),'error'); const hit=sums.find(s=>s[1]===w); if(hit) msg(_('Match. The file has the same {a} checksum.',{a:hit[0]}),'ok'); else msg(_('No match. The file is different from the one on the download page. Do not open it; download it again.'),'error'); }
$('want').oninput=compare;
$('go').onclick=async()=>{ const mine=++run; $('go').disabled=true; $('table').hidden=true; sums=null; $('prog').hidden=false; $('bar').style.width='0%'; msg(_('Reading the file…')); try{ const h=await import(CDN+'hash-wasm@4.12.0/+esm'), a=await Promise.all([h.createSHA256(),h.createSHA512(),h.createSHA1(),h.createMD5()]); a.forEach(x=>x.init()); const step=4194304; for(let p=0;p<file.size;p+=step){ const b=new Uint8Array(await file.slice(p,p+step).arrayBuffer()); a.forEach(x=>x.update(b)); if(mine!==run) return; $('bar').style.width=Math.round(Math.min(file.size,p+step)/file.size*100)+'%'; }
  sums=['SHA-256','SHA-512','SHA-1','MD5'].map((k,i)=>[k,a[i].digest('hex')]); $('rows').replaceChildren(...sums.map(s=>{ const tr=document.createElement('tr'), th=document.createElement('th'), td=document.createElement('td'), c=document.createElement('code'); th.scope='row'; th.textContent=s[0]; c.textContent=s[1]; c.style.overflowWrap='anywhere'; td.append(c); tr.append(th,td); return tr; })); $('table').hidden=false; compare(); done(); }catch(e){ if(mine===run) msg(_('The file could not be read. Check your connection and try again.'),'error'); } finally{ if(mine===run){ $('prog').hidden=true; $('go').disabled=!file; } } };
`)}`,
    },
  ];
}
