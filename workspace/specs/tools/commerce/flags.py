import sys;sys.path.insert(0,'.')
from lib import *
S=W+'/seed/'
L=lambda f:json.load(open(S+f))
SKIP={'source_boards','boards','canonical_boards','src','href','poster','also_on','also_identical_on','board','canonical_board','id','live','live_products','source_board','tile_classes','poster_img_src','body_html','answer_html','blockquote_html','price_checks','mismatch_flags','body_text_blocks_html'}
live={3699,3899,3999,3799,4799,4899,5969,6600,7299,8299,6299,7600,8999,10199,5700,8600,9600,10299,8199,11299,12799}
CATS=[('pre-cut',re.compile(r'pre-?\s?cut',re.I)),
      ('Forest Wood',re.compile(r'forest\s+wood',re.I)),
      ('footing wording other than "Tuff Blocks"',re.compile(r'footings?|foundation blocks?|deck blocks?|\bpiers?\b|pedestal|tuff\s?block(?!s)|tuffblocks|concrete blocks?|post bases?',re.I))]
PR=re.compile(r'\$\s?(\d[\d,]*(?:\.\d\d)?)')
CTX=re.compile(r'\bkits?\b|A-DIY|regular price|add to cart',re.I)
def strings(o,path=''):
    if isinstance(o,dict):
        for k,v in o.items():
            if k in SKIP: continue
            yield from strings(v,path+'/'+k)
    elif isinstance(o,list):
        for i,v in enumerate(o): yield from strings(v,path+'[%d]'%i)
    elif isinstance(o,str): yield path,o
units=[]
R=L('reviews.json'); units+=[('reviews.json',r['id'],r) for r in R['reviews']]
F=L('faqs.json'); units+=[('faqs.json',it['id'],it) for g in F['groups'] for it in g['items']]
units+=[('faqs.json',g['group_id']+' (group heading)',{k:g.get(k) for k in('heading','headings_by_board')}) for g in F['groups']]
ST=L('states.json'); units+=[('states.json',s['abbreviation'],s) for s in ST['states']]
CI=L('cities.json'); units+=[('cities.json',c.get('handle') or str(c.get('name')),c) for c in CI['cities']]
DS=L('deck_sizes.json'); units+=[('deck_sizes.json',s['id'],s) for s in DS['sizes']]+[('deck_sizes.json','spec:%s/%s'%(g['group_id'],g['heading']),g) for g in DS['spec_row_groups']]
VI=L('videos.json'); units+=[('videos.json',v['id'],v) for v in VI['videos']]+[('videos.json','carousel:'+str(c['heading']),{'h':c['heading'],'d':c['description']}) for c in VI['carousels']]
GA=L('gallery.json'); units+=[('gallery.json',i['id'],i) for g in GA['groups'] for i in g['items']]+[('gallery.json',g['group_id']+' (heading)',{'h':g.get('heading'),'s':g.get('subheading')}) for g in GA['groups']]
AR=L('articles.json'); units+=[('articles.json',a['id'],a) for a in AR['articles']]
flags=[]
for file,uid,obj in units:
    found=collections.OrderedDict()
    for path,s in strings(obj):
        for cat,rx in CATS:
            for m in rx.finditer(s):
                a=max(0,m.start()-60); b=min(len(s),m.end()+60)
                found.setdefault(cat,[]).append({'path':path,'match':m.group(0),'snippet':('…' if a>0 else '')+s[a:b].replace('\n',' ')+('…' if b<len(s) else '')})
        for sent in re.split(r'(?<=[.!?])\s+|\n',s):
            for m in PR.finditer(sent):
                v=float(m.group(1).replace(',',''))
                if v>=1000 and v not in live and CTX.search(sent):
                    note=' (= live price − $500)' if (v+500) in live else ''
                    found.setdefault('price not matching a live variant price',[]).append({'path':path,'match':m.group(0)+note,'snippet':sent.strip()[:220]})
    for cat,ms in found.items():
        # dedupe identical match snippets
        seen=set(); u=[]
        for x in ms:
            k=(x['match'],x['snippet'])
            if k in seen: continue
            seen.add(k); u.append(x)
        flags.append({'file':file,'item':uid,'category':cat,'matches':u})
# deck size promo (with-code) prices shown in the wireframe
for s_ in DS['sizes']:
    ms=[]
    c=s_.get('wireframe_card')
    if c and c.get('price_was_text'):
        ms.append({'path':'/wireframe_card/price_now_text','match':c['price_now_text'],'snippet':'%s (was %s) %s; live price %s'%(c['price_now_text'],c['price_was_text'],c['code_text'],s_['live']['variants'][0]['price'] if s_['live'] else None),'boards':c['source_boards']})
    sp=s_.get('wireframe_size_page')
    if sp:
        for i,x in enumerate(sp['sections'].get('hero',[])):
            t=x.get('text') or ''
            if re.fullmatch(r'\$[\d,]+\.\d\d',t.strip()) and float(t.strip()[1:].replace(',',''))!=float(s_['live']['variants'][0]['price']):
                ms.append({'path':'/wireframe_size_page/sections/hero[%d]/text'%i,'match':t,'snippet':'size page promo price (with code); live price '+s_['live']['variants'][0]['price'],'boards':sp['boards']})
    if ms: flags.append({'file':'deck_sizes.json','item':s_['id'],'category':'price not matching a live variant price','matches':ms})
# deck size structural mismatches
for s in DS['sizes']:
    for f in s['mismatch_flags']: flags.append({'file':'deck_sizes.json','item':s['id'],'category':'deck size vs live store','matches':[f]})
json.dump(flags,open('flags.json','w'),ensure_ascii=False,indent=1)
c=collections.Counter(f['category'] for f in flags); print(len(flags),c)
c2=collections.Counter((f['category'],f['file']) for f in flags); [print(k,v) for k,v in sorted(c2.items())]
