import sys;sys.path.insert(0,'.')
from lib import *
def money(s):
    if s is None: return None
    m=re.search(r'\$\s?([\d,]+(?:\.\d+)?)',s); return float(m.group(1).replace(',','')) if m else None
def size_key(txt):
    m=re.search(r'(\d+)\s*[×xX]\s*(\d+)',txt or ''); return (int(m.group(1)),int(m.group(2))) if m else None
live=json.load(open(W+'/live/products1.json'))['products']
LP={}
for p in live:
    mat='wood' if 'pressure' in p['handle'] else 'composite'
    for v in p['variants']:
        k=size_key(v['option1'])
        LP.setdefault((mat,k),{'product_id':p['id'],'product_handle':p['handle'],'product_title':p['title'],'variants':[]})['variants'].append(
            {'variant_id':v['id'],'title':v['title'],'option1':v['option1'],'option2':v['option2'],'sku':v['sku'],'price':v['price'],'compare_at_price':v['compare_at_price'],'available':v['available'],
             'featured_image':({'src':v['featured_image']['src'],'alt':v['featured_image']['alt']} if v.get('featured_image') else None)})
occ=collections.defaultdict(list)
def mat_of(label):
    return 'composite' if 'omposite' in (label or '') else 'wood'
for f in ['BySize.dc.html','MBySize.dc.html','MBySize_2.dc.html','MaterialPage.dc.html','MaterialPage_2.dc.html','MMaterialPage.dc.html','MMaterialPage_2.dc.html','MMaterialPage_3.dc.html','MMaterialPage_4.dc.html','MaterialComp.dc.html','MaterialComp_2.dc.html','MMaterialComp.dc.html','MMaterialComp_2.dc.html','MMaterialComp_3.dc.html']:
    S=soup(f)
    for pos,c in enumerate(S.find_all(class_='k-sdpc-card')):
        g=lambda cl:(T(c.find(class_=cl)))
        img=c.find('img'); a=c.find('a')
        rec={'title':g('k-sdpc-card__title'),'material_label':g('k-sdpc-card__material'),
             'badges':[x.get_text() for x in c.find_all(class_='k-sdpc-badge')],
             'specs':[x.get_text() for x in c.find(class_='k-sdpc-card__specs').find_all('li')] if c.find(class_='k-sdpc-card__specs') else [],
             'price_now_text':g('k-sdpc-card__now'),'price_was_text':g('k-sdpc-card__was'),'code_text':g('k-sdpc-card__code'),
             'swatches':[x.get_text() for x in c.find_all(class_='k-sdpc-swatch__name')],
             'image':{'src':img.get('src'),'alt':img.get('alt')} if img else None,'href':a.get('href') if a else None}
        k=(mat_of(rec['material_label']),size_key(rec['title']))
        occ[k].append((rec,f,pos))
# SizeAll
j=js('SizeAll.dc.html')
def jv(name):
    i=j.find(name+'='); return json.JSONDecoder().raw_decode(j[i+len(name)+1:])[0]
WI=jv('const WI'); CI=jv(',CI') if False else None
i=j.find('CI='); CI=json.JSONDecoder().raw_decode(j[i+3:])[0]
i=j.find('const W=[['); Wl=json.JSONDecoder().raw_decode(j[i+8:])[0]
i=j.find(',C=[['); Cl=json.JSONDecoder().raw_decode(j[i+3:])[0]
sizeall={}
for mat,L,IM in (('wood',Wl,WI),('composite',Cl,CI)):
    for w,l,p in L:
        sizeall[(mat,(w,l))]={'source_board':'SizeAll.dc.html','width':w,'length':l,'price':p,'image':({'src':IM.get('%dx%d'%(w,l)),'alt':None} if IM.get('%dx%d'%(w,l)) else None)}
# product variant cards + gallery index
prodv={}
for mat,boards in (('wood',['ProductWood.dc.html','ProductWood_2.dc.html','MProductWood.dc.html','MProductWood_2.dc.html']),('composite',['ProductComposite.dc.html','ProductComposite_2.dc.html','MProductComposite.dc.html','MProductComposite_2.dc.html'])):
    for f in boards:
        S=soup(f); jj=js(f)
        m=re.search(r'^IMG\s*=',jj,re.M); IMG=json.JSONDecoder().raw_decode(jj[m.end():].lstrip())[0] if m else {}
        slides=S.find_all(class_='k-swiper-slide')
        for pos,c in enumerate(S.find_all(class_='k-custom-variant-card')):
            lab=T(c.find(class_='k-size-title')); img=c.find('img')
            k=(mat,size_key(lab))
            gi=IMG.get(norm(lab))
            gimg=None
            if gi is not None and gi<len(slides):
                im=slides[gi].find('img'); gimg={'slide_index':gi,'src':im.get('src') if im else None,'alt':im.get('alt') if im else None}
            r={'label':lab,'thumbnail':{'src':img.get('src'),'alt':img.get('alt')} if img else None,'gallery_image':gimg}
            prodv.setdefault(k,[]).append((r,f))
# size detail pages
def page_copy(boards, skip=('video_carousel','consultant_cta_banner_qfpJDQ','reviews','faq')):
    S=soup(boards[0]); secs=collections.OrderedDict()
    for s in S.find_all(attrs={'data-sec':True}):
        if s['data-sec'] in skip: continue
        secs[s['data-sec']]=blocks(s)
    return {'canonical_board':boards[0],'boards':boards,'sections':secs}
def dl_rows(f):
    S=soup(f); out=[]
    for dl in S.find_all('dl'):
        h=dl.find_previous(['h2','h3'])
        out.append({'heading':T(h),'rows':[{'label':dt.get_text(),'value':dt.find_next_sibling('dd').get_text() if dt.find_next_sibling('dd') else None} for dt in dl.find_all('dt')]})
    return out
detail={('wood',(12,12)):['SizePage.dc.html','SizePage_2.dc.html','MSizePage.dc.html','MSizePage_2.dc.html','MSizePage_3.dc.html'],
        ('composite',(12,12)):['SizeComp.dc.html','SizeComp_2.dc.html','MSizeComp.dc.html','MSizeComp_2.dc.html','MSizeComp_3.dc.html']}
FLAGS=[]
sizes=[]
keys=list(occ.keys())
for k in sizeall:
    if k not in keys: keys.append(k)
for k in LP:
    if k not in keys: keys.append(k)
for k in keys:
    mat,(w,l)=k
    rec={'id':'%s-%dx%d'%(mat,w,l),'material':mat,'width_ft':w,'length_ft':l}
    cards=merge(occ.get(k,[]),lambda r:'x')
    rec['wireframe_card']=cards[0] if cards else None
    rec['wireframe_sizeall']=sizeall.get(k)
    pv=prodv.get(k)
    if pv:
        base=pv[0][0]; rec['wireframe_product_variant_card']=dict(base,source_boards=[f for _,f in pv])
        diffs=[(r,f) for r,f in pv if r!=base]
        if diffs: rec['wireframe_product_variant_card']['variants']=[{'fields':{a:b for a,b in r.items() if base.get(a)!=b},'board':f} for r,f in diffs]
    else: rec['wireframe_product_variant_card']=None
    if k in detail:
        pc=page_copy(detail[k]); pc['h1']=T(soup(detail[k][0]).find('h1')); pc['spec_rows']=dl_rows(detail[k][0])
        pc['faq_group_id']='page-'+('SizePage' if mat=='wood' else 'SizeComp')
        rec['wireframe_size_page']=pc
    else: rec['wireframe_size_page']=None
    lv=LP.get(k)
    rec['live']=lv
    # comparisons
    flags=[]
    lp=float(lv['variants'][0]['price']) if lv else None
    if lv is None:
        flags.append({'type':'not_in_live_store','detail':'size/material present in wireframe but no live variant'})
    if not occ.get(k) and k not in sizeall:
        flags.append({'type':'not_in_wireframe','detail':'live variant has no wireframe card'})
    checks=[]
    if rec['wireframe_card']:
        c=rec['wireframe_card']
        reg=c['price_was_text'] or c['price_now_text']
        checks.append(('card regular price (was price if shown, otherwise the single price)',reg,c['source_boards']))
        if c['price_was_text']:
            rec['wireframe_promo']={'price_now_text':c['price_now_text'],'code_text':c['code_text'],'note':'Promo/with-code price shown on cards; not a live variant price'}
        for v in c.get('variants',[]):
            for fld in ('price_was_text','price_now_text'):
                if fld in v['fields']: checks.append(('card '+fld+' (variant boards)',v['fields'][fld],v['boards']))
    if rec['wireframe_sizeall']:
        checks.append(('SizeAll price',str(rec['wireframe_sizeall']['price']),['SizeAll.dc.html']))
    if rec['wireframe_size_page']:
        for x in rec['wireframe_size_page']['sections'].get('hero',[]):
            if x.get('tag')=='p' and re.fullmatch(r'\$[\d,]+\.\d\d',norm(x.get('text') or '')):
                checks.append(('size page regular price',x['text'],detail[k])); break
    rec['price_checks']=[]
    for what,txt,b in checks:
        val=money(txt) if txt and '$' in txt else (float(txt) if txt else None)
        ok=(lp is not None and val==lp)
        rec['price_checks'].append({'field':what,'wireframe_text':txt,'wireframe_value':val,'live_price':lv['variants'][0]['price'] if lv else None,'matches_live':ok,'boards':b})
        if lp is not None and not ok:
            flags.append({'type':'price_mismatch','field':what,'wireframe_text':txt,'live_price':lv['variants'][0]['price'],'boards':b})
    if lv:
        lvc=[v['option2'] for v in lv['variants'] if v['option2']]
        wc=rec['wireframe_card']['swatches'] if rec['wireframe_card'] else []
        if mat=='composite' and sorted(lvc)!=sorted(wc):
            flags.append({'type':'colour_mismatch','wireframe_swatches':wc,'live_colours':lvc})
    rec['mismatch_flags']=flags
    sizes.append(rec)
# shared spec rows
spec_groups=[]
for name,boards in (('material-page-wood',['MaterialPage.dc.html','MaterialPage_2.dc.html','MMaterialPage.dc.html']),('material-page-composite',['MaterialComp.dc.html','MaterialComp_2.dc.html','MMaterialComp.dc.html'])):
    for g in dl_rows(boards[0]):
        spec_groups.append({'group_id':name,'source_board':boards[0],'also_on':boards[1:],**g})
for name,f in (('product-wood','ProductWood.dc.html'),('product-composite','ProductComposite.dc.html'),('product-reserve-wood','ProductReserve.dc.html'),('product-reserve-composite','ReserveComp.dc.html'),('product-split-wood','ProductSplit.dc.html'),('product-split-composite','SplitComp.dc.html')):
    S=soup(f); s=S.find(attrs={'data-sec':'product_details_specs_ffcgeN'})
    bl=blocks(s); cur=None; groups=[]
    for x in bl:
        if x['tag']=='h3': cur={'heading':x['text'],'rows':[]}; groups.append(cur)
        elif x['tag']=='img' and cur is not None: cur['rows'].append({'image':{'src':x['src'],'alt':x['alt']},'label':None,'value':None})
        elif x['tag']=='h4' and cur is not None:
            if cur['rows'] and cur['rows'][-1]['label'] is None: cur['rows'][-1]['label']=x['text']
            else: cur['rows'].append({'image':None,'label':x['text'],'value':None})
        elif x['tag']=='p' and cur is not None and cur['rows']: cur['rows'][-1]['value']=x['text']
    for g in groups: spec_groups.append({'group_id':name+'-details-specs','source_board':f,**g})
# dedupe spec groups with identical rows
seen={}; spec_out=[]
for g in spec_groups:
    key=json.dumps([g['heading'],g['rows']],ensure_ascii=False)
    if key in seen: seen[key]['also_identical_on'].append(g['source_board']); continue
    g['also_identical_on']=[]; seen[key]=g; spec_out.append(g)
json.dump({'sizes':sizes,'spec_row_groups':spec_out},open('decks.json','w'),ensure_ascii=False,indent=1)
print(len(sizes),len(spec_out))
for s in sizes: print(s['id'],[ (f['type'],f.get('field'),f.get('wireframe_text')) for f in s['mismatch_flags']])
