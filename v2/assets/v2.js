/* «Статов. Ремонт» — версия 2. Общие части всех страниц:
   набор иконок, шапка и меню, подвал, нижняя панель, карточки объектов,
   блоки цен, галерея и просмотр фото на весь экран.
   Данные — общие с версией 1: ../assets/pricing.js (расценки) и ../assets/objects.js (объекты). */

const ROOT = '../'; // где лежат общие фото и данные относительно страниц v2
const PHONE = '+7 (915) 082-82-21';
const PHONE_HREF = 'tel:+79150828221';
const TG = 'https://web.telegram.org/k/#1510070498';
const WA = 'https://wa.me/79150828221';
const MAXM = 'https://web.max.ru/166056003';
const EMAIL = 'pstatov@yandex.ru';
const EXT = ' target="_blank" rel="noopener"';
const HOURS = 'Ежедневно 9:00–21:00';

/* ---------- иконки: <svg class="i"><use href="#i-имя"/></svg> ---------- */
const ICONS = {
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15v3M8 18h.01M12 18h.01"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  x: '<path d="M7 7l10 10M17 7L7 17"/>',
  area: '<rect x="4" y="4" width="16" height="16" rx="1.5"/><path d="M4 9h3M4 14h3M9 4v3M14 4v3"/>',
  door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18"/><path d="M14.5 12h.01"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
  ruler: '<path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
  pen: '<path d="M4 21h16"/><path d="M14.5 4.5l5 5L9 20H4v-5z"/>',
  roller: '<rect x="3" y="3" width="15" height="6" rx="1.5"/><path d="M18 6h3v6h-9v3"/><rect x="10" y="15" width="4" height="6" rx="1"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 20 3M16 7l3 3M14 9l2 2"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  user: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 11l2 2 4-4"/>',
  team: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.6"/>',
  quote: '<path d="M10 7H6a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 1-3 3M20 7h-4a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3v1a3 3 0 0 1-3 3"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  swipe: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M4 12h16"/>',
  send: '<path d="M21 4 3 11l6 2 2 6 3-4 5 4z"/><path d="M9 13l12-9"/>',
  sofa: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
  compass: '<path d="M12 3v3"/><circle cx="12" cy="8" r="2"/><path d="M11 10 5 21M13 10l6 11M7.5 16.5h9"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M5 5l14 14M19 5L5 19"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  ruble: '<path d="M8 21V3h6a4.5 4.5 0 0 1 0 9H6M6 16h9"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  drop: '<path d="M12 3s7 7.5 7 12a7 7 0 0 1-14 0c0-4.5 7-12 7-12z"/>',
  wall: '<rect x="3" y="4" width="18" height="16"/><path d="M3 9h18M3 15h18M9 4v5M15 9v6M9 15v5"/>',
  floor: '<path d="M3 20 8 4h8l5 16z"/><path d="M5.5 12h13M10 4l-2 16M14 4l2 16"/>',
  ceiling: '<path d="M3 4h18"/><path d="M12 4v5"/><path d="M8 14a4 4 0 0 1 8 0z"/><path d="M12 17v2M7 18l-1 1M17 18l1 1"/>',
  bath: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0"/><path d="M7 20l-1 2M17 20l1 2"/>',
  broom: '<path d="M14 3 9 13"/><path d="M5 13h8l2 8H3z"/><path d="M7 17v4M11 17v4"/>',
  truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  volume: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  max: '<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 16V8l4 5 4-5v8"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v4h16v-4"/>',
  photo: '<rect x="3" y="5" width="18" height="14"/><circle cx="8.5" cy="10" r="1.5"/><path d="M21 16l-5-5-8 8"/>',
  hammer: '<path d="M14 6 4 16l4 4 10-10"/><path d="M12 4l4-2 6 6-2 4-4-4"/>',
};
document.body.insertAdjacentHTML('afterbegin',
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}</defs></svg>`);
const ico = n => `<svg class="i" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* ---------- логотип ---------- */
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

const NAV = [
  ['obekty', 'obekty.html', 'Объекты', 'photo'],
  ['ceny', 'ceny.html', 'Цены', 'ruble'],
  ['calc', 'kalkulyator.html', 'Калькулятор', 'calc'],
  ['process', 'kak-my-rabotaem.html', 'Как мы работаем', 'list'],
  ['kontakty', 'kontakty.html', 'Контакты', 'phone'],
];

function header(active) {
  const cur = k => k === active ? ' aria-current="page"' : '';
  return `
  <header class="hd">
    <div class="wrap">
      <a class="logo" href="index.html" aria-label="Статов. Ремонт — на главную">${LOGO}</a>
      <nav class="hd-nav" aria-label="Основное меню">${NAV.map(([k, h, t]) => `<a href="${h}"${cur(k)}>${t}</a>`).join('')}</nav>
      <div class="hd-right">
        <a class="hd-phone" href="${PHONE_HREF}"><b>${PHONE}</b><small>${HOURS}</small></a>
        <a class="sq call" href="${PHONE_HREF}" aria-label="Позвонить">${ico('phone')}</a>
        <a class="btn primary hd-cta" href="kalkulyator.html">${ico('calc')}Рассчитать</a>
        <button class="sq menu" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Меню">${ico('menu')}</button>
      </div>
    </div>
    <nav class="mnav" id="mnav" aria-label="Меню">
      <a class="m" href="index.html"${cur('home')}><span class="ic">${ico('home')}</span>Главная${ico('arrow')}</a>
      ${NAV.map(([k, h, t, i]) => `<a class="m" href="${h}"${cur(k)}><span class="ic">${ico(i)}</span>${t}${ico('arrow')}</a>`).join('')}
      <div class="mc">
        <a class="btn primary" href="${PHONE_HREF}">${ico('phone')}${PHONE}</a>
        <a class="btn line" href="${TG}"${EXT}>${ico('send')}Telegram</a><a class="btn line" href="${WA}"${EXT}>${ico('chat')}WhatsApp</a><a class="btn line" href="${MAXM}"${EXT}>${ico('max')}MAX</a>
        <a class="btn line" style="grid-column:1/-1" href="mailto:${EMAIL}">${ico('doc')}${EMAIL}</a>
      </div>
      <p class="hours">${ico('clock')}${HOURS}</p>
    </nav>
  </header>`;
}

function footer() {
  return `
  <footer class="ft grid-dark">
    <div class="wrap">
      <div class="about">
        <a class="logo" href="index.html">${LOGO}</a>
        <p>Пётр Статов и бригада. Ремонт квартир и домов в Москве и Подмосковье.</p>
      </div>
      <div><h4>Разделы</h4><ul>${NAV.slice(0, 4).map(([, h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}
        <li><a href="remont-kvartir-pod-klyuch.html">Ремонт под ключ</a></li></ul></div>
      <div><h4>Связь</h4><ul>
        <li><a class="ph" href="${PHONE_HREF}">${PHONE}</a></li>
        <li><a href="${TG}"${EXT}>Telegram</a></li><li><a href="${WA}"${EXT}>WhatsApp</a></li><li><a href="${MAXM}"${EXT}>MAX</a></li>
        <li><a href="mailto:${EMAIL}">${EMAIL}</a></li>
        <li>${HOURS}</li>
      </ul></div>
      <div class="legal">
        <span>ИП Статов П. [уточнить], ИНН 000000000000 · Москва и Московская область</span>
        <span><a href="#">Политика обработки персональных данных</a> · <a href="${ROOT}index.html">Прежняя версия сайта</a></span>
      </div>
    </div>
  </footer>`;
}

/* нижняя панель «Позвонить / Рассчитать» на телефоне; на странице калькулятора — своя */
function bottomBar() {
  return `<nav class="bar" aria-label="Быстрые действия">
    <a class="btn line" href="${PHONE_HREF}">${ico('phone')}Позвонить</a>
    <a class="btn primary" href="kalkulyator.html">${ico('calc')}Рассчитать</a></nav>`;
}

/* ---------- объекты: пути к фото относительно v2 ---------- */
if (window.OBJECTS) window.OBJECTS.forEach(o => o.photos.forEach(p => {
  if (p._v2) return; p._v2 = true;
  ['src', 'md', 'sm'].forEach(k => p[k] = ROOT + p[k]);
}));

const plural = (n, a, b, c) => { const m = n % 10, h = n % 100; return m === 1 && h !== 11 ? a : m >= 2 && m <= 4 && (h < 12 || h > 14) ? b : c; };
const num = n => String(n).replace('.', ',');
const OBJ = {
  months: o => o.months ? `${num(o.months)} мес.` : '',
  from: o => o.kind === 'Дом' ? 'частный дом' : { 'Бетон': 'новостройка, бетон', 'Вторичка': 'вторичное жильё' }[o.state] || o.state,
};

// карточка объекта: фото, ярлык, место, название, 2–4 цифры, ссылка
/* ---------- отзывы (данные — ../assets/reviews.js) ----------
   photo:true — карточка с фото объекта сверху (главная), без фото — для страницы объекта */
function reviewCard(r, opts = {}) {
  const o = window.OBJECTS && window.OBJECTS.find(x => x.slug === r.obj);
  const when = o ? o.year : '';
  const facts = o ? [o.area && `${o.area} м²`, o.months && OBJ.months(o)].filter(Boolean).join(' · ') : '';
  const top = o && opts.photo ? `
    <a class="rv-ph" href="obekt.html?o=${o.slug}" tabindex="-1" aria-hidden="true">
      <img src="${o.coverPhoto.md}" srcset="${o.coverPhoto.sm} 720w, ${o.coverPhoto.md} 1200w" sizes="(min-width:960px) 400px, 85vw" alt="" loading="lazy">
    </a>` : '';
  return `<article class="rv${opts.photo ? '' : ' wide'}">${top}
    ${r.sample ? '<span class="sample">образец</span>' : ''}
    <div class="rv-in">
      <blockquote>${r.text}</blockquote>
      <p class="rv-who"><span class="av" aria-hidden="true">${r.name[0]}</span><span><b>${r.name}</b>${when ? `<small>ремонт в ${when}</small>` : ''}</span></p>
      ${o && opts.photo ? `<a class="rv-obj" href="obekt.html?o=${o.slug}"><span><small>Объект</small><b>${o.title}</b>${facts ? `<small>${facts}</small>` : ''}</span>${ico('arrow')}</a>` : ''}
    </div></article>`;
}

function objCard(o, opts = {}) {
  const c = o.coverPhoto;
  const specs = [
    o.area && `<li>${ico('area')}${o.area} м²</li>`,
    o.months && `<li>${ico('clock')}${OBJ.months(o)}</li>`,
    o.rooms && opts.full && `<li>${ico('door')}${o.rooms} ${plural(o.rooms, 'комната', 'комнаты', 'комнат')}</li>`,
    o.level && opts.full && `<li>${ico('layers')}${o.level === 'Под дизайн-проект' ? 'Дизайн' : o.level}</li>`,
  ].filter(Boolean).join('');
  return `<a class="obj" href="obekt.html?o=${o.slug}">
    <div class="ph"><img src="${c.sm}" srcset="${c.sm} 720w, ${c.md} 1200w" sizes="(min-width:1100px) 380px, (min-width:640px) 46vw, 88vw" alt="${o.title}: ${c.caption}" loading="lazy" width="720" height="540">
      <span class="tag">${o.done ? OBJ.from(o) : 'этапы работ'}</span><span class="cnt">${ico('camera')}${o.photos.length}</span></div>
    <div class="ob"><span class="pl">${o.place} · ${o.year}</span><h3>${o.title}</h3>
      ${specs ? `<ul class="specs">${specs}</ul>` : ''}
      ${opts.full ? `<p>${o.summary}</p>` : ''}
      <span class="link">Смотреть фото${ico('arrow')}</span></div></a>`;
}

/* ---------- цены из модели расценок ---------- */
const REF = { area: 58, rooms: 2, baths: 1, height: 2.7, state: 'concrete' };
function renderPricing() {
  const O = window.OTVES; if (!O) return;
  const fmt = O.fmt, keys = ['base', 'comfort', 'design'];
  const res = Object.fromEntries(keys.map(k => [k, O.compute({ ...REF, ...O.PRESETS[k], level: k })]));
  const mln = n => (n / 1e6).toFixed(1).replace('.', ',') + ' млн ₽';
  const mon = d => num(Math.round(d / 15) / 2) + ' мес.';
  document.querySelectorAll('[data-pm2]').forEach(el => el.textContent = fmt(Math.round(res[el.dataset.pm2].perM2 / 1000) * 1000));
  document.querySelectorAll('[data-ex]').forEach(el => {
    const r = res[el.dataset.ex];
    el.innerHTML = `Двушка 58 м² — около <b>${mln(r.work)}</b> за работу, срок около ${mon(r.days)}`;
  });
  // типовые квартиры строками
  document.querySelectorAll('[data-typical]').forEach(el => {
    const T = [['Студия', 28, 1, 1], ['Однокомнатная', 38, 1, 1], ['Двухкомнатная', 58, 2, 1], ['Трёхкомнатная', 80, 3, 2]];
    el.innerHTML = T.map(([n, a, rooms, baths]) => { const t = O.compute({ ...O.PRESETS.comfort, level: 'comfort', area: a, rooms, baths, state: 'concrete' });
      return `<div class="row"><span class="n">${a} м²</span><span class="t">${n}</span><span class="v">${fmt(Math.round(t.work / 1000) * 1000)} ₽</span><span class="s">срок ${t.days}–${t.days + 15} дней</span></div>`; }).join('');
  });
}

/* ---------- галерея-слайдер ---------- */
function initGallery(root, photos) {
  const slides = root.querySelector('.slides'), thumbs = root.querySelector('.thumbs'), pos = root.querySelector('.pos');
  let list = photos;
  const render = () => {
    slides.innerHTML = list.map((p, i) => `<figure class="slide"><img src="${p.md}" srcset="${p.sm} 720w, ${p.md} 1200w, ${p.src} 2000w" sizes="(min-width:1240px) 1208px, 100vw" alt="${p.caption}" ${i > 1 ? 'loading="lazy"' : ''}><figcaption><span>${p.caption}</span><span class="st${p.stage === 'p' ? ' p' : ''}">${p.stage === 'p' ? 'этап работ' : 'готово'}</span></figcaption></figure>`).join('');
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
  root.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => {
    root.querySelectorAll('.tabs button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    list = b.dataset.f === 'all' ? photos : photos.filter(p => p.stage === b.dataset.f);
    render();
  }));
  slides.addEventListener('click', e => { if (e.target.tagName === 'IMG') openViewer(list, cur()); });
  render();
}

/* ---------- просмотр фото на весь экран с увеличением ---------- */
function openViewer(list, start) {
  const v = document.createElement('div');
  v.className = 'viewer'; v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Просмотр фото');
  v.innerHTML = `<div class="v-top"><span class="v-pos"></span><span class="v-hint"></span><button class="v-close" aria-label="Закрыть">${ico('close')}</button></div>
    <div class="v-strip">${list.map(p => `<figure class="v-slide"><div class="v-zoom"><img src="${p.md}" data-full="${p.src}" alt="${p.caption}"></div><figcaption>${p.caption}</figcaption></figure>`).join('')}</div>
    <button class="v-nav v-prev" aria-label="Предыдущее фото">${ico('prev')}</button><button class="v-nav v-next" aria-label="Следующее фото">${ico('next')}</button>`;
  document.body.appendChild(v); document.documentElement.classList.add('no-scroll');
  const strip = v.querySelector('.v-strip'), pos = v.querySelector('.v-pos');
  const cur = () => Math.round(strip.scrollLeft / strip.clientWidth);
  const full = i => { const img = strip.children[i]?.querySelector('img'); if (img && img.dataset.full) { img.src = img.dataset.full; delete img.dataset.full; } };
  const upd = () => { const i = cur(); pos.textContent = `${i + 1} / ${list.length}`; full(i); };
  const unzoom = () => strip.querySelectorAll('.v-zoom.z').forEach(z => { z.classList.remove('z'); z.scrollTo(0, 0); });
  const go = i => { unzoom(); strip.scrollTo({ left: Math.max(0, Math.min(list.length - 1, i)) * strip.clientWidth, behavior: 'smooth' }); };
  const close = () => { v.remove(); document.documentElement.classList.remove('no-scroll'); document.removeEventListener('keydown', key); window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') go(cur() + 1); if (e.key === 'ArrowLeft') go(cur() - 1); };
  const mouse = matchMedia('(hover:hover)').matches;
  v.querySelector('.v-hint').textContent = mouse ? 'клик — увеличить · Esc — закрыть' : 'двойное нажатие — увеличить';
  let last = 0, dragged = false;
  strip.addEventListener('click', e => {
    if (dragged) { dragged = false; return; }
    const z = e.target.closest('.v-zoom'); if (!z) return;
    const now = Date.now(); const dbl = now - last < 320 || e.detail === 2; last = now;
    if (!dbl && !mouse) return;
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

/* иконка вкладки — валик из логотипа */
(() => {
  const s = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 42 42'><rect width='42' height='42' fill='#14213D'/><g transform='translate(1,1)'><rect x='6' y='8' width='22' height='9' rx='2' fill='#7FA2F0'/><path d='M28 12.5h4v8H20v5' fill='none' stroke='#fff' stroke-width='2.6' stroke-linejoin='round'/><rect x='17' y='25' width='6' height='9' rx='1.5' fill='#fff'/></g></svg>`;
  const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/svg+xml';
  l.href = 'data:image/svg+xml,' + encodeURIComponent(s); document.head.appendChild(l);
})();

/* ---------- сборка страницы ---------- */
document.body.insertAdjacentHTML('afterbegin', header(document.body.dataset.page || ''));
document.body.insertAdjacentHTML('beforeend', footer());
if (!document.body.classList.contains('no-bar')) document.body.insertAdjacentHTML('beforeend', bottomBar());

/* ---------- плавное раскрытие: все <details> на сайте и меню ----------
   Высота блока анимируется от текущей до конечной, содержимое плавно проявляется.
   Повторный клик посреди анимации разворачивает её с текущего места, без рывка. */
const EASE = 'cubic-bezier(.22,.61,.36,1)';
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
document.addEventListener('click', e => {
  const sum = e.target.closest('summary');
  const d = sum && sum.parentElement;
  if (!d || d.tagName !== 'DETAILS' || e.defaultPrevented || calm() || !d.animate) return;
  e.preventDefault();
  const start = d.getBoundingClientRect().height;
  const opening = !d.open || d.classList.contains('closing');
  d._a?.cancel(); d._k?.forEach(k => k.cancel());
  d.classList.remove('closing');
  // конечная высота: меряем в нужном состоянии до отрисовки
  let end;
  if (opening) { d.open = true; end = d.getBoundingClientRect().height; }
  else { d.open = false; end = d.getBoundingClientRect().height; d.open = true; d.classList.add('closing'); }
  const duration = Math.round(Math.min(520, 240 + Math.abs(end - start) * 0.35));
  d.style.overflow = 'hidden';
  const a = d._a = d.animate({ height: [start + 'px', end + 'px'] }, { duration, easing: EASE });
  const k = d._k = [...d.children].filter(c => c !== sum).map(c =>
    c.animate({ opacity: opening ? [0, 1] : [1, 0], transform: opening ? ['translateY(-6px)', 'none'] : ['none', 'translateY(-6px)'] },
      { duration: opening ? duration : duration * 0.7, easing: EASE, fill: 'forwards' }));
  a.onfinish = () => {
    if (d._a !== a) return; // уже запущена новая анимация
    if (!opening) { d.open = false; d.classList.remove('closing'); }
    k.forEach(x => x.cancel());
    d._a = d._k = null; d.style.overflow = '';
  };
});

document.addEventListener('DOMContentLoaded', () => {
  renderPricing();

  // меню на телефоне
  const btn = document.querySelector('.hd .menu'), mnav = document.getElementById('mnav');
  let menuOpen = false;
  btn?.addEventListener('click', () => {
    menuOpen = !menuOpen;
    btn.setAttribute('aria-expanded', String(menuOpen));
    btn.innerHTML = ico(menuOpen ? 'close' : 'menu');
    mnav._a?.cancel();
    if (calm() || !mnav.animate) { mnav.classList.toggle('open', menuOpen); return; }
    if (menuOpen) {
      mnav.classList.add('open');
      mnav._a = mnav.animate({ opacity: [0, 1], transform: ['translateY(-12px)', 'none'] }, { duration: 280, easing: EASE });
    } else {
      mnav._a = mnav.animate({ opacity: [1, 0], transform: ['none', 'translateY(-8px)'] }, { duration: 180, easing: 'ease-in' });
      mnav._a.onfinish = () => mnav.classList.remove('open');
    }
  });

  // нижняя панель прячется, пока на экране главные кнопки страницы ([data-hide-bar])
  const bar = document.querySelector('.bar'), anchor = document.querySelector('[data-hide-bar]');
  if (bar && anchor && 'IntersectionObserver' in window) {
    bar.classList.add('off');
    new IntersectionObserver(([e]) => bar.classList.toggle('off', e.isIntersecting || e.boundingClientRect.top > 0)).observe(anchor);
  }

  // карточки объектов: <div data-objects="all | slug,slug,…" data-full>
  if (window.OBJECTS) document.querySelectorAll('[data-objects]').forEach(el => {
    const want = el.dataset.objects;
    const list = want === 'all' ? window.OBJECTS : want.split(',').map(s => window.OBJECTS.find(o => o.slug === s)).filter(Boolean);
    el.innerHTML = list.map(o => objCard(o, { full: el.hasAttribute('data-full') })).join('');
  });

  // отзывы: <div data-reviews> — все, с фото объектов
  if (window.REVIEWS) document.querySelectorAll('[data-reviews]').forEach(el => {
    el.innerHTML = window.REVIEWS.map(r => reviewCard(r, { photo: true })).join('');
  });

  // формы — в прототипе никуда не отправляются
  document.querySelectorAll('form.form').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const ok = f.querySelector('.form-ok'); ok.style.display = 'flex'; ok.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }));
});
