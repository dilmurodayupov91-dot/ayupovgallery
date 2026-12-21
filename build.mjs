// Saytni yig‘ish: node build.mjs  ->  docs/
import fs from 'node:fs';
import path from 'node:path';
import * as C from './content.mjs';
const { LANGS, LINKS, UI, NAV, CATS, VIDEOS } = C;
const SITE = (process.env.SITE || 'https://dilmurodayupov91-dot.github.io/ayupovgallery').replace(/\/$/, '');
const OUT = path.resolve('docs');
const LOCALE = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };
const NAMES = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const V = Object.fromEntries(VIDEOS.map((v) => [v[0], v]));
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
    const img = (n, alt, o = {}) => `<img src="${root}img/${n}.webp" alt="${esc(alt)}" width="${o.w || 800}" height="${o.h || 1000}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}>`;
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
<meta name="theme-color" content="${opt.cls === 'home' ? '#0c110e' : '#f2f3f1'}">
<link rel="icon" href="${root}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}icon-180.png">
<link rel="preload" href="${root}font/forum-${lang === 'ru' ? 'cyrillic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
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
  <div class="wrap foot-grid">
    <nav aria-label="${t(UI.pages)}"><h2>${t(UI.pages)}</h2>${nav}<a href="${link('maxfiylik')}">${t(C.PRIVACY.title)}</a></nav>
    <nav aria-label="${t(UI.social)}"><h2>${t(UI.social)}</h2><a href="${LINKS.instagram}" rel="me">Instagram</a><a href="${LINKS.youtube}" rel="me">YouTube</a><a href="${LINKS.tiktok}" rel="me">TikTok</a><a href="${LINKS.channel}" rel="me">Telegram</a></nav>
    <div class="foot-act"><p>${t(C.HOME.lead)}</p><a class="btn btn-light" href="${LINKS.admin}">${t(UI.order)}</a></div>
  </div>
  <p class="foot-name" aria-hidden="true">Ayupov Gallery</p>
  <p class="wrap legal"><span>© ${new Date().getFullYear()} Ayupov Gallery</span><span>${t(['Toshkent', 'Ташкент', 'Tashkent'])}</span></p>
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

const person = (abs) => ({ '@type': 'Person', '@id': SITE + '/#dilmurod', name: 'Dilmurod Ayupov', alternateName: ['Ayupov Dilmurod', 'Дилмурод Аюпов'], jobTitle: 'Founder of Ayupov Gallery', url: abs, image: SITE + '/img/about.webp', sameAs: [LINKS.instagram, LINKS.youtube, LINKS.tiktok] });
const org = { '@type': 'Store', '@id': SITE + '/#store', name: 'Ayupov Gallery', url: SITE + '/', image: SITE + '/share.jpg', foundingDate: '2019', founder: { '@id': SITE + '/#dilmurod' }, address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' }, sameAs: [LINKS.instagram, LINKS.youtube, LINKS.tiktok] };

const head = (t, title, lead, extra = '') => `<section class="head wrap"><h1>${t(title)}</h1><p class="lead">${t(lead)}</p>${extra}</section>`;
const card = ({ t, img, vlink }, v) => `<li data-cat="${v[4]}">${vlink(v[0], `<span class="ph">${img('v-' + v[1], '')}<span class="play">${PLAY}</span></span><span class="card-t">${t(v[5])}</span><span class="card-m">${v[2]} · ${v[3]}</span>`, 'card')}</li>`;

/* ---------- Bosh sahifa ---------- */
page('', ({ t, link, img, root, vlink }) => {
  const H = C.HOME;
  const top = ['BfK3h4Ce6TY', 'OArlNyDLBAQ', 'MJf5KiYFyL0', '3JAgRPD-jqE', 'gyoCNjRy6CA'];
  return `<section class="hero">
  <div class="stage">
    <img class="layer" src="${root}img/hero-bg.webp" srcset="${root}img/hero-bg-s.webp 1200w, ${root}img/hero-bg.webp 2400w" sizes="(max-width:760px) 200vw, 100vw" alt="" width="2400" height="1350" fetchpriority="high">
    <h1 class="name"><span class="n1"><i>Ayupov</i></span> <span class="n2"><i>Gallery</i></span></h1>
    <img class="layer man" src="${root}img/hero-man.webp" srcset="${root}img/hero-man-s.webp 1200w, ${root}img/hero-man.webp 2400w" sizes="(max-width:760px) 200vw, 100vw" alt="${esc(t(['Dilmurod Ayupov do‘konda parfum ushlab turibdi', 'Дилмурод Аюпов с флаконом в магазине', 'Dilmurod Ayupov holding a perfume in his shop']))}" width="2400" height="1350" fetchpriority="high">
  </div>
  <div class="hero-foot wrap"><p>${t(H.lead)}</p><div class="acts"><a class="btn" href="${link('videolar')}">${t(['Videolarni ko‘rish', 'Смотреть видео', 'Watch the videos'])}</a><a class="btn btn-line" href="${LINKS.catalog}">${t(UI.catalog)}</a></div></div>
</section>
<section class="who wrap">
  <h2 class="big">${t(H.who)}</h2>
  <div class="who-side"><p>${t(H.whoText)}</p><a class="link" href="${link('dilmurod-ayupov')}">${t(H.whoLink)}${ARROW}</a></div>
</section>
<section class="shelf">
  <div class="wrap row-head"><h2>${t(H.strip)}</h2><p>${t(H.stripText)}</p></div>
  <ul class="strips">${C.STRIP.map((id, i) => `<li>${vlink(id, `${img('v-' + V[id][1], '')}<span class="s-name">${C.STRIP_NAMES[i]}</span><span class="play">${PLAY}</span>`, 'strip')}</li>`).join('')}</ul>
</section>
<section class="most wrap">
  <h2>${t(H.videos)}</h2>
  <div class="most-grid">
    <div class="most-pic">${top.map((id, i) => img('v-' + V[id][1], '', { cls: i ? '' : 'on' })).join('')}</div>
    <ol class="most-list">${top.map((id, i) => `<li>${vlink(id, `<span class="m-t">${t(V[id][5])}</span><span class="m-m">${i ? V[id][2] : t(H.views)}</span>`, 'm-row')}</li>`).join('')}</ol>
  </div>
  <a class="link" href="${link('videolar')}">${t(UI.allVideos)}${ARROW}</a>
</section>
<section class="try">
  <div class="try-pic">${img('five', '', { w: 1800, h: 1145 })}</div>
  <div class="wrap try-in"><h2 class="big">${t(H.shop)}</h2><div><p>${t(H.shopText)}</p><div class="acts"><a class="btn btn-light" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="link" href="${link('dokon')}">${t(H.shopLink)}${ARROW}</a></div></div></div>
</section>
<section class="guide wrap">
  <div class="row-head"><h2>${t(H.guide)}</h2><p>${t(H.guideText)}</p></div>
  ${articleList({ t, link })}
</section>`;
}, { cls: 'home', meta: C.HOME, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', name: 'Ayupov Gallery', url: abs(l), inLanguage: l }, org, person(SITE + '/dilmurod-ayupov/')] }) });

function articleList({ t, link }, skip) {
  return `<ul class="arts">${C.ARTICLES.filter((a) => a !== skip).map((a) => `<li><a href="${link('qollanma/' + a.slug)}"><span class="a-t">${t(a.title)}</span><span class="a-l">${t(a.lead)}</span>${ARROW}</a></li>`).join('')}</ul>`;
}

/* ---------- Videolar ---------- */
page('videolar', (x) => {
  const { t } = x, P = C.VIDEOPAGE;
  return `${head(t, P.title, P.lead)}
<section class="wrap lib">
  <div class="filters" role="group" aria-label="${t(['Mavzular', 'Темы', 'Topics'])}">${Object.entries(CATS).map(([k, n], i) => `<button type="button" data-f="${k}" aria-pressed="${!i}">${t(n)}</button>`).join('')}</div>
  <p class="count" aria-live="polite" data-word="${t(P.count)}">${VIDEOS.length} ${t(P.count)}</p>
  <ul class="cards">${VIDEOS.map((v) => card(x, v)).join('')}</ul>
</section>
<section class="end wrap"><h2>${t(P.more)}</h2><a class="btn" href="${LINKS.youtube}">${t(P.moreBtn)}</a></section>`;
}, { meta: C.VIDEOPAGE });

/* ---------- Qo‘llanma ---------- */
page('qollanma', (x) => `${head(x.t, C.GUIDE.title, C.GUIDE.lead)}
<section class="wrap pic-wide">${x.img('blot', '', { w: 1800, h: 1066, eager: 1 })}</section>
<section class="wrap guide-list">${articleList(x)}</section>`, { meta: C.GUIDE });

C.ARTICLES.forEach((a, n) => page('qollanma/' + a.slug, (x) => {
  const { t, link, img, vlink } = x, nx = C.ARTICLES[(n + 1) % C.ARTICLES.length];
  const tbl = a.table ? `<table><thead><tr>${a.table[0].map((c) => `<th scope="col">${t(c)}</th>`).join('')}</tr></thead><tbody>${a.table.slice(1).map((r) => `<tr>${r.map((c) => `<td>${t(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
  return `<article class="art wrap">
  <div class="art-head"><p class="crumb"><a href="${link('qollanma')}">${t(NAV[1][1])}</a></p><h1>${t(a.title)}</h1><p class="lead">${t(a.lead)}</p></div>
  <div class="art-pic">${a.video ? vlink(a.video, `<span class="ph">${img('v-' + a.img, '', { eager: 1 })}<span class="play">${PLAY}</span></span><span class="card-t">${t(V[a.video][5])}</span><span class="card-m">${V[a.video][2]}</span>`, 'card') : `<span class="ph">${img('v-' + a.img, '', { eager: 1 })}</span>`}</div>
  <div class="art-body">${tbl}${a.body.map((b) => `<h2>${b[LANGS.indexOf(x.lang)]}</h2><p>${t(b[3])}</p>`).join('')}</div>
</article>
<section class="wrap next"><p>${t(UI.next)}</p><a href="${link('qollanma/' + nx.slug)}">${t(nx.title)}${ARROW}</a></section>`;
}, { meta: { title: a.title, desc: a.lead }, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@type': 'Article', headline: t(a.title), description: t(a.lead), inLanguage: l, mainEntityOfPage: abs(l), image: `${SITE}/img/v-${a.img}.webp`, author: { '@type': 'Person', name: 'Dilmurod Ayupov', url: SITE + '/dilmurod-ayupov/' }, publisher: { '@type': 'Organization', name: 'Ayupov Gallery' } }) }));

/* ---------- Do‘kon ---------- */
page('dokon', ({ t, img }) => {
  const S = C.SHOP;
  return `${head(t, S.title, S.lead, `<div class="acts"><a class="btn" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="btn btn-line" href="${LINKS.admin}">${t(UI.order)}</a></div>`)}
<section class="wrap pic-wide">${img('men-wide', '', { w: 1800, h: 1012, eager: 1 })}</section>
<section class="wrap sizes"><h2>${t(S.sizes)}</h2><dl>${S.size.map(([m, n], i) => `<div style="--l:${[20, 50, 100][i]}%"><dt>${m}</dt><dd>${t(n)}</dd></div>`).join('')}</dl></section>
<section class="wrap how"><h2>${t(S.how)}</h2><ol>${S.steps.map(([a, b]) => `<li><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol><p class="note">${t(S.fee)}</p></section>
<section class="wrap split"><div class="split-pic">${img('v-chance', '')}</div><div class="split-pic">${img('v-budget', '')}</div><div><h2>${t(S.two)}</h2><p>${t(S.twoText)}</p><a class="link" href="${LINKS.catalog}">${t(UI.catalog)}${ARROW}</a></div></section>`;
}, { meta: C.SHOP, ld: () => ({ '@context': 'https://schema.org', ...org }) });

/* ---------- Dilmurod Ayupov ---------- */
page('dilmurod-ayupov', ({ t, img }) => {
  const A = C.ABOUT;
  return `<section class="bio wrap"><div class="bio-pic">${img('about', t(A.title), { w: 1800, h: 1741, eager: 1 })}</div><div class="bio-t"><h1>${t(A.title)}</h1><p class="lead">${t(A.lead)}</p>${A.text.map((p) => `<p>${t(p)}</p>`).join('')}</div></section>
<section class="wrap facts"><h2>${t(A.facts)}</h2><div><dl>${A.factList.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl><p class="note">${t(A.asof)}</p></div></section>
<section class="wrap facts"><h2>${t(UI.social)}</h2>${socials(t)}</section>
<section class="game"><div class="wrap"><h2 class="big">${t(A.game)}</h2><div><p>${t(A.gameText)}</p><a class="btn btn-light" href="${LINKS.game}">${t(A.gameBtn)}</a></div></div></section>`;
}, { meta: C.ABOUT, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { ...person(abs(l)), description: t(C.ABOUT.lead), worksFor: org } }) });

function socials(t) {
  return `<ul class="soc">${C.CONTACT.pages.map(([n, h, k, d]) => `<li><a href="${LINKS[k]}"${k === 'admin' ? '' : ' rel="me"'}><b>${n}</b><span>${h}</span><em>${t(d)}</em>${ARROW}</a></li>`).join('')}</ul>`;
}

/* ---------- Aloqa, maxfiylik, 404 ---------- */
page('aloqa', ({ t, img }) => {
  const K = C.CONTACT;
  return `${head(t, K.title, K.lead, `<div class="acts"><a class="btn" href="${LINKS.admin}">${t(UI.order)}</a></div>`)}
<section class="wrap pages">${socials(t)}</section>
<section class="wrap topics"><div class="topics-pic">${img('v-top3', '')}</div><dl>${K.topics.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></section>`;
}, { meta: C.CONTACT });

page('maxfiylik', ({ t, lang }) => `${head(t, C.PRIVACY.title, C.PRIVACY.lead)}<section class="wrap art-body plain">${C.PRIVACY.body.map((b) => `<h2>${b[LANGS.indexOf(lang)]}</h2><p>${t(b[3])}</p>`).join('')}</section>`, { meta: C.PRIVACY });
page('404', ({ t, link }) => head(t, C.NOTFOUND.title, C.NOTFOUND.lead, `<div class="acts"><a class="btn" href="${link()}">${t(UI.home)}</a></div>`), { meta: { title: C.NOTFOUND.title, desc: C.NOTFOUND.lead }, noindex: true, absolute: true, file: '404.html' });

/* ---------- fayllar ---------- */
fs.cpSync('src', OUT, { recursive: true, filter: (f) => !/fonts\.css$/.test(f) });
fs.writeFileSync(path.join(OUT, 'site.css'), fs.readFileSync('src/fonts.css', 'utf8') + fs.readFileSync('src/site.css', 'utf8'));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${p[2]}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(pages.length, 'sahifa');
