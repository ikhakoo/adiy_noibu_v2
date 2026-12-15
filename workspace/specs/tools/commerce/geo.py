import sys;sys.path.insert(0,'.')
from lib import *
def arr(f,name):
    j=js(f); i=j.find('const %s='%name)+len(name)+7
    return json.JSONDecoder().raw_decode(j[i:])[0]
SA=arr('StateAll.dc.html','S'); CA=arr('CityAll.dc.html','C')
j=js('CityAll.dc.html'); i=j.find(',P=')+3; P=json.JSONDecoder().raw_decode(j[i:])[0]
# Directory tiles (desktop + mobile)
dir_boards=['Directory.dc.html','MDirectory.dc.html','MDirectory_2.dc.html']
tiles=collections.OrderedDict(); popular={}
for f in dir_boards:
    S=soup(f)
    for reg in S.find_all(class_='k-dd-region'):
        rname=T(reg.find(class_='k-dd-region__name'))
        rcount=T(reg.find(class_='k-dd-region__count'))
        for t in reg.find_all(class_='k-dd-tile'):
            ab=T(t.find(class_='k-dd-tile__badge'))
            rec={'region_label':rname,'region_count_text':rcount,'abbr':ab,'name':T(t.find(class_='k-dd-tile__name')),
                 'sub':T(t.find(class_='k-dd-tile__sub')),'pill':T(t.find(class_='k-dd-tile__pill')),
                 'href':t.get('href'),'delivery_available':('k-dd-tile--off' not in t['class']),'tile_classes':[c for c in t['class'] if c.startswith('k-dd-tile--')]}
            tiles.setdefault(ab,[]).append((rec,f))
    pop=S.find(class_='k-dd-popular')
    if pop: popular[f]=[{'text':a.get_text(),'href':a.get('href')} for a in pop.find_all('a')]
def consolidate(lst):
    recs={}
    for r,f in lst:
        k=json.dumps(r,sort_keys=True,ensure_ascii=False); recs.setdefault(k,(r,[]))[1].append(f)
    vals=list(recs.values())
    base=dict(vals[0][0]); base['source_boards']=vals[0][1]
    if len(vals)>1: base['variants']=[{'fields':{a:b for a,b in r.items() if base.get(a)!=b},'boards':bs} for r,bs in vals[1:]]
    return base
# full pages
def page_copy(boards, skip=('video_carousel','consultant_cta_banner_qfpJDQ')):
    canon=boards[0]; S=soup(canon)
    secs=collections.OrderedDict()
    for s in S.find_all(attrs={'data-sec':True}):
        n=s['data-sec']
        if n in skip: continue
        secs[n]=blocks(s)
    diffs={}
    for b in boards[1:]:
        S2=soup(b)
        for s in S2.find_all(attrs={'data-sec':True}):
            n=s['data-sec']
            if n not in secs: continue
            a=[norm(x.get('text')) for x in secs[n] if 'text' in x]; c=[norm(x.get('text')) for x in blocks(s) if 'text' in x]
            if a!=c:
                diffs.setdefault(b,{})[n]=[t for t in c if t not in a]
    return {'canonical_board':canon,'boards':boards,'sections':secs,'text_differences_on_other_boards':diffs or None}
def ss_cities(f):
    S=soup(f); out=[]
    for c in S.find_all(class_='k-ss-city'):
        img=c.find('img'); a=c if c.name=='a' else c.find('a')
        out.append({'label':c.get_text(),'href':a.get('href') if a else None,'image':{'src':img.get('src'),'alt':img.get('alt')} if img else None})
    return out
def quote(f):
    S=soup(f); s=S.find(attrs={'data-sec':'quote'})
    if not s: return None
    bq=s.find('blockquote'); cite=s.find(['cite','footer','figcaption'])
    return {'blockquote_text':bq.get_text() if bq else None,'blockquote_html':clean_html(bq.decode_contents()) if bq else None,'cite_text':cite.get_text() if cite else None}
state_pages={'NY':['State.dc.html','State_2.dc.html','State_3.dc.html','MState.dc.html','MState_2.dc.html','MState_3.dc.html','MState_4.dc.html'],
             'CA':['StateB.dc.html','StateB_2.dc.html','StateB_3.dc.html']}
city_pages={'Buffalo':['City.dc.html','City_2.dc.html','City_3.dc.html','MCity.dc.html','MCity_2.dc.html','MCity_3.dc.html','MCity_4.dc.html'],
            'Albany':['CityB.dc.html','CityB_2.dc.html','CityB_3.dc.html']}
states=[]
seen=set()
for x in SA:
    name,ab,region,handle,intro,cintro,plead,office,cities=x
    st={'name':name,'abbreviation':ab,'region':region,'handle':handle,
        'stateall':{'source_board':'StateAll.dc.html','intro':intro,'cities_intro':cintro,'permit_lead':plead,'building_office':office,'city_guides':cities}}
    t=tiles.get(ab)
    st['directory_tile']=consolidate(t) if t else None
    st['popular_chip']=None
    for f,chips in popular.items():
        for c in chips:
            if c['text']==name: st['popular_chip']={'text':c['text'],'href':c['href'],'boards':[b for b,cc in popular.items() if any(q['text']==name for q in cc)]}
    if ab in state_pages:
        pb=state_pages[ab]
        st['full_page']=page_copy(pb)
        st['full_page']['h1']=T(soup(pb[0]).find('h1'))
        st['full_page']['testimonial']=quote(pb[0])
        st['full_page']['cities_grid']=ss_cities(pb[0])
        st['full_page']['faq_group_id']='page-'+('State' if ab=='NY' else 'StateB')
        st['full_page']['sections'].pop('faq',None)
    else:
        st['full_page']=None
    states.append(st); seen.add(ab)
for ab,t in tiles.items():
    if ab not in seen:
        r=consolidate(t)
        states.append({'name':r['name'],'abbreviation':ab,'region':None,'handle':None,'stateall':None,'directory_tile':r,'popular_chip':None,'full_page':None,
                       'note':'Only on the Directory board (not in StateAll).'})
cities=[]
for o,x in enumerate(CA):
    name,ab,stname,handle,intro,rule,delivery=x
    c={'name':name,'state_abbreviation':ab,'state_name':stname,'handle':handle,
       'cityall':{'source_board':'CityAll.dc.html','hero_intro':intro,'permit_rule_of_thumb':rule,'delivery':delivery,
                  'image':({'src':P[name],'alt':None} if name in P else None)}}
    st=[s for s in SA if s[1]==ab]
    c['stateall_city_guide_position']=(st[0][8].index(name)+1) if st and name in st[0][8] else None
    cities.append(c)
# state page grids
for ab,pb in state_pages.items():
    g=ss_cities(pb[0])
    for pos,e in enumerate(g):
        lab=norm(e['label'])
        m=[c for c in cities if c['state_abbreviation']==ab and c['name']==lab]
        entry={'board':pb[0],'boards':pb,'position':pos+1,'label':e['label'],'href':e['href'],'image':e['image']}
        if m: m[0].setdefault('state_page_card',entry)
        else:
            entry['note']='Card label does not match any CityAll city name exactly; not merged.'
            cities.append({'name':None,'state_abbreviation':ab,'unmatched_state_page_card':entry})
for c in cities:
    c.setdefault('state_page_card',None) if c.get('name') else None
    if c.get('name') in city_pages:
        pb=city_pages[c['name']]
        c['full_page']=page_copy(pb); c['full_page']['h1']=T(soup(pb[0]).find('h1'))
        c['full_page']['faq_group_id']='page-'+('City' if c['name']=='Buffalo' else 'CityB')
        c['full_page']['sections'].pop('faq',None)
    elif c.get('name'):
        c['full_page']=None
# directory teaser
for s in states:
    t=s.get('directory_tile')
    if t and t.get('sub') and '·' in t['sub']:
        names=[norm(x) for x in re.split(r'·',re.sub(r'\+\s*\d+\s*more','',t['sub']))]
        for i,n in enumerate(names):
            for c in cities:
                if c.get('name')==n and c['state_abbreviation']==s['abbreviation']: c['directory_teaser_position']=i+1
json.dump({'states':states,'cities':cities},open('geo.json','w'),ensure_ascii=False,indent=1)
print(len(states),len(cities))
for s in states:
    if s['full_page']: print(s['abbreviation'],list(s['full_page']['sections']),s['full_page']['text_differences_on_other_boards'] and {k:list(v) for k,v in s['full_page']['text_differences_on_other_boards'].items()})
for c in cities:
    if c.get('full_page'): print(c['name'],list(c['full_page']['sections']),c['full_page']['text_differences_on_other_boards'] and {k:list(v) for k,v in c['full_page']['text_differences_on_other_boards'].items()})
    if c.get('unmatched_state_page_card'): print('UNMATCHED',c)
print(sum(1 for c in cities if c.get('state_page_card')))
