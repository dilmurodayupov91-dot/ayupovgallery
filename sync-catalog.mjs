// Katalogni egasining do‘kon API’sidan oladi: node sync-catalog.mjs  ->  src/catalog.json
// Faqat o‘qish (GET). Narx, hajm va mavjudlik shu yerdan, hech narsa o‘ylab topilmaydi.
import fs from 'node:fs';
const API = 'https://ayupovbogi.com';
const SHOPS = { gallery: 'Ayupov Gallery', cosmetics: 'Ayupov Cosmetics' };
const out = { updated: new Date().toISOString(), shops: {} };
for (const shop of Object.keys(SHOPS)) {
  const list = [];
  let offset = 0;
  for (let guard = 0; guard < 60 && offset !== null && offset !== undefined; guard++) {
    const r = await fetch(`${API}/shop-api/catalog?q=&filter=&offset=${offset}&shop=${shop}`, { headers: { accept: 'application/json' } });
    if (!r.ok) throw new Error(`${shop} ${offset}: ${r.status}`);
    const j = await r.json();
    for (const p of j.products) {
      const f = p.fragranceProfile || {};
      const top = (f.pyramid || []).flatMap((l) => l.notes || []).map((n) => n.name).slice(0, 3);
      list.push({
        id: p.id,
        brand: f.brand || '',
        name: f.displayName || p.name,
        conc: f.concentrationShort || '',
        aud: f.audience || '',
        fam: f.family || '',
        desc: f.description || '',
        notes: top.length ? top : (p.fragranceNoteDetails || []).map((n) => n.name).slice(0, 3),
        img: p.image ? API + p.image : '',
        avail: p.availability,
        opts: (p.options || []).map((o) => ({ k: o.key, t: o.type, ml: o.ml, sum: o.amount, ok: !!o.available })),
      });
    }
    offset = j.next;
  }
  out.shops[shop] = { name: SHOPS[shop], items: list };
  console.log(shop, list.length);
}
fs.writeFileSync('src/catalog.json', JSON.stringify(out));
