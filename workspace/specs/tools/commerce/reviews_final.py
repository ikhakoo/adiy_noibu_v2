import sys;sys.path.insert(0,'.')
from lib import *
D=json.load(open('rev_m.json')); M=D['merged']
RWF={'name','title','body'}
out=[]
for n,m in enumerate(M):
    vs=[]
    for v in m.pop('variants',[]):
        if v['boards']==['ReviewsWall.dc.html']:
            f={k:x for k,x in v['fields'].items() if k in RWF}
            if 'media' in v['fields']:
                a=[(x['src'],x.get('poster')) for x in v['fields']['media']]; b=[(x['src'],x.get('poster')) for x in m['media']]
                if a!=b: f['media']=v['fields']['media']
            if f: vs.append({'fields':f,'boards':v['boards'],'note':'ReviewsWall (Extra board) stores reviews in a JS array without alt text, star string or logo alt; only differing text/media fields listed'})
        else:
            vs.append(v)
    m.pop('canonical_boards',None)
    rec={'id':'review-%03d'%(n+1)}
    for k in ['type','name','source','source_logo','rating_stars','rating_text','title','body','body_html','media']:
        rec[k]=m.get(k)
    if 'ReviewsWall.dc.html' in m['source_boards']:
        # source_code from RW
        pass
    rec['source_boards']=m['source_boards']
    if vs: rec['variants']=vs
    out.append(rec)
walls=[]
names={103:'reviews-wall-103',99:'reviews-wall-99',24:'reviews-wall-24'}
for i,w in enumerate(D['walls']):
    walls.append({'wall_id':'wall-%d'%(i+1),'card_count':len(w['ids']),'boards':w['boards'],'review_ids_in_order':['review-%03d'%(x+1) for x in w['ids']]})
dump('reviews.json',{'_about':'Review cards extracted verbatim from wireframe boards (k-card-box cards and ReviewsWall.dc.html JS array W). Deduplicated across boards; see README.md.','count':len(out),'reviews':out,'walls':walls})
print(len(out))
