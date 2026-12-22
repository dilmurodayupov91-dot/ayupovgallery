// Saytni yig‘ish: node build.mjs  ->  docs/
// (22.12) Dizayn qayta qilindi: parfum uylari uslubi, videodan kesilgan kadrlar yo‘q, fotosuratlar Unsplash (bepul litsenziya).
import fs from 'node:fs';
import path from 'node:path';
import * as C from './content.mjs';
const { LANGS, LINKS, UI, NAV, CATS, VIDEOS } = C;
const SITE = (process.env.SITE || 'https://dilmurodayupov91-dot.github.io/ayupovgallery').replace(/\/$/, '');
const OUT = path.resolve('docs');
fs.rmSync(OUT, { recursive: true, force: true });
const LOCALE = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };
const NAMES = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const V = Object.fromEntries(VIDEOS.map((v) => [v[0], v]));
const ART_IMG = { 'edt-edp-parfum': 'a-edt', 'asl-va-soxta': 'a-asl', 'nisha-nima': 'a-nisha', 'hajm-va-fl-oz': 'a-hajm', 'parfumni-sinash': 'a-sinash' };
const artImg = (a) => ART_IMG[a.slug] || 'still';
const pages = [];

const ARROW = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

function page(slug, make, opt = {}) {
  LANGS.forEach((lang, i) => {
    const t = (x) => (Array.isArray(x) ? x[i] : x);
    const dir = [lang === 'uz' ? '' : lang, slug].filter(Boolean).join('/');
    const up = '../'.repeat(dir ? dir.split('/').length : 0) || './';
    const root = opt.absolute ? SITE + '/' : up;
    const link = (s = '', l = lang) => root + [l === 'uz' ? '' : l, s].filter(Boolean).join('/') + ([l === 'uz' ? '' : l, s].filter(Boolean).length ? '/' : '');
    const img = (n, alt, o = {}) => `<img src="${root}img/${n}.webp"${o.s ? ` srcset="${root}img/${n}-s.webp 1100w, ${root}img/${n}.webp 2400w" sizes="${o.sizes || '100vw'}"` : ''} alt="${esc(alt)}" width="${o.w || 1200}" height="${o.h || 1500}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}>`;
    const vlink = (id, inner, cls = '') => `<a class="${cls}" href="https://www.youtube.com/watch?v=${id}" data-video="${id}" data-title="${esc(t(V[id][5]))}">${inner}</a>`;
    const x = { lang, t, link, img, root, vlink };
    const body = make(x);
    const { title, desc } = opt.meta;
    const full = slug === '' ? t(title) : `${t(title)} | Ayupov Gallery`;
    const abs = (l) => SITE + '/' + [l === 'uz' ? '' : l, slug].filter(Boolean).map((s) => s + '/').join('');
    const cur = slug.split('/')[0];
    const nav = NAV.map(([s, n]) => `<a href="${link(s)}"${cur === s ? ` aria-current="${slug === s ? 'page' : 'true'}"` : ''}>${t(n)}</a>`).join('');
    const langs = LANGS.map((l) => `<a href="${opt.absolute ? link('', l) : link(slug, l)}" hreflang="${l}" lang="${l}" aria-label="${NAMES[l]}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('');
    const html = `<!doctype html>
<html lang="${lang}" class="${opt.cls || ''}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(full)}</title>
<meta name="description" content="${esc(t(desc))}">
${opt.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(lang)}">
${LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${abs('uz')}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="Ayupov Gallery">
<meta property="og:locale" content="${LOCALE[lang]}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(t(desc))}">
<meta property="og:url" content="${abs(lang)}">
<meta property="og:image" content="${SITE}/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${opt.cls === 'home' ? '#0f0c0a' : '#f4efe7'}">
<link rel="icon" href="${root}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}icon-180.png">
<link rel="preload" href="${root}font/cormorant-300-${lang === 'ru' ? 'cyrillic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}site.css">
${opt.ld ? `<script type="application/ld+json">${JSON.stringify(opt.ld(lang, t, abs))}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">${t(UI.skip)}</a>
<header class="top">
  <a class="logo" href="${link()}">Ayupov Gallery</a>
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" data-open="${t(UI.menu)}" data-close="${t(UI.close)}">${t(UI.menu)}</button>
  <div class="menu" id="menu">
    <nav class="nav" aria-label="${t(UI.pages)}">${nav}</nav>
    <div class="langs">${langs}</div>
    <a class="btn btn-s" href="${LINKS.catalog}">${t(UI.catalog)}</a>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="wrap foot-top">
    <p class="foot-logo">Ayupov Gallery</p>
    <p class="foot-lead">${t(C.HOME.lead)}</p>
    <a class="btn btn-light" href="${LINKS.admin}">${t(UI.order)}</a>
  </div>
  <div class="wrap foot-grid">
    <nav aria-label="${t(UI.pages)}"><h2>${t(UI.pages)}</h2>${nav}<a href="${link('maxfiylik')}">${t(C.PRIVACY.title)}</a></nav>
    <nav aria-label="${t(UI.social)}"><h2>${t(UI.social)}</h2><a href="${LINKS.instagram}" rel="me">Instagram</a><a href="${LINKS.youtube}" rel="me">YouTube</a><a href="${LINKS.tiktok}" rel="me">TikTok</a><a href="${LINKS.channel}" rel="me">Telegram</a></nav>
    <div><h2>${t(['Til', 'Язык', 'Language'])}</h2><div class="foot-langs">${langs}</div></div>
  </div>
  <p class="wrap legal"><span>© ${new Date().getFullYear()} Ayupov Gallery · ${t(['Toshkent', 'Ташкент', 'Tashkent'])}</span><span>${t(C.HOME2.photos)}</span></p>
</footer>
<dialog class="player" aria-label="${t(UI.watch)}"><div class="player-in"><div class="player-bar"><p></p><button type="button">${t(UI.close)}</button></div><div class="player-frame"></div><a class="link" href="${LINKS.youtube}">${t(UI.onYoutube)}</a></div></dialog>
<script src="${root}site.js" defer></script>
</body>
</html>
`;
    const file = opt.file ? path.join(OUT, dir, '..', opt.file) : path.join(OUT, dir, 'index.html');
    if (opt.file && lang !== 'uz') return;
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, html);
    if (!opt.noindex) pages.push([slug, lang, abs(lang)]);
  });
}

const person = (abs) => ({ '@type': 'Person', '@id': SITE + '/#dilmurod', name: 'Dilmurod Ayupov', alternateName: ['Ayupov Dilmurod', 'Дилмурод Аюпов'], jobTitle: 'Founder of Ayupov Gallery', url: abs, sameAs: [LINKS.instagram, LINKS.youtube, LINKS.tiktok] });
const org = { '@type': 'Store', '@id': SITE + '/#store', name: 'Ayupov Gallery', url: SITE + '/', image: SITE + '/share.jpg', foundingDate: '2019', founder: { '@id': SITE + '/#dilmurod' }, address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' }, sameAs: [LINKS.instagram, LINKS.youtube, LINKS.tiktok] };

const head = (t, title, lead, extra = '', eyebrow = '') => `<section class="head wrap">${eyebrow ? `<p class="eyebrow">${t(eyebrow)}</p>` : ''}<h1>${t(title)}</h1><p class="lead">${t(lead)}</p>${extra}</section>`;
const vrow = ({ t, vlink }, v) => `<li data-cat="${v[4]}">${vlink(v[0], `<span class="v-play">${PLAY}</span><span class="v-t">${t(v[5])}</span><span class="v-c">${v[4].split(' ').map((c) => t(CATS[c])).join(', ')}</span><span class="v-m">${v[2]}</span>`, 'v-row')}</li>`;

/* ---------- Bosh sahifa ---------- */
page('', (x) => {
  const { t, link, img } = x;
  const H = C.HOME, N = C.HOME2;
  const top = ['BfK3h4Ce6TY', 'OArlNyDLBAQ', 'MJf5KiYFyL0', '3JAgRPD-jqE', 'gyoCNjRy6CA'];
  return `<section class="hero">
  <div class="hero-t">
    <p class="eyebrow">${t(N.eyebrow)}</p>
    <h1><span class="brand">Ayupov Gallery</span><span class="h1-sub">${t(N.h1)}</span></h1>
    <p class="hero-lead">${t(H.lead)}</p>
    <div class="acts"><a class="btn btn-light" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="btn btn-ghost" href="${link('videolar')}">${t(['Videolarni ko‘rish', 'Смотреть видео', 'Watch the videos'])}</a></div>
  </div>
  <div class="hero-pic">${img('hero', t(['Qorong‘i fonda amber rangli parfum flakoni', 'Янтарный флакон духов на тёмном фоне', 'An amber perfume bottle on a dark ground']), { w: 2000, h: 2825, eager: 1 })}</div>
</section>
<section class="intro wrap">
  <p class="eyebrow">${t(['Asoschi haqida', 'Об основателе', 'The founder'])}</p>
  <h2 class="quote">${t(H.who)}</h2>
  <p class="intro-t">${t(H.whoText)}</p>
  <a class="link" href="${link('dilmurod-ayupov')}">${t(H.whoLink)}${ARROW}</a>
</section>
<section class="fam wrap">
  <div class="row-head"><h2>${t(N.fam)}</h2><p>${t(N.famText)}</p></div>
  <ul class="fam-grid">${C.FAMILIES.map(([k, n, d]) => `<li><a href="${LINKS.catalog}"><span class="ph">${img('fam-' + k, '', { w: 1200, h: 1500 })}</span><span class="f-n">${t(n)}</span><span class="f-d">${t(d)}</span></a></li>`).join('')}</ul>
</section>
<section class="try">
  <div class="try-pic">${img('try', '', { w: 2000, h: 1333 })}</div>
  <div class="try-t">
    <p class="eyebrow">${t(N.try)}</p>
    <h2>${t(H.shop)}</h2>
    <p>${t(H.shopText)}</p>
    <dl class="ml">${C.SHOP.size.map(([m, n]) => `<div><dt>${m}</dt><dd>${t(n)}</dd></div>`).join('')}</dl>
    <div class="acts"><a class="btn btn-light" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="link link-light" href="${link('dokon')}">${t(H.shopLink)}${ARROW}</a></div>
  </div>
</section>
<section class="most wrap">
  <div class="most-pic">${img('still', '', { w: 1400, h: 2099 })}</div>
  <div class="most-t">
    <p class="eyebrow">YouTube · 78,5K</p>
    <h2>${t(H.videos)}</h2>
    <ol class="v-list">${top.map((id) => vrow(x, V[id])).join('')}</ol>
    <a class="link" href="${link('videolar')}">${t(UI.allVideos)}${ARROW}</a>
  </div>
</section>
<section class="guide wrap">
  <div class="row-head"><h2>${t(H.guide)}</h2><p>${t(H.guideText)}</p></div>
  ${articleCards(x)}
</section>
<section class="shopband">
  ${img('boutique', '', { w: 2400, h: 3412, s: 1, cls: 'bg' })}
  <div class="wrap shopband-t"><p class="eyebrow">Ayupov Gallery</p><h2>${t(N.boutique)}</h2><p>${t(N.boutiqueText)}</p><div class="acts"><a class="btn btn-light" href="${LINKS.admin}">${t(UI.order)}</a><a class="btn btn-ghost" href="${link('aloqa')}">${t(NAV[4][1])}</a></div></div>
</section>`;
}, { cls: 'home', meta: C.HOME, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', name: 'Ayupov Gallery', url: abs(l), inLanguage: l }, org, person(SITE + '/dilmurod-ayupov/')] }) });

function articleCards({ t, link, img }, skip) {
  return `<ul class="arts">${C.ARTICLES.filter((a) => a !== skip).map((a, i) => `<li><a href="${link('qollanma/' + a.slug)}"><span class="ph">${img(artImg(a), '', { w: 1400, h: 1750 })}</span><span class="a-n">0${C.ARTICLES.indexOf(a) + 1}</span><span class="a-t">${t(a.title)}</span><span class="a-l">${t(a.lead)}</span></a></li>`).join('')}</ul>`;
}

/* ---------- Videolar ---------- */
page('videolar', (x) => {
  const { t } = x, P = C.VIDEOPAGE;
  return `${head(t, P.title, P.lead, '', ['YouTube · Ayupov Gallery', 'YouTube · Ayupov Gallery', 'YouTube · Ayupov Gallery'])}
<section class="wrap lib">
  <div class="filters" role="group" aria-label="${t(['Mavzular', 'Темы', 'Topics'])}">${Object.entries(CATS).map(([k, n], i) => `<button type="button" data-f="${k}" aria-pressed="${!i}">${t(n)}</button>`).join('')}</div>
  <p class="count" aria-live="polite" data-word="${t(P.count)}">${VIDEOS.length} ${t(P.count)}</p>
  <ul class="v-list cards">${VIDEOS.map((v) => vrow(x, v)).join('')}</ul>
</section>
<section class="end wrap"><h2>${t(P.more)}</h2><a class="btn" href="${LINKS.youtube}">${t(P.moreBtn)}</a></section>`;
}, { meta: C.VIDEOPAGE });

/* ---------- Qo‘llanma ---------- */
page('qollanma', (x) => `${head(x.t, C.GUIDE.title, C.GUIDE.lead, '', ['Qo‘llanma', 'Гид', 'Guide'])}
<section class="wrap pic-wide">${x.img('guide', '', { w: 2400, h: 1600, eager: 1, s: 1 })}</section>
<section class="wrap guide">${articleCards(x)}</section>`, { meta: C.GUIDE });

C.ARTICLES.forEach((a, n) => page('qollanma/' + a.slug, (x) => {
  const { t, link, img, vlink } = x, nx = C.ARTICLES[(n + 1) % C.ARTICLES.length];
  const tbl = a.table ? `<table><thead><tr>${a.table[0].map((c) => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead><tbody>${a.table.slice(1).map((r) => `<tr>${r.map((c) => `<td>${t(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
  return `<article class="art">
  <div class="art-top">
    <div class="art-head"><p class="crumb"><a href="${link('qollanma')}">${t(NAV[1][1])}</a> · 0${n + 1}</p><h1>${t(a.title)}</h1><p class="lead">${t(a.lead)}</p>${a.video ? vlink(a.video, `${PLAY}<span>${t(UI.watch)} · ${V[a.video][2]}</span>`, 'btn btn-play') : ''}</div>
    <div class="art-pic">${img(artImg(a), '', { w: 1400, h: 1750, eager: 1 })}</div>
  </div>
  <div class="art-body wrap">${tbl}${a.body.map((b) => `<h2>${b[LANGS.indexOf(x.lang)]}</h2><p>${t(b[3])}</p>`).join('')}</div>
</article>
<section class="wrap next"><p>${t(UI.next)}</p><a href="${link('qollanma/' + nx.slug)}">${t(nx.title)}${ARROW}</a></section>`;
}, { meta: { title: a.title, desc: a.lead }, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: t(a.title), description: t(a.lead), inLanguage: l, mainEntityOfPage: abs(l), image: `${SITE}/img/${artImg(a)}.webp`, author: { '@type': 'Person', name: 'Dilmurod Ayupov', url: SITE + '/dilmurod-ayupov/' }, publisher: { '@type': 'Organization', name: 'Ayupov Gallery' } }) }));

/* ---------- Do‘kon ---------- */
page('dokon', ({ t, img }) => {
  const S = C.SHOP;
  return `<section class="split-hero">
  <div class="sh-t"><p class="eyebrow">${t(['Do‘kon', 'Магазин', 'Shop'])}</p><h1>${t(S.title)}</h1><p class="lead">${t(S.lead)}</p><div class="acts"><a class="btn" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="btn btn-line" href="${LINKS.admin}">${t(UI.order)}</a></div></div>
  <div class="sh-pic">${img('shop', '', { w: 2400, h: 3200, eager: 1, s: 1, sizes: '(max-width:900px) 100vw, 50vw' })}</div>
</section>
<section class="wrap sizes"><h2>${t(S.sizes)}</h2><dl class="ml ml-big">${S.size.map(([m, n]) => `<div><dt>${m}</dt><dd>${t(n)}</dd></div>`).join('')}</dl></section>
<section class="wrap how"><h2>${t(S.how)}</h2><ol>${S.steps.map(([a, b], i) => `<li><span class="a-n">0${i + 1}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol><p class="note">${t(S.fee)}</p></section>
<section class="wrap cats"><div class="row-head"><h2>${t(S.two)}</h2><p>${t(S.twoText)}</p></div><ul class="cat-grid">
  <li><a href="${LINKS.catalog}"><span class="ph">${img('cat-men', '', { w: 1200, h: 2133 })}</span><span class="f-n">Ayupov Gallery</span><span class="f-d">${t(['Erkaklar parfumlari', 'Мужская парфюмерия', 'Men’s perfume'])}</span></a></li>
  <li><a href="${LINKS.catalog}"><span class="ph">${img('cat-women', '', { w: 1200, h: 800 })}</span><span class="f-n">Ayupov Cosmetics</span><span class="f-d">${t(['Ayollar parfumlari va kosmetika', 'Женская парфюмерия и косметика', 'Women’s perfume and cosmetics'])}</span></a></li>
</ul></section>`;
}, { meta: C.SHOP, ld: () => ({ '@context': 'https://schema.org', ...org }) });

/* ---------- Dilmurod Ayupov ---------- */
page('dilmurod-ayupov', ({ t, img }) => {
  const A = C.ABOUT;
  return `<section class="split-hero">
  <div class="sh-t"><p class="eyebrow">${t(['Asoschi', 'Основатель', 'Founder'])}</p><h1>${t(A.title)}</h1><p class="lead">${t(A.lead)}</p>${A.text.map((p) => `<p>${t(p)}</p>`).join('')}</div>
  <div class="sh-pic">${img('about', '', { w: 1600, h: 1068, eager: 1 })}</div>
</section>
<section class="wrap facts"><h2>${t(A.facts)}</h2><div><dl>${A.factList.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl><p class="note">${t(A.asof)}</p></div></section>
<section class="wrap facts"><h2>${t(UI.social)}</h2>${socials(t)}</section>
<section class="game"><div class="wrap"><h2>${t(A.game)}</h2><div><p>${t(A.gameText)}</p><a class="btn btn-light" href="${LINKS.game}">${t(A.gameBtn)}</a></div></div></section>`;
}, { meta: C.ABOUT, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { ...person(abs(l)), description: t(C.ABOUT.lead), worksFor: org } }) });

function socials(t) {
  return `<ul class="soc">${C.CONTACT.pages.map(([n, h, k, d]) => `<li><a href="${LINKS[k]}"${k === 'admin' ? '' : ' rel="me"'}><b>${n}</b><span>${h}</span><em>${t(d)}</em>${ARROW}</a></li>`).join('')}</ul>`;
}

/* ---------- Aloqa, maxfiylik, 404 ---------- */
page('aloqa', ({ t, img }) => {
  const K = C.CONTACT;
  return `<section class="split-hero">
  <div class="sh-t"><p class="eyebrow">${t(['Aloqa', 'Контакты', 'Contact'])}</p><h1>${t(K.title)}</h1><p class="lead">${t(K.lead)}</p><div class="acts"><a class="btn" href="${LINKS.admin}">${t(UI.order)}</a></div></div>
  <div class="sh-pic">${img('contact', '', { w: 1600, h: 1200, eager: 1 })}</div>
</section>
<section class="wrap pages">${socials(t)}</section>
<section class="wrap facts"><h2>${t(['Nima haqida yozish mumkin', 'О чём можно написать', 'What to write about'])}</h2><dl>${K.topics.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></section>`;
}, { meta: C.CONTACT });

page('maxfiylik', ({ t, lang }) => `${head(t, C.PRIVACY.title, C.PRIVACY.lead)}<section class="wrap art-body plain">${C.PRIVACY.body.map((b) => `<h2>${b[LANGS.indexOf(lang)]}</h2><p>${t(b[3])}</p>`).join('')}</section>`, { meta: C.PRIVACY });
page('404', ({ t, link }) => head(t, C.NOTFOUND.title, C.NOTFOUND.lead, `<div class="acts"><a class="btn" href="${link()}">${t(UI.home)}</a></div>`), { meta: { title: C.NOTFOUND.title, desc: C.NOTFOUND.lead }, noindex: true, absolute: true, file: '404.html' });

/* ---------- fayllar ---------- */
fs.cpSync('src', OUT, { recursive: true, filter: (f) => !/fonts(-c)?\.css$/.test(f) && !/[\\/]img[\\/](v-|hero-bg|hero-man|about-wide|barrois|blot|five|men-wide|two)/.test(f) && !/forum-/.test(f) });
fs.writeFileSync(path.join(OUT, 'site.css'), fs.readFileSync('src/fonts.css', 'utf8').replace(/@font-face\s*\{[^}]*Forum[^}]*\}\s*/g, '') + fs.readFileSync('src/fonts-c.css', 'utf8') + fs.readFileSync('src/site.css', 'utf8'));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${p[2]}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(pages.length, 'sahifa');
