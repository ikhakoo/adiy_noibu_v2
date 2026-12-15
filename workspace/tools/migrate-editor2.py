import sys
T=sys.argv[1]
def ed(p,reps):
    s=open(T+'/'+p,encoding='utf8').read()
    for a,b in reps:
        assert s.count(a)==1,(p,a[:80]); s=s.replace(a,b)
    open(T+'/'+p,'w',encoding='utf8').write(s)
ed('templates/page.city-seo.json',[
('''        "specialist_link": "shopify://pages/design-consultation",
        "diagram_link": "#chat",
        "color_scheme": "white",
        "padding_top": 72,
        "padding_bottom": 72,
        "anchor_id": "permits"
      }
    },''','''        "color_scheme": "white",
        "padding_top": 72,
        "padding_bottom": 72,
        "anchor_id": "permits"
      },
      "blocks": {
        "specialist": {
          "type": "specialist",
          "settings": {
            "link": "shopify://pages/design-consultation"
          }
        },
        "diagram": {
          "type": "diagram",
          "settings": {
            "link": "#chat"
          }
        }
      },
      "block_order": [
        "specialist",
        "diagram"
      ]
    },'''),
])
ed('templates/collection.deck-material.json',[
('''"breadcrumb_parent": "Deck Kits by Material|/collections/deck-kits-by-material",''','''"breadcrumb_parent_label": "Deck Kits by Material",
        "breadcrumb_parent_link": "shopify://collections/deck-kits-by-material",'''),
])
