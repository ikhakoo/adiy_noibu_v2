import sys;sys.path.insert(0,'.')
from lib import *
groups=collections.OrderedDict()
def add(g,rec,f,pos,**meta):
    groups.setdefault(g,{'occ':[],'meta':{}}); groups[g]['occ'].append((rec,f,pos))
    for k,v in meta.items(): groups[g]['meta'].setdefault(k,v)
for f in files():
    S=soup(f); j=js(f)
    items=S.find_all(class_='k-gallery-item')
    if items:
        sec=items[0].find_parent(attrs={'data-sec':True})
        h=sec.find('h2') if sec else None; p=sec.find('p') if sec else None
        for pos,it in enumerate(items):
            im=it.find('img'); add('real-life-gallery',{'src':im.get('src'),'alt':im.get('alt'),'loaded_by':'initial'},f,pos,heading=T(h),subheading=T(p))
        m=re.search(r'^GMORE\s*=',j,re.M)
        if m:
            G=json.JSONDecoder().raw_decode(j[m.end():].lstrip())[0]
            for pos,src in enumerate(G): add('real-life-gallery',{'src':src,'alt':None,'loaded_by':'LOAD MORE (JS GMORE array; no alt in wireframe)'},f,100+pos)
    if f=='Gallery.dc.html':
        i=j.find('const A=')+8; A=json.JSONDecoder().raw_decode(j[i:])[0]
        for pos,src in enumerate(A): add('real-life-gallery',{'src':src,'alt':None,'loaded_by':'initial' if pos<14 else 'LOAD MORE (JS GMORE array; no alt in wireframe)'},f,pos)
    s=S.find(attrs={'data-sec':'gallery'})
    if s and fam(f)=='RV' if 'fam' in globals() else s and 'RV' in f:
        bl=blocks(s); h=[x for x in bl if x['tag']=='h2']; p=[x for x in bl if x['tag']=='p']
        for pos,x in enumerate([x for x in bl if x['tag']=='img']):
            add('rv-gallery',{'src':x['src'],'alt':x['alt'],'loaded_by':'initial'},f,pos,heading=h[0]['text'] if h else None,subheading=p[0]['text'] if p else None)
    gi=S.find_all(class_='k-gallery-image-item')
    for pos,it in enumerate(gi):
        im=it.find('img'); add('product-page-image-grid',{'src':im.get('src'),'alt':im.get('alt'),'loaded_by':'initial'},f,pos,section=(it.find_parent(attrs={'data-sec':True}) or {}).get('data-sec'))
out=[]
for g,d in groups.items():
    items=merge(d['occ'],lambda r:r['src'])
    # Gallery.dc.html/GMORE lack alt: fill canonical alt from boards that have it
    for it in items:
        if it.get('variants'):
            keep=[]
            for v in it['variants']:
                if set(v['fields'])<={'alt','loaded_by'} and v['fields'].get('alt') is None: continue
                keep.append(v)
            if keep: it['variants']=keep
            else: it.pop('variants'); it.pop('canonical_boards',None)
    boards=[]
    for _,b,_ in d['occ']:
        if b not in boards: boards.append(b)
    idmap={it['src']:'%s-%02d'%(g,n+1) for n,it in enumerate(items)}
    seqs=collections.OrderedDict()
    for b in boards:
        seq=tuple(idmap[r['src']] for r,bb,p in sorted([o for o in d['occ'] if o[1]==b],key=lambda o:o[2]))
        seqs.setdefault(seq,[]).append(b)
    out.append({'group_id':g,**d['meta'],'source_boards':boards,'count':len(items),'sets':[{'boards':v,'item_ids_in_order':list(k)} for k,v in seqs.items()],
                'items':[dict({'id':'%s-%02d'%(g,n+1),'position':n+1},**it) for n,it in enumerate(items)]})
json.dump(out,open('gallery.json','w'),ensure_ascii=False,indent=1)
for g in out: print(g['group_id'],g['count'],len(g['source_boards']),g.get('heading'),sum(1 for i in g['items'] if 'variants' in i))
