// Saytni yig‘ish: node build.mjs  ->  docs/
// (22.12, 2-versiya) Faqat do‘kon: logotip bilan kirish animatsiyasi, buyurtma, yetkazish, savollar, aloqa.
// Rasmlar: egasining logotipi (ilova assets) va do‘konda olingan YouTube muqovalari. Videolar bo‘limi yo‘q.
import fs from 'node:fs';
import path from 'node:path';
import * as C from './content.mjs';
const { LANGS, LINKS, UI, H3, FAQ } = C;
const NAV = C.NAV2;
const SITE = (process.env.SITE || 'https://dilmurodayupov91-dot.github.io/ayupovgallery').replace(/\/$/, '');
const OUT = path.resolve('docs');
fs.rmSync(OUT, { recursive: true, force: true });
const LOCALE = { uz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' };
const NAMES = { uz: 'O‘zbekcha', ru: 'Русский', en: 'English' };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pages = [];
// egasining Instagram postlaridagi studiya suratlari (22.12, egasi ruxsati bilan)
const PHOTOS = [['Dgkc0CehfHa', 'Creed Oud Zarian'], ['Dghi-YEvdLV', 'Ormonde Jayne Montabaco Intensivo'], ['DgSQvYECmD2', 'Sospiro Afgano Puro'], ['DgNS0HpCK3m', 'Boadicea the Victorious Hanuman'], ['DgHTsg7CAqk', 'Ormonde Jayne Isfarkand'], ['DgCLOcUC3cS', 'Tom Ford Vanilla Sex'], ['Df7REK3oup2', 'Dior Forever and Ever'], ['Df7OrNoItaX', 'Tom Ford Myrrhe Mystère'], ['Dfy0E3aiJq6', 'Tom Ford Costa Azzurra'], ['Dfyy8r2C3G1', 'Tom Ford Noir Extreme'], ['DfrXtkMiu0T', 'Tom Ford Ombré Leather']];
const pimg = (x, [id, name], o = {}) => x.img('p-' + id, name, { w: 1080, h: 1440, s: !o.big, ...o });

const ARROW = '<svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
// logotip: oltin flakon konturi + AG (egasining logotipi bo‘yicha chizilgan)
const BOTTLE = `<g class="b-line" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="miter"><path pathLength="1" d="M370 110h160v40H370z"/><path pathLength="1" d="M405 150h90v65h-90z"/><path pathLength="1" d="M300 215h300v240H300z"/><path pathLength="1" d="M343 252h214v163H343z"/><path pathLength="1" d="M300 215l43 37M600 215l-43 37M300 455l43-40M600 455l-43-40"/></g>`;
const MONO = `<g class="b-mono" fill="currentColor" font-family="Cormorant,Georgia,serif" font-weight="300"><text x="418" y="362" text-anchor="middle" font-size="150">A</text><text x="478" y="404" text-anchor="middle" font-size="150">G</text></g>`;
const MARK = (cls = 'mark') => `<svg class="${cls}" viewBox="290 100 320 365" aria-hidden="true">${BOTTLE}${MONO}</svg>`;
const INTRO = (t) => `<div class="intro" aria-hidden="true"><svg class="intro-logo" viewBox="150 90 600 690">${BOTTLE}${MONO}<g class="b-word" fill="url(#gold)" text-anchor="middle" font-family="SlabLogo,Rockwell,Georgia,serif" font-weight="500"><text x="450" y="610" font-size="104" letter-spacing="22">AYUPOV</text><text x="450" y="690" font-size="44" letter-spacing="34">GALLERY</text><text class="est" x="450" y="756" font-size="27" letter-spacing="6">EST. 2019</text></g><defs><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d9a8"/><stop offset=".5" stop-color="#c9a46a"/><stop offset="1" stop-color="#9c7843"/></linearGradient></defs></svg><button type="button" class="intro-skip" tabindex="-1">${t(H3.intro)}</button></div>`;

function page(slug, make, opt = {}) {
  LANGS.forEach((lang, i) => {
    const t = (x) => (Array.isArray(x) ? x[i] : x);
    const dir = [lang === 'uz' ? '' : lang, slug].filter(Boolean).join('/');
    const up = '../'.repeat(dir ? dir.split('/').length : 0) || './';
    const root = opt.absolute ? SITE + '/' : up;
    const link = (s = '', l = lang) => root + [l === 'uz' ? '' : l, s].filter(Boolean).join('/') + ([l === 'uz' ? '' : l, s].filter(Boolean).length ? '/' : '');
    const img = (n, alt, o = {}) => `<img src="${root}img/${n}.webp"${o.s ? ` srcset="${root}img/${n}-s.webp 540w, ${root}img/${n}.webp 1080w" sizes="${o.sizes || '(max-width:700px) 50vw, 25vw'}"` : ''} alt="${esc(alt)}" width="${o.w || 1280}" height="${o.h || 720}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}>`;
    const x = { lang, t, link, img, root };
    const body = make(x);
    const { title, desc } = opt.meta;
    const full = slug === '' ? t(title) : `${t(title)} | Ayupov Gallery`;
    const abs = (l) => SITE + '/' + [l === 'uz' ? '' : l, slug].filter(Boolean).map((s) => s + '/').join('');
    const nav = NAV.map(([s, n]) => `<a href="${link(s)}"${slug === s ? ' aria-current="page"' : ''}>${t(n)}</a>`).join('');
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
<meta name="theme-color" content="#0d2219">
<link rel="icon" href="${root}icon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${root}icon-180.png">
<link rel="preload" href="${root}font/cormorant-300-${lang === 'ru' ? 'cyrillic' : 'latin'}.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${root}site.css">
<script>try{if(sessionStorage.getItem('ag-intro')||matchMedia('(prefers-reduced-motion:reduce)').matches)document.documentElement.classList.add('no-intro')}catch(e){}</script>
${opt.ld ? `<script type="application/ld+json">${JSON.stringify(opt.ld(lang, t, abs))}</script>` : ''}
</head>
<body>
${opt.noindex ? '' : INTRO(t)}
<a class="skip" href="#main">${t(UI.skip)}</a>
<header class="top">
  <a class="logo" href="${link()}" aria-label="Ayupov Gallery">${MARK()}<span>Ayupov Gallery</span></a>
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
    ${MARK('foot-mark')}
    <div><p class="foot-name">Ayupov Gallery</p><p class="foot-lead">${t(H3.lead)}</p></div>
    <div class="foot-acts"><a class="btn btn-gold" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="btn btn-ghost" href="${LINKS.admin}">${t(UI.order)}</a></div>
  </div>
  <div class="wrap foot-grid">
    <nav aria-label="${t(UI.pages)}"><h2>${t(UI.pages)}</h2>${nav}<a href="${link('dilmurod-ayupov')}">${t(['Biz haqimizda', 'О нас', 'About us'])}</a><a href="${link('maxfiylik')}">${t(C.PRIVACY.title)}</a></nav>
    <nav aria-label="${t(UI.social)}"><h2>${t(UI.social)}</h2><a href="${LINKS.admin}">Telegram · @Ayupov_Admin</a><a href="${LINKS.channel}" rel="me">${t(['Telegram kanal', 'Telegram-канал', 'Telegram channel'])}</a><a href="${LINKS.instagram}" rel="me">Instagram</a><a href="${LINKS.youtube}" rel="me">YouTube</a><a href="${LINKS.tiktok}" rel="me">TikTok</a></nav>
    <div><h2>${t(['Til', 'Язык', 'Language'])}</h2><div class="foot-langs">${langs}</div></div>
  </div>
  <p class="wrap legal"><span>© ${new Date().getFullYear()} Ayupov Gallery · ${t(['Toshkent', 'Ташкент', 'Tashkent'])}</span><span>Est. 2019</span></p>
</footer>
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
const org = { '@type': 'Store', '@id': SITE + '/#store', name: 'Ayupov Gallery', url: SITE + '/', logo: SITE + '/img/logo.webp', image: SITE + '/share.jpg', foundingDate: '2019', founder: { '@id': SITE + '/#dilmurod' }, address: { '@type': 'PostalAddress', addressLocality: 'Tashkent', addressCountry: 'UZ' }, sameAs: [LINKS.instagram, LINKS.youtube, LINKS.tiktok] };

const head = (t, eyebrow, title, lead, extra = '') => `<section class="head wrap"><p class="eyebrow">${t(eyebrow)}</p><h1>${t(title)}</h1><p class="lead">${t(lead)}</p>${extra}</section>`;
const steps = (t) => `<ol class="steps">${C.SHOP.steps.map(([a, b], i) => `<li><span class="num">0${i + 1}</span><h3>${t(a)}</h3><p>${t(b)}</p></li>`).join('')}</ol>`;
const sizes = (t) => `<dl class="ml">${C.SHOP.size.map(([m, n]) => `<div><dt>${m}</dt><dd>${t(n)}</dd></div>`).join('')}</dl>`;
const deliv = (t) => `<dl class="deliv">${H3.delivRows.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}<div><dt>${t(['Narxi', 'Стоимость', 'Fee'])}</dt><dd class="small">${t(C.SHOP.fee)}</dd></div></dl>`;
const qa = (t, [q, a], open = false) => `<details class="qa"${open ? ' open' : ''}><summary><span>${t(q)}</span><i aria-hidden="true"></i></summary><div class="qa-a"><p>${t(a)}</p></div></details>`;
const ask = (t) => `<section class="ask"><div class="wrap ask-in"><div><h2>${t(H3.ask)}</h2><p>${t(H3.askText)}</p></div><a class="btn btn-gold" href="${LINKS.admin}">${t(UI.order)}</a></div></section>`;

/* ---------- Bosh sahifa ---------- */
page('', (x) => { const { t, link } = x; return `<section class="hero">
  <div class="hero-in wrap">
    <div class="hero-t">
      <p class="eyebrow">Ayupov Gallery · ${t(['Toshkent', 'Ташкент', 'Tashkent'])} · Est. 2019</p>
      <h1>${t(H3.h1)}</h1>
      <p class="hero-lead">${t(H3.lead)}</p>
      <div class="acts"><a class="btn btn-gold" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="btn btn-ghost" href="${LINKS.admin}">${t(UI.order)}</a></div>
    </div>
    <div class="hero-pic">${pimg(x, PHOTOS[0], { eager: 1, big: 1 })}</div>
  </div>
</section>
<section class="gallery wrap">
  <div class="row-head"><h2>${t(['Instagram’dagi parfumlarimiz', 'Ароматы из нашего Instagram', 'Perfumes from our Instagram'])}</h2><a class="link" href="${LINKS.instagram}">@ayupov_gallery${ARROW}</a></div>
  <ul class="pgrid">${PHOTOS.slice(1, 9).map((p) => `<li><a href="https://www.instagram.com/p/${p[0]}/"><span class="ph">${pimg(x, p)}</span><span class="p-n">${p[1]}</span></a></li>`).join('')}</ul>
</section>
<section class="brands wrap">
  <h2 class="eyebrow">${t(H3.brands)}</h2>
  <ul>${C.BRANDS.map((b) => `<li><a href="${LINKS.catalog}">${b}</a></li>`).join('')}</ul>
  <p class="note">${t(H3.brandsNote)}</p>
</section>
<section class="order wrap">
  <div class="row-head"><h2>${t(H3.how)}</h2><a class="link" href="${link('dokon')}">${t(NAV[0][1])}${ARROW}</a></div>
  ${steps(t)}
  <div class="order-sizes"><h3>${t(H3.sizes)}</h3>${sizes(t)}</div>
</section>
<section class="store">
  <div class="store-pics">${pimg(x, PHOTOS[9])}${pimg(x, PHOTOS[10])}</div>
  <div class="wrap store-t"><p class="eyebrow">${t(H3.shopTitle)}</p><h2>${t(H3.deliv)}</h2>${deliv(t)}<p class="store-note">${t(H3.shopText)}</p></div>
</section>
<section class="faq wrap">
  <div class="row-head"><h2>${t(H3.faq)}</h2><a class="link" href="${link('savollar')}">${t(H3.faqAll)}${ARROW}</a></div>
  <div class="qa-list">${[FAQ[0][2][0], FAQ[0][2][1], FAQ[1][2][1], FAQ[2][2][0], FAQ[2][2][1]].map((q, i) => qa(t, q, i === 0)).join('')}</div>
</section>
${ask(t)}`; }, { cls: 'home', meta: { title: C.HOME.title, desc: H3.lead }, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@graph': [{ '@type': 'WebSite', name: 'Ayupov Gallery', url: abs(l), inLanguage: l }, org] }) });

/* ---------- Buyurtma va yetkazish ---------- */
page('dokon', (x) => { const { t } = x; return `${head(t, ['Do‘kon', 'Магазин', 'Shop'], NAV[0][1], C.SHOP.lead, `<div class="acts"><a class="btn" href="${LINKS.catalog}">${t(UI.catalog)}</a><a class="btn btn-line" href="${LINKS.admin}">${t(UI.order)}</a></div>`)}
<section class="wrap block"><h2>${t(H3.how)}</h2>${steps(t)}</section>
<section class="wrap block"><h2>${t(H3.sizes)}</h2>${sizes(t)}</section>
<section class="store">
  <div class="store-pics">${pimg(x, PHOTOS[3])}${pimg(x, PHOTOS[8])}</div>
  <div class="wrap store-t"><p class="eyebrow">${t(H3.shopTitle)}</p><h2>${t(H3.deliv)}</h2>${deliv(t)}</div>
</section>
<section class="wrap block"><h2>${t(C.SHOP.two)}</h2><p class="lead">${t(C.SHOP.twoText)}</p><div class="acts"><a class="btn" href="${LINKS.catalog}">${t(UI.catalog)}</a></div></section>
${ask(t)}`; }, { meta: { title: NAV[0][1], desc: C.SHOP.desc }, ld: () => ({ '@context': 'https://schema.org', ...org }) });

/* ---------- Savollar ---------- */
page('savollar', ({ t }) => `${head(t, ['Savollar', 'Вопросы', 'FAQ'], H3.faq, ['Buyurtma, narx va yetkazish haqida qisqa javoblar.', 'Короткие ответы о заказе, ценах и доставке.', 'Short answers about ordering, prices and delivery.'])}
<section class="wrap faq-page">
  <div class="faq-tools">
    <label class="search"><span class="sr">${t(H3.search)}</span><input type="search" placeholder="${t(H3.search)}" autocomplete="off"></label>
    <div class="filters" role="group" aria-label="${t(['Bo‘limlar', 'Разделы', 'Sections'])}"><button type="button" data-f="all" aria-pressed="true">${t(C.CATS.all)}</button>${FAQ.map(([k, n]) => `<button type="button" data-f="${k}" aria-pressed="false">${t(n)}</button>`).join('')}</div>
  </div>
  ${FAQ.map(([k, n, list]) => `<div class="qa-group" data-g="${k}"><h2>${t(n)}</h2><div class="qa-list">${list.map((q) => qa(t, q)).join('')}</div></div>`).join('')}
  <p class="none" hidden>${t(H3.none)}</p>
</section>
${ask(t)}`, { meta: { title: H3.faq, desc: ['Ayupov Gallery: raspiv, buyurtma, narx va yetkazish bo‘yicha savollar.', 'Ayupov Gallery: вопросы о распиве, заказе, ценах и доставке.', 'Ayupov Gallery: questions about decants, ordering, prices and delivery.'] }, ld: (l, t) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: l, mainEntity: FAQ.flatMap(([, , list]) => list.map(([q, a]) => ({ '@type': 'Question', name: t(q), acceptedAnswer: { '@type': 'Answer', text: t(a) } }))) }) });

/* ---------- Aloqa ---------- */
function socials(t) {
  return `<ul class="soc">${C.CONTACT.pages.map(([n, h, k, d]) => `<li><a href="${LINKS[k]}"${k === 'admin' ? '' : ' rel="me"'}><b>${n}</b><span>${h}</span><em>${t(d)}</em>${ARROW}</a></li>`).join('')}</ul>`;
}
page('aloqa', ({ t }) => `${head(t, ['Aloqa', 'Контакты', 'Contact'], C.CONTACT.title, C.CONTACT.lead, `<div class="acts"><a class="btn" href="${LINKS.admin}">${t(UI.order)}</a></div>`)}
<section class="wrap block">${socials(t)}</section>
<section class="wrap block facts"><h2>${t(['Nima haqida yozish mumkin', 'О чём написать', 'What to write about'])}</h2><dl>${C.CONTACT.topics.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join('')}</dl></section>`, { meta: C.CONTACT });

/* ---------- Biz haqimizda ---------- */
page('dilmurod-ayupov', ({ t, img }) => {
  const A = C.ABOUT;
  return `${head(t, ['Biz haqimizda', 'О нас', 'About us'], A.title, A.lead)}
<section class="wrap block about"><div class="about-pic">${img('logo', 'Ayupov Gallery logotipi', { w: 1200, h: 1200 })}</div><div>${A.text.map((p) => `<p>${t(p)}</p>`).join('')}</div></section>
<section class="wrap block facts"><h2>${t(A.facts)}</h2><dl>${A.factList.map(([k, v]) => `<div><dt>${t(k)}</dt><dd>${t(v)}</dd></div>`).join('')}</dl><p class="note">${t(A.asof)}</p></section>
<section class="wrap block"><h2>${t(UI.social)}</h2>${socials(t)}</section>`;
}, { meta: C.ABOUT, ld: (l, t, abs) => ({ '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: { ...person(abs(l)), description: t(C.ABOUT.lead), worksFor: org } }) });

page('maxfiylik', ({ t, lang }) => `${head(t, ['Maxfiylik', 'Конфиденциальность', 'Privacy'], C.PRIVACY.title, C.PRIVACY.lead)}<section class="wrap block text">${C.PRIVACY.body.map((b) => `<h2>${b[LANGS.indexOf(lang)]}</h2><p>${t(b[3])}</p>`).join('')}</section>`, { meta: C.PRIVACY });
page('404', ({ t, link }) => head(t, ['404', '404', '404'], C.NOTFOUND.title, C.NOTFOUND.lead, `<div class="acts"><a class="btn" href="${link()}">${t(UI.home)}</a></div>`), { meta: { title: C.NOTFOUND.title, desc: C.NOTFOUND.lead }, noindex: true, absolute: true, file: '404.html' });

/* ---------- fayllar ---------- */
fs.cpSync('src', OUT, { recursive: true, filter: (f) => !/fonts(-c)?\.css$/.test(f) && !/share\.jpg$/.test(f) || /share\.jpg$/.test(f) });
fs.writeFileSync(path.join(OUT, 'site.css'), fs.readFileSync('src/fonts.css', 'utf8').replace(/@font-face\s*\{[^}]*Forum[^}]*\}\s*/g, '') + fs.readFileSync('src/fonts-c.css', 'utf8') + "@font-face{font-family:SlabLogo;font-weight:500;font-display:block;src:url(font/slab-logo.woff2) format('woff2')}\n" + fs.readFileSync('src/site.css', 'utf8'));
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `<url><loc>${p[2]}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(pages.length, 'sahifa');
