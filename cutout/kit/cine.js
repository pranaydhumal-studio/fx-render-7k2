// Cinematic engine mode (Pranay 28 Dec 2026 00:20 IST: "render engine banao same iske jaise video
// bana sake" — reference grammar: thin stick rig in rich textured 3D sets, dramatic light cones,
// cast shadows, particles, camera moving every beat, small word captions).
// OPT-IN ONLY: new World({ cinematic: true }) turns cast shadows ON for that world; every other
// channel keeps the LightVerse no-shadow default untouched until Pranay approves a switch.
// Original characters/stories only — this is grammar, never a copy of a reference's assets.
import * as THREE from 'three';
import { frameShot, keyedCamera } from './camera.js';
import { paintedTexture, rng } from './textures.js';
import { CINE_PARAMS as P } from './params.js';

const INK = '#14141a';
export const CINE_CAPTION = { // reference-style small word captions (ASS builder reads this)
  font: 'Montserrat ExtraBold', size: 64, fill: '#FFFFFF', outline: 7, posY: 1330, // centre-low, 1080x1920
  keyword: null, // no yellow keyword in cinematic mode — plain white bold, black outline
};

// ---------------------------------------------------------------- textured set materials
function shade(hex, k) { const c = new THREE.Color(hex); c.multiplyScalar(k); return `#${c.getHexString()}`; }
/** Coloured procedural texture: rock | wood | brick | dirt | metal | plaster. Cached per kind+colour. */
export function cineTexture(kind, base = '#b98a5e') {
  return paintedTexture(`cine-${kind}-${base}`, 512, 512, (ctx, w, h) => {
    const R = rng(kind.length * 977 + base.length * 131);
    ctx.fillStyle = base; ctx.fillRect(0, 0, w, h);
    if (kind === 'wood') {
      for (let y = 0; y < h; y += 64) {
        ctx.fillStyle = shade(base, 0.92 + R() * 0.16); ctx.fillRect(0, y, w, 64);
        ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(0, y, w, 4);
        for (let i = 0; i < 26; i++) { ctx.strokeStyle = `rgba(60,35,15,${0.12 + R() * 0.2})`; ctx.lineWidth = 1 + R() * 2;
          ctx.beginPath(); const gy = y + 6 + R() * 52; ctx.moveTo(0, gy);
          ctx.bezierCurveTo(w * 0.3, gy + R() * 6 - 3, w * 0.7, gy + R() * 6 - 3, w, gy); ctx.stroke(); }
        ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.beginPath(); ctx.arc(R() * w, y + 32, 5, 0, 7); ctx.fill();
      }
    } else if (kind === 'brick') {
      const bh = 42, bw = 128;
      for (let row = 0, y = 0; y < h; y += bh, row++) for (let x = -bw; x < w + bw; x += bw) {
        const ox = x + (row % 2) * bw / 2;
        ctx.fillStyle = shade(base, 0.88 + R() * 0.24); ctx.fillRect(ox + 3, y + 3, bw - 6, bh - 6);
        for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(0,0,0,${R() * 0.16})`;
          ctx.fillRect(ox + R() * bw, y + R() * bh, 3, 3); }
      }
      ctx.fillStyle = 'rgba(230,220,200,0.85)';
      for (let y = 0; y < h; y += bh) ctx.fillRect(0, y, w, 3);
    } else if (kind === 'metal') {
      for (let i = 0; i < 2600; i++) { ctx.fillStyle = `rgba(${R() > 0.5 ? '255,255,255' : '0,0,0'},${R() * 0.09})`;
        ctx.fillRect(R() * w, R() * h, 2 + R() * 30, 1.5); }
      ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, w - 8, h - 8); ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();
      for (const [x, y] of [[24, 24], [w - 24, 24], [24, h - 24], [w - 24, h - 24], [w / 2, 24], [w / 2, h - 24]]) {
        ctx.fillStyle = shade(base, 0.65); ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.beginPath(); ctx.arc(x - 3, y - 3, 3, 0, 7); ctx.fill(); }
    } else { // rock | dirt | plaster: blotchy strata + speckle (bump-ish via same map)
      for (let i = 0; i < 90; i++) {
        ctx.fillStyle = shade(base, 0.82 + R() * 0.36); ctx.globalAlpha = 0.5;
        ctx.beginPath(); ctx.ellipse(R() * w, R() * h, 30 + R() * 120, 14 + R() * 46, R() * 0.6 - 0.3, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1;
      if (kind === 'rock') for (let i = 0; i < 26; i++) { ctx.strokeStyle = `rgba(40,25,15,${0.25 + R() * 0.3})`;
        ctx.lineWidth = 1 + R() * 2.5; ctx.beginPath(); let x = R() * w, y = R() * h; ctx.moveTo(x, y);
        for (let j = 0; j < 5; j++) { x += R() * 70 - 35; y += R() * 50 - 10; ctx.lineTo(x, y); } ctx.stroke(); }
      for (let i = 0; i < 5200; i++) { ctx.fillStyle = `rgba(${R() > 0.5 ? '255,240,220' : '30,20,12'},${R() * 0.2})`;
        ctx.fillRect(R() * w, R() * h, 2.5, 2.5); }
    }
  });
}
/** Lambert material with procedural map + bump (same canvas) — sets stop looking flat-coloured. */
export function cineMat(kind, base, { repeat = [2, 2], bump = 0.6 } = {}) {
  const map = cineTexture(kind, base).clone(); map.needsUpdate = true;
  map.repeat.set(repeat[0] * P.textureRepeatK, repeat[1] * P.textureRepeatK);
  return new THREE.MeshLambertMaterial({ map, bumpMap: map, bumpScale: bump * P.bumpK });
}
/** Textured box ready for a cinematic set (casts + receives shadow). */
export function cineBox(kind, base, w, h, d, x, y, z, ry = 0, opts) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cineMat(kind, base, opts));
  m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = true; m.receiveShadow = true; return m;
}

// ---------------------------------------------------------------- cinematic lighting + FX
const softDot = () => paintedTexture('cine-dot', 64, 64, (ctx) => {
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64); }, { repeat: false });

/** Dramatic spot: real SpotLight (cast shadow) + visible additive cone + dust motes inside the beam. */
export function spotCone(world, { at = [0, 4.2, 0.6], target = [0, 0.9, -0.6], color = 0xffe3b0,
  intensity = 160, angle = 0.42, dust = 130, opacity = 0.16 } = {}) {
  const s = world.scene, g = new THREE.Group();
  const spot = new THREE.SpotLight(color, intensity * P.coneIntensityK, 22, angle, 0.55, 1.6);
  spot.position.set(...at); spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0004;
  spot.target.position.set(...target); g.add(spot, spot.target);
  const from = new THREE.Vector3(...at), to = new THREE.Vector3(...target);
  const len = from.distanceTo(to), rad = Math.tan(angle) * len;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(rad, len, 28, 1, true),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: opacity * P.coneOpacityK, blending: THREE.AdditiveBlending,
      depthWrite: false, side: THREE.DoubleSide, fog: false }));
  cone.position.copy(from).lerp(to, 0.5);
  cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), from.clone().sub(to).normalize());
  cone.renderOrder = 5; g.add(cone);
  dust = Math.round(dust * P.dustK);
  const R = rng(41), pos = new Float32Array(dust * 3), seed = [];
  for (let i = 0; i < dust; i++) seed.push([R(), R() * Math.PI * 2, Math.sqrt(R()), R() * 6.28]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.035, map: softDot(), color: 0xfff0cc,
    transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.renderOrder = 6; g.add(pts);
  const axis = to.clone().sub(from), side = new THREE.Vector3(0, 1, 0).cross(axis).normalize(),
    up2 = axis.clone().cross(side).normalize(), v = new THREE.Vector3();
  world.onUpdate((t) => {
    seed.forEach(([u, a, rr, ph], i) => {
      const uu = (u + t * 0.014) % 1, r = Math.tan(angle) * len * uu * rr * 0.92, aa = a + t * 0.12;
      v.copy(from).addScaledVector(axis, uu)
        .addScaledVector(side, Math.cos(aa) * r).addScaledVector(up2, Math.sin(aa) * r);
      v.y += Math.sin(t * 0.7 + ph) * 0.03;
      pos.set([v.x, v.y, v.z], i * 3);
    });
    geo.attributes.position.needsUpdate = true;
    cone.material.opacity = opacity * P.coneOpacityK * (0.92 + 0.08 * Math.sin(t * 2.3));
  });
  s.add(g); return { spot, cone, group: g };
}
/** Warm lantern/candle glow: point light + additive halo sprite, gentle flicker. */
export function warmGlow(world, { at = [0, 1.6, 0], color = 0xffb45e, intensity = 26, dist = 9, halo = 1.1 } = {}) {
  intensity *= P.glowK;
  const pt = new THREE.PointLight(color, intensity, dist, 1.8); pt.position.set(...at);
  const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color, transparent: true,
    opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
  spr.position.set(...at); spr.scale.setScalar(halo); spr.renderOrder = 6;
  world.scene.add(pt, spr);
  world.onUpdate((t) => { const f = 0.9 + 0.1 * Math.sin(t * 11) * Math.sin(t * 5.7);
    pt.intensity = intensity * f; spr.material.opacity = 0.55 * f; });
  return pt;
}
/** Depth fog + dim ambient base for cinematic worlds (call once per shot world). */
export function cineAtmosphere(world, { fog = 0x1a1410, near = 7, far = 26, ambient = 0x40382c, ambK = 0.85 } = {}) {
  world.scene.fog = new THREE.Fog(fog, near, far * P.fogFarK);
  world.scene.background = new THREE.Color(fog);
  world.scene.add(new THREE.AmbientLight(ambient, ambK * P.ambK));
}
/** Rising dust motes in a box (ambient air, any set). */
export function dustMotes(world, { box = [-3, 3, 0.2, 3.4, -2.4, 1.2], n = 170, size = 0.03, opacity = 0.5 } = {}) {
  n = Math.round(n * P.dustK);
  const R = rng(7), pos = new Float32Array(n * 3), seed = [];
  for (let i = 0; i < n; i++) seed.push([R(), R(), R(), R() * 6.28]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size, map: softDot(), color: 0xffeec9,
    transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.renderOrder = 6; world.scene.add(pts);
  world.onUpdate((t) => { seed.forEach(([a, b, c, ph], i) => {
    pos.set([box[0] + a * (box[1] - box[0]) + Math.sin(t * 0.23 + ph) * 0.14,
      box[2] + ((b + t * 0.012) % 1) * (box[3] - box[2]),
      box[4] + c * (box[5] - box[4])], i * 3); });
    geo.attributes.position.needsUpdate = true; });
  return pts;
}
/** Burst of sparks from a point at t0 (brake screech, welding, impact). */
export function sparks(world, { at = [0, 0.4, 0], t0 = 0, n = 90, color = 0xffc23e, speed = 2.6 } = {}) {
  n = Math.round(n * P.particleK);
  const R = rng(13), pos = new Float32Array(n * 3), vel = [];
  for (let i = 0; i < n; i++) { const a = R() * 6.28, e = R() * 1.1;
    vel.push([Math.cos(a) * Math.cos(e) * speed * (0.4 + R()), Math.sin(e) * speed, Math.sin(a) * Math.cos(e) * speed * 0.6]); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.045, map: softDot(), color,
    transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.renderOrder = 7; world.scene.add(pts);
  world.onUpdate((t) => { const age = t - t0;
    pts.material.opacity = age < 0 || age > 0.85 ? 0 : 0.95 * (1 - age / 0.85);
    vel.forEach((v, i) => pos.set([at[0] + v[0] * age, Math.max(0.02, at[1] + v[1] * age - 4.4 * age * age),
      at[2] + v[2] * age], i * 3));
    geo.attributes.position.needsUpdate = true; });
  return pts;
}
/** Smoke/dust puff: soft sprites that bloom out from a point at t0. */
export function smokePuff(world, { at = [0, 0.5, 0], t0 = 0, n = 16, color = 0xcfc4b4, size = 1.1 } = {}) {
  const R = rng(19), sprs = [];
  for (let i = 0; i < n; i++) {
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDot(), color, transparent: true,
      opacity: 0, depthWrite: false }));
    spr.renderOrder = 6; world.scene.add(spr);
    sprs.push({ spr, a: R() * 6.28, d: 0.25 + R() * 0.75, up: 0.3 + R() * 0.8, ph: R() * 6.28 });
  }
  world.onUpdate((t) => { const age = t - t0;
    for (const p of sprs) { const u = Math.min(1, Math.max(0, age / 1.5));
      p.spr.position.set(at[0] + Math.cos(p.a) * p.d * u * 1.3, at[1] + p.up * u,
        at[2] + Math.sin(p.a) * p.d * u * 0.7);
      p.spr.scale.setScalar(size * (0.35 + u * 1.15));
      p.spr.material.opacity = age < 0 ? 0 : 0.34 * Math.sin(Math.min(1, u) * Math.PI); } });
  return sprs;
}
/** Twinkling sparkle points around a prop (gold/money/phone glint). */
export function sparkle(world, { at = [0, 1.1, 0], r = 0.45, n = 26, color = 0xffe27a } = {}) {
  n = Math.round(n * P.particleK);
  const R = rng(23), pos = new Float32Array(n * 3), seed = [];
  for (let i = 0; i < n; i++) seed.push([R() * 6.28, R(), R() * 6.28]);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.06, map: softDot(), color,
    transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.renderOrder = 7; world.scene.add(pts);
  world.onUpdate((t) => { seed.forEach(([a, rr, ph], i) => {
    const tw = 0.5 + 0.5 * Math.sin(t * 5 + ph);
    pos.set([at[0] + Math.cos(a + t * 0.4) * r * rr, at[1] + Math.sin(ph + t * 1.3) * r * 0.8,
      at[2] + Math.sin(a) * r * rr * 0.5], i * 3);
    if (i === 0) pts.material.opacity = 0.45 + 0.5 * tw; });
    geo.attributes.position.needsUpdate = true; });
  return pts;
}
/** Crack lines that spread across a surface from t0 (wall/phone/ground impact). Plane-local XY. */
export function crackLines(world, { at = [0, 1.4, -2.6], t0 = 0, r = 0.9, color = 0x201812 } = {}) {
  const R = rng(29), pts = [];
  for (let b = 0; b < 9; b++) { let x = 0, y = 0, a = (b / 9) * 6.28 + R() * 0.4;
    for (let j = 0; j < 6; j++) { const nx = x + Math.cos(a) * r / 5, ny = y + Math.sin(a) * r / 5;
      pts.push(new THREE.Vector3(x, y, 0), new THREE.Vector3(nx, ny, 0)); x = nx; y = ny; a += R() * 0.7 - 0.35; } }
  const geo = new THREE.BufferGeometry().setFromPoints(pts);
  const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0 }));
  lines.position.set(...at); lines.renderOrder = 4; world.scene.add(lines);
  world.onUpdate((t) => { const u = Math.min(1, Math.max(0, (t - t0) / 0.45));
    lines.material.opacity = 0.9 * u; lines.scale.setScalar(0.25 + 0.75 * u); });
  return lines;
}

// ---------------------------------------------------------------- camera grammar presets
/** One-call shot camera. kind: pushIn | tracking | lowHero | macro | overShoulder | whipPan | zoomReveal.
 *  target: card/rig or [x,y,z]; dur: shot seconds; opts pass through to frameShot (size/yaw/x/fov). */
export function cineShot(kind, { target, targetB, dur = 2, size = 'medium', yaw = 0, x = 0.5, fov = 58, seed = 5 } = {}) {
  const A_ = P.cameraAmpK; yaw *= A_;
  const T = Array.isArray(target) ? [target] : [target];
  const base = { size, yaw, x, fov };
  let A, B;
  if (kind === 'pushIn') { A = frameShot(T, { ...base, size: typeof size === 'number' ? size * 0.72 : size });
    B = frameShot(T, { ...base, size: typeof size === 'number' ? size * 1.25 : 'close', fov: fov - 8 }); }
  else if (kind === 'zoomReveal') { A = frameShot(T, { ...base, size: typeof size === 'number' ? size * 1.5 : 'close', fov: fov - 10 });
    B = frameShot(T, { ...base, size: typeof size === 'number' ? size * 0.62 : 'wide', yaw: yaw + 0.3 * A_, fov: fov + 10 }); }
  else if (kind === 'lowHero') { A = frameShot(T, { ...base, angle: 'low', yaw: yaw - 0.22 * A_ });
    B = frameShot(T, { ...base, angle: 'low', yaw: yaw + 0.22 * A_, size: typeof size === 'number' ? size * 1.15 : size }); }
  else if (kind === 'macro') { A = frameShot(T, { ...base, size: 0.5, fov: 44, yaw: yaw - 0.15 * A_ });
    B = frameShot(T, { ...base, size: 0.58, fov: 42, yaw: yaw + 0.15 * A_ }); }
  else if (kind === 'overShoulder') { A = frameShot(T, { ...base, yaw: yaw - 0.55 * A_, x: 0.34 });
    B = frameShot(T, { ...base, yaw: yaw - 0.3 * A_8 * A_, x: 0.4, size: typeof size === 'number' ? size * 1.12 : size }); }
  else if (kind === 'whipPan' && targetB) { const U = Array.isArray(targetB) ? [targetB] : [targetB];
    A = frameShot(T, base); B = frameShot(U, { ...base, yaw: -yaw });
    return keyedCamera([{ t: 0, ...A }, { t: Math.max(0.2, dur * 0.45), ...A },
      { t: Math.max(0.35, dur * 0.62), ...B }, { t: dur, ...B }], { wobble: 0.1 * A_, seed }); }
  else { A = frameShot(T, { ...base, yaw: yaw - 0.3 * A_ }); B = frameShot(T, { ...base, yaw: yaw + 0.3 * A_ }); } // tracking
  return keyedCamera([{ t: 0, ...A }, { t: Math.max(0.4, dur - 0.05), ...B }],
    { drift: [0.015 * A_, 0, -0.01 * A_], wobble: 0.13 * A_, seed });
}

// ---------------------------------------------------------------- character rig v2 (thin stick)
export const CINE_EXPRESSIONS = ['neutral', 'smug', 'shocked', 'grin', 'angry', 'laugh', 'shout', 'stunned'];
export const CINE_POSES = ['stand', 'point', 'hold', 'hips', 'wave', 'walk', 'run', 'sit', 'cheer', 'stunned'];
const CW = 512, CH = 1024, CX = 256, HEAD_Y = 215, HEAD_R = 158, TORSO_T = 352, TORSO_B = 575, FOOT = 1006;

function drawRig(ctx, cfg, pose, expr, phase, turn) {
  ctx.clearRect(0, 0, CW, CH);
  const HR = HEAD_R * P.headK;
  const ink = INK, body = cfg.body || '#f2762e', accent = cfg.accent || '#16283a';
  const bob = (pose === 'walk' || pose === 'run') ? Math.abs(Math.sin(phase)) * 10 : Math.sin(phase * 0.5) * 3;
  const tilt = (cfg.tilt || 0) + Math.sin(phase * 0.5) * 0.02 + (expr === 'smug' ? -0.06 : expr === 'laugh' ? 0.05 : 0);
  const line = (pts, w = 11, col = ink) => { w = w * P.outlineK / Math.sqrt(P.limbK); ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
  const hand = (x, y, r = 17) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7);
    ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = ink; ctx.stroke(); };
  const hipY = pose === 'sit' ? 640 : TORSO_B - bob;
  // legs: long thin sticks, walk/run swing from phase
  const swing = pose === 'run' ? 118 : pose === 'walk' ? 74 : 0;
  for (const s of [-1, 1]) {
    let knee, foot;
    if (pose === 'sit') { knee = [CX + s * 88, hipY + 16]; foot = [CX + s * 92, FOOT - 66]; }
    else if (swing) { const ph = phase + (s > 0 ? Math.PI : 0);
      foot = [CX + Math.sin(ph) * swing, FOOT - Math.max(0, Math.cos(ph)) * (pose === 'run' ? 120 : 56)];
      knee = [(CX + s * 34 + foot[0]) / 2 + s * 16, (hipY + foot[1]) / 2]; }
    else { knee = [CX + s * 52, (hipY + FOOT) / 2]; foot = [CX + s * 62, FOOT]; }
    line([[CX + s * 34, hipY], knee, foot], 11);
    line([foot, [foot[0] + 34, foot[1]]], 12); // shoe tick
  }
  // torso: flat outfit trapezoid, thick outline
  ctx.beginPath();
  ctx.moveTo(CX - 86, TORSO_T - bob); ctx.lineTo(CX + 86, TORSO_T - bob);
  ctx.lineTo(CX + 70, hipY + 14); ctx.lineTo(CX - 70, hipY + 14); ctx.closePath();
  ctx.fillStyle = body; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = ink; ctx.stroke();
  ctx.fillStyle = accent; ctx.fillRect(CX - 72, hipY - 16, 144, 20); // belt/waistband
  ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 7;      // zip/collar line
  ctx.beginPath(); ctx.moveTo(CX, TORSO_T - bob + 8); ctx.lineTo(CX, hipY - 18); ctx.stroke();
  if (cfg.badge) { ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.arc(CX + 44, TORSO_T - bob + 52, 17, 0, 7);
    ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = ink; ctx.stroke(); }
  // arms: thin sticks, pose-driven; walk/run counter-swing
  const shY = TORSO_T - bob + 42, armSwing = swing ? Math.sin(phase) * 62 : 0;
  const ARMS = {
    stand: [[CX - 80, shY], [CX - 128, shY + 118], [CX - 108, shY + 228]],
    point: null, hold: [[CX - 80, shY], [CX - 122, shY + 112], [CX - 30, shY + 148]],
    hips: [[CX - 80, shY], [CX - 158, shY + 104], [CX - 74, shY + 188]],
    wave: [[CX - 80, shY], [CX - 128, shY + 118], [CX - 108, shY + 228]],
    cheer: [[CX - 78, shY], [CX - 168, shY - 66], [CX - 196, shY - 176]],
    stunned: [[CX - 80, shY], [CX - 152, shY + 128], [CX - 196, shY + 214]],
    sit: [[CX - 80, shY], [CX - 130, shY + 130], [CX - 96, shY + 238]],
  };
  const mirror = (p) => p.map(([x, y]) => [CW - x, y]);
  let L, Rr;
  if (pose === 'point') { L = ARMS.stand; Rr = [[CX + 80, shY], [CX + 168, shY + 44], [CX + 238, shY - 26]]; }
  else if (pose === 'wave') { L = ARMS.stand; Rr = [[CX + 80, shY], [CX + 176, shY - 40], [CX + 208, shY - 158]]; }
  else if (pose === 'walk' || pose === 'run') {
    L = [[CX - 80, shY], [CX - 118, shY + 104], [CX - 96 + armSwing, shY + 204]];
    Rr = [[CX + 80, shY], [CX + 118, shY + 104], [CX + 96 - armSwing, shY + 204]];
    if (cfg.carry) Rr = [[CX + 80, shY], [CX + 128, shY + 96], [CX + 44, shY + 142]];
  } else { L = ARMS[pose] || ARMS.stand; Rr = mirror(L); }
  for (const arm of [L, Rr]) { line(arm, 11); hand(arm[2][0], arm[2][1]); }
  if (pose === 'point') line([[CX + 238, shY - 26], [CX + 272, shY - 40]], 9); // finger
  // head: big white round, thick outline, tilt/bob
  ctx.save(); ctx.translate(CX, HEAD_Y - bob); ctx.rotate(tilt);
  ctx.beginPath(); ctx.arc(0, 0, HR, 0, 7);
  ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.lineWidth = 11; ctx.strokeStyle = ink; ctx.stroke();
  const ex = turn * 26, ey = -6, dx = 56;
  const eye = (s) => { const x = ex + s * dx;
    if (expr === 'laugh' || expr === 'grin') { ctx.beginPath(); ctx.arc(x, ey + 12, 27, Math.PI * 1.08, Math.PI * 1.92);
      ctx.lineWidth = 10; ctx.strokeStyle = ink; ctx.stroke(); }
    else if (expr === 'shocked' || expr === 'stunned') {
      ctx.beginPath(); ctx.ellipse(x, ey, 30, 38, 0, 0, 7); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.lineWidth = 7; ctx.strokeStyle = ink; ctx.stroke();
      ctx.beginPath(); ctx.arc(x + turn * 12, ey + 6, 11, 0, 7); ctx.fillStyle = ink; ctx.fill(); }
    else if (expr === 'smug') { ctx.beginPath(); ctx.ellipse(x, ey + 8, 17, 17, 0, 0, 7); ctx.fillStyle = ink; ctx.fill();
      ctx.fillStyle = '#fff'; ctx.fillRect(x - 20, ey - 26, 40, 24);
      ctx.beginPath(); ctx.moveTo(x - 26, ey - 3); ctx.quadraticCurveTo(x, ey + 7, x + 26, ey - 6);
      ctx.lineWidth = 10; ctx.strokeStyle = ink; ctx.stroke(); }
    else { ctx.beginPath(); ctx.ellipse(x, ey, 17, 30, 0, 0, 7); ctx.fillStyle = ink; ctx.fill();
      ctx.beginPath(); ctx.arc(x - 5, ey - 11, 5, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); } };
  eye(-1); eye(1);
  // brows
  const brow = (s, dy, ang) => { ctx.save(); ctx.translate(ex + s * dx, ey - 62 + dy); ctx.rotate(s * ang);
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(30, 0); ctx.lineWidth = 11; ctx.strokeStyle = ink;
    ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); };
  if (expr === 'angry' || expr === 'shout') { brow(-1, 8, 0.5); brow(1, 8, 0.5); }
  else if (expr === 'shocked' || expr === 'stunned') { brow(-1, -20, -0.12); brow(1, -20, -0.12); }
  else if (expr === 'smug') { brow(-1, 2, 0.06); brow(1, -18, -0.18); }
  else { brow(-1, -6, 0.05); brow(1, -6, 0.05); }
  // mouth (+ optional mustache above it)
  const my = 78;
  if (cfg.mustache) { ctx.beginPath(); ctx.ellipse(ex, my - 26, 58, 17, 0, 0, 7);
    ctx.fillStyle = cfg.mustache; ctx.fill(); }
  ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineCap = 'round';
  if (expr === 'grin' || expr === 'laugh') {
    ctx.beginPath(); ctx.arc(ex, my - 16, 56, Math.PI * 0.08, Math.PI * 0.92); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.fill(); ctx.lineWidth = 9; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ex - 52, my + 8); ctx.lineTo(ex + 52, my + 8);
    ctx.lineWidth = 5; ctx.stroke();
    for (const tx of [-26, 0, 26]) { ctx.beginPath(); ctx.moveTo(ex + tx, my - 2); ctx.lineTo(ex + tx, my + 26);
      ctx.lineWidth = 4; ctx.stroke(); }
  } else if (expr === 'shocked' || expr === 'stunned') {
    ctx.beginPath(); ctx.ellipse(ex, my + 12, 22, 30, 0, 0, 7); ctx.fill();
  } else if (expr === 'shout') {
    ctx.beginPath(); ctx.ellipse(ex, my + 10, 40, 34, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c93a5e'; ctx.beginPath(); ctx.ellipse(ex, my + 26, 24, 13, 0, 0, 7); ctx.fill();
  } else if (expr === 'angry') {
    ctx.strokeRect(ex - 42, my - 4, 84, 30); ctx.lineWidth = 8; ctx.strokeRect(ex - 42, my - 4, 84, 30);
    for (const tx of [-21, 0, 21]) { ctx.beginPath(); ctx.moveTo(ex + tx, my - 4); ctx.lineTo(ex + tx, my + 26);
      ctx.lineWidth = 4; ctx.stroke(); }
  } else { // smug / neutral smirk
    ctx.beginPath(); ctx.moveTo(ex - 34, my + 6); ctx.quadraticCurveTo(ex + 12, my + 26, ex + 46, my - 8);
    ctx.lineWidth = 10; ctx.stroke();
  }
  // hat / hair layer
  if (cfg.hat === 'cap') {
    ctx.beginPath(); ctx.arc(0, -34, HR * 0.99, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath();
    ctx.fillStyle = accent; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = ink; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(HR * 0.72, -52, 86, 24, -0.08, 0, 7);
    ctx.fillStyle = accent; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -HR - 22, 17, 0, 7); ctx.fillStyle = body; ctx.fill(); ctx.stroke();
  } else if (cfg.hat === 'beanie') {
    ctx.beginPath(); ctx.arc(0, -26, HR * 1.0, Math.PI, Math.PI * 2); ctx.closePath();
    ctx.fillStyle = accent; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = ink; ctx.stroke();
    ctx.fillStyle = shade(accent, 0.8); ctx.fillRect(-HR, -44, HR * 2, 30);
    ctx.strokeRect(-HR, -44, HR * 2, 30);
  } else if (cfg.hair === 'ponytail') {
    ctx.beginPath(); ctx.arc(0, -30, HR * 0.99, Math.PI * 1.05, Math.PI * 1.95); ctx.closePath();
    ctx.fillStyle = cfg.hairColor || '#241a12'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = ink; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-HR - 26, 46, 34, 104, 0.24, 0, 7);
    ctx.fillStyle = cfg.hairColor || '#241a12'; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-HR + 4, -44, 17, 0, 7); ctx.fillStyle = '#ffd23f'; ctx.fill(); ctx.stroke();
  } else if (cfg.hair === 'tuft') {
    ctx.strokeStyle = cfg.hairColor || ink; ctx.lineWidth = 13; ctx.lineCap = 'round';
    for (const a of [-0.5, -0.16, 0.2]) { ctx.beginPath();
      ctx.moveTo(Math.sin(a) * HR * 0.7, -Math.cos(a) * HR * 0.92);
      ctx.quadraticCurveTo(Math.sin(a) * HR * 1.05, -HR * 1.22, Math.sin(a + 0.35) * HR * 0.95, -HR * 1.3);
      ctx.stroke(); }
  }
  ctx.restore();
}

/** Thin-stick character rig v2. Drop-in like Card: world.addCard(new StickRig(cfg,{pose,expr})).at(x,y,z)
 *  cfg: { body, accent, hat:'cap'|'beanie', hair:'ponytail'|'tuft', hairColor, mustache, badge, carry, turn }
 *  set(pose, expr) swaps per beat; walk/run animate from update(t) phase; hold(prop) chest-front. */
export class StickRig {
  constructor(cfg, { pose = 'stand', expr = 'neutral', name } = {}) {
    this.cfg = cfg; this.name = name || cfg.id || 'rig'; this.pose = pose; this.expr = expr;
    this.turn = cfg.turn || 0; this.phase = 0; this._drawn = '';
    this.group = new THREE.Group(); this.pivot = new THREE.Group(); this.group.add(this.pivot);
    this.canvas = document.createElement('canvas'); this.canvas.width = CW; this.canvas.height = CH;
    this.ctx = this.canvas.getContext('2d');
    this.tex = new THREE.CanvasTexture(this.canvas); this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.anisotropy = 4;
    const geo = new THREE.PlaneGeometry(0.875, 1.75).translate(0, 0.875, 0);
    this.mat = new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.45, side: THREE.FrontSide,
      emissive: 0x2e2e2e, emissiveMap: this.tex });
    this.mesh = new THREE.Mesh(geo, this.mat);
    this.mesh.castShadow = true; this.mesh.receiveShadow = false;
    this.mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ map: this.tex, alphaTest: 0.45,
      side: THREE.DoubleSide });
    this.pivot.add(this.mesh);
    this._redraw(0);
  }
  _redraw(phase) {
    const step = (this.pose === 'walk' || this.pose === 'run') ? Math.round(phase * 4) : Math.round(phase * 2);
    const key = `${this.pose}|${this.expr}|${step}|${this.turn.toFixed(2)}`;
    if (key === this._drawn) return; this._drawn = key;
    drawRig(this.ctx, this.cfg, this.pose, this.expr, phase, this.turn);
    this.tex.needsUpdate = true;
  }
  set(pose, expr) { if (pose) this.pose = pose; if (expr) this.expr = expr; this._redraw(this.phase); return this; }
  at(x, y, z) { this.group.position.set(x, y, z); return this; }
  lookAt(target, k = 1) { // eye-line toward a card/rig or [x,y,z]
    const p = Array.isArray(target) ? target : target.group.position.toArray();
    const dx = p[0] - this.group.position.x;
    this.turn = Math.max(-1, Math.min(1, dx * 0.9)) * k; this._redraw(this.phase); return this;
  }
  hold(obj, { y = 0.92, z = 0.09, scale = 1 } = {}) {
    obj.position.set(0, y, z); obj.scale.setScalar(scale); this.pivot.add(obj); return this;
  }
  update(t) {
    this.phase = t * (this.pose === 'run' ? 11 : this.pose === 'walk' ? 7.5 : 2.2);
    this._redraw(this.phase);
    if (this.nodding) this.pivot.rotation.x = Math.sin(t * 9) * 0.045;
  }
  face(camera) { // yaw-only billboard like Card
    const p = this.group.position;
    this.pivot.rotation.y = Math.atan2(camera.position.x - p.x, camera.position.z - p.z);
  }
  light() {} // Lambert + emissive floor: scene lights do the work, face stays readable
  headCenter(v = new THREE.Vector3()) { return v.copy(this.group.position).add(new THREE.Vector3(0, 1.75 * (1 - HEAD_Y / CH), 0)); }
  headRadius() { return 1.75 * HEAD_R / CH; }
}
