import sys;sys.path.insert(0,'.')
from lib import *
import collections
def parse_card(c):
    d={'type':None,'name':None,'source':None,'source_logo':None,'rating_stars':None,'title':None,'body':None,'body_html':None,'media':[]}
    v=c.find('video')
    if v:
        d['type']='video'
        poster_img=c.find('img',class_='k-review-poster')
        d['media'].append({'kind':'video','src':v.get('src'),'poster':v.get('poster'),
            'poster_img_src':poster_img.get('src') if poster_img else None,'alt':poster_img.get('alt') if poster_img else None})
        return d
    p=c.find_all('p')
    if not p:
        imgs=c.find_all('img')
        d['type']='image'
        for i in imgs: d['media'].append({'kind':'image','src':i.get('src'),'alt':i.get('alt')})
        return d
    nm=c.find('span',class_='nw')
    d['name']=T(nm)
    imgs=c.find_all('img')
    logo=None
    for i in imgs:
        if i.get('alt') in ('Trustpilot','Google','Facebook'):
            logo=i
    if logo is not None:
        d['source']=logo.get('alt'); d['source_logo']={'src':logo.get('src'),'alt':logo.get('alt')}
    else:
        svg=c.find('svg')
        if svg:
            path=svg.find('path')
            dd=path.get('d','') if path else ''
            d['source']=None
            d['source_logo']={'inline_svg':True,'alt':None,'note':'inline SVG icon (Facebook "f" glyph path)' if dd.startswith('M24 12.073') else 'inline SVG icon'}
    stars=[x for x in c.find_all('div') if x.get_text().strip() and set(x.get_text().strip())<= set('★☆')]
    if stars:
        st=stars[0].get_text().strip(); d['rating_stars']=st.count('★'); d['rating_text']=st
    # title: div with class nw not stars, not name container
    body_container=p[0].parent
    title=None
    for x in c.find_all('div'):
        if x is body_container or x.find('p') or x.find('span') or x.find('img') or x.find('svg'): continue
        t=x.get_text()
        if not t.strip() or set(t.strip())<=set('★☆'): continue
        title=t; break
    d['title']=title
    d['body']='\n\n'.join(x.get_text() for x in p)
    d['body_html']=''.join(x.decode_contents() if len(p)==1 else str(x) for x in p)
    d['has_read_more']=bool(c.find(class_='k-card-read-more-btn'))
    for i in imgs:
        if i is logo: continue
        d['media'].append({'kind':'image','src':i.get('src'),'alt':i.get('alt')})
    d['type']='text+photo' if d['media'] else 'text'
    return d

items={}; order=[]
walls=collections.defaultdict(list)
for f in files():
    S=soup(f)
    cards=S.find_all(class_='k-card-box')
    if not cards: continue
    seq=[]
    for idx,c in enumerate(cards):
        d=parse_card(c)
        rm=d.pop('has_read_more',None)
        key=json.dumps(d,sort_keys=True,ensure_ascii=False)
        if key not in items:
            items[key]=d; d['boards']=[]; d['_first']=(f,idx); order.append(key)
        items[key]['boards'].append(f)
        seq.append(order.index(key))
    walls[tuple(seq)].append(f)
print(len(items))
for k,v in walls.items(): print(len(k),v)
json.dump({'items':[items[k] for k in order],'walls':[{'seq':list(k),'boards':v} for k,v in walls.items()]},open('reviews_raw.json','w'),ensure_ascii=False,indent=1)
