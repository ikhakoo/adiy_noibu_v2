import sys;sys.path.insert(0,'.')
from lib import *
OUT=W+'/seed/'
GEN='2026-12-15'
# ---------- FAQs
G=json.load(open('faq_groups.json'))
for g in G:
    for it in g['items']:
        if it.get('answer_html') and '<' in it['answer_html'] and g['group_id']!='site-faq-tabs' and not g['group_id'].startswith('page-Material') and not g['group_id'].startswith('page-Size'):
            it['answer_html']=strip_empty_i(it['answer_html'])
        if 'variants' in it:
            vs=[v for v in it['variants'] if not (v['boards']==['FaqTabs.dc.html'] and set(v['fields'])<={'answer_html'})]
            if vs: it['variants']=vs
            else: it.pop('variants'); it.pop('canonical_boards',None)
    if g['group_id']=='site-faq-tabs':
        g['note']='FTABS JS array (tab index -> [question, answer_html]); FaqTabs.dc.html (Extra board) stores the same Q&As as plain text in JS array Q with tab names.'
    if g['group_id'] in ('page-WhyCustomers','page-HowTo'):
        g['note']='Questions only. No answers exist anywhere in the wireframe (the runtime FAQS object is not defined on these boards).'
    if g['group_id'].startswith('article-'):
        g['note']='Parsed from the article body: last h2 matching FAQ/Frequently Asked, then each h3 = question and following p/li = answer until the next h2. Text that is not an h3 (e.g. a question written as a plain <p>) stays inside the previous answer, as in the wireframe markup.'
    if g['group_id'].startswith('page-Material') or g['group_id'].startswith('page-Size'):
        g['note']='Answers from the board script FAQS object (HTML strings, kept verbatim incl. links to wireframe board files); question order from the rendered k-sdp-faq__q list.'
order=lambda g:(0 if g['group_id']=='site-faq-tabs' else 2 if g['group_id'].startswith('article-') else 1)
G=sorted(G,key=order)
topic_map={'page-State':'State page: New York (State.dc.html)','page-StateB':'State page: California (StateB.dc.html)','page-City':'City page: Buffalo, NY (City.dc.html)','page-CityB':'City page: Albany, NY (CityB.dc.html)',
 'page-MaterialPage':'Deck kits by material: Pressure-treated wood','page-MaterialComp':'Deck kits by material: Composite','page-SizePage':'Size page: 12x12 pressure-treated','page-SizeComp':'Size page: 12x12 composite',
 'page-DeckVsPatio':'Deck vs Patio guide','page-RV':'RV decks page','page-Directory':'Deck builders directory','page-Financing':'Financing page','page-Partners':'Partners page','page-WhyCustomers':'Why customers choose A-DIY landing page','page-HowTo':'How-to landing page','site-faq-tabs':'Site-wide tabbed FAQ (Home, FAQ, Consultation, product pages)'}
for g in G:
    g['topic']=topic_map.get(g['group_id'],g.get('topic'))
    if g['group_id'].startswith('article-'): g['topic']='Blog article FAQ: '+g['group_id'][8:]
nfaq=sum(g['count'] for g in G)
dump('faqs.json',{'_about':'FAQ items extracted verbatim, grouped by page/topic. See README.md.','generated':GEN,'group_count':len(G),'item_count':nfaq,'groups':G})
# ---------- states / cities
geo=json.load(open('geo.json'))
dump('states.json',{'_about':'US states: StateAll.dc.html data array S (48 states), Directory tiles (50 incl. AK/HI), full page copy for NY (State) and CA (StateB). See README.md.','generated':GEN,
   'stateall_template_strings':{'source_board':'StateAll.dc.html','h1':'Deck Builders in {{ n }}: {{ a }} Deck Costs, Permits and a Faster Way to Build','url_pattern':'a-diy.com/pages/{{ handle }}','note':'Template strings as written in StateAll; tokens n = state name, a = abbreviation.'},
   'count':len(geo['states']),'states':geo['states']})
dump('cities.json',{'_about':'Cities: CityAll.dc.html data array C (100 cities), state page city cards (NY, CA), full page copy for Buffalo (City) and Albany (CityB). See README.md.','generated':GEN,'count':len(geo['cities']),'cities':geo['cities']})
# ---------- deck sizes
D=json.load(open('decks.json'))
# merge consecutive spec groups with same heading/board
sg=[]
for g in D['spec_row_groups']:
    if sg and sg[-1]['group_id']==g['group_id'] and sg[-1]['heading']==g['heading'] and sg[-1]['source_board']==g['source_board']:
        sg[-1]['rows']+=g['rows']
    else: sg.append(g)
for s in D['sizes']:
    if s.get('wireframe_size_page'):
        sr=[]
        for g in s['wireframe_size_page']['spec_rows']:
            if sr and sr[-1]['heading']==g['heading']: sr[-1]['rows']+=g['rows']
            else: sr.append(g)
        s['wireframe_size_page']['spec_rows']=sr
live=json.load(open(W+'/live/products1.json'))['products']
dump('deck_sizes.json',{'_about':'One record per material x size. Wireframe card/SizeAll/product-variant data merged with the live store (live/products1.json); live store wins for price/SKU/variant ids. See README.md.','generated':GEN,
   'live_products':[{'product_id':p['id'],'handle':p['handle'],'title':p['title'],'options':[{'name':o['name'],'values':o['values']} for o in p['options']]} for p in live],
   'count':len(D['sizes']),'sizes':D['sizes'],'spec_row_groups':sg})
# ---------- videos / gallery / articles / reviews already
V=json.load(open('videos.json'))
dump('videos.json',{'_about':'Videos (carousel, inline and embed placeholders). Review-card videos are in reviews.json. See README.md.','generated':GEN,'count':len(V['videos']),**V})
GA=json.load(open('gallery.json'))
dump('gallery.json',{'_about':'Gallery image groups. See README.md.','generated':GEN,'group_count':len(GA),'item_count':sum(g['count'] for g in GA),'groups':GA})
AR=json.load(open('articles.json'))
dump('articles.json',{'_about':'Blog articles (Article*.dc.html) with Blog listing data. See README.md.','generated':GEN,'count':len(AR),'articles':AR})
