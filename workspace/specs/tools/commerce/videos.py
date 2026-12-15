import sys;sys.path.insert(0,'.')
from lib import *
occ=[]; carousels=collections.OrderedDict()
for f in files():
    S=soup(f)
    cards=S.find_all(class_='k-pb-video-card')
    if cards:
        sec=cards[0].find_parent(attrs={'data-sec':True})
        h=sec.find(['h2']) if sec else None
        d=sec.find('p') if sec else None
        ids=[]
        for pos,c in enumerate(cards):
            v=c.find('video'); pi=c.find(class_='k-pb-video-card__poster')
            ct=c.find(class_='k-pb-video-card__caption-title'); cx=c.find(class_='k-pb-video-card__caption-text')
            rec={'kind':'carousel','video_src':v.get('src') if v else None,'poster':v.get('poster') if v else None,
                 'poster_img':{'src':pi.get('src'),'alt':pi.get('alt')} if pi else None,
                 'caption_title':T(ct),'caption_text':T(cx),'title':None}
            occ.append((rec,f,pos)); ids.append(rec['video_src'])
        key=(T(h),T(d),tuple(ids))
        carousels.setdefault(key,[]).append((f,sec['data-sec'] if sec else None))
    # other inline <video>
    for pos,v in enumerate(S.find_all('video')):
        if v.find_parent(class_='k-card-box') or v.find_parent(class_='k-pb-video-card'): continue
        if f=='ReviewsWall.dc.html' or '{{' in (v.get('src') or ''): continue
        sec=v.find_parent(attrs={'data-sec':True})
        # nearest following heading/paragraph within section for context
        nxt=v.find_next(['h3','h2']); prv=v.find_previous(['h2'])
        rec={'kind':'inline','section':sec['data-sec'] if sec else None,'video_src':v.get('src'),'poster':v.get('poster'),'poster_img':None,
             'caption_title':None,'caption_text':None,'title':None,
             'context_heading_before':T(prv) if prv and (not sec or sec in prv.parents) else None,
             'context_heading_after':T(nxt) if nxt and sec and sec in nxt.parents else None,
             'autoplay_attr':v.get('data-ap')}
        rec['context_text_after']=T(nxt.find_next('p')) if rec['context_heading_after'] and nxt.find_next('p') else None
        occ.append((rec,f,1000+pos))
    # embeds without video source
    for pos,b in enumerate(S.find_all(class_=['k-ss-video','k-rv-video'])):
        img=b.find('img'); btn=b.find('button'); cap=b.find(class_='k-ss-video__caption')
        rec={'kind':'embed_placeholder','section':(b.find_parent(attrs={'data-sec':True}) or {}).get('data-sec'),'video_src':None,'poster':None,
             'poster_img':{'src':img.get('src'),'alt':img.get('alt')} if img else None,
             'caption_title':T(cap.find('strong')) if cap else None,'caption_text':T(cap.find('span')) if cap else None,
             'title':btn.get('aria-label') if btn else None}
        occ.append((rec,f,2000+pos))
    s=S.find(attrs={'data-sec':'video_6dQyqG'})
    if s:
        btn=s.find('button'); img=s.find('img')
        rec={'kind':'embed_placeholder','section':'video_6dQyqG','video_src':None,'poster':None,'poster_img':{'src':img.get('src'),'alt':img.get('alt')} if img else None,
             'caption_title':T(s.find('h2')),'caption_text':T(s.find('p')),'title':btn.get('aria-label') if btn else None}
        occ.append((rec,f,3000))
    if f=='Videos.dc.html':
        j=js(f); i=j.find('const V=')+8; V=json.JSONDecoder().raw_decode(j[i:])[0]
        ids=[]
        for pos,(src,poster) in enumerate(V):
            occ.append(({'kind':'carousel','video_src':src,'poster':poster,'poster_img':None,'caption_title':None,'caption_text':None,'title':None},f,pos)); ids.append(src)
        m=re.search(r"this\.g\('h','([^']*)'\)",j); m2=re.search(r"this\.g\('d','([^']*)'\)",j)
        carousels.setdefault((m.group(1) if m else None,m2.group(1) if m2 else None,tuple(ids)),[]).append((f,'(JS array V)'))
def key(r):
    if r['video_src']: return ('src',r['video_src'])
    return ('embed',r['title'],(r['poster_img'] or {}).get('src'))
merged=merge(occ,key)
# Videos board items lack poster_img: drop variants that only differ by missing fields from that board
for m in merged:
    vs=[]
    for v in m.get('variants',[]):
        if v['boards']==['Videos.dc.html'] and set(v['fields'])<= {'poster_img','caption_title','caption_text'} and all(x is None for x in v['fields'].values()): continue
        vs.append(v)
    if vs: m['variants']=vs
    else: m.pop('variants',None); m.pop('canonical_boards',None)
for m in merged:
    filled={}
    for v in m.get('variants',[]):
        for a,b in v['fields'].items():
            if m.get(a) is None and b is not None and a in ('caption_title','caption_text','poster_img'):
                m[a]=b; filled[a]=v['boards']
    if filled:
        m['field_sources']={a:{'boards':b,'note':'value present only on these boards; null/absent elsewhere'} for a,b in filled.items()}
        m['variants']=[v for v in m['variants'] if not all(a in filled for a in v['fields'])]
        if not m['variants']: m.pop('variants'); m.pop('canonical_boards',None)
ids={}
out=[]
for n,m in enumerate(merged):
    rid='video-%02d'%(n+1); ids[key(m)]=rid
    rec={'id':rid}; rec.update(m); out.append(rec)
car=[]
for (h,d,vids),bl in carousels.items():
    car.append({'heading':h,'description':d,'boards':[b for b,_ in bl],'section':sorted({s for _,s in bl if s}),'video_ids_in_order':[ids[('src',x)] for x in vids]})
json.dump({'videos':out,'carousels':car},open('videos.json','w'),ensure_ascii=False,indent=1)
import collections as C
print(len(out),C.Counter(x['kind'] for x in out),len(car))
for c in car: print(c['heading'],len(c['boards']),c['video_ids_in_order'][:3])
for x in out:
    if x['kind']!='carousel': print(x['id'],x['kind'],x.get('section'),x['title'] or x.get('context_heading_after'),len(x['source_boards']),'variants' in x)
print(sum(1 for x in out if 'variants' in x))
