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
    const A = Math.max(15, +i.area);
    const bathFloor = 4.5 * i.baths;
    const dryFloor = Math.max(0, A - bathFloor);
    const kitchenFloor = Math.min(14, A * 0.18);
    const wallsAll = A * 2.6 * (i.height / 2.7);
    const tileArea = 28 * i.baths;
    const walls = Math.max(0, wallsAll - tileArea + 4.5 * i.baths);
    const perimeter = A * 1.1;
    const windows = i.rooms + 1;
    const doors = i.rooms + i.baths + 1;
    const points = Math.round(A * ({ std: 1.4, ext: 1.7, project: 2.1 }[i.electric] || 1.7));
    const wb = i.state === 'whitebox', old = i.state === 'secondary';
    const partitions = i.partitions != null ? +i.partitions : (wb ? 0 : Math.round(A * 0.35));

    const st = STAGES.map((name, n) => ({ n: n + 1, name, items: [], sum: 0 }));
    const add = (stage, key, qty) => {
      qty = Math.round(qty * 10) / 10;
      if (!qty || !R[key] || !st[stage - 1]) return;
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
    if (i.walls === 'decor') { add(9, 'puttyPaint', walls); const ds = i.decorShare || 0.25; add(9, 'paint', walls * (1 - ds)); add(9, 'decor', walls * ds); }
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

/* Объекты: фото лежат в media/objects/<slug>/<n>.jpg, <n>-md.jpg, <n>-sm.jpg; первое фото — обложка */
function buildObjects(C) {
  return C.objects.map(src => {
    const o = { ...src };
    o.photos = src.photos.map((p, i) => ({ stage: p.stage, caption: p.caption, i,
      src: `media/objects/${o.slug}/${p.n}.jpg`, md: `media/objects/${o.slug}/${p.n}-md.jpg`, sm: `media/objects/${o.slug}/${p.n}-sm.jpg` }));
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
