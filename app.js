/* Summer Shred: training log PWA. All data stays on the phone (localStorage). */
'use strict';

/* ---------- plan ---------- */
const PERF = { t0: performance.now() };
const T = (n, reps, rir, rest, swap, opts = {}) => ({ n, reps, rir, rest, swap, ...opts });
const top3 = ['TOP 4–6', '6–8', '6–8'];
const SESS = {
  pushA: { name: 'Push · Chest first', short: 'Push', img: 'img/pushA.jpg?v=4', ex: [
    T('Barbell bench press', top3, '1–2', 210, 'Machine chest press', { sets: 3, topset: true }),
    T('Incline machine or Smith press, 30°', '8–12', '1–2', 150, 'Incline dumbbell press', { sets: 3 }),
    T('Pec deck', '10–15', '0–1', 90, 'Cable fly', { sets: 2 }),
    T('Cable or machine lateral raise', '12–20', '0–1', 75, 'Dumbbell lateral raise', { sets: 3 }),
    T('Overhead cable triceps extension', '10–15', '0–1', 90, 'Dumbbell overhead extension', { sets: 3 }),
    T('Triceps pushdown', '10–15', '0–1', 75, 'Dip machine', { sets: 2 }),
  ]},
  quadsA: { name: 'Quads A · Bodybuilder style', short: 'Quads', img: 'img/quadsA.jpg?v=4', ex: [
    T('Adductor machine', '12–15', '1', 75, 'Cable adduction', { sets: 2 }),
    T('Leg extension, leaning back', '10–15', '0–1', 90, 'Single-leg extension', { sets: 3 }),
    T('Leg press', '10–15', '0–1', 120, 'Smith squat', { sets: 2 }),
    T('Hack squat', '8–12', '0', 150, 'Pendulum squat', { sets: 2 }),
    T('Standing calf raise', '10–15', '0–1', 90, 'Straight-knee raise on leg press', { sets: 3 }),
    T('Cable crunch', '10–15', '0–1', 75, 'Machine crunch', { sets: 3 }),
  ]},
  pull: { name: 'Pull · Back width & biceps', short: 'Pull', img: 'img/pull.jpg?v=4', ex: [
    T('Lat pulldown', '6–10', '1–2', 150, 'Weighted pull-up', { sets: 3 }),
    T('Chest-supported row machine', '8–12', '1–2', 150, 'Chest-supported dumbbell row', { sets: 3 }),
    T('Single-arm cable pulldown', '10–15 each', '0–1', 90, 'Neutral-grip pulldown', { sets: 2 }),
    T('Wide-grip high row', '10–15', '0–1', 90, 'Cable row to upper chest', { sets: 2 }),
    T('Cable lateral raise', '12–20', '0–1', 75, 'Machine lateral raise', { sets: 3 }),
    T('Machine or cable preacher curl', '8–12', '0–1', 90, 'Dumbbell preacher curl', { sets: 3 }),
    T('Bayesian cable curl', '10–15', '0–1', 75, 'Incline dumbbell curl', { sets: 2 }),
  ]},
  glutes: { name: 'Glutes & hamstrings', short: 'Glutes', img: 'img/glutes.jpg?v=4', ex: [
    T('Hip thrust machine', '8–12', '1–2', 150, 'Barbell or Smith hip thrust', { sets: 4, tip: 'Pause a second at the top, glutes fully squeezed.' }),
    T('Romanian deadlift', '8–10', '2', 180, 'Dumbbell Romanian deadlift', { sets: 3, tip: 'Hips back, deep hamstring stretch, stop before your back rounds.' }),
    T('Cable kickback', '10–15 each leg', '0–1', 75, 'Glute kickback machine', { sets: 3, tip: 'Drive from the hip, no lower-back arch.' }),
    T('Abductor machine', '12–20', '0–1', 75, 'Cable abduction', { sets: 3, tip: 'Upper glute: the shelf from the side.' }),
    T('Seated leg curl', '8–12', '0–1', 90, 'Lying leg curl', { sets: 3 }),
  ]},
  pushB: { name: 'Push · Shoulders first', short: 'Push', img: 'img/pushB.jpg?v=4', ex: [
    T('Seated machine shoulder press', top3, '1–2', 180, 'Seated dumbbell press', { sets: 3, topset: true }),
    T('Cable or machine lateral raise', '12–20', '0–1', 75, 'Dumbbell lateral raise', { sets: 4 }),
    T('Reverse pec deck', '12–20', '0–1', 75, 'Cable reverse fly', { sets: 2 }),
    T('Flat machine chest press', '8–12', '1–2', 120, 'Flat dumbbell press', { sets: 3 }),
    T('Cable fly, low to high', '12–15', '0–1', 90, 'Pec deck', { sets: 2 }),
    T('Triceps pushdown', '10–15', '0–1', 75, 'Dip machine', { sets: 3 }),
    T('Cable curl', '10–15', '1', 75, 'Dumbbell curl', { sets: 2 }),
  ]},
  quadsB: { name: 'Quads B · Bodybuilder style', short: 'Quads', img: 'img/quadsB.jpg?v=4', ex: [
    T('Adductor machine', '12–15', '1', 75, 'Cable adduction', { sets: 2 }),
    T('Single-leg extension, leaning back', '12–15 each', '0–1', 75, 'Two-leg extension', { sets: 3 }),
    T('Leg press, feet low and narrow', '10–15', '0–1', 120, 'Smith squat', { sets: 2 }),
    T('Pendulum squat', '8–12', '0–1', 150, 'Hack squat', { sets: 3, tip: 'As deep as you can: full depth hits glutes too.' }),
    T('Seated leg curl', '10–15', '0–1', 90, 'Lying leg curl', { sets: 2 }),
    T('Straight-knee calf raise on leg press', '12–15', '0–1', 90, 'Standing calf raise', { sets: 3 }),
    T('Ab wheel roll-out', '8–15', '1', 75, 'Hanging leg raise', { sets: 3 }),
  ]},
  arms: { name: 'Sunday arms, delts & abs', short: 'Arms', img: 'img/rest.jpg?v=4', optional: true, ex: [
    T('Incline dumbbell curl', '10–15', '1', 75, 'Cable curl', { sets: 3 }),
    T('Cable curl', '10–15', '0–1', 75, 'Dumbbell curl', { sets: 2 }),
    T('Hammer curl', '10–15', '1', 75, 'Rope hammer curl', { sets: 2 }),
    T('Triceps pushdown, light', '12–20', '2–3', 60, 'Dip machine, light', { sets: 2, tip: 'Keep it light: Monday\u2019s bench needs fresh triceps.' }),
    T('Cable lateral raise', '15–20', '1–2', 60, 'Machine lateral raise', { sets: 3 }),
    T('Reverse pec deck', '15–20', '1', 60, 'Cable reverse fly', { sets: 2 }),
    T('Hanging leg raise', '10–15', '1', 75, 'Captain\u2019s chair leg raise', { sets: 3 }),
    T('Optional: wrist curl', '15–20', '1', 60, 'Reverse wrist curl', { sets: 2 }),
  ]},
  rest: { name: 'Rest day', short: 'Rest', img: 'img/rest.jpg?v=4', ex: [] },
};

/* Quick pump versions, about 30-45 min: fewest exercises that still hit every main muscle of the day,
   2-3 hard sets close to failure, shorter rests, small muscles paired back to back. Same exercise names,
   so "last time" and best sets carry over from the full sessions. */
const PAIR = 'Pair with the next exercise: no rest between them, rest after both.';
const QUICK = {
  pushA: [
    T('Incline machine or Smith press, 30°', '8–12', '1–2', 120, 'Incline dumbbell press', { sets: 3 }),
    T('Flat machine chest press', '8–12', '0–1', 90, 'Flat dumbbell press', { sets: 2 }),
    T('Pec deck', '10–15', '0–1', 0, 'Cable fly', { sets: 2, tip: PAIR }),
    T('Cable or machine lateral raise', '12–20', '0–1', 60, 'Dumbbell lateral raise', { sets: 2 }),
    T('Overhead cable triceps extension', '10–15', '0–1', 60, 'Dumbbell overhead extension', { sets: 3 }),
  ],
  quadsA: [
    T('Adductor machine', '12–15', '1', 45, 'Cable adduction', { sets: 2 }),
    T('Leg extension, leaning back', '10–15', '0–1', 60, 'Single-leg extension', { sets: 3 }),
    T('Hack squat', '8–12', '0', 120, 'Pendulum squat', { sets: 2 }),
    T('Standing calf raise', '10–15', '0–1', 60, 'Straight-knee raise on leg press', { sets: 2 }),
  ],
  pull: [
    T('Lat pulldown', '8–12', '1–2', 90, 'Weighted pull-up', { sets: 3 }),
    T('Chest-supported row machine', '8–12', '1–2', 90, 'Chest-supported dumbbell row', { sets: 3 }),
    T('Cable lateral raise', '12–20', '0–1', 0, 'Machine lateral raise', { sets: 2, tip: PAIR }),
    T('Machine or cable preacher curl', '8–12', '0–1', 60, 'Dumbbell preacher curl', { sets: 3 }),
  ],
  glutes: [
    T('Hip thrust machine', '8–12', '1–2', 120, 'Barbell or Smith hip thrust', { sets: 3, tip: 'Ribs down, chin tucked, squeeze at the top. No arching.' }),
    T('Seated leg curl', '8–12', '0–1', 75, 'Lying leg curl', { sets: 3 }),
    T('Abductor machine', '12–20', '0–1', 0, 'Cable abduction', { sets: 2, tip: PAIR }),
    T('Adductor machine', '12–15', '1', 60, 'Cable adduction', { sets: 2 }),
  ],
  pushB: [
    T('Seated machine shoulder press', '8–12', '1–2', 120, 'Seated dumbbell press', { sets: 3 }),
    T('Cable or machine lateral raise', '12–20', '0–1', 60, 'Dumbbell lateral raise', { sets: 3 }),
    T('Flat machine chest press', '8–12', '1–2', 90, 'Flat dumbbell press', { sets: 2 }),
    T('Triceps pushdown', '10–15', '0–1', 0, 'Dip machine', { sets: 2, tip: PAIR }),
    T('Cable curl', '10–15', '1', 60, 'Dumbbell curl', { sets: 2 }),
  ],
  quadsB: [
    T('Adductor machine', '12–15', '1', 45, 'Cable adduction', { sets: 2 }),
    T('Leg extension, leaning back', '12–15', '0–1', 60, 'Single-leg extension', { sets: 3 }),
    T('Pendulum squat', '8–12', '0–1', 120, 'Hack squat', { sets: 3, tip: 'As deep as you can: full depth hits glutes too.' }),
    T('Straight-knee calf raise on leg press', '12–15', '0–1', 60, 'Standing calf raise', { sets: 2 }),
  ],
  arms: [
    T('Incline dumbbell curl', '10–15', '1', 0, 'Cable curl', { sets: 2, tip: PAIR }),
    T('Triceps pushdown, light', '12–20', '2–3', 60, 'Dip machine, light', { sets: 2 }),
    T('Hammer curl', '10–15', '1', 0, 'Rope hammer curl', { sets: 2, tip: PAIR }),
    T('Cable lateral raise', '15–20', '1–2', 60, 'Machine lateral raise', { sets: 2 }),
    T('Hanging leg raise', '10–15', '1', 60, 'Captain\u2019s chair leg raise', { sets: 2 }),
  ],
};
const planFor = s => (DB.quick && DB.quick[s] && QUICK[sessFor(s)]) || SESS[sessFor(s)].ex;
function chosenFor(s, k, ex) {
  const ok = exKey(ex.n); const day = DB.exSwap[s];
  if (day && day[ok] !== undefined) return day[ok];
  return DB.exDefault[k + '|' + ok];
}
// The day's exercises after any exercise swaps. A swapped slot keeps the plan's sets, reps and rest.
function exFor(s) {
  const k = sessFor(s);
  return planFor(s).map(ex => {
    const c = chosenFor(s, k, ex);
    if (!c || exKey(c) === exKey(ex.n)) return ex;
    return { ...ex, n: c, origN: ex.n, tip: undefined, swap: ex.n };
  });
}
const BY_DOW = ['rest', 'pushA', 'quadsA', 'pull', 'glutes', 'pushB', 'quadsB']; // 0 = Sunday
const COLORS = { pushA: '#ff6b4a', pushB: '#ff6b4a', pull: '#2b4c7e', quadsA: '#0f8b8d', quadsB: '#0f8b8d', glutes: '#ffb627', rest: '#c9b79f', arms: '#d64f8a' };

const SUMMER = '2027-06-27';
const EASE_IN = ['2026-12-29', '2027-01-02'];
const EASY = [['2027-01-25', '2027-01-31'], ['2027-03-15', '2027-03-21'], ['2027-05-03', '2027-05-09']];
const FOOD = [
  ['2026-12-01', '2027-01-03', 'Maintenance', 'Hold weight steady'],
  ['2027-01-04', '2027-03-28', 'Cut · phase 1', 'Lose 0.6–0.8 kg a week · deficit 300–500 kcal'],
  ['2027-03-29', '2027-06-13', 'Cut · phase 2', 'Lose 0.4–0.5 kg a week · deficit about 300 kcal'],
  ['2027-06-14', '2027-06-27', 'Maintenance · peak', 'Hold steady, carbs up before photos'],
];

/* ---------- feral lines (original) ---------- */
const LINES = [
  'Comfort is a slow death. Load the plate.',
  'Nobody is coming to save you. Grab the handles.',
  'Your excuses don\u2019t have abs.',
  'Summer doesn\u2019t care how you feel today.',
  'The weight doesn\u2019t know you\u2019re tired. Neither do I.',
  'Average is a choice. Choose violence on this set.',
  'You didn\u2019t come here to be comfortable. You came to be undeniable.',
  'Every rep you skip, someone else is taking.',
  'Discipline is doing it when the vibe is gone.',
  'Soft life, soft body. Pick one.',
  'Sweat now or sulk on the beach. Your call, champ.',
  'Pain is temporary. Photos are forever.',
  'You\u2019re not tired. You\u2019re untested.',
  'Kings don\u2019t skip leg day. They do it twice.',
  'The mirror never lies. Make it say something good.',
  'Hunger is fuel. Burn it.',
  'You are one set away from respect.',
  'Excuses are loud. Results are louder.',
  'Be so built they ask what you\u2019re on. Answer: discipline.',
  'Weak today, legend tomorrow. If you finish the set.',
  'Your future self is watching. Don\u2019t embarrass him.',
  'Stop negotiating with your couch.',
  'Rest is earned, not given. Earn the next one.',
  'Chun-Li legs aren\u2019t built on half reps.',
  'Every adductor rep is a promise to July.',
  'Glutes don\u2019t grow on hope. They grow on hip thrusts.',
  'Motivation is for amateurs. Show up anyway.',
  'The bar is cold. Your intensity shouldn\u2019t be.',
  'If it was easy, everyone would look like you will.',
  'One more rep. Then one more reason to be proud.',
  'Champions are built in the reps nobody films.',
  'You don\u2019t find time. You take it.',
  'Shredded is a decision you make 200 times a day.',
  'Drop the ego, keep the effort.',
  'Full muscles, empty excuses.',
  'Lock in. The beach is watching.',
  'Quit when you\u2019re done, not when you\u2019re tired.',
  'Every set to failure is a deposit. Summer pays interest.',
  'Your comfort zone is a cage. Break out.',
  'Built, not bought.',
];
const line = () => LINES[Math.floor(Math.random() * LINES.length)];
const dayLine = k => LINES[[...k].reduce((a, c) => a + c.charCodeAt(0), 0) % LINES.length];

/* ---------- storage ---------- */
const KEY = 'summer-shred-v1';
const blank = () => ({ logs: {}, body: [], swaps: {}, quick: {}, exSwap: {}, exDefault: {}, custom: [], settings: { sound: true, vibrate: true, notify: false, wake: true, time: '18:00', mins: 75 } });
let DB;
{ const t = performance.now(); let raw = null;
  try { raw = localStorage.getItem(KEY); DB = JSON.parse(raw) || blank(); } catch (e) { DB = blank(); }
  PERF.load = performance.now() - t; PERF.bytes = raw ? raw.length : 0;
  // one-time safety copy before this version adds new fields (never deleted by the app)
  try { if (raw && !localStorage.getItem(KEY + '-backup-v9')) localStorage.setItem(KEY + '-backup-v9', raw); } catch (e) {} }
DB.settings = Object.assign(blank().settings, DB.settings || {});
DB.swaps = DB.swaps || {};
DB.quick = DB.quick || {};
DB.exSwap = DB.exSwap || {};      // { date: { planExerciseKey: chosenName } }  one-day swaps
DB.exDefault = DB.exDefault || {}; // { 'session|planExerciseKey': chosenName }  permanent swaps
DB.custom = DB.custom || [];       // [{ n, m: [muscles] }]  exercises the user added
let saveT = null;
const save = () => { clearTimeout(saveT); saveT = null; try { const s = JSON.stringify(DB); localStorage.setItem(KEY, s); PERF.bytes = s.length; } catch (e) { toast('Could not save. Storage is full.'); } };
const saveSoon = () => { clearTimeout(saveT); saveT = setTimeout(save, 400); };
const flushSave = () => { if (saveT) save(); };
window.addEventListener('pagehide', flushSave);
document.addEventListener('visibilitychange', () => { if (document.hidden) flushSave(); });

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const todayISO = () => iso(new Date());
const inRange = (s, a, b) => s >= a && s <= b;
const baseSess = s => BY_DOW[parse(s).getDay()];
const sessFor = s => (DB.swaps && DB.swaps[s]) || baseSess(s);
const isEasy = s => EASY.some(([a, b]) => inRange(s, a, b));
const isEaseIn = s => inRange(s, EASE_IN[0], EASE_IN[1]);
const food = s => FOOD.find(([a, b]) => inRange(s, a, b));
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const fmtTime = ts => { const d = new Date(ts); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const mmss = s => { s = Math.max(0, Math.round(s)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };
const hms = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600); return h ? `${h}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}` : mmss(s); };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(msg) { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
const repsLabel = (ex, i) => Array.isArray(ex.reps) ? ex.reps[i] || ex.reps[ex.reps.length - 1] : ex.reps;
function planSets(ex, s) { let n = ex.sets; if (DB.quick && DB.quick[s]) return n; if (isEaseIn(s)) n = Math.max(1, n - 1); if (isEasy(s)) n = Math.max(1, Math.ceil(n / 2)); return n; }
const exKey = n => n.toLowerCase();

/* HIST: exercise key -> sorted list of dates that have a finished set with a weight.
   Built once at startup; updated for one day when that day changes. Replaces a full history scan per card. */
let HIST = {};
const dayCounts = (L, k) => { const e = L && L.ex && L.ex[k]; return !!(e && e.some(x => x.done && x.w !== '')); };
function buildHist() {
  const t = performance.now(); HIST = {};
  for (const d of Object.keys(DB.logs).sort()) { const L = DB.logs[d]; for (const k of Object.keys(L.ex || {})) if (dayCounts(L, k)) (HIST[k] = HIST[k] || []).push(d); }
  PERF.index = performance.now() - t;
}
function reindexDay(d) {
  const L = DB.logs[d]; const keys = new Set([...Object.keys((L && L.ex) || {}), ...Object.keys(HIST)]);
  for (const k of keys) {
    const arr = HIST[k] || []; const i = arr.indexOf(d); const has = dayCounts(L, k);
    if (has && i < 0) { arr.push(d); arr.sort(); HIST[k] = arr; } else if (!has && i >= 0) arr.splice(i, 1);
  }
}
function lastFor(name, beforeDate) {
  const arr = HIST[exKey(name)]; if (!arr) return null;
  for (let i = arr.length - 1; i >= 0; i--) if (arr[i] < beforeDate) { const d = arr[i]; return { date: d, sets: DB.logs[d].ex[exKey(name)].filter(x => x.done) }; }
  return null;
}
// sets done on the exercises actually shown that day (hidden, swapped-away exercises don't count)
const shownDone = (s, EX) => { const L = DB.logs[s]; if (!L) return 0; return EX.reduce((t, ex) => t + ((L.ex[exKey(ex.n)] || []).filter(x => x.done).length), 0); };
function getLog(s) {
  if (!DB.logs[s]) DB.logs[s] = { sess: sessFor(s), start: null, end: null, ex: {} };
  return DB.logs[s];
}
function doneCount(L) { if (!L || !L.ex) return 0; return Object.values(L.ex).reduce((a, sets) => a + sets.filter(x => x.done).length, 0); }

/* ---------- state ---------- */
let tab = 'today';
const openInfo = new Set();
let swapOpen = false;
let selDay = todayISO();
let calMonth = (() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); })();
let calSel = todayISO();

/* ---------- render ---------- */
function render() {
  const t = performance.now(); renderInner(); PERF.render = performance.now() - t;
}
function renderInner() {
  document.querySelectorAll('nav.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === tab));
  const v = { today: viewToday, cal: viewCal, prog: viewProg, more: viewMore }[tab]();
  $('#app').innerHTML = v;
  bind();
}

function heroHTML(k, title, meta) {
  const days = Math.max(0, Math.ceil((parse(SUMMER) - parse(todayISO())) / 864e5));
  return `<section class="hero"><img src="${SESS[k].img}" alt=""><div class="shade"></div>
  <div class="top"><h1 class="brand">Summer<span>Shred</span></h1><div class="count"><b>${days}</b><small>days to summer</small></div></div>
  <div class="bottom"><p class="sessname">${esc(title)}</p><div class="sessmeta">${esc(meta)}</div></div></section>`;
}

function weekStrip(s) {
  const d = parse(s); const mon = addDays(d, -((d.getDay() + 6) % 7));
  let h = '<div class="week" role="group" aria-label="This week">';
  for (let i = 0; i < 7; i++) {
    const x = iso(addDays(mon, i)); const k = sessFor(x); const L = DB.logs[x];
    const cls = ['wd']; if (x === todayISO()) cls.push('today'); if (L && (L.end || doneCount(L) > 0)) cls.push('done');
    h += `<button class="${cls.join(' ')}" data-day="${x}" aria-pressed="${x === s}"><b>${DOW[parse(x).getDay()]}</b><small>${SESS[k].short}</small><i style="${L && L.end ? '' : `background:${COLORS[k]}55`}"></i></button>`;
  }
  return h + '</div>';
}

function phaseChips(s) {
  const f = food(s); let h = '<div class="chips">';
  if (f) h += `<span class="chip ${f[2].startsWith('Cut') ? 'hot' : 'sea'}">${esc(f[2])}</span>`;
  if (isEaseIn(s)) h += '<span class="chip sun">Ease-in week · one set fewer</span>';
  if (isEasy(s)) h += '<span class="chip sea">Easy week · half the sets, same weights, eat at maintenance</span>';
  return h + '</div>' + (f ? `<p class="sub">${esc(f[3])}</p>` : '');
}

function weekDays(s) { const d = parse(s); const mon = addDays(d, -((d.getDay() + 6) % 7)); return [...Array(7)].map((_, i) => iso(addDays(mon, i))); }
const dayHasWork = d => { const L = DB.logs[d]; return !!(L && (L.start || doneCount(L) > 0)); };
function swapHTML(s) {
  const days = weekDays(s); const anySwap = days.some(d => DB.swaps[d] && DB.swaps[d] !== 'arms');
  let h = `<div class="row" style="justify-content:space-between;margin:-2px 0 6px"><button class="chip" data-act="swapopen" aria-expanded="${swapOpen}">⇄ Swap this day</button>${anySwap ? '<button class="chip" data-act="swapreset">Undo swaps</button>' : ''}</div>`;
  if (!swapOpen) return h;
  h += `<div class="card"><h3>Swap ${DOW[parse(s).getDay()]} with</h3><p class="sub">The two days trade sessions. Days with logged sets can't be swapped.</p><div class="swapgrid">`;
  days.filter(d => d !== s).forEach(d => {
    const k = sessFor(d); const locked = dayHasWork(d) || dayHasWork(s);
    h += `<button class="swapbtn" data-act="swapto" data-to="${d}" ${locked ? 'disabled' : ''}><b>${DOW[parse(d).getDay()]} ${parse(d).getDate()}</b><span style="color:${COLORS[k]}">${esc(SESS[k].name)}</span>${dayHasWork(d) ? '<small>done, locked</small>' : ''}</button>`;
  });
  return h + '</div></div>';
}
function doSwap(a1, b1) {
  if (dayHasWork(a1) || dayHasWork(b1)) return toast('One of those days already has logged sets.');
  const ka = sessFor(a1) === 'arms' ? 'rest' : sessFor(a1), kb = sessFor(b1) === 'arms' ? 'rest' : sessFor(b1);
  const set = (d, k) => { if (k === baseSess(d)) delete DB.swaps[d]; else DB.swaps[d] = k; };
  set(a1, kb); set(b1, ka); swapOpen = false; save(); render();
  toast(`${DOW[parse(a1).getDay()]} is now ${SESS[kb].short}, ${DOW[parse(b1).getDay()]} is ${SESS[ka].short}.`);
}

function viewToday() {
  const s = selDay; const k = sessFor(s); const S = SESS[k]; const L = DB.logs[s];
  const EX = exFor(s); const isQ = !!(DB.quick[s] && QUICK[k]);
  const dd = parse(s);
  const meta = `${DOW[dd.getDay()]} ${dd.getDate()} ${MON[dd.getMonth()].slice(0, 3)}${EX.length ? ` · ${EX.length} exercises` : ''}${isQ ? ' · Quick 30–45 min' : ''}`;
  let h = heroHTML(k, S.name, meta) + '<div class="wrap">';
  h += weekStrip(s) + phaseChips(s);
  h += `<div class="quote"><small>TODAY'S ORDERS</small>${esc(dayLine(s))}</div>`;
  h += swapHTML(s);
  if (QUICK[k]) {
    h += `<div class="row" style="margin:-2px 0 8px"><button class="chip${isQ ? ' hot' : ''}" data-act="quick" aria-pressed="${isQ}">⚡ Quick pump 30–45 min${isQ ? ' · on' : ''}</button></div>`;
    if (isQ) h += `<div class="card qcard"><b>Quick pump.</b> Same muscles, fewer exercises: 2–3 hard sets each, close to failure, shorter rests. Exercises marked <b>pair</b> go back to back. Tap the chip again for the full session.</div>`;
  }
  if (!S.ex.length) {
    h += `<div class="card rest-day"><h3>Rest. Recover. Grow.</h3><p class="sub">Walk, stretch, eat your protein (160–190 g). Log your weight in Progress.</p>
    <div class="row" style="justify-content:center"><button class="btn sea" data-go="prog">Log bodyweight</button>${isEasy(s) ? '' : '<button class="btn" data-act="arms">Optional arm day</button>'}</div>
    ${isEasy(s) ? '<p class="note">Easy week: skip the optional arm day.</p>' : '<p class="note">About 45 minutes: biceps, light triceps, side and rear delts, abs. Skip it if you slept badly.</p>'}</div>`;
    return h + '</div>';
  }
  if (S.optional && !(L && (L.start || doneCount(L)))) h += `<button class="btn ghost block" data-act="norest" style="margin-bottom:10px">Back to rest day</button>`;
  // session bar
  const planned = EX.reduce((t, ex) => t + planSets(ex, s), 0);
  if (!L || !L.start) {
    h += `<button class="btn block" data-act="start">Start session</button><p class="note" style="text-align:center">Starts the clock and keeps your screen awake.</p>`;
  } else if (!L.end) {
    h += `<div class="sessbar"><div><div class="note">Started ${fmtTime(L.start)} · <span class="prog">${shownDone(s, EX)}/${planned} sets</span></div><div class="mono" id="sessClock">${hms((Date.now() - L.start) / 1000)}</div></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn ghost reset" data-act="resetclock" aria-label="Reset session clock to zero">Reset</button><button class="btn" data-act="finish">Finish</button></div></div>`;
  } else {
    h += `<div class="card row" style="justify-content:space-between"><div><div class="note">Done ${fmtTime(L.start)}–${fmtTime(L.end)}</div><div class="mono" style="font-size:20px;font-weight:600">${Math.round((L.end - L.start) / 60000)} min · ${shownDone(s, EX)} sets</div></div><button class="btn ghost" data-act="reopen">Reopen</button></div>`;
  }
  EX.forEach((ex, i) => { h += cardHTML(ex, i, s, L); });
  if (L && L.start && !L.end && planned && shownDone(s, EX) >= planned) h += `<button class="btn dark block" data-act="finish" style="margin-top:8px">All sets done · Finish</button>`;
  return h + '</div>';
}

function cardHTML(ex, i, s, L) {
    const kk = exKey(ex.n); const n = planSets(ex, s);
    const logged = (L && L.ex[kk]) || [];
    const rows = Math.max(n, logged.length);
    const last = lastFor(ex.n, s);
    const alldone = logged.length >= n && logged.slice(0, n).every(x => x.done);
    const open = openInfo.has(i);
    const reps = Array.isArray(ex.reps) ? 'top 4–6, then 6–8' : ex.reps;
    let h = `<article class="ex${alldone ? ' alldone' : ''}" data-card="${i}"><div class="exh"><span class="exnum">${alldone ? '✓' : i + 1}</span><div class="exinfo"><h3 class="exn">${esc(ex.n)}</h3>
      ${ex.origN ? `<div class="swapped">Swapped from ${esc(ex.origN)}</div>` : ''}
      <div class="ext">${n} × ${esc(reps)} · ${ex.rest ? 'rest ' + mmss(ex.rest) : 'pair, no rest'} · ${esc(ex.rir)} left</div></div>
      <button class="infob" data-act="exswap" data-ex="${i}" aria-label="Swap exercise">⇄</button>
      <button class="infob" data-act="info" data-ex="${i}" aria-expanded="${open}" aria-label="Tips and last time">i</button></div>`;
    if (open) h += `<div class="exmore">${ex.tip ? `<div>${esc(ex.tip)}</div>` : ''}<div><b>Swap</b>${esc(ex.swap)}</div>${last ? `<div><b>Last</b>${last.date.slice(8)}/${last.date.slice(5, 7)}: ${last.sets.map(x => `${x.w || 0}×${x.r || 0}`).join(', ')}</div>` : '<div><b>Last</b>nothing logged yet</div>'}</div>`;
    h += `<div class="sets"><div class="sethead"><span>Set</span><span>kg</span><span>Reps</span><span>Done</span></div>`;
    for (let j = 0; j < rows; j++) {
      const v = logged[j] || {}; const lp = last && last.sets[j];
      const isTop = Array.isArray(ex.reps) && j === 0;
      h += `<div class="set${v.done ? ' done' : ''}${isTop ? ' top' : ''}" data-ex="${i}" data-set="${j}">
        <div class="lab">${isTop ? 'T' : j + 1}</div>
        <input inputmode="decimal" aria-label="Weight in kg, set ${j + 1}" placeholder="${lp ? esc(lp.w) : '–'}" value="${esc(v.w ?? '')}" data-f="w">
        <input inputmode="numeric" aria-label="Reps, set ${j + 1}" placeholder="${esc(repsLabel(ex, j).replace('TOP ', ''))}" value="${esc(v.r ?? '')}" data-f="r">
        <button class="tick" data-act="tick" aria-label="Mark set ${j + 1} done">✓</button></div>`;
    }
    return h + `</div><div class="exfoot">${logged.length > n ? `<button class="addset rm" data-act="rmset" data-ex="${i}">− set</button>` : ''}<button class="addset" data-act="addset" data-ex="${i}">+ set</button></div></article>`;
}
// redraw one exercise card and the session counter, instead of the whole page
function redrawCard(i) {
  const el = document.querySelector(`article[data-card="${i}"]`); if (!el) return render();
  const s = selDay, EX = exFor(s); const planned = EX.reduce((t, ex) => t + planSets(ex, s), 0);
  const before = document.querySelector('[data-act="finish"].block');
  if ((shownDone(s, EX) >= planned) !== !!before) return render();
  el.outerHTML = cardHTML(EX[i], i, s, DB.logs[s]);
  bind(document.querySelector(`article[data-card="${i}"]`));
  const pg = document.querySelector('.sessbar .prog'); if (pg) pg.textContent = `${shownDone(s, EX)}/${planned} sets`;
}

function viewCal() {
  const m = calMonth; const first = new Date(m.getFullYear(), m.getMonth(), 1);
  const start = addDays(first, -((first.getDay() + 6) % 7));
  let h = `<div class="wrap" style="padding-top:calc(10px + env(safe-area-inset-top,0px))"><div class="calh"><button class="btn ghost" data-cal="-1" aria-label="Previous month">‹</button><h2>${MON[m.getMonth()]} ${m.getFullYear()}</h2><button class="btn ghost" data-cal="1" aria-label="Next month">›</button></div>
  <div class="cal">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="dow">${d}</div>`).join('')}`;
  for (let i = 0; i < 42; i++) {
    const d = addDays(start, i); const s = iso(d); const k = sessFor(s); const L = DB.logs[s];
    const cls = ['cd']; if (d.getMonth() !== m.getMonth()) cls.push('out'); if (s === todayISO()) cls.push('today');
    if (isEasy(s)) cls.push('easy'); if (s === calSel) cls.push('sel');
    const did = L && (L.end || doneCount(L) > 0);
    if (did) cls.push('done'); else if (k !== 'rest' && k !== 'arms' && s < todayISO() && s >= '2026-12-29') cls.push('missed');
    h += `<button class="${cls.join(' ')}" data-cday="${s}"><span class="n">${d.getDate()}</span><span class="s" style="color:${s === calSel ? '#fff' : COLORS[k]}">${k === 'glutes' ? 'Glute' : SESS[k].short}</span></button>`;
  }
  h += `</div><div class="legend"><span><i style="background:var(--palm)"></i>Trained</span><span><i style="border:2px solid var(--sun)"></i>Missed</span><span><i style="background:#e6f5f5;border:1px solid var(--line)"></i>Easy week</span></div>`;
  // selected day detail
  const s = calSel; const k = sessFor(s); const L = DB.logs[s]; const f = food(s); const d = parse(s);
  h += `<div class="card"><h3>${DOW[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</h3>
    <div class="kv"><span>Session</span><span>${esc(SESS[k].name)}${DB.quick[s] && QUICK[k] ? ' · Quick' : ''}</span></div>
    ${f ? `<div class="kv"><span>Food</span><span>${esc(isEasy(s) ? 'Maintenance (easy week)' : f[2])}</span></div>` : ''}
    ${L && L.start ? `<div class="kv"><span>Time</span><span>${fmtTime(L.start)}–${L.end ? fmtTime(L.end) : 'running'}${L.end ? ` · ${Math.round((L.end - L.start) / 60000)} min` : ''}</span></div>` : ''}
    ${L ? `<div class="kv"><span>Sets logged</span><span>${doneCount(L)}</span></div>` : ''}
    ${bodyOn(s) ? `<div class="kv"><span>Body</span><span>${bodyOn(s).kg ? bodyOn(s).kg + ' kg' : ''}${bodyOn(s).waist ? ' · ' + bodyOn(s).waist + ' cm' : ''}</span></div>` : ''}
    <div class="row" style="margin-top:10px">${k !== 'rest' ? `<button class="btn" data-open="${s}">${L ? 'Open log' : 'Open session'}</button>` : ''}</div></div>`;
  h += `<div class="card"><h3>Put it in your phone calendar</h3><p class="sub">Adds your six weekly sessions until 27 June, with a reminder ${30} minutes before. Set your usual gym time first.</p>
    <div class="set-row"><span>Gym time</span><input type="time" id="gymTime" value="${esc(DB.settings.time)}"></div>
    <div class="set-row"><span>Session length (min)</span><input type="number" id="gymMins" min="30" max="180" value="${DB.settings.mins}" style="width:90px"></div>
    <button class="btn sea block" data-act="ics" style="margin-top:8px">Download calendar file</button>
    <p class="note">Open the downloaded file to add the events. On iPhone, tap it in Downloads; on Android, open it with Google Calendar.</p></div>`;
  h += `<div class="card"><h3>Key dates</h3>
    <div class="kv"><span>Ease-in week</span><span>29 Dec – 2 Jan</span></div>
    <div class="kv"><span>Cut phase 1</span><span>4 Jan – 28 Mar</span></div>
    <div class="kv"><span>Easy weeks</span><span>25–31 Jan · 15–21 Mar · 3–9 May</span></div>
    <div class="kv"><span>Cut phase 2</span><span>29 Mar – 13 Jun</span></div>
    <div class="kv"><span>Peak, maintenance</span><span>14–27 Jun</span></div></div>`;
  return h + '</div>';
}
const bodyOn = s => DB.body.find(b => b.d === s);

function viewProg() {
  const t = todayISO(); const b = bodyOn(t) || {};
  let h = `<div class="wrap" style="padding-top:calc(10px + env(safe-area-inset-top,0px))"><h2>Progress</h2>`;
  // stats
  const days7 = [...Array(7)].map((_, i) => iso(addDays(new Date(), -i)));
  const trained7 = days7.filter(d => DB.logs[d] && doneCount(DB.logs[d]) > 0).length;
  const totalSessions = Object.values(DB.logs).filter(L => doneCount(L) > 0).length;
  const sorted = [...DB.body].filter(x => x.kg).sort((a, c) => a.d < c.d ? -1 : 1);
  const change = sorted.length > 1 ? (sorted[sorted.length - 1].kg - sorted[0].kg).toFixed(1) : '–';
  h += `<div class="stat3"><div><b>${trained7}</b><small>trained, last 7 days</small></div><div><b>${totalSessions}</b><small>sessions logged</small></div><div><b>${change}</b><small>kg since start</small></div></div>`;
  h += `<div class="card"><h3>Log today</h3><div class="field"><div><label for="bkg">Weight, kg</label><input id="bkg" inputmode="decimal" value="${esc(b.kg ?? '')}" placeholder="78.0"></div>
    <div><label for="bw">Waist, cm</label><input id="bw" inputmode="decimal" value="${esc(b.waist ?? '')}" placeholder="at the navel"></div></div>
    <button class="btn block" data-act="savebody" style="margin-top:10px">Save</button>
    <p class="note">Weigh 3–7 mornings a week, after the toilet, before eating. Judge the weekly average.</p></div>`;
  h += `<div class="card"><h3>Weekly average weight</h3>${chartWeekly('kg')}</div>`;
  h += `<div class="card"><h3>Waist</h3>${chartWeekly('waist')}</div>`;
  // PRs
  const best = {};
  for (const [d, L] of Object.entries(DB.logs)) for (const [name, sets] of Object.entries(L.ex || {})) for (const x of sets) {
    const w = parseFloat(x.w), r = parseInt(x.r); if (!x.done || !(w > 0) || !(r > 0)) continue;
    const e = w * (1 + r / 30); if (!best[name] || e > best[name].e) best[name] = { e, w, r, d };
  }
  const names = Object.keys(best).sort();
  h += `<div class="card"><h3>Best sets</h3>${names.length ? names.map(n => `<div class="pr"><span>${esc(n[0].toUpperCase() + n.slice(1))}</span><b>${best[n].w} kg × ${best[n].r}</b></div>`).join('') : '<p class="sub">Finish some sets and your best ones show up here.</p>'}</div>`;
  return h + '</div>';
}

function chartWeekly(f) {
  const pts = DB.body.filter(x => x[f]).sort((a, c) => a.d < c.d ? -1 : 1);
  if (pts.length < 2) return '<p class="sub">Log at least two days to see the line.</p>';
  const wk = {};
  pts.forEach(p => { const d = parse(p.d); const mon = iso(addDays(d, -((d.getDay() + 6) % 7))); (wk[mon] = wk[mon] || []).push(+p[f]); });
  const keys = Object.keys(wk).sort(); const vals = keys.map(k => wk[k].reduce((a, c) => a + c, 0) / wk[k].length);
  const W = 320, H = 150, P = 28; const mn = Math.min(...vals) - .5, mx = Math.max(...vals) + .5;
  const x = i => P + (keys.length === 1 ? (W - 2 * P) / 2 : i * (W - 2 * P) / (keys.length - 1));
  const y = v => H - 22 - (v - mn) / (mx - mn) * (H - 44);
  const path = vals.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const lastv = vals[vals.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weekly average ${f === 'kg' ? 'weight' : 'waist'}">
    <path d="${path}" fill="none" stroke="#ff6b4a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#ff6b4a"/>`).join('')}
    <text x="${x(vals.length - 1)}" y="${y(lastv) - 9}" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="12" fill="#16213a">${lastv.toFixed(1)} ${f === 'kg' ? 'kg' : 'cm'}</text>
    <text x="${P}" y="${H - 4}" font-family="IBM Plex Mono,monospace" font-size="10" fill="#6b7280">${keys[0].slice(5)}</text>
    <text x="${W - P}" y="${H - 4}" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="10" fill="#6b7280">${keys[keys.length - 1].slice(5)}</text></svg>`;
}

function viewMore() {
  const S = DB.settings; const sw = (k, label, note) => `<div class="set-row"><div><div>${label}</div>${note ? `<div class="note">${note}</div>` : ''}</div><button class="switch" role="switch" aria-checked="${!!S[k]}" data-sw="${k}" aria-label="${label}"></button></div>`;
  const notifState = ('Notification' in window) ? Notification.permission : 'unsupported';
  return `<div class="wrap" style="padding-top:calc(10px + env(safe-area-inset-top,0px))"><h2>Settings</h2>
  <div class="card"><h3>Rest timer</h3>
    ${sw('sound', 'Sounds', 'Beeps at 3, 2, 1 and a chime at zero')}
    ${sw('vibrate', 'Vibrate', 'Android only')}
    ${sw('wake', 'Keep screen awake', 'During a session')}
    <div class="set-row"><div><div>Notifications</div><div class="note">Status: ${notifState}</div></div><button class="btn ghost" data-act="notif">Allow</button></div>
    <button class="btn sea block" data-act="testtimer" style="margin-top:8px">Test a 10-second timer</button>
    <p class="note">The rest timer plays as a media track, so it shows on your lock screen and in your notifications with a progress bar, and the sound plays even with the screen off. Keep your ringer and media volume up.</p></div>
  <div class="card"><h3>Install on your phone</h3>
    <div class="kv"><span>iPhone</span><span>Safari → Share → Add to Home Screen</span></div>
    <div class="kv"><span>Android</span><span>Chrome → ⋮ → Install app</span></div></div>
  <div class="card"><h3>Backup</h3><p class="sub">Your data lives only on this phone. Save a backup now and then.</p>
    <div class="row"><button class="btn ghost" data-act="export">Save backup</button><label class="btn ghost" for="imp">Restore</label><input type="file" id="imp" accept="application/json" hidden></div></div>
  <div class="card"><h3>App speed</h3>
    <div class="kv"><span>Opened in</span><span>${PERF.ready ? PERF.ready.toFixed(0) + ' ms' : '–'}</span></div>
    <div class="kv"><span>Reading your data</span><span>${(PERF.load || 0).toFixed(1)} ms</span></div>
    <div class="kv"><span>Building history</span><span>${(PERF.index || 0).toFixed(1)} ms</span></div>
    <div class="kv"><span>Last screen update</span><span>${PERF.render ? PERF.render.toFixed(1) + ' ms' : '–'}</span></div>
    <div class="kv"><span>Storage used</span><span>${(PERF.bytes / 1024).toFixed(0)} KB · ${Object.keys(DB.logs).length} days logged</span></div>
    <div class="kv"><span>Exercise library</span><span>${LIB.list ? LIB.list.length + ' exercises ready' : 'downloads when you first tap ⇄'}</span></div></div>
  <div class="card"><h3>Line of the moment</h3><div class="quote" style="margin:0">${esc(line())}</div></div>
  <p class="note" style="text-align:center">Summer Shred · plan from your weekly split · ${LINES.length} lines of motivation</p></div>`;
}

/* ---------- events ---------- */
function bind(root = document) {
  const q = sel => root.querySelectorAll(sel);
  if (root !== document) {
    q('.set input').forEach(inp => inp.onchange = () => { const r = inp.closest('.set'); const s = setRef(+r.dataset.ex, +r.dataset.set); s[inp.dataset.f] = inp.value.trim(); reindexDay(selDay); saveSoon(); });
    q('[data-act]').forEach(b => b.onclick = e => act(b.dataset.act, b, e));
    return;
  }
  document.querySelectorAll('[data-day]').forEach(b => b.onclick = () => { selDay = b.dataset.day; openInfo.clear(); render(); });
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { tab = b.dataset.go; render(); scrollTo(0, 0); });
  document.querySelectorAll('[data-cal]').forEach(b => b.onclick = () => { calMonth = new Date(calMonth.getFullYear(), calMonth.getMonth() + +b.dataset.cal, 1); render(); });
  document.querySelectorAll('[data-cday]').forEach(b => b.onclick = () => { calSel = b.dataset.cday; render(); });
  document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { selDay = b.dataset.open; tab = 'today'; render(); scrollTo(0, 0); });
  document.querySelectorAll('[data-sw]').forEach(b => b.onclick = () => { DB.settings[b.dataset.sw] = !DB.settings[b.dataset.sw]; save(); render(); });
  document.querySelectorAll('.set input').forEach(inp => inp.onchange = () => {
    const r = inp.closest('.set'); const s = setRef(+r.dataset.ex, +r.dataset.set); s[inp.dataset.f] = inp.value.trim(); reindexDay(selDay); saveSoon();
  });
  document.querySelectorAll('[data-act]').forEach(b => b.onclick = e => act(b.dataset.act, b, e));
  const imp = $('#imp'); if (imp) imp.onchange = () => importFile(imp.files[0]);
  const gt = $('#gymTime'); if (gt) gt.onchange = () => { DB.settings.time = gt.value || '18:00'; save(); };
  const gm = $('#gymMins'); if (gm) gm.onchange = () => { DB.settings.mins = Math.min(180, Math.max(30, +gm.value || 75)); save(); };
}
function setRef(i, j) {
  const L = getLog(selDay); const ex = exFor(selDay)[i]; const k = exKey(ex.n);
  L.ex[k] = L.ex[k] || []; while (L.ex[k].length <= j) L.ex[k].push({ w: '', r: '', done: false });
  return L.ex[k][j];
}
function act(a, b) {
  const L = DB.logs[selDay];
  if (a === 'start') { unlockAudio(); const l = getLog(selDay); l.start = Date.now(); l.end = null; save(); wake(true); render(); toast(line()); }
  else if (a === 'finish') { const l = getLog(selDay); if (!l.start) l.start = Date.now(); l.end = Date.now(); save(); wake(false); render(); toast(`Session done: ${Math.round((l.end - l.start) / 60000)} min. ${line()}`); }
  else if (a === 'resetclock') { if (confirm('Reset the session clock to 0:00? Your logged sets stay.')) { const l = getLog(selDay); l.start = Date.now(); l.end = null; save(); render(); toast('Clock reset. ' + line()); } }
  else if (a === 'reopen') { L.end = null; save(); wake(true); render(); }
  else if (a === 'tick') {
    unlockAudio();
    const r = b.closest('.set'); const i = +r.dataset.ex, j = +r.dataset.set; const s = setRef(i, j);
    r.querySelectorAll('input').forEach(inp => s[inp.dataset.f] = inp.value.trim());
    { const ph = r.querySelector('[data-f=w]').placeholder; if (!s.w && ph !== '–') s.w = ph; }
    if (!s.r) s.r = String(parseInt(r.querySelector('[data-f=r]').placeholder) || '');
    s.done = !s.done;
    const l = getLog(selDay); if (!l.start) { l.start = Date.now(); wake(true); }
    reindexDay(selDay); saveSoon();
    if (s.done) { const ex = exFor(selDay)[i]; if (ex.rest > 0) startTimer(ex.rest, ex.n); else toast('Straight into the next exercise.'); }
    if (l.start && !document.querySelector('.sessbar') && !document.querySelector('[data-act="reopen"]')) render(); else redrawCard(i);
  }
  else if (a === 'info') { const i = +b.dataset.ex; openInfo.has(i) ? openInfo.delete(i) : openInfo.add(i); redrawCard(i); }
  else if (a === 'exswap') openSheet(+b.dataset.ex);
  else if (a === 'rmset') { const i = +b.dataset.ex; const ex = exFor(selDay)[i]; const k = exKey(ex.n); const l = getLog(selDay); if ((l.ex[k] || []).length > planSets(ex, selDay)) { l.ex[k].pop(); reindexDay(selDay); save(); redrawCard(i); } }
  else if (a === 'quick') { DB.quick[selDay] = !DB.quick[selDay]; if (!DB.quick[selDay]) delete DB.quick[selDay]; save(); render(); }
  else if (a === 'arms') { DB.swaps[selDay] = 'arms'; save(); render(); }
  else if (a === 'norest') { delete DB.swaps[selDay]; save(); render(); }
  else if (a === 'swapopen') { swapOpen = !swapOpen; render(); }
  else if (a === 'swapto') doSwap(selDay, b.dataset.to);
  else if (a === 'swapreset') { weekDays(selDay).forEach(d => { if (!dayHasWork(d)) delete DB.swaps[d]; }); swapOpen = false; save(); render(); toast('Week back to the normal plan.'); }
  else if (a === 'addset') { const i = +b.dataset.ex; const ex = exFor(selDay)[i]; const k = exKey(ex.n); const l = getLog(selDay); const n = Math.max(planSets(ex, selDay), (l.ex[k] || []).length); setRef(i, n); save(); redrawCard(i); }
  else if (a === 'savebody') {
    const kg = parseFloat($('#bkg').value.replace(',', '.')); const w = parseFloat($('#bw').value.replace(',', '.'));
    if (!(kg > 0) && !(w > 0)) return toast('Type a weight or a waist first.');
    const t = todayISO(); let e = bodyOn(t); if (!e) { e = { d: t }; DB.body.push(e); }
    if (kg > 0) e.kg = kg; if (w > 0) e.waist = w; save(); render(); toast('Saved. ' + line());
  }
  else if (a === 'notif') askNotif();
  else if (a === 'testtimer') { unlockAudio(); startTimer(10, 'Test timer'); }
  else if (a === 'export') exportData();
  else if (a === 'ics') makeICS();
}

/* ---------- screen wake ---------- */
let wakeLock = null;
async function wake(on) {
  try {
    if (on && DB.settings.wake && 'wakeLock' in navigator) { wakeLock = await navigator.wakeLock.request('screen'); }
    else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
  } catch (e) { /* not allowed right now */ }
}

/* ---------- rest timer ---------- */
const audio = $('#restAudio');
let timer = null; // {end,total,label}
let audioUrl = null; let tickH = null; let actx = null;
try { const t = JSON.parse(localStorage.getItem(KEY + '-timer')); if (t && t.end > Date.now()) timer = t; } catch (e) {}

function unlockAudio() {
  try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) {}
}
/* Build a WAV that is silent until the end, with beeps at 3-2-1 and a chime at 0.
   Playing it as a media track keeps the sound on time even when the phone is locked. */
function timerWav(sec, withSound) {
  const sr = 8000, total = Math.ceil((sec + 1.6) * sr); const buf = new ArrayBuffer(44 + total); const v = new DataView(buf);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + total, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, sr, true); v.setUint32(28, sr, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, total, true);
  const d = new Uint8Array(buf, 44);
  d.fill(128); // true silence until the countdown beeps
  if (withSound) {
    const tone = (t0, dur, f, amp) => { const a = Math.floor(t0 * sr), n = Math.floor(dur * sr); for (let i = 0; i < n && a + i < total; i++) { if (a + i < 0) continue; const env = Math.min(1, i / 80, (n - i) / 200); d[a + i] = 128 + Math.round(amp * env * Math.sin(2 * Math.PI * f * i / sr)); } };
    [3, 2, 1].forEach(k => { if (sec - k >= 0) tone(sec - k, .14, 880, 70); });
    tone(sec, .22, 659, 100); tone(sec + .22, .22, 880, 100); tone(sec + .44, .5, 1319, 100);
  }
  return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
}
function startTimer(sec, label) {
  timer = { end: Date.now() + sec * 1000, total: sec, label, q: line() };
  persistTimer(); playTrack(); notifyStart(); showFull(true); loop();
}
function persistTimer() { try { localStorage.setItem(KEY + '-timer', JSON.stringify(timer)); } catch (e) {} }
function playTrack() {
  if (!timer) return;
  const left = (timer.end - Date.now()) / 1000; if (left <= 0) return;
  if (audioUrl) URL.revokeObjectURL(audioUrl);
  audioUrl = timerWav(left, DB.settings.sound); audio.src = audioUrl; audio.currentTime = 0;
  const p = audio.play(); if (p && p.catch) p.catch(() => {});
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: `Rest · ends ${fmtTime(timer.end)}`, artist: timer.label, album: 'Summer Shred', artwork: [{ src: 'icons/icon-512-v2.png', sizes: '512x512', type: 'image/png' }] });
      navigator.mediaSession.setActionHandler('pause', () => stopTimer());
      navigator.mediaSession.setActionHandler('stop', () => stopTimer());
      navigator.mediaSession.setActionHandler('play', () => {});
      if (navigator.mediaSession.setPositionState) navigator.mediaSession.setPositionState({ duration: left + 1.6, position: 0, playbackRate: 1 });
    } catch (e) {}
  }
}
function adjust(d) { if (!timer) return; timer.end += d * 1000; timer.total = Math.max(5, timer.total + d); if (timer.end <= Date.now() + 1000) return stopTimer(); persistTimer(); playTrack(); notifyStart(); loop(); }
function stopTimer(finished) {
  if (finished && timer) { if (DB.settings.vibrate && navigator.vibrate) navigator.vibrate([250, 120, 250, 120, 500]); notifyEnd(); }
  timer = null; persistTimer(); clearTimeout(tickH);
  setTimeout(() => { try { audio.pause(); } catch (e) {} }, finished ? 1800 : 0);
  $('#mini').hidden = true; $('#full').hidden = true;
  if ('mediaSession' in navigator) try { navigator.mediaSession.metadata = null; } catch (e) {}
}
function showFull(on) { drawPresets(); $('#full').hidden = !on; $('#mini').hidden = on || !timer; if (timer) { $('#fullLbl').textContent = timer.label; $('#fullQ').textContent = timer.q; } }
function loop() {
  clearTimeout(tickH); if (!timer) return;
  const left = (timer.end - Date.now()) / 1000;
  if (left <= 0) { stopTimer(true); toast('Rest over. ' + line()); return; }
  const frac = left / timer.total;
  $('#fullT').textContent = mmss(left); $('#miniT').textContent = mmss(left);
  $('#ringArc').style.strokeDashoffset = (282.7 * (1 - frac)).toFixed(1);
  $('#miniBar').style.width = (frac * 100).toFixed(1) + '%';
  if ($('#full').hidden) $('#mini').hidden = false;
  const sc = $('#sessClock'); const L = DB.logs[selDay]; if (sc && L && L.start) sc.textContent = hms((Date.now() - L.start) / 1000);
  tickH = setTimeout(loop, 250);
}
setInterval(() => { const sc = $('#sessClock'); const L = DB.logs[selDay]; if (!timer && sc && L && L.start) sc.textContent = hms((Date.now() - L.start) / 1000); }, 1000);
$('#tPlus').onclick = () => adjust(15);
$('#tMinus').onclick = () => adjust(-15);
$('#tSkip').onclick = () => stopTimer();
$('#tHide').onclick = () => showFull(false);
$('#mini').onclick = () => showFull(true);
const PRESETS = [60, 90, 120, 150, 180, 240];
function drawPresets() { $('#presets').innerHTML = PRESETS.map(s => `<button data-p="${s}" aria-pressed="${!!timer && timer.total === s}">${mmss(s)}</button>`).join(''); }
drawPresets();
$('#presets').onclick = e => { const p = e.target.dataset.p; if (p && timer) { timer.end = Date.now() + p * 1000; timer.total = +p; persistTimer(); playTrack(); notifyStart(); drawPresets(); loop(); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden) { loop(); if (DB.logs[selDay] && DB.logs[selDay].start && !DB.logs[selDay].end) wake(true); } });

/* ---------- notifications ---------- */
async function askNotif() {
  if (!('Notification' in window)) return toast('This browser has no notifications. On iPhone, add the app to your Home Screen first.');
  const p = await Notification.requestPermission(); DB.settings.notify = p === 'granted'; save(); render();
  toast(p === 'granted' ? 'Notifications on.' : 'Notifications are blocked in your phone settings.');
}
async function notify(title, body, opts = {}) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try { const reg = await navigator.serviceWorker.ready; await reg.showNotification(title, { body, icon: 'icons/icon-192-v2.png', badge: 'icons/icon-192-v2.png', tag: 'rest', renotify: true, ...opts }); }
  catch (e) { try { new Notification(title, { body }); } catch (e2) {} }
}
function notifyStart() { if (timer) notify(`Resting · back at ${fmtTime(timer.end)}`, `${timer.label}. ${timer.q}`, { silent: true }); }
function notifyEnd() { notify('Rest over. Next set.', line(), { vibrate: [250, 120, 250], requireInteraction: false }); }

/* ---------- calendar file ---------- */
function makeICS() {
  const [hh, mm] = (DB.settings.time || '18:00').split(':').map(Number); const mins = DB.settings.mins || 75;
  const now = new Date(); const fmt = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  let out = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Summer Shred//EN', 'CALSCALE:GREGORIAN'];
  const RR = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];
  for (let dow = 1; dow <= 6; dow++) {
    const k = BY_DOW[dow]; let d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hh, mm);
    while (d.getDay() !== dow) d = addDays(d, 1);
    const e = new Date(d.getTime() + mins * 60000);
    out.push('BEGIN:VEVENT', `UID:summer-shred-${k}-${dow}@summertracker`, `DTSTAMP:${stamp}`, `DTSTART:${fmt(d)}`, `DTEND:${fmt(e)}`,
      `RRULE:FREQ=WEEKLY;BYDAY=${RR[dow]};UNTIL=20270627T235959Z`, `SUMMARY:Summer Shred · ${SESS[k].name}`,
      `DESCRIPTION:${SESS[k].ex.map(x => x.n).join(', ').replace(/,/g, '\\,')}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:Gym in 30 minutes. Lock in.', 'TRIGGER:-PT30M', 'END:VALARM', 'END:VEVENT');
  }
  out.push('END:VCALENDAR');
  download(new Blob([out.join('\r\n')], { type: 'text/calendar' }), 'summer-shred.ics');
  toast('Calendar file ready. Open it to add your sessions.');
}

/* ---------- backup ---------- */
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
function exportData() { download(new Blob([JSON.stringify(DB, null, 1)], { type: 'application/json' }), `summer-shred-backup-${todayISO()}.json`); }
function importFile(f) {
  if (!f) return; const r = new FileReader();
  r.onload = () => { try { const d = JSON.parse(r.result); if (!d.logs || !d.body) throw 0; DB = d; DB.swaps = d.swaps || {}; DB.quick = d.quick || {}; DB.exSwap = d.exSwap || {}; DB.exDefault = d.exDefault || {}; DB.custom = d.custom || []; buildHist(); DB.settings = Object.assign(blank().settings, d.settings || {}); save(); render(); toast('Backup restored.'); } catch (e) { toast('That file is not a Summer Shred backup.'); } };
  r.readAsText(f);
}


/* ---------- exercise library + swap sheet ---------- */
const MUSCLES = ['chest', 'shoulders', 'triceps', 'lats', 'middle back', 'traps', 'biceps', 'forearms', 'quadriceps', 'hamstrings', 'glutes', 'adductors', 'abductors', 'calves', 'abdominals', 'lower back'];
// main muscle of a plan exercise, from its name
function appMuscle(n) {
  const s = n.toLowerCase();
  const rules = [[/adductor/, 'adductors'], [/abductor|abduction/, 'abductors'], [/hip thrust|kickback|glute/, 'glutes'], [/leg curl|romanian|nordic/, 'hamstrings'],
    [/calf/, 'calves'], [/crunch|roll-out|rollout|leg raise|ab wheel/, 'abdominals'], [/leg extension|squat|leg press|hack|pendulum/, 'quadriceps'],
    [/wrist/, 'forearms'], [/triceps|pushdown|dip/, 'triceps'], [/curl/, 'biceps'], [/lateral raise|shoulder press|reverse pec|rear delt|reverse fly/, 'shoulders'],
    [/pulldown|pull-up|pullup/, 'lats'], [/row/, 'middle back'], [/shrug/, 'traps'], [/press|fly|pec deck|bench/, 'chest']];
  for (const [re, m] of rules) if (re.test(s)) return m;
  return '';
}
const norm = s => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const LIB = { list: null, loading: null };
function appCatalog() {
  const seen = new Map();
  const add = (n, m, src) => { const k = norm(n); if (!seen.has(k)) seen.set(k, { n, m, src, k }); };
  for (const sk of Object.keys(SESS)) for (const ex of SESS[sk].ex) add(ex.n, [appMuscle(ex.n)], 'plan');
  for (const sk of Object.keys(QUICK)) for (const ex of QUICK[sk]) add(ex.n, [appMuscle(ex.n)], 'plan');
  for (const c of DB.custom) add(c.n, c.m, 'mine');
  for (const x of (LIB.list || [])) add(x[0], x[1], 'lib');
  return [...seen.values()];
}
function loadLib() {
  if (LIB.list) return Promise.resolve(LIB.list);
  if (!LIB.loading) LIB.loading = fetch('lib/exercises.json?v=1').then(r => { if (!r.ok) throw 0; return r.json(); })
    .then(j => (LIB.list = j.x)).catch(() => { LIB.loading = null; return null; });
  return LIB.loading;
}
let sheet = null; // { i, scope }
function openSheet(i) {
  const ex = exFor(selDay)[i]; sheet = { i, scope: 'today', q: '' };
  $('#sheet').hidden = false; document.body.style.overflow = 'hidden';
  drawSheet();
  loadLib().then(() => { if (sheet) drawSheet(true); });
}
function closeSheet() { sheet = null; $('#sheet').hidden = true; document.body.style.overflow = ''; }
function drawSheet(keepInput) {
  if (!sheet) return;
  const s = selDay, k = sessFor(s); const planEx = planFor(s)[sheet.i]; const cur = exFor(s)[sheet.i];
  const target = appMuscle(planEx.n); const all = appCatalog();
  const q = norm(sheet.q || ''); const words = q ? q.split(' ') : [];
  const pick = (n, note) => `<button class="pick${exKey(n) === exKey(cur.n) ? ' cur' : ''}" data-pick="${esc(n)}"><span>${esc(n)}</span>${note ? `<small>${esc(note)}</small>` : ''}</button>`;
  let body = '';
  if (words.length) {
    const hits = all.filter(x => words.every(w => x.k.includes(w) || (x.m || []).some(m => m.includes(w)))).slice(0, 40);
    body += `<h4>Results</h4>${hits.length ? hits.map(x => pick(x.n, (x.m || []).filter(Boolean).join(', '))).join('') : '<p class="note">Nothing found. Add it as your own below.</p>'}`;
  } else {
    body += `<h4>From your plan</h4>${pick(planEx.n, 'plan exercise')}${pick(planEx.swap, 'listed alternative')}`;
    const mine = DB.custom.filter(c => (c.m || []).includes(target));
    if (mine.length) body += `<h4>Your exercises</h4>${mine.map(c => pick(c.n, c.m.join(', '))).join('')}`;
    const same = all.filter(x => x.src !== 'mine' && (x.m || [])[0] === target && exKey(x.n) !== exKey(planEx.n) && exKey(x.n) !== exKey(planEx.swap));
    body += `<h4>Same muscle: ${esc(target || 'similar')}</h4>${same.slice(0, 30).map(x => pick(x.n, x.src === 'plan' ? 'in your plan' : (x.m || []).slice(1).join(', '))).join('') || '<p class="note">Loading the library…</p>'}`;
    if (!LIB.list) body += '<p class="note">Downloading the full library (one time, about 45 KB)…</p>';
  }
  body += `<h4>Not listed? Add your own</h4><div class="addown"><input id="ownName" placeholder="e.g. Single-arm cross-body pushdown" value="${esc(sheet.own || '')}"><select id="ownMus">${MUSCLES.map(m => `<option${m === target ? ' selected' : ''}>${m}</option>`).join('')}</select><button class="btn sea" data-act="addown">Add and use</button></div>`;
  const inp = $('#sheetQ');
  $('#sheetHead').innerHTML = `<div><div class="note">Swap for ${DOW[parse(s).getDay()]} · keeps ${planSets(planEx, s)} × ${esc(Array.isArray(planEx.reps) ? 'top set + back-offs' : planEx.reps)}, rest ${planEx.rest ? mmss(planEx.rest) : 'none'}</div><h3>${esc(cur.n)}</h3></div>`;
  $('#sheetScope').innerHTML = `<button data-scope="today" aria-pressed="${sheet.scope === 'today'}">Just today</button><button data-scope="always" aria-pressed="${sheet.scope === 'always'}">Always for this slot</button>`;
  $('#sheetBody').innerHTML = body;
  if (!keepInput && inp) inp.value = sheet.q || '';
}
function pickExercise(name) {
  const s = selDay, k = sessFor(s); const planEx = planFor(s)[sheet.i]; const ok = exKey(planEx.n);
  if (sheet.scope === 'always') {
    if (exKey(name) === ok) delete DB.exDefault[k + '|' + ok]; else DB.exDefault[k + '|' + ok] = name;
    if (DB.exSwap[s]) { delete DB.exSwap[s][ok]; if (!Object.keys(DB.exSwap[s]).length) delete DB.exSwap[s]; }
  } else {
    const def = DB.exDefault[k + '|' + ok];
    DB.exSwap[s] = DB.exSwap[s] || {};
    if (exKey(name) === exKey(def || planEx.n)) delete DB.exSwap[s][ok]; else DB.exSwap[s][ok] = name;
    if (!Object.keys(DB.exSwap[s]).length) delete DB.exSwap[s];
  }
  save(); const scope = sheet.scope; closeSheet(); render();
  toast(scope === 'always' ? `${name} is now in your plan for every ${SESS[k].short} day.` : `${name} for today only.`);
}
$('#sheet').addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) { if (e.target.id === 'sheet') closeSheet(); return; }
  if (t.id === 'sheetClose') return closeSheet();
  if (t.dataset.scope) { sheet.scope = t.dataset.scope; return drawSheet(true); }
  if (t.dataset.pick) return pickExercise(t.dataset.pick);
  if (t.dataset.act === 'addown') {
    const n = ($('#ownName').value || '').trim().replace(/\s+/g, ' '); const m = $('#ownMus').value;
    if (n.length < 3) return toast('Type the exercise name first.');
    if (!DB.custom.some(c => exKey(c.n) === exKey(n))) DB.custom.push({ n, m: [m] });
    return pickExercise(n);
  }
});
$('#sheetQ').addEventListener('input', e => { if (!sheet) return; sheet.q = e.target.value; drawSheet(true); });
$('#sheet').addEventListener('input', e => { if (e.target.id === 'ownName' && sheet) sheet.own = e.target.value; });

/* ---------- boot ---------- */
document.querySelectorAll('nav.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; if (tab === 'today') selDay = todayISO(); render(); scrollTo(0, 0); });
/* ---------- updates ---------- */
// The app opens from the stored copy. A new version downloads in the background; this banner offers the switch.
function showUpdate(worker) {
  if (!worker || $('#upd')) return;
  const b = document.createElement('button'); b.id = 'upd'; b.className = 'updbar';
  b.innerHTML = '<b>New version ready</b><span>Tap to update</span>';
  b.onclick = () => { flushSave(); b.querySelector('span').textContent = 'Updating…'; worker.postMessage({ type: 'SKIP_WAITING' }); };
  document.body.appendChild(b);
}
if ('serviceWorker' in navigator) {
  let reloading = false, lastCheck = 0;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (reloading || !window.__hadController) return; reloading = true; flushSave(); location.reload(); });
  window.__hadController = !!navigator.serviceWorker.controller;
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(reg => {
    const watch = w => w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdate(w); });
    if (reg.waiting && navigator.serviceWorker.controller) showUpdate(reg.waiting);
    watch(reg.installing);
    reg.addEventListener('updatefound', () => watch(reg.installing));
    const check = () => { if (Date.now() - lastCheck > 15 * 60000) { lastCheck = Date.now(); reg.update().catch(() => {}); } };
    check();
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  }).catch(() => {}));
}
buildHist();
render();
PERF.ready = performance.now();
if (timer) { playTrack(); showFull(false); loop(); }
