const { table, diff, B } = require('./gen.js');
const fs = require('fs');
const L = [];
const P = s => L.push(s);
const T = (b, k, o) => P(table(b, k, o));
const D = (a, ak, b, bk, label) => P(diff(a, ak, b, bk, label));
const desk = ['DeckKits','BySize','ByMaterial','MaterialPage','MaterialComp','SizePage','SizeComp','Cart','Search','SearchNone','NotFound','ProductWood','ProductComposite','ProductReserve','ReserveComp','ProductSplit','SplitComp'];
const mob = ['MDeckKits','MBySize','MByMaterial','MMaterialPage','MMaterialComp','MSizePage','MSizeComp','MCart','MSearch','MNotFound','MProductWood','MProductComposite','MProductReserve','MReserveComp','MProductSplit','MSplitComp'];
const fam = (n, title, intro) => { P(`\n---\n\n## ${n}. ${title}\n`); if (intro) P(intro + '\n'); };
const sub = t => P(`\n#### ${t}\n`);
const variants = (head, base, key, list, key2) => { P(`\n**${head}**\n`); const same = []; for (const b of list) { const t = diff(base, key, b, key2 || key, b); if (/\*\*identical\*\*/.test(t) && !/extra hover/.test(t)) same.push(b); else P(t); } if (same.length) P(`- Computed styles **identical** to \`${base}\` (copy/counts only differ) on: ${same.map(x => '`' + x + '.dc.html`').join(', ')}.\n`); };
const HDR = fs.readFileSync(__dirname + '/head.md', 'utf8'); P(HDR);
const notes = JSON.parse(fs.readFileSync(__dirname + '/notes.json', 'utf8'));
const N = k => notes[k] && P(notes[k] + '\n');

// ---------------- chrome
fam(1, '`announcement-bar` (DAWN-A)', 'Wireframe: imported `Header.dc.html` / `HeaderM.dc.html` (`.k-announcement-bar-section`). Two looks: **normal** (all pages) and **home** (`home=1` seed on Main/MMain).');
N('announcement');
sub('Desktop 1440 · normal (DeckKits)'); T('DeckKits', 'announcement-bar');
sub('Desktop 1440 · home (Main)'); T('Main', 'announcement-bar');
sub('Mobile 390 · normal (MDeckKits)'); T('MDeckKits', 'announcement-bar');
variants('Same-name variants (desktop)', 'DeckKits', 'announcement-bar', desk.filter(b => b !== 'DeckKits').concat(['HShop', 'CartOne']));
variants('Same-name variants (mobile)', 'MDeckKits', 'announcement-bar', ['MMain', ...mob.filter(b => b !== 'MDeckKits'), 'MMenu']);

fam(2, '`header` (DAWN-A)', 'Wireframe region `.k-section-header` (mega panel and phone drawer excluded; they follow as §3/§4).');
N('header');
sub('Desktop 1440 · normal (DeckKits)'); T('DeckKits', 'header');
sub('Desktop 1440 · home/transparent (Main)'); T('Main', 'header');
sub('Mobile 390 (MDeckKits)'); T('MDeckKits', 'header');
variants('Same-name variants (desktop)', 'DeckKits', 'header', desk.filter(b => b !== 'DeckKits'));
variants('Same-name variants (mobile)', 'MDeckKits', 'header', ['MMain', ...mob.filter(b => b !== 'MDeckKits')]);

fam(3, 'Mega menu (part of `header`, block `mega_card` ×2)', 'Board `HShop.dc.html` (Header seed `shop=1`). Desktop only.');
N('mega'); sub('Desktop 1440 (HShop)'); T('HShop', 'mega-menu');

fam(4, 'Mobile menu drawer (Dawn `header-drawer`, restyled) + floating chat pill', 'Boards `MMenu.dc.html` (seed `menu=1`, Shop closed) and `MMenu2.dc.html` (`menu=2`, Shop `<details>` open). Mobile only.');
N('mobilemenu');
sub('Mobile 390 · menu open, Shop closed (MMenu)'); T('MMenu', 'mobile-menu');
sub('Mobile 390 · Shop sub-level open (MMenu2)'); T('MMenu2', 'mobile-menu');
sub('Floating chat pill · mobile 390 (MDeckKits)'); T('MDeckKits', 'chat-pill');

fam(5, '`cart-drawer` (DAWN-K)', 'Hand-written CSS in `Header.dc.html` / `HeaderM.dc.html` `<style>` (`.ct`, `.ctov`, `.ctd`, `.ctt`, `.cth`, `.ctx`, `.ctb`, `.cti`, `.cto`, `.ctq`, `.ctr`, `.ctp`, `.ctm`, `.ctf`, `.ctg`, `.ctl`, `.cte`, `.ctc`, `.cta`, `.ctspin`, `.cter`), so selectors below are the real class names. States come from seeds.');
N('cart');
sub('Desktop 1440 · one deck (CartOne, seed `cart=comp,12 x 12 / Amazon Gray,5700,1;open=1`)'); T('CartOne', 'cart-drawer');
sub('Desktop 1440 · empty (CartEmpty)'); T('CartEmpty', 'cart-drawer');
sub('Mobile 390 · one deck (MCart1)'); T('MCart1', 'cart-drawer');
sub('Mobile 390 · empty (MCart0)'); T('MCart0', 'cart-drawer');
variants('State variants (desktop, vs CartOne)', 'CartOne', 'cart-drawer', ['CartTwo', 'CartSmall', 'CartBusy', 'CartErr']);

fam(6, '`footer` (DAWN-A)', 'Imported `Footer.dc.html` / `FooterM.dc.html` (`.k-footer-centered`).');
N('footer');
sub('Desktop 1440 (Main)'); T('Main', 'footer');
sub('Mobile 390 (MMain)'); T('MMain', 'footer');
variants('Newsletter states (desktop)', 'Main', 'footer', ['NewsEmpty', 'NewsDone']);
variants('Same-name variants (desktop)', 'Main', 'footer', desk);
variants('Same-name variants (mobile)', 'MMain', 'footer', mob);

fam(7, '`cta-banner` · style `consultant` (`consultant_cta_banner_qfpJDQ`)', 'Placed once in footer-group per the library.');
sub('Desktop 1440 (Main)'); T('Main', 'consultant_cta_banner_qfpJDQ');
sub('Mobile 390 (MMain)'); T('MMain', 'consultant_cta_banner_qfpJDQ');
variants('Same-name variants (desktop)', 'Main', 'consultant_cta_banner_qfpJDQ', desk);
variants('Same-name variants (mobile)', 'MMain', 'consultant_cta_banner_qfpJDQ', mob);

fam(8, '`image-banner` (Home `image_banner`)', null); N('image_banner');
sub('Desktop 1440 (Main)'); T('Main', 'image_banner'); sub('Mobile 390 (MMain)'); T('MMain', 'image_banner');

fam(9, '`icon-strip`', 'Two different designs under this name: layout **plain** (Home `feature_icons_bar_g8dW8t`), layout **pill** (DeckKits `feature_icons_bar_2_QPfVGQ`) and the ByMaterial kit-promise band (see §21.4).');
N('icon_strip');
sub('9a · Home plain · desktop 1440 (Main)'); T('Main', 'feature_icons_bar_g8dW8t'); sub('9a · Home plain · mobile 390 (MMain, marquee)'); T('MMain', 'feature_icons_bar_g8dW8t');
sub('9b · DeckKits pill · desktop 1440 (DeckKits)'); T('DeckKits', 'feature_icons_bar_2_QPfVGQ'); sub('9b · DeckKits pill · mobile 390 (MDeckKits)'); T('MDeckKits', 'feature_icons_bar_2_QPfVGQ');

fam(10, '`logo-bar` (`logo_bar_YaqFDM`)', null); N('logo_bar');
sub('Desktop 1440 (Main)'); T('Main', 'logo_bar_YaqFDM'); sub('Mobile 390 (MMain)'); T('MMain', 'logo_bar_YaqFDM');

fam(11, '`image-with-text`', 'Three designs in scope: **11a** Home video split `image_with_text_WPrWpk`, **11b** finance band `image_with_text_LqDRXM` (Home + all 6 PDPs), **11c** compact crosslink banner `crosslink` (material + size pages).');
N('iwt');
sub('11a · desktop 1440 (Main `image_with_text_WPrWpk`)'); T('Main', 'image_with_text_WPrWpk'); sub('11a · mobile 390 (MMain)'); T('MMain', 'image_with_text_WPrWpk');
sub('11b · desktop 1440 (Main `image_with_text_LqDRXM`)'); T('Main', 'image_with_text_LqDRXM'); sub('11b · mobile 390 (MMain)'); T('MMain', 'image_with_text_LqDRXM');
variants('11b same-name variants', 'Main', 'image_with_text_LqDRXM', ['ProductWood', 'ProductComposite', 'ProductReserve', 'ReserveComp', 'ProductSplit', 'SplitComp']);
variants('11b same-name variants (mobile)', 'MMain', 'image_with_text_LqDRXM', ['MProductWood', 'MProductReserve', 'MReserveComp', 'MSplitComp']);
sub('11c · desktop 1440 (MaterialPage `crosslink`)'); T('MaterialPage', 'crosslink'); sub('11c · mobile 390 (MMaterialPage)'); T('MMaterialPage', 'crosslink');
variants('11c same-name variants', 'MaterialPage', 'crosslink', ['MaterialComp', 'SizePage', 'SizeComp']);

fam(12, '`product-cards`', '**12a** card_style feature (Home `comparison_cards_i9fVnQ`), **12b** card_style detailed (DeckKits `deck_comparison_rfM8Xr`), **12c** overlay split cards (ByMaterial section 1).');
N('cards');
sub('12a · desktop 1440 (Main)'); T('Main', 'comparison_cards_i9fVnQ'); sub('12a · mobile 390 (MMain)'); T('MMain', 'comparison_cards_i9fVnQ');
sub('12b · desktop 1440 (DeckKits)'); T('DeckKits', 'deck_comparison_rfM8Xr'); sub('12b · mobile 390 (MDeckKits)'); T('MDeckKits', 'deck_comparison_rfM8Xr');
const bm = k => Object.keys(B(k).regions).find(x => x.startsWith('main/1'));
sub('12c · desktop 1440 (ByMaterial section 1 — includes page H1 header)'); T('ByMaterial', bm('ByMaterial')); sub('12c · mobile 390 (MByMaterial)'); T('MByMaterial', bm('MByMaterial'));

fam(13, '`video-carousel`', '**13a** `video_carousel_Fe9ewP` (Home + PDPs), **13b** `video_carousel` (material + size pages).'); N('vc');
sub('13a · desktop 1440 (Main)'); T('Main', 'video_carousel_Fe9ewP'); sub('13a · mobile 390 (MMain)'); T('MMain', 'video_carousel_Fe9ewP');
variants('13a same-name variants', 'Main', 'video_carousel_Fe9ewP', ['ProductWood', 'ProductReserve', 'ProductSplit', 'SplitComp']);
variants('13a same-name variants (mobile)', 'MMain', 'video_carousel_Fe9ewP', ['MProductWood', 'MReserveComp', 'MSplitComp']);
sub('13b · desktop 1440 (MaterialPage)'); T('MaterialPage', 'video_carousel'); sub('13b · mobile 390 (MMaterialPage)'); T('MMaterialPage', 'video_carousel');
variants('13b same-name variants', 'MaterialPage', 'video_carousel', ['MaterialComp', 'SizePage', 'SizeComp']);

fam(14, '`photo-gallery` (`real_life_gallery_cBDXVt`)', null); N('gallery');
sub('Desktop 1440 (Main)'); T('Main', 'real_life_gallery_cBDXVt'); sub('Mobile 390 (MMain)'); T('MMain', 'real_life_gallery_cBDXVt');

fam(15, '`reviews-wall`', '**15a** `verified_reviews_wall_new_A44Cdr` (Home + PDPs), **15b** `reviews` (ByMaterial, material, size pages). Masonry cards are absolutely positioned by JS; offsets shown are from the first card of each kind.'); N('reviews');
sub('15a · desktop 1440 (Main)'); T('Main', 'verified_reviews_wall_new_A44Cdr'); sub('15a · mobile 390 (MMain)'); T('MMain', 'verified_reviews_wall_new_A44Cdr');
variants('15a same-name variants', 'Main', 'verified_reviews_wall_new_A44Cdr', ['ProductWood', 'ProductComposite']);
sub('15b · desktop 1440 (ByMaterial)'); T('ByMaterial', 'reviews'); sub('15b · mobile 390 (MByMaterial)'); T('MByMaterial', 'reviews');
variants('15b same-name variants', 'ByMaterial', 'reviews', ['MaterialPage', 'SizePage']);
variants('15b vs 15a (desktop)', 'Main', 'verified_reviews_wall_new_A44Cdr', ['ByMaterial'], 'reviews');

fam(16, '`faq-tabs` (`tabbed_faq_accordion_wXDX99`)', null); N('faqtabs');
sub('Desktop 1440 (Main)'); T('Main', 'tabbed_faq_accordion_wXDX99'); sub('Mobile 390 (MMain)'); T('MMain', 'tabbed_faq_accordion_wXDX99');
variants('Same-name variants', 'Main', 'tabbed_faq_accordion_wXDX99', ['ProductWood', 'ProductComposite', 'ProductReserve', 'ProductSplit']);

fam(17, '`faq-accordion` · layout `aside` (`faq`, material + size pages)', null); N('faqaside');
sub('Desktop 1440 (MaterialPage)'); T('MaterialPage', 'faq'); sub('Mobile 390 (MMaterialPage)'); T('MMaterialPage', 'faq');
variants('Same-name variants', 'MaterialPage', 'faq', ['MaterialComp', 'SizePage', 'SizeComp']);

fam(18, '`rich-text` (DeckKits `rich_text_PhdpyR`, renders the DeckKits H1)', null);
sub('Desktop 1440 (DeckKits)'); T('DeckKits', 'rich_text_PhdpyR'); sub('Mobile 390 (MDeckKits)'); T('MDeckKits', 'rich_text_PhdpyR');

fam(19, '`video` (`video_6dQyqG`)', null); N('video');
sub('Desktop 1440 (DeckKits)'); T('DeckKits', 'video_6dQyqG'); sub('Mobile 390 (MDeckKits)'); T('MDeckKits', 'video_6dQyqG');
variants('Same-name variants', 'DeckKits', 'video_6dQyqG', ['ProductWood', 'ProductComposite', 'ProductReserve', 'ProductSplit']);

fam(20, '`size-grid`', '**20a** card mode: BySize `main` (renders H1) and material pages `main` (H1). **20b** tile mode: `sizes` on material pages and size pages ("This page" state).'); N('sizegrid');
sub('20a · desktop 1440 (BySize)'); T('BySize', 'main'); sub('20a · mobile 390 (MBySize)'); T('MBySize', 'main');
sub('20a · desktop 1440 (MaterialPage `main`)'); T('MaterialPage', 'main'); sub('20a · mobile 390 (MMaterialPage `main`)'); T('MMaterialPage', 'main');
variants('20a material variant', 'MaterialPage', 'main', ['MaterialComp']);
variants('20a BySize vs material (desktop)', 'BySize', 'main', ['MaterialPage'], 'main');
sub('20b · desktop 1440 (MaterialPage `sizes`)'); T('MaterialPage', 'sizes'); sub('20b · mobile 390 (MMaterialPage)'); T('MMaterialPage', 'sizes');
sub('20b · desktop 1440 · current-page mode (SizePage `sizes`)'); T('SizePage', 'sizes'); sub('20b · mobile 390 (MSizePage `sizes`)'); T('MSizePage', 'sizes');
variants('20b variants', 'MaterialPage', 'sizes', ['MaterialComp', 'SizeComp']);

fam(21, 'ByMaterial-only blocks (`main` sections 2–4)', 'ByMaterial `main` is one wireframe section that the library splits into: 2 → `comparison-table` (layout table), 3 → `multicolumn` (decision cards), 4 → `icon-strip` (kit-promise band). Section 1 is under §12c.');
for (const [i, lab] of [[2, '21.2 · comparison table'], [3, '21.3 · decision cards (multicolumn)'], [4, '21.4 · kit-promise band (icon-strip)']]) {
  const kd = Object.keys(B('ByMaterial').regions).find(x => x.startsWith('main/' + i)), km = Object.keys(B('MByMaterial').regions).find(x => x.startsWith('main/' + i));
  sub(lab + ' · desktop 1440'); T('ByMaterial', kd); sub(lab + ' · mobile 390'); T('MByMaterial', km);
}

fam(22, '`multicolumn`', '**22a** `tailored` (material/size) = `multicolumn_rWxgmR` (PDPs), **22b** `outdoor_moments_cbeyy9` (PDP video cards), **22c** `fits` (size pages).'); N('multicolumn');
sub('22a · desktop 1440 (MaterialPage `tailored`)'); T('MaterialPage', 'tailored'); sub('22a · mobile 390 (MMaterialPage)'); T('MMaterialPage', 'tailored');
variants('22a variants', 'MaterialPage', 'tailored', ['SizePage', 'ProductWood'], null);
P(diff('MaterialPage', 'tailored', 'ProductWood', 'multicolumn_rWxgmR', 'ProductWood multicolumn_rWxgmR vs tailored'));
P(diff('MMaterialPage', 'tailored', 'MProductWood', 'multicolumn_rWxgmR', 'MProductWood multicolumn_rWxgmR vs tailored (mobile)'));
sub('22b · desktop 1440 (ProductWood)'); T('ProductWood', 'outdoor_moments_cbeyy9'); sub('22b · mobile 390 (MProductWood)'); T('MProductWood', 'outdoor_moments_cbeyy9');
sub('22c · desktop 1440 (SizePage `fits`)'); T('SizePage', 'fits'); sub('22c · mobile 390 (MSizePage)'); T('MSizePage', 'fits');
variants('22c variants', 'SizePage', 'fits', ['SizeComp']);

fam(23, '`comparison-table` · layout columns (`comparison_table_FdTdct`, PDPs)', null); N('ctable');
sub('Desktop 1440 (ProductWood)'); T('ProductWood', 'comparison_table_FdTdct'); sub('Mobile 390 (MProductWood)'); T('MProductWood', 'comparison_table_FdTdct');
variants('Same-name variants', 'ProductWood', 'comparison_table_FdTdct', ['ProductComposite', 'ProductReserve', 'ProductSplit']);

fam(24, '`kit-inclusions`', '**24a** layout material (`kit`, material + size pages), **24b** layout product (`product_details_specs_ffcgeN`).');
sub('24a · desktop 1440 (MaterialPage `kit`)'); T('MaterialPage', 'kit'); sub('24a · mobile 390 (MMaterialPage)'); T('MMaterialPage', 'kit');
variants('24a variants', 'MaterialPage', 'kit', ['MaterialComp', 'SizePage', 'SizeComp']);
sub('24b · desktop 1440 (ProductWood)'); T('ProductWood', 'product_details_specs_ffcgeN'); sub('24b · mobile 390 (MProductWood)'); T('MProductWood', 'product_details_specs_ffcgeN');
variants('24b variants', 'ProductWood', 'product_details_specs_ffcgeN', ['ProductComposite', 'ProductReserve']);

fam(25, '`deck-layers` (`layers`)', null); N('layers');
sub('Desktop 1440 (MaterialPage)'); T('MaterialPage', 'layers'); sub('Mobile 390 (MMaterialPage)'); T('MMaterialPage', 'layers');
variants('Variants', 'MaterialPage', 'layers', ['MaterialComp', 'SizePage']);

fam(26, '`steps` · layout timeline (`timeline`)', null);
sub('Desktop 1440 (MaterialPage)'); T('MaterialPage', 'timeline'); sub('Mobile 390 (MMaterialPage)'); T('MMaterialPage', 'timeline');
variants('Variants', 'MaterialPage', 'timeline', ['MaterialComp', 'SizePage']);

fam(27, '`stat-band` (`numbers`, size pages)', null);
sub('Desktop 1440 (SizePage)'); T('SizePage', 'numbers'); sub('Mobile 390 (MSizePage)'); T('MSizePage', 'numbers');
variants('Variants', 'SizePage', 'numbers', ['SizeComp']);

fam(28, '`size-hero` (`hero`, size pages, renders H1)', null); N('sizehero');
sub('Desktop 1440 · wood (SizePage)'); T('SizePage', 'hero'); sub('Mobile 390 · wood (MSizePage)'); T('MSizePage', 'hero');
sub('Desktop 1440 · composite (SizeComp)'); T('SizeComp', 'hero'); sub('Mobile 390 · composite (MSizeComp)'); T('MSizeComp', 'hero');

fam(29, '`main-product` (3 templates: `product`, `product.reserve`, `product.split`)', null); N('product');
sub('29a · product (standard) · desktop 1440 (ProductWood)'); T('ProductWood', 'main'); sub('29a · mobile 390 (MProductWood)'); T('MProductWood', 'main');
variants('29a composite variant', 'ProductWood', 'main', ['ProductComposite']); variants('29a composite variant (mobile)', 'MProductWood', 'main', ['MProductComposite']);
sub('29b · product.reserve · desktop 1440 (ProductReserve)'); T('ProductReserve', 'main'); sub('29b · mobile 390 (MProductReserve)'); T('MProductReserve', 'main');
variants('29b composite variant', 'ProductReserve', 'main', ['ReserveComp']); variants('29b composite variant (mobile)', 'MProductReserve', 'main', ['MReserveComp']);
sub('29c · product.split · desktop 1440 (ProductSplit)'); T('ProductSplit', 'main'); sub('29c · mobile 390 (MProductSplit)'); T('MProductSplit', 'main');
variants('29c composite variant', 'ProductSplit', 'main', ['SplitComp']); variants('29c composite variant (mobile)', 'MProductSplit', 'main', ['MSplitComp']);
variants('29 · state: after add-to-cart (PAdded = ProductWood main, seed `only=main`)', 'ProductWood', 'main', ['PAdded']);

fam(30, '`main-cart-items` / `main-cart-footer`', null); N('cartpage');
sub('Desktop 1440 · items (Cart)'); T('Cart', 'cart-items'); sub('Desktop 1440 · footer (Cart)'); T('Cart', 'cart-footer');
sub('Mobile 390 · items (MCart)'); T('MCart', 'cart-items'); sub('Mobile 390 · footer (MCart)'); T('MCart', 'cart-footer');

fam(31, '`main-search` (+ predictive search)', null); N('search');
sub('Desktop 1440 · results (Search)'); T('Search', 'main'); sub('Mobile 390 · results (MSearch)'); T('MSearch', 'main');
sub('Desktop 1440 · no results (SearchNone)'); T('SearchNone', 'main');

fam(32, '`main-404`', null);
sub('Desktop 1440 (NotFound)'); T('NotFound', 'main'); sub('Mobile 390 (MNotFound)'); T('MNotFound', 'main');

fam(33, 'Button reference (`StyleButtons.dc.html`: normal / mouse-over / pressed per button)', 'Each button appears three times: normal, hover (the `.zz-hov` twin of `:hover`), pressed (inline `transform:scale(.98);filter:brightness(.88)`). This is the `button` snippet variant source.');
T('StyleButtons', 'buttons', { noHover: false });
P(fs.readFileSync(__dirname + '/tail.md', 'utf8'));
fs.writeFileSync('/home/user/wireframe/specs/css-commerce.md', L.join('\n'));
console.log('bytes', L.join('\n').length, 'lines', L.join('\n').split('\n').length);
