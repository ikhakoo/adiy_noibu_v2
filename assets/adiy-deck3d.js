/* A-DIY 3D Deck Assembly — native Shopify section (sections/adiy-deck-3d.liquid).
   Built from the standalone widget by build-section.mjs. Renders inside Shadow DOM so theme CSS cannot leak in. */
const THREE_BASE = 'https://cdn.jsdelivr.net/npm/three@0.160.0/';
let libsPromise;
function loadLibs(){
  return libsPromise || (libsPromise = Promise.all([
    import(THREE_BASE + '+esm'),
    import(THREE_BASE + 'examples/jsm/controls/OrbitControls.js/+esm'),
    import(THREE_BASE + 'examples/jsm/utils/BufferGeometryUtils.js/+esm'),
    import(THREE_BASE + 'examples/jsm/geometries/RoundedBoxGeometry.js/+esm'),
  ]));
}
const STYLE = ":host{display:block;--purple:#5B4CDE;--orange:#F0531C;--ink:#1d1d22;--grey:#6B6B6B;--panel:#1A1A1F;--row:#242429}\n*{box-sizing:border-box}\n\n.wrap{font-family:'Nunito Sans',system-ui,-apple-system,sans-serif;background:#fff;color:var(--ink);padding:16px;-webkit-font-smoothing:antialiased}\nbutton{font-family:inherit;border:0;cursor:pointer;-webkit-tap-highlight-color:transparent}\n.wrap{max-width:1480px;margin:0 auto}\n\n/* ---------- frame ---------- */\n.widget{position:relative;width:100%;aspect-ratio:16/7;min-height:440px;border-radius:var(--deck3d-radius,28px);overflow:hidden;\n  background:radial-gradient(farthest-corner at 50% 46%,#ffffff 0%,#f4f4f5 35%,#d2d2d5 100%);user-select:none;-webkit-user-select:none}\n#stage{position:absolute;inset:0}\n#gl{width:100%;height:100%;display:block;outline:none}\n\n/* ---------- shared controls ---------- */\n.ib{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.7);display:inline-flex;align-items:center;justify-content:center;\n  box-shadow:0 2px 10px rgba(0,0,0,.12);transition:transform .15s ease,opacity .2s;flex:none;padding:0;color:var(--ink)}\n.ib svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n.ib:hover{transform:scale(1.08)}\n.ib:active{transform:scale(.96)}\n.ib:disabled{opacity:.35;cursor:default;transform:none}\n.ib.dark{background:#2A2A30;color:#fff;box-shadow:none}\n.ib.orange{background:var(--orange);color:#fff}\n.ib:focus-visible,.pill:focus-visible,.bcard:focus-visible,.row:focus-visible{outline:2px solid var(--purple);outline-offset:2px}\n.pill{background:var(--purple);color:#fff;font-size:15px;font-weight:700;padding:12px 26px;border-radius:999px;display:inline-flex;align-items:center;gap:8px;\n  box-shadow:0 4px 14px rgba(91,76,222,.35);transition:transform .15s ease}\n.pill:hover{transform:scale(1.04)}\n.pill svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n\n.ui{position:absolute;inset:0;pointer-events:none;display:none}\n.ui.on{display:block}\n.ui>*{pointer-events:auto;position:absolute}\n.tl{top:16px;left:16px}\n.bl{bottom:16px;left:16px}\n.br{bottom:16px;right:16px}\n.lc{left:16px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:10px}\n\n/* ---------- step viewer ---------- */\n.tr{top:16px;right:16px;display:flex;align-items:flex-start;gap:8px;max-width:calc(100% - 80px)}\n#chips{background:#fff;border-radius:24px;box-shadow:0 2px 10px rgba(0,0,0,.12);padding:4px;display:flex;flex-direction:column;gap:2px;min-width:0}\n#chips:empty{display:none}\n.chip{height:40px;background:transparent;border-radius:999px;display:flex;align-items:center;gap:8px;padding:4px 14px 4px 4px;\n  font-size:13px;font-weight:700;color:var(--ink);min-width:0}\n.chip img{width:32px;height:32px;border-radius:50%;background:#F1F1F5;flex:none;object-fit:contain}\n.chip .nm{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:190px}\n.chip .q{color:var(--grey);font-weight:600;flex:none;margin-left:auto;padding-left:8px}\n.chip.more{padding:4px 14px;cursor:pointer;color:var(--purple);height:30px;justify-content:center;font-size:12px}\n.warnbadge{left:16px;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:20px;\n  display:none;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(240,83,28,.4);transition:transform .15s}\n.warnbadge.on{display:flex}\n.warnbadge:hover{transform:translateY(-50%) scale(1.08)}\n.card{bottom:16px;left:72px;width:min(70%,calc(100% - 72px - 172px));background:rgba(255,255,255,.9);border-radius:20px;padding:14px 20px;\n  box-shadow:0 6px 24px rgba(0,0,0,.08);max-height:46%;overflow:auto;transition:opacity .25s,transform .25s}\n.card.hidden{opacity:0;transform:translateY(12px);pointer-events:none}\n.card h3{margin:0 0 4px;font-size:16px;font-weight:700;color:var(--ink)}\n.card p{margin:0;font-size:13px;line-height:1.5;color:var(--grey);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.card.open p{display:block}\n.card h3{padding-right:34px}\n.card .more{position:absolute;top:10px;right:12px;width:28px;height:28px;border-radius:50%;background:transparent;display:none;align-items:center;justify-content:center;color:var(--ink);padding:0}\n.card.long .more{display:flex}\n.card .more svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .2s}\n.card.open .more svg{transform:rotate(180deg)}\n.nav{bottom:16px;right:16px;display:flex;flex-direction:column;align-items:flex-end;gap:8px}\n.nav .lbl{font-size:15px;font-weight:700;color:var(--ink)}\n.nav .btns{display:flex;align-items:center;gap:6px}\n.replay{position:relative;width:48px;height:48px;display:flex;align-items:center;justify-content:center}\n.replay svg.ring{position:absolute;inset:0;width:48px;height:48px;transform:rotate(-90deg);pointer-events:none}\n.replay .ring circle{fill:none;stroke-width:3}\n.replay .ring .t{stroke:rgba(91,76,222,.18)}\n.replay .ring .p{stroke:var(--purple);stroke-linecap:round;stroke-dasharray:138.2;stroke-dashoffset:138.2}\n\n/* ---------- warning popup ---------- */\n#dim{position:absolute;inset:0;background:rgba(70,70,76,.6);display:none;align-items:center;justify-content:center;padding:20px;z-index:20}\n#dim.on{display:flex;animation:fade .25s}\n#dim.on .popup{animation:pop .35s cubic-bezier(.2,.8,.2,1.15) both}\n@keyframes pop{from{opacity:0;transform:scale(.92) translateY(8px)}to{opacity:1;transform:none}}\n@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}\n.card.in h3{animation:rise .5s cubic-bezier(.2,.7,.2,1) both}\n.card.in p{animation:rise .5s cubic-bezier(.2,.7,.2,1) .07s both}\n#chips .chip{animation:rise .45s cubic-bezier(.2,.7,.2,1) both}\n#chips .chip:nth-child(2){animation-delay:.06s}#chips .chip:nth-child(3){animation-delay:.12s}#chips .chip:nth-child(4){animation-delay:.18s}\n.nav .lbl{transition:opacity .3s}\n/* build phases across the top */\n.phase{top:22px;left:50%;transform:translateX(-50%);width:min(34%,340px);pointer-events:none!important}\n.pbar{display:flex;gap:4px}\n.pbar b{height:5px;border-radius:5px;background:rgba(29,29,34,.14);overflow:hidden;display:block}\n.pbar b i{display:block;height:100%;width:0;background:var(--purple);border-radius:5px;transition:width .6s cubic-bezier(.2,.7,.2,1)}\n.pname{margin-top:7px;text-align:center;font-size:11px;font-weight:800;letter-spacing:.09em;text-transform:uppercase;color:rgba(29,29,34,.62)}\n/* callout on the part being installed */\n.tag{left:0;top:0;pointer-events:none!important;opacity:0;transition:opacity .35s;white-space:nowrap;will-change:transform}\n.tag.on{opacity:1}\n.tag span{display:block;transform:translate(-50%,-100%);margin-top:-34px;background:rgba(29,29,34,.9);color:#fff;font-size:12px;font-weight:700;padding:6px 11px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.18)}\n.tag i{position:absolute;left:-1px;top:-34px;width:2px;height:28px;background:rgba(29,29,34,.75)}\n.tag i::after{content:\"\";position:absolute;left:-3px;bottom:-4px;width:8px;height:8px;border-radius:50%;background:var(--orange);box-shadow:0 0 0 3px rgba(240,83,28,.25)}\n/* full screen */\n.fsbtn{position:absolute;top:16px;left:68px;z-index:5}\n.widget.at-start .fsbtn{left:16px}\n.widget:fullscreen,.widget.expanded{width:100vw;height:100vh;max-width:none;aspect-ratio:auto;min-height:0;border-radius:0}\n.widget.expanded{position:fixed;inset:0;z-index:2147483000}\n@media (max-width:720px){.fsbtn{top:12px;left:60px}.widget.at-start .fsbtn{left:12px}}\n/* wood / composite choice on the overview */\n.matpick{left:50%;bottom:16px;transform:translateX(-50%);display:flex;gap:4px;padding:4px;border-radius:999px;background:rgba(255,255,255,.86);box-shadow:0 4px 16px rgba(0,0,0,.14)}\n.matpick button{height:40px;padding:0 18px 0 12px;border-radius:999px;background:transparent;font-size:14px;font-weight:700;color:var(--ink);display:flex;align-items:center;gap:8px;transition:background .2s,color .2s}\n.matpick button i{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(0,0,0,.18)}\n.matpick button[aria-pressed=true]{background:var(--purple);color:#fff}\n.matpick button:focus-visible{outline:2px solid var(--purple);outline-offset:2px}\n.lnk{display:block;width:100%;margin-top:10px;background:none;font-size:13px;font-weight:700;color:var(--purple);padding:8px}\n@media (max-width:720px){.matpick{bottom:70px}}\n/* deck size on the overview */\n.dim{left:0;top:0;pointer-events:none!important;background:#fff;color:var(--ink);font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;box-shadow:0 2px 10px rgba(0,0,0,.14);will-change:transform;white-space:nowrap}\n@media (max-width:720px){.phase{display:none}.tag span{font-size:11px}}\n@media (prefers-reduced-motion:reduce){.card.in h3,.card.in p,#chips .chip,#dim.on .popup{animation:none}}\n.popup{background:#fff;border-radius:20px;max-width:420px;width:100%;padding:22px 24px;box-shadow:0 20px 60px rgba(0,0,0,.25);text-align:left}\n.popup .pt{display:flex;align-items:center;gap:8px;color:var(--orange);font-weight:700;font-size:17px;margin-bottom:8px}\n.popup .pt svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}\n.popup p{margin:0 0 14px;padding-left:28px;font-size:14px;color:#55555c;line-height:1.45}\n.popup .phs{display:flex;gap:8px;flex-wrap:wrap}\n.popup .ph{width:110px;height:110px;border-radius:22px;background:#ECECF4;margin:0;padding:0;display:block;overflow:hidden;flex:none}\n.popup .ph svg{width:34px;height:34px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}\n.popup .ph img{width:100%;height:100%;object-fit:cover;cursor:zoom-in}\n.popup .ph{transition:width .2s,height .2s}\n.popup .ph.big{width:200px;height:200px}\n.popup .ph.big img{cursor:zoom-out}\n.popup{max-height:calc(100% - 8px);overflow:auto}\n#dim .popup{display:none}\n#dim.warn #warnPop,#dim.done #donePop{display:block}\n#dim.part #partPop{display:flex;gap:16px;align-items:center;max-width:360px;padding:12px 20px 12px 12px}\n.pp .pth{width:96px;height:96px;border-radius:16px;background:radial-gradient(circle,#fff,#DCDCE2);flex:none;overflow:hidden}\n.pp .pth img{width:100%;height:100%;object-fit:contain;display:block}\n.pp .ppi{flex:1;min-width:0}\n.pp .ppn{font-size:17px;font-weight:700;color:var(--ink)}\n.pp .pps{font-size:13px;color:var(--grey);margin:2px 0 8px}\n.pp .ppr{display:flex;justify-content:space-between;font-size:13px;color:var(--grey);margin-top:2px}\n.pp .ppr b{color:var(--ink);font-weight:700}\n.dn{max-width:300px!important;text-align:center!important}\n.dn .dnt{font-size:17px;font-weight:700;margin-bottom:6px}\n.dn .dns{font-size:14px;color:var(--grey);margin-bottom:16px}\n@keyframes fade{from{opacity:0}to{opacity:1}}\n\n/* ---------- dark panels ---------- */\n.panel{position:absolute;inset:0;background:var(--panel);color:#fff;display:none;flex-direction:column;z-index:10}\n.panel.on{display:flex;animation:fade .2s}\n.panel header{position:relative;height:72px;flex:none;display:flex;align-items:center;justify-content:center}\n.panel header .ib.back{position:absolute;left:16px;top:16px}\n.panel header .ib.right{position:absolute;right:16px;top:16px}\n.panel header h2{margin:0;font-size:15px;font-weight:600}\n.panel .body{flex:1;overflow:auto;padding:4px 16px 20px;-webkit-overflow-scrolling:touch}\n.panel .list{max-width:820px;margin:0 auto;display:flex;flex-direction:column;gap:10px}\n.bcard{width:100%;max-width:620px;margin:10px auto 0;background:var(--row);border-radius:16px;padding:14px;display:flex;gap:16px;align-items:center;color:#fff;text-align:left;transition:transform .15s,background .15s}\n.bcard:hover{background:#2B2B31;transform:translateY(-1px)}\n.bcard .th{width:100px;height:100px;border-radius:14px;background:radial-gradient(circle,#fff,#D4D4D8);flex:none;overflow:hidden}\n.bcard .th img{width:100%;height:100%;object-fit:contain;display:block}\n.bcard .inf{flex:1;min-width:0}\n.bcard .t{font-size:16px;font-weight:700}\n.bcard .s{font-size:13px;color:#9A9AA5;margin-top:2px}\n.bcard .pr{display:flex;justify-content:space-between;font-size:12px;color:#B9B9C4;margin-top:16px}\n.bar{height:4px;border-radius:4px;background:#3A3A42;margin-top:6px;overflow:hidden}\n.bar i{display:block;height:100%;background:var(--purple);border-radius:4px;width:0;transition:width .4s}\n.row{background:var(--row);border-radius:14px;padding:10px 14px 10px 10px;display:flex;gap:12px;align-items:center;color:#fff;text-align:left;width:100%}\nbutton.row:hover{background:#2B2B31}\n.row .th{width:58px;height:58px;border-radius:12px;background:#fff;flex:none;overflow:hidden}\n.row .th.dk{background:#34343B}\n.row .th img{width:100%;height:100%;object-fit:contain;display:block}\n.row .inf{flex:1;min-width:0}\n.row .t{font-size:15px;font-weight:600}\n.row .d{font-size:13px;color:#9A9AA5;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;line-height:1.4}\n.row .ck{width:26px;height:26px;border-radius:50%;border:2px solid #4A4A54;flex:none;display:flex;align-items:center;justify-content:center}\n.row .ck svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:0}\n.row.done .ck{background:var(--purple);border-color:var(--purple)}\n.row.done .ck svg{opacity:1}\n.row.cur{box-shadow:inset 0 0 0 1.5px rgba(91,76,222,.8)}\n.row .meta{background:#17171B;border-radius:10px;padding:8px 12px;font-size:12px;flex:none;display:grid;grid-template-columns:auto auto;gap:3px 10px;min-width:176px}\n.row .meta span{color:#8C8C97}\n.row .meta b{font-weight:700;color:#fff;text-align:right;white-space:nowrap}\n.scanbox{max-width:820px;margin:0 auto 10px;display:none}\n.scanbox.on{display:block}\n.scanbox input{width:100%;height:42px;border-radius:12px;border:1.5px solid #3A3A42;background:#17171B;color:#fff;font:600 14px 'Nunito Sans',sans-serif;padding:0 14px;outline:none}\n.scanbox input:focus{border-color:var(--orange)}\n.empty{color:#8C8C97;font-size:13px;text-align:center;padding:20px}\n\n/* ---------- toast + confetti ---------- */\n#toast{position:absolute;left:50%;top:22%;transform:translate(-50%,-10px);background:var(--purple);color:#fff;font-weight:800;font-size:18px;padding:14px 28px;border-radius:999px;\n  box-shadow:0 10px 30px rgba(91,76,222,.4);opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;z-index:9;white-space:nowrap}\n#toast.on{opacity:1;transform:translate(-50%,0)}\n#confetti{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:25}\n\n/* ---------- mobile ---------- */\n@media (max-width:720px){\n  .wrap{padding:10px}\n  .widget{aspect-ratio:auto;height:min(84vh,640px);min-height:520px;border-radius:var(--deck3d-radius,24px)}\n  .card{left:12px;right:12px;width:auto;bottom:66px;max-height:36%;padding:12px 16px}\n  .nav{flex-direction:row;align-items:center;gap:10px;bottom:10px;right:12px}\n  .bl{bottom:14px;left:12px}\n  .tl{top:12px;left:12px}\n  .tr{top:12px;right:12px}\n  .chip .nm{max-width:120px}\n  .row .meta{min-width:0;grid-template-columns:auto;gap:0 }\n  .row .meta span{font-size:10px}\n  .row .meta b{text-align:left;margin-bottom:3px}\n  .bcard .th{width:84px;height:84px}\n}\n@media (prefers-reduced-motion:reduce){.ib,.pill,.bcard{transition:none}}\n.wrap{padding:0!important;max-width:none!important;margin:0!important;background:transparent!important;text-align:left;line-height:normal;letter-spacing:normal}\n.widget{isolation:isolate;-webkit-mask-image:-webkit-radial-gradient(white,black)}\nh2,h3,p{font-family:inherit;letter-spacing:normal;text-transform:none}\nimg{max-width:none}\n";
const MARKUP = "<div class=\"wrap\">\n  <div class=\"widget\" id=\"widget\">\n    <div id=\"stage\"><canvas id=\"gl\" tabindex=\"-1\" aria-label=\"3D deck model\"></canvas></div>\n\n    <!-- SCREEN 2: overview -->\n    <div class=\"ui\" id=\"ui-overview\">\n      <button class=\"ib orange bl\" data-act=\"view3d\" data-icon=\"box\" aria-label=\"Reset 3D view\" title=\"Reset 3D view\"></button>\n      <div class=\"dim\" id=\"dimA\">12 ft</div><div class=\"dim\" id=\"dimB\">12 ft</div>\n      <button class=\"pill br\" data-act=\"select\">Start Building Your Deck <span data-icon=\"arrow\"></span></button>\n    </div>\n\n    <!-- SCREEN 4: build home -->\n    <div class=\"ui\" id=\"ui-home\">\n      <button class=\"ib tl\" data-act=\"back-choose\" data-icon=\"back\" aria-label=\"Back\"></button>\n      <div class=\"lc\">\n        <button class=\"ib\" data-act=\"steps\" data-icon=\"list\" aria-label=\"Step list\" title=\"Step list\"></button>\n      </div>\n      <button class=\"ib orange bl\" data-act=\"view3d\" data-icon=\"box\" aria-label=\"Reset 3D view\" title=\"Reset 3D view\"></button>\n      <button class=\"pill br\" data-act=\"continue\">Continue Build <span data-icon=\"arrow\"></span></button>\n    </div>\n\n    <!-- SCREEN 5: step viewer -->\n    <div class=\"ui\" id=\"ui-step\">\n      <button class=\"ib tl\" data-act=\"back-home\" data-icon=\"back\" aria-label=\"Back\"></button>\n      <button class=\"warnbadge\" id=\"warnBadge\" data-act=\"warn\" aria-label=\"Show warning\">!</button>\n      <button class=\"ib bl\" data-act=\"info\" data-icon=\"info\" aria-label=\"Show or hide description\"></button>\n      <div class=\"card\" id=\"card\"><button class=\"more\" data-act=\"expand\" data-icon=\"chev\" aria-label=\"Show full description\"></button><h3 id=\"stTitle\"></h3><p id=\"stDesc\"></p></div>\n      <div class=\"phase\" id=\"phase\" aria-hidden=\"true\"><div class=\"pbar\" id=\"pbar\"></div><div class=\"pname\" id=\"pname\"></div></div>\n      <div class=\"tag\" id=\"tag\"><i></i><span id=\"tagText\"></span></div>\n      <div class=\"nav\">\n        <div class=\"lbl\" id=\"stLbl\">Step 1/28</div>\n        <div class=\"btns\">\n          <button class=\"ib\" id=\"btnPrev\" data-act=\"prev\" data-icon=\"prev\" aria-label=\"Previous step\"></button>\n          <div class=\"replay\">\n            <svg class=\"ring\" viewBox=\"0 0 48 48\"><circle class=\"t\" cx=\"24\" cy=\"24\" r=\"22\"/><circle class=\"p\" id=\"ringP\" cx=\"24\" cy=\"24\" r=\"22\"/></svg>\n            <button class=\"ib\" data-act=\"replay\" data-icon=\"replay\" aria-label=\"Replay step animation\"></button>\n          </div>\n          <button class=\"ib\" id=\"btnNext\" data-act=\"next\" data-icon=\"next\" aria-label=\"Next step\"></button>\n        </div>\n      </div>\n    </div>\n\n    <!-- step list -->\n    <div class=\"panel\" id=\"panel-steps\">\n      <header><button class=\"ib dark back\" data-act=\"close-overlay\" data-icon=\"back\" aria-label=\"Back\"></button><h2>Step list</h2></header>\n      <div class=\"body\"><div class=\"list\" id=\"stepList\"></div></div>\n    </div>\n\n    <!-- part list -->\n    <div class=\"panel\" id=\"panel-parts\">\n      <header><button class=\"ib dark back\" data-act=\"close-overlay\" data-icon=\"back\" aria-label=\"Back\"></button><h2>Part List</h2>\n        <button class=\"ib orange right\" data-act=\"scan\" data-icon=\"scan\" aria-label=\"Find a part by barcode\" title=\"Find a part by barcode\"></button></header>\n      <div class=\"body\">\n        <div class=\"scanbox\" id=\"scanBox\"><input id=\"scanInput\" type=\"text\" placeholder=\"Type a barcode or part name, e.g. FBS-PT\" autocomplete=\"off\" spellcheck=\"false\"></div>\n        <div class=\"list\" id=\"partList\"></div>\n      </div>\n    </div>\n\n    <!-- warning popup -->\n    <div id=\"dim\"><div class=\"popup pp\" id=\"partPop\" role=\"dialog\" aria-modal=\"true\">\n      <div class=\"pth\"><img id=\"ppImg\" alt=\"\"></div>\n      <div class=\"ppi\"><div class=\"ppn\" id=\"ppName\"></div><div class=\"pps\" id=\"ppSpec\"></div>\n        <div class=\"ppr\"><span>Quantity:</span><b id=\"ppQty\"></b></div><div class=\"ppr\"><span>Barcode</span><b id=\"ppCode\"></b></div></div>\n    </div>\n    <div class=\"popup\" id=\"warnPop\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"warnTitle\">\n      <div class=\"pt\" id=\"warnTitle\"><span data-icon=\"info\"></span>Warning!</div>\n      <p id=\"warnText\"></p>\n      <div class=\"phs\" id=\"warnImg\"></div>\n    </div></div>\n\n    <button class=\"ib fsbtn\" id=\"fsBtn\" data-act=\"fullscreen\" data-icon=\"full\" aria-label=\"Full screen\" title=\"Full screen\"></button>\n    <canvas id=\"confetti\"></canvas>\n    <div id=\"toast\" role=\"status\">Build complete!</div>\n\n  </div>\n</div>";

async function mount(root, host, CFG){
  const [THREE, { OrbitControls }, { mergeGeometries }, { RoundedBoxGeometry }] = await loadLibs();
  let inView = true;
  new IntersectionObserver(es => { inView = es[es.length - 1].isIntersecting; }, { rootMargin: '100px' }).observe(host);


/* =====================================================================
   DATA — swap these two arrays (and buildDeck() below) for another deck size
   ===================================================================== */
const BUILD = { title:'12X12 PT & Composite Deck', sku:'DCK-12x12', storageKey:'adiy-build-DCK-12x12-v1', compositeFrom:19 };

// { id, name, spec, qty, code }
const PARTS = [
  {id:'scr3',   name:'Deck Screw',                        spec:'#9 x 3" Tan Wood Screw',               qty:840, code:'SCR-3DS'},
  {id:'db6',    name:"6' Deck Board",                     spec:"6' Deck Board - 63 5/8",               qty:31,  code:'DB-6-PT'},
  {id:'db8',    name:"8' Deck Board",                     spec:"8' Deck Board - 87 9/16",              qty:31,  code:'DB-8-PT'},
  {id:'jtl6',   name:"6' Joist Left",                     spec:"6' Joist Left - 70 7/16",              qty:3,   code:'JTL-6-PT'},
  {id:'jtr6',   name:"6' Joist Right",                    spec:"6' Joist Right - 70 7/16",             qty:3,   code:'JTR-6-PT'},
  {id:'rj6',    name:"6' Rim Joist",                      spec:"6' Rim Joist - 72",                    qty:2,   code:'RJ-6-PT'},
  {id:'rj8',    name:"8' Rim Joist",                      spec:"8' Rim Joist - 96",                    qty:2,   code:'RJ-8-PT'},
  {id:'dvd6',   name:"6' Divider Board",                  spec:"6' Divider board - 71 7/8",            qty:1,   code:'DVD-6-PT'},
  {id:'dvd8',   name:"8' Divider Board",                  spec:"8' Divider Board - 95 15/16",          qty:1,   code:'DVD-8-PT'},
  {id:'pf6',    name:"6' Picture Frame Board",            spec:"6' Picture Frame Board - 71 7/8",      qty:2,   code:'PF-6-PT'},
  {id:'fbl',    name:'Footing Base Long',                 spec:'Footing Base Long 5.5',                qty:6,   code:'FBL-PT'},
  {id:'ftb',    name:'Tuff Blocks',                       spec:'Tuff Blocks',                          qty:9,   code:'FTB-01'},
  {id:'jtl8',   name:"8' Joist Left",                     spec:"8' Joist left - 94 7/16",              qty:3,   code:'JTL-8-PT'},
  {id:'bm6',    name:"6' Beam",                           spec:"6' Beam - 71 15/16",                   qty:3,   code:'BM-6-PT'},
  {id:'bm8',    name:"8' Beam",                           spec:"8' Beam - 95 15/16",                   qty:3,   code:'BM-8-PT'},
  {id:'jtr8',   name:"8' Joist Right",                    spec:"8' Joist right - 94 7/16",             qty:3,   code:'JTR-8-PT'},
  {id:'jt6',    name:"6' Joist",                          spec:"6' Joist - 70 7/16",                   qty:8,   code:'JT-6-PT'},
  {id:'jt8',    name:"8' Joist",                          spec:"8' Joist - 94 7/16",                   qty:8,   code:'JT-8-PT'},
  {id:'pfbc6',  name:"6' Picture Frame Box Connection",   spec:'70 7/16',                              qty:3,   code:'PFBC-6-PT'},
  {id:'pfbc8',  name:"8' Picture Frame Box Connection",   spec:'94 7/16',                              qty:3,   code:'PFBC-8-PT'},
  {id:'pf8',    name:"8' Picture Frame Board",            spec:"8' Picture Frame Board - 95 15/16",    qty:2,   code:'PF-8-PT'},
  {id:'bmc',    name:'Beam Connector',                    spec:'Beam Connector 3.25 x 20',             qty:3,   code:'BMC-PT'},
  {id:'fbs',    name:'Footing Base Short',                spec:'Footing Base Short 3.5',               qty:3,   code:'FBS-PT'},
  {id:'lvl',    name:'Leveller',                          spec:'Leveller',                             qty:1,   code:'LVL'},
  {id:'scrb',   name:'Bracket Screws',                    spec:'#8 x 1-5/8" Tan Wood Screw',           qty:232, code:'SCR-1.58BS'},
  {id:'cdb8',   name:"8' Composite Deck Board",           spec:'86 15/16',                             qty:31,  code:'DB-8-C-B'},
  {id:'cdb6',   name:"6' Composite Deck Board",           spec:'62 15/16',                             qty:31,  code:'DB-6-C'},
  {id:'cdvd6',  name:"6' Composite Divider Board",        spec:'72',                                   qty:1,   code:'DVD-6-C-B'},
  {id:'cdvd8',  name:"8' Composite Divider Board",        spec:'96',                                   qty:1,   code:'DVD-8-C-B'},
  {id:'cjtdw6', name:"6' Composite Joist Down",           spec:"6' JT Down Facia/Skirt - 72 3/4",      qty:2,   code:'JTDW-8-C-G'},
  {id:'cjtup6', name:"6' Composite Joist UP",             spec:"6' JT UP Facia/Skirt - 72 3/4",        qty:2,   code:'JTUP-6-C-G'},
  {id:'cjtdw8', name:"8' Composite Joist Down",           spec:"8' JT Down Facia/Skirt - 96 3/4",      qty:2,   code:'JTDW-8-C-B'},
  {id:'cjtup8', name:"8' Composite Joist Up",             spec:"8' JT Up Facia/Skirt - 96 3/4",        qty:2,   code:'JTUP-8-C-B'},
  {id:'crjdw8', name:"8' Composite Rim Joist Down",       spec:'96 3/16"',                             qty:2,   code:'RJDW-R-8-C-B'},
  {id:'crjup8', name:"8' Composite Rim Joist UP",         spec:'96 3/16"',                             qty:2,   code:'RJUP-L-8-C-B'},
  {id:'crjdw6', name:"6' Composite Rim Joist Down",       spec:'72 1/8"',                              qty:2,   code:'RJDW-L-6-C-B'},
  {id:'crjup6', name:"6' Composite Rim Joist UP",         spec:'72 1/8"',                              qty:2,   code:'RJUP-L-6-C-B'},
  {id:'cpf8',   name:"8' Composite Picture Frame Board",  spec:'96',                                   qty:2,   code:'PF-8-C-B'},
  {id:'clip',   name:'Clips',                             spec:'Gen II Clip Kit Composite',            qty:257, code:'CLP-C-GENII'},
  {id:'ppscr',  name:'Pro Plug SS Screw',                 spec:'Pro Plug SS Screw 2-3/4"',             qty:515, code:'PPSCR-2.75-C'},
];

const T_JOISTS = "Lay all the regular joists across the platform. Each joist should sit snugly into its designated slot between the beams.";
const T_PF = 'Place the picture frame boards on top of the center of the picture frame boxes you assembled earlier. Lay one board in the middle. Place the first screw 1/2" from the edge, then install additional screws every 16".';

// { title, desc, adds:[partIds], warning?:{text?, img?} }   img = a key of WARN_IMGS (bottom of this script) or an image URL / data URI, or an array of them
// adds: a part id, or {id, qty} to force the quantity shown on the chip (otherwise it is counted from the 3D parts in that step).
// Screws used in a step are listed first automatically; name the screw id in adds to place it yourself (as in step 5).
const STEPS = [
  {title:'Footing Base', desc:'Attach FBS (short footing base) to the BMC (beam connector) by screwing them together.', adds:['fbs']},
  {title:'Beam Connector', desc:'Align the center of the beam connector with the center of the FBS block. Secure the connector by driving four (4) 3" deck screws through the connector into the block.', adds:['bmc'],
    warning:{text:"FBS Block is slightly shorter than the FBL Block", img:'w2'}},
  {view:{focus:'movers',dir:[-0.55,0.3,0.78],margin:0.75},   // look along the beam from the end the connector goes into
   title:'Connector End Beams', desc:'Identify the support beams and locate the correct openings for the beam connectors. Take the beam connector assembly and position it into the opening on the bottom of the beam. Secure the connector to one beam using four (4) 3" deck screws.', adds:['bmc','fbs'],
    warning:{text:"Make sure the two beams are pulled tight together at the top before fully tightening the screws. There should be no gap where the beams meet.", img:'w3'}},
  {view:{dir:[-0.9,0.26,0.34],margin:0,pad:0.5},   // look down the length of the incoming beam
   title:'Connecting the Beams', desc:'Attach the second beam by securing the other side of the connector using four (4) 3" deck screws.', adds:['bm8']},
  {view:{dir:[-0.5,0.55,0.67],margin:0,pad:0.9},
   title:'Attaching the FBL Blocks', desc:'Insert the FBL posts (also referred to as a 4 x 4 block) into the square slots on your beam. There should be 6 slots. Once the posts are inserted into the slots, secure the post by driving two 3" deck screws on each side of the beam into the post.', adds:['fbl','scr3'],
    warning:{text:"FBL Block is slightly longer than the FBS Block", img:'w5'}},
  {view:{dir:[-0.5,0.55,0.67],margin:0,pad:0.9},
   title:'Footing Blocks', desc:"With the beams still upside down, insert the tuff blocks on all the posts (FBL & FBS). You should have 3 TuffBlocks per beam. Once the TuffBlocks are in position, carefully flip the beams over so they're now standing upright on the TuffBlocks. Use your ground layout as a guide and place the beams roughly where your deck will be built.", adds:['ftb']},
  {view:{focus:'movers',dir:[0.6,0.3,-0.74],margin:0,pad:0.62},
   title:'Assemble Right & Left Joists', desc:'Start by placing the left joist and the right end joist on one side of the structure. Each joist has a lip facing inward, make sure both lips are on the inside when positioning.', adds:['jtl8','jtr8','scrb'],
    warning:{text:"Make sure to close the gap between the joists in the centers. If there’s a small gap where the joists meet in the center, you can gently push the end beams closer together to tighten the connection and ensure a flush fit."}},
  {view:{dir:[-0.62,0.42,-0.66],margin:0,pad:0.8},   // whole frame, the joist pair in the foreground
   title:'Install Connectors', desc:'Place the picture frame box connector between the left joist and right joist so it rests on the inner lip of both joists. Secure the connector by driving 3" deck screws through the side of each joist into the connector. Install the first screw 1/2" from the edge, then install additional screws every 16.', adds:['pfbc8'],
    warning:{img:['w8a','w8b']}},
  {title:'Assemble Right & Left Joists', desc:'You should install a total of 6 left end joists and 6 right end joists across the structure.', adds:['jtl8','jtr8','jtl6','jtr6']},
  {title:'Install Connectors', desc:'Secure the connector by driving 3" deck screws through the side of each joist into the connector. Repeat this process until all picture frame box connectors are installed.', adds:['pfbc8','pfbc6']},
  {title:'Lay Joists', desc:T_JOISTS, adds:['jt8'],
    warning:{text:"Make sure to close the gap between the joists in the centers. If there’s a small gap where the joists meet in the center, you can gently push the end beams closer together to tighten the connection and ensure a flush fit."}},
  {title:'Lay Joists', desc:T_JOISTS, adds:['jt6','jt8']},
  {title:'Attach Rim Joists', desc:"Each rim joist runs from the edge of the deck to the center beam, and then another piece continues from the center to the far side, creating a full outer frame enclosure. For a 12x12 deck, you'll install a total of 4 rim joists (2 per side). Secure each rim joist by driving two 3\" screws through the rim joist into every joist behind it.", adds:['rj8','rj6'],
    warning:{text:"Make sure the joists sit flush with the top of the rim joist before screwing. Adjust as needed, they’re still loose at this stage.", img:'w13'}},
  {view:{pos:[-3.60,2.10,-4.29],target:[-4.29,0.75,-5.49]},
   title:'Fasten joists to brackets', desc:'Each joist has pre-mounted metal L-brackets on both sides, attached to the beam. Use 1.5" screws to drive 4 screws per bracket into the joist on both sides across the entire platform.', adds:['scrb'],
    warning:{text:"Make sure the joists are sitting into the beam notch completely and level to one another before screwing.", img:'w14'}},
  {title:'Picture Frame', desc:T_PF, adds:['pf8'],
    warning:{text:"Do not screw anything in yet, just set them in place for now.", img:'w15'}},
  {title:'Picture Frame', desc:T_PF, adds:['pf6','pf8']},
  {title:'Divider Boards', desc:T_PF, adds:['dvd8','dvd6']},
  {title:'Deck Boards', desc:"Lay all remaining deck boards between the two picture frame rows. Adjust as needed to ensure the layout is clean and even. It's wood, so minor variation is normal. Move boards slightly to line things up before securing. Once you're satisfied with the layout, begin screwing everything down", adds:['db8','db6'],
    warning:{img:'w18'}},
  {title:'Frame boards (composite)', desc:'Place the picture frame boards along the outer perimeter of the deck, positioning them on top of the picture frame box connectors installed earlier. Align the boards to form a clean and continuous border around the deck frame. Secure the boards with the first screw placed 1/2" from the edge, then install additional screws every 16".', adds:['cpf8']},
  {title:'Divider boards (composite)', desc:'Align the boards to form a clean and continuous border around the deck frame. Secure the boards with the first screw placed 1/2" from the edge, then install additional screws every 16"', adds:['cdvd8','cdvd6']},
  {title:'Install the UP/8JT, UP/6JT', desc:'Ensure the board is correctly oriented. Secure the board to the supporting structure', adds:['cjtup8','cjtup6']},
  {title:'Attach the DOWN/8JT, DOWN/6JT', desc:'Align the board with the adjacent boards. Align the mounting points with the supporting structure.', adds:['cjtdw8','cjtdw6']},
  {title:'Repeat on the other side', desc:'Check that the boards is properly aligned and securely attached', adds:['cjtup8','cjtup6','cjtdw8','cjtdw6']},
  {title:'Install the side boards', desc:'Position the UP/8RJ and DOWN/8RJ along the outer edges of the deck frame, aligning them with the end boards. Ensure each side board runs continuously along the corresponding side, forming the outer frame of the deck', adds:['crjup8','crjdw8']},
  {title:'Install the remaining boards', desc:'Check that the boards are properly aligned and securely attached', adds:['crjup6','crjdw6']},
  {title:'Repeat on the opposite side', desc:'Position the boards in the designated locations', adds:['crjup8','crjdw8','crjup6','crjdw6']},
  {title:'Deck Boards (composite)', desc:'Install the deck boards. Secure them using the clips.', adds:['clip','ppscr','cdb6'],
   view:{pos:[4.80,4.30,1.03],target:[3.51,1.10,5.40]}},
  {title:'Deck Boards (composite)', desc:'Install the remaining deck boards between the picture frame boards until the deck surface is fully covered. Adjust the boards as needed to ensure a clean, straight, and evenly spaced layout. Minor variations are normal. Shift the boards slightly to maintain consistent gaps. Secure them using the clips.', adds:['cdb8','cdb6']},
];
const N = STEPS.length;
const PART = Object.fromEntries(PARTS.map(p=>[p.id,p]));

/* =====================================================================
   ICONS (Lucide-style line icons)
   ===================================================================== */
const ICONS = {
  back:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  prev:'<path d="m15 18-6-6 6-6"/>',
  next:'<path d="m9 18 6-6-6-6"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  chev:'<path d="m18 15-6-6-6 6"/>',
  full:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  unfull:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
  replay:'<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  list:'<path d="M3 12h.01"/><path d="M3 18h.01"/><path d="M3 6h.01"/><path d="M8 12h13"/><path d="M8 18h13"/><path d="M8 6h13"/>',
  box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  puzzle:'<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>',
  scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M8 7v10"/><path d="M12 7v10"/><path d="M17 7v10"/>',
  image:'<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
};
const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
root.querySelectorAll('[data-icon]').forEach(el=>{ el.innerHTML = svg(el.dataset.icon); });
const $ = id => root.getElementById(id);

/* =====================================================================
   THREE — renderer, camera, lights
   ===================================================================== */
const widget = $('widget'), canvas = $('gl');
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, alpha:true, stencil:true});
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const MAX_ANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 16/7, 0.02, 300);
const DEFAULT_DIR = new THREE.Vector3(0.72, 0.52, 0.88).normalize();
camera.position.copy(DEFAULT_DIR).multiplyScalar(34);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.dampingFactor = 0.08;
controls.enablePan = true; controls.screenSpacePanning = true;   // right-drag / two-finger drag
controls.zoomToCursor = true;                                    // zoom in on whatever is under the pointer
controls.minDistance = 0.12; controls.maxDistance = 70;          // close enough to inspect a screw head
controls.zoomSpeed = Math.min(12, Math.max(1, Number(CFG.zoom) || 6));
// Trackpad pinch arrives as many tiny ctrl+wheel events (deltaY ~1-10, vs ~100 for a mouse notch), and
// OrbitControls r160 scales zoom by |deltaY|/100, so pinching felt very slow. Re-send pinch events amplified.
{ const PINCH = Math.max(1, Number(CFG.pinch) || 12);
  const reWheel = (dy, src) => { const ev = new WheelEvent('wheel', { deltaY: dy, deltaMode: 0, clientX: src.clientX, clientY: src.clientY, bubbles: true, cancelable: true }); ev.__deck3d = true; canvas.dispatchEvent(ev); };
  canvas.addEventListener('wheel', e => {
    if (e.__deck3d || !e.ctrlKey) return;            // only trackpad pinch (and ctrl+wheel)
    e.preventDefault(); e.stopImmediatePropagation(); // keep the browser from zooming the page
    const px = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    reWheel(Math.max(-400, Math.min(400, px * PINCH)), e);
  }, { capture: true, passive: false });
  // Safari (macOS) reports trackpad pinch as gesture events instead of ctrl+wheel
  let gScale = 1, gPt = null;
  canvas.addEventListener('gesturestart', e => { e.preventDefault(); gScale = 1; gPt = { clientX: e.clientX, clientY: e.clientY }; }, { passive: false });
  canvas.addEventListener('gesturechange', e => { e.preventDefault(); const d = (gScale - e.scale) * 100 * PINCH; gScale = e.scale; if (d) reWheel(Math.max(-400, Math.min(400, d)), gPt || e); }, { passive: false });
  canvas.addEventListener('gestureend', e => e.preventDefault(), { passive: false });
}
controls.autoRotateSpeed = 0.7;
controls.target.set(0, 0.7, 0);

renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
const ENV = (()=>{ const es=new THREE.Scene(), c=document.createElement('canvas'); c.width=16; c.height=256;
  const x=c.getContext('2d'), g=x.createLinearGradient(0,0,0,256); g.addColorStop(0,'#dfe6ee'); g.addColorStop(.45,'#ffffff'); g.addColorStop(.6,'#c9c9cc'); g.addColorStop(1,'#77777b'); x.fillStyle=g; x.fillRect(0,0,16,256);
  const sky=new THREE.CanvasTexture(c); sky.colorSpace=THREE.SRGBColorSpace;
  es.add(new THREE.Mesh(new THREE.SphereGeometry(50,24,16),new THREE.MeshBasicMaterial({map:sky,side:THREE.BackSide})));
  const soft=new THREE.Mesh(new THREE.BoxGeometry(18,10,1),new THREE.MeshBasicMaterial({color:0xffffff})); soft.position.set(22,26,18); soft.lookAt(0,0,0); es.add(soft);
  const pm=new THREE.PMREMGenerator(renderer), t=pm.fromScene(es,0.03).texture; pm.dispose(); return t; })();
scene.environment = ENV;
scene.add(new THREE.HemisphereLight(0xffffff, 0xc4c4c8, 0.6));
const sun = new THREE.DirectionalLight(0xfff1dc, 2.7);
sun.position.set(9, 16, 7);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {left:-13, right:13, top:13, bottom:-13, near:1, far:50});
sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.02;
scene.add(sun);
{ const under=new THREE.DirectionalLight(0xffffff,1.1); under.position.set(-4,-10,-6); scene.add(under); } // fill light so the underside reads clearly
// no ground or backdrop surface: the deck floats in a clean studio space


/* =====================================================================
   PROCEDURAL TEXTURES
   ===================================================================== */
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
// dots: array of u positions (0..1) where a pair of screw heads is drawn; aspect = (length / width) of the face
// Same wood and composite recipe as the A-DIY 3D scroll site: pale board with long curved grain, knots and flecks,
// tinted to the brand's honey wood (#e2b672) or Amazon Grey (#8f949c). Each texture gets a slight tone shift so boards differ.
const FINISH={ wood:'#e2b672', comp:'#8f949c' };
const WOOD_IMG=await Promise.all(CFG.wood.map(src=>new Promise((ok,no)=>{ const i=new Image(); i.crossOrigin='anonymous'; i.decoding='async'; i.onload=()=>ok(i); i.onerror=no; i.src=src; })));
function grainTexture({seed=1,composite=false}={}){
  const w=2048,h=256,c=document.createElement('canvas'); c.width=w; c.height=h;
  const x=c.getContext('2d'), r=rng(seed*7919+13);
  if(!composite){
    // Real wood: patches cut from A-DIY's own customer deck photo. Each board takes a different window of a patch, flipped at random, so boards differ.
    const img=WOOD_IMG[(r()*WOOD_IMG.length)|0], win=0.62+r()*0.3, sx=r()*(1-win)*img.width, fx=r()<.5, fy=r()<.5;
    x.save(); x.translate(fx?w:0,fy?h:0); x.scale(fx?-1:1,fy?-1:1); x.drawImage(img,sx,0,img.width*win,img.height,0,0,w,h); x.restore();
    x.fillStyle=`rgba(255,236,180,${r()*.1})`; x.fillRect(0,0,w,h);   // slight board-to-board tone difference
  } else {
    x.fillStyle='#e6e6e6'; x.fillRect(0,0,w,h);
    for(let i=0;i<6;i++){ x.fillStyle=`rgba(30,30,36,${.04+r()*.06})`; x.fillRect(0,r()*h,w,8+r()*26); }
    for(let i=0;i<460;i++){ const y=r()*h,a=(r()-.5)*5; x.strokeStyle=r()<.5?`rgba(35,35,42,${.03+r()*.1})`:`rgba(255,255,255,${.05+r()*.14})`; x.lineWidth=.5+r()*1.6; x.beginPath(); x.moveTo(0,y); x.bezierCurveTo(w*.33,y+a,w*.66,y-a,w,y); x.stroke(); }
  }
  if(composite){ const tint=new THREE.Color(FINISH.comp).offsetHSL(0,(r()-.5)*.05,(r()-.5)*.03); x.globalCompositeOperation='multiply'; x.fillStyle=tint.getStyle(); x.fillRect(0,0,w,h); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=MAX_ANISO; return t;
}
const std = (o)=>{ const m=new THREE.MeshStandardMaterial(Object.assign({roughness:0.6,metalness:0},o));
  if(m.map&&m.map.image.width>=512){ m.bumpMap=m.map; m.bumpScale=0.05; }   // the grain catches the light
  return m; };
const WOOD = [0,1,2].map(i=>std({map:grainTexture({seed:11+i*7, base:[[150,123,96],[141,115,89],[156,129,101]][i]})}));
const POST = std({map:grainTexture({seed:51,w:128,h:128,base:[136,110,85]})});
const CONN = std({map:grainTexture({seed:61,base:[152,126,99]})});
const TUFF = std({color:0x1d1e21, roughness:0.4, envMapIntensity:1.15});   // moulded black plastic
const METAL = std({color:0xb4c0d2, roughness:0.3, metalness:0.85, envMapIntensity:1.3});   // galvanised steel
const COMP = [1,2].map(i=>std({map:grainTexture({seed:80+i, base:i===1?[64,65,71]:[58,59,65], composite:true}), roughness:0.72}));
const woodSurfaceMats = []; // fade out when the composite build starts

/* =====================================================================
   DECK GEOMETRY  (1 unit = 1 ft, Y up; beams along X, joists along Z)
   ===================================================================== */
const deckRoot = new THREE.Group(); scene.add(deckRoot);
const parts = [];       // every Object3D that is one "part"
const lines = [];       // the three beam-line groups (flipped upside-down during steps 3-5)
const DECK_FT = 12;        // deck is DECK_FT x DECK_FT — every position below is derived from this
const HALF = DECK_FT/2;
// post = underside of the footing posts (they sit in the Tuff Blocks); beams are 4x6 (0.36 wide x 0.46 tall), joists 2x8
const G = { post:0.12, beamH:0.46, beamW:0.36, frameH:0.604, boardT:0.083 };
// channel on the bottom of each beam end: the 20" connector lies in it, half on each beam, flush with the beam
const NOTCH = { L:0.8335, D:0.21, W:0.276, H:0.21 };   // D = channel depth, H = connector thickness (it sits flush)
G.beamB = G.post + 0.29 + (NOTCH.H-NOTCH.D);   // underside of the beams (short block + any part of the connector outside the channel)
G.beamTop = G.beamB + G.beamH;
G.beamY = G.beamB + G.beamH/2;
const SEAT = 0.09;                              // the joist ends sit this deep into the notches in the beam tops
const BRK = { h:0.11, d:0.2, leg:0.14, t:0.016, off:0.075 };   // L-bracket: upright height, depth along the beam width, foot length, thickness, distance from joist centre
G.frameB= G.beamTop - SEAT;                     // underside of the joists
G.top   = G.frameB + G.frameH;                  // top of the joists = underside of the decking
G.frameY= G.frameB + G.frameH/2;
G.flipH = G.beamTop + BRK.h;                    // height of a beam line when it lies upside down on its bracket tips
const RIM = 0.125;                               // rim joist thickness
const OVER = 0.2;                                // joists overhang the outer beams by this much
const BZ = HALF - RIM - OVER - G.beamW/2;       // z of the two outer beam lines
G.surfY  = G.top + G.boardT/2;
const DIV_X = 0;        // the divider board runs edge to edge down the exact centre, with equal deck boards either side (the beams join under it)
const SEAM_Z = 0;       // the middle beam line sits in the exact centre; the joists from each side meet over it

function box(L,H,W,mat,plain=false){ // timber gets slightly eased edges so it catches the light like milled lumber
  const eased=!plain&&!Array.isArray(mat)&&mat.map&&Math.min(L,H,W)>=0.05;
  const m=new THREE.Mesh(eased?new RoundedBoxGeometry(L,H,W,2,0.012):new THREE.BoxGeometry(L,H,W),mat); m.castShadow=true; m.receiveShadow=true; return m; }
function addPart(obj,o){
  const {parent, ...data} = o;
  obj.userData = Object.assign({count:true}, obj.userData, data, {home:obj.position.clone()});
  (parent||deckRoot).add(obj); parts.push(obj); return obj;
}
const alongZ = o => { o.rotation.y = Math.PI/2; return o; };


/* ---- screws: full 3D screws (instanced). They hover over the part, then spin and drive in. ---- */
function screwTexture(base,dark){ const c=document.createElement('canvas'); c.width=c.height=64; const x=c.getContext('2d');
  x.fillStyle=base; x.fillRect(0,0,64,64);
  const g=x.createRadialGradient(26,24,2,32,32,34); g.addColorStop(0,'rgba(255,255,255,.45)'); g.addColorStop(1,'rgba(0,0,0,.28)'); x.fillStyle=g; x.fillRect(0,0,64,64);
  x.fillStyle=dark; x.beginPath(); for(let i=0;i<12;i++){ const a=i*Math.PI/6, r=i%2?7:15; x.lineTo(32+Math.cos(a)*r,32+Math.sin(a)*r); } x.closePath(); x.fill(); // star drive
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
const screwMat=(id,base,dark,color)=>{ const m=[std({color,roughness:0.45,metalness:0.6,side:THREE.DoubleSide}),std({map:screwTexture(base,dark),roughness:0.4,metalness:0.55})]; m.partId=id; return m; };
const SCREW={ tan:screwMat('scr3','#3d3833','#15130f',0x3a3531), steel:screwMat('scrb','#2e2e31','#0e0e10',0x2b2b2e), grey:screwMat('ppscr','#b9bdc4','#3c3f44',0xb0b4ba), clip:screwMat('clip','#232428','#232428',0x232428) };
const SCREW_LEN=0.25, SCREW_R=0.019;   // 3" long, head just under 1/2" so it reads clearly on the wood
const SCREW_GEO=(()=>{ // head stands 0.009 proud of the surface it is driven into; shaft runs down -Y
  const raw=[[0,-SCREW_LEN]]; for(let y=-SCREW_LEN+0.03;y<-0.07;y+=0.012){ raw.push([0.0052,y],[0.0092,y+0.006]); }   // threaded lower shaft
  raw.push([0.0062,-0.066],[0.0062,-0.012],[SCREW_R,0.006],[SCREW_R,0.009]);
  const pts=raw.map(p=>new THREE.Vector2(p[0],p[1]));
  const cap=new THREE.CircleGeometry(SCREW_R,14); cap.rotateX(-Math.PI/2); cap.translate(0,0.0091,0);
  return mergeGeometries([new THREE.LatheGeometry(pts,14),cap],true); })();
// clip: a raised centre block (the screw goes through its middle) on a wider, thinner base with a wing each side and a tongue at the front
SCREW.clip.geo=mergeGeometries([
  new THREE.BoxGeometry(0.12,0.045,0.1).translate(0,-0.0225,0),
  new THREE.BoxGeometry(0.2,0.018,0.075).translate(0,-0.041,-0.005),
  new THREE.BoxGeometry(0.07,0.018,0.04).translate(0,-0.041,0.065),
  new THREE.CylinderGeometry(0.02,0.02,0.004,12).translate(0,0.002,0)]);   // a clip is a small dark block that drops straight down, no spin
const screwOutlineMat=new THREE.MeshBasicMaterial({color:0xF0531C, side:THREE.BackSide});
const screwSets=[];
const AX={'y':[0,1,0],'-y':[0,-1,0],'x+':[1,0,0],'x-':[-1,0,0],'z+':[0,0,1],'z-':[0,0,-1]};
const _up=new THREE.Vector3(0,1,0), _d=new THREE.Object3D(), _sq=new THREE.Quaternion();
// list: [x, y, z, axis] — position of the head and the direction it faces; len scales the screw length
function screwSet(step,until,mat,list,parent,len=1){
  const geo=mat.geo||SCREW_GEO; if(mat.geo) len=1;   // clips have their own shape and are not stretched
  const im=new THREE.InstancedMesh(geo,mat.geo?mat[0]:mat,list.length), ol=new THREE.InstancedMesh(geo,screwOutlineMat,list.length);
  const base=list.map(p=>{ const n=new THREE.Vector3(...AX[p[3]]); return {p:new THREE.Vector3(p[0],p[1],p[2]),n,q:new THREE.Quaternion().setFromUnitVectors(_up,n)}; });
  im.userData={step,until,base,len,noSpin:!!mat.geo,partId:mat.partId,outline:ol,d:new Float32Array(list.length),spin:new Float32Array(list.length),hover:SCREW_LEN*len+0.1};
  ol.visible=false; ol.renderOrder=-1; im.frustumCulled=false; ol.frustumCulled=false;
  (parent||deckRoot).add(ol); (parent||deckRoot).add(im); screwSets.push(im); writeScrews(im,0); return im;
}
// write instance matrices from the current lift (d) and spin of every screw; t = outline thickness in world units
function writeScrews(im,t){
  const u=im.userData, ol=u.outline;
  u.base.forEach((b,i)=>{
    _d.position.copy(b.p).addScaledVector(b.n,u.d[i]); _d.quaternion.copy(b.q).multiply(_sq.setFromAxisAngle(_up,u.spin[i])); _d.scale.set(1,u.len,1); _d.updateMatrix(); im.setMatrixAt(i,_d.matrix);
    if(ol.visible){ const k=1+t/(u.noSpin?0.09:SCREW_R); _d.position.addScaledVector(b.n,-t*0.4); _d.scale.set(k,u.noSpin?1+t/0.03:u.len*(1+2*t/(SCREW_LEN*u.len)),k); _d.updateMatrix(); ol.setMatrixAt(i,_d.matrix); }
  });
  im.instanceMatrix.needsUpdate=true; if(ol.visible) ol.instanceMatrix.needsUpdate=true;
}
function restScrews(im){ im.userData.d.fill(0); im.userData.spin.fill(0); im.userData.outline.visible=false; writeScrews(im,0); }

// Tuff Block: base plate with chamfered corners and notched sides, tapered ribbed body, socket collar for the post
const TUFF_GEO=(()=>{ const a=0.5, c=0.17, n=0.115, d=0.075, sh=new THREE.Shape();   // half-size, corner chamfer, notch half-width, notch depth
  // square plate with chamfered corners and a square notch in the middle of each side
  const P=[[-a+c,-a],[-n,-a],[-n,-a+d],[n,-a+d],[n,-a],[a-c,-a],[a,-a+c],[a,-n],[a-d,-n],[a-d,n],[a,n],[a,a-c],
           [a-c,a],[n,a],[n,a-d],[-n,a-d],[-n,a],[-a+c,a],[-a,a-c],[-a,n],[-a+d,n],[-a+d,-n],[-a,-n],[-a,-a+c]];
  P.forEach((q,k)=>k?sh.lineTo(q[0],q[1]):sh.moveTo(q[0],q[1])); sh.closePath();
  const ni=g=>{ const n=g.index?g.toNonIndexed():g; n.clearGroups(); return n; };
  const plate=new THREE.ExtrudeGeometry(sh,{depth:0.03,bevelEnabled:true,bevelThickness:0.008,bevelSize:0.008,bevelSegments:2}); plate.rotateX(-Math.PI/2); plate.translate(0,0.008,0);
  const P_=[];   // everything above the plate, merged into one moulding
  const add=(g,x=0,y=0,z=0,ry=0)=>{ if(ry) g.rotateY(ry); g.translate(x,y,z); P_.push(ni(g)); };
  add(new THREE.CylinderGeometry(0.37,0.46,0.07,8),0,0.08,0,Math.PI/8);        // stepped skirt
  add(new THREE.CylinderGeometry(0.255,0.33,0.2,8),0,0.215,0,Math.PI/8);       // tapered pedestal
  { const tri=new THREE.Shape(); tri.moveTo(0,0); tri.lineTo(0.19,0); tri.lineTo(0,0.22); tri.closePath();   // gusset ribs between plate and pedestal
    for(let k=0;k<8;k++){ const g=new THREE.ExtrudeGeometry(tri,{depth:0.026,bevelEnabled:false}); g.translate(0.25,0.045,-0.013); add(g,0,0,0,k*Math.PI/4+Math.PI/8); } }
  for(let k=0;k<4;k++){ add(new THREE.BoxGeometry(0.37,0.1,0.034),0,0.365,0.168,k*Math.PI/2);            // square socket walls for the 4x4 post
    [-1,1].forEach(sd=>add(new THREE.BoxGeometry(0.028,0.075,0.13),sd*0.085,0.352,0.25,k*Math.PI/2)); }    // cross-channel cheeks for 2x lumber
  add(new THREE.BoxGeometry(0.3,0.02,0.3),0,0.315,0);                                                      // socket floor
  return {plate,upper:mergeGeometries(P_)}; })();
function tuffBlock(){ const g=new THREE.Group();
  [TUFF_GEO.plate,TUFF_GEO.upper].forEach(geo=>{ const m=new THREE.Mesh(geo,TUFF); m.castShadow=m.receiveShadow=true; g.add(m); }); return g; }
function buildDeck(){
  const PX=BZ;   // the end footings sit the same distance from the centre along the beams as the outer beam lines do across them, so all nine form an even grid
  const JX = [-4,-3,-2,-1,1,2,3,4].map(k=>DIV_X+Math.sign(k)*(0.2625+(HALF-0.975)/5*Math.abs(k)));   // regular joists: four evenly spaced each side of the centre
  // beam with the connector opening cut into the bottom of the end that meets the other beam (end = +1 or -1 along X)
  const SLOT=std({color:0x2a2118,roughness:1}), HEX=std({color:0x1b1b1d,roughness:0.5,metalness:0.4});
  const HEXGEO=new THREE.CylinderGeometry(0.013,0.013,0.012,6);
  const BRKGEO=(()=>{ const rr=(u0,u1,v0,v1,r,holes)=>{ const s=new THREE.Shape(); s.moveTo(u0,v0); s.lineTo(u1-r,v0); s.quadraticCurveTo(u1,v0,u1,v0+r); s.lineTo(u1,v1-r); s.quadraticCurveTo(u1,v1,u1-r,v1); s.lineTo(u0,v1); s.closePath();
      holes.forEach(h=>{ const p=new THREE.Path(); p.absarc(h[0],h[1],0.011,0,Math.PI*2,true); s.holes.push(p); }); return new THREE.ExtrudeGeometry(s,{depth:BRK.t,bevelEnabled:false,curveSegments:6}); };
    const foot=rr(0,BRK.leg,-BRK.d/2,BRK.d/2,0.035,[]); foot.rotateX(-Math.PI/2);                                   // lies on the beam, outer corners rounded
    const up=rr(0,BRK.h,-BRK.d/2,BRK.d/2,0.03,[[0.03,-0.06],[0.03,0.06],[0.078,0]]); up.rotateZ(Math.PI/2); up.rotateY(Math.PI/2); up.translate(-BRK.t/2,0,0);   // stands against the joist, three screw holes
    return {foot,up}; })();
  const FR=HALF-0.125, BXE=HALF-0.45, JO=HALF-0.1875, JI=HALF-0.7125;   // frame outer face, end-joist pair centre, outer and inner end-joist lines
  const NX=[-JO,-JI,...JX.slice(0,4),DIV_X-0.2625,DIV_X+0.2625,...JX.slice(4),JI,JO];   // every joist line crosses the beams here
  const BEAMX=HALF-0.26;   // the beams stop at the inner face of the outermost joists, which form the plain, full-height sides of the deck
  // every joist sits between a pair of brackets; only the outer bracket of the outermost joist is left off (no room on the beam end)
  const hasBracket=(x,side)=>Math.abs(x+side*BRK.off)<=BEAMX-0.02;
  // cx = world x of the beam centre; end = which end meets the other beam; postX = world x of the long footing post
  const beam=(cx,L,end,mat,postX)=>{ const g=new THREE.Group(), W=G.beamW, H=G.beamH, wall=(W-NOTCH.W)/2;
    // the top SEAT of the beam is cut away at every joist line: a real notch, between each bracket pair, that the joist drops into
    const Hb=H-SEAT, NWD=2*BRK.off-BRK.t;
    const a=box(L-NOTCH.L,Hb,W,mat,true); a.position.set(-end*NOTCH.L/2,-SEAT/2,0);
    const b=box(NOTCH.L,Hb-NOTCH.D,W,mat,true); b.position.set(end*(L-NOTCH.L)/2,NOTCH.D/2-SEAT/2,0); g.add(a,b);
    { const cuts=NX.map(x=>x-cx).filter(c=>Math.abs(c)<L/2-NWD).sort((p,q)=>p-q); let x0=-L/2;
      cuts.concat([L/2+NWD/2]).forEach(c=>{ const x1=c-NWD/2; if(x1-x0>0.005){ const t=box(x1-x0,SEAT,W,mat,true); t.position.set((x0+x1)/2,H/2-SEAT/2,0); g.add(t);
        const uv=t.geometry.attributes.uv, ps=t.geometry.attributes.position; const nr=t.geometry.attributes.normal; for(let k=0;k<uv.count;k++){ uv.setX(k,(ps.getX(k)+(x0+x1)/2+L/2)/L); if(Math.abs(nr.getY(k))<0.5&&Math.abs(nr.getX(k))<0.5) uv.setY(k,0.86+0.14*uv.getY(k)); }   // grain runs continuously along the whole beam
      } x0=c+NWD/2; }); }
    [-1,1].forEach(sd=>{ const w=box(NOTCH.L,NOTCH.D,wall,mat); w.position.set(end*(L-NOTCH.L)/2,-(H-NOTCH.D)/2,sd*(W-wall)/2); g.add(w); });   // channel walls
    const slot=new THREE.Mesh(new THREE.PlaneGeometry(0.31,0.31),SLOT); slot.rotation.x=Math.PI/2; slot.position.set(postX-cx,-H/2-0.0015,0); g.add(slot);   // square post slot
    // pre-mounted L-brackets on top of the beam: a pair at every joist line, each foot held down by three hex screws
    const heads=[];
    NX.filter(x=>Math.abs(x-cx)<L/2).forEach(x=>[-1,1].forEach(side=>{ if(!hasBracket(x,side)) return; const c=x-cx;
      const up=new THREE.Mesh(BRKGEO.up,METAL); up.position.set(c+side*BRK.off,H/2,0);
      const foot=new THREE.Mesh(BRKGEO.foot,METAL); foot.position.set(c+side*BRK.off,H/2,0); if(side<0) foot.rotation.y=Math.PI;
      up.castShadow=foot.castShadow=true; g.add(up,foot);
      [[0.045,-0.06],[0.045,0.06],[0.1,0]].forEach(d=>heads.push([c+side*(BRK.off+d[0]),H/2+BRK.t+0.006,d[1]])); }));
    const im=new THREE.InstancedMesh(HEXGEO,HEX,heads.length), o=new THREE.Object3D();
    heads.forEach((h,k)=>{ o.position.set(h[0],h[1],h[2]); o.updateMatrix(); im.setMatrixAt(k,o.matrix); }); im.frustumCulled=false; g.add(im);
    return g; };
  [-BZ, SEAM_Z, BZ].forEach((z,i)=>{
    const g=new THREE.Group(); g.position.z=z; deckRoot.add(g); lines.push(g);
    const first = i===0;
    let m;
    m=box(0.29,0.29,0.29,POST); m.position.set(DIV_X,G.post+0.145,0); addPart(m,{partId:'fbs',step:first?1:5,parent:g,still:!first,refly:first?3:0,reflyDir:[0,0.35,1]});
    m=box(1.667,NOTCH.H,0.27,CONN); m.position.set(DIV_X,G.beamB+NOTCH.D-NOTCH.H/2,0); addPart(m,{partId:'bmc',step:first?2:5,parent:g,still:!first,refly:first?3:0,reflyDir:[0,0.35,1]});
    m=beam((-BEAMX+DIV_X)/2,BEAMX+DIV_X,+1,WOOD[i%3],-PX); m.position.set((-BEAMX+DIV_X)/2,G.beamY,0); addPart(m,{partId:'bm8',step:first?4:5,parent:g,still:!first,fly:[-1,0,0]});   // step 4: the 8' beam slides in end-on to meet the connector
    m=beam((BEAMX+DIV_X)/2,BEAMX-DIV_X,-1,WOOD[(i+1)%3],PX); m.position.set((BEAMX+DIV_X)/2,G.beamY,0); addPart(m,{partId:'bm6',step:first?3:5,parent:g,still:true});   // step 3: the 6' beam just lies there, the connector assembly moves
    [-PX,PX].forEach(x=>{ m=box(0.29,0.46,0.29,POST); m.position.set(x,G.post+0.23,0); addPart(m,{partId:'fbl',step:5,parent:g}); });
    [-PX,DIV_X,PX].forEach(x=>{
      const t=tuffBlock();
      t.position.set(x,0,0); addPart(t,{partId:'ftb',step:6,parent:g});
    });
  });

  /* ---- joist spans: joists lie across the beams; sa / sb = how much of each end rests on a beam ---- */
  // sa / sb = length resting on a beam at each end, oa / ob = overhang past that beam
  const SPAN = { 8:{c:(SEAM_Z-HALF+RIM)/2, L:HALF+SEAM_Z-RIM, sa:G.beamW, oa:OVER, sb:G.beamW/2, ob:0}, 6:{c:(SEAM_Z+HALF-RIM)/2, L:HALF-SEAM_Z-RIM, sa:G.beamW/2, oa:0, sb:G.beamW, ob:OVER} };
  Object.values(SPAN).forEach(sp=>{ sp.off=((sp.sb+sp.ob)-(sp.sa+sp.oa))/2; sp.mc=sp.c-sp.off; sp.mL=sp.L-sp.sa-sp.sb-sp.oa-sp.ob; });   // the clear part between the beams
  const ENDZ = { 8:[-BZ,SEAM_Z-0.045], 6:[SEAM_Z+0.045,BZ] };   // where each joist end meets its brackets
  // a joist: full height between the beams, notched (SEAT) where each end sits on a beam; lip = inward ledge on end joists
  // joist profile (side view): deep flat-bottomed end block that drops into the beam notch and overhangs the beam,
  // a small relief notch right beside it, then the shallower run between the beams. lip = inward ledge on end joists
  const RISE=0.1, RELIEF={L:0.1, D:0.08};
  const joist=(len,mat,lip=0,plain=false)=>{ const sp=SPAN[len], g=new THREE.Group(), H=G.frameH, xa=sp.L/2-sp.sa-sp.oa, xb=-sp.L/2+sp.sb+sp.ob;
    if(plain){ g.add(box(sp.L,H,0.125,mat)); return alongZ(g); }   // side of the deck: one straight board, same height as the rim joists, no cut-outs
    const mid=box(xa-xb-2*RELIEF.L,H-RISE,0.125,mat); mid.position.set((xa+xb)/2,RISE/2,0); g.add(mid);
    [[sp.sa+sp.oa,1,xa],[sp.sb+sp.ob,-1,xb]].forEach(e=>{ const [len2,dir,edge]=e;
      const blk=box(len2,H,0.125,mat); blk.position.set(dir*(sp.L/2-len2/2),0,0);
      const rel=box(RELIEF.L,H-RISE-RELIEF.D,0.125,mat); rel.position.set(edge-dir*RELIEF.L/2,(RISE+RELIEF.D)/2,0); g.add(blk,rel); });
    if(lip){ const lh=0.27, lw=0.155, seg=(x0,x1)=>{ if(x1-x0<0.01) return; const l=box(x1-x0,lh,lw,mat); l.position.set((x0+x1)/2,-H/2+RISE+lh/2,lip*(0.0625+lw/2)); g.add(l); };
      seg(xb,xa); seg(xa+sp.sa,sp.L/2); seg(-sp.L/2,xb-sp.sb); }   // the ledge is cut away where the joist crosses a beam, to clear the brackets
    return alongZ(g); };

  /* ---- picture frame boxes: left joist + right joist (inward lips) + box connector ---- */
  // box connector: one solid plank that drops between the two end joists, rests on their ledges and finishes flush with their tops
  const connector=(L)=>alongZ(box(L,0.234,0.392,std({map:grainTexture({seed:63,w:1024,h:64,base:[158,131,103]})})));
  [-BXE, DIV_X, BXE].forEach((bx,bi)=>{
    [8,6].forEach(len=>{
      const s=SPAN[len], firstBox = bi===0 && len===8, side=[-0.3,1,0];   // step 7: the first two joists come in from beside the deck, one after the other
      let j=joist(len,WOOD[bi%3],+1,bi===0); j.position.set(bx-0.2625,G.frameY,s.c); addPart(j,Object.assign({partId:'jtl'+len,step:firstBox?7:9},firstBox?{fly:side,phase:0}:{}));
      j=joist(len,WOOD[(bi+1)%3],-1,bi===2); j.position.set(bx+0.2625,G.frameY,s.c); addPart(j,Object.assign({partId:'jtr'+len,step:firstBox?7:9},firstBox?{fly:side,phase:1}:{}));
      const c=connector(s.L-0.01); c.position.set(bx,G.frameB+0.37+0.117,s.c); addPart(c,{partId:'pfbc'+len,step:firstBox?8:10});
    });
  });

  /* ---- regular joists (2x8) ---- */
  JX.forEach((x,i)=>{
    [8,6].forEach(len=>{
      const j=joist(len,WOOD[(i+len)%3]); j.position.set(x,G.frameY,SPAN[len].c);
      addPart(j,{partId:'jt'+len,step:(len===8&&i===0)?11:12});
    });
  });

  /* ---- rim joists: across the joist ends at the front and back, 8' + 6' per side, sitting on the outer beams ---- */
  [-1,1].forEach((sg,i)=>{ const h=G.frameH, y=G.frameY, z=sg*(HALF-RIM/2);   // fixed to the outside of the beam and joist ends
    let r=box(FR+DIV_X,h,RIM,WOOD[i]); r.position.set((DIV_X-FR)/2,y,z); addPart(r,{partId:'rj8',step:13,fly:[0,0.5,sg*1.2]});
    r=box(FR-DIV_X,h,RIM,WOOD[i+1]); r.position.set((DIV_X+FR)/2,y,z); addPart(r,{partId:'rj6',step:13,fly:[0,0.5,sg*1.2]});
  });

  /* ---- decking: picture-frame border + one full-length divider + 31 rows of boards ---- */
  const BW=0.458, EDGE=FR, PFX=EDGE-BW/2;   // EDGE = outer face of the side frame boards: the decking stops flush with it
                     // border / divider board width
  const xa0=-EDGE+BW+0.01, xa1=DIV_X-BW/2-0.01;    // 8' boards
  const xb0=DIV_X+BW/2+0.01, xb1=EDGE-BW-0.01;     // 6' boards
  const ROWS=Math.round(2*HALF/0.4516), PITCH=(2*HALF)/ROWS, W=PITCH-0.022;
  const cross8=[-JI,...JX.slice(0,4),DIV_X-0.2625].map(x=>(x-xa0)/(xa1-xa0));
  const cross6=[DIV_X+0.2625,...JX.slice(4),JI].map(x=>(x-xb0)/(xb1-xb0));
  const every16=(L)=>{ const a=[]; for(let d=0.06;d<L-0.03;d+=1.333) a.push(d/L); a.push(1-0.06/L); return a; };

  function surfaceSet(kind){
    const comp = kind==='comp';
    const sideMat = comp ? COMP[1] : std({map:grainTexture({seed:25,base:[156,129,101]})});
    const topMat = (seed,dots,L,width)=>{ const m=std({map:grainTexture({w:1024,h:64,seed,dots,aspect:L/width,composite:comp,base:comp?[64,65,71]:[160,133,105]}), roughness:comp?0.72:0.82}); if(!comp) woodSurfaceMats.push(m); return m; };
    if(!comp) woodSurfaceMats.push(sideMat);
    const mats=(top)=>[sideMat,sideMat,top,sideMat,sideMat,sideMat];
    const tops={
      l8:[1,2].map(i=>topMat((comp?300:100)+i,null,7.99,BW)),
      l6:[1,2].map(i=>topMat((comp?320:120)+i,null,5.99,BW)),
      d8:[1,2,3].map(i=>topMat((comp?340:140)+i,null,xa1-xa0,W)),
      d6:[1,2,3].map(i=>topMat((comp?360:160)+i,null,xb1-xb0,W)),
    };
    const stepOf = comp ? {pfL:19,pfL6:19,pfR:19,div:20,d8:27,d6:28} : {pfL:15,pfL6:16,pfR:16,div:17,d8:18,d6:18};
    const until = comp ? undefined : BUILD.compositeFrom;
    const long=(x,len,id,step,k,count=true)=>{ const L=(len===8?HALF+SEAM_Z:HALF-SEAM_Z)-0.01, b=alongZ(box(L,G.boardT,BW,mats(tops['l'+len][k]))); b.position.set(x,G.surfY,len===8?(SEAM_Z-HALF)/2:(SEAM_Z+HALF)/2); addPart(b,{partId:id,step,until,count}); };
    // border boards (both sides) — the composite kit lists only the 8' frame board, so the 6' run is not counted on the chip
    long(-PFX,8,comp?'cpf8':'pf8',stepOf.pfL,0); long(-PFX,6,comp?'cpf8':'pf6',stepOf.pfL6,1,!comp);
    long( PFX,8,comp?'cpf8':'pf8',stepOf.pfR,1); long( PFX,6,comp?'cpf8':'pf6',stepOf.pfR,0,!comp);
    // divider, edge to edge
    long(DIV_X,8,comp?'cdvd8':'dvd8',stepOf.div,1); long(DIV_X,6,comp?'cdvd6':'dvd6',stepOf.div,0);
    // deck boards
    for(let r=0;r<ROWS;r++){
      const z=-HALF+PITCH*(r+0.5);
      let b=box(xa1-xa0,G.boardT,W,mats(tops.d8[r%3])); b.position.set((xa0+xa1)/2,G.surfY,z); addPart(b,{partId:comp?'cdb8':'db8',step:comp?28:stepOf.d8,until});
      b=box(xb1-xb0,G.boardT,W,mats(tops.d6[(r+1)%3])); b.position.set((xb0+xb1)/2,G.surfY,z); addPart(b,{partId:comp?'cdb6':'db6',step:comp?(r>=ROWS-3?27:28):stepOf.d6,until,phase:comp&&r>=ROWS-3?2*(ROWS-1-r):0});   // composite: step 27 lays the first three boards one at a time, step 28 the rest
    }
  }
  surfaceSet('wood');
  surfaceSet('comp');

  /* ---- screws ---- */
  const zs=(a,b)=>{ const o=[]; for(let z=a+0.06;z<b-0.05;z+=1.333) o.push(z); o.push(b-0.06); return o; };
  const topY=G.top+G.boardT-0.003, P=[];
  // deck boards: a pair at each end of the board, one screw at every joist in between
  const X8=[-JI,...JX.slice(0,4),DIV_X-0.2625], X6=[DIV_X+0.2625,...JX.slice(4),JI];
  for(let r=0;r<ROWS;r++){ const z=-HALF+PITCH*(r+0.5);
    [X8,X6].forEach(xs=>xs.forEach((x,i)=>{ const end=i===0||i===xs.length-1;
      if(end) [-1,1].forEach(sd=>P.push([x,topY,z+sd*W*0.27,'y'])); else P.push([x,topY,z+((i+r)%2?1:-1)*W*0.2,'y']); })); }
  screwSet(18,BUILD.compositeFrom,SCREW.tan,P);
  // composite deck boards are held by hidden clips: one at each joist, in every second gap between boards
  { const rest=[], y=G.top+0.05;
    // step 27: each of the first three boards lands, then its three clips drop on the joists, then a Pro Plug screw goes through each clip
    for(let k=0;k<3;k++){ const z=-HALF+PITCH*(ROWS-1-k), at=JX.slice(4).map(x=>[x,y,z,'y']);
      screwSet(27,0,SCREW.clip,at,0,0.12).userData.phase=2*k; screwSet(27,0,SCREW.grey,at.map(a=>[a[0],y+0.006,a[2],'y']),0,0.5).userData.phase=2*k+1; }
    for(let r=0;r<ROWS-1;r+=2){ const z=-HALF+PITCH*(r+1); X8.forEach(x=>rest.push([x,y,z,'y'])); if(r<ROWS-5) X6.forEach(x=>rest.push([x,y,z,'y'])); }
    screwSet(28,0,SCREW.clip,rest,0,0.12); }
  // picture frame + divider boards: first screw near the edge, then every 16"
  const runZ=(x,list)=>{ const o=[]; list.forEach(z=>[-1,1].forEach(sd=>o.push([x+sd*BW*0.27,topY,z,'y']))); return o; };
  const run=(x)=>runZ(x,zs(-HALF,SEAM_Z).concat(zs(SEAM_Z,HALF)));
  screwSet(15,BUILD.compositeFrom,SCREW.tan,runZ(-PFX,zs(-HALF,SEAM_Z)),0,0.3); screwSet(16,BUILD.compositeFrom,SCREW.tan,runZ(-PFX,zs(SEAM_Z,HALF)).concat(run(PFX)),0,0.3); screwSet(17,BUILD.compositeFrom,SCREW.tan,run(DIV_X),0,0.3);
  screwSet(19,0,SCREW.grey,run(-PFX).concat(run(PFX)),0,0.3); screwSet(20,0,SCREW.grey,run(DIV_X),0,0.3);
  // rim joists: two screws through the rim into the end of every joist behind it
  { const o=[]; [-1,1].forEach(sg=>NX.forEach(x=>[0.08,0.3].forEach(dy=>o.push([x,G.beamTop+dy,sg*(HALF-0.003),sg>0?'z+':'z-'])))); screwSet(13,0,SCREW.tan,o,0,0.9); }
  // bracket screws: through the upright of each L-bracket into the side of the joist
  // every L-bracket takes three screws through its upright into the joist (two low, one high), matching the three on its foot.
  // At the middle beam the 8' and 6' joists share a bracket, so those three are driven with the 8' joist.
  const BSCR=[[0.03,-0.06],[0.03,0.06],[0.078,0]];
  const bscrews=(x,len)=>{ const o=[]; (len===8?[-BZ,SEAM_Z]:[BZ]).forEach(z=>[-1,1].filter(sd=>hasBracket(x,sd)).forEach(sd=>
      BSCR.forEach(d=>o.push([x+sd*(BRK.off+BRK.t/2+0.001),G.beamTop+d[0],z+d[1],sd>0?'x+':'x-'])))); return o; };
  { const rest=[]; [-BXE,DIV_X,BXE].forEach((bx,bi)=>[8,6].forEach(len=>[-1,1].forEach((lr,k)=>{ const x=bx+lr*0.2625;
      const first=bscrews(x,len,1);   // two screws through its bracket at each end   // edge boxes: only the inner joist has brackets, so it takes all four screws per end
      if(bi===0&&len===8){ if(first.length) screwSet(7,0,SCREW.steel,first,0,0.42).userData.phase=k; }   // each of the first two joists is fastened as soon as it lands
      else rest.push(...first); })));
    screwSet(9,0,SCREW.steel,rest,0,0.42);
    const o=[]; JX.forEach(x=>[8,6].forEach(len=>o.push(...bscrews(x,len,2)))); screwSet(14,0,SCREW.steel,o,0,0.42); }
  // picture frame boxes: screws through the side of each end joist into the connector
  { const a=[], b=[]; [-BXE,DIV_X,BXE].forEach((bx,bi)=>[8,6].forEach(len=>{ const sp=SPAN[len], t=(bi===0&&len===8)?a:b;
      zs(sp.c-sp.L/2,sp.c+sp.L/2).forEach(z=>[-1,1].forEach(sd=>t.push([bx+sd*0.322,G.frameB+0.49,z,sd>0?'x+':'x-']))); })); screwSet(8,0,SCREW.tan,a,0,0.6); screwSet(10,0,SCREW.tan,b,0,0.6); }
  // beam lines: connector -> block, connector -> beams, beam -> posts
  lines.forEach((g,i)=>{ const f=i===0;
    const s2=screwSet(f?2:5,0,SCREW.tan,[[-0.09,-0.07],[0.09,-0.07],[-0.09,0.07],[0.09,0.07]].map(d=>[DIV_X+d[0],G.beamB+NOTCH.D-0.004,d[1],'y']),g,1.2); if(f) s2.userData.refly=3; else s2.userData.still=true;
    const row=[[0.25,-0.045],[0.38,0.045],[0.51,-0.045],[0.64,0.045]];   // a staggered row of four beside the block
    screwSet(f?3:5,0,SCREW.tan,row.map(d=>[DIV_X+d[0],G.beamB+NOTCH.D-NOTCH.H+0.004,d[1],'-y']),g,1.25).userData.still=!f;   // 6' beam side
    screwSet(f?4:5,0,SCREW.tan,row.map(d=>[DIV_X-d[0],G.beamB+NOTCH.D-NOTCH.H+0.004,d[1],'-y']),g,1.25).userData.still=!f;   // 8' beam side
    [-1,1].forEach((sd,ph)=>{ screwSet(5,0,SCREW.tan,[-PX,PX].flatMap(x=>[-0.07,0.07].map(dx=>[x+dx,G.beamB+0.06,sd*(G.beamW/2-0.004),sd>0?'z+':'z-'])),g,0.45).userData.phase=ph; });   // one side of the beam, then the other
  });

  /* ---- composite fascia / skirt: UP board over DOWN board on all four sides ---- */
  const FT=0.06, yUp=G.frameB+0.454, yDn=G.frameB+0.147, FH=0.3;
  const FS={};   // Pro Plug screws through each skirt board, by step
  const fascia=(axis,sgn,len,up,id,step)=>{
    let L=(len===8?HALF+SEAM_Z:HALF-SEAM_Z)+0.06, c=len===8?(SEAM_Z-HALF-0.06)/2:(SEAM_Z+HALF+0.06)/2; const off=sgn*(HALF+FT/2);
    if(axis==='z'){ const e=HALF+0.06; L=len===8?e+DIV_X:e-DIV_X; c=len===8?(DIV_X-e)/2:(DIV_X+e)/2; }   // boards along the front and back meet under the divider
    { const n=len===8?14:10, y0=up?yUp:yDn, list=(FS[step]=FS[step]||[]);
      for(let k=0;k<n;k++){ const a=c-L/2+0.12+k*(L-0.24)/(n-1), y=y0+(k%2?0.07:-0.07);
        if(axis==='z') list.push([a,y,sgn*(HALF+FT-0.004),sgn>0?'z+':'z-']); else list.push([sgn*(HALF-0.125+FT-0.004),y,a,sgn>0?'x+':'x-']); } }
    const b=box(L,FH,FT,COMP[0]); b.position.y=up?yUp:yDn;
    if(axis==='z'){ b.position.x=c; b.position.z=off; addPart(b,{partId:id,step,fly:[0,0.25,sgn*1.5]}); }
    else { alongZ(b); b.position.z=c; b.position.x=sgn*(HALF-0.125+FT/2); addPart(b,{partId:id,step,fly:[sgn*1.5,0.25,0]}); }
  };
  fascia('x',-1,8,true,'cjtup8',21); fascia('x',-1,6,true,'cjtup6',21);
  fascia('x',-1,8,false,'cjtdw8',22); fascia('x',-1,6,false,'cjtdw6',22);
  [[8,true,'cjtup8'],[6,true,'cjtup6'],[8,false,'cjtdw8'],[6,false,'cjtdw6']].forEach(a=>fascia('x',1,a[0],a[1],a[2],23));
  fascia('z',-1,8,true,'crjup8',24); fascia('z',-1,8,false,'crjdw8',24);
  fascia('z',-1,6,true,'crjup6',25); fascia('z',-1,6,false,'crjdw6',25);
  [[8,true,'crjup8'],[8,false,'crjdw8'],[6,true,'crjup6'],[6,false,'crjdw6']].forEach(a=>fascia('z',1,a[0],a[1],a[2],26));
  Object.entries(FS).forEach(([step,list])=>screwSet(+step,0,SCREW.grey,list,0,0.5));
}
buildDeck();

/* ---- spirit level (shown on the build home screen) ---- */
const level = (()=>{ const g=new THREE.Group();
  const red=std({color:0xd3202a,roughness:0.45}), blk=std({color:0x17171a,roughness:0.6}), vial=std({color:0xd8f06a,roughness:0.2,emissive:0x5a6b10,emissiveIntensity:0.4});
  const body=box(2,0.19,0.075,red); body.position.y=0.095; g.add(body);
  [-1,1].forEach(s=>{ const c=box(0.1,0.2,0.085,blk); c.position.set(s*0.98,0.1,0); g.add(c); });
  const w=box(0.3,0.09,0.08,blk); w.position.y=0.15; g.add(w);
  const v=box(0.2,0.05,0.085,vial); v.position.y=0.155; g.add(v);
  [-0.62,0.62].forEach(x=>{ const w2=box(0.12,0.12,0.08,blk); w2.position.set(x,0.095,0); const v2=box(0.05,0.085,0.085,vial); v2.position.set(x,0.095,0); g.add(w2,v2); });
  g.visible=false; scene.add(g); return g; })();

/* =====================================================================
   STATE OF THE MODEL AT A GIVEN STEP
   ===================================================================== */
const isVisible = (p,n) => p.userData.step<=n && !(p.userData.until && (n>=p.userData.until || S.mat==='comp'));   // the composite build never lays the wood decking
function setLine(g,k,dy=0){ g.rotation.x=Math.PI*k; g.position.y=k*G.flipH+Math.sin(Math.PI*k)*1.3+dy; }
// steps 1-2: the footing block stands on the ground; steps 3-6: beams are upside down; step 7+: upright
const FLIP_STEP=7;   // beams are turned upright at the start of this step
function linePose(i,n){ if(n>=FLIP_STEP) return [0,0]; if(i===0&&n<=2) return [0,-G.post]; return [1,0]; }
function applyLines(n){ lines.forEach((g,i)=>{ const p=linePose(i,n); setLine(g,p[0],p[1]); }); }
function resetSurface(){ woodSurfaceMats.forEach(m=>{ m.opacity=1; if(m.transparent){ m.transparent=false; m.needsUpdate=true; } }); }
function setStatic(n){
  cancelStepAnim(); clearOutlines(); resetSurface();
  parts.forEach(p=>{ p.visible=isVisible(p,n); p.position.copy(p.userData.home); p.scale.setScalar(1); });
  hideTag();
  screwSets.forEach(g=>{ g.visible=isVisible(g,n); restScrews(g); });
  applyLines(n);
}
function placeLevel(n){
  level.visible=true; level.rotation.set(0,0,0);
  if(n<=2){ level.position.set(DIV_X,0,-BZ+0.6); }
  else if(n<FLIP_STEP){ level.position.set(3.6,G.beamH+BRK.h,-BZ); }
  else if(n===18||n>=28){ level.position.set(-3,G.top+G.boardT,SEAM_Z+0.4); level.rotation.y=0.45; }
  else { level.position.set(-3.4,G.top,SEAM_Z); }
}
function visibleBox(){
  deckRoot.updateMatrixWorld(true);
  const b=new THREE.Box3();
  parts.forEach(p=>{ if(p.visible) b.expandByObject(p); });
  return b;
}

/* =====================================================================
   TWEENS + CAMERA
   ===================================================================== */
const easeOutCubic=t=>1-Math.pow(1-t,3), easeInOutCubic=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const tweens=new Set();
function tween(dur,fn,o={}){ const t={t0:performance.now()+(o.delay||0)*1000,dur:dur*1000,fn,ease:o.ease||easeOutCubic,done:o.done}; tweens.add(t); return t; }
let camTween=null;
function flyCam(pos,target,dur){
  if(camTween) tweens.delete(camTween);
  if(!dur){ camera.position.copy(pos); controls.target.copy(target); return; }
  const p0=camera.position.clone(), t0=controls.target.clone();
  camTween=tween(dur,e=>{ camera.position.lerpVectors(p0,pos,e); controls.target.lerpVectors(t0,target,e); },{ease:easeInOutCubic});
}
controls.addEventListener('start',()=>{ orbiting=true; if(camTween){ tweens.delete(camTween); camTween=null; } });
controls.addEventListener('end',()=>{ orbiting=false; });
function frame(box,{dur=SPEED.camera,pad=1.2,reset=false,lift=0.1,margin=0,dir:want=null}={}){
  if(box.isEmpty()) return;
  const s=box.getBoundingSphere(new THREE.Sphere()), r=Math.max(s.radius,0.55)+margin;   // margin: fixed breathing room, matters most for small assemblies
  const v=camera.fov*Math.PI/180, h=2*Math.atan(Math.tan(v/2)*camera.aspect);
  const dist=THREE.MathUtils.clamp(r/Math.sin(Math.min(v,h)/2)*pad, 0.9, controls.maxDistance);
  let dir=camera.position.clone().sub(controls.target).normalize();
  if(reset||!isFinite(dir.x)||dir.lengthSq()<0.5) dir=DEFAULT_DIR.clone();
  if(want) dir=new THREE.Vector3(want[0],want[1],want[2]).normalize();
  const target=s.center.clone(); target.y-=r*lift;
  flyCam(target.clone().addScaledVector(dir,dist),target,dur);
}

/* =====================================================================
   ORANGE OUTLINE (inverted hull, kept ~2px wide on screen)
   ===================================================================== */
const outlineMat=new THREE.MeshBasicMaterial({color:0xF0531C, side:THREE.BackSide,
  stencilWrite:true, stencilRef:1, stencilFunc:THREE.NotEqualStencilFunc, stencilFail:THREE.KeepStencilOp, stencilZFail:THREE.KeepStencilOp, stencilZPass:THREE.KeepStencilOp});
// highlighted parts mark the pixels they cover, and the orange hull is only drawn outside those pixels,
// so parts that touch (connector + block) read as ONE outlined piece
const hiCache=new Map();
function hiMat(m){ if(Array.isArray(m)) return m.map(hiMat); let c=hiCache.get(m);
  if(!c){ c=m.clone(); c.stencilWrite=true; c.stencilRef=1; c.stencilFunc=THREE.AlwaysStencilFunc; c.stencilZPass=THREE.ReplaceStencilOp; hiCache.set(m,c); } return c; }
let outlines=[];
function addOutline(part){
  part.traverse(o=>{
    if(!o.isMesh||o.isInstancedMesh||o.userData.isOutline||o.geometry.type==='PlaneGeometry') return;
    if(!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    const m=new THREE.Mesh(o.geometry,outlineMat), bb=o.geometry.boundingBox.getSize(new THREE.Vector3());
    m.userData.isOutline=true; m.userData.size=[Math.max(bb.x,0.01),Math.max(bb.y,0.01),Math.max(bb.z,0.01)]; m.renderOrder=2;
    o.userData.baseMat=o.material; o.material=hiMat(o.material);
    o.add(m); outlines.push(m);
  });
}
// ---- infographics
function renderPhaseBar(){ $('pbar').innerHTML=BUILDS[S.mat].phases.map(p=>`<b style="flex:${p[2]-p[1]+1}"><i></i></b>`).join(''); }
function renderPhase(n){ const bars=$('pbar').querySelectorAll('i');
  BUILDS[S.mat].phases.forEach((p,k)=>{ bars[k].style.width=(THREE.MathUtils.clamp((n-p[1]+1)/(p[2]-p[1]+1),0,1)*100)+'%'; if(n>=p[1]&&n<=p[2]) $('pname').textContent=p[0]; }); }
const tagEl=$('tag'), tagAt=new THREE.Vector3(); let tagOn=false;
function hideTag(){ tagOn=false; tagEl.classList.remove('on'); }
function place(el,v,dx=0,dy=0){ _v.copy(v).project(camera); const ok=_v.z<1&&Math.abs(_v.x)<1.05&&Math.abs(_v.y)<1.05;
  el.style.visibility=ok?'visible':'hidden'; if(ok) el.style.transform=`translate(${((_v.x+1)/2*widget.clientWidth+dx).toFixed(1)}px,${((1-_v.y)/2*widget.clientHeight+dy).toFixed(1)}px)`; }
// size lines on the overview
const dims=new THREE.Group(); scene.add(dims); const dimPts=[new THREE.Vector3(0,0,HALF+0.9),new THREE.Vector3(HALF+0.9,0,0)];
{ const y=0.03, o=HALF+0.9, t=0.28, m=new THREE.LineBasicMaterial({color:0x5B4CDE});
  const seg=a=>dims.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(a.map(p=>new THREE.Vector3(p[0],y,p[1]))),m));
  seg([[-HALF,o],[HALF,o],[-HALF,o-t],[-HALF,o+t],[HALF,o-t],[HALF,o+t]]); seg([[o,-HALF],[o,HALF],[o-t,-HALF],[o+t,-HALF],[o-t,HALF],[o+t,HALF]]); }
function clearOutlines(){ outlines.forEach(m=>{ const o=m.parent; if(o){ o.material=o.userData.baseMat; o.remove(m); } }); outlines=[]; screwSets.forEach(g=>{ g.userData.outline.visible=false; }); }
function outlineT(g){ const b=g.userData.base[0]; _v.copy(b.p); g.parent.localToWorld(_v); return _v.distanceTo(camera.position)*2*Math.tan(camera.fov*Math.PI/360)/Math.max(1,canvas.clientHeight)*2; }
const _v=new THREE.Vector3();
function updateOutlines(){
  screwSets.forEach(g=>{ if(g.visible&&g.userData.outline.visible) writeScrews(g,outlineT(g)); });
  if(!outlines.length) return;
  const k=2*Math.tan(camera.fov*Math.PI/360)/Math.max(1,canvas.clientHeight)*2; // world units per 2px at distance 1
  outlines.forEach(m=>{ const t=m.getWorldPosition(_v).distanceTo(camera.position)*k, s=m.userData.size; m.scale.set(1+2*t/s[0],1+2*t/s[1],1+2*t/s[2]); });
}

/* =====================================================================
   STEP ANIMATION
   ===================================================================== */
// seconds — raise these to slow the build animation down
const SPEED={ loopPause:3, part:2.2, partGap:0.12, screwIn:1.1, drive:1.2, driveGap:0.16, flip:2.6, camera:1.1 };
const anim={playing:false,start:0,dur:1}; let stepTweens=[], loopAt=0, orbiting=false;
function cancelStepAnim(){ stepTweens.forEach(t=>tweens.delete(t)); stepTweens=[]; anim.playing=false; loopAt=0; setRing(0); }
const st=(...a)=>{ const t=tween(...a); stepTweens.push(t); return t; };
const _q=new THREE.Quaternion();
function playStep(n,{reframe=true}={}){
  setStatic(n);
  // frame the finished pose of this step
  const view=STEPS[n-1].view||{};
  if(reframe){ let bx=visibleBox();
    if(view.focus==='movers'){ bx=new THREE.Box3(); parts.forEach(p=>{ if(p.userData.refly===n||(p.userData.step===n&&!p.userData.still)) bx.expandByObject(p); }); }
    if(view.pos) flyCam(new THREE.Vector3(...view.pos),new THREE.Vector3(...view.target),SPEED.camera);
    else frame(bx,{pad:view.pad??1.02,lift:0.2,margin:view.margin??0.6,dir:view.dir}); }

  let t0=0;
  if(false){ // (unused now that wood and composite are separate builds) wood surface fades away before the composite boards arrive
    const old=parts.filter(p=>p.userData.until===n); old.forEach(p=>p.visible=true);
    woodSurfaceMats.forEach(m=>{ m.transparent=true; m.needsUpdate=true; });
    st(0.75,e=>woodSurfaceMats.forEach(m=>m.opacity=1-e),{ease:t=>t,done:()=>{ old.forEach(p=>p.visible=false); resetSurface(); }});
    t0=0.6;
  }
  const fresh=parts.filter(p=>p.userData.step===n&&!p.userData.still), again=parts.filter(p=>p.userData.refly===n);
  const movers=fresh.concat(again), drive=screwSets.filter(g=>g.userData.step===n&&!g.userData.still), ph=o=>o.userData.phase||0;
  movers.forEach(p=>{ p.visible=false; addOutline(p); });
  drive.forEach(g=>{ const u=g.userData; u.d.fill(u.hover+1.3); g.visible=false; u.outline.visible=false; });
  const carried=screwSets.filter(g=>g.userData.refly===n); carried.forEach(g=>g.visible=false);   // screws already in a part that is being re-positioned
  let total=t0, firstLanded=null;
  // one phase at a time: its parts move into place, then its screws come down, hover, spin and drive in — then the next phase starts
  [...new Set(movers.map(ph).concat(drive.map(ph)))].sort((a,b)=>a-b).forEach(k=>{
    const mv=movers.filter(p=>ph(p)===k), sets=drive.filter(g=>ph(g)===k);
    if(mv.length){ const gap=mv.length>20?0:Math.min(SPEED.partGap,1.6/mv.length);
      mv.forEach((p,i)=>{ const f=p.userData.refly===n?p.userData.reflyDir:p.userData.fly, dir=f?new THREE.Vector3(f[0],f[1],f[2]):new THREE.Vector3(0,1,0);   // default: straight down from above
        dir.normalize().multiplyScalar(1.5).applyQuaternion(_q.copy(p.parent.quaternion).invert());
        const home=p.userData.home;
        st(SPEED.part,e=>{ p.visible=true; p.position.copy(home).addScaledVector(dir,1-e); p.scale.setScalar(0.86+0.14*Math.min(1,e*5)); },{delay:total+i*gap,ease:easeInOutCubic}); });
      total+=(mv.length-1)*gap+SPEED.part; }
    if(firstLanded===null) firstLanded=total;
    if(sets.length){
      sets.forEach(g=>{ const u=g.userData;
        st(SPEED.screwIn,e=>{ g.visible=true; u.outline.visible=true; u.d.fill(u.hover+1.3*(1-e)); writeScrews(g,outlineT(g)); },{delay:total+0.3,ease:easeInOutCubic}); });
      const count=sets.reduce((a,g)=>a+g.count,0), lag=Math.min(SPEED.driveGap,1.6/count), D=SPEED.drive, wait=0.3+SPEED.screwIn+0.25, span=D+lag*(count-1); let k0=0;
      sets.forEach(g=>{ const u=g.userData, off=k0; k0+=g.count;
        st(span,e=>{ const t=e*span; for(let i=0;i<g.count;i++){ const q=easeInOutCubic(THREE.MathUtils.clamp((t-(off+i)*lag)/D,0,1)); u.d[i]=u.hover*(1-q); u.spin[i]=u.noSpin?0:-q*Math.PI*6; } writeScrews(g,outlineT(g)); },{delay:total+wait,ease:t=>t}); });
      total+=wait+span; }
  });
  if(carried.length) st(0.01,()=>carried.forEach(g=>g.visible=true),{delay:firstLanded??t0});
  if(movers.length){ const bb=new THREE.Box3(), keep=movers.map(p=>[p,p.position.clone(),p.visible]);
    movers.forEach(p=>{ p.position.copy(p.userData.home); p.visible=true; }); deckRoot.updateMatrixWorld(true); movers.slice(0,movers.length>6?1:movers.length).forEach(p=>bb.expandByObject(p));
    keep.forEach(k=>{ k[0].position.copy(k[1]); k[0].visible=k[2]; });
    bb.getCenter(tagAt); tagAt.y=bb.max.y;
    const a=stepAdds(n).find(a=>!['scr3','scrb','ppscr','clip'].includes(a.part.id))||stepAdds(n)[0];
    $('tagText').textContent=a.part.name+'  ×'+a.qty;
    st(0.01,()=>{ tagOn=true; tagEl.classList.add('on'); },{delay:(firstLanded??t0)+0.1}); }
  if(false){ const old=screwSets.filter(g=>g.userData.until===n); old.forEach(g=>g.visible=true); st(0.01,()=>old.forEach(g=>g.visible=false),{delay:0.4}); }
  anim.playing=true; anim.start=performance.now(); anim.dur=total*1000;
}
const ringP=$('ringP');
function setRing(p){ ringP.style.strokeDashoffset=(138.2*(1-p)).toFixed(1); }

/* =====================================================================
   THUMBNAILS (rendered once with the same renderer)
   ===================================================================== */
const thumbScene=new THREE.Scene();
thumbScene.environment=ENV;
thumbScene.add(new THREE.HemisphereLight(0xffffff,0x9a958c,0.8));
{ const l=new THREE.DirectionalLight(0xffffff,2); l.position.set(3,6,4); thumbScene.add(l); }
const thumbCam=new THREE.PerspectiveCamera(28,1,0.01,300);
function snap(obj,size,dir){
  const holder=new THREE.Group(); holder.add(obj); thumbScene.add(holder); holder.updateMatrixWorld(true);
  const b=new THREE.Box3(); obj.traverse(o=>{ if(o.isMesh&&o.visible) b.expandByObject(o); });
  const s=b.getBoundingSphere(new THREE.Sphere()), d=s.radius/Math.sin(14*Math.PI/180)*1.04;
  thumbCam.position.copy(s.center).addScaledVector(dir.clone().normalize(),d); thumbCam.lookAt(s.center);
  thumbCam.near=d/60; thumbCam.far=d*4; thumbCam.updateProjectionMatrix();
  renderer.setPixelRatio(1); renderer.setSize(size,size,false);
  renderer.render(thumbScene,thumbCam);
  const url=canvas.toDataURL('image/png');
  thumbScene.remove(holder); return url;
}
function screwModel(color,headColor){ const g=new THREE.Group(), m=std({color,roughness:0.45,metalness:0.5});
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,0.9,12),m); const tip=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.2,12),m); tip.rotation.x=Math.PI; tip.position.y=-0.55;
  const hd=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.05,0.09,16),std({color:headColor||color,roughness:0.4,metalness:0.5})); hd.position.y=0.48;
  for(let i=0;i<9;i++){ const r=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.012,6,14),m); r.rotation.x=Math.PI/2; r.rotation.y=0.25; r.position.y=-0.42+i*0.085; g.add(r); }
  g.add(sh,tip,hd); g.rotation.z=-0.6; return g; }
function clipModel(){ const g=new THREE.Group(), m=std({color:0x1e1f22,roughness:0.5,metalness:0.3});
  const a=box(0.5,0.05,0.3,m), b=box(0.12,0.16,0.3,m); b.position.y=-0.1; const c=box(0.22,0.04,0.3,m); c.position.set(0,-0.18,0);
  const s=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.34,10),std({color:0xc9ccd1,metalness:0.7,roughness:0.35})); s.position.y=0.02; g.add(a,b,c,s); return g; }
const THUMB={};
function makeThumbs(){
  const dir=new THREE.Vector3(0.9,0.75,1.2);
  PARTS.forEach(p=>{
    let obj;
    if(p.id==='scr3') obj=screwModel(0x3a3531);
    else if(p.id==='scrb') obj=screwModel(0x2b2b2e);
    else if(p.id==='ppscr') obj=screwModel(0xc9ccd1,0x8a8d8f);
    else if(p.id==='clip') obj=clipModel();
    else if(p.id==='lvl'){ obj=level.clone(true); obj.position.set(0,0,0); obj.rotation.set(0,0,0); obj.visible=true; }
    else { const src=parts.find(q=>q.userData.partId===p.id); if(!src) return;
      obj=src.clone(true); obj.position.set(0,0,0); obj.rotation.set(0,0,0); obj.visible=true;
      const sz=new THREE.Box3().setFromObject(obj).getSize(new THREE.Vector3()); if(sz.x>2.6) obj.scale.x=2.6/sz.x; }
    THUMB[p.id]=snap(obj,128,dir);
  });
}

/* =====================================================================
   APP STATE + PERSISTENCE
   ===================================================================== */
// Two builds share the same foundation and frame (steps 1-14); each then has its own decking steps.
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const BUILDS={ wood:{label:'Wood deck', seq:range(1,BUILD.compositeFrom-1), phases:[['Foundation',1,6],['Frame',7,14],['Decking',15,18]]},
               comp:{label:'Composite deck', seq:range(1,14).concat(range(BUILD.compositeFrom,N)), phases:[['Foundation',1,6],['Frame',7,14],['Composite decking',19,N]]} };
const S={screen:'overview',overlay:null,cur:1,mat:(CFG.mat==='comp'?'comp':'wood'),prog:{wood:new Array(N).fill(false),comp:new Array(N).fill(false)},cardHidden:true,
  get done(){ return this.prog[this.mat]; }, get seq(){ return BUILDS[this.mat].seq; }, get idx(){ return Math.max(0,this.seq.indexOf(this.cur)); }, get last(){ return this.seq[this.seq.length-1]; } };
try{ const raw=JSON.parse(localStorage.getItem(BUILD.storageKey+'-m')||'null');
  if(raw&&raw.prog){ ['wood','comp'].forEach(m=>(raw.prog[m]||[]).slice(0,N).forEach((d,i)=>S.prog[m][i]=!!d)); if(S.seq.includes(raw.cur|0)) S.cur=raw.cur|0; } }catch(e){}
function save(){ try{ localStorage.setItem(BUILD.storageKey+'-m',JSON.stringify({prog:S.prog,cur:S.cur,mat:S.mat})); }catch(e){} }
const doneCount=()=>S.seq.filter(n=>S.done[n-1]).length;
const pct=()=>Math.round(doneCount()/S.seq.length*100);
function firstOpen(){ return S.seq.find(n=>!S.done[n-1])||S.last; }
function setMat(m){ S.mat=m; if(!S.seq.includes(S.cur)) S.cur=firstOpen(); save();
  root.querySelectorAll('#matPick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mat===m));
  renderPhaseBar(); if(S.screen==='overview'){ setStatic(S.last); } }

/* =====================================================================
   UI
   ===================================================================== */
const uis={overview:$('ui-overview'),home:$('ui-home'),step:$('ui-step')};
const panels={steps:$('panel-steps'),parts:$('panel-parts')};
let warnTimer=0;
function show(screen){
  S.screen=screen; S.overlay=null; widget.classList.toggle('at-start',screen==='overview'); clearTimeout(warnTimer); closeWarn();
  Object.entries(uis).forEach(([k,el])=>el.classList.toggle('on',k===screen));
  Object.entries(panels).forEach(([k,el])=>el.classList.toggle('on',k===screen));
}
function go(screen){
  show(screen);
  controls.autoRotate=screen==='overview';
  level.visible=false;
  if(screen==='overview'){ setStatic(S.last); frame(visibleBox(),{dur:0,pad:0.76,reset:true,lift:0.05}); }
  if(screen==='home'){ const n=S.last; setStatic(n); placeLevel(n); frame(visibleBox(),{dur:0,pad:0.8,reset:true,lift:0.05}); }
  if(screen==='step'){ loadStep(S.cur); }
}
function overlay(name){ S.overlay=name; clearTimeout(warnTimer); closeWarn();
  if(name==='steps') renderStepList(); if(name==='parts') renderPartList();
  panels[name].classList.add('on');
  if(name==='steps'){ const c=$('stepList').querySelector('.cur'); if(c) c.scrollIntoView({block:'center'}); } }
function closeOverlay(){ if(!S.overlay) return; panels[S.overlay].classList.remove('on'); S.overlay=null; }

function stepAdds(n){
  const listed=STEPS[n-1].adds.map(a=>typeof a==='string'?a:a.id), sc={};
  screwSets.forEach(g=>{ const u=g.userData; if(u.step===n&&!u.still&&!listed.includes(u.partId)) sc[u.partId]=(sc[u.partId]||0)+g.count; });
  return Object.entries(sc).map(([id,qty])=>({part:PART[id],qty})).concat(STEPS[n-1].adds.map(a=>{ const id=typeof a==='string'?a:a.id;
  const qty=(typeof a==='object'&&a.qty)||parts.filter(p=>p.userData.step===n&&p.userData.partId===id&&p.userData.count&&!p.userData.still).length
    ||screwSets.reduce((t,g)=>t+(g.userData.step===n&&!g.userData.still&&g.userData.partId===id?g.count:0),0)||1;
  return {part:PART[id],qty}; })); }
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function renderChips(n){
  const adds=stepAdds(n), max=widget.clientWidth<720?2:4;
  let h=adds.slice(0,max).map(a=>`<div class="chip"><img src="${THUMB[a.part.id]||''}" alt=""><span class="nm">${esc(a.part.name)}</span><span class="q">x${a.qty}</span></div>`).join('');
  if(adds.length>max) h+=`<button class="chip more" data-act="parts" aria-label="See all parts">+${adds.length-max} more</button>`;
  
}
function loadStep(n){
  S.cur=n; save();
  const s=STEPS[n-1];
  $('stTitle').textContent=s.title; $('stDesc').textContent=s.desc; $('stLbl').textContent=`Step ${S.idx+1}/${S.seq.length}`;
  const cd=$('card'); cd.scrollTop=0; cd.classList.toggle('hidden',S.cardHidden); cd.classList.remove('open','long');
  requestAnimationFrame(()=>{ const pe=$('stDesc'); cd.classList.toggle('long',pe.scrollHeight>pe.clientHeight+2); });
  $('btnPrev').disabled=S.idx===0;
  $('btnNext').innerHTML=svg(n===S.last?'check':'next'); $('btnNext').setAttribute('aria-label',n===S.last?'Finish build':'Next step');
  renderChips(n); renderPhase(n);
  cd.classList.remove('in'); void cd.offsetWidth; cd.classList.add('in');
  $('warnBadge').classList.toggle('on',SHOW_WARNINGS&&!!s.warning);
  clearTimeout(warnTimer); closeWarn();
  playStep(n);
  if(SHOW_WARNINGS&&s.warning) warnTimer=setTimeout(()=>{ if(S.screen==='step'&&!S.overlay&&S.cur===n) openWarn(); },anim.dur+700);
}
const SHOW_WARNINGS=!!CFG.warnings;   // warnings are switched off everywhere; the text and photos stay in STEPS, so set this to true to bring them back
function openWarn(){ const w=STEPS[S.cur-1].warning; if(!w||!SHOW_WARNINGS) return;
  $('warnText').textContent=w.text||''; $('warnText').style.display=w.text?'':'none';
  const list=(Array.isArray(w.img)?w.img:[w.img]).filter(Boolean).map(k=>WARN_IMGS[k]||k);
  $('warnImg').style.display=list.length?'':'none';
  $('warnImg').innerHTML=list.map(src=>`<button class="ph" aria-label="Enlarge photo"><img src="${esc(src)}" alt="Photo for this warning"></button>`).join('');
  showDim('warn'); }
function showDim(kind){ const d=$('dim'); d.classList.remove('warn','part','done'); d.classList.add('on',kind); }
function closeWarn(){ $('dim').classList.remove('on','warn','part','done'); }
function openPart(id){ const p=PART[id]; if(!p) return; $('ppImg').src=THUMB[id]||''; $('ppName').textContent=p.name; $('ppSpec').textContent=p.spec; $('ppQty').textContent=p.qty; $('ppCode').textContent=p.code; showDim('part'); }
$('dim').addEventListener('click',e=>{ if(e.target===$('dim')) closeWarn(); });
$('warnImg').addEventListener('click',e=>{ const b=e.target.closest('.ph'); if(b) b.classList.toggle('big'); });

function next(){
  const n=S.cur; S.done[n-1]=true; save();
  if(n!==S.last) loadStep(S.seq[S.idx+1]); else celebrate();
}
function prev(){ if(S.idx>0) loadStep(S.seq[S.idx-1]); }

function renderStepList(){
  $('stepList').innerHTML=S.seq.map((n,k)=>{ const i=n-1, s=STEPS[i], id=typeof s.adds[0]==='string'?s.adds[0]:s.adds[0].id;
    return `<button class="row${S.done[i]?' done':''}${S.screen==='step'&&S.cur===i+1?' cur':''}" data-act="jump" data-step="${i+1}">
      <div class="th dk"><img src="${THUMB[id]||''}" alt=""></div>
      <div class="inf"><div class="t">${k+1}. ${esc(s.title)}</div><div class="d">${esc(s.desc)}</div></div>
      <div class="ck">${svg('check')}</div></button>`; }).join('');
}
function renderPartList(){
  const q=($('scanInput').value||'').trim().toLowerCase();
  const list=PARTS.filter(p=>!q||p.code.toLowerCase().includes(q)||p.name.toLowerCase().includes(q));
  $('partList').innerHTML=list.length?list.map(p=>`<div class="row">
      <div class="th"><img src="${THUMB[p.id]||''}" alt=""></div>
      <div class="inf"><div class="t">${esc(p.name)}</div><div class="d">${esc(p.spec)}</div></div>
      <div class="meta"><span>Quantity:</span><b>x${p.qty}</b><span>Barcode:</span><b>${esc(p.code)}</b></div></div>`).join('')
    :'<div class="empty">No part matches that barcode.</div>';
}
$('scanInput').addEventListener('input',renderPartList);

/* ---- confetti ---- */
let finishing=0;
function celebrate(){
  // no pop-up: confetti over the finished deck, then back to the start with a clean slate so the build can be run again
  if(finishing) return; finishing=setTimeout(()=>{ finishing=0; if(S.screen==='step'&&S.cur===S.last) ACT.finish(); },2600);
  const c=$('confetti'), w=c.width=widget.clientWidth, h=c.height=widget.clientHeight, x=c.getContext('2d');
  const cols=['#5B4CDE','#F0531C','#FFFFFF','#8A8D8F','#FFC83D'];
  const ps=Array.from({length:110},(_,i)=>{ const a=-Math.PI/2+(Math.random()-0.5)*1.9, v=5+Math.random()*9;
    return {x:w/2,y:h*0.62,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:Math.random()*6.28,vr:(Math.random()-0.5)*0.4,s:5+Math.random()*6,c:cols[i%cols.length]}; });
  const t0=performance.now();
  (function f(now){ const k=(now-t0)/2400; x.clearRect(0,0,w,h); if(k>=1) return;
    ps.forEach(p=>{ p.vy+=0.22; p.vx*=0.985; p.x+=p.vx; p.y+=p.vy; p.r+=p.vr;
      x.save(); x.globalAlpha=Math.min(1,(1-k)*2); x.translate(p.x,p.y); x.rotate(p.r); x.fillStyle=p.c; x.fillRect(-p.s/2,-p.s/3,p.s,p.s*0.66); x.restore(); });
    requestAnimationFrame(f); })(t0);
}

/* ---- actions ---- */
const ACT={
  select:()=>go('home'),
  'back-choose':()=>go('overview'),
  'back-home':()=>go('home'),
  continue:()=>{ S.cur=firstOpen(); go('step'); },
  parts:()=>overlay('parts'),
  steps:()=>overlay('steps'),
  'close-overlay':closeOverlay,
  jump:(el)=>{ S.cur=+el.dataset.step; if(S.screen==='step'){ closeOverlay(); loadStep(S.cur); } else go('step'); },
  scan:()=>{ const b=$('scanBox'); b.classList.toggle('on'); if(b.classList.contains('on')) $('scanInput').focus(); else { $('scanInput').value=''; renderPartList(); } },
  expand:()=>{ $('card').classList.toggle('open'); },
  info:()=>{ S.cardHidden=!S.cardHidden; $('card').classList.toggle('hidden',S.cardHidden); },
  warn:openWarn, prev, next,
  finish:()=>{ closeWarn(); S.done.fill(false); S.cur=S.seq[0]; save(); go('overview'); },
  review:()=>{ closeWarn(); S.cur=S.seq[0]; go('step'); },
  mat:(el)=>setMat(el.dataset.mat),
  fullscreen:()=>{ // real full screen where the browser allows it, otherwise the widget fills the page
    if(document.fullscreenElement){ document.exitFullscreen().catch(()=>{}); return; }
    if(widget.classList.contains('expanded')){ widget.classList.remove('expanded'); syncFs(); return; }
    const fill=()=>{ widget.classList.add('expanded'); syncFs(); };
    try{ const req=widget.requestFullscreen||widget.webkitRequestFullscreen; if(!req){ fill(); return; } const r=req.call(widget); if(r&&r.catch) r.catch(fill); }catch(e){ fill(); } },
  replay:()=>playStep(S.cur),
  view3d:()=>{ frame(visibleBox(),{dur:0.8,pad:S.screen==='step'?1.02:0.78,reset:true,lift:0.05,margin:S.screen==='step'?0.6:0}); },
};
function syncFs(){ const on=!!document.fullscreenElement||widget.classList.contains('expanded'), b=$('fsBtn');
  b.innerHTML=svg(on?'unfull':'full'); b.setAttribute('aria-label',on?'Exit full screen':'Full screen'); b.title=on?'Exit full screen':'Full screen'; resize(); }
document.addEventListener('fullscreenchange',syncFs);
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2(); let downAt=null;
canvas.addEventListener('pointerdown',e=>{ downAt=[e.clientX,e.clientY]; });
canvas.addEventListener('pointerup',e=>{
  if(!downAt||Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])>5||(S.screen!=='step'&&S.screen!=='home')) return;
  const r=canvas.getBoundingClientRect(); ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ndc,camera);
  for(const h of ray.intersectObject(deckRoot,true)){ let o=h.object, vis=true, id=null;
    if(o.isInstancedMesh){ if(o.visible&&o.userData.partId&&o.material!==screwOutlineMat){ openPart(o.userData.partId); return; } continue; }
    for(let q=o;q&&q!==deckRoot;q=q.parent){ if(!q.visible) vis=false; if(!id&&q.userData.partId) id=q.userData.partId; }
    if(vis&&id&&PART[id]){ openPart(id); return; } }
});
widget.addEventListener('click',e=>{ const el=e.target.closest('[data-act]'); if(el&&!el.disabled&&ACT[el.dataset.act]) ACT[el.dataset.act](el); });
window.addEventListener('keydown',e=>{
  const tg=(e.composedPath&&e.composedPath()[0])||e.target;
  if(tg&&/INPUT|TEXTAREA|SELECT/.test(tg.tagName||'')) return;
  if(!inView&&!document.fullscreenElement&&!widget.classList.contains('expanded')) return;
  if(tg&&tg!==document.body&&tg!==host&&!root.contains(tg)&&/INPUT|TEXTAREA|SELECT|BUTTON|A/.test(tg.tagName||'')) return;
  if(e.key==='Escape'){ if($('dim').classList.contains('on')) closeWarn(); else if(S.overlay) closeOverlay(); else if(widget.classList.contains('expanded')){ widget.classList.remove('expanded'); syncFs(); } return; }
  if(S.screen!=='step'||S.overlay||$('dim').classList.contains('on')) return;
  if(e.key==='ArrowRight'){ e.preventDefault(); next(); }
  if(e.key==='ArrowLeft'){ e.preventDefault(); prev(); }
});

/* =====================================================================
   RESIZE + RENDER LOOP
   ===================================================================== */
function resize(){ const w=widget.clientWidth,h=widget.clientHeight; if(!w||!h) return;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)); renderer.setSize(w,h,false);
  camera.aspect=w/h; camera.updateProjectionMatrix(); }
new ResizeObserver(()=>{ resize(); if(S.screen==='step') renderChips(S.cur); }).observe(widget);

function loop(now){
  requestAnimationFrame(loop);
  if(!inView&&!document.fullscreenElement&&!widget.classList.contains('expanded')) return;
  tweens.forEach(t=>{ let k=(now-t.t0)/t.dur; if(k<0) return; k=Math.min(1,k); t.fn(t.ease(k)); if(k>=1){ tweens.delete(t); if(t.done) t.done(); } });
  if(anim.playing){ const p=Math.min(1,(now-anim.start)/anim.dur); setRing(p); if(p>=1){ anim.playing=false; loopAt=now+SPEED.loopPause*1000; } }
  else if(loopAt&&now>loopAt){ loopAt=0; if(S.screen==='step'&&!S.overlay&&!$('dim').classList.contains('on')&&!orbiting) playStep(S.cur,{reframe:false}); else loopAt=now+1000; }
  if(S.overlay) return; // 3D is covered by a dark panel
  controls.update(); updateOutlines();
  dims.visible=S.screen==='overview';
  if(dims.visible){ place($('dimA'),dimPts[0],-24,-12); place($('dimB'),dimPts[1],-24,-12); }
  if(tagOn&&S.screen==='step') place(tagEl,tagAt); else if(tagEl.classList.contains('on')) hideTag();
  renderer.render(scene,camera);
}

/* warning photos (JPEG data URIs) */
const WARN_IMGS = CFG.warn || {};

/* =====================================================================
   BOOT
   ===================================================================== */
try{
  makeThumbs();
  resize();
  setMat(S.mat);
  go('overview');
  requestAnimationFrame(loop);
  window.__adiyReady=true;
  window.__adiy={S,go,loadStep,parts,camera,controls}; // handy in the console
}catch(err){ console.error(err); const t=$('toast'); t.textContent='3D could not start on this device'; t.classList.add('on'); }
}

class AdiyDeck3D extends HTMLElement {
  connectedCallback(){
    if (this._started) return; this._started = true;
    let cfg = {};
    try { cfg = JSON.parse(this.querySelector('script[type="application/json"]').textContent); } catch (e) {}
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = '<style>' + STYLE + '</style>' + MARKUP;
    const start = () => mount(root, this, cfg).catch(err => {
      console.error('[adiy-deck-3d]', err);
      const t = root.getElementById('toast'); if (t) { t.textContent = '3D could not start on this device'; t.classList.add('on'); }
    });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); start(); } }, { rootMargin: '400px' });
      io.observe(this);
    } else start();
  }
}
if (!customElements.get('adiy-deck-3d')) customElements.define('adiy-deck-3d', AdiyDeck3D);
