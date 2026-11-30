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
  <text x="54" y="25" font-family="'IBM Plex Sans','Segoe UI',Arial,sans-serif" font-weight="600" font-size="21" letter-spacing="2.5" fill="currentColor">СТАТОВ</text>
  <text x="55" y="40" font-family="'IBM Plex Mono',Consolas,monospace" font-weight="500" font-size="10.5" letter-spacing="2.4" style="fill:var(--logo-sub,#2B59C3)">РЕМОНТ</text>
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
const fmtMoney = n => n >= 1e6 ? (n / 1e6).toFixed(2).replace('.', ',').replace(/0$/, '') + ' млн ₽' : Math.round(n / 1000) + ' тыс. ₽';
function specLine(o) {
  const a = o.area ? `<span>${o.area} м²</span>` : '';
  const d = o.days ? `<span>${o.days} дн.</span>` : '';
  const b = o.budget ? `<span>${fmtMoney(o.budget)}</span>` : '';
  return `<div class="spec"><span>${o.kind}</span>${a}${d}${b}<span>${o.year}</span></div>`;
}
function objCard(o) {
  const c = o.coverPhoto;
  return `<a class="obj" href="obekt.html?o=${o.slug}" data-tags="${o.kind === 'Дом' ? 'house' : 'flat'} ${o.done ? 'done' : 'process'} ${o.state === 'Вторичка' ? 'old' : 'new'}">
    <div class="img"><img src="${c.sm}" alt="${o.title}: ${c.caption}" loading="lazy" width="640" height="480">
      ${o.done ? '' : '<span class="tag">этапы работ</span>'}<span class="count">${o.photos.length} фото</span></div>
    <h3>${o.title}</h3>${specLine(o)}<p>${o.summary}</p></a>`;
}

/* ---------- галерея-слайдер ---------- */
function initGallery(root, photos) {
  const slides = root.querySelector('.slides'), thumbs = root.querySelector('.thumbs'), pos = root.querySelector('.pos');
  let list = photos;
  const render = () => {
    slides.innerHTML = list.map((p, i) => `<figure class="slide"><img src="${p.src}" srcset="${p.sm} 640w, ${p.src} 1600w" sizes="(min-width:1200px) 1168px, 100vw" alt="${p.caption}" ${i > 1 ? 'loading="lazy"' : ''}><figcaption><span>${p.caption}</span><span class="st">${p.stage === 'p' ? 'этап работ' : 'готово'}</span></figcaption></figure>`).join('');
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
  render();
}

/* ---------- блоки цен из модели расценок (pricing.js) ---------- */
const REF = { area: 58, rooms: 2, baths: 1, height: 2.7, state: 'concrete' };
const PL = {
  walls: { wallpaper: 'обои', paint: 'покраска', decor: 'покраска и декор' },
  floor: { lam: 'ламинат', wood: 'инженерная доска', tile: 'керамогранит' },
  ceiling: { stretch: 'натяжные', gkl: 'ГКЛ', complex: 'ГКЛ многоуровневые' },
  tile: { std: 'стандартная плитка', large: 'керамогранит 60×120', xl: '120×60, запил 45°' },
};
function renderPricing() {
  const O = window.OTVES; if (!O) return;
  const fmt = O.fmt, keys = ['base', 'comfort', 'design'];
  const res = Object.fromEntries(keys.map(k => [k, O.compute({ ...REF, ...O.PRESETS[k], level: k })]));
  document.querySelectorAll('[data-pm2]').forEach(el => el.textContent = fmt(Math.round(res[el.dataset.pm2].perM2 / 1000) * 1000));
  document.querySelectorAll('[data-price-cards]').forEach(el => {
    el.innerHTML = keys.map(k => { const p = O.PRESETS[k], r = res[k];
      return `<div class="est-card${k === 'comfort' ? ' hl' : ''}"><h3>${p.title}</h3>
        <span class="t">${fmt(Math.round(r.perM2 / 1000) * 1000)} ₽<small> / м²</small></span>
        <span class="per">2-комн. 58 м²: ${fmt(r.work)} ₽ · ${r.days}–${r.days + 15} дн.</span>
        <dl><dt>Стены</dt><dd>${PL.walls[p.walls]}</dd><dt>Полы</dt><dd>${PL.floor[p.floor]}</dd><dt>Санузел</dt><dd>${PL.tile[p.tile]}</dd><dt>Потолки</dt><dd>${PL.ceiling[p.ceiling]}</dd></dl>
        <a href="kalkulyator.html#${k}">Посчитать в калькуляторе →</a></div>`; }).join('');
  });
  document.querySelectorAll('[data-stage-groups]').forEach(el => {
    const r = res.comfort, s = n => r.stages.filter(x => n.includes(x.n)).reduce((a, x) => a + x.sum, 0);
    const G = [['01–02', 'Подготовка и перегородки', [1, 2], ['защита общих зон, вынос мусора', 'перегородки, проёмы'], 10],
               ['03–04', 'Инженерия', [3, 4], ['электрика: щит, линии, точки', 'вода, канализация, вентиляция'], 14],
               ['05–08', 'Черновая отделка', [5, 6, 7, 8], ['штукатурка, стяжка', 'гидроизоляция и плитка санузлов', 'потолки'], 56],
               ['09–12', 'Чистовая отделка и сдача', [9, 10, 11, 12], ['стены, полы, двери', 'розетки, сантехника, уборка'], 30]];
    el.innerHTML = G.map(([n, t, ids, li, d]) => { const v = s(ids), pc = v / r.work * 100;
      return `<div class="stage"><div class="top"><span class="n">${n}</span><span class="mono" style="font-size:14px">${fmt(v)} ₽</span></div><h3>${t}</h3>
        <ul>${li.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="foot"><div class="bar"><i style="width:${pc.toFixed(1)}%"></i></div><div class="meta"><span>${pc.toFixed(1).replace('.', ',')} %</span><span>≈ ${d} дней</span></div></div></div>`; }).join('');
    const note = document.querySelector('[data-stage-note]');
    if (note) note.innerHTML = `Итого работы ${fmt(r.work)} ₽, около ${r.days} дней. Материалы — отдельно, по чекам. <a href="kalkulyator.html#comfort">Открыть в калькуляторе →</a>`;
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
