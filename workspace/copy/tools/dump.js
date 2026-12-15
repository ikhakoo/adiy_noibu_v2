// usage: node dump.js OUTDIR Board [Board...]
const fs=require('fs'),path=require('path');const {chromium}=require('playwright');
const ROOT='/home/user/wireframe';const TOOLS=ROOT+'/tools';
const [OUT,...names]=process.argv.slice(2);
const canvas=JSON.parse(fs.readFileSync(ROOT+'/canvas.json','utf8')).boards;
const shell=(name)=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><script src="/__tools/dc-runtime.js"></script></head><body><script>window.__done=DC.renderBoard(${JSON.stringify(name)},null).then(()=>'ok',e=>'ERR '+(e&&e.stack||e));</script></body></html>`;
const TYPES={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json'};
const EXTRACT=()=>{
  const out=[];const push=(el,o)=>out.push(annotate(o,el));const INL=new Set(['inline','contents']);
  const SEP=new Set(['A','BUTTON','LABEL','INPUT','SELECT','TEXTAREA','IMG','SUMMARY','OPTION','VIDEO','IFRAME','H1','H2','H3','H4','H5','H6','P','LI','TD','TH','DT','DD','FIGCAPTION','BLOCKQUOTE','CITE','LEGEND','CAPTION']);
  const SKIP=new Set(['SCRIPT','STYLE','NOSCRIPT','TEMPLATE','svg','SVG','HEAD']);
  const disp=el=>{try{return getComputedStyle(el).display}catch(e){return 'block'}};
  const isInline=el=>{if(SEP.has(el.tagName))return false;const d=disp(el);return d==='inline'||d==='contents'||d==='inline-block'&&!el.querySelector('*:not(br):not(span):not(strong):not(em):not(b):not(i):not(sup):not(sub):not(small):not(u)')};
  const vis=el=>!!(el.getClientRects().length);
  // text of unit: text nodes + inline descendants, with <br> -> \n
  function unitText(el,links){let s='';for(const c of el.childNodes){if(c.nodeType===3)s+=c.nodeValue;else if(c.nodeType===1){if(SKIP.has(c.tagName))continue;if(c.tagName==='BR'){s+='\n';continue}
        if(isInline(c)||(c.tagName==='A'&&el.tagName!=='A'&&inlineCtx(el))){ if(c.tagName==='A'&&links)links.push({text:norm(c.textContent),href:c.getAttribute('href')}); s+=unitText(c,links);} }}return s}
  function norm(s){return s.replace(/[ \t\r\f\v ]*\n[ \t\r\f\v ]*/g,'\n').replace(/[ \t\r\f\v]+/g,' ').replace(/\n{2,}/g,'\n').trim()}
  function hasDirectText(el){for(const c of el.childNodes){if(c.nodeType===3&&c.nodeValue.trim())return true}return false}
  function inlineCtx(el){return ['P','LI','H1','H2','H3','H4','H5','H6','TD','DD','BLOCKQUOTE','SPAN','LABEL','FIGCAPTION','SMALL'].includes(el.tagName)&&hasDirectText(el)}
  function secOf(el){const s=el.closest('[data-sec]');const imp=el.closest('dc-import');if(s&&(!imp||imp.contains(s)))return s.getAttribute('data-sec')+'@'+secIndex(s);if(imp)return 'IMPORT:'+imp.getAttribute('name');return 'NOSEC'}
  const secs=[...document.querySelectorAll('[data-sec]')];const secIndex=s=>secs.indexOf(s);
  function headTag(el){const h=el.closest('h1,h2,h3,h4,h5,h6');return h?h.tagName.toLowerCase():null}
  function secRoot(el){const s=el.closest('[data-sec]');const imp=el.closest('dc-import');if(s&&(!imp||imp.contains(s)))return s;if(imp)return imp;return document.querySelector('x-dc')}
  function subOf(el,root){if(!root||root.tagName==='DC-IMPORT')return null;const ss=[...root.querySelectorAll('section')];if(ss.length<2)return null;const s=el.closest('section');return s&&root.contains(s)?ss.indexOf(s):-1}
  function blkOf(el,root){const sub=el.closest('section');const stop=(sub&&root.contains(sub)&&sub!==root&&[...root.querySelectorAll('section')].length>1)?sub:root;let a=el,best=null;while(a&&a!==stop&&a.parentElement){const par=a.parentElement;const sig=a.tagName+'|'+a.getAttribute('class');let n=0;for(const c of par.children)if(c.tagName+'|'+c.getAttribute('class')===sig)n++;if(n>=2&&(a.textContent.trim()||a.querySelector('img'))&&!a.querySelector('h1')&&!(n<3&&a.querySelector('h2')))best={blk:pathOf(a),i:[...par.children].filter(c=>c.tagName+'|'+c.getAttribute('class')===sig).indexOf(a),grp:pathOf(par)+'>'+sig};a=par}return best}
  function topOf(el,r){if(!r||r.tagName==='DC-IMPORT')return null;let c=r;const kids=x=>[...x.children].filter(k=>!['STYLE','SCRIPT'].includes(k.tagName));while(kids(c).length===1)c=kids(c)[0];if(!c.contains(el)||c===el)return null;let a=el;while(a.parentElement!==c)a=a.parentElement;return kids(c).indexOf(a)}
  function annotate(o,el){const r=secRoot(el);const tp=topOf(el,r);if(tp!=null)o.top=tp;const sb=subOf(el,r);if(sb!=null)o.sub=sb;const b=blkOf(el,r);if(b){o.blk=b.blk;o.bi=b.i;o.grp=b.grp}o.path=o.path||pathOf(el);const d=el.closest('details');if(d)o.inDetails=true;if(el.closest('summary'))o.summary=true;return o}
  function walk(el){
    if(el.nodeType!==1||SKIP.has(el.tagName))return;
    if(el.tagName==='IMG'){push(el,{sec:secOf(el),tag:'img',alt:el.getAttribute('alt'),hidden:!vis(el),cls:el.className});return}
    if(['INPUT','TEXTAREA'].includes(el.tagName)){push(el,{sec:secOf(el),tag:el.tagName.toLowerCase(),type:el.type,name:el.name,placeholder:el.getAttribute('placeholder'),value:el.type==='hidden'?null:el.getAttribute('value'),aria:el.getAttribute('aria-label'),hidden:!vis(el)});return}
    if(el.tagName==='SELECT'){push(el,{sec:secOf(el),tag:'select',aria:el.getAttribute('aria-label'),options:[...el.options].map(o=>norm(o.textContent)),hidden:!vis(el)});return}
    if(el.tagName==='VIDEO'||el.tagName==='IFRAME'){const a=el.getAttribute('aria-label')||el.getAttribute('title');if(a)push(el,{sec:secOf(el),tag:el.tagName.toLowerCase(),aria:a,hidden:!vis(el)});return}
    const unit0=0;const unit=!isInline(el)||SEP.has(el.tagName);
    if(unit){const links=[];const t=norm(unitText(el,links));
      if(t){const o={sec:secOf(el),tag:el.tagName.toLowerCase(),text:t,hidden:!vis(el)};const h=headTag(el);if(h)o.h=h;
        const a=el.closest('a');if(a)o.href=a.getAttribute('href');if(el.tagName==='BUTTON'||el.closest('button'))o.button=true;
        if(links.length)o.links=links;const al=el.getAttribute('aria-label');if(al)o.aria=al;o.cls=(el.getAttribute('class')||'').slice(0,60);
        o.path=pathOf(el);push(el,o)}
      else{const al=el.getAttribute('aria-label');if(al&&(el.tagName==='A'||el.tagName==='BUTTON'))push(el,{sec:secOf(el),tag:el.tagName.toLowerCase(),aria:al,href:el.getAttribute('href'),hidden:!vis(el),path:pathOf(el)})}
    }
    for(const c of el.children){ if(unit&&!SEP.has(c.tagName)&&isInline(c)&&!(c.tagName==='A'))continue; if(unit&&c.tagName==='A'&&inlineCtx(el))continue; walk(c)}
  }
  function pathOf(el){const p=[];while(el&&el.tagName!=='X-DC'&&el!==document.body){const par=el.parentElement;if(!par)break;p.unshift([...par.children].indexOf(el));el=par}return p.join('.')}
  walk(document.querySelector('x-dc'));return out;
};
(async()=>{const browser=await chromium.launch();const q=names.slice();
 const worker=async()=>{while(q.length){const name=q.shift();const b=canvas[name+'.dc.html']||{};
  const ctx=await browser.newContext({viewport:{width:b.w||1440,height:900},reducedMotion:'reduce'});const page=await ctx.newPage();const errs=[];page.on('pageerror',e=>errs.push(e.message));
  await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.pathname.startsWith('/_blob/'))return route.fulfill({status:200,contentType:'image/png',body:Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAAAAAA6fptVAAAACklEQVR4nGP4DwABAQEAGAGxvQAAAABJRU5ErkJggg==','base64')});
   if(u.hostname!=='dc.local')return route.abort();if(u.pathname==='/__shell')return route.fulfill({status:200,contentType:'text/html',body:shell(name)});
   let f=u.pathname.startsWith('/__tools/')?path.join(TOOLS,u.pathname.slice(9)):path.join(ROOT,decodeURIComponent(u.pathname));
   if(!fs.existsSync(f))return route.fulfill({status:404,body:''});route.fulfill({status:200,contentType:TYPES[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)})});
  try{await page.goto('http://dc.local/__shell');const r=await page.evaluate(()=>window.__done);if(r!=='ok')errs.push(r);await page.waitForTimeout(800);
   const items=await page.evaluate(EXTRACT);fs.writeFileSync(path.join(OUT,name+'.json'),JSON.stringify({board:name,errors:errs,items},null,1));console.log(name,items.length,errs.length?'ERR '+errs[0]:'');}catch(e){console.log(name,'FAILED',e.message)}
  await ctx.close()}};
 await Promise.all(Array.from({length:6},worker));await browser.close()})();
