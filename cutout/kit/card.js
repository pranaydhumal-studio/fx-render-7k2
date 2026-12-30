// Character cards (STYLE_SPEC §4): one flat card per character, drawn with Canvas2D into a 512×1024 texture
// per (character, pose, expression, marks), lit like a rounded object through a puffy normal map made from
// the card's own alpha, alpha-tested shadows, turning about Y only to face the camera.
import * as THREE from 'three';
import { contactShadow } from './geom.js';
import { PALETTE } from './palette.js';
import { LIT, litCardMaterial, look, shadeCard } from './light.js';

export const CARD_W = 512, CARD_H = 1024, CARD_M = 1.75;          // texture px, card height in metres
const HEAD_D = 0.38 * CARD_H, R = HEAD_D / 2, CX = CARD_W / 2, CY = 40 + R;
const OUTLINE = 0.023 * HEAD_D;                                     // ≈ 9 px, heavier on the shadow side
const LIMB = 0.058 * HEAD_D;                                        // ≈ 23 px — Pranay 25 Dec 2026: "Hands and legs are too thin"; chunky-cartoon limbs (~3.6x old stick), engine-wide (LightEngine)
const BODY_TOP = CY + R * 0.78, BODY_H = 0.95 * HEAD_D, BODY_BOT = BODY_TOP + BODY_H;
const FOOT_Y = 1008;
const INK = PALETTE.ink;

// ---------------------------------------------------------------- shapes
function headRadius(a) { return R * (1 + 0.022 * Math.sin(3 * a + 0.7) + 0.013 * Math.sin(5 * a + 2.1) - 0.012 * Math.cos(2 * a)); }
// Head shapes (Pranay 26 Dec 2026: "Head ka shape same kuu rakha hai vo bhi change karo").
// cfg.headShape is opt-in; absent/'round' = the original outline exactly, so old episodes never change.
// Each shape is a real outline change (width profile over the skull), not a size scale: pt(a) returns
// [x, y] offsets from the head centre (a: 0 = right, PI/2 = chin, -PI/2 = crown). face.dx/ey/my keep
// eyes and mouth placed for that skull. Silhouettes must read apart with colours covered.
const HEAD_SHAPES = {
  round:    { face: { dx: 0.30, ey: 0, my: 0.46 }, pt: (a) => { const r = headRadius(a); return [Math.cos(a) * r, Math.sin(a) * r]; } },
  forehead: { face: { dx: 0.33, ey: 0.07, my: 0.40 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (1.16 - 0.38 * (v + 1) / 2), v * R * (v < 0 ? 1.07 : 0.90)]; } }, // bada maattha, chhoti thuddi
  oval:     { face: { dx: 0.25, ey: 0, my: 0.50 }, pt: (a) => [Math.cos(a) * R * 0.79, Math.sin(a) * R * 1.13] },        // lamba anda-aakar
  long:     { face: { dx: 0.22, ey: -0.02, my: 0.54 }, pt: (a) => [Math.cos(a) * R * 0.67, Math.sin(a) * R * 1.17] },    // bahut lamba, patla
  egg:      { face: { dx: 0.27, ey: 0.02, my: 0.44 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (0.95 - 0.26 * (v + 1) / 2), v * R * 1.07]; } }, // upar gol, neeche patla
  pointy:   { face: { dx: 0.28, ey: -0.04, my: 0.38 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a), d = Math.max(0, v); return [c * R * (0.96 - 0.36 * d * d), v * R * (1 + 0.22 * d * d * d)]; } }, // nokdaar thuddi
  square:   { face: { dx: 0.34, ey: -0.02, my: 0.44 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), 0.58) * R * 0.97 * (1 + 0.07 * Math.max(0, v)), Math.sign(v) * Math.pow(Math.abs(v), 0.76) * R * 0.99]; } }, // chaukor jabda
  wide:     { face: { dx: 0.36, ey: -0.03, my: 0.38 }, pt: (a) => [Math.cos(a) * R * 1.19, Math.sin(a) * R * 0.85] },    // chauda, chhota
  pear:     { face: { dx: 0.33, ey: -0.04, my: 0.42 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (0.80 + 0.40 * (v + 1) / 2), v * R * 0.97]; } }, // upar patla, neeche chauda
  diamond:  { face: { dx: 0.30, ey: 0, my: 0.44 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (0.76 + 0.38 * (1 - v * v)), v * R * 1.09]; } }, // gaal chaade, maattha-thuddi patle
  // ---- 10 more skulls for the 20-character library (Pranay 26 Dec 2026 16:41 IST: "20 characters banao")
  heart:    { face: { dx: 0.32, ey: -0.06, my: 0.34 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a), d = Math.max(0, v); return [c * R * (1.08 - 0.62 * d * d), v * R * (v < 0 ? 0.94 : 1.12)]; } }, // chauda maattha, nokdaar chhoti thuddi
  trapezoid:{ face: { dx: 0.30, ey: -0.02, my: 0.42 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), 0.72) * R * (0.82 + 0.30 * (v + 1) / 2), Math.sign(v) * Math.pow(Math.abs(v), 0.8) * R * 0.98]; } }, // upar patla, chauda chaukor jabda
  shield:   { face: { dx: 0.31, ey: -0.04, my: 0.40 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (v < -0.2 ? 1.02 : 1.02 - 0.42 * Math.pow((v + 0.2) / 1.2, 2)), v * R * (v < 0 ? 0.88 : 1.08)]; } }, // chapta upar, neeche dhalan
  barrel:   { face: { dx: 0.33, ey: 0, my: 0.40 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), 0.55) * R * (0.94 + 0.14 * (1 - v * v)), Math.sign(v) * Math.pow(Math.abs(v), 0.72) * R * 0.92]; } }, // beech me phoola, chapta upar-neeche
  teardrop: { face: { dx: 0.28, ey: 0.06, my: 0.46 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (0.62 + 0.48 * (v + 1) / 2), v * R * 1.10]; } }, // patla upar, gol bhara neeche
  angular:  { face: { dx: 0.30, ey: -0.02, my: 0.42 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), 0.45) * R * (0.98 - 0.18 * Math.abs(v)), Math.sign(v) * Math.pow(Math.abs(v), 0.55) * R * 1.02]; } }, // kone-daar hexagon jaisa
  dome:     { face: { dx: 0.34, ey: 0.02, my: 0.40 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * 1.10, v < 0 ? v * R * 1.02 : Math.pow(v, 0.6) * R * 0.80]; } }, // bada gol gumbad, chapti thuddi
  capsule:  { face: { dx: 0.26, ey: 0, my: 0.48 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [Math.sign(c) * Math.pow(Math.abs(c), 0.62) * R * 0.84, v * R * 1.16]; } }, // lamba, seedhe kinare
  wedge:    { face: { dx: 0.30, ey: -0.08, my: 0.32 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (1.14 - 0.55 * (v + 1) / 2), v * R * 0.96]; } }, // upar bahut chauda, neeche sankra
  bulb:     { face: { dx: 0.30, ey: 0.04, my: 0.44 }, pt: (a) => { const c = Math.cos(a), v = Math.sin(a); return [c * R * (0.74 + 0.44 * Math.exp(-Math.pow(v - 0.35, 2) / 0.18)), v * R * 1.04]; } }, // neeche gol gaal, patla maattha
};
export const HEAD_SHAPE_NAMES = Object.keys(HEAD_SHAPES);
const shapeOf = (cfg = {}) => HEAD_SHAPES[cfg.headShape] || HEAD_SHAPES.round;
/** Half-width of this skull at eye level, in px — for glasses temples, earrings, side locks. */
const headHalfW = (cfg = {}) => Math.max(...Array.from({ length: 73 }, (_, i) => Math.abs(shapeOf(cfg).pt((i / 72) * Math.PI * 2)[0])));
/** Half-width of this skull at height v (sin units, -1 crown .. +1 chin) — earrings sit ON the outline. */
const headWidthAt = (cfg = {}, v = 0) => Math.max(10, ...Array.from({ length: 145 }, (_, i) => shapeOf(cfg).pt((i / 144) * Math.PI * 2))
  .filter(([, y]) => Math.abs(y / R - v) < 0.07).map(([x]) => Math.abs(x)));
function headPath(ctx, cfg = {}, grow = () => 0) {
  const sh = shapeOf(cfg);
  ctx.beginPath();
  for (let i = 0; i <= 140; i++) {
    const a = (i / 140) * Math.PI * 2;
    let [x, y] = sh.pt(a);
    const g = grow(a), r = Math.hypot(x, y) || 1;
    x += (x / r) * g; y += (y / r) * g;
    i ? ctx.lineTo(CX + x, CY + y) : ctx.moveTo(CX + x, CY + y);
  }
  ctx.closePath();
}
function bodyPath(ctx, inflate = 0) {
  const t = BODY_TOP, b = BODY_BOT, i = inflate;
  ctx.beginPath();
  ctx.moveTo(CX, t - i);
  ctx.bezierCurveTo(CX + 62 + i, t - i, CX + 82 + i, t + 90, CX + 104 + i, b - 110);
  ctx.bezierCurveTo(CX + 128 + i, b - 40, CX + 92 + i, b + i, CX, b + i);
  ctx.bezierCurveTo(CX - 92 - i, b + i, CX - 128 - i, b - 40, CX - 104 - i, b - 110);
  ctx.bezierCurveTo(CX - 82 - i, t + 90, CX - 62 - i, t - i, CX, t - i);
  ctx.closePath();
}
const stroke = (ctx, w, col = INK, path = null) => { ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; path ? ctx.stroke(path) : ctx.stroke(); };

// rubber-hose limb through S, bowing through E (elbow/knee), to H
function hose(ctx, S, E, Hd, col = INK, width = LIMB) {
  const C = [2 * E[0] - (S[0] + Hd[0]) / 2, 2 * E[1] - (S[1] + Hd[1]) / 2];
  if (col !== INK) { ctx.beginPath(); ctx.moveTo(...S); ctx.quadraticCurveTo(...C, ...Hd); stroke(ctx, width + 9); }
  ctx.beginPath(); ctx.moveTo(...S); ctx.quadraticCurveTo(...C, ...Hd); stroke(ctx, width, col);
}

// arm poses for the LEFT side of the card (screen left); the right side mirrors unless the pose overrides it
const ARMS = {
  stand: { L: [[CX - 74, BODY_TOP + 78], [CX - 134, BODY_TOP + 160], [CX - 112, BODY_TOP + 250]] },
  point: { L: [[CX - 74, BODY_TOP + 78], [CX - 134, BODY_TOP + 160], [CX - 112, BODY_TOP + 250]], R: [[CX + 74, BODY_TOP + 80], [CX + 160, BODY_TOP + 118], [CX + 236, BODY_TOP + 66]], finger: true },
  raise: { L: [[CX - 70, BODY_TOP + 64], [22, BODY_TOP + 6], [34, CY - 14]] },
  shrug: { L: [[CX - 74, BODY_TOP + 74], [CX - 180, BODY_TOP + 130], [CX - 222, BODY_TOP + 52]] },
  stunned: { L: [[CX - 74, BODY_TOP + 78], [CX - 168, BODY_TOP + 172], [CX - 214, BODY_TOP + 250]] },
  // fix round: both hands together in front of the chest (holding a prop: card.hold())
  hold: { L: [[CX - 74, BODY_TOP + 78], [CX - 138, BODY_TOP + 150], [CX - 34, BODY_TOP + 172]] },
  // fix round: one hand up holding something high (a roller, a glass), the other on the hip
  lift: { L: [[CX - 74, BODY_TOP + 78], [CX - 140, BODY_TOP + 150], [CX - 70, BODY_TOP + 176]], R: [[CX + 74, BODY_TOP + 70], [CX + 190, BODY_TOP + 60], [CX + 222, BODY_TOP - 30]] },
  // fix round: both arms reaching to screen right (pushing, painting a wall); pushL mirrors it
  push: { L: [[CX - 74, BODY_TOP + 80], [CX + 30, BODY_TOP + 168], [CX + 190, BODY_TOP + 118]], R: [[CX + 74, BODY_TOP + 80], [CX + 162, BODY_TOP + 134], [CX + 236, BODY_TOP + 88]] },
};
// fix round, part 3: acting poses with a verb (cheer, hips, run, walk, thumb, wave, lean, peek). `legs` picks a leg set.
Object.assign(ARMS, {
  cheer: { L: [[CX - 70, BODY_TOP + 64], [CX - 196, BODY_TOP + 10], [CX - 232, CY - 70]], R: [[CX + 70, BODY_TOP + 64], [CX + 200, BODY_TOP + 4], [CX + 236, CY - 80]], open: 'both' },
  hips: { L: [[CX - 74, BODY_TOP + 78], [CX - 176, BODY_TOP + 150], [CX - 100, BODY_TOP + 214]] },
  run: { L: [[CX - 74, BODY_TOP + 78], [CX - 160, BODY_TOP + 90], [CX - 196, BODY_TOP + 8]], R: [[CX + 74, BODY_TOP + 80], [CX + 120, BODY_TOP + 190], [CX + 200, BODY_TOP + 240]], legs: 'run' },
  walk: { L: [[CX - 74, BODY_TOP + 78], [CX - 140, BODY_TOP + 140], [CX - 150, BODY_TOP + 226]], R: [[CX + 74, BODY_TOP + 80], [CX + 112, BODY_TOP + 172], [CX + 172, BODY_TOP + 230]], legs: 'walk' },
  thumb: { L: [[CX - 74, BODY_TOP + 78], [CX - 134, BODY_TOP + 160], [CX - 112, BODY_TOP + 250]], R: [[CX + 74, BODY_TOP + 80], [CX + 196, BODY_TOP + 150], [CX + 226, BODY_TOP + 50]], thumb: true },
  wave: { L: [[CX - 74, BODY_TOP + 78], [CX - 134, BODY_TOP + 160], [CX - 112, BODY_TOP + 250]], R: [[CX + 70, BODY_TOP + 66], [CX + 214, BODY_TOP + 30], [CX + 232, CY - 30]], open: true },
  lean: { L: [[CX - 74, BODY_TOP + 78], [CX - 176, BODY_TOP + 150], [CX - 100, BODY_TOP + 214]], R: [[CX + 74, BODY_TOP + 80], [CX + 170, BODY_TOP + 150], [CX + 236, BODY_TOP + 196]], legs: 'cross' },
  peek: { L: [[CX - 74, BODY_TOP + 78], [CX - 40, BODY_TOP + 10], [CX - 96, CY + R * 0.5]], R: [[CX + 74, BODY_TOP + 78], [CX + 40, BODY_TOP + 10], [CX + 96, CY + R * 0.5]], legs: 'knees' },
});
// Muscle Mistakes gym poses (ripped proportions, canvas coords of drawGymCard below).
// Press reps are 17 quantised steps press0..press16 (down->up): the scene puts each dumbbell centre
// exactly on GRIPS[pose] for the SAME step, so the bar can never leave the fist (Pranay 26 Dec:
// "have me utha ra hai sab" — dumbbells floating in air).
const PRESS_KEYS = [ // [handX, handY, elbowX, elbowY] left side at u = 0 (down), 0.5 (mid), 1 (up)
  [84, 352, 46, 462], [70, 238, 40, 356], [100, 118, 76, 232],
];
const pressAt = (u) => {
  const [a, b] = u < 0.5 ? [PRESS_KEYS[0], PRESS_KEYS[1]] : [PRESS_KEYS[1], PRESS_KEYS[2]], k = (u % 0.5) * 2;
  const m = a.map((v, i) => Math.round(v + (b[i] - v) * k));
  return { L: [[118, 318], [m[2], m[3]], [m[0], m[1]]] };
};
Object.assign(ARMS, {
  pressDown: pressAt(0), pressMid: pressAt(0.5), pressUp: pressAt(1),
  flex:      { L: [[118, 318], [54, 396], [92, 218]] },
  pointChest:{ L: [[118, 318], [76, 452], [112, 566]], R: [[394, 318], [428, 462], [304, 372]], finger: true },
});
for (let i = 0; i <= 16; i++) ARMS[`press${i}`] = pressAt(i / 16);
// Smooth gait cycles (Pranay 30 Dec: "Movement smooth karo"): 12 quantised steps per cycle,
// walk0..11 / run0..11, arms swinging opposite the same-side leg. A scene steps through them
// on a swaps() timeline with a per-entry `blend` crossfade (Card.blendDur), so limbs travel
// continuously instead of one static walk pose sliding across the set. Opt-in poses only:
// existing scenes keep the old single walk/run pose exactly.
const gaitArm = (u, run) => {
  const arm = (s) => {
    const th = Math.PI * 2 * (u + (s < 0 ? 0 : 0.5));
    const swing = -Math.sin(th);                       // arm opposite its leg
    const lift = Math.max(0, -swing);                  // hand rises as it swings back (pump)
    return run
      ? [[CX + s * 74, BODY_TOP + 76], [CX + s * (132 + swing * 26), BODY_TOP + 158 - lift * 26],
         [CX + s * 148 + swing * 78, BODY_TOP + 196 - lift * 96]]
      : [[CX + s * 74, BODY_TOP + 78], [CX + s * 136 + swing * 30, BODY_TOP + 152],
         [CX + s * 144 + swing * 54, BODY_TOP + 234 - lift * 18]];
  };
  return { L: arm(-1), R: arm(1) };
};
for (let i = 0; i < 12; i++) {
  ARMS[`walk${i}`] = { ...gaitArm(i / 12, false), legs: `walk${i}` };
  ARMS[`run${i}`] = { ...gaitArm(i / 12, true), legs: `run${i}` };
}
const mirror = (p) => [CARD_W - p[0], p[1]];
ARMS.pushL = { L: ARMS.push.R.map(mirror), R: ARMS.push.L.map(mirror) };
ARMS.runL = { L: ARMS.run.R.map(mirror), R: ARMS.run.L.map(mirror), legs: 'runL' };
export const POSES = Object.keys(ARMS);
const toM = (h) => [+(((h[0] - CX) / CARD_W) * (CARD_M / 2)).toFixed(3), +(CARD_M * (1 - h[1] / CARD_H)).toFixed(3)];
/** Where each pose's prop hand is, in card metres from the card's foot centre ([x right, y up]). */
export const HANDS = Object.fromEntries(Object.entries(ARMS).map(([k, a]) => [k, toM((a.R || a.L.map(mirror))[2])]));
HANDS.hold = [0, +(CARD_M * (1 - (BODY_TOP + 172) / CARD_H)).toFixed(3)];
/** Both hands of each pose in card metres: { L: [x, y], R: [x, y] } (L = screen left). */
export const GRIPS = Object.fromEntries(Object.entries(ARMS).map(([k, a]) => [k, { L: toM(a.L[2]), R: toM((a.R || a.L.map(mirror))[2]) }]));

// legs: [hip, knee, foot] per side (s = −1 screen left, +1 right) and the toe direction
const LEGS = {
  stand: (s) => [[CX + s * 42, BODY_BOT - 14], [CX + s * 60, (BODY_BOT + FOOT_Y) / 2], [CX + s * 56, FOOT_Y - 10], s],
  run: (s) => (s < 0 ? [[CX - 40, BODY_BOT - 14], [CX - 120, BODY_BOT + 60], [CX - 150, FOOT_Y - 120], -1] : [[CX + 40, BODY_BOT - 14], [CX + 110, (BODY_BOT + FOOT_Y) / 2 + 20], [CX + 70, FOOT_Y - 10], 1]),
  walk: (s) => (s < 0 ? [[CX - 40, BODY_BOT - 14], [CX - 84, (BODY_BOT + FOOT_Y) / 2], [CX - 92, FOOT_Y - 24], -1] : [[CX + 40, BODY_BOT - 14], [CX + 84, (BODY_BOT + FOOT_Y) / 2], [CX + 96, FOOT_Y - 10], 1]),
  cross: (s) => (s < 0 ? [[CX - 42, BODY_BOT - 14], [CX - 20, (BODY_BOT + FOOT_Y) / 2], [CX + 40, FOOT_Y - 10], 1] : [[CX + 42, BODY_BOT - 14], [CX + 60, (BODY_BOT + FOOT_Y) / 2], [CX + 56, FOOT_Y - 10], 1]),
  knees: (s) => [[CX + s * 42, BODY_BOT - 14], [CX + s * 110, (BODY_BOT + FOOT_Y) / 2 + 30], [CX + s * 60, FOOT_Y - 10], s],
};
LEGS.runL = (s) => { const [h, k, f, d] = LEGS.run(-s); return [mirror(h), mirror(k), mirror(f), -d]; };
// Gait legs matching gaitArm above: foot swings sin, lifts only on the swing-through
// (cos > 0), knee bends with the lift — stance foot stays planted at FOOT_Y.
const gaitLegs = (u, run) => (s) => {
  const th = Math.PI * 2 * (u + (s < 0 ? 0 : 0.5));
  const swing = Math.sin(th), lift = Math.max(0, Math.cos(th));
  const amp = run ? 98 : 66, rise = run ? 118 : 48;
  return [[CX + s * 42, BODY_BOT - 14],
          [CX + s * 58 + swing * (run ? 52 : 38) + lift * (run ? 30 : 16), (BODY_BOT + FOOT_Y) / 2 - lift * (run ? 52 : 26)],
          [CX + s * 54 + swing * amp, FOOT_Y - 10 - lift * rise], s];
};
for (let i = 0; i < 12; i++) { LEGS[`walk${i}`] = gaitLegs(i / 12, false); LEGS[`run${i}`] = gaitLegs(i / 12, true); }

// ---------------------------------------------------------------- faces
export const EXPRESSIONS = {
  neutral: { eyes: 'oval', brow: [0, 0], mouth: 'smirk' },
  happy: { eyes: 'arc', brow: [-0.15, 8], mouth: 'grin', cheeks: true },
  shout: { eyes: 'oval', brow: [0.5, -4], mouth: 'shout' },
  surprised: { eyes: 'wide', brow: [-0.25, 16], mouth: 'o' },
  smug: { eyes: 'half', brow: [0.08, 0], browUp: true, mouth: 'smirk' },
  angry: { eyes: 'oval', brow: [0.55, -6], mouth: 'gritted' },
  stunned: { eyes: 'wide', brow: [-0.35, 12], mouth: 'o', dazed: true },
  blink: { eyes: 'closed', brow: [0, 0], mouth: 'smirk' },
};

function drawEyes(ctx, type, ex, ey, turn, dxF = 0.3) {
  const dx = R * dxF, w = R * 0.115, h = R * 0.19;
  for (const s of [-1, 1]) {
    const x = ex + s * dx;
    ctx.save();
    if (type === 'oval' || type === 'half') {
      // LightEngine eye-line (Pranay 25 Dec 2026): white eye + pupil shifted by `turn` so gaze direction reads on screen
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, ey, w * 1.35, h, 0, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(x + turn * w * 0.62, ey + h * 0.05, w * 0.62, h * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + turn * w * 0.62 - w * 0.2, ey - h * 0.3, w * 0.2, 0, Math.PI * 2); ctx.fill();
      if (type === 'half') {          // heavy lid over the top half
        ctx.fillStyle = PALETTE.head; ctx.fillRect(x - w * 1.6, ey - h * 1.5, w * 3.2, h * 1.45);
        ctx.beginPath(); ctx.moveTo(x - w * 1.35, ey - h * 0.02); ctx.lineTo(x + w * 1.35, ey - h * 0.1); stroke(ctx, 8);
      }
    } else if (type === 'arc') {
      ctx.beginPath(); ctx.arc(x, ey + h * 0.35, w * 1.25, Math.PI * 1.12, Math.PI * 1.88); stroke(ctx, 9);
    } else if (type === 'closed') {
      ctx.beginPath(); ctx.moveTo(x - w * 1.2, ey); ctx.quadraticCurveTo(x, ey + h * 0.35, x + w * 1.2, ey); stroke(ctx, 8);
    } else if (type === 'wide') {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, ey, w * 1.75, h * 1.25, 0, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x + turn * w * 0.95, ey + h * 0.1, w * 0.55, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + turn * w * 0.95 - w * 0.2, ey - h * 0.08, w * 0.18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
}

const BROW_W = 13, BROW_GAP = 7;
/** Lowest y the cap brim reaches at x (its line plus the brim ellipse sticking out to the right), with its ink. */
function capBrimBottom(x) {
  const line = CY - R * 0.42, bx = CX + R * 0.78, a = R * 0.42, u = (x - bx) / a;
  return line + (Math.abs(u) < 1 ? R * 0.085 * Math.sqrt(1 - u * u) : 0) + 3.5;
}

function drawBrows(ctx, e, ex, ey, cfg = {}) {
  const [tilt, lift] = e.brow, dx = R * (shapeOf(cfg).face.dx), len = R * 0.25;
  for (const s of [-1, 1]) {
    const up = e.browUp && s === 1 ? 14 : 0;
    let by = ey - R * 0.3 - lift - up - (e.eyes === 'wide' ? R * 0.06 : 0);
    const x0 = ex + s * dx - len / 2, x1 = ex + s * dx + len / 2;
    // tilt > 0: inner ends down (angry); < 0: inner ends up (worried)
    const inner = s === -1 ? x1 : x0, outer = s === -1 ? x0 : x1;
    let yo = by - tilt * len * 0.25, yi = by + tilt * len * 0.45;
    if (cfg.hat === 'cap') {       // brows stay clear of the cap brim (gate 1): push the whole brow down if an end touches it
      const push = Math.max(0, capBrimBottom(outer) + BROW_GAP + BROW_W / 2 - yo, capBrimBottom(inner) + BROW_GAP + BROW_W / 2 - yi);
      yo += push; yi += push;
    }
    ctx.beginPath(); ctx.moveTo(outer, yo); ctx.lineTo(inner, yi); stroke(ctx, BROW_W);
  }
}

function drawMouth(ctx, type, mx, my, turn) {
  ctx.save();
  const w = R * 0.3;
  if (type === 'smirk') {
    ctx.beginPath(); ctx.moveTo(mx - w * 0.55, my + 2); ctx.quadraticCurveTo(mx + w * 0.05, my + 12, mx + w * 0.6, my - 10); stroke(ctx, 8);
  } else if (type === 'o') {
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(mx, my + 4, w * 0.2, w * 0.27, 0, 0, Math.PI * 2); ctx.fill();
  } else if (type === 'grin') {
    ctx.beginPath(); ctx.moveTo(mx - w * 0.8, my - 8); ctx.quadraticCurveTo(mx, my - 2, mx + w * 0.8, my - 8); ctx.quadraticCurveTo(mx, my + w * 0.95, mx - w * 0.8, my - 8); ctx.closePath();
    ctx.fillStyle = INK; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, my - 12, w * 2, w * 0.3); ctx.fillStyle = PALETTE.tongue; ctx.beginPath(); ctx.ellipse(mx, my + w * 0.75, w * 0.4, w * 0.25, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(mx - w * 0.8, my - 8); ctx.quadraticCurveTo(mx, my - 2, mx + w * 0.8, my - 8); ctx.quadraticCurveTo(mx, my + w * 0.95, mx - w * 0.8, my - 8); stroke(ctx, 6);
  } else if (type === 'gritted') {
    const gw = w * 1.4, gh = w * 0.5;
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(mx - gw / 2, my - gh / 2, gw, gh, gh * 0.4); ctx.fill(); stroke(ctx, 7);
    ctx.beginPath(); ctx.moveTo(mx - gw / 2, my); ctx.lineTo(mx + gw / 2, my);
    for (let i = 1; i < 5; i++) { const x = mx - gw / 2 + (gw * i) / 5; ctx.moveTo(x, my - gh / 2); ctx.lineTo(x, my + gh / 2); }
    stroke(ctx, 4);
  } else if (type === 'shout') {
    ctx.beginPath(); ctx.moveTo(mx - w * 0.75, my - w * 0.2); ctx.quadraticCurveTo(mx, my - w * 0.42, mx + w * 0.75, my - w * 0.2);
    ctx.quadraticCurveTo(mx + w * 0.6, my + w * 1.15, mx, my + w * 1.2); ctx.quadraticCurveTo(mx - w * 0.6, my + w * 1.15, mx - w * 0.75, my - w * 0.2); ctx.closePath();
    ctx.fillStyle = INK; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = PALETTE.tongue; ctx.beginPath(); ctx.ellipse(mx, my + w * 1.05, w * 0.48, w * 0.35, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillRect(mx - w, my - w * 0.45, w * 2, w * 0.28); ctx.restore();
  }
  ctx.restore();
}

function drawNose(ctx, nx, ny, turn) {
  const d = turn >= 0 ? 1 : -1;
  ctx.beginPath(); ctx.moveTo(nx - d * 4, ny - 16); ctx.quadraticCurveTo(nx + d * 16, ny + 2, nx - d * 4, ny + 8); stroke(ctx, 6);
}

// ---------------------------------------------------------------- outfits
function drawBodyPattern(ctx, cfg) {
  ctx.save(); bodyPath(ctx); ctx.clip();
  const p = cfg.pattern || [];
  if (p.includes('stripes')) {
    ctx.fillStyle = cfg.patternColor || 'rgba(255,255,255,0.35)';
    for (let y = BODY_TOP + 40; y < BODY_BOT; y += 44) ctx.fillRect(0, y, CARD_W, 16);
  }
  if (p.includes('pinstripe')) {
    ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 3;
    for (let x = CX - 140; x < CX + 140; x += 22) { ctx.beginPath(); ctx.moveTo(x, BODY_TOP); ctx.lineTo(x, BODY_BOT); ctx.stroke(); }
  }
  if (p.includes('vest')) {
    ctx.fillStyle = PALETTE.shirt;
    ctx.beginPath(); ctx.moveTo(CX - 46, BODY_TOP); ctx.lineTo(CX, BODY_TOP + 120); ctx.lineTo(CX + 46, BODY_TOP); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(CX - 46, BODY_TOP); ctx.lineTo(CX, BODY_TOP + 120); ctx.lineTo(CX + 46, BODY_TOP); stroke(ctx, 5);
  }
  if (p.includes('hivis')) {
    // a hi-vis safety vest over the shirt: two orange panels with a gap down the middle, white reflective bands
    const vc = cfg.vestColor || '#ff7a1a';
    ctx.fillStyle = vc;
    ctx.fillRect(0, BODY_TOP, CX - 26, CARD_H); ctx.fillRect(CX + 26, BODY_TOP, CARD_W, CARD_H);
    ctx.fillStyle = '#f4f6f8';
    for (const y of [BODY_TOP + 150, BODY_TOP + 230]) { ctx.fillRect(0, y, CX - 26, 18); ctx.fillRect(CX + 26, y, CARD_W, 18); }
    for (const x of [CX - 26, CX + 26]) { ctx.beginPath(); ctx.moveTo(x, BODY_TOP); ctx.lineTo(x, BODY_BOT); stroke(ctx, 4, 'rgba(26,26,31,0.7)'); }
  }
  if (p.includes('collar') || p.includes('tie')) {
    ctx.fillStyle = PALETTE.shirt;
    ctx.beginPath(); ctx.moveTo(CX - 40, BODY_TOP + 4); ctx.lineTo(CX, BODY_TOP + 46); ctx.lineTo(CX + 40, BODY_TOP + 4); ctx.lineTo(CX, BODY_TOP - 10); ctx.closePath(); ctx.fill(); stroke(ctx, 5);
  }
  if (p.includes('tie')) {
    ctx.fillStyle = cfg.tie || PALETTE.tieRed;
    ctx.beginPath(); ctx.moveTo(CX - 12, BODY_TOP + 34); ctx.lineTo(CX + 12, BODY_TOP + 34); ctx.lineTo(CX + 20, BODY_TOP + 160); ctx.lineTo(CX, BODY_TOP + 184); ctx.lineTo(CX - 20, BODY_TOP + 160); ctx.closePath(); ctx.fill(); stroke(ctx, 5);
  }
  if (p.includes('buttons')) {
    ctx.beginPath(); ctx.moveTo(CX, BODY_TOP + 40); ctx.lineTo(CX, BODY_BOT); stroke(ctx, 4, 'rgba(26,26,31,0.6)');
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(CX + 18, BODY_TOP + 80 + i * 62, 10, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4); }
  }
  if (p.includes('gym')) {
    // target muscle solid red: upper chest (both pecs, top band only)
    ctx.fillStyle = '#e3262b';
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(CX + sd * 56, BODY_TOP + 74, 66, 54, sd * 0.25, 0, Math.PI * 2); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(CX, BODY_TOP + 18); ctx.lineTo(CX, BODY_TOP + 96); stroke(ctx, 5, 'rgba(26,26,31,0.55)');
    // abs lines below the red zone
    ctx.beginPath(); ctx.moveTo(CX, BODY_TOP + 110); ctx.lineTo(CX, BODY_BOT - 118); stroke(ctx, 4, 'rgba(26,26,31,0.4)');
    for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(CX - 44, BODY_TOP + 138 + i * 42); ctx.lineTo(CX + 44, BODY_TOP + 138 + i * 42); stroke(ctx, 4, 'rgba(26,26,31,0.4)'); }
    // black gym shorts + yellow waistband
    ctx.fillStyle = '#14181f'; ctx.fillRect(0, BODY_BOT - 112, CARD_W, 112);
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(0, BODY_BOT - 112, CARD_W, 14);
    ctx.beginPath(); ctx.moveTo(CX, BODY_BOT - 98); ctx.lineTo(CX, BODY_BOT); stroke(ctx, 5, 'rgba(255,255,255,0.35)');
  }
  if (p.includes('sari')) {
    // diagonal sari sash (pallu) with a gold border, shoulder to opposite hip
    const sash = cfg.sash || '#ffd23f';
    ctx.fillStyle = sash;
    ctx.beginPath(); ctx.moveTo(CX - 118, BODY_TOP); ctx.lineTo(CX - 30, BODY_TOP);
    ctx.lineTo(CX + 128, BODY_BOT - 130); ctx.lineTo(CX + 128, BODY_BOT - 40); ctx.lineTo(CX - 118, BODY_TOP + 190);
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(CX - 30, BODY_TOP); ctx.lineTo(CX + 128, BODY_BOT - 130); stroke(ctx, 7, 'rgba(26,26,31,0.65)');
    ctx.beginPath(); ctx.moveTo(CX - 52, BODY_TOP); ctx.lineTo(CX + 106, BODY_BOT - 130); stroke(ctx, 5, 'rgba(255,255,255,0.75)');
    // small gold dots on the blouse side
    ctx.fillStyle = 'rgba(255,210,63,0.85)';
    for (const [dx, dy] of [[64, 70], [92, 130], [58, 190], [88, 250]]) { ctx.beginPath(); ctx.arc(CX + dx, BODY_TOP + dy, 7, 0, Math.PI * 2); ctx.fill(); }
  }
  if (p.includes('kurta')) {
    // kurta placket: centre line + small buttons + chest pocket
    ctx.beginPath(); ctx.moveTo(CX, BODY_TOP + 8); ctx.lineTo(CX, BODY_BOT - 60); stroke(ctx, 5, 'rgba(26,26,31,0.55)');
    for (let i = 0; i < 4; i++) { ctx.fillStyle = cfg.sash || '#ffd23f'; ctx.beginPath(); ctx.arc(CX, BODY_TOP + 52 + i * 56, 8, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 3.5); }
    ctx.beginPath(); ctx.roundRect(CX + 44, BODY_TOP + 96, 52, 44, 8); stroke(ctx, 5, 'rgba(26,26,31,0.55)');
  }
  if (p.includes('belt')) { ctx.fillStyle = INK; ctx.fillRect(0, BODY_BOT - 70, CARD_W, 16); ctx.fillStyle = PALETTE.hatYellow; ctx.fillRect(CX - 14, BODY_BOT - 74, 28, 24); }
  ctx.restore();
}

function drawHair(ctx, cfg, singed) {
  const top = CY - R;
  if (singed) {                       // frizzy dark tuft + a curl of smoke
    ctx.beginPath(); let x = CX - 72; ctx.moveTo(x, top + 22);
    for (let i = 0; i < 12; i++) { x += 12; ctx.lineTo(x, top - 6 - (i % 2 ? 24 : 0) - Math.abs(Math.sin(i * 1.7)) * 6); }
    ctx.lineTo(CX + 72, top + 22); ctx.closePath(); ctx.fillStyle = PALETTE.soot; ctx.fill(); stroke(ctx, 5);
    ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.arc(CX + R * 0.95, top + 40, 14, Math.PI * 0.2, Math.PI * 1.6); ctx.moveTo(CX + R * 1.12, top + 6); ctx.arc(CX + R * 1.02, top + 8, 10, 0, Math.PI * 1.4); stroke(ctx, 6, '#8a8f9c'); ctx.globalAlpha = 1;
    return;
  }
  if (cfg.hair === 'gym') {
    ctx.save(); headPath(ctx, cfg); ctx.clip();
    ctx.fillStyle = '#17130f'; ctx.fillRect(0, 0, CARD_W, CY - R * 0.55);       // short black hair
    ctx.fillStyle = '#ffd23f'; ctx.fillRect(0, CY - R * 0.62, CARD_W, R * 0.3); // yellow headband
    ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(0, CY - R * 0.38, CARD_W, 6);
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, CARD_W, CY - R * 0.3); ctx.clip(); headPath(ctx, cfg); stroke(ctx, 6); ctx.restore();
  } else if (cfg.hair === 'tuft') {
    ctx.beginPath(); ctx.moveTo(CX - 18, top + 6); ctx.quadraticCurveTo(CX - 30, top - 30, CX - 4, top - 34);
    ctx.moveTo(CX + 2, top + 4); ctx.quadraticCurveTo(CX + 4, top - 36, CX + 30, top - 30); stroke(ctx, 8);
  } else if (cfg.hair === 'part') {
    ctx.save(); headPath(ctx, cfg); ctx.clip();
    ctx.fillStyle = cfg.hairColor || PALETTE.hair; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(CARD_W, 0); ctx.lineTo(CARD_W, CY - R * 0.62);
    for (let i = 0; i <= 10; i++) ctx.lineTo(CARD_W - (i / 10) * CARD_W, CY - R * 0.62 + Math.sin(i * 1.4) * 8 - (i > 6 ? 10 : 0));
    ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(CX - R * 0.35, top + 4); ctx.lineTo(CX - R * 0.25, CY - R * 0.66); stroke(ctx, 5, '#555');
    ctx.restore();
  } else if (cfg.hair === 'bun' || cfg.hair === 'ponytail') {
    // cast library (26 Dec 2026): ladies' hair — cap of hair + bun on top, or a side ponytail
    const hc = cfg.hairColor || PALETTE.hair;
    ctx.save(); headPath(ctx, cfg); ctx.clip();
    ctx.fillStyle = hc; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(CARD_W, 0); ctx.lineTo(CARD_W, CY - R * 0.52);
    for (let i = 0; i <= 10; i++) ctx.lineTo(CARD_W - (i / 10) * CARD_W, CY - R * 0.52 + Math.sin(i * 1.2) * 7);
    ctx.closePath(); ctx.fill();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(CX + sd * headHalfW(cfg) * 0.92, CY + R * 0.12, R * 0.17, R * 0.52, sd * 0.12, 0, Math.PI * 2); ctx.fill(); } // side locks
    ctx.restore();
    if (cfg.hair === 'bun') {
      ctx.fillStyle = hc; ctx.beginPath(); ctx.arc(CX + R * 0.42, CY - R * 0.98, R * 0.3, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
      ctx.fillStyle = cfg.hairTie || '#e3262b'; ctx.beginPath(); ctx.arc(CX + R * 0.42, CY - R * 0.98, R * 0.11, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4);
    } else {
      ctx.fillStyle = hc; ctx.beginPath(); ctx.ellipse(CX + headHalfW(cfg) * 1.02, CY + R * 0.28, R * 0.24, R * 0.72, -0.28, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
      ctx.fillStyle = cfg.hairTie || '#ffd23f'; ctx.beginPath(); ctx.arc(CX + headHalfW(cfg) * 0.88, CY - R * 0.34, R * 0.13, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4);
    }
  } else if (cfg.hair === 'curls') {
    ctx.fillStyle = cfg.hairColor || PALETTE.hair;
    for (let i = 0; i < 7; i++) { const a = Math.PI * (1.15 + (i / 6) * 0.7); ctx.beginPath(); ctx.arc(CX + Math.cos(a) * R * 0.97, CY + Math.sin(a) * R * 0.97, 24, 0, Math.PI * 2); ctx.fill(); }
  }
}

function drawHat(ctx, cfg) {
  // hats hug the skull (the card keeps 40 px of headroom), brims may stick out sideways
  const col = cfg.hatColor || PALETTE.hatYellow;
  const line = cfg.hat === 'cap' ? CY - R * 0.42 : CY - R * 0.36;
  if (!cfg.hat) return;
  ctx.save(); headPath(ctx, cfg); ctx.clip();
  ctx.fillStyle = col; ctx.fillRect(0, 0, CARD_W, line);
  if (cfg.hat === 'hardhat') { ctx.beginPath(); ctx.moveTo(CX, 0); ctx.lineTo(CX, line); stroke(ctx, 7); ctx.beginPath(); ctx.moveTo(CX - R * 0.5, line); ctx.quadraticCurveTo(CX - R * 0.45, CY - R * 0.9, CX - R * 0.1, CY - R * 0.98); stroke(ctx, 4, 'rgba(255,255,255,0.7)'); }
  ctx.restore();
  // re-ink the skull edge over the hat, then the brim
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, CARD_W, line + 1); ctx.clip(); headPath(ctx, cfg); stroke(ctx, 6); ctx.restore();
  if (cfg.hat === 'cap') {
    ctx.beginPath(); ctx.moveTo(CX - R * 0.92, line); ctx.lineTo(CX + R * 0.6, line); stroke(ctx, 7);
    ctx.beginPath(); ctx.ellipse(CX + R * 0.78, line, R * 0.42, R * 0.085, -0.05, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); stroke(ctx, 7);
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(CX, CY - R + 4, 9, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4);
  } else if (cfg.hat === 'hardhat') {
    ctx.beginPath(); ctx.ellipse(CX, line, R * 1.1, R * 0.1, 0, 0, Math.PI * 2); ctx.fillStyle = col; ctx.fill(); stroke(ctx, 7);
  } else if (cfg.hat === 'pagdi' && cfg.pagdiStyle === 'dastar') {
    // Sardar Ji dastar (Pranay 26 Dec 16:49: "face bilkul sahi dikhna chaiye"): a real turban dome
    // sitting ON the skull — wider than the head, layered diagonal wraps, front fold, straight
    // bottom band clear above the brows. Drawn outside the skull clip so it reads as cloth volume.
    const w = headHalfW(cfg), base = CY - R * 0.38, top = CY - R * 1.24;
    const dome = new Path2D();
    dome.moveTo(CX - w * 1.04, base);
    dome.bezierCurveTo(CX - w * 1.10, CY - R * 0.78, CX - w * 0.62, top, CX, top);
    dome.bezierCurveTo(CX + w * 0.62, top, CX + w * 1.10, CY - R * 0.78, CX + w * 1.04, base);
    dome.quadraticCurveTo(CX, base + R * 0.10, CX - w * 1.04, base);
    dome.closePath();
    ctx.fillStyle = col; ctx.fill(dome); stroke(ctx, 7, INK, dome);
    ctx.save(); ctx.clip(dome);
    // diagonal wrap layers, alternating tilt, flat colours (no shadow shading)
    const wrapCols = [cfg.hatColor2 || '#f2b134', col, cfg.hatColor2 || '#f2b134', col];
    wrapCols.forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath();
      ctx.ellipse(CX, base - R * (0.10 + i * 0.21), w * (1.10 - i * 0.10), R * 0.15, i % 2 ? 0.16 : -0.16, 0, Math.PI * 2);
      ctx.fill(); stroke(ctx, 5);
    });
    // front centre fold: two cloth edges meeting in a shallow V above the forehead
    ctx.beginPath(); ctx.moveTo(CX, CY - R * 0.62); ctx.lineTo(CX, top + R * 0.20); stroke(ctx, 5);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(CX - w * 1.04, base); ctx.quadraticCurveTo(CX, base + R * 0.10, CX + w * 1.04, base); stroke(ctx, 7);
  } else if (cfg.hat === 'pagdi' && cfg.pagdiStyle === 'kisan') {
    // Kisan Tau pagdi: cloth wrap hugging the skull, horizontal bands, side knot with a hanging tail.
    const w = headHalfW(cfg), base = CY - R * 0.34;
    const wrap = new Path2D();
    wrap.moveTo(CX - w * 1.0, base);
    wrap.bezierCurveTo(CX - w * 1.02, CY - R * 0.86, CX - w * 0.45, CY - R * 1.08, CX + w * 0.08, CY - R * 1.06);
    wrap.bezierCurveTo(CX + w * 0.66, CY - R * 1.04, CX + w * 1.0, CY - R * 0.80, CX + w * 0.98, base);
    wrap.quadraticCurveTo(CX, base + R * 0.08, CX - w * 1.0, base);
    wrap.closePath();
    ctx.fillStyle = col; ctx.fill(wrap); stroke(ctx, 7, INK, wrap);
    ctx.save(); ctx.clip(wrap);
    [cfg.hatColor2 || '#7a9a3d', col, cfg.hatColor2 || '#7a9a3d'].forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath();
      ctx.ellipse(CX, base - R * (0.08 + i * 0.24), w * (1.04 - i * 0.12), R * 0.14, i % 2 ? -0.07 : 0.07, 0, Math.PI * 2);
      ctx.fill(); stroke(ctx, 5);
    });
    ctx.restore();
    // knot + tail on the right side
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(CX + w * 0.96, CY - R * 0.52, R * 0.16, R * 0.13, 0.5, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
    ctx.beginPath();
    ctx.moveTo(CX + w * 0.94, CY - R * 0.44);
    ctx.quadraticCurveTo(CX + w * 1.14, CY - R * 0.05, CX + w * 1.02, CY + R * 0.30);
    ctx.lineTo(CX + w * 0.84, CY + R * 0.26);
    ctx.quadraticCurveTo(CX + w * 0.90, CY - R * 0.08, CX + w * 0.82, CY - R * 0.40);
    ctx.closePath(); ctx.fillStyle = col; ctx.fill(); stroke(ctx, 6);
    ctx.beginPath(); ctx.moveTo(CX - w * 1.0, base); ctx.quadraticCurveTo(CX, base + R * 0.08, CX + w * 0.98, base); stroke(ctx, 7);
  } else if (cfg.hat === 'pagdi') {
    // cast library: wrapped turban bands over the skull top + a jewel, no brim
    ctx.save(); headPath(ctx, cfg); ctx.clip();
    const cols = [col, cfg.hatColor2 || '#ffd23f', col];
    cols.forEach((c, i) => {
      ctx.fillStyle = c; ctx.beginPath();
      ctx.ellipse(CX, line + 6 - i * R * 0.17, R * (1.02 - i * 0.13), R * 0.2, i % 2 ? 0.1 : -0.1, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 5);
    });
    ctx.restore();
    ctx.fillStyle = '#16b3a8'; ctx.beginPath(); ctx.arc(CX, CY - R * 0.72, 13, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 5);
  }
}

// cast library extras (26 Dec 2026), all opt-in via cfg so existing characters are untouched:
// glasses: 'round'|'square', beard: colour, mustache: colour, bindi: colour, earrings: colour
function drawFaceExtras(ctx, cfg, fx, ey, turn) {
  // Angled-face beard fix (Pranay 26 Dec 17:51): beard shifts with the face turn (60% of the
  // feature shift) and compresses, instead of staying centred while eyes/mouth slide away.
  const beardShift = (fx - CX) * 0.6, beardSquash = 1 - 0.18 * Math.min(1, Math.abs(turn));
  const beardXform = () => { ctx.save(); ctx.translate(CX + beardShift, 0); ctx.scale(beardSquash, 1); ctx.translate(-CX, 0); };
  if (cfg.beard && cfg.beardStyle) { beardXform();
    // Proper beard (Pranay 26 Dec 16:49: "Sardarji aur kisaan ki dadi thik se lagao, face bilkul
    // sahi dikhna chaiye"). The old beard was a crescent/mask blob with the mouth lost inside it.
    // This one follows the jaw: sideburns at ear level, outer edge just outside the skull outline,
    // rounded chin below the skull, top (cheek) edge sweeping down to the mouth corners so cheeks,
    // nose and mouth stay on clean flat skin; moustache above the mouth joins the beard at the
    // corners. beardStyle 'full' = Sardar Ji (long, black); 'tau' = Kisan Tau (shorter, grey).
    const full = cfg.beardStyle === 'full';
    const face = shapeOf(cfg).face, my = CY + R * face.my;          // mouth centre y
    const wTop = headWidthAt(cfg, 0.02) * 0.99;                     // skull half-width at ear level
    const wJaw = Math.max(headWidthAt(cfg, 0.72), R * 0.62) * 1.04;
    const chinY = CY + R * (full ? 1.30 : 1.14);
    const sideY = CY + R * (full ? 0.02 : 0.10);                    // sideburn top
    const cornerX = R * 0.36, cornerY = my + R * 0.03;             // beard meets mouth corners
    const beard = new Path2D();
    beard.moveTo(CX - wTop, sideY);
    beard.bezierCurveTo(CX - wTop * 1.03, CY + R * 0.42, CX - wJaw, CY + R * 0.74, CX - wJaw * 0.78, CY + R * 0.98);
    beard.quadraticCurveTo(CX - wJaw * 0.62, chinY - R * 0.04, CX, chinY);
    beard.quadraticCurveTo(CX + wJaw * 0.62, chinY - R * 0.04, CX + wJaw * 0.78, CY + R * 0.98);
    beard.bezierCurveTo(CX + wJaw, CY + R * 0.74, CX + wTop * 1.03, CY + R * 0.42, CX + wTop, sideY);
    // cheek edge back across: down to the right mouth corner, under the lower lip, up the left cheek
    beard.bezierCurveTo(CX + wTop * 0.86, CY + R * 0.30, CX + R * 0.58, cornerY - R * 0.10, CX + cornerX, cornerY);
    beard.quadraticCurveTo(CX, my + R * 0.24, CX - cornerX, cornerY);
    beard.bezierCurveTo(CX - R * 0.58, cornerY - R * 0.10, CX - wTop * 0.86, CY + R * 0.30, CX - wTop, sideY);
    beard.closePath();
    ctx.fillStyle = cfg.beard; ctx.fill(beard); stroke(ctx, 6, INK, beard);
    // hair strands inside the beard, clipped to it (flat strokes, never shadow shading)
    ctx.save(); ctx.clip(beard);
    ctx.strokeStyle = cfg.beardStrand || 'rgba(255,255,255,0.16)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (const dx of [-0.52, -0.34, -0.16, 0.02, 0.20, 0.38, 0.54]) {
      ctx.beginPath();
      ctx.moveTo(CX + R * dx, my + R * 0.30);
      ctx.quadraticCurveTo(CX + R * (dx * 1.06), (my + chinY) / 2, CX + R * dx * 0.92, chinY - R * 0.10);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore(); // end beard turn transform; moustache below already sits at fx
    // moustache: two tapered wings above the mouth, ends curving down into the beard corners
    ctx.fillStyle = cfg.beard;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(fx, my - R * 0.13);
      ctx.quadraticCurveTo(fx + sd * R * 0.20, my - R * 0.23, fx + sd * R * 0.38, my - R * 0.08);
      ctx.quadraticCurveTo(fx + sd * R * 0.40, my + R * 0.02, fx + sd * R * 0.30, my + R * 0.01);
      ctx.quadraticCurveTo(fx + sd * R * 0.16, my - R * 0.05, fx, my - R * 0.045);
      ctx.closePath(); ctx.fill(); stroke(ctx, 4.5);
    }
  } else if (cfg.beard) { beardXform();
    const bw = headHalfW(cfg) * 0.82;
    ctx.beginPath();
    ctx.moveTo(CX - bw, CY + R * 0.05);
    ctx.quadraticCurveTo(CX - bw * 0.92, CY + R * 0.95, CX, CY + R * 1.22);
    ctx.quadraticCurveTo(CX + bw * 0.92, CY + R * 0.95, CX + bw, CY + R * 0.05);
    ctx.quadraticCurveTo(CX + R * 0.4, CY + R * 0.62, CX, CY + R * 0.66);
    ctx.quadraticCurveTo(CX - R * 0.4, CY + R * 0.62, CX - bw, CY + R * 0.05);
    ctx.closePath(); ctx.fillStyle = cfg.beard; ctx.fill(); stroke(ctx, 6);
    ctx.strokeStyle = 'rgba(26,26,31,0.28)'; ctx.lineWidth = 4;
    for (const dx of [-0.42, -0.18, 0.08, 0.34]) { ctx.beginPath(); ctx.moveTo(CX + R * dx, CY + R * 0.74); ctx.quadraticCurveTo(CX + R * (dx + 0.05), CY + R * 0.98, CX + R * dx, CY + R * 1.08); ctx.stroke(); }
    ctx.restore();
  }
  if (cfg.mustache) {
    ctx.fillStyle = cfg.mustache;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(fx + sd * R * 0.17, CY + R * 0.4, R * 0.2, R * 0.075, sd * 0.35, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4); }
  }
  if (cfg.glasses) {
    const dx = R * shapeOf(cfg).face.dx, gw = R * 0.34, gh = R * 0.3;
    for (const sd of [-1, 1]) {
      const x = fx + sd * dx;
      ctx.beginPath();
      if (cfg.glasses === 'square') ctx.roundRect(x - gw / 2, ey - gh / 2, gw, gh, 12);
      else ctx.ellipse(x, ey, gw / 2, gh / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(180,225,255,0.22)'; ctx.fill(); stroke(ctx, 8, cfg.glassesColor || INK);
      ctx.beginPath(); ctx.moveTo(x + sd * gw / 2, ey - gh * 0.18); ctx.lineTo(CX + sd * headHalfW(cfg) * 0.99, ey - gh * 0.3); stroke(ctx, 7, cfg.glassesColor || INK);
    }
    ctx.beginPath(); ctx.moveTo(fx - dx + gw / 2, ey - gh * 0.12); ctx.quadraticCurveTo(fx, ey - gh * 0.3, fx + dx - gw / 2, ey - gh * 0.12); stroke(ctx, 8, cfg.glassesColor || INK);
  }
  if (cfg.bindi) { ctx.fillStyle = cfg.bindi; ctx.beginPath(); ctx.arc(fx, ey - R * 0.34, 11, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 3.5); }
  if (cfg.earrings) {
    for (const sd of [-1, 1]) {
      ctx.fillStyle = cfg.earrings; ctx.beginPath(); ctx.arc(CX + sd * headWidthAt(cfg, 0.42), CY + R * 0.42, 13, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4.5);
      ctx.beginPath(); ctx.arc(CX + sd * headWidthAt(cfg, 0.42), CY + R * 0.42 + 24, 8, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 4);
    }
  }
}

function drawSoot(ctx, cfg) {
  ctx.save(); headPath(ctx, cfg); ctx.clip();
  for (const [x, y, r] of [[CX - R * 0.55, CY + R * 0.25, R * 0.26], [CX + R * 0.45, CY - R * 0.48, R * 0.22], [CX + R * 0.6, CY + R * 0.5, R * 0.16]]) {
    const g = ctx.createRadialGradient(x, y, r * 0.15, x, y, r);
    g.addColorStop(0, 'rgba(43,37,48,0.62)'); g.addColorStop(1, 'rgba(43,37,48,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, r * 1.25, r, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}


// ---------------------------------------------------------------- ripped gym guy (Muscle Mistakes)
// Pranay 26 Dec 2026 verdict on v1: "character should be ripped" — the generic card (huge oval head,
// stick limbs) is wrong for a bodybuilder. cfg.pattern 'gym' draws its own proportions: normal head,
// wide shoulders/chest tapering to a narrow waist, thick arms and legs, abs, red upper chest.
// cfg.part: 'torso' | 'legs' draws only that half (bench shots bend at the hip: torso reclined on the
// pad, legs upright with feet planted — one flat card cannot do both).
const GYM_ARMS = {
  stand: { L: [[118, 318], [72, 452], [104, 574]] },
  shrug: { L: [[118, 318], [62, 416], [56, 302]] },
  thumb: { L: [[118, 318], [72, 452], [104, 574]], R: [[394, 318], [436, 436], [450, 292]], thumb: true },
};
function gymArm(ctx, pts, skin, shade) {
  const [S, E, H] = pts;
  hose(ctx, S, E, H, skin, 78);                                   // thick upper arm + forearm
  const ang = Math.atan2(E[1] - S[1], E[0] - S[0]);
  ctx.save(); ctx.translate((S[0] + E[0]) / 2, (S[1] + E[1]) / 2); ctx.rotate(ang);
  ctx.fillStyle = shade; ctx.beginPath(); ctx.ellipse(6, 16, 62, 30, 0, 0, Math.PI * 2); ctx.fill();  // bicep shadow
  ctx.restore();
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(S[0], S[1], 41, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6); // deltoid cap
  ctx.fillStyle = shade; ctx.beginPath(); ctx.ellipse(S[0] + 10, S[1] + 20, 30, 18, 0.5, 0, Math.PI * 2); ctx.fill();
}
function gymFist(ctx, H, skin, shade) {
  ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(H[0], H[1], 35, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
  ctx.beginPath();
  for (let i = -1; i <= 1; i++) { ctx.moveTo(H[0] + i * 18 - 8, H[1] - 22); ctx.quadraticCurveTo(H[0] + i * 18, H[1] - 6, H[0] + i * 18 + 8, H[1] - 22); }
  stroke(ctx, 5, shade);
}
function drawGymCard(ctx, cfg, pose, expr, marks) {
  ctx.clearRect(0, 0, CARD_W, CARD_H);
  const skin = cfg.skin || '#dda06b', shade = '#b97a45', hi = '#f2c184', part = cfg.part || 'full';
  const a = GYM_ARMS[pose] || ARMS[pose] || GYM_ARMS.stand;
  const rArm = a.R || a.L.map(mirror);
  // ---- legs: thick quads + calves, feet planted
  if (part !== 'torso') {
    for (const s of [-1, 1]) {
      const hip = [CX + s * 66, 692], knee = [CX + s * 104, 848], foot = [CX + s * 112, 986];
      hose(ctx, hip, [CX + s * 96, 772], knee, skin, 98);         // quad
      hose(ctx, knee, [CX + s * 122, 918], foot, skin, 64);       // calf
      ctx.save(); ctx.translate(CX + s * 88, 764); ctx.rotate(s * 0.18);
      ctx.fillStyle = shade; ctx.beginPath(); ctx.ellipse(s * 22, 10, 26, 66, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.moveTo(CX + s * 66, 706); ctx.lineTo(CX + s * 92, 830); stroke(ctx, 5, shade); // quad split
      ctx.fillStyle = cfg.shoe || '#ffffff';
      ctx.beginPath(); ctx.ellipse(foot[0] + s * 16, 1000, 52, 20, s * 0.06, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6);
      ctx.fillStyle = '#ffd23f'; ctx.fillRect(foot[0] + s * 16 - 50, 1006, 100, 8);
    }
    // black shorts over the hips / top of the quads
    ctx.fillStyle = '#14181f';
    ctx.beginPath();
    ctx.moveTo(CX - 128, 606); ctx.lineTo(CX + 128, 606); ctx.lineTo(CX + 148, 756); ctx.lineTo(CX + 34, 756);
    ctx.lineTo(CX, 692); ctx.lineTo(CX - 34, 756); ctx.lineTo(CX - 148, 756); ctx.closePath(); ctx.fill(); stroke(ctx, 6);
    if (!cfg.seated) { ctx.fillStyle = '#ffd23f'; ctx.fillRect(CX - 128, 606, 256, 9); }
  }
  if (part === 'legs') return;
  // ---- arms behind the torso line, fists last
  gymArm(ctx, a.L, skin, shade); gymArm(ctx, rArm, skin, shade);
  // ---- torso: traps -> wide chest -> narrow waist (V-taper)
  const torso = (grow) => {
    ctx.beginPath();
    ctx.moveTo(CX - 44 - grow, 238);
    ctx.quadraticCurveTo(CX - 150 - grow, 252, CX - 168 - grow, 330);   // left shoulder/lat
    ctx.quadraticCurveTo(CX - 150 - grow, 470, CX - 96 - grow, 560);    // taper to waist
    ctx.lineTo(CX - 104 - grow, 622); ctx.lineTo(CX + 104 + grow, 622); ctx.lineTo(CX + 96 + grow, 560);
    ctx.quadraticCurveTo(CX + 150 + grow, 470, CX + 168 + grow, 330);
    ctx.quadraticCurveTo(CX + 150 + grow, 252, CX + 44 + grow, 238);
    ctx.quadraticCurveTo(CX, 262, CX - 44 - grow, 238);
    ctx.closePath();
  };
  torso(7); ctx.fillStyle = INK; ctx.fill();
  torso(0); ctx.fillStyle = skin; ctx.fill();
  ctx.save(); torso(0); ctx.clip();
  ctx.fillStyle = shade;                                              // side shading (lats/obliques)
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(CX + s * 150, 440, 34, 150, s * 0.22, 0, Math.PI * 2); ctx.fill(); }
  // TARGET MUSCLE solid red: upper chest, both pecs
  ctx.fillStyle = '#e3262b';
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(CX + s * 82, 360, 92, 52, s * 0.14, 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(CX, 292); ctx.lineTo(CX, 412); stroke(ctx, 6, 'rgba(26,26,31,0.6)');       // sternum
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(CX + s * 82, 374, 66, Math.PI * 0.15, Math.PI * 0.85); stroke(ctx, 6, 'rgba(26,26,31,0.55)'); } // pec under-line
  // abs: six-pack
  ctx.beginPath(); ctx.moveTo(CX, 428); ctx.lineTo(CX, 600); stroke(ctx, 5, shade);
  for (let i = 0; i < 3; i++) for (const s of [-1, 1]) {
    ctx.fillStyle = 'rgba(242,193,132,0.55)'; ctx.beginPath(); ctx.roundRect(CX + s * 54 - 42, 440 + i * 54, 84, 42, 16); ctx.fill();
    ctx.beginPath(); ctx.roundRect(CX + s * 54 - 42, 440 + i * 54, 84, 42, 16); stroke(ctx, 4, shade);
  }
  ctx.restore();
  // deltoid caps over the torso edge + fists
  for (const pts of [a.L, rArm]) { ctx.fillStyle = skin; ctx.beginPath(); ctx.arc(pts[0][0], pts[0][1], 41, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 6); }
  gymFist(ctx, a.L[2], skin, shade); gymFist(ctx, rArm[2], skin, shade);
  if (a.thumb) { ctx.beginPath(); ctx.moveTo(rArm[2][0] - 6, rArm[2][1] - 24); ctx.lineTo(rArm[2][0] - 12, rArm[2][1] - 74); stroke(ctx, 30, skin); }
  if (a.finger) { const h = rArm[2]; ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(h[0] - 52, h[1] + 6); stroke(ctx, 26, skin); }
  // ---- head: normal proportion, jaw, ears, short black hair + yellow headband
  const hx = CX, hy = 148, hr = 94;
  ctx.fillStyle = skin;
  for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(hx + s * (hr - 2), hy + 12, 18, 26, 0, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 5); }
  const head = (grow) => {
    ctx.beginPath();
    ctx.moveTo(hx - hr - grow, hy - 30);
    ctx.quadraticCurveTo(hx - hr - grow, hy + 58, hx - 52, hy + 92 + grow);   // jaw
    ctx.quadraticCurveTo(hx, hy + 112 + grow, hx + 52, hy + 92 + grow);
    ctx.quadraticCurveTo(hx + hr + grow, hy + 58, hx + hr + grow, hy - 30);
    ctx.quadraticCurveTo(hx + hr * 0.7, hy - hr - grow, hx, hy - hr - grow);
    ctx.quadraticCurveTo(hx - hr * 0.7, hy - hr - grow, hx - hr - grow, hy - 30);
    ctx.closePath();
  };
  head(6); ctx.fillStyle = INK; ctx.fill();
  head(0); ctx.fillStyle = skin; ctx.fill();
  ctx.save(); head(0); ctx.clip();
  ctx.fillStyle = '#17130f'; ctx.fillRect(0, 0, CARD_W, hy - 58);             // hair
  ctx.fillStyle = '#ffd23f'; ctx.fillRect(0, hy - 66, CARD_W, 34);            // headband
  ctx.fillStyle = 'rgba(0,0,0,0.2)'; ctx.fillRect(0, hy - 38, CARD_W, 6);
  ctx.restore();
  // face
  const e = EXPRESSIONS[expr] || EXPRESSIONS.neutral, turn = marks.turn ?? cfg.turn ?? 0.15;
  const fx = hx + turn * 14, ey = hy + 8;
  for (const s of [-1, 1]) {
    const x = fx + s * 36;
    if (e.eyes === 'arc') { ctx.beginPath(); ctx.arc(x, ey + 6, 17, Math.PI * 1.12, Math.PI * 1.88); stroke(ctx, 8); }
    else {
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, ey, e.eyes === 'wide' ? 21 : 17, e.eyes === 'wide' ? 25 : 21, 0, 0, Math.PI * 2); ctx.fill(); stroke(ctx, 5);
      ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(x + turn * 8, ey + 2, 8, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + turn * 8 - 3, ey - 5, 3.4, 0, Math.PI * 2); ctx.fill();
    }
    const [tilt, lift] = e.brow, by = ey - 34 - lift * 0.6;
    ctx.beginPath(); ctx.moveTo(x - s * 24, by + tilt * 12); ctx.lineTo(x + s * 24, by - tilt * 16); stroke(ctx, 11);
  }
  ctx.beginPath(); ctx.moveTo(fx - 3, ey + 22); ctx.quadraticCurveTo(fx + 12, ey + 38, fx - 3, ey + 44); stroke(ctx, 6); // nose
  const my = hy + 72;
  if (e.mouth === 'grin' || e.mouth === 'shout') {
    ctx.beginPath(); ctx.moveTo(fx - 34, my - 8); ctx.quadraticCurveTo(fx, my + 2, fx + 34, my - 8);
    ctx.quadraticCurveTo(fx + 22, my + 38, fx, my + 40); ctx.quadraticCurveTo(fx - 22, my + 38, fx - 34, my - 8); ctx.closePath();
    ctx.fillStyle = INK; ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(fx - 36, my - 12, 72, 15);
    ctx.fillStyle = PALETTE.tongue; ctx.beginPath(); ctx.ellipse(fx, my + 36, 18, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  } else if (e.mouth === 'gritted') {
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(fx - 32, my - 12, 64, 26, 10); ctx.fill(); stroke(ctx, 6);
    ctx.beginPath(); ctx.moveTo(fx - 32, my + 1); ctx.lineTo(fx + 32, my + 1);
    for (let i = 1; i < 5; i++) { const x = fx - 32 + (64 * i) / 5; ctx.moveTo(x, my - 12); ctx.lineTo(x, my + 14); }
    stroke(ctx, 4);
  } else if (e.mouth === 'o') {
    ctx.fillStyle = INK; ctx.beginPath(); ctx.ellipse(fx, my + 8, 13, 18, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.beginPath(); ctx.moveTo(fx - 24, my + 4); ctx.quadraticCurveTo(fx + 4, my + 16, fx + 28, my - 6); stroke(ctx, 7);
  }
}

/** Paint the whole card. cfg = character look; pose; expression name; marks { soot, singed, turn (-1..1) }. */
export function drawCard(ctx, cfg, pose = 'stand', expr = 'neutral', marks = {}) {
  if ((cfg.pattern || []).includes('gym')) return drawGymCard(ctx, cfg, pose, expr, marks);
  ctx.clearRect(0, 0, CARD_W, CARD_H);
  const e = EXPRESSIONS[expr] || EXPRESSIONS.neutral, turn = marks.turn ?? cfg.turn ?? 0.4;
  // legs with hook feet
  const legs = LEGS[(ARMS[pose] || ARMS.stand).legs || 'stand'];
  for (const s of [-1, 1]) {
    const [hip, knee, foot, d] = legs(s);
    hose(ctx, hip, knee, foot, cfg.skin || INK);
    // fix round 4: a filled ink shoe, toe pointing `d` (a thin hook read as "no feet")
    ctx.fillStyle = cfg.shoe || INK; ctx.beginPath(); ctx.ellipse(foot[0] + d * 18, foot[1] + 4, 36, 17, d * 0.12, 0, Math.PI * 2); ctx.fill();
    if (cfg.shoe) stroke(ctx, 5);
  }
  // body
  bodyPath(ctx, 8); ctx.fillStyle = INK; ctx.fill();
  bodyPath(ctx); ctx.fillStyle = cfg.body; ctx.fill();
  drawBodyPattern(ctx, cfg);
  // arms
  const a = ARMS[pose] || ARMS.stand;
  hose(ctx, ...a.L, cfg.skin || INK);
  const r = a.R || a.L.map(mirror);
  hose(ctx, ...r, cfg.skin || INK);
  if (a.finger) { const h = r[2]; ctx.beginPath(); ctx.moveTo(...h); ctx.lineTo(h[0] + 18, h[1] - 8); stroke(ctx, LIMB * 0.9); }
  // fix round 4: every arm ends in a round ink hand (bare line ends read as "no hands"); drawn hands below add fingers
  ctx.fillStyle = cfg.skin || INK;
  for (const h of [a.L[2], r[2]]) { ctx.beginPath(); ctx.arc(h[0], h[1], 21, 0, Math.PI * 2); ctx.fill(); if (cfg.skin) stroke(ctx, 5); }
  if (a.thumb || a.open) {          // a drawn hand: an ink fist with a thumb up, or an open hand with four fingers
    for (const h of a.open === 'both' ? [a.L[2], r[2]] : [r[2]]) {
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(h[0], h[1], 22, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      if (a.thumb) { ctx.moveTo(h[0] - 4, h[1] - 12); ctx.lineTo(h[0] - 7, h[1] - 52); }
      else for (let i = 0; i < 4; i++) { const an = -Math.PI / 2 + (i - 1.5) * 0.45; ctx.moveTo(h[0] + Math.cos(an) * 12, h[1] + Math.sin(an) * 12); ctx.lineTo(h[0] + Math.cos(an) * 42, h[1] + Math.sin(an) * 42); }
      stroke(ctx, LIMB * 1.3);
    }
  }
  // head: ink first (heavier toward lower right, away from the sun), then the white face
  headPath(ctx, cfg, (ang) => OUTLINE * (1 + 0.75 * Math.max(0, Math.cos(ang - Math.PI / 4))));
  ctx.fillStyle = INK; ctx.fill();
  headPath(ctx, cfg); ctx.fillStyle = cfg.skin || PALETTE.head; ctx.fill();
  if (cfg.hair === 'part' && !marks.singed) drawHair(ctx, cfg, false);
  // face
  const face = shapeOf(cfg).face, fx = CX + turn * R * 0.21, ey = CY + R * (face.ey - 0.02);   // eye-line: whole face shifts toward gaze target
  if (e.cheeks) {
    ctx.fillStyle = PALETTE.cheek; ctx.globalAlpha = 0.55;
    for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(fx + s * R * 0.52, CY + R * (cfg.beardStyle ? 0.14 : 0.28), R * 0.13, R * 0.08, 0, 0, Math.PI * 2); ctx.fill(); } // bearded cheeks sit above the beard edge
    ctx.globalAlpha = 1;
  }
  if (marks.soot) drawSoot(ctx, cfg);
  drawEyes(ctx, e.eyes, fx, ey, turn, face.dx);
  drawBrows(ctx, e, fx, ey, cfg);
  drawNose(ctx, fx + turn * R * 0.08, CY + R * 0.2, turn);
  drawMouth(ctx, e.mouth, fx + turn * R * 0.05, CY + R * face.my, turn);
  if (cfg.beard || cfg.mustache || cfg.glasses || cfg.bindi) {
    drawFaceExtras(ctx, cfg, fx, ey, turn);
    if (cfg.beard) drawMouth(ctx, e.mouth, fx + turn * R * 0.05, CY + R * face.my, turn); // mouth stays readable over the beard
  }
  if (e.dazed) {                       // little dizzy swirl beside the head
    ctx.beginPath(); for (let i = 0; i < 40; i++) { const t = i / 39, an = t * Math.PI * 4, rr = 4 + t * 18; const x = CX + R * 0.88 + Math.cos(an) * rr, y = CY - R * 0.9 + Math.sin(an) * rr * 0.6; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } stroke(ctx, 4);
  }
  if (cfg.hair !== 'part' || marks.singed) drawHair(ctx, cfg, marks.singed);
  if (!marks.singed) drawHat(ctx, cfg);
  if (cfg.earrings && !marks.singed) drawFaceExtras(ctx, { earrings: cfg.earrings }, fx, ey, turn);
}

// ---------------------------------------------------------------- puffy normal map from alpha
function normalFromAlpha(alpha, w, h, radius = LIT.card.dome, strength = LIT.card.domeK) {
  // two-pass chamfer distance to the nearest transparent pixel
  const INF = 1e9, d = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) d[i] = alpha[i] > 127 ? INF : 0;
  const A = 1, B = 1.4142;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; if (!d[i]) continue; let v = d[i];
    if (x > 0) v = Math.min(v, d[i - 1] + A);
    if (y > 0) { v = Math.min(v, d[i - w] + A); if (x > 0) v = Math.min(v, d[i - w - 1] + B); if (x < w - 1) v = Math.min(v, d[i - w + 1] + B); }
    if (x === 0 || y === 0 || x === w - 1) v = Math.min(v, 1);
    d[i] = v;
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x; if (!d[i]) continue; let v = d[i];
    if (x < w - 1) v = Math.min(v, d[i + 1] + A);
    if (y < h - 1) { v = Math.min(v, d[i + w] + A); if (x < w - 1) v = Math.min(v, d[i + w + 1] + B); if (x > 0) v = Math.min(v, d[i + w - 1] + B); }
    d[i] = v;
  }
  // rounded profile: a quarter circle of `radius` px (part 3: radius ≥ a body's half-width, so the whole card is a dome)
  const hgt = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) { const t = Math.min(d[i], radius) / radius; hgt[i] = Math.sqrt(1 - (1 - t) * (1 - t)) * radius; }
  // part 3: smooth the height field (three box passes ≈ a gaussian) so the chamfer distance's star creases vanish
  const tmp = new Float32Array(w * h), br = 7;
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < h; y++) { let acc = 0; const r0 = y * w;
      for (let x = -br; x <= br; x++) acc += hgt[r0 + Math.min(w - 1, Math.max(0, x))];
      for (let x = 0; x < w; x++) { tmp[r0 + x] = acc / (2 * br + 1); acc += hgt[r0 + Math.min(w - 1, x + br + 1)] - hgt[r0 + Math.max(0, x - br)]; } }
    for (let x = 0; x < w; x++) { let acc = 0;
      for (let y = -br; y <= br; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x];
      for (let y = 0; y < h; y++) { hgt[y * w + x] = acc / (2 * br + 1); acc += tmp[Math.min(h - 1, y + br + 1) * w + x] - tmp[Math.max(0, y - br) * w + x]; } }
  }
  for (let i = 0; i < w * h; i++) if (alpha[i] <= 127) hgt[i] = 0;
  const out = new Uint8ClampedArray(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    const hx = hgt[y * w + Math.min(w - 1, x + 1)] - hgt[y * w + Math.max(0, x - 1)];
    const hy = hgt[Math.min(h - 1, y + 1) * w + x] - hgt[Math.max(0, y - 1) * w + x];
    // tangent space: +x right, +y up (canvas y is down)
    let nx = -hx * 0.5 * strength, ny = hy * 0.5 * strength, nz = 1;
    const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    out[i * 4] = (nx * 0.5 + 0.5) * 255; out[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; out[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; out[i * 4 + 3] = 255;
  }
  return out;
}

// ---------------------------------------------------------------- textures (cached)
const texCache = new Map();
export function cardTextures(cfg, pose, expr, marks = {}) {
  const key = `${cfg.id}|${JSON.stringify(cfg)}|${pose}|${expr}|${marks.soot ? 1 : 0}${marks.singed ? 1 : 0}|${marks.turn ?? cfg.turn ?? 0.4}`;
  if (texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas'); c.width = CARD_W; c.height = CARD_H;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  drawCard(ctx, cfg, pose, expr, marks);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  const img = ctx.getImageData(0, 0, CARD_W, CARD_H).data, alpha = new Uint8Array(CARD_W * CARD_H);
  for (let i = 0; i < alpha.length; i++) alpha[i] = img[i * 4 + 3];
  const nc = document.createElement('canvas'); nc.width = CARD_W; nc.height = CARD_H;
  nc.getContext('2d').putImageData(new ImageData(normalFromAlpha(alpha, CARD_W, CARD_H), CARD_W, CARD_H), 0, 0);
  const normalMap = new THREE.CanvasTexture(nc); normalMap.colorSpace = THREE.NoColorSpace;
  const v = { map, normalMap };
  texCache.set(key, v);
  return v;
}

// ---------------------------------------------------------------- fists (drawn hands closing over a held prop)
let fistGeo = null, fistMat = null;
function fistMesh() {
  if (!fistGeo) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const x = c.getContext('2d'); x.beginPath(); x.ellipse(32, 32, 28, 24, 0, 0, Math.PI * 2); x.fillStyle = INK; x.fill();      // an ink fist, like the limbs
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace;
    fistGeo = new THREE.PlaneGeometry(0.09, 0.09);
    fistMat = new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, emissive: new THREE.Color().setRGB(0.35, 0.35, 0.35), emissiveMap: map });
  }
  const m = new THREE.Mesh(fistGeo, fistMat); m.name = 'fist'; m.castShadow = true; return m;
}

// ---------------------------------------------------------------- the card object
const _v = new THREE.Vector3();
const phaseOf = (name) => { let h = 2166136261; for (const ch of String(name)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0; return (h / 4294967296) * 6; };
export class Card {
  /** cfg: { id, body, pattern[], tie, hat, hatColor, hair, turn } + cast extras { hairColor, hairTie, sash, glasses, beard, mustache, bindi, earrings } (kit/cast.js). */
  constructor(cfg, { pose = 'stand', expr = 'neutral', marks = {}, name, contact = false } = {}) {
    this.cfg = cfg; this.name = name || cfg.id;
    this.group = new THREE.Group();
    this.pivot = new THREE.Group(); this.group.add(this.pivot);
    const geo = new THREE.PlaneGeometry(CARD_M / 2, CARD_M).translate(0, CARD_M / 2, 0);
    this.lit = look() === 'lit';
    this.mat = this.lit ? litCardMaterial()
      : new THREE.MeshLambertMaterial({ alphaTest: 0.5, side: THREE.FrontSide, shadowSide: THREE.DoubleSide, emissive: new THREE.Color().setRGB(0.35, 0.35, 0.35), normalScale: new THREE.Vector2(1, 1) });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.depthMat = new THREE.MeshDepthMaterial({ alphaTest: 0.5 });
    if (this.lit) {
      // lit look: the card takes cast shadows (a sign's shadow across a face); a hidden proxy turned to face the sun casts
      // the card's own shadow, the whole figure laid on the ground away from the sun (shadeCard turns it every frame)
      this.mesh.castShadow = false; this.mesh.receiveShadow = false;   // NO shadows anywhere (Pranay 26 Dec 16:45)
      // three.js copies map, alphaTest and side from this material onto the depth material in the shadow pass, so it
      // carries the card's picture, the alpha cut and both sides (never drawn on screen: no colour, no depth)
      this.proxyMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, alphaTest: 0.5, side: THREE.DoubleSide });
      this.proxy = new THREE.Mesh(geo, this.proxyMat);
      this.proxy.castShadow = false; this.proxy.visible = false; this.proxy.customDepthMaterial = this.depthMat; this.proxy.name = 'card-shadow';
      this.pivot.add(this.proxy);
      // part 3: a soft dark patch where the feet meet the ground (the cheap stand-in for ambient occlusion)
      if (contact) { this.contact = contactShadow(LIT.card.contactW, LIT.card.contactD, { strength: LIT.card.contactK }); this.group.add(this.contact); }
    } else {
      // flat look: paper people cast shadows but never take them
      this.mesh.castShadow = false; this.mesh.receiveShadow = false;
      this.mesh.customDepthMaterial = this.depthMat;
    }
    this.pivot.add(this.mesh);
    this.motion = { rock: 0.025, rockHz: 0.9, bob: 0.015, bobHz: 1.8, lean: 0, hop: null, phase: phaseOf(this.name) };   // seeded from the name: every worker page draws the same motion
    this.timeline = [];              // [{ t, pose, expr, marks, blend? }] swaps
    this.blendDur = 0;               // opt-in pose crossfade seconds (0 = old hard swap, every existing scene)
    this._initial = { pose, expr, marks };
    this.set(pose, expr, marks);
  }
  set(pose, expr, marks = this.marks || {}) {
    if (pose === this.pose && expr === this.expr && marks === this.marks) return this;
    this.pose = pose; this.expr = expr; this.marks = marks;
    const { map, normalMap } = cardTextures(this.cfg, pose, expr, marks);
    if (this.lit) { this.mat.uniforms.map.value = map; this.mat.uniforms.normalMap.value = normalMap; } else { this.mat.map = map; this.mat.emissiveMap = map; this.mat.normalMap = normalMap; }
    this.depthMat.map = map; if (this.proxyMat) { this.proxyMat.map = map; this.proxyMat.needsUpdate = true; }
    this.mat.needsUpdate = true; this.depthMat.needsUpdate = true;
    return this;
  }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
  /**
   * Put a prop in the card's hands (fix round): the prop turns with the card, sits just in front of it, and drawn
   * fists close over its grip so it never floats. Props are built with their origin at the grip and their long axis
   * along +y. How the hands take it follows the pose:
   *  - two-hand poses (push, pushL): the grip sits in the rear hand and the prop aims through the front hand (a pole);
   *  - hold: the grip sits between both hands at the chest (a bucket handle, a note, a box);
   *  - every other pose: the grip sits in the prop hand (`side`, default R), tilted away from the head for lift.
   * Options: `hand` (pose name, default the card's pose, or [x, y] card metres), `z` (m in front of the card),
   * `scale`, `rot` (added after the aim), `side` ('L' | 'R'), `fists` (false to draw none).
   */
  hold(obj, { hand = this.pose, z = 0.06, scale = 1, rot = [0, 0, 0], side = 'R', fists = true } = {}) {
    let at, aim = 0, hands = [];
    if (Array.isArray(hand)) { at = hand; hands = [hand]; }
    else {
      const g = GRIPS[hand] || GRIPS.hold;
      if (hand === 'push' || hand === 'pushL') {
        const [rear, front] = hand === 'push' ? [g.L, g.R] : [g.R, g.L];
        at = rear; aim = Math.atan2(-(front[0] - rear[0]), front[1] - rear[1]); hands = [rear, front];
      } else if (hand === 'hold') { at = HANDS.hold; hands = [g.L, g.R]; }
      else { at = g[side]; hands = [at]; if (hand === 'lift') aim = side === 'R' ? -0.45 : 0.45; }
    }
    obj.position.set(at[0], at[1], z); obj.scale.setScalar(scale); obj.rotation.set(rot[0], rot[1], rot[2] + aim);
    // a prop may name where hands close on it (userData.grips, prop-local metres): a note by its two edges
    if (obj.userData.grips) { obj.updateMatrix(); hands = obj.userData.grips.map(([gx, gy]) => { const v = new THREE.Vector3(gx, gy, 0).applyMatrix4(obj.matrix); return [v.x, v.y]; }); }
    if (this.held) this.pivot.remove(this.held);
    if (this.fists) for (const f of this.fists) this.pivot.remove(f);
    this.held = obj; this.pivot.add(obj);
    this.fists = fists ? hands.map(([x, y]) => { const f = fistMesh(); f.position.set(x, y, z + (obj.userData.grips ? 0.01 : 0.075 * scale)); this.pivot.add(f); return f; }) : [];
    return this;
  }
  /** Drop what the card holds (the prop stays where it is in the world: a falling glass, a dropped note). */
  release() {
    if (!this.held) return null;
    const o = this.held; o.updateMatrixWorld(); const m = o.matrixWorld.clone();
    this.pivot.remove(o); for (const f of this.fists || []) this.pivot.remove(f);
    this.held = null; this.fists = [];
    m.decompose(o.position, o.quaternion, o.scale);
    return o;
  }
  /**
   * LightEngine eye-line (Pranay 25 Dec 2026: "characters ek dusre ke taraf dekh ke baat bhi nahi kar rahe"):
   * lookAt(otherCard | [x,y,z] | null, strength) — body/head turn toward the target (blended with camera-facing
   * so the flat card stays readable), lean toward them; pair with marks.turn for pupil direction.
   * Set card.nodding = true for the listener: small head nods while the other speaks.
   */
  lookAt(target, strength = 0.55) { this.gazeTarget = target; this.gazeStrength = strength; return this; }
  /** Face swaps on a timeline: list of { t, pose?, expr?, marks? }. */
  swaps(list) { this.timeline = list.slice().sort((a, b) => a.t - b.t); return this; }
  update(t) {
    let idx = -1; for (let i = 0; i < this.timeline.length; i++) if (this.timeline[i].t <= t) idx = i;
    const cur = idx >= 0 ? this.timeline[idx] : null;
    // Resolve the full state at a timeline index (entries may set only pose or only expr).
    const stateAt = (j) => {
      let st = { ...this._initial };
      for (let i = 0; i <= j; i++) { const k = this.timeline[i]; st = { pose: k.pose ?? st.pose, expr: k.expr ?? st.expr, marks: k.marks ?? st.marks }; }
      return st;
    };
    if (cur) { const st = stateAt(idx); this.set(st.pose, st.expr, st.marks); }
    // Pose crossfade (opt-in): pure function of t, so chunk workers seeking any frame agree.
    // Per-entry `blend` overrides blendDur (short for gait steps, longer for acting beats).
    if (this.lit && this.mat.uniforms?.blend) {
      const dur = cur ? (cur.blend ?? this.blendDur) : 0;
      if (cur && dur > 0 && t - cur.t < dur) {
        const prev = stateAt(idx - 1);
        this.mat.uniforms.prevMap.value = cardTextures(this.cfg, prev.pose, prev.expr, prev.marks).map;
        const u = Math.max(0, Math.min(1, (t - cur.t) / dur));
        this.mat.uniforms.blend.value = u * u * u * (u * (u * 6 - 15) + 10);   // smootherstep
      } else this.mat.uniforms.blend.value = 1;
    }
    const m = this.motion, ph = m.phase;
    this.pivot.rotation.z = m.lean + (this.gazeLean || 0) + m.rock * Math.sin((t * m.rockHz + ph) * Math.PI * 2);
    this.pivot.rotation.x = this.nodding ? 0.055 * Math.max(0, Math.sin((t * 1.35 + ph) * Math.PI * 2)) : 0;   // listener nod
    let y = m.bob * (0.5 + 0.5 * Math.sin((t * m.bobHz + ph) * Math.PI * 2));
    if (m.hop) { const u = ((t - m.hop.t0) % m.hop.every) / m.hop.dur; if (t >= m.hop.t0 && u >= 0 && u <= 1) y += m.hop.h * 4 * u * (1 - u); }
    this.pivot.position.y = y;
  }
  /** Turn about Y only, toward the camera. */
  face(camera) {
    camera.getWorldPosition(_v);
    const p = this.group.position;
    // fix round 3: a lens more than 14° above the head leans the card back (from the feet) so its face turns up to it, so high and top
    // angles show a whole person, not a squashed sliver
    const hy = p.y + CARD_M * 0.77, el = Math.atan2(_v.y - hy, Math.hypot(_v.x - p.x, _v.z - p.z));
    const tilt = Math.max(0, el - 0.25);
    let yaw = Math.atan2(_v.x - p.x, _v.z - p.z);
    this.gazeLean = 0;
    if (this.gazeTarget) {                       // eye-line: turn body/head toward partner, keep 3/4 face to camera
      const tp = Array.isArray(this.gazeTarget) ? { x: this.gazeTarget[0], z: this.gazeTarget[2] } : this.gazeTarget.group.position;
      let diff = Math.atan2(tp.x - p.x, tp.z - p.z) - yaw;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      const turnAmt = Math.max(-0.62, Math.min(0.62, diff)) * (this.gazeStrength ?? 0.55);
      yaw += turnAmt;
      this.gazeLean = -Math.sign(diff) * 0.045;  // lean in toward the partner
    }
    this.group.rotation.set(-tilt, yaw, 0, 'YXZ');     // lean back: the face turns up to the lens
  }
  /**
   * Fix round 4: paper people read white from any side. A card turned away from the sun (seen through a windshield,
   * from a POV, against the light) or lit by the moon glows up to match a sunlit one, so no face goes grey; indoor cards
   * keep a higher floor under the lamp.
   */
  /** Per-frame light: the lit look shades the card from the sun; the flat look lifts it with emissive paper white. */
  light(sun, grade = 'exterior') {
    if (this.lit) { shadeCard(this, sun?.userData?.dir, sun?.color, grade, sun?.shadow?.camera); return; }
    if (!sun) { this.mat.emissive.setScalar(0.6); return; }
    this.paperLight(sun.userData.dir, grade);
  }
  paperLight(sunDir, grade = 'exterior') {
    const yaw = this.group.rotation.y, lit = Math.max(0, Math.sin(yaw) * sunDir.x + Math.cos(yaw) * sunDir.z);
    // indoors the warm lamp pool must not turn a red cap orange or a white face peach: a higher floor keeps paper colours
    const base = grade === 'interior' ? 0.6 : 0.35;
    this.mat.emissive.setScalar(Math.min(0.85, base + 0.9 * Math.max(0, 0.42 - lit) + (grade === 'night' ? 0.2 : 0)));
  }
  headCenter(v = new THREE.Vector3()) { return v.copy(this.group.position).add(new THREE.Vector3(0, CARD_M * (1 - CY / CARD_H) + this.pivot.position.y, 0)); }
  headRadius() { return CARD_M * (R / CARD_H); }
}
