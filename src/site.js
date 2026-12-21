(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], H = document.documentElement;

  // menyu
  const btn = $('.menu-btn'), top = $('.top');
  const menu = (on) => { H.classList.toggle('open', on); btn.setAttribute('aria-expanded', on); btn.textContent = on ? btn.dataset.close : btn.dataset.open; };
  btn.addEventListener('click', () => menu(!H.classList.contains('open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && H.classList.contains('open')) { menu(false); btn.focus(); } });
  matchMedia('(min-width:1181px)').addEventListener('change', () => menu(false));
  const stage = $('.stage');
  if (stage) new IntersectionObserver(([e]) => top.classList.toggle('solid', !e.isIntersecting), { rootMargin: '-68px 0px 0px' }).observe(stage);

  // video: faqat bosilganda YouTube’dan yuklanadi
  const dlg = $('.player'), frame = $('.player-frame');
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-video]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || !dlg.showModal) return;
    e.preventDefault();
    $('.player-bar p').textContent = a.dataset.title;
    $('.link', dlg).href = a.href;
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${a.dataset.video}?autoplay=1&rel=0`;
    f.title = a.dataset.title; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.replaceChildren(f); dlg.showModal();
  });
  $('.player-bar button').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => frame.replaceChildren());

  // eng ko‘p ko‘rilganlar: qatorga qarab rasm almashadi
  const pics = $$('.most-pic img');
  const box = $('.most-pic');
  if (box) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { pics.forEach((p) => { p.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '600px' }).observe(box);
  $$('.m-row').forEach((r, i) => ['pointerenter', 'focus'].forEach((ev) => r.addEventListener(ev, () => pics.forEach((p, k) => p.classList.toggle('on', k === i)))));

  // video turkumlari (havolada #nisha kabi saqlanadi)
  const fs = $$('.filters button'), items = $$('.cards li'), count = $('.count');
  const pick = (k) => {
    if (!fs.some((b) => b.dataset.f === k)) k = 'all';
    fs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === k));
    items.forEach((li) => { li.hidden = k !== 'all' && !li.dataset.cat.split(' ').includes(k); });
    count.textContent = `${items.filter((li) => !li.hidden).length} ${count.dataset.word}`;
  };
  if (fs.length) {
    fs.forEach((b) => b.addEventListener('click', () => { pick(b.dataset.f); history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname : '#' + b.dataset.f); }));
    pick(location.hash.slice(1));
  }
})();
