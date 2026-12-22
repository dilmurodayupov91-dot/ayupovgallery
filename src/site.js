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

  // savollar: qidiruv va bo'limlar
  const input = $('.search input'), fs = $$('.filters button'), groups = $$('.qa-group'), none = $('.none');
  if (input) {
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
