// SMOOTH-CAMERA CHECK (pre-render, from camera data - exact, no optical flow):
// thresholds adapted from WinkLore/ricksclips-style-shorts (MIT, ATTRIBUTION.md):
//   CAMDEAD  camera effectively frozen > 13 frames (reference rests <= 13f, slow push)
//   CAMBELL  a move with >1 speed peak (stop-go; reference moves are one bell)
//   CAMFLIP  camera velocity reverses hard frame-to-frame (shake), outside cuts/kicks
// Speed is measured in screen px/frame at 1080 wide: lateral camera motion around
// the subject anchor + aim rotation + zoom, all through the focal length.
// gates.ts prints these as warnings (not hard) until a story is tuned to them.
import * as THREE from 'three';
import {TOTAL} from '../core/clock';
import {camAt, CUTS, WHIP_EDITS, inWhip, KICKS} from '../camera/camera';

export type CamIssue = {kind: string; f: number; key: string; msg: string};
const near = (fr: number, ts: number[], pad: number) => ts.some((t) => Math.abs(fr - t * 30) <= pad);

export function cameraCheck(): {issues: CamIssue[]; stillPct: number; longestDead: number; moves: number} {
  const speed: number[] = [], vel: THREE.Vector3[] = [], keys: string[] = [];
  let prev: ReturnType<typeof camAt> | null = null;
  for (let fr = 0; fr < TOTAL; fr++) {
    const c = camAt(fr / 30); keys.push(c.key);
    if (!prev) { speed.push(0); vel.push(new THREE.Vector3()); prev = c; continue; }
    const focal = 960 / Math.tan((c.fov * Math.PI / 180) / 2);
    const dist = Math.max(0.5, c.p.distanceTo(c.anchor));
    const rel = c.p.clone().sub(c.anchor), relP = prev.p.clone().sub(prev.anchor);
    const dRel = rel.clone().sub(relP);
    const fwd = c.l.clone().sub(c.p).normalize();
    const lat = dRel.clone().addScaledVector(fwd, -dRel.dot(fwd)).length() / dist * focal;
    const dolly = Math.abs(dRel.dot(fwd)) / dist * 540;               // zoom feel at frame edge
    const aim = c.l.clone().sub(c.p).normalize(), aimP = prev.l.clone().sub(prev.p).normalize();
    const rot = aim.angleTo(aimP) * focal;
    const zoom = Math.abs(Math.tan((c.fov * Math.PI / 180) / 2) / Math.tan((prev.fov * Math.PI / 180) / 2) - 1) * 540;
    speed.push(lat + dolly + rot + zoom);
    vel.push(dRel);
    prev = c;
  }
  const exempt = (fr: number) => near(fr, CUTS, 1.01) || inWhip(fr / 30) || near(fr, WHIP_EDITS, 7)
    || KICKS.some((k) => fr >= k.t * 30 - 1 && fr <= k.t * 30 + 11);
  const issues: CamIssue[] = [];
  // dead runs
  let run = 0, longestDead = 0;
  for (let fr = 0; fr < TOTAL; fr++) {
    run = (speed[fr] < 0.3 && !exempt(fr)) ? run + 1 : 0;
    longestDead = Math.max(longestDead, run);
    if (run === 14) issues.push({kind: 'CAMDEAD', f: fr - 13, key: keys[fr], msg: 'camera dead >13f (add slow push/drift)'});
  }
  // shakes: hard velocity reversal
  for (let fr = 2; fr < TOTAL; fr++) {
    if (exempt(fr) || exempt(fr - 1)) continue;
    const a = vel[fr - 1], b = vel[fr];
    if (a.length() > 0.01 && b.length() > 0.01 && a.dot(b) < -0.7 * a.length() * b.length())
      issues.push({kind: 'CAMFLIP', f: fr, key: keys[fr], msg: 'camera velocity reverses (shake)'});
  }
  // bell test per moving segment
  const sm = speed.map((_, i) => {
    let s = 0, n = 0;
    for (let j = Math.max(0, i - 4); j <= Math.min(TOTAL - 1, i + 4); j++) { s += speed[j]; n++; }
    return s / n;
  });
  let moves = 0, i = 0;
  while (i < TOTAL) {
    if (sm[i] > 1.5 && !exempt(i)) {
      let j = i;
      while (j + 1 < TOTAL && sm[j + 1] > 1.5 && !exempt(j + 1)) j++;
      if (j - i >= 8) {
        moves++;
        const seg = sm.slice(i, j + 1), top = Math.max(...seg);
        const peaks = seg.filter((v, q) => q > 0 && q < seg.length - 1 && v >= seg[q - 1] && v > seg[q + 1] && v > 0.6 * top).length;
        if (peaks > 1) issues.push({kind: 'CAMBELL', f: i, key: keys[i], msg: `move f${i}-${j} has ${peaks} speed peaks (stop-go, make one bell)`});
      }
      i = j + 1;
    } else i++;
  }
  const stillPct = 100 * speed.filter((s) => s < 1.5).length / TOTAL;
  return {issues, stillPct, longestDead, moves};
}

if (process.argv[1]?.includes('check_camera')) {
  const r = cameraCheck();
  console.log(`CAMERA still ${r.stillPct.toFixed(0)}% (reference 9-17%) longest dead ${r.longestDead}f (max 13) moves ${r.moves}`);
  for (const i of r.issues) console.log(i.kind, `f${i.f}`, i.key, i.msg);
  console.log(r.issues.length ? `FAIL ${r.issues.length}` : 'PASS');
  process.exit(r.issues.length ? 1 : 0);
}
