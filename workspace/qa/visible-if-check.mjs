import fs from 'fs'; const root=process.argv[2]; let n=0, bad=0;
const OK=new Set(['checkbox','number','radio','range','select','text','textarea','header','paragraph','color','color_background','color_scheme','font_picker','html','image_picker','inline_richtext','link_list','liquid','richtext','text_alignment','url','video','video_url']);
function check(file, where, x, sec, blk) {
  if (!x.visible_if) return; n++;
  const v=x.visible_if; const err=(m)=>{bad++;console.log('ERR',file,where,x.id||x.content,m,v);};
  if(!/^\{\{.*\}\}$/.test(v)) err('not wrapped');
  if(!OK.has(x.type)) err('type '+x.type+' unsupported');
  const re=/(section|block|settings)\.(?:settings\.)?([a-z0-9_]+)(?:\s*(==|!=)\s*'([^']*)')?/g; let m, refs=0;
  const body=v.replace(/^\{\{|\}\}$/g,'');
  for (const m of body.matchAll(/\b(section\.settings|block\.settings|settings)\.([a-z0-9_]+)(\s*(==|!=)\s*'([^']*)')?/g)) {
    refs++; const ns=m[1]; const id=m[2];
    const pool = ns==='section.settings'? sec : ns==='block.settings'? blk : null;
    if (ns==='block.settings' && !blk) { err('block ref outside block'); continue; }
    if (!pool) continue;
    const t=pool.find(s=>s.id===id); if(!t){err('unknown '+ns+'.'+id);continue;}
    if (t===x) err('self ref');
    if (m[5]!==undefined && t.options && !t.options.some(o=>o.value===m[5])) err(`value '${m[5]}' not an option of ${id}`);
  }
  if(!refs && !/^\{\{\s*(true|false)\s*\}\}$/.test(v)) err('no refs');
}
for (const f of fs.readdirSync(root+'/sections').filter(f=>f.endsWith('.liquid'))) {
  const m=fs.readFileSync(root+'/sections/'+f,'utf8').match(/\{%-?\s*schema\s*-?%\}([\s\S]*?)\{%-?\s*endschema/); if(!m) continue;
  const j=JSON.parse(m[1]);
  for (const x of j.settings||[]) check(f,'section',x,j.settings||[],null);
  for (const b of j.blocks||[]) for (const x of b.settings||[]) check(f,b.type,x,j.settings||[],b.settings||[]);
}
const gs=JSON.parse(fs.readFileSync(root+'/config/settings_schema.json','utf8')); const all=gs.flatMap(g=>g.settings||[]);
for (const g of gs) for (const x of g.settings||[]) { if(!x.visible_if) continue; n++; for (const m of x.visible_if.matchAll(/settings\.([a-z0-9_]+)/g)) if(!all.some(s=>s.id===m[1])){bad++;console.log('ERR settings_schema',x.id,'unknown',m[1]);} }
console.log('visible_if:',n,'errors:',bad);
