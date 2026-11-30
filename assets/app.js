/* «Статов. Ремонт» — прототип. Общие шапка/подвал, карточки объектов, галерея.
   В рабочей версии (Astro) это станет компонентами и статическим HTML. */

// Логотип: знак-валик в тёмном квадрате + СТАТОВ / РЕМОНТ.
// --logo-box / --logo-mono / --logo-acc / --logo-sub — цвета (в подвале инверсия).
const LOGO = `<svg viewBox="0 0 160 46" role="img" aria-label="Статов. Ремонт">
  <rect x="0" y="2" width="42" height="42" style="fill:var(--logo-box,#14213D)"/>
  <g transform="translate(1,3)">
    <rect x="6" y="8" width="22" height="9" rx="2" style="fill:var(--logo-acc,#7FA2F0)"/>
    <path d="M28 12.5h4v8H20v5" fill="none" stroke-width="2.6" stroke-linejoin="round" style="stroke:var(--logo-mono,#fff)"/>
    <rect x="17" y="25" width="6" height="9" rx="1.5" style="fill:var(--logo-mono,#fff)"/>
  </g>
  <text x="54" y="22" font-family="'IBM Plex Sans','Segoe UI',Arial,sans-serif" font-weight="600" font-size="21" letter-spacing="2" fill="currentColor">СТАТОВ</text>
  <text x="54.5" y="40" font-family="'IBM Plex Sans','Segoe UI',Arial,sans-serif" font-weight="600" font-size="13.5" letter-spacing="2.6" style="fill:var(--logo-sub,#2B59C3)">РЕМОНТ</text>
</svg>`;
const PHONE = '+7 (900) 000-00-00';
const PHONE_HREF = 'tel:+79000000000';
const NAV = [
  ['obekty', 'obekty.html', 'Объекты'],
  ['ceny', 'ceny.html', 'Цены'],
  ['calc', 'kalkulyator.html', 'Калькулятор'],
  ['process', 'kak-my-rabotaem.html', 'Как мы работаем'],
  ['kontakty', 'kontakty.html', 'Контакты'],
];
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M3 12h18M3 18h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 5l7 7-7 7"/></svg>',
};

function header(active) {
  const links = NAV.map(([k, h, t]) => `<a href="${h}"${k === active ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  return `
  <div class="proto-flag">Прототип · цифры предварительные, отзывы — образцы</div>
  <header class="site-header">
    <div class="wrap">
      <a class="logo" href="index.html" aria-label="Статов. Ремонт — на главную">${LOGO}</a>
      <nav class="nav" aria-label="Основное меню">${links}</nav>
      <div class="header-contact">
        <div class="phone-block"><a class="header-phone" href="${PHONE_HREF}">${PHONE}</a><span class="header-hours">ежедневно 9:00–21:00</span></div>
        <a class="icon-btn call" href="${PHONE_HREF}" aria-label="Позвонить">${I.phone}</a>
        <a class="btn btn-primary header-cta" href="kalkulyator.html">Рассчитать ремонт</a>
        <button class="icon-btn menu-btn" aria-expanded="false" aria-controls="mnav" aria-label="Меню">${I.menu}</button>
      </div>
    </div>
    <nav class="mobile-nav" id="mnav" aria-label="Меню">${links}
      <div class="contacts"><a class="wide" href="${PHONE_HREF}">${PHONE}</a><a href="#">Telegram</a><a href="#">WhatsApp</a><a href="#">MAX</a></div>
    </nav>
  </header>`;
}

function footer() {
  return `
  <footer class="site-footer">
    <div class="wrap">
      <div class="about">
        <a class="logo" href="index.html" style="color:#fff">${LOGO}</a>
        <p style="max-width:36ch">Пётр Статов и бригада. Ремонт квартир и домов в Москве и Подмосковье.</p>
      </div>
      <div><h4>Разделы</h4><ul>
        <li><a href="obekty.html">Объекты</a></li><li><a href="ceny.html">Цены</a></li>
        <li><a href="kalkulyator.html">Калькулятор</a></li>
        <li><a href="kak-my-rabotaem.html">Как мы работаем</a></li>
      </ul></div>
      <div><h4>Связь</h4><ul>
        <li><a href="${PHONE_HREF}" class="mono">${PHONE}</a></li>
        <li><a href="#">Telegram</a></li><li><a href="#">WhatsApp</a></li><li><a href="#">MAX</a></li>
        <li style="color:#8895B3">ежедневно 9:00–21:00</li>
      </ul></div>
      <div class="legal">
        <span>ИП Статов П. [уточнить], ИНН 000000000000 · Москва и Московская область</span>
        <a href="#">Политика обработки персональных данных</a>
      </div>
    </div>
  </footer>`;
}

/* ---------- объекты ---------- */
const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
const num = n => String(n).replace('.', ',');
const OBJ = {
  rooms: o => o.rooms ? `${o.rooms} ${plural(o.rooms, 'комната', 'комнаты', 'комнат')}` : '',
  months: o => o.months ? `${num(o.months)} мес.` : '',
  from: o => o.kind === 'Дом' ? 'частный дом' : { 'Бетон': 'новостройка, бетон', 'Вторичка': 'вторичное жильё' }[o.state] || o.state,
};
// Карточка: площадь, комнаты, срок, исходное состояние, уровень отделки. Цену не показываем.
function objCard(o) {
  const c = o.coverPhoto;
  const facts = [
    ['Площадь', o.area ? `${o.area} м²` : ''], ['Комнат', o.rooms || ''], ['Срок', OBJ.months(o)], ['Отделка', o.level || ''],
  ].filter(([, v]) => v);
  return `<a class="obj" href="obekt.html?o=${o.slug}">
    <div class="img"><img src="${c.sm}" srcset="${c.sm} 720w, ${c.md} 1200w" sizes="(min-width:1100px) 380px, (min-width:640px) 46vw, 88vw" alt="${o.title}: ${c.caption}" loading="lazy" width="720" height="540">
      <span class="tag">${o.done ? OBJ.from(o) : 'этапы работ'}</span><span class="count">${o.photos.length} фото</span></div>
    <div class="ob">
      <span class="yr">${o.place} · ${o.year}</span>
      <h3>${o.title}</h3>
      <dl class="ofacts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <p>${o.summary}</p>
      <span class="more">Смотреть объект <span aria-hidden="true">→</span></span>
    </div></a>`;
}

/* ---------- галерея-слайдер ---------- */
function initGallery(root, photos) {
  const slides = root.querySelector('.slides'), thumbs = root.querySelector('.thumbs'), pos = root.querySelector('.pos');
  let list = photos;
  const render = () => {
    slides.innerHTML = list.map((p, i) => `<figure class="slide"><img src="${p.md}" srcset="${p.sm} 720w, ${p.md} 1200w, ${p.src} 2000w" sizes="(min-width:1200px) 1168px, 100vw" alt="${p.caption}" ${i > 1 ? 'loading="lazy"' : ''}><figcaption><span>${p.caption}</span><span class="st">${p.stage === 'p' ? 'этап работ' : 'готово'}</span></figcaption></figure>`).join('');
    thumbs.innerHTML = list.map((p, i) => `<button type="button" data-i="${i}" aria-label="Фото ${i + 1}"><img src="${p.sm}" alt="" loading="lazy"></button>`).join('');
    slides.scrollLeft = 0; update();
  };
  const cur = () => Math.round(slides.scrollLeft / slides.clientWidth);
  const update = () => {
    const i = cur();
    pos.textContent = `${i + 1} / ${list.length}`;
    thumbs.querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  };
  const go = i => slides.scrollTo({ left: Math.max(0, Math.min(list.length - 1, i)) * slides.clientWidth, behavior: 'smooth' });
  slides.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
  thumbs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); });
  root.querySelector('[data-prev]').addEventListener('click', () => go(cur() - 1));
  root.querySelector('[data-next]').addEventListener('click', () => go(cur() + 1));
  root.querySelectorAll('.gallery-tabs button').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('.gallery-tabs button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    list = b.dataset.f === 'all' ? photos : photos.filter(p => p.stage === b.dataset.f);
    render();
  }));
  // нажатие на фото — просмотр на весь экран
  slides.addEventListener('click', e => { if (e.target.tagName === 'IMG') openViewer(list, cur()); });
  render();
}

/* ---------- просмотр фото на весь экран с увеличением ---------- */
function openViewer(list, start) {
  const v = document.createElement('div');
  v.className = 'viewer'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Просмотр фото');
  v.innerHTML = `<div class="v-top"><span class="v-pos"></span><span class="v-hint">двойное нажатие — увеличить</span><button class="v-close" aria-label="Закрыть">${I.close}</button></div>
    <div class="v-strip">${list.map(p => `<figure class="v-slide"><div class="v-zoom"><img src="${p.md}" data-full="${p.src}" alt="${p.caption}"></div><figcaption>${p.caption}</figcaption></figure>`).join('')}</div>
    <button class="v-nav v-prev" aria-label="Предыдущее фото">${I.prev}</button><button class="v-nav v-next" aria-label="Следующее фото">${I.next}</button>`;
  document.body.appendChild(v); document.documentElement.classList.add('no-scroll');
  const strip = v.querySelector('.v-strip'), pos = v.querySelector('.v-pos');
  const cur = () => Math.round(strip.scrollLeft / strip.clientWidth);
  const full = i => { const img = strip.children[i]?.querySelector('img'); if (img && img.dataset.full) { img.src = img.dataset.full; delete img.dataset.full; } };
  const upd = () => { const i = cur(); pos.textContent = `${i + 1} / ${list.length}`; full(i); };
  const unzoom = () => strip.querySelectorAll('.v-zoom.z').forEach(z => { z.classList.remove('z'); z.scrollTo(0, 0); });
  const go = i => { unzoom(); strip.scrollTo({ left: Math.max(0, Math.min(list.length - 1, i)) * strip.clientWidth, behavior: 'smooth' }); };
  const close = () => { v.remove(); document.documentElement.classList.remove('no-scroll'); document.removeEventListener('keydown', key); window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(cur() + 1); if (e.key === 'ArrowLeft') go(cur() - 1); };
  // двойное нажатие / клик — увеличение в точке нажатия; увеличенное фото двигается пальцем или мышью
  const mouse = matchMedia('(hover:hover)').matches;
  v.querySelector('.v-hint').textContent = mouse ? 'клик — увеличить · Esc — закрыть' : 'двойное нажатие — увеличить';
  let last = 0, dragged = false;
  strip.addEventListener('click', e => {
    if (dragged) { dragged = false; return; }
    const z = e.target.closest('.v-zoom'); if (!z) return;
    const now = Date.now(); const dbl = now - last < 320 || e.detail === 2; last = now;
    if (!dbl && !matchMedia('(hover:hover)').matches) return;
    const img = z.querySelector('img'), r = img.getBoundingClientRect();
    const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    if (z.classList.toggle('z')) requestAnimationFrame(() => { z.scrollLeft = fx * z.scrollWidth - z.clientWidth / 2; z.scrollTop = fy * z.scrollHeight - z.clientHeight / 2; });
  });
  let drag = null;
  strip.addEventListener('mousedown', e => { const z = e.target.closest('.v-zoom.z'); if (z) { drag = { z, x: e.clientX, y: e.clientY, l: z.scrollLeft, t: z.scrollTop, moved: false }; e.preventDefault(); } });
  const mm = e => { if (!drag) return; if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) drag.moved = true; drag.z.scrollLeft = drag.l - (e.clientX - drag.x); drag.z.scrollTop = drag.t - (e.clientY - drag.y); };
  const mu = () => { if (drag?.moved) dragged = true; drag = null; };
  window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu);
  strip.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
  v.querySelector('.v-close').addEventListener('click', close);
  v.querySelector('.v-prev').addEventListener('click', () => go(cur() - 1));
  v.querySelector('.v-next').addEventListener('click', () => go(cur() + 1));
  document.addEventListener('keydown', key);
  strip.scrollLeft = start * strip.clientWidth; upd(); full(start + 1);
  v.querySelector('.v-close').focus();
}

/* ---------- блоки цен из модели расценок (pricing.js) ---------- */
const REF = { area: 58, rooms: 2, baths: 1, height: 2.7, state: 'concrete' };
const PL = {
  walls: { wallpaper: 'обои', paint: 'покраска', decor: 'покраска и декор' },
  floor: { lam: 'ламинат', wood: 'инженерная доска', tile: 'керамогранит' },
  ceiling: { stretch: 'натяжные', gkl: 'гипсокартон', complex: 'многоуровневые' },
  tile: { std: 'обычная плитка', large: 'плитка 60×120', xl: 'плитка 120×60 и больше' },
};
function renderPricing() {
  const O = window.OTVES; if (!O) return;
  const fmt = O.fmt, keys = ['base', 'comfort', 'design'];
  const res = Object.fromEntries(keys.map(k => [k, O.compute({ ...REF, ...O.PRESETS[k], level: k })]));
  document.querySelectorAll('[data-pm2]').forEach(el => el.textContent = fmt(Math.round(res[el.dataset.pm2].perM2 / 1000) * 1000));
  const mln = n => (n / 1e6).toFixed(2).replace(/0$/, '').replace('.', ',') + ' млн ₽';
  const mon = d => num(Math.round(d / 15) / 2) + ' мес.';
  const WHAT = {
    base: 'Аккуратный ремонт без сложных решений: обои, ламинат, натяжные потолки, обычная плитка.',
    comfort: 'Покраска стен, инженерная доска, потолки из гипсокартона, крупная плитка в санузле.',
    design: 'По проекту дизайнера: сложные потолки с подсветкой, декоративные стены, крупноформатная плитка.',
  };
  document.querySelectorAll('[data-price-cards]').forEach(el => {
    el.innerHTML = keys.map(k => { const p = O.PRESETS[k], r = res[k];
      return `<div class="est-card${k === 'comfort' ? ' hl' : ''}"><h3>${p.title}</h3>
        <span class="t">${fmt(Math.round(r.perM2 / 1000) * 1000)} ₽ <small>за м²</small></span>
        <p class="what">${WHAT[k]}</p>
        <p class="ex">Например, двухкомнатная 58 м² — около <b>${mln(r.work)}</b> за работу, срок около ${mon(r.days)}</p>
        <a href="kalkulyator.html#${k}">Посчитать свою квартиру →</a></div>`; }).join('');
  });
  document.querySelectorAll('[data-stage-groups]').forEach(el => {
    const r = res.comfort, s = n => r.stages.filter(x => n.includes(x.n)).reduce((a, x) => a + x.sum, 0);
    const G = [['Подготовка и перегородки', [1, 2], ['защита лифта и подъезда, вывоз мусора', 'новые стены и проёмы'], 10],
               ['Электрика и сантехника', [3, 4], ['щиток, провода, розетки и свет', 'трубы, канализация, вытяжка'], 14],
               ['Стены, полы, потолки, санузел', [5, 6, 7, 8], ['выравнивание стен и пола', 'плитка в санузле', 'потолки'], 56],
               ['Отделка и сдача', [9, 10, 11, 12], ['покраска или обои, напольное покрытие, двери', 'розетки, сантехника, уборка'], 30]];
    el.innerHTML = G.map(([t, ids, li, d], i) => { const v = s(ids), pc = v / r.work * 100;
      return `<div class="stage"><span class="n">Этап ${i + 1}</span><h3>${t}</h3>
        <ul>${li.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="foot">
          <dl class="kv"><div><dt>Стоимость</dt><dd>${fmt(v)} ₽</dd></div><div><dt>Срок</dt><dd>около ${d} дней</dd></div></dl>
          <div class="bar" aria-hidden="true"><i style="width:${pc.toFixed(1)}%"></i></div>
          <span class="cap">${Math.round(pc)} % от всей суммы</span></div></div>`; }).join('');
    const note = document.querySelector('[data-stage-note]');
    if (note) note.innerHTML = `Всего за работу ${fmt(r.work)} ₽, около ${mon(r.days)} Материалы — отдельно, по чекам.`;
  });
  document.querySelectorAll('[data-typical]').forEach(el => {
    const T = [['Студия', 28, 1, 1], ['Однокомнатная', 38, 1, 1], ['Двухкомнатная', 58, 2, 1], ['Трёхкомнатная', 80, 3, 2]];
    el.innerHTML = T.map(([n, a, rooms, baths]) => { const t = O.compute({ ...O.PRESETS.comfort, level: 'comfort', area: a, rooms, baths, state: 'concrete' });
      return `<div class="row"><span class="n">${a} м²</span><span class="t">${n}</span><span class="v">${fmt(t.work)} ₽</span><span class="s">срок ${t.days}–${t.days + 15} дн.</span></div>`; }).join('');
  });
}

// иконка вкладки — тот же валик
(() => {
  const ico = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 42'><rect width='42' height='42' fill='#14213D'/><g transform='translate(1,1)'><rect x='6' y='8' width='22' height='9' rx='2' fill='#7FA2F0'/><path d='M28 12.5h4v8H20v5' fill='none' stroke='#fff' stroke-width='2.6' stroke-linejoin='round'/><rect x='17' y='25' width='6' height='9' rx='1.5' fill='#fff'/></g></svg>`;
  const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml';
  l.href = 'data:image/svg+xml,' + encodeURIComponent(ico); document.head.appendChild(l);
})();

document.addEventListener('DOMContentLoaded', () => {
  renderPricing();
  document.body.insertAdjacentHTML('afterbegin', header(document.body.dataset.page || ''));
  document.body.insertAdjacentHTML('beforeend', footer());

  const btn = document.querySelector('.menu-btn'), mnav = document.getElementById('mnav');
  btn?.addEventListener('click', () => {
    const open = mnav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.innerHTML = open ? I.close : I.menu;
  });

  // карточки объектов: <div data-objects="all|latest:3|done">
  if (window.OBJECTS) document.querySelectorAll('[data-objects]').forEach(el => {
    const [mode, n] = el.dataset.objects.split(':');
    let list = window.OBJECTS;
    if (mode === 'done') list = list.filter(o => o.done >= 4);
    if (mode === 'pick') list = n.split(',').map(s => window.OBJECTS.find(o => o.slug === s)).filter(Boolean);
    else if (n) list = list.slice(0, +n);
    el.innerHTML = list.map(objCard).join('');
  });
  document.querySelectorAll('[data-object-count]').forEach(el => el.textContent = window.OBJECTS?.length ?? '');

  // фильтры каталога
  const fbtns = document.querySelectorAll('.filters button');
  fbtns.forEach(b => b.addEventListener('click', () => {
    fbtns.forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('[data-tags]').forEach(card => {
      card.hidden = !(b.dataset.f === 'all' || card.dataset.tags.split(' ').includes(b.dataset.f));
    });
  }));

  // форма — в прототипе никуда не отправляется
  document.querySelectorAll('form.form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    f.querySelector('.form-ok').style.display = 'block';
  }));
});
