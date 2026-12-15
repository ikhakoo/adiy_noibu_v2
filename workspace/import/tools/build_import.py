#!/usr/bin/env python3
"""Build /home/user/wireframe/import/{definitions.graphql.json, entries/*.jsonl, assignments.json, media-todo.json}
from seed/*.json, copy/material-*.json and import/*.{json,md}. Prep only: nothing is sent to Shopify.

Rules: verbatim values (typos and whitespace kept), null/absent seed values omitted, no invented values.
References to other records are written as placeholder GIDs `gid://REF/<type>/<handle>` (metaobjects) or
`gid://REF/Page/<handle>`, `gid://REF/Product/<handle>`; a runner resolves them to real GIDs at import time.
Files (images/videos) are NOT set: each entry lists them under `_meta.todo_files` (wireframe alt + src).
Run: python3 -I /home/user/wireframe/import/tools/build_import.py

LIVE DATA MODEL (2026-12-15, import/live-schema-check.md + handle-map.json, read-only GraphQL):
- deck_size_page entries are "<seed>-seo"; material data lives on deck_size_page "wood-material" / "composite-material"
  (no deck_material type: not created). Existing live values are never overwritten (build_label = stat label live).
- city_seo_state.cities -> city_seo_city (live, 100 entries); state_seo_city is not touched (its `state` is text live).
- FAQs that exist live (matched by question text: 59 state_seo_faq + 52 deck_faq) are not upserted; assignments use
  the live handles. Size/material FAQs are deck_faq (deck_size_page.faqs only accepts deck_faq).
- Publishable live types (state_seo_faq) are upserted with capabilities.publishable.status ACTIVE.
- product custom.specs is taken live (list.single_line_text_field): the content_card list uses custom.spec_cards.
- Only definitions with no live equivalent that the theme reads are created.
"""
import json, os, re
from html.parser import HTMLParser

ROOT = '/home/user/wireframe'
SEED = f'{ROOT}/seed'
OUT = f'{ROOT}/import'
ENT = f'{OUT}/entries'
os.makedirs(ENT, exist_ok=True)

def load(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)

reviews = load(f'{SEED}/reviews.json')
faqs = load(f'{SEED}/faqs.json')
states = load(f'{SEED}/states.json')
cities = load(f'{SEED}/cities.json')
sizes = load(f'{SEED}/deck_sizes.json')
videos = load(f'{SEED}/videos.json')
gallery = load(f'{SEED}/gallery.json')
articles = load(f'{SEED}/articles.json')
mat_copy = {'wood': load(f'{ROOT}/copy/material-wood.json'), 'composite': load(f'{ROOT}/copy/material-composite.json')}
HMAP = load(f'{OUT}/handle-map.json')
SIZE_LIVE = HMAP['deck_size_page']['map']                       # seed size id -> live deck_size_page handle (-seo)
MAT_LIVE = {m: v['deck_size_page'] for m, v in HMAP['deck_material']['map'].items()}   # wood -> wood-material
STATE_LIVE = HMAP['city_seo_state']['map']                       # state handle -> live handle or None
CITY_LIVE = HMAP['state_seo_city__cities']['map']                # seed city -> {city_seo_city, page, ...}
FAQ_LIVE = HMAP['state_seo_faq']['map']                          # seed faq handle -> {type, handle} (live, by question text)
LIVE_DEF_ID = {'city_seo_city': 'gid://shopify/MetaobjectDefinition/163376889878',
               'state_seo_faq': 'gid://shopify/MetaobjectDefinition/152769331222',
               'deck_faq': 'gid://shopify/MetaobjectDefinition/138521313302',
               'deck_use_case': 'gid://shopify/MetaobjectDefinition/138521280534',
               'deck_size_page': 'gid://shopify/MetaobjectDefinition/138522132502',
               'city_seo_state': 'gid://shopify/MetaobjectDefinition/163377217558'}
PUBLISHABLE_LIVE = {'state_seo_faq', 'state_seo_city'}           # live capability publishable ON -> upsert ACTIVE
DROPPED = {'state_seo_city': 'live type has `state` as text and the seed cities are the live city_seo_city entries (live-schema-check.md I3)',
           'deck_material': 'no deck_material type live; material data is on deck_size_page wood-material / composite-material (I7)',
           'deck_size_page': 'live entries are not written: the definition is at the 40-field max; the planned fields are on deck_size_extra (same handles)'}

def REF(t, h):
    return f'gid://REF/{t}/{h}'

def handleize(s):
    s = s.lower().replace('&', ' ')
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s

# ---------------------------------------------------------------- board -> live URL (analysis/23-live-urls.md)
BOARD_URL = {
    'Article09': '/blogs/news/save-money-building-a-deck',
    'Article16': '/blogs/news/how-long-does-it-take-to-build-a-deck',
    'BySize': '/collections/deck-kits-by-size',
    'CompositeVsWood': '/pages/composite-vs-wood',
    'Consultation': '/pages/design-consultation',
    'HowTo': '/pages/how-to-build-your-own-deck',
    'Main': '/',
    'MaterialComp': '/collections/composite-deck-kits',
    'MaterialPage': '/collections/pressure-treated-wood-deck-kits',
    'PolicyWarranty': '/pages/a-diy-warranty',
    'ProductComposite': '/products/a-diy-composite-deck-kit',
    'ProductWood': '/products/pressure-treated-kiln-dried-wood-deck-kit',
    'SizeComp': '/collections/12x12-composite-deck-kit',          # board = 12x12 template (ambiguous)
    'SizePage': '/collections/12x12-pressure-treated-deck-kit',   # board = 12x12 template (ambiguous)
    'Tracking': '/pages/tracking',
    'Reviews': '/pages/reviews',
    'ByMaterial': '/collections/deck-kits-by-material',
}
AMBIGUOUS_BOARDS = {'SizeComp', 'SizePage'}

def map_href(href, flags):
    m = re.match(r'^([A-Za-z0-9_]+)\.dc\.html(#.*)?$', href or '')
    if not m:
        return href
    board = re.sub(r'_\d+$', '', m.group(1))
    url = BOARD_URL.get(board)
    if url is None:
        flags.add(f'link-unmapped:{href}')
        return href
    if board in AMBIGUOUS_BOARDS:
        flags.add(f'link-ambiguous:{board}->{url}')
    return url + (m.group(2) or '')

LIVE_URL_TEXT = open(f'{ROOT}/analysis/23-live-urls.md', encoding='utf-8').read()

def fix_size_link(link, flags):
    # SizePage/SizeComp boards are the 12x12 template; when the link text names a size, point at that size's live collection
    text = ''.join(c.get('value', '') for c in link['children'])
    m = re.search(r'(\d+)\s*[×x]\s*(\d+)', text)
    suffix = 'composite-deck-kit' if link['_board'] == 'SizeComp' else 'pressure-treated-deck-kit'
    if m:
        url = f'/collections/{m.group(1)}x{m.group(2)}-{suffix}'
        if f'`{url}`' in LIVE_URL_TEXT:
            link['url'] = url
            flags.discard(f"link-ambiguous:{link['_board']}->{BOARD_URL[link['_board']]}")
            flags.add(f'link-mapped-by-text:{text}->{url}')
            return
    flags.add(f"link-ambiguous:{link['_board']}->{link['url']}")

# ---------------------------------------------------------------- HTML -> Shopify rich_text_field JSON
class RT(HTMLParser):
    def __init__(self, flags):
        super().__init__(convert_charrefs=True)
        self.root = {'type': 'root', 'children': []}
        self.para = None
        self.link = None
        self.marks = []
        self.flags = flags
    def _ensure_para(self):
        if self.para is None:
            self.para = {'type': 'paragraph', 'children': []}
            self.root['children'].append(self.para)
    def _close_para(self):
        self.para = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'p':
            self._close_para(); self._ensure_para()
        elif tag == 'div':
            self._close_para()
        elif tag == 'br':
            self._ensure_para(); self._text('\n')
        elif tag == 'a':
            self._ensure_para()
            self.link = {'type': 'link', 'url': map_href(a.get('href'), self.flags), 'children': [],
                         '_board': re.sub(r'(_\d+)?\.dc\.html.*$', '', a.get('href') or '')}
            if a.get('target') == '_blank':
                self.link['target'] = '_blank'
            self.para['children'].append(self.link)
        elif tag in ('strong', 'b'):
            self.marks.append('bold')
        elif tag in ('em', 'i'):
            self.marks.append('italic')
        else:
            self.flags.add(f'html-tag-dropped:{tag}')
    def handle_endtag(self, tag):
        if tag == 'p':
            self._close_para()
        elif tag == 'a':
            if self.link is not None and self.link.get('_board') in AMBIGUOUS_BOARDS:
                fix_size_link(self.link, self.flags)
            if self.link is not None:
                self.link.pop('_board', None)
            self.link = None
        elif tag in ('strong', 'b', 'em', 'i') and self.marks:
            self.marks.pop()
    def _text(self, t):
        node = {'type': 'text', 'value': t}
        for m in self.marks:
            node[m] = True
        (self.link or self.para)['children'].append(node)
    def handle_data(self, data):
        if self.para is None and not data.strip():
            return  # whitespace between block elements
        self._ensure_para(); self._text(data)

def html_to_rich_text(html, flags):
    p = RT(flags); p.feed(html); p.close()
    # drop empty paragraphs
    p.root['children'] = [c for c in p.root['children'] if c['children']]
    return json.dumps(p.root, ensure_ascii=False)

# ---------------------------------------------------------------- content flags (same categories as seed/README.md FLAGS)
LIVE_PRICES = set()
for s in sizes['sizes']:
    for v in s['live']['variants']:
        LIVE_PRICES.add(int(float(v['price'])))
RX_PRECUT = re.compile(r'pre[- ]?cut', re.I)
RX_FOREST = re.compile(r'Forest Wood')
RX_FOOT = re.compile(r"\b(footings?|foundation blocks?|deck blocks?|piers?|pedestals?|concrete blocks?|post bases?|TuffBlocks|Tuff Block(?!s))\b", re.I)
RX_PRICE = re.compile(r'\$(\d{1,3}(?:,\d{3})+|\d{4,})(?:\.\d\d)?')

def scan(text, flags):
    if not text:
        return
    if RX_PRECUT.search(text): flags.add('pre-cut')
    if RX_FOREST.search(text): flags.add('Forest Wood')
    if RX_FOOT.search(text): flags.add('footing-wording')
    for m in RX_PRICE.finditer(text):
        n = int(m.group(1).replace(',', ''))
        if n >= 1000 and n not in LIVE_PRICES:
            flags.add(f'price-not-live:${m.group(1)}')

# ---------------------------------------------------------------- definitions
DEF_FILE_IMAGE = [{'name': 'file_type_options', 'value': '["Image"]'}]
DEF_FILE_VIDEO = [{'name': 'file_type_options', 'value': '["Video"]'}]
def mo_ref(t):
    return [{'name': 'metaobject_definition_id', 'value': f'$def:{t}'}]
def choices(lst):
    return [{'name': 'choices', 'value': json.dumps(lst)}]

def fd(key, name, type_, required=False, validations=None, description=None):
    d = {'key': key, 'name': name, 'type': type_, 'required': required}
    if validations: d['validations'] = validations
    if description: d['description'] = description
    return d

REGIONS = ['Northeast', 'Midwest', 'South', 'West']
NEW_TYPES = {
    'content_card': {
        'name': 'Content card', 'displayNameKey': 'title',
        'fields': [
            fd('eyebrow', 'Eyebrow', 'single_line_text_field'),
            fd('title', 'Title', 'single_line_text_field'),
            fd('value', 'Value', 'single_line_text_field'),
            fd('text', 'Text', 'multi_line_text_field'),
            fd('image', 'Image', 'file_reference', validations=DEF_FILE_IMAGE),
            fd('icon', 'Icon', 'file_reference', validations=DEF_FILE_IMAGE),
            fd('link', 'Link', 'url'),
            # Shopify field keys need >= 2 characters: `x` / `y` were rejected live (run-plan.md, 2026-12-15).
            fd('hotspot_x', 'Hotspot X (%)', 'number_decimal', description='Deck layers: dot position from the left of the exploded image, 0-100.'),
            fd('hotspot_y', 'Hotspot Y (%)', 'number_decimal', description='Deck layers: dot position from the top of the exploded image, 0-100.'),
        ]},
    'review': {
        'name': 'Review', 'displayNameKey': 'author',
        'fields': [
            fd('author', 'Author', 'single_line_text_field'),
            fd('title', 'Title', 'single_line_text_field'),
            fd('source', 'Source', 'single_line_text_field', validations=choices(['Trustpilot', 'Google', 'Facebook'])),
            fd('rating', 'Rating', 'rating', validations=[{'name': 'scale_min', 'value': '1.0'}, {'name': 'scale_max', 'value': '5.0'}]),
            fd('body', 'Body', 'multi_line_text_field'),
            fd('photos', 'Photos', 'list.file_reference', validations=DEF_FILE_IMAGE),
            fd('video', 'Video', 'file_reference', validations=DEF_FILE_VIDEO),
            fd('poster', 'Video poster', 'file_reference', validations=DEF_FILE_IMAGE),
            fd('product', 'Product', 'product_reference'),
            fd('size_label', 'Size label', 'single_line_text_field'),
            fd('type', 'Card type', 'single_line_text_field', required=True, validations=choices(['text', 'photo', 'video', 'screenshot'])),
            fd('featured', 'Featured', 'boolean'),
            fd('date', 'Review date (real dates only)', 'date'),
        ]},
    'customer_video': {
        'name': 'Customer video', 'displayNameKey': 'title',
        'fields': [
            fd('video', 'Video', 'file_reference', validations=DEF_FILE_VIDEO),
            fd('poster', 'Poster', 'file_reference', validations=DEF_FILE_IMAGE),
            fd('title', 'Title', 'single_line_text_field'),
            fd('caption', 'Caption', 'multi_line_text_field'),
            fd('upload_date', 'Upload date (VideoObject)', 'date'),
        ]},
    'faq_category': {
        'name': 'FAQ category', 'displayNameKey': 'title',
        'fields': [
            fd('title', 'Title', 'single_line_text_field', required=True),
            fd('anchor', 'Anchor', 'single_line_text_field'),
            fd('items', 'Items', 'list.metaobject_reference', validations=mo_ref('state_seo_faq')),
        ]},
}

# Reused live definitions. live_fields = the live keys/types this import writes or references (confirmed by read-only
# GraphQL 2026-12-15, live-schema-check.md §1); add = fields with NO live equivalent that the theme reads.
REUSED = {
    'state_seo_faq': {
        'live_fields': [
            fd('question', 'Question', 'single_line_text_field', required=True),
            fd('answer', 'Answer', 'rich_text_field', required=True),
        ],
        'add': [],   # `category` dropped: the theme groups FAQs with faq_category, it never reads state_seo_faq.category
    },
    'city_seo_state': {
        'live_fields': [
            fd('name', 'Name', 'single_line_text_field', required=True),
            fd('cities', 'Cities', 'list.metaobject_reference', validations=mo_ref('city_seo_city')),
        ],
        'add': [  # read by location-context, location-directory, hero-split, token-replace
            fd('abbreviation', 'Abbreviation', 'single_line_text_field'),
            fd('page', 'State page', 'page_reference'),
            fd('delivery_available', 'Kit delivery available', 'boolean'),
            fd('directory_teaser', 'Directory teaser', 'single_line_text_field'),
            fd('popular', 'Popular (Directory chip)', 'boolean'),
        ],
    },
    'deck_size_page': {
        'live_fields': [  # live keys the theme now reads directly (T3-T9); listed so entries can be checked against them
            fd('name', 'Name', 'single_line_text_field'),
            fd('material', 'Material', 'single_line_text_field', validations=choices(['wood', 'composite'])),
            fd('hero_heading', 'Hero heading', 'single_line_text_field'),
            fd('build_value', 'Build value', 'single_line_text_field'),
            fd('build_label', 'Build label (stat label)', 'single_line_text_field'),
            fd('fits_intro', 'Fits intro', 'multi_line_text_field'),
            fd('layers_intro', 'Layers intro', 'multi_line_text_field'),
            fd('faqs', 'FAQs', 'list.metaobject_reference', validations=mo_ref('deck_faq')),
        ],
        # Live definition is at Shopify's 40-field maximum (run-plan.md step 9): nothing can be added. The 10 planned
        # fields live on the companion type deck_size_extra (same handles), see DECK_SIZE_EXTRA below.
        'add': [],
    },
}
# Live types this import only references (no definition change): read-only check.
LIVE_ONLY = {
    'city_seo_city': [fd('name', 'Name', 'single_line_text_field', required=True), fd('page_handle', 'Page handle', 'single_line_text_field', required=True),
                      fd('image', 'Image', 'file_reference', validations=DEF_FILE_IMAGE), fd('image_alt', 'Image alt', 'single_line_text_field')],
    'deck_faq': [fd('question', 'Question', 'single_line_text_field', required=True), fd('answer', 'Answer', 'multi_line_text_field')],
}

MUT_MO_CREATE = ('mutation CreateMetaobjectDefinition($definition: MetaobjectDefinitionCreateInput!) { '
                 'metaobjectDefinitionCreate(definition: $definition) { metaobjectDefinition { id type } userErrors { field message code } } }')
MUT_MO_UPDATE = ('mutation UpdateMetaobjectDefinition($id: ID!, $definition: MetaobjectDefinitionUpdateInput!) { '
                 'metaobjectDefinitionUpdate(id: $id, definition: $definition) { metaobjectDefinition { id type fieldDefinitions { key type { name } } } userErrors { field message code } } }')
MUT_MF_CREATE = ('mutation CreateMetafieldDefinition($definition: MetafieldDefinitionInput!) { '
                 'metafieldDefinitionCreate(definition: $definition) { createdDefinition { id namespace key ownerType } userErrors { field message code } } }')
MUT_UPSERT = ('mutation UpsertMetaobject($handle: MetaobjectHandleInput!, $metaobject: MetaobjectUpsertInput!) { '
              'metaobjectUpsert(handle: $handle, metaobject: $metaobject) { metaobject { id handle } userErrors { field message code } } }')
Q_DEF_BY_TYPE = 'query DefinitionByType($type: String!) { metaobjectDefinitionByType(type: $type) { id type fieldDefinitions { key required type { name } validations { name value } } } }'

ops = []
step = 0
def add_op(**kw):
    global step
    step += 1
    ops.append({'step': step, **kw})

for t in ['content_card', 'review', 'customer_video', 'faq_category']:
    spec = NEW_TYPES[t]
    add_op(id=f'create:{t}', kind='metaobjectDefinitionCreate', status='NEW',
           depends_on=sorted({v['value'][5:] for f in spec['fields'] for v in f.get('validations', []) if v['name'] == 'metaobject_definition_id'}),
           query=MUT_MO_CREATE,
           variables={'definition': {
               'type': t, 'name': spec['name'], 'displayNameKey': spec['displayNameKey'],
               'access': {'storefront': 'PUBLIC_READ'},
               'capabilities': {'publishable': {'enabled': False}, 'onlineStore': {'enabled': False}, 'renderable': {'enabled': False}},
               'fieldDefinitions': spec['fields']}})

for t, flds in LIVE_ONLY.items():
    add_op(id=f'live:{t}', kind='metaobjectDefinitionLive', status='LIVE: read-only check, no change',
           live_id=LIVE_DEF_ID[t], live_fields=flds, query=Q_DEF_BY_TYPE, variables={'type': t})

for t in ['state_seo_faq', 'city_seo_state', 'deck_size_page']:
    spec = REUSED[t]
    if not spec['add']:
        add_op(id=f'live:{t}', kind='metaobjectDefinitionLive', status='LIVE: read-only check, no field added',
               live_id=LIVE_DEF_ID.get(t), live_fields=spec['live_fields'], query=Q_DEF_BY_TYPE, variables={'type': t},
               publishable_live=t in PUBLISHABLE_LIVE)
        continue
    add_op(id=f'update:{t}', kind='metaobjectDefinitionUpdate', status='REUSED: add missing fields only',
           check_live={'query': Q_DEF_BY_TYPE, 'variables': {'type': t},
                       'instructions': 'Run first. Use the returned id as $id (live id below). Skip any field below whose key already exists. '
                                       'Make sure storefront access is PUBLIC_READ (access.storefront) on the live type.'},
           live_id=LIVE_DEF_ID.get(t),
           live_fields=spec['live_fields'],
           query=MUT_MO_UPDATE,
           variables={'id': f'$def:{t}', 'definition': {'fieldDefinitions': [{'create': f} for f in spec['add']]}})

# Metafield definitions (NEW only)
deck_type = load(f'{OUT}/deck-type-metafields.json')
MF = [
    ('PRODUCT', 'custom', 'material_sibling', 'Material sibling', 'product_reference', None),
    ('PRODUCT', 'custom', 'product_details', 'Product details', 'rich_text_field', None),
    # live custom.specs is list.single_line_text_field (empty on all products): keep it, use a new key (theme reads spec_cards)
    ('PRODUCT', 'custom', 'spec_cards', 'Product spec cards', 'list.metaobject_reference', mo_ref('content_card')),
    ('PRODUCT', 'custom', 'included', "What's included", 'list.metaobject_reference', mo_ref('content_card')),
    # dropped: product custom.feature_list (the theme never reads it); collection custom.deck_material (material
    # collections already reference wood-material / composite-material through live custom.deck_size)
]
for d in deck_type['definitions']:
    MF.append((d['owner'], d['namespace'], d['key'], d['name'], d['type'], None))
MF += [
    ('PAGE', 'custom', 'faqs', 'FAQs', 'list.metaobject_reference', mo_ref('state_seo_faq')),
    ('ARTICLE', 'custom', 'faqs', 'FAQs', 'list.metaobject_reference', mo_ref('state_seo_faq')),
]
for owner, ns, key, name, type_, val in MF:
    defn = {'name': name, 'namespace': ns, 'key': key, 'type': type_, 'ownerType': owner,
            'access': {'storefront': 'PUBLIC_READ'}}
    if val: defn['validations'] = val
    note = None
    if owner == 'ARTICLE':
        note = 'From import/article-faqs.md. Conflicts with BUILD_PLAN §2.6 ("Article FAQs stay in the body"): create only if the article FAQ import is approved.'
    add_op(id=f'metafield:{owner.lower()}.{ns}.{key}', kind='metafieldDefinitionCreate', status='NEW',
           note=note, query=MUT_MF_CREATE, variables={'definition': defn})
    if note is None: ops[-1].pop('note')

# ---- deck_size_extra (2026-12-15): companion of deck_size_page, which is at the 40-field max live.
# One entry per deck_size_page entry, SAME handle (wood-12x12-seo ... wood-material). Linked both ways for editors:
# deck_size_extra.deck_size -> deck_size_page and collection custom.deck_size_extra -> deck_size_extra (size + material
# collections, next to custom.deck_size). The theme (snippet deck-extra) reads the collection link, else the same handle.
DECK_SIZE_EXTRA_FIELDS = [
    fd('deck_size', 'Deck size page', 'metaobject_reference', validations=mo_ref('deck_size_page'),
       description='The deck_size_page entry this adds to (same handle).'),
    fd('eyebrow', 'Eyebrow', 'single_line_text_field', description='Size page hero eyebrow (size-hero).'),
    fd('card_image', 'Card image', 'file_reference', validations=DEF_FILE_IMAGE, description='Size card photo (size-grid / size-card).'),
    fd('fit_heading', 'Fit heading', 'single_line_text_field', description='Size page "fits" heading (multicolumn dynamic source).'),
    fd('timeline_intro', 'Timeline intro', 'multi_line_text_field', description='Build timeline intro (steps); size first, then material.'),
    fd('crate_items', 'In the crate (material)', 'list.metaobject_reference', validations=mo_ref('content_card'), description='Material entries: kit-inclusions crate cards.'),
    fd('layers', 'Deck layers (material)', 'list.metaobject_reference', validations=mo_ref('content_card'), description='Material entries: deck-layers cards.'),
    fd('layers_image', 'Layers image (material)', 'file_reference', validations=DEF_FILE_IMAGE, description='Material entries: exploded deck image (deck-layers).'),
    fd('timeline', 'Build timeline (material)', 'list.metaobject_reference', validations=mo_ref('content_card'), description='Material entries: steps cards.'),
    fd('warranty_stat', 'Warranty stat (material)', 'single_line_text_field', description='Material entries: stat-band warranty value.'),
    fd('warranty_stat_label', 'Warranty stat label (material)', 'single_line_text_field', description='Material entries: stat-band warranty label.'),
]
NEW_TYPES['deck_size_extra'] = {'name': 'Deck size page (extra)', 'fields': DECK_SIZE_EXTRA_FIELDS}
add_op(id='create:deck_size_extra', kind='metaobjectDefinitionCreate', status='NEW',
       note='deck_size_page is at the 40-field maximum live; its 10 planned fields go here. Entries use the deck_size_page handles '
            '(display name = handle). Run after content_card (step 1).',
       depends_on=['content_card', 'deck_size_page'],
       query=MUT_MO_CREATE,
       variables={'definition': {
           'type': 'deck_size_extra', 'name': 'Deck size page (extra)',
           'description': 'Extra fields of a deck_size_page entry (same handle): deck_size_page is at the 40-field maximum.',
           'access': {'storefront': 'PUBLIC_READ'},
           'capabilities': {'publishable': {'enabled': False}, 'onlineStore': {'enabled': False}, 'renderable': {'enabled': False}},
           'fieldDefinitions': DECK_SIZE_EXTRA_FIELDS}})
add_op(id='metafield:collection.custom.deck_size_extra', kind='metafieldDefinitionCreate', status='NEW',
       query=MUT_MF_CREATE,
       variables={'definition': {'name': 'Deck size page (extra)', 'namespace': 'custom', 'key': 'deck_size_extra', 'type': 'metaobject_reference',
                                 'ownerType': 'COLLECTION', 'access': {'storefront': 'PUBLIC_READ'},
                                 'description': 'Extra fields of this collection\'s deck_size_page entry (custom.deck_size): eyebrow, card image, fit heading, timeline, crate, layers, warranty.',
                                 'validations': mo_ref('deck_size_extra')}})

definitions = {
    '_about': 'Admin GraphQL operations to run in order (step). NEW = create. REUSED = live definition already holds data: run check_live first, then add only the missing fields. '
              'Placeholders: "$def:<type>" = GID of that metaobject definition (from metaobjectDefinitionCreate result or metaobjectDefinitionByType). '
              'LIVE = definition exists on a-diy.com (read-only check, nothing created; live_id given). '
              'Plan rule (BUILD_PLAN §4 / 00 §3): no type gets onlineStore or renderable (URLs stay as collections/pages), so both are disabled; '
              'storefront access is PUBLIC_READ so Liquid can read the entries. New types have publishable off (entries live without a status); '
              'live publishable types (state_seo_faq) get capabilities.publishable.status ACTIVE in every upsert.',
    'api_version': '2025-10',
    'dropped_entry_files': {f'entries/{t}.jsonl': why for t, why in DROPPED.items()},
    'run_order': [o['id'] for o in ops],
    'operations': ops,
}
with open(f'{OUT}/definitions.graphql.json', 'w', encoding='utf-8') as f:
    json.dump(definitions, f, ensure_ascii=False, indent=2)

# ---------------------------------------------------------------- entries
entries = {}       # type -> list of entry dicts
media_todo = []

def entry(type_, handle, fields, meta):
    flds = []
    for k, v in fields:
        if v is None:
            continue
        if isinstance(v, bool):
            v = 'true' if v else 'false'
        elif isinstance(v, (list, dict)):
            v = json.dumps(v, ensure_ascii=False)
        elif not isinstance(v, str):
            v = str(v)
        flds.append({'key': k, 'value': v})
    flags = meta.pop('_flags', set())
    for fl in flds:
        if fl['key'] not in ('answer',):
            scan(fl['value'], flags)
    if 'answer_plain' in meta:
        scan(meta['answer_plain'], flags)
    m = {k: v for k, v in meta.items() if v not in (None, [], {}, '')}
    if flags: m['flags'] = sorted(flags)
    for fk, lst in (m.get('todo_files') or {}).items():
        for it in lst:
            media_todo.append({'type': type_, 'handle': handle, 'field': fk, **it})
    mo = {'fields': flds}
    if type_ in PUBLISHABLE_LIVE:
        mo['capabilities'] = {'publishable': {'status': 'ACTIVE'}}
    e = {'query': MUT_UPSERT,
         'variables': {'handle': {'type': type_, 'handle': handle}, 'metaobject': mo},
         '_meta': m}
    entries.setdefault(type_, []).append(e)
    return e

def todo(src, alt, note=None):
    d = {'wireframe_alt': alt, 'wireframe_src': src}
    if note: d['note'] = note
    return d

# ---- review
TYPE_MAP = {'text': 'text', 'text+photo': 'photo', 'video': 'video', 'image': 'screenshot'}
review_handles = {}
for r in reviews['reviews']:
    h = r['id']
    review_handles[r['id']] = h
    rating = None
    if r['rating_stars'] is not None:
        rating = {'value': f"{r['rating_stars']}.0", 'scale_min': '1.0', 'scale_max': '5.0'}
    todo_files = {}
    photos = [todo(m['src'], m.get('alt')) for m in r['media'] if m['kind'] == 'image']
    vids = [m for m in r['media'] if m['kind'] == 'video']
    if photos: todo_files['photos'] = photos
    if vids:
        todo_files['video'] = [todo(vids[0]['src'], vids[0].get('alt'))]
        if vids[0].get('poster'):
            todo_files['poster'] = [todo(vids[0]['poster'], vids[0].get('alt'))]
    notes = []
    flags = set()
    if r['source'] is None and r['source_logo'] and r['source_logo'].get('inline_svg'):
        notes.append('Source logo is an inline SVG (' + (r['source_logo'].get('note') or '') + '); source left empty, set it by hand (e.g. Facebook) if confirmed.')
        flags.add('source-missing')
    if r.get('variants'):
        notes.append(f"{len(r['variants'])} board variant(s) in seed; main record used.")
    entry('review', h, [
        ('author', r['name']), ('title', r['title']), ('source', r['source']), ('rating', rating),
        ('body', r['body']), ('type', TYPE_MAP[r['type']]),
    ], {'seed': f"seed/reviews.json#{r['id']}", 'todo_files': todo_files, 'notes': notes, '_flags': flags})

# ---- customer_video (carousel videos only)
for v in videos['videos']:
    if v['kind'] != 'carousel':
        continue
    tf = {'video': [todo(v['video_src'], (v.get('poster_img') or {}).get('alt'))]}
    if v.get('poster'):
        tf['poster'] = [todo(v['poster'], (v.get('poster_img') or {}).get('alt'))]
    notes = ['Captions exist only on MReserveComp/MSplitComp boards (seed field_sources).']
    flags = set()
    if not v.get('caption_title'):
        flags.add('missing:title')
    dup = [x['id'] for x in videos['videos'] if x['id'] != v['id'] and x['kind'] == 'carousel' and x.get('caption_title') and x.get('caption_title') == v.get('caption_title')]
    if dup:
        flags.add('duplicate-caption:' + ','.join(dup))
    flags.add('missing:upload_date')
    entry('customer_video', v['id'], [('title', v.get('caption_title')), ('caption', v.get('caption_text'))],
          {'seed': f"seed/videos.json#{v['id']}", 'todo_files': tf, 'notes': notes, '_flags': flags})

# ---- state_seo_faq
ART_HANDLE = {}
for line in open(f'{OUT}/article-faqs.md', encoding='utf-8'):
    m = re.match(r'^\| (Article\d+) \| `/blogs/news/([^`]+)`', line)
    if m:
        ART_HANDLE[m.group(1)] = m.group(2)

def qnorm(q):
    return re.sub(r'\s+', ' ', (q or '').replace('\u2019', "'").replace('\u2018', "'").replace('\u201c', '"').replace('\u201d', '"')).strip().lower()

faq_handle = {}          # seed item id -> REF (gid://REF/<type>/<handle>) or None (dropped: no answer)
faq_group_handles = {}   # group id -> list of REF
faq_skipped = {'live_state_seo_faq': [], 'live_deck_faq': [], 'no_answer': [], 'duplicate_question': []}
seen_q = {}              # normalised question -> REF of the first new entry (dedupe inside the seed)
for g in faqs['groups']:
    gid = g['group_id']
    lst = []
    for n, it in enumerate(g['items'], 1):
        if gid.startswith('article-'):
            board = gid.split('-', 1)[1]
            h = f"article-{ART_HANDLE[board]}-q{n}"
        else:
            h = 'faq-' + handleize(it['id'])
        live = FAQ_LIVE.get(h)
        if live:
            # exists live (matched by question text, handle-map.json): no upsert, point at the live entry
            ref = REF(live['type'], live['handle'])
            faq_skipped['live_' + live['type']].append(f"{h} -> {live['type']}/{live['handle']}")
        elif not it['answer_html']:
            # state_seo_faq.answer is required live: an entry without an answer would be rejected
            ref = None
            faq_skipped['no_answer'].append(f"{h}: {it['question'].strip()}")
        elif qnorm(it['question']) in seen_q:
            ref = seen_q[qnorm(it['question'])]
            faq_skipped['duplicate_question'].append(f"{h} -> {ref}")
        else:
            flags = set()
            answer_rt = html_to_rich_text(it['answer_html'], flags)
            notes = []
            if it.get('variants'):
                notes.append(f"{len(it['variants'])} board variant(s) in seed; main record used.")
            entry('state_seo_faq', h, [('question', it['question']), ('answer', answer_rt)],
                  {'seed': f"seed/faqs.json#{it['id']}", 'group': gid, 'category': it.get('tab') or it.get('subgroup_title'),
                   'answer_plain': it.get('answer_text'), 'notes': notes, '_flags': flags})
            ref = REF('state_seo_faq', h)
            seen_q[qnorm(it['question'])] = ref
        faq_handle[it['id']] = ref
        if ref and ref not in lst:
            lst.append(ref)
    faq_group_handles[gid] = lst

# ---- faq_category
site = [g for g in faqs['groups'] if g['group_id'] == 'site-faq-tabs'][0]
for tab in site['tabs']:
    items = [faq_handle[i['id']] for i in site['items'] if i.get('tab') == tab and faq_handle[i['id']]]
    entry('faq_category', 'faq-tab-' + handleize(tab), [
        ('title', tab), ('items', items or None)],
        {'seed': 'seed/faqs.json#site-faq-tabs', 'notes': ['anchor not in seed (tabs have no anchors in the wireframe)'] if True else []})
dirg = [g for g in faqs['groups'] if g['group_id'] == 'page-Directory'][0]
subs = []
for i in dirg['items']:
    key = (i['subgroup_badge'], i['subgroup_title'], i['subgroup_anchor'])
    if key not in subs: subs.append(key)
for badge, title, anchor in sorted(subs):
    items = [faq_handle[i['id']] for i in dirg['items'] if i['subgroup_title'] == title and faq_handle[i['id']]]
    entry('faq_category', 'directory-' + anchor, [
        ('title', title), ('anchor', anchor), ('items', items or None)],
        {'seed': 'seed/faqs.json#page-Directory', 'notes': [f'Directory group badge {badge}']})

# ---- content_card: material pages (copy/material-*.json + seed spec_row_groups) and product specs
def sec(copy, data_sec):
    return [s for s in copy['sections'] if s['data_sec'] == data_sec][0]
mat_cards = {}
spec_groups = {g['group_id']: g for g in sizes['spec_row_groups'] if g['group_id'].startswith('material-page')}
for mat, copy in mat_copy.items():
    cards = {'crate_items': [], 'spec_rows': [], 'layers': [], 'timeline': []}
    kit = sec(copy, 'kit')
    # crate icons: the copy file has none; take the <img> that precedes the same <h4> title on the 12x12 size page of this material
    sp = [s for s in sizes['sizes'] if s['id'] == f'{mat}-12x12'][0]['wireframe_size_page']['sections']['kit']
    crate_img = {}
    for i, b in enumerate(sp):
        if b['tag'] == 'h4' and i > 0 and sp[i - 1]['tag'] == 'img':
            crate_img[b['text']] = sp[i - 1]
    n = 0
    for b in kit['blocks']:
        s = b.get('settings') or {}
        if 'title' in s:
            n += 1
            h = f'material-{mat}-crate-{n:02d}'
            img = crate_img.get(s['title'])
            tf = {'image': [todo(img['src'], img.get('alt'), f'icon taken from {mat}-12x12 size page (same item title)')]} if img else \
                 {'image': [todo(None, None, 'no icon found for this title in the wireframe')]}
            entry('content_card', h, [('title', s['title']), ('text', s.get('text'))],
                  {'seed': f"copy/material-{mat}.json#kit", 'todo_files': tf})
            cards['crate_items'].append(h)
    # spec rows: not imported. Live deck_size_page.specs ("Label | Value" strings) already holds them on
    # wood-material / composite-material and every size entry; kit-inclusions reads that list.
    lay = sec(copy, 'layers')
    n = 0
    for b in lay['blocks']:
        s = b.get('settings') or {}
        n += 1
        h = f'material-{mat}-layer-{n:02d}'
        entry('content_card', h, [('eyebrow', s.get('label')), ('title', s.get('title')), ('text', s.get('text'))],
              {'seed': f"copy/material-{mat}.json#layers", 'notes': ['hotspot_x/hotspot_y positions not in copy (CSS only); set by hand if the section uses hotspots']})
        cards['layers'].append(h)
    ls = lay['settings']
    if ls.get('subheading'):
        n += 1
        h = f'material-{mat}-layer-{n:02d}'
        entry('content_card', h, [('eyebrow', ls.get('label')), ('title', ls.get('subheading')), ('text', ls.get('text_2'))],
              {'seed': f"copy/material-{mat}.json#layers(settings: label/subheading/text_2)"})
        cards['layers'].append(h)
    tl = sec(copy, 'timeline')
    for n, b in enumerate(tl['blocks'], 1):
        s = b.get('settings') or {}
        h = f'material-{mat}-step-{n:02d}'
        entry('content_card', h, [('eyebrow', s.get('label')), ('title', s.get('title')), ('text', s.get('text'))],
              {'seed': f"copy/material-{mat}.json#timeline"})
        cards['timeline'].append(h)
    mat_cards[mat] = cards

prod_cards = {'specs': [], 'included': []}
for g in sizes['spec_row_groups']:
    if g['group_id'] != 'product-wood-details-specs':
        continue
    key = 'specs' if g['heading'] == 'Product Specs' else 'included'
    for n, row in enumerate(g['rows'], 1):
        h = f'product-{key}-{n:02d}'
        tf = {'image': [todo(row['image']['src'], row['image'].get('alt'))]} if row.get('image') else {}
        entry('content_card', h, [('title', row['label']), ('text', row['value'])],
              {'seed': f"seed/deck_sizes.json#spec_row_groups/product-wood-details-specs/{g['heading']}/{n}", 'todo_files': tf,
               'notes': ['Same rows shown on all six product boards (wood and composite).']})
        prod_cards[key].append(h)

# ---- deck_size_page (extend existing live entries; never overwrite live values)
# Live keys already hold: h1 -> hero_heading, fit_intro -> fits_intro, build stat -> build_value / build_label (stat label),
# layers_intro (same key), quote -> quote_text / quote_name / quote_cite, fit cards -> use_cases (deck_use_case),
# faqs (deck_faq). Those seed values go to _meta.live_compare only (review by hand), not into the upsert.
size_handle = dict(SIZE_LIVE)
mat_product = {m: [s for s in sizes['sizes'] if s['material'] == m][0]['live']['product_handle'] for m in ('wood', 'composite')}
for s in sizes['sizes']:
    live_h = SIZE_LIVE[s['id']]
    card = s['wireframe_card'] or {}
    specs = card.get('specs') or []
    build = None
    for t in specs:
        if not re.search(r'(\d[\d,]*)\s*sq ft', t) and t.strip():
            build = t
    flds = []
    compare = {}
    if build:
        compare['card build text (theme: size-grid build_pattern + live build_value; live build_label is the stat label, not written)'] = build
    tf = {}
    if card.get('image'):
        tf['card_image'] = [todo(card['image']['src'], card['image'].get('alt'))]
    notes = [f'Companion of live deck_size_page {live_h} (handle-map.json); the live entry is not written. Only fields with no live equivalent are set here.']
    flags = set()
    wsp = s.get('wireframe_size_page')
    if wsp:
        S = wsp['sections']
        def first(tag, blocks, after=None):
            seen = after is None
            for b in blocks:
                if not seen:
                    if b['tag'] == after: seen = True
                    continue
                if b['tag'] == tag: return b['text']
            return None
        flds += [('eyebrow', first('p', S['hero'])), ('fit_heading', first('h2', S['fits'])),
                 ('timeline_intro', first('p', S['timeline'], 'h2'))]
        compare.update({'hero_heading (seed h1)': wsp.get('h1') or first('h1', S['hero']),
                        'fits_intro (seed fit_intro)': first('p', S['fits'], 'h2'),
                        'layers_intro': first('p', S['layers'], 'h2'),
                        'build_value / build_label (seed stat)': S['numbers'][1]['text'],
                        'quote_text / quote_name (seed blockquote / figcaption)': [x for x in (first('blockquote', S['fits']), first('figcaption', S['fits'])) if x]})
    else:
        flags.add('missing:size-page-copy (only 12x12 wood/composite have full copy)')
    # deck_size_page is at the 40-field max live: the new fields go to the companion deck_size_extra (same handle, NEW entry)
    entry('deck_size_extra', live_h, [('deck_size', REF('deck_size_page', live_h))] + flds,
          {'seed': f"seed/deck_sizes.json#{s['id']}", 'deck_size_page': live_h, 'todo_files': tf,
           'live_compare': {k: v for k, v in compare.items() if v}, 'live_product': s['live']['product_handle'], 'notes': notes, '_flags': flags})

# ---- material entries = live deck_size_page wood-material / composite-material (no deck_material type)
mat_faq = {'wood': 'page-MaterialPage', 'composite': 'page-MaterialComp'}
for mat, copy in mat_copy.items():
    c = mat_cards[mat]
    tl = sec(copy, 'timeline')['settings']
    nums = [x for x in sizes['sizes'] if x['id'] == f'{mat}-12x12'][0]['wireframe_size_page']['sections']['numbers']
    w_stat = w_label = None
    for li in nums:
        m = re.match(r'^(\d+\s+years?)\s+(.+)$', li['text'].strip())
        if m:
            w_stat, w_label = m.group(1), m.group(2)
    entry('deck_size_extra', MAT_LIVE[mat], [
        ('deck_size', REF('deck_size_page', MAT_LIVE[mat])),
        ('crate_items', [REF('content_card', h) for h in c['crate_items']] or None),
        ('layers', [REF('content_card', h) for h in c['layers']] or None),
        ('timeline', [REF('content_card', h) for h in c['timeline']] or None),
        ('timeline_intro', tl.get('text')),
        ('warranty_stat', w_stat), ('warranty_stat_label', w_label),
    ], {'seed': f"copy/material-{mat}.json + seed/deck_sizes.json#{mat}-12x12 (numbers)", 'deck_size_page': MAT_LIVE[mat],
        'todo_files': {'layers_image': [todo(None, None, 'exploded layers diagram of the material page; no seed file')]},
        'notes': [f'Companion of the live material entry {MAT_LIVE[mat]} (collection custom.deck_size). Already live on deck_size_page, NOT written: hero_heading/hero_lede (h1/intro), '
                  'xl_* (crosslink), specs (spec rows), layers_intro, faqs (deck_faq, seed ' + mat_faq[mat] + ').',
                  'warranty_stat / _label from the 12x12 size page stat band (same material).']})

# ---- cities: NOT imported. The 100 seed cities are the 100 live city_seo_city entries (handle-map.json, all with
# images); state_seo_city (588 live state-page cards) has `state` as text, so the planned reference field cannot be
# created. city_seo_state.cities points at city_seo_city handles.
city_by_state = {}
for c in cities['cities']:
    city_by_state.setdefault(c['state_name'], []).append(c)

for s in states['states']:
    h = handleize(s['name'])
    tile = s['directory_tile']
    cl = city_by_state.get(s['name'], [])
    notes = []
    flags = set()
    if s['full_page']:
        ordered = sorted([c for c in cl if c.get('state_page_card')], key=lambda c: c['state_page_card']['position'])
        notes.append('cities in the order drawn on the State page grid (differs from StateAll order)')
        flags.add('city-order-differs')
    else:
        ordered = sorted(cl, key=lambda c: c['stateall_city_guide_position'])
    teaser = None
    if tile.get('sub') and re.search(r' \+ \d+ more$', tile['sub']):
        teaser = re.sub(r' \+ \d+ more$', '', tile['sub'])
        notes.append(f'directory_teaser = tile text "{tile["sub"]}" without "+ N more" (the section appends it)')
    page = REF('Page', s['handle']) if s['handle'] else None
    if not s['handle']:
        notes.append('no state page (Directory tile only)')
    if not s['stateall']:
        pass
    live_h = STATE_LIVE.get(h)
    city_refs = []
    for c in ordered:
        cm = CITY_LIVE.get(c['handle'].replace('deck-builders-', '', 1))
        if cm and cm.get('city_seo_city'):
            city_refs.append(REF('city_seo_city', cm['city_seo_city']))
        else:
            flags.add('city-not-live:' + c['handle'])
    if live_h:
        # live entry: name and cities (10 city_seo_city each) are already set; only the new fields are written
        notes.append(f'live entry {live_h}: cities kept as live ({len(city_refs)} seed cities map to city_seo_city); name not rewritten')
        name, cities_val = None, None
    else:
        name, cities_val = s['name'], (city_refs or None)
    entry('city_seo_state', live_h or h, [
        ('name', name), ('abbreviation', s['abbreviation']), ('page', page),
        ('delivery_available', tile.get('delivery_available')), ('directory_teaser', teaser),
        ('popular', True if s.get('popular_chip') else None),
        ('cities', cities_val),
    ], {'seed': f"seed/states.json#{s['abbreviation']}", 'live_handle': bool(live_h), 'notes': notes, '_flags': flags,
        'region_not_imported': s['region'] or tile.get('region_label'),
        'stateall_text_not_imported_here': bool(s['stateall'])})

# ---------------------------------------------------------------- write entries
ORDER = ['content_card', 'review', 'customer_video', 'state_seo_faq', 'faq_category', 'city_seo_state', 'deck_size_extra']
for t in ORDER:
    with open(f'{ENT}/{t}.jsonl', 'w', encoding='utf-8') as f:
        for e in entries[t]:
            f.write(json.dumps(e, ensure_ascii=False) + '\n')
# Dropped entry files are kept (never deleted) but emptied, so nothing in them can be run by mistake.
for t in DROPPED:
    open(f'{ENT}/{t}.jsonl', 'w', encoding='utf-8').close()

# ---------------------------------------------------------------- assignments (owner metafields / section lists), applied after entries exist
PAGE_FAQ = {
    'page-DeckVsPatio': ('Page', 'deck-vs-patio', 'custom.faqs'),
    'page-RV': ('Page', 'rv-decks', 'custom.faqs'),
    'page-Financing': ('Page', 'financing', 'custom.faqs'),
    'page-Partners': ('Page', 'partners', 'custom.faqs'),
    'page-HowTo': ('Page', 'how-to-build-your-own-deck', 'custom.faqs (questions only: no answers exist)'),
    'page-WhyCustomers': ('Page', 'why-do-customers-choose-a-diy', 'custom.faqs (questions only: no answers exist)'),
    'page-Directory': ('Page', 'deck-builders-near-me', 'section setting (faq_category list) or custom.faqs'),
    'page-State': ('Page', 'deck-builders-new-york', 'state_seo.faq'),
    'page-StateB': ('Page', 'deck-builders-california', 'state_seo.faq'),
    'page-City': ('Page', 'deck-builders-buffalo-ny', 'city_seo.faq'),
    'page-CityB': ('Page', 'deck-builders-albany-ny', 'city_seo.faq'),
    'page-SizePage': ('deck_size_page', SIZE_LIVE['wood-12x12'], 'faqs (deck_faq list)'),
    'page-SizeComp': ('deck_size_page', SIZE_LIVE['composite-12x12'], 'faqs (deck_faq list)'),
    'page-MaterialPage': ('deck_size_page', MAT_LIVE['wood'], 'faqs (deck_faq list)'),
    'page-MaterialComp': ('deck_size_page', MAT_LIVE['composite'], 'faqs (deck_faq list)'),
    'site-faq-tabs': ('faq_category', '7 faq-tab-* entries', 'items (set in entries/faq_category.jsonl)'),
}
assign = []
for gid, hs in faq_group_handles.items():
    if not hs:
        continue
    if gid.startswith('article-'):
        board = gid.split('-', 1)[1]
        assign.append({'owner_type': 'Article', 'owner': f"news/{ART_HANDLE[board]}", 'target': 'custom.faqs',
                       'values': hs,
                       'note': 'Only if article FAQ import is approved; remove the FAQ block from the body in the same edit (import/article-faqs.md).'})
    else:
        ot, ow, tg = PAGE_FAQ[gid]
        a = {'owner_type': ot, 'owner': ow, 'target': tg, 'values': hs}
        if all(not v.startswith(REF('state_seo_faq', 'faq-')) and not v.startswith(REF('state_seo_faq', 'article-')) for v in hs):
            a['status'] = 'NO-OP: every item exists live and is already attached (live-schema-check.md §0.2). Do not write.'
        assign.append(a)
for key, tg in (('specs', 'custom.spec_cards'), ('included', 'custom.included')):
    for ph in sorted(set(mat_product.values())):
        assign.append({'owner_type': 'Product', 'owner': ph, 'target': tg, 'values': [REF('content_card', h) for h in prod_cards[key]],
                       'note': 'Wireframe shows the same wood rows on composite product boards too (e.g. "Kiln Dried Pressure Treated Wood"): confirm for composite.'})
# material collections: custom.deck_size_extra links are appended at the end (keeps the numbering of items 0-48 used in run-log.jsonl)
for w in reviews['walls']:
    assign.append({'owner_type': 'section-setting', 'owner': 'reviews-wall: ' + ', '.join(sorted(set(re.sub(r'_\d+$', '', b.replace('.dc.html', '')) for b in w['boards'])))[:300],
                   'target': f"review list ({w['wall_id']}, {w['card_count']} cards)", 'values': [REF('review', review_handles[i]) for i in w['review_ids_in_order']]})
for c in videos['carousels']:
    vids = [REF('customer_video', i) for i in c['video_ids_in_order'] if any(v['id'] == i and v['kind'] == 'carousel' for v in videos['videos'])]
    assign.append({'owner_type': 'section-setting', 'owner': 'video-carousel: ' + c['heading'], 'target': 'customer_video list', 'values': vids})
for p in deck_type['pages']:
    assign.append({'owner_type': 'Page', 'owner': p['handle'], 'target': 'custom.type_* (+ template_suffix deck-type)', 'values': p['metafields'],
                   'note': 'from import/deck-type-metafields.json'})
# size + material collections: custom.deck_size_extra -> the deck_size_extra entry with the handle of their custom.deck_size entry
def col_handle(sid):
    mat, wl = sid.split('-', 1)
    return f"{wl}-{'pressure-treated' if mat == 'wood' else 'composite'}-deck-kit"
for sid, live_h in SIZE_LIVE.items():
    assign.append({'owner_type': 'Collection', 'owner': col_handle(sid), 'target': 'custom.deck_size_extra', 'values': REF('deck_size_extra', live_h),
                   'note': f'collection custom.deck_size = {live_h}; set only if empty'})
for mat, v in HMAP['deck_material']['map'].items():
    assign.append({'owner_type': 'Collection', 'owner': v['collection'], 'target': 'custom.deck_size_extra', 'values': REF('deck_size_extra', v['deck_size_page']),
                   'note': f"collection custom.deck_size = {v['deck_size_page']}; set only if empty"})
with open(f'{OUT}/assignments.json', 'w', encoding='utf-8') as f:
    json.dump({'_about': 'Owner metafields and section lists to set AFTER entries exist (metafieldsSet / theme editor). Values use gid://REF placeholders '
                         '(gid://REF/<type>/<live handle> for entries that already exist live). Items with status NO-OP are documentation only.',
               'faq_not_upserted': {k: v for k, v in faq_skipped.items()},
               'assignments': assign}, f, ensure_ascii=False, indent=2)

# gallery: no metaobject type in the plan -> files only
for g in gallery['groups']:
    for it in g['items']:
        media_todo.append({'type': 'photo-gallery (section blocks, no metaobject)', 'handle': it['id'], 'field': g['group_id'],
                           'wireframe_alt': it.get('alt'), 'wireframe_src': it['src']})
with open(f'{OUT}/media-todo.json', 'w', encoding='utf-8') as f:
    json.dump({'_about': 'Every file the import cannot set (re-upload first, then set the field). wireframe_src is the wireframe /_blob path for matching only.',
               'count': len(media_todo), 'items': media_todo}, f, ensure_ascii=False, indent=1)

print({t: len(entries[t]) for t in ORDER}, 'ops', len(ops), 'media', len(media_todo), 'assignments', len(assign))
