import sys;sys.path.insert(0,'.')
from lib import *
from bs4 import NavigableString
def fam(f):
    b=f.replace('.dc.html','')
    b=re.sub(r'_\d+$','',b)
    if b.startswith('M') and b[1:2].isupper() and b not in ('Main',): b=b[1:]
    return b
def strip_html(h):
    return BeautifulSoup(h,'lxml').get_text() if h else h
def jsval(j,name):
    m=re.search(r'^'+name+r'\s*=',j,re.M)
    if not m: return None
    v,_=json.JSONDecoder().raw_decode(j[m.end():].lstrip())
    return v
occ=collections.defaultdict(list)   # group_id -> list of (rec, board, pos)
meta={}
def add(gid,rec,f,pos,**m):
    occ[gid].append((rec,f,pos))
    meta.setdefault(gid,{}).update({k:v for k,v in m.items() if v is not None and k not in meta.get(gid,{})})
for f in files():
    S=soup(f); j=js(f); fm=fam(f)
    # 1 tabbed FTABS
    ft=jsval(j,'FTABS')
    if ft is not None:
        tabs=[norm(b.get_text()) for b in S.find_all(class_='k-faq-tab-btn')]
        sec=S.find(class_='k-faq-tabs')
        h=sec.find_previous('h2') if sec else None
        heading=None
        if h is not None and 'Frequently' in h.get_text(): heading=h.get_text()
        pos=0
        for ti,lst in enumerate(ft):
            for q,a in lst:
                add('site-faq-tabs',{'tab':tabs[ti] if ti<len(tabs) else None,'question':q,'answer_html':a,'answer_text':strip_html(a)},f,pos,topic='Site-wide tabbed FAQ (tabbed_faq_accordion)',tabs=tabs); pos+=1
        meta['site-faq-tabs'].setdefault('headings_by_board',{})[f]=heading
    # 2 FAQS JS (material/size pages)
    fq=jsval(j,'FAQS')
    if fq is not None:
        qs=[x.find('span').get_text() if x.find('span') else x.get_text() for x in S.find_all(class_='k-sdp-faq__q')]
        h=S.find(class_='k-sdp-faq__item').find_previous('h2')
        gid='page-'+fm
        order=qs if qs else list(fq)
        for pos,q in enumerate(order):
            a=fq.get(q, fq.get(q.strip()))
            add(gid,{'question':q,'answer_html':a,'answer_text':strip_html(a)},f,pos,topic=fm,heading=T(h))
        for q in fq:
            if q not in order and q.strip() not in [o.strip() for o in order]:
                add(gid,{'question':q,'answer_html':fq[q],'answer_text':strip_html(fq[q]),'note':'present in FAQS JS object but not rendered as a question on this board'},f,999)
    # 3 details-based FAQ
    dets=[d for d in S.find_all('details') if (lambda h: h is not None and re.search(r'FAQ|Frequently Asked',h.get_text(),re.I))(d.find_previous('h2'))]
    for pos,d in enumerate(dets):
        s=d.find('summary'); h=d.find_previous('h2')
        ans=[c for c in d.children if c is not s]
        ah=clean_html(''.join(str(c) for c in ans).strip())
        at=''.join(c.get_text() if not isinstance(c,NavigableString) else str(c) for c in ans)
        rec={'question':s.get_text(),'answer_html':ah,'answer_text':at}
        grp=d.find_parent(class_='k-dd-faq-group')
        if grp is not None:
            rec['subgroup_title']=T(grp.find(class_='k-dd-faq-group__title')); rec['subgroup_badge']=T(grp.find(class_='k-dd-faq-group__badge')); rec['subgroup_anchor']=grp.get('id')
        add('page-'+fm,rec,f,pos,topic=fm,heading=T(h))
    # 4 wcc (WhyCustomers) + HowTo
    w=S.find_all(class_='k-wcc-faq__q')
    for pos,b in enumerate(w):
        add('page-'+fm,{'question':b.find('span').get_text(),'answer_html':None,'answer_text':None},f,pos,topic=fm,heading=T(b.find_previous('h2')),note='Questions only: no answers exist in the wireframe (runtime FAQS object not defined).')
    if fm=='HowTo':
        h=[x for x in S.find_all('h2') if 'Everything You Need to Know' in x.get_text()]
        if h:
            sec=h[0].find_parent('section')
            pos=0
            for dv in sec.find_all('div'):
                i=dv.find('i',recursive=False)
                if i is not None and i.get_text()=='+':
                    q=''.join(str(c) for c in dv.children if isinstance(c,NavigableString))
                    add('page-HowTo',{'question':q,'answer_html':None,'answer_text':None},f,pos,topic='HowTo',heading=h[0].get_text(),note='Questions only: no answers exist in the wireframe (runtime FAQS object not defined).'); pos+=1
    # 5 FaqTabs extra board
    if f=='FaqTabs.dc.html':
        i=j.find('const Q=')
        Q,_=json.JSONDecoder().raw_decode(j[i+8:])
        for pos,(t,q,a) in enumerate(Q):
            add('site-faq-tabs',{'tab':t,'question':q,'answer_html':None,'answer_text':a},f,pos)
    # 6 Article FAQs (h2 FAQ heading followed by h3 question + p answers)
    if fm.startswith('Article'):
        els=[e for e in S.body.find_all(['h2','h3','p','li'])]
        hs=[k for k,e in enumerate(els) if e.name=='h2' and re.search(r'FAQ|Frequently Asked',e.get_text(),re.I)]
        if hs:
            k0=hs[-1]; cur=None; pos=0
            for e in els[k0+1:]:
                if e.name=='h2': break
                if e.name=='h3':
                    if cur: add('article-'+fm,cur,f,pos,topic=fm,heading=els[k0].get_text()); pos+=1
                    cur={'question':e.get_text(),'answer_html':'','answer_text':''}
                elif cur is not None:
                    if e.name=='li' and e.find_parent(['p']) : continue
                    if e.name=='p' and e.find_parent('li'): continue
                    cur['answer_html']+=clean_html(str(e)); cur['answer_text']+=('\n\n' if cur['answer_text'] else '')+e.get_text()
            if cur: add('article-'+fm,cur,f,pos,topic=fm,heading=els[k0].get_text())
groups=[]
for gid,lst in occ.items():
    if gid=='site-faq-tabs':
        keyfn=lambda r:(norm(r['question']),norm(r['answer_text']))
    else:
        keyfn=lambda r:norm(r['question'])
    # FaqTabs plain-text answers: compare on text only
    items=merge(lst,keyfn,ignore=())
    boards=[]
    for _,b,_ in lst:
        if b not in boards: boards.append(b)
    g={'group_id':gid}; g.update(meta.get(gid,{})); g['source_boards']=boards; g['count']=len(items)
    out=[]
    for n,it in enumerate(items):
        rec={'id':'%s-%02d'%(gid,n+1)}; rec.update(it); out.append(rec)
    g['items']=out
    groups.append(g)
json.dump(groups,open('faq_groups.json','w'),ensure_ascii=False,indent=1)
for g in groups: print(g['group_id'],g['count'],len(g['source_boards']),sum(1 for i in g['items'] if 'variants' in i), g.get('heading'))
