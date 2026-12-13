/* «Статов. Ремонт» — расчёты и данные из data/content.js.
   makeEngine(content) → { R, PRESETS, STAGES, LEVELS, rate, compute, fmt }.
   Расценки берутся из content.works: у каждой работы своя цена для каждого уровня.
   Логика калькулятора (какие работы и в каком объёме) — здесь, в коде;
   цены, названия, единицы и наборы уровней — в content.js (правятся в админке). */

function makeEngine(C) {
  const R = {};
  C.works.forEach(w => R[w.key] = w);
  const LEVELS = C.levels;
  const PRESETS = {};
  LEVELS.forEach(l => PRESETS[l.key] = { ...C.presets[l.key], title: l.title });
  const STAGES = C.stages;
  const rate = (key, lvl) => (R[key] && +R[key][lvl]) || 0;

  const DEFAULT_INPUT = { area: 58, rooms: 2, baths: 1, height: 2.7, state: 'concrete', partitions: null, level: 'comfort', ...PRESETS.comfort };

  function compute(input) {
    const i = { ...DEFAULT_INPUT, ...input };
    const lvl = PRESETS[i.level] ? i.level : 'comfort';
    const clamp = (v, lo, hi, def) => { v = +v; return isFinite(v) ? Math.min(hi, Math.max(lo, v)) : def; };
    const A = clamp(i.area, 15, 1000, 58);
    i.baths = Math.round(clamp(i.baths, 1, 4, 1)); i.rooms = Math.round(clamp(i.rooms, 1, 8, 2)); i.height = clamp(i.height, 2.4, 4, 2.7);
    i.led = clamp(i.led, 0, 500, 0); i.installations = Math.round(clamp(i.installations, 0, 6, 0));
    // санузлы не могут занимать больше трети квартиры, плитка — больше половины стен
    const bathFloor = Math.min(4.5 * i.baths, A * 0.3);
    const dryFloor = Math.max(0, A - bathFloor);
    const kitchenFloor = Math.min(14, A * 0.18);
    const wallsAll = A * 2.6 * (i.height / 2.7);
    const tileArea = Math.min(28 * i.baths, wallsAll * 0.5);
    const walls = Math.max(0, wallsAll - tileArea + bathFloor);
    const perimeter = A * 1.1;
    const windows = i.rooms + 1;
    const doors = i.rooms + i.baths + 1;
    const points = Math.round(A * ({ std: 1.4, ext: 1.7, project: 2.1 }[i.electric] || 1.7));
    const wb = i.state === 'whitebox', old = i.state === 'secondary';
    const partitions = i.partitions != null && i.partitions !== '' ? clamp(i.partitions, 0, 1000, 0) : (wb ? 0 : Math.round(A * 0.35));

    const st = STAGES.map((name, n) => ({ n: n + 1, name, items: [], sum: 0 }));
    const add = (stage, key, qty) => {
      qty = Math.round(qty * 10) / 10;
      if (!(qty > 0) || !R[key] || !st[stage - 1]) return;
      const price = rate(key, lvl);
      st[stage - 1].items.push({ key, name: R[key].name, unit: R[key].unit, qty, price, sum: Math.round(qty * price) });
    };

    add(1, 'protect', A);
    if (old) add(1, 'demolition', A);
    add(2, 'partitions', partitions);
    add(3, 'panel', 1);
    add(3, 'elPoint', wb ? Math.round(points * 0.5) : points);
    add(3, 'lowVoltage', 1);
    add(3, 'ledStrip', +i.led);
    add(4, 'plumbBath', i.baths);
    add(4, 'plumbKitchen', 1);
    add(4, 'installation', +i.installations);
    if (i.drain) add(4, 'drain', 1);
    if (i.vent) add(4, 'vent', 1);
    if (!wb) add(5, 'plaster', walls + tileArea);
    if (!wb) add(6, 'screed', dryFloor);
    add(6, 'floorHeat', { none: 0, bath: bathFloor, bathKitchen: bathFloor + kitchenFloor }[i.heat] || 0);
    add(7, 'waterproof', 8 * i.baths);
    add(7, { std: 'tileStd', large: 'tileLarge', xl: 'tileXL' }[i.tile], tileArea);
    if (i.backsplash) add(7, 'backsplash', 3);
    add(8, { stretch: 'ceilStretch', gkl: 'ceilGkl', complex: 'ceilComplex' }[i.ceiling], A);
    if (i.walls === 'wallpaper') { add(9, 'puttyWall', walls); add(9, 'wallpaper', walls); }
    if (i.walls === 'paint') { add(9, 'puttyPaint', walls); add(9, 'paint', walls); }
    if (i.walls === 'decor') { add(9, 'puttyPaint', walls); const ds = Math.min(1, Math.max(0.01, +i.decorShare || 0.25)); add(9, 'paint', walls * (1 - ds)); add(9, 'decor', walls * ds); }
    add(9, 'slopes', windows);
    add(10, { lam: 'floorLam', wood: 'floorWood', tile: 'floorTile' }[i.floor], dryFloor - kitchenFloor);
    add(10, 'floorTile', kitchenFloor);
    add(11, i.doors === 'hidden' ? 'doorHidden' : 'doorStd', doors);
    add(11, i.skirt === 'shadow' ? 'skirtShadow' : 'skirtStd', perimeter);
    add(12, 'elFinish', points);
    add(12, 'plumbFinish', i.baths);
    add(12, 'clean', A);

    st.forEach(s => s.sum = s.items.reduce((a, b) => a + b.sum, 0));
    const stages = st.filter(s => s.items.length);
    const work = stages.reduce((a, s) => a + s.sum, 0);
    const levelK = { base: 1, comfort: 1.15, design: 1.35 }[lvl] || 1.15;
    const days = Math.round(30 + A * 1.2 * levelK + (old ? 10 : 0) - (wb ? 15 : 0));
    return { input: { ...i, area: A }, stages, work, perM2: Math.round(work / A / 100) * 100, days, acts: stages.length > 8 ? 6 : 5 };
  }

  const fmt = n => Math.round(n).toLocaleString('ru-RU');
  return { R, PRESETS, STAGES, LEVELS, rate, compute, fmt };
}

/* Объекты: фото лежат в media/objects/<slug>/<n>.jpg (до 2000 px по длинной стороне), <n>-md.jpg (1200), <n>-sm.jpg (720); первое фото — обложка.
   w/h — размер полного файла; по нему считаются реальные ширины для srcset. v — метка версии файла (сброс кэша). */
function buildObjects(C) {
  const lv = {}; (C.levels || []).forEach(l => lv[l.key] = l.title);
  return (C.objects || []).map(src => {
    const o = { ...src };
    o.levelTitle = lv[o.level] || o.level || '';
    o.photos = (src.photos || []).map((p, i) => {
      const q = p.v ? `?v=${p.v}` : '', base = `media/objects/${o.slug}/${p.n}`;
      const w = +p.w || 0, h = +p.h || 0, long = Math.max(w, h);
      const wAt = L => long ? Math.round(w * Math.min(1, L / long)) : L;
      return { stage: p.stage, caption: p.caption || '', i, w, h, src: `${base}.jpg${q}`, md: `${base}-md.jpg${q}`, sm: `${base}-sm.jpg${q}`,
        ws: [wAt(720), wAt(1200), w || 2000] };
    });
    o.coverPhoto = o.photos[0];
    o.done = o.photos.filter(p => p.stage === 'd').length;
    o.process = o.photos.filter(p => p.stage === 'p').length;
    return o;
  }).filter(o => o.coverPhoto);
}
if (typeof window !== 'undefined' && window.CONTENT) {
  window.OTVES = makeEngine(window.CONTENT);
  window.OBJECTS = buildObjects(window.CONTENT);
  window.REVIEWS = window.CONTENT.reviews;
}
