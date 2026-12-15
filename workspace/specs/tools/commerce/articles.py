import sys;sys.path.insert(0,'.')
from lib import *
def parse_article(f):
    S=soup(f); s=S.find(attrs={'data-sec':'main'}); a=s.find('article')
    img=a.find('img'); h1=a.find('h1'); tm=a.find('time')
    kids=[c for c in a.children if getattr(c,'name',None)]
    si=[i for i,c in enumerate(kids) if c.find('button') and 'Share' in c.get_text()]
    body=[]; back=None
    for c in kids[(si[0]+1 if si else 0):]:
        if 'Back to blog' in c.get_text() and len(norm(c.get_text()))<40: back=c; break
        body.append(c)
    body_html=''.join(clean_html(c.decode_contents()) for c in body)
    # unwrap meaningless div/section wrappers at top level
    bh=BeautifulSoup('<div id="__w">'+body_html+'</div>','lxml').find(id='__w')
    for t in bh.find_all(['div','section']):
        t.unwrap()
    body_html=strip_empty_i(bh.decode_contents().strip())
    bl=[]
    for c in body: bl+=blocks(c)
    return {'title':h1.get_text() if h1 else None,'date_text':T(tm),'hero_image':{'src':img.get('src'),'alt':img.get('alt')} if img else None,
            'body_html':body_html,'body_text_blocks':bl,'back_link':({'text':norm(back.get_text()),'href':(back.find('a') or {}).get('href') if back.find('a') else None} if back else None)}
fams=collections.OrderedDict()
for f in files():
    m=re.match(r'^(M?)(Article\d*)(_\d+)?\.dc\.html$',f)
    if m: fams.setdefault(m.group(2),[]).append(f)
# blog listing
listing={}
for page,f in ((1,'Blog.dc.html'),(2,'Blog2.dc.html'),(3,'Blog3.dc.html'),(1,'MBlog.dc.html')):
    S=soup(f); s=S.find(attrs={'data-sec':'main'}); bl=blocks(s)
    cur=None; pos=0
    for x in bl:
        if x['tag']=='img': cur={'image':{'src':x['src'],'alt':x['alt']}}
        elif x['tag']=='h2' and cur is not None:
            cur['title_as_shown']=x['text']; cur['href']=x['links'][0]['href'] if x.get('links') else None
        elif x['tag']=='#text' and cur is not None and 'date_text' not in cur: cur['date_text']=x['text']
        elif x['tag']=='p' and cur is not None and 'excerpt_as_shown' not in cur:
            cur['excerpt_as_shown']=x['text']; pos+=1
            fam_=re.sub(r'\.dc\.html$','',cur['href'] or '')
            e=dict(cur,blog_page=page,position_on_page=pos,board=f)
            listing.setdefault(fam_,[]).append(e); cur=None
arts=[]
for fam_,boards in fams.items():
    desk=[b for b in boards if not b.startswith('M')]
    canon=fam_+'.dc.html' if fam_+'.dc.html' in boards else boards[0]
    A=parse_article(canon)
    diffs={}
    for b in boards:
        if b==canon: continue
        B=parse_article(b)
        d={}
        for k in ('title','date_text','hero_image'):
            if B[k]!=A[k]: d[k]=B[k]
        ta=[norm(x.get('text')) for x in A['body_text_blocks'] if x.get('text')]; tb=[norm(x.get('text')) for x in B['body_text_blocks'] if x.get('text')]
        if ta!=tb:
            import difflib
            sm=difflib.SequenceMatcher(None,ta,tb)
            d['body_text_changes']=[{'op':op,'canonical':ta[i1:i2],'this_board':tb[j1:j2]} for op,i1,i2,j1,j2 in sm.get_opcodes() if op!='equal']
        if d: diffs[b]=d
    L=listing.get(fam_,[])
    lst=None
    if L:
        base={k:v for k,v in L[0].items() if k!='board'}
        lst=dict(base,boards=[x['board'] for x in L])
        v=[{'board':x['board'],'fields':{k:x[k] for k in base if x.get(k)!=base[k] and k not in('blog_page','position_on_page')}} for x in L[1:]]
        v=[x for x in v if x['fields']]
        if v: lst['variants']=v
    rec={'id':fam_.lower(),'canonical_board':canon,'source_boards':boards,'title':A['title'],'date_text':A['date_text'],
         'excerpt':None,'blog_listing':lst,'hero_image':A['hero_image'],'body_html':A['body_html'],'body_text_blocks':A['body_text_blocks'],
         'faq_group_id':('article-'+fam_) if fam_ in ('Article01','Article03','Article04','Article05','Article07','Article08','Article10','Article11','Article12','Article13','Article14','Article15','Article16') else None,
         'differences_on_other_boards':diffs or None}
    if lst: rec['excerpt']=lst['excerpt_as_shown']; rec['excerpt_note']='Excerpt as shown on the Blog listing (truncated by the listing; ends with "..." where truncated). No separate full excerpt exists in the wireframe.'
    arts.append(rec)
json.dump(arts,open('articles.json','w'),ensure_ascii=False,indent=1)
for a in arts: print(a['id'],len(a['source_boards']),repr(a['title'])[:50],a['date_text'],bool(a['blog_listing']),len(a['body_html']),a['differences_on_other_boards'] and {k:list(v) for k,v in a['differences_on_other_boards'].items()})
