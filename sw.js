const CACHE="toolhq-shell-v1";
const PRECACHE=["/","/assets/site.css","/assets/site-ui.js","/assets/india-tax.js","/income-tax-calculator/","/emi-calculator/","/gst-calculator/"];
self.addEventListener("install",(e)=>{ e.waitUntil(caches.open(CACHE).then((c)=>c.addAll(PRECACHE)).then(()=>self.skipWaiting())); });
self.addEventListener("activate",(e)=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch",(e)=>{
  if(e.request.method!=="GET") return;
  const url=new URL(e.request.url);
  if(url.origin!==location.origin) return;
  if(!/\.(css|js|webmanifest|svg|png|ico)$/.test(url.pathname) && !PRECACHE.includes(url.pathname)) return;
  e.respondWith(caches.match(e.request).then((hit)=>hit||fetch(e.request).then((res)=>{ const copy=res.clone(); caches.open(CACHE).then((c)=>c.put(e.request,copy)); return res; })));
});
