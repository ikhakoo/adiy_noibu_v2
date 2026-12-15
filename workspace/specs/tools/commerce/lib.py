import re,glob,os,json
from bs4 import BeautifulSoup
W='/home/user/wireframe'
_cache={}
def files():
    return sorted(os.path.basename(f) for f in glob.glob(W+'/*.dc.html'))
def raw(f):
    return open(os.path.join(W,f),encoding='utf-8').read()
def soup(f):
    if f not in _cache:
        s=raw(f)
        s=re.sub(r'<script type="text/x-dc".*?</script>','',s,flags=re.S)
        _cache[f]=BeautifulSoup(s,'lxml')
    return _cache[f]
def js(f):
    m=re.search(r'<script type="text/x-dc"[^>]*>(.*?)</script>',raw(f),re.S)
    return m.group(1) if m else ''
def hascls(c):
    return lambda t: t.has_attr('class') and c in t['class']
def T(el):
    return el.get_text() if el is not None else None

import collections, unicodedata
def norm(s):
    if s is None: return None
    return re.sub(r'\s+',' ',s.replace('\xa0',' ')).strip()
def merge(occ, keyfn, ignore=()):
    """occ: list of (record, board, position). returns list of merged items in first-seen order"""
    groups=collections.OrderedDict()
    for rec,board,pos in occ:
        k=keyfn(rec)
        groups.setdefault(k,[]).append((rec,board,pos))
    out=[]
    for k,lst in groups.items():
        exact=collections.OrderedDict()
        for rec,board,pos in lst:
            ek=json.dumps({a:b for a,b in rec.items() if a not in ignore},sort_keys=True,ensure_ascii=False)
            exact.setdefault(ek,[]).append((rec,board,pos))
        ranked=sorted(exact.values(),key=lambda v:-len(v))
        canon=dict(ranked[0][0][0])
        boards=[]
        for rec,board,pos in lst:
            if board not in boards: boards.append(board)
        canon['source_boards']=boards
        if len(ranked)>1:
            vs=[]
            for v in ranked[1:]:
                r=v[0][0]
                diff={a:r.get(a) for a in set(r)|set(canon) if a not in ('source_boards',) and a not in ignore and r.get(a)!=canon.get(a)}
                vs.append({'fields':diff,'boards':sorted({b for _,b,_ in v})})
            canon['variants']=vs
            canon['canonical_boards']=sorted({b for _,b,_ in ranked[0]})
        out.append(canon)
    return out
def dump(name,obj):
    os.makedirs(W+'/seed',exist_ok=True)
    json.dump(obj,open(W+'/seed/'+name,'w',encoding='utf-8'),ensure_ascii=False,indent=2)

def clean_html(h):
    """Remove build-artifact attributes (class/style/data-*) and unwrap attribute-less spans. Text is untouched."""
    if h is None: return None
    frag=BeautifulSoup('<div id="__w">'+h+'</div>','lxml').find(id='__w')
    for t in frag.find_all(True):
        for a in list(t.attrs):
            if a in ('class','style','loading') or a.startswith('data-'): del t[a]
    for t in frag.find_all('span'):
        if not t.attrs: t.unwrap()
    return frag.decode_contents()

from bs4 import NavigableString, Comment
BLOCK={'h1','h2','h3','h4','h5','h6','p','li','blockquote','figcaption','summary','th','td','button','label','dt','dd','cite','caption','a','input','textarea','select','option'}
def blocks(el, out=None):
    """Ordered verbatim text blocks + media refs inside an element."""
    if out is None: out=[]
    for c in el.children:
        if isinstance(c,Comment): continue
        if isinstance(c,NavigableString):
            if c.strip(): out.append({'tag':'#text','text':str(c)})
            continue
        n=c.name
        if n in ('script','style','svg','template','helmet'): continue
        if n=='img':
            out.append({'tag':'img','src':c.get('src'),'alt':c.get('alt')}); continue
        if n=='video':
            out.append({'tag':'video','src':c.get('src'),'poster':c.get('poster')}); continue
        if n=='iframe':
            out.append({'tag':'iframe','src':c.get('src'),'title':c.get('title')}); continue
        if n in BLOCK:
            nested=[x for x in c.find_all(list(BLOCK - {'a','cite'}))] if n not in ('a','button') else []
            if n=='li' and c.find(['ul','ol']): nested=[1]
            if nested and n not in ('p','h1','h2','h3','h4','h5','h6','summary','th','td','blockquote','figcaption'):
                blocks(c,out); continue
            if n in ('input','textarea'):
                out.append({'tag':n,'placeholder':c.get('placeholder'),'value':c.get('value')}); continue
            d={'tag':n,'text':c.get_text()}
            if n=='a': d['href']=c.get('href')
            if n not in('a',) and c.find('a'):
                d['links']=[{'text':a.get_text(),'href':a.get('href')} for a in c.find_all('a')]
            if c.find(['ul','ol']) and n in ('p',): pass
            out.append(d)
            for m in c.find_all(['img','video']):
                out.append({'tag':m.name,'src':m.get('src'),'alt' if m.name=='img' else 'poster':m.get('alt') if m.name=='img' else m.get('poster')})
            continue
        blocks(c,out)
    return out
def sec_blocks(S,name):
    s=S.find(attrs={'data-sec':name})
    return blocks(s) if s else None

def strip_empty_i(h):
    return re.sub(r'<i>\s*</i>','',h) if h else h
