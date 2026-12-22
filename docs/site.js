(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], H = document.documentElement;

  // kirish animatsiyasi: sessiyada bir marta, bosilsa o'tkazib yuboriladi
  const intro = $('.intro');
  if (intro && !H.classList.contains('no-intro')) {
    const done = () => { intro.classList.add('gone'); try { sessionStorage.setItem('ag-intro', '1'); } catch (e) {} };
    intro.addEventListener('animationend', (e) => { if (e.target === intro) done(); });
    intro.addEventListener('click', done);
    addEventListener('keydown', (e) => { if (e.key === 'Escape') done(); }, { once: true });
    setTimeout(done, 4600);
  }

  // menyu
  const btn = $('.menu-btn');
  const menu = (on) => { H.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); btn.textContent = on ? btn.dataset.close : btn.dataset.open; };
  btn.addEventListener('click', () => menu(!H.classList.contains('open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && H.classList.contains('open')) { menu(false); btn.focus(); } });
  matchMedia('(min-width:1101px)').addEventListener('change', () => menu(false));

  // Telegram: tayyor matn bilan chatni ochish (t.me/<user>?text=), zaxira sifatida nusxalash
  const TG = 'Ayupov_Admin';
  const tg = (text) => { try { navigator.clipboard && navigator.clipboard.writeText(text); } catch (e) {} location.href = 'https://t.me/' + TG + '?text=' + encodeURIComponent(text); };
  $$('.ask-form').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const q = f.q.value.trim(); if (!q) { f.q.focus(); return; } tg(f.dataset.hi + '\n' + q); }));

  // katalog
  const cat = $('[data-cat]');
  if (cat) {
    const T = JSON.parse($('#cat-i18n').textContent), ROOT = $('link[rel=stylesheet]').getAttribute('href').replace('site.css', '');
    const fmt = (n) => n.toLocaleString('ru-RU').replace(/\u00a0/g, ' ') + ' ' + T.sum;
    const list = $('.cards', cat), more = $('.more', cat), cnt = $('.cat-count', cat), none = $('.none', cat), q = $('input[name=q]', cat), sel = $('select[name=b]', cat), tabs = $$('[data-shop]', cat);
    let DATA = null, shop = 'gallery', shown = 24, hits = [];
    const P = new URLSearchParams(location.search);
    if (P.get('b')) sel.value = P.get('b');
    if (P.get('s') === 'cosmetics') shop = 'cosmetics';
    const norm = (s) => (s || '').toLowerCase().replace(/[‘’ʻʼ'`]/g, '');
    const card = (p) => {
      const img = p.i ? `<img src="${ROOT}cat/${p.id}.webp" alt="" width="440" height="440" loading="lazy" decoding="async">` : `<span class="noimg">${p.b || 'Ayupov Gallery'}</span>`;
      const st = p.a === 'soldout' ? `<p class="st out">${T.out}</p>` : p.a === 'check' ? `<p class="st">${T.check}</p>` : '';
      const opts = p.o.map(([ml, sum, ok]) => `<button type="button" class="opt" data-id="${p.id}" data-ml="${ml}"${ok && p.a !== 'soldout' ? '' : ' disabled'}><b>${ml} ml</b><span>${fmt(sum)}</span></button>`).join('');
      return `<li class="card"><div class="c-pic">${img}</div><div class="c-t"><p class="c-b">${p.b}</p><h3>${p.n}${p.c ? ` <small>${p.c}</small>` : ''}</h3>${p.no && p.no.length ? `<p class="c-no">${p.no.join(' · ')}</p>` : ''}${st}<div class="opts">${opts}</div></div></li>`;
    };
    const draw = () => { list.innerHTML = hits.slice(0, shown).map(card).join(''); more.hidden = hits.length <= shown; none.hidden = hits.length > 0; cnt.textContent = hits.length ? hits.length + ' ' + (T.lang === 'ru' ? 'ароматов' : T.lang === 'en' ? 'perfumes' : 'ta parfum') : ''; };
    const run = () => {
      const s = norm(q.value.trim()), b = sel.value;
      hits = DATA.s[shop].filter((p) => (!b || p.b === b) && (!s || norm(p.b + ' ' + p.n).includes(s)));
      hits.sort((x, y) => (x.a === 'soldout') - (y.a === 'soldout'));
      shown = 24; draw();
    };
    tabs.forEach((x) => x.addEventListener('click', () => { shop = x.dataset.shop; tabs.forEach((y) => y.setAttribute('aria-pressed', y === x)); run(); }));
    tabs.forEach((y) => y.setAttribute('aria-pressed', y.dataset.shop === shop));
    q.addEventListener('input', run); sel.addEventListener('change', run);
    more.addEventListener('click', () => { shown += 24; draw(); });

    // savat (brauzerda saqlanadi)
    let cart = []; try { cart = JSON.parse(localStorage.getItem('ag-cart') || '[]'); } catch (e) {}
    const cbtn = $('.cart-btn'), box = $('#cart'), cl = $('.cart-list'), form = $('.cart-form'), err = $('.cart-err');
    const find = (id) => DATA && (DATA.s.gallery.find((p) => p.id === id) || DATA.s.cosmetics.find((p) => p.id === id));
    const nm = (p) => (p.b && !p.n.toLowerCase().startsWith(p.b.toLowerCase()) ? p.b + ' ' : '') + p.n;
    const line = (c) => { const p = find(c.id); const o = p && p.o.find((o) => o[0] === c.ml); return p && o ? { p, sum: o[1] } : null; };
    const save = () => { try { localStorage.setItem('ag-cart', JSON.stringify(cart)); } catch (e) {} };
    const paint = () => {
      const rows = cart.map((c) => ({ c, l: line(c) })).filter((r) => r.l);
      const n = rows.reduce((a, r) => a + r.c.k, 0), sum = rows.reduce((a, r) => a + r.c.k * r.l.sum, 0);
      cbtn.hidden = !n; $('.cart-n').textContent = n;
      cl.innerHTML = rows.map(({ c, l }, i) => `<li><div><b>${nm(l.p)}</b><span>${c.ml} ml · ${fmt(l.sum)}</span></div><div class="qty"><button type="button" data-q="${i}" data-d="-1" aria-label="−">−</button><output>${c.k}</output><button type="button" data-q="${i}" data-d="1" aria-label="+">+</button><button type="button" class="rm" data-rm="${i}">${T.remove}</button></div></li>`).join('');
      $('.cart-empty').hidden = rows.length > 0; form.hidden = !rows.length; $('.cart-total b').textContent = fmt(sum);
    };
    const open = (on) => { box.hidden = !on; cbtn.setAttribute('aria-expanded', on); document.body.classList.toggle('lock', on); if (on) $('.cart-x').focus(); else cbtn.focus(); };
    list.addEventListener('click', (e) => {
      const b = e.target.closest('.opt'); if (!b) return;
      const id = b.dataset.id, ml = +b.dataset.ml, c = cart.find((c) => c.id === id && c.ml === ml);
      if (c) c.k++; else cart.push({ id, ml, k: 1 });
      save(); paint(); b.classList.add('ok'); const sp = b.querySelector('span'), was = sp.textContent; sp.textContent = T.added; setTimeout(() => { b.classList.remove('ok'); sp.textContent = was; }, 1100);
    });
    cl.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.rm) cart.splice(+b.dataset.rm, 1); else { const c = cart[+b.dataset.q]; c.k = Math.max(1, Math.min(20, c.k + +b.dataset.d)); }
      save(); paint();
    });
    cbtn.addEventListener('click', () => open(true));
    $('.cart-x').addEventListener('click', () => open(false));
    box.addEventListener('click', (e) => { if (e.target === box) open(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) open(false); });
    const text = () => {
      const rows = cart.map((c) => ({ c, l: line(c) })).filter((r) => r.l), f = form.elements;
      const sum = rows.reduce((a, r) => a + r.c.k * r.l.sum, 0);
      return [T.order + ' (ayupovgallery):', ...rows.map(({ c, l }, i) => `${i + 1}. ${nm(l.p)} ${c.ml} ml × ${c.k} = ${fmt(c.k * l.sum)}`), `${T.total}: ${fmt(sum)}`, '', `${T.name}: ${f.name.value.trim()}`, `${T.phone}: ${f.phone.value.trim()}`, f.city.value.trim() ? `${T.city}: ${f.city.value.trim()}` : null, f.note.value.trim() ? `${T.note}: ${f.note.value.trim()}` : null].filter((x) => x !== null).join('\n');
    };
    form.addEventListener('submit', (e) => { e.preventDefault(); const f = form.elements; const bad = !f.name.value.trim() ? f.name : f.phone.value.replace(/\D/g, '').length < 7 ? f.phone : null; err.hidden = !bad; if (bad) { bad.focus(); return; } tg(text()); });
    $('.copy', form).addEventListener('click', (e) => { try { navigator.clipboard.writeText(text()); const b = e.currentTarget, w = b.textContent; b.textContent = T.copied; setTimeout(() => (b.textContent = w), 1500); } catch (x) {} });

    fetch(ROOT + 'catalog.json').then((r) => r.json()).then((d) => { DATA = d; run(); paint(); });
  }

  // savollar: qidiruv va bo'limlar
  const input = $('.search input'), fs = $$('.filters button'), groups = $$('.qa-group'), none = $('.none');
  if (input && groups.length) {
    let cat = 'all';
    const norm = (s) => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '');
    const run = () => {
      const q = norm(input.value.trim());
      let shown = 0;
      groups.forEach((g) => {
        let n = 0;
        $$('.qa', g).forEach((d) => { const ok = (cat === 'all' || g.dataset.g === cat) && (!q || norm(d.textContent).includes(q)); d.hidden = !ok; if (ok) n++; if (ok && q) d.open = true; });
        g.hidden = !n; shown += n;
      });
      none.hidden = shown > 0;
    };
    input.addEventListener('input', run);
    fs.forEach((b) => b.addEventListener('click', () => { cat = b.dataset.f; fs.forEach((x) => x.setAttribute('aria-pressed', x === b)); run(); }));
    const h = location.hash.slice(1); if (fs.some((b) => b.dataset.f === h)) fs.find((b) => b.dataset.f === h).click();
  }
})();
