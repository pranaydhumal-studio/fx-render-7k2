// LightEngine demo V4 — Sample C Kokoro voice natural delivery (segment speed, overlap tokna), shadows OFF (Pranay 26 Dec), conversational voice rewrite "Hawai jahaz ki khidki me chhed kyu hai?!" — NASA storytelling grammar
// (Pranay 26 Dec 2026: zoom-out par dusra character/scene reveal missing tha).
// 14 shots, every cut on a word. Zoom-out = REVEAL (shots 2, 6, 11, 13), character ENTRY walking
// into frame (3 Meera, 7 Chacha, 13 Chacha), solo reaction shots (4, 9), scene me ACTION:
// panes alag hote hain (6), dabav ke teer chalte hain (10), dhund saaf hoti hai (12).
// Cast from library (kit/cast.js) — alag head shapes. Seth ji silent gag passenger.
// Captions burned later as big yellow-keyword ASS (caption:false here).
import { Card, CHACHA, film, frameShot, keyedCamera, MEERA, RAJU, SETH, World } from 'cutout';
import { buildPlace } from './props.js';
import WORDS from './words.js';
const END = 47.811;
const WIN = [1.02, 1.1, -2.6];
const MEERA_HOST = { ...MEERA, body: '#173a6e', sash: '#e3262b', shoe: '#101828' }; // air-hostess uniform

const curve = (keys) => (t) => {
  let v = keys[0][1];
  for (let i = 0; i < keys.length; i++) {
    const [tk, vk] = keys[i], nx = keys[i + 1];
    if (t >= tk) { if (!nx) v = vk; else { const u = Math.min(1, (t - tk) / (nx[0] - tk)); v = vk + (nx[1] - vk) * u * u * (3 - 2 * u); } }
  }
  return v;
};
function add(w, cfg, pos, pose, expr, name) {
  return w.addCard(new Card(cfg, { pose, expr, name })).at(...pos);
}
/** Character walks into frame (entry, no teleport): position lerps from->to over t0..t1 with a bob. */
function walkIn(w, card, from, to, t0, t1) {
  const u = curve([[t0, 0], [t1, 1]]);
  w.onUpdate((t) => {
    const k = u(t);
    card.group.position.set(
      from[0] + (to[0] - from[0]) * k,
      from[1] + (k > 0 && k < 1 ? Math.abs(Math.sin(t * 7)) * 0.045 : 0),
      from[2] + (to[2] - from[2]) * k);
  });
}
/** Hold A drifting, ease to B at tm over dur (NASA camera grammar; settled first frame). */
function camera(w, A, B, { tm = 0.55, dur = 1.5, seed = 7, drift = [0.03, 0, -0.02] } = {}) {
  const nudge = (k, s) => ({ ...k, pos: k.pos.map((v, i) => v + drift[i] * s), look: k.look.map((v, i) => v + drift[i] * s) });
  w.cameraFn = keyedCamera(B
    ? [{ t: 0, ...A }, { t: tm, ...nudge(A, tm), ease: 'linear' }, { t: tm + dur, ...B }]
    : [{ t: 0, ...A }], { drift, wobble: 0.12, seed });
}
const K = (pos, look, fov = 65) => ({ pos, look, fov });
const F = (targets, size, yaw, x, angle = 'eye', fov = 65) => frameShot(targets, { size, yaw, x, angle, fov });

const DEFS = [
  // 1 HOOK: Raju shocked close, ungli khidki ke chhed ki taraf (solo, frame-1)
  [0, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'cabin', highlight: 'hole', board: ['HAWAI JAHAZ', 'KHIDKI'] });
    const r = add(w, RAJU, [-0.15, -0.55, -0.85], 'point', 'surprised', 'raju');
    r.lookAt(WIN, 0.7);
    r.swaps([{ t: 1.1, pose: 'stunned', expr: 'shout' }]);
    camera(w, F([r], 'close', -0.25, 0.36, 'eye', 52), F([r], 'close', -0.1, 0.38, 'eye', 46), { tm: 0.5, dur: 1.1, seed: 51 });
    return w;
  }],
  // 2 REVEAL zoom-out: cabin poora khulta hai, Seth ji pehli baar dikhte hain (stunned gag)
  [1.85, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'cabin', highlight: 'hole', board: ['HAWAI JAHAZ', 'KHIDKI'] });
    const r = add(w, RAJU, [-0.15, -0.55, -0.85], 'point', 'surprised', 'raju');
    const s = add(w, SETH, [-1.5, -0.55, -1.05], 'stand', 'neutral', 'seth');
    r.lookAt(WIN, 0.7); s.lookAt(r);
    s.swaps([{ t: 0.9, pose: 'raise', expr: 'stunned' }]);
    camera(w, F([r], 'close', -0.1, 0.38, 'eye', 46), F([r, s], 'full', 0.05, 0.5, 'eye', 72), { tm: 0.2, dur: 0.75, seed: 52 });
    return w;
  }],
  // 3 ENTRY: Meera aisle se chal kar frame me aati hai, Raju+Seth uski taraf dekhte hain
  [3.25, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'cabin', highlight: 'hole', board: ['GHABRAO', 'MAT!'] });
    const r = add(w, RAJU, [0.1, -0.55, -0.9], 'lean', 'surprised', 'raju');
    const s = add(w, SETH, [-1.95, -0.55, -1.2], 'hips', 'surprised', 'seth');
    const m = add(w, MEERA_HOST, [-1.2, -0.55, -0.1], 'walk', 'happy', 'meera');
    walkIn(w, m, [-3.4, -0.55, 0.6], [-1.2, -0.55, -0.1], 0.1, 2.1);
    m.swaps([{ t: 2.1, pose: 'point', expr: 'happy' }]);
    r.lookAt(m); s.lookAt(m); m.lookAt(r);
    r.nodding = true;
    camera(w, F([r, s, m], 'full', 0.25, 0.5, 'eye', 70), F([s, m, r], 0.17, -0.12, 0.5, 'eye', 68), { tm: 0.55, dur: 2.2, seed: 53 });
    return w;
  }],
  // 4 SOLO reaction: Raju akela, bada sawaal, push-in
  [6.45, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'cabin', highlight: 'hole', board: ['HAWA ANDAR', 'KYU NAHI?'] });
    const r = add(w, RAJU, [-0.35, -0.55, -0.8], 'shrug', 'surprised', 'raju');
    r.lookAt(WIN, 0.6);
    r.swaps([{ t: 1.4, pose: 'point', expr: 'surprised' }]);
    camera(w, F([r], 'medium', 0.35, 0.4), F([r], 'close', 0.12, 0.42, 'eye', 50), { tm: 0.55, dur: 1.9, seed: 54 });
    return w;
  }],
  // 5 Meera akeli cross-section me, teen parat ek saath band (action se pehle)
  [9.92, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    const refs = buildPlace(w, { place: 'cross', highlight: 'panes', board: ['TEEN PARAT', '3 LAYERS'] });
    refs.paneGroups.forEach((g) => g.position.set(1.0, 1.42, -2.35));
    refs.hole.position.set(1.0, 0.82, -2.24);
    const m = add(w, MEERA_HOST, [-0.75, -0.55, -0.25], 'point', 'happy', 'meera');
    m.lookAt([1.0, 1.42, -2.35], 0.7);
    camera(w, K([-0.55, 1.45, 4.1], [0.05, 1.2, -1.6], 62), K([-0.35, 1.5, 4.8], [0.05, 1.2, -1.7], 64), { tm: 0.5, dur: 1.2, seed: 55 });
    return w;
  }],
  // 6 ACTION + REVEAL: paratein alag hoti hain, crane-out par BAHAR/BEECH/ANDAR poora dikhta hai
  [13.6, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    const refs = buildPlace(w, { place: 'cross', highlight: 'panes', board: ['TEEN PARAT', '3 LAYERS'] });
    const u = curve([[0.35, 0], [1.9, 1]]);
    w.onUpdate((t) => {
      const k = u(t);
      refs.paneGroups.forEach((g, i) => {
        const b = refs.paneBase[i];
        g.position.set(1.0 + (b[0] - 1.0) * k, 1.42 + (b[1] - 1.42) * k, -2.35 + (b[2] + 2.35) * k);
      });
      const mid = refs.paneGroups[1].position;
      refs.hole.position.set(mid.x, mid.y - 0.6, mid.z + 0.11);
    });
    const m = add(w, MEERA_HOST, [-0.75, -0.55, -0.25], 'push', 'happy', 'meera');
    m.lookAt([1.0, 1.42, -2.35], 0.7);
    m.swaps([{ t: 1.9, pose: 'point', expr: 'happy' }]);
    camera(w, K([-0.35, 1.5, 4.8], [0.05, 1.2, -1.7], 64), K([0.1, 1.65, 5.9], [0.1, 1.1, -1.8], 68), { tm: 0.3, dur: 1.15, seed: 56 });
    return w;
  }],
  // 7 ENTRY: Chacha side se chal kar aata hai, Meera ki taraf sawaal
  [17.24, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'cross', highlight: 'panes', board: ['CHHED KIS', 'PARAT ME?'] });
    const m = add(w, MEERA_HOST, [-0.1, -0.55, -0.2], 'stand', 'happy', 'meera');
    const c = add(w, CHACHA, [-1.75, -0.55, -0.4], 'walk', 'surprised', 'chacha');
    walkIn(w, c, [-3.3, -0.55, 0.3], [-1.75, -0.55, -0.4], 0.1, 1.55);
    c.swaps([{ t: 1.55, pose: 'point', expr: 'surprised' }]);
    c.lookAt(m); m.lookAt(c); m.nodding = true;
    camera(w, F([c, m], 'full', 0.22, 0.5, 'eye', 68), F([c, m], 'medium', -0.12, 0.48), { tm: 0.55, dur: 2.0, seed: 57 });
    return w;
  }],
  // 8 ECU beech wali parat: Meera ungli chhed par, chhed pulse karta hai, swing pan
  [20.77, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    const refs = buildPlace(w, { place: 'cross', highlight: 'middle', board: ['BEECH WALI', 'PARAT'] });
    w.onUpdate((t) => { const s = 1 + 0.14 * Math.sin(t * 5); refs.hole.scale.set(s, s, 1); });
    const m = add(w, MEERA_HOST, [-0.55, -0.55, -0.3], 'point', 'happy', 'meera');
    const c = add(w, CHACHA, [-1.8, -0.55, -0.55], 'lean', 'surprised', 'chacha');
    m.lookAt([1.0, 1.0, -2.3], 0.7); c.lookAt(m); c.nodding = true;
    camera(w, F([m, c], 'close', -0.42, 0.38, 'eye', 52), F([m, c], 'close', 0.18, 0.4, 'eye', 52), { tm: 0.5, dur: 2.6, seed: 58 });
    return w;
  }],
  // 9 SOLO wing par: Raju akela shrug, low wide, hawa me sawaal
  [24.58, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'wing', board: ['CHHED KARTA', 'KYA HAI?'] });
    const r = add(w, RAJU, [-0.5, -0.55, -0.7], 'shrug', 'surprised', 'raju');
    r.swaps([{ t: 1.3, pose: 'raise', expr: 'shout' }, { t: 2.2, pose: 'shrug', expr: 'surprised' }]);
    camera(w, F([r], 'full', -0.22, 0.46, 'low', 70), F([r], 'medium', 0.08, 0.47, 'low'), { tm: 0.55, dur: 2.0, seed: 59 });
    return w;
  }],
  // 10 ACTION: dabav ke teer chhed ki taraf chalte hain, Meera samjhati hai, Chacha dhakka pose
  [28.62, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    const refs = buildPlace(w, { place: 'cross', highlight: 'pressure', board: ['HAWA KA', 'DABAV'] });
    w.onUpdate((t) => {
      refs.arrows.forEach((a, i) => { a.position.x = -0.55 + ((t * 0.55 + i * 0.33) % 1) * 0.85; });
    });
    const m = add(w, MEERA_HOST, [-1.35, -0.55, -0.25], 'point', 'happy', 'meera');
    const c = add(w, CHACHA, [-2.35, -0.55, -0.5], 'push', 'neutral', 'chacha');
    m.lookAt([0.6, 1.4, -2.2], 0.65); c.lookAt(m); c.nodding = true;
    camera(w, F([m, c], 'medium', -0.42, 0.4), F([m, c], 'close', -0.08, 0.42, 'eye', 54), { tm: 0.5, dur: 2.1, seed: 60 });
    return w;
  }],
  // 11 REVEAL zoom-out: plane ki naak close -> poora jahaz runway par, Raju+Chacha chhote scale me
  [32.4, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'runway', board: ['BAHAR WALI', 'PARAT'] });
    const r = add(w, RAJU, [0.15, -0.55, 0.55], 'point', 'happy', 'raju');
    const c = add(w, CHACHA, [1.25, -0.55, 0.35], 'thumb', 'happy', 'chacha');
    r.lookAt([2.5, 2.2, -3.5], 0.7); c.lookAt(r);
    camera(w, K([4.9, 2.5, 1.6], [6.1, 2.1, -3.4], 44), K([0.4, 2.5, 12.2], [0.5, 0.65, -3.2], 68),
      { tm: 0.45, dur: 2.2, seed: 61, drift: [0.05, 0.01, -0.03] });
    return w;
  }],
  // 12 ACTION: dhund jamti hai phir saaf hoti hai, Raju cheer, Seth thumb
  [36.46, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    const refs = buildPlace(w, { place: 'cabin', highlight: 'fog', board: ['DHUND NAHI', 'JAMTI!'] });
    const u = curve([[0.7, 1], [2.3, 0.12]]);
    w.onUpdate((t) => { const k = u(t); refs.fogBlobs.forEach((b) => b.scale.set(1.3 * k, 0.75 * k, 0.35)); });
    const r = add(w, RAJU, [-0.3, -0.55, -0.85], 'cheer', 'happy', 'raju');
    const s = add(w, SETH, [-1.6, -0.55, -1.05], 'thumb', 'happy', 'seth');
    r.lookAt(WIN, 0.65); s.lookAt(r);
    r.motion.hop = { t0: 0.8, every: 0.9, dur: 0.45, h: 0.09 };
    camera(w, F([r, s], 'medium', 0.28, 0.44), F([r, s], 'close', 0.02, 0.46, 'eye', 52), { tm: 0.55, dur: 2.0, seed: 62 });
    return w;
  }],
  // 13 ENTRY + REVEAL: terminal me Chacha chal kar aata hai, crane-out par teeno + terminal
  [39.59, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'terminal', board: ['AGLI FLIGHT', 'DEKHNA!'] });
    const m = add(w, MEERA_HOST, [-1.15, -0.55, -0.3], 'point', 'happy', 'meera');
    const r = add(w, RAJU, [0.05, -0.55, -0.55], 'wave', 'happy', 'raju');
    const c = add(w, CHACHA, [1.35, -0.55, -0.35], 'walk', 'happy', 'chacha');
    walkIn(w, c, [3.3, -0.55, 0.5], [1.35, -0.55, -0.35], 0.1, 1.45);
    c.swaps([{ t: 1.45, pose: 'thumb', expr: 'happy' }]);
    m.lookAt(r); r.lookAt(m); c.lookAt(m);
    camera(w, F([m, r, c], 'full', -0.18, 0.5, 'eye', 70), F([m, r, c], 'full', 0.12, 0.5, 'eye', 70), { tm: 0.5, dur: 1.7, seed: 63 });
    return w;
  }],
  // 14 CTA close: teeno camera ki taraf, wave + point, comment
  [43.35, () => {
    const w = new World({ grade: 'exterior', shadows: false });
    buildPlace(w, { place: 'terminal', board: ['DEKHA THA?', 'COMMENT KARO'] });
    const m = add(w, MEERA_HOST, [-1.35, -0.55, -0.35], 'point', 'happy', 'meera');
    const r = add(w, RAJU, [-0.15, -0.55, -0.5], 'wave', 'happy', 'raju');
    const c = add(w, CHACHA, [1.05, -0.55, -0.35], 'thumb', 'happy', 'chacha');
    camera(w, F([m, r, c], 'medium', -0.2, 0.48), F([m, r, c], 'close', 0.12, 0.5, 'eye', 54), { tm: 0.5, dur: 1.8, seed: 64 });
    return w;
  }],
];

const shots = DEFS.map(([from, build], i) => ({
  from, to: i === DEFS.length - 1 ? END : DEFS[i + 1][0], build,
}));

export default film({ words: WORDS, caption: false, shots });
