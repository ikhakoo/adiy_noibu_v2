import sys;sys.path.insert(0,'.')
from lib import *
exec(open('reviews.py').read().split("items={}")[0])  # parse_card
occ=[]; wallseq=collections.OrderedDict()
for f in files():
    cards=soup(f).find_all(class_='k-card-box')
    if not cards: continue
    seq=[]
    for idx,c in enumerate(cards):
        d=parse_card(c); d.pop('has_read_more',None)
        d['source_code']=None
        occ.append((d,f,idx)); seq.append(len(occ)-1)
    wallseq[f]=seq
# ReviewsWall extra board
j=js('ReviewsWall.dc.html'); i=j.find('const W=')+8
Wd,_=json.JSONDecoder().raw_decode(j[i:])
LG={"tp": "/_blob/68604e9eb4dfe1887ff1aaa3fb2a8890", "gg": "/_blob/c9846c0de802472526dbd81391f78a39"}
seq=[]
for idx,x in enumerate(Wd):
    k,src,poster,name,site,title,text=x
    d={'type':None,'name':name or None,'source':{'tp':'Trustpilot','gg':'Google'}.get(site),'source_logo':({'src':LG[site],'alt':None} if site in LG else None),
       'rating_stars':None,'title':title or None,'body':text or None,'body_html':None,'media':[],'source_code':site if site else None}
    if k=='v':
        d['type']='video'; d['media']=[{'kind':'video','src':src,'poster':poster,'poster_img_src':None,'alt':None}]
        d['source']=None; d['source_logo']=None
    elif k=='i' and not name:
        d['type']='image'; d['media']=[{'kind':'image','src':src,'alt':None}]; d['source']=None;d['source_logo']=None
    elif k=='i':
        d['type']='text+photo'; d['media']=[{'kind':'image','src':src,'alt':None}]
    else:
        d['type']='text'
    occ.append((d,'ReviewsWall.dc.html',idx)); seq.append(len(occ)-1)
wallseq['ReviewsWall.dc.html']=seq
def key(d):
    m=tuple((x['kind'],x['src'],x.get('poster')) for x in d['media'])
    return (d['type'],norm(d['name']),norm(d['title']),norm(d['body']),m)
merged=merge(occ,key)
# map occurrence -> merged id
kid={}
for n,m in enumerate(merged): kid[key(m)]=n
print(len(merged))
walls=collections.OrderedDict()
for f,seq in wallseq.items():
    ids=tuple(kid[key(occ[i][0])] for i in seq)
    walls.setdefault(ids,[]).append(f)
for ids,b in walls.items(): print(len(ids),b[:3],len(b))
for n,m in enumerate(merged):
    if m['source_boards']==['ReviewsWall.dc.html']: print('RW only',n,m['type'],m['name'],(m['body'] or '')[:50],m['media'])
json.dump({'merged':merged,'walls':[{'ids':list(k),'boards':v} for k,v in walls.items()]},open('rev_m.json','w'),ensure_ascii=False,indent=1)
