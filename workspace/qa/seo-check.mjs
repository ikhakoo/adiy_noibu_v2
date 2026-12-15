#!/usr/bin/env node
/* On-page SEO / markup checks on the rendered DOM of a URL or local HTML file.
 *   node seo-check.mjs <url-or-file> [--json out.json] [--width 1440] [--height 900] [--mobile] [--no-js]
 *                      [--allow-external] [--strict] [--verbose]
 * Console output shows at most 5 issues per rule unless --verbose; --json always has everything.
 * Checks
 *   - H1 count (exactly one)                               error if 0 or >1
 *   - heading order: no level skips (h2 -> h4)             warning per skip; first heading should be h1
 *   - <title> present, 30-60 chars                         error if missing, warning if out of range
 *   - meta description present, 70-160 chars               error if missing, warning if out of range
 *   - canonical: exactly one, absolute URL                 error if missing/multiple, warning if relative
 *   - html[lang], meta viewport, meta robots noindex       warning / error
 *   - img alt: attribute missing                           error  (alt="" is reported as decorative, info)
 *   - img without width+height attributes (CLS risk)       warning
 *   - lazy loading: below-fold <img> without loading=lazy  warning
 *                   above-fold <img> WITH loading=lazy     warning (delays LCP)
 *   "Fold" = viewport height (default 900 desktop; --mobile uses 390x844).
 * Exit code: 1 if any error (or any warning with --strict), else 0.
 */
import { openPage, parseArgs, writeJson } from './lib/common.mjs';

const a = parseArgs(process.argv.slice(2), { mobile: false, 'no-js': false, strict: false, verbose: false, 'allow-external': false });
const target = a._[0];
if (!target) { console.error('usage: node seo-check.mjs <url-or-file> [--json out.json] [--mobile] [--no-js] [--strict]'); process.exit(1); }
const width = +(a.width || (a.mobile ? 390 : 1440)), height = +(a.height || (a.mobile ? 844 : 900));

const s = await openPage(target, { width, height, js: !a['no-js'], allowExternal: !!a['allow-external'] });
await s.page.evaluate(() => window.scrollTo(0, 0));
const data = await s.page.evaluate(() => {
  const q = sel => [...document.querySelectorAll(sel)];
  const vis = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  const short = el => el.outerHTML.replace(/\s+/g, ' ').slice(0, 160);
  const headings = q('h1,h2,h3,h4,h5,h6').map(h => ({ level: +h.tagName[1], text: h.textContent.trim().replace(/\s+/g, ' ').slice(0, 80), visible: vis(h) }));
  const imgs = q('img').map(img => {
    const r = img.getBoundingClientRect();
    return { src: (img.currentSrc || img.getAttribute('src') || '').slice(0, 140), hasAlt: img.hasAttribute('alt'), alt: img.getAttribute('alt'),
      width: img.getAttribute('width'), height: img.getAttribute('height'), loading: (img.getAttribute('loading') || '').toLowerCase(),
      top: Math.round(r.top + scrollY), w: Math.round(r.width), h: Math.round(r.height), visible: vis(img),
      cssAspect: getComputedStyle(img).aspectRatio, inLinkNoText: !!(img.closest('a') && !img.closest('a').textContent.trim()), html: short(img) };
  });
  const meta = n => { const m = document.querySelector(`meta[name="${n}" i]`); return m ? m.getAttribute('content') : null; };
  return {
    url: location.href, lang: document.documentElement.getAttribute('lang'), titles: q('head title').map(t => t.textContent.trim()),
    descriptions: q('meta[name="description" i]').map(m => m.getAttribute('content') || ''), viewport: meta('viewport'), robots: meta('robots'),
    canonicals: q('link[rel~="canonical" i]').map(l => l.getAttribute('href')), ogTitle: !!document.querySelector('meta[property="og:title"]'),
    ogImage: !!document.querySelector('meta[property="og:image"]'), headings, imgs, docHeight: document.documentElement.scrollHeight,
  };
});
await s.close();

const issues = [];
const add = (level, rule, msg, detail) => issues.push({ level, rule, msg, ...(detail ? { detail } : {}) });

// headings
const h1s = data.headings.filter(h => h.level === 1);
if (h1s.length === 0) add('error', 'h1-count', 'No <h1> on the page');
else if (h1s.length > 1) add('error', 'h1-count', `${h1s.length} <h1> elements (expected 1)`, h1s.map(h => h.text + (h.visible ? '' : ' [hidden]')));
if (data.headings.length && data.headings[0].level !== 1) add('warning', 'heading-order', `First heading is h${data.headings[0].level}, not h1`, data.headings[0].text);
for (let i = 1; i < data.headings.length; i++) {
  const p = data.headings[i - 1], c = data.headings[i];
  if (c.level > p.level + 1) add('warning', 'heading-order', `Skipped level: h${p.level} -> h${c.level}`, `"${p.text}" -> "${c.text}"`);
}
// title / description
if (!data.titles.length || !data.titles[0]) add('error', 'title', 'Missing <title>');
else {
  if (data.titles.length > 1) add('warning', 'title', `${data.titles.length} <title> elements`);
  const L = data.titles[0].length; if (L < 30 || L > 60) add('warning', 'title', `Title length ${L} (aim 30-60 chars)`, data.titles[0]);
}
if (!data.descriptions.length || !data.descriptions[0].trim()) add('error', 'meta-description', 'Missing meta description');
else {
  if (data.descriptions.length > 1) add('warning', 'meta-description', `${data.descriptions.length} meta descriptions`);
  const L = data.descriptions[0].length; if (L < 70 || L > 160) add('warning', 'meta-description', `Description length ${L} (aim 70-160 chars)`, data.descriptions[0]);
}
// canonical
if (!data.canonicals.length) add('error', 'canonical', 'Missing <link rel="canonical">');
else {
  if (data.canonicals.length > 1) add('error', 'canonical', `${data.canonicals.length} canonical links`, data.canonicals);
  if (!/^https?:\/\//i.test(data.canonicals[0] || '')) add('warning', 'canonical', 'Canonical is not an absolute URL', data.canonicals[0]);
}
if (!data.lang) add('warning', 'html-lang', '<html> has no lang attribute');
if (!data.viewport) add('warning', 'viewport', 'No meta viewport');
if (data.robots && /noindex/i.test(data.robots)) add('error', 'robots', `meta robots = "${data.robots}"`);
if (!data.ogTitle || !data.ogImage) add('info', 'open-graph', `og:title ${data.ogTitle ? 'ok' : 'missing'}, og:image ${data.ogImage ? 'ok' : 'missing'}`);

// images
const fold = height;
const decorative = [];
data.imgs.forEach((im, n) => {
  const id = `img#${n + 1} ${im.src || im.html}${im.alt ? ` alt="${im.alt.slice(0, 40)}"` : ''}`;
  if (!im.hasAlt) add('error', 'img-alt', 'Image missing alt attribute', id);
  else if (!im.alt.trim()) { if (im.inLinkNoText) add('error', 'img-alt', 'Image is the only content of a link but has empty alt', id); else decorative.push(id); }
  if (!im.width || !im.height) add('warning', 'img-dimensions', `Image without width/height attributes${im.cssAspect && im.cssAspect !== 'auto' ? ` (CSS aspect-ratio ${im.cssAspect})` : ''}`, id);
  if (!im.visible) return; // fold checks only for rendered images
  if (im.top >= fold && im.loading !== 'lazy') add('warning', 'lazy-loading', `Below-fold image (top ${im.top}px) not loading="lazy"`, id);
  if (im.top < fold && im.loading === 'lazy') add('warning', 'lazy-above-fold', `Above-fold image (top ${im.top}px) is loading="lazy" (hurts LCP)`, id);
});
if (decorative.length) add('info', 'img-alt', `${decorative.length} image(s) with alt="" (decorative) - confirm intentional`, decorative);

const count = l => issues.filter(i => i.level === l).length;
const summary = { target, url: data.url, viewport: `${width}x${height}`, h1Count: h1s.length, headings: data.headings.length, images: data.imgs.length,
  title: data.titles[0] || null, description: data.descriptions[0] || null, canonical: data.canonicals[0] || null,
  errors: count('error'), warnings: count('warning'), info: count('info') };

console.log(`SEO check: ${target}  (${summary.viewport}, ${summary.images} img, ${summary.headings} headings)`);
console.log(`  title: ${summary.title}\n  canonical: ${summary.canonical}`);
console.log('  outline: ' + data.headings.map(h => 'h' + h.level).join(' '));
const perRule = {}, cap = a.verbose ? Infinity : 5;
for (const i of issues) {
  const k = i.level + i.rule; perRule[k] = (perRule[k] || 0) + 1;
  if (perRule[k] <= cap) console.log(`  ${i.level.toUpperCase().padEnd(7)} [${i.rule}] ${i.msg}${i.detail && !Array.isArray(i.detail) ? ' :: ' + i.detail : ''}`);
}
for (const [k, n] of Object.entries(perRule)) if (n > cap) console.log(`  ... ${n - cap} more ${k.replace(/^(error|warning|info)/, '$1 [')}] (use --verbose or --json)`);
console.log(`  => ${summary.errors} error(s), ${summary.warnings} warning(s), ${summary.info} info`);
if (a.json) writeJson(a.json, { summary, issues, headings: data.headings, images: data.imgs });
process.exit(summary.errors || (a.strict && summary.warnings) ? 1 : 0);
