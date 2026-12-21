// COLLISION CHECK (every real frame, no rendering): do hands / held props go through things?
// Idea + thresholds adapted from WinkLore/ricksclips-style-shorts (MIT, see engine/ATTRIBUTION.md);
// implementation is ours, on our staging data. gates.ts runs it as COLLIDE (hard).
//   HANDSOLID  a hand (or basket) point inside a set solid box (buildings, furniture)
//   HANDBODY   a hand inside another character's body circle (hand through a belly)
//   HANDCAR    a hand inside a car the person is not sitting in
// People sitting in a car / holding a cart are exempt for that object. A 3 cm skin margin
// keeps a hand resting ON a surface from counting as through it.
import {shotAt, TOTAL} from '../core/clock';
import {stage, velocities} from '../core/staging';
import {camAt, oldF, charPts} from '../camera/camera';
import {LOOKS} from '../chars/charparts';
import {LOGIC_SOLIDS} from '@story/solids';

export type CollIssue = {kind: string; f: number; shot: string; msg: string};
const SKIN = 0.03;

export function collisions(): CollIssue[] {
  const res: CollIssue[] = [];
  const note = (kind: string, f: number, msg: string) => res.push({kind, f, shot: shotAt(f).name, msg});
  for (let fr = 0; fr < TOTAL; fr++) {
    const rt = fr / 30, f = oldF(rt), st = stage(f), vel = velocities(f, st), c = camAt(rt);
    const pts = st.people.map((p, i) => charPts(p, f, c.p, vel[i]));
    st.people.forEach((p, i) => {
      if (p.bg && Math.abs(p.p[0] - c.p.x) > 32) return;
      const hands: [string, {x: number; y: number; z: number}][] = [['handL', pts[i].handL], ['handR', pts[i].handR]];
      if (pts[i].basket) hands.push(['basket', pts[i].basket]);
      for (const [hn, h] of hands) {
        for (const b of LOGIC_SOLIDS) {
          if (h.x > b[0] + SKIN && h.x < b[1] - SKIN && h.y > b[2] + SKIN && h.y < b[3] - SKIN && h.z > b[4] + SKIN && h.z < b[5] - SKIN) {
            note('HANDSOLID', fr, `${p.who}.${hn} inside ${b[6]}`); break;
          }
        }
        if (!p.inCar) st.cars.forEach((car, k) => {
          const r = car.ry ?? 0, dx = h.x - car.p[0], dz = h.z - car.p[2];
          const u = dx * Math.cos(r) - dz * Math.sin(r), v = dx * Math.sin(r) + dz * Math.cos(r);
          if (Math.abs(u) < 2.12 - SKIN && Math.abs(v) < 0.88 - SKIN && h.y < 1.15) note('HANDCAR', fr, `${p.who}.${hn} inside car${k}`);
        });
        st.people.forEach((q, j) => {
          if (j === i || q.inCar) return;
          const R = 0.2 * (((LOOKS as any)[q.who]?.scale ?? 1));
          if (h.y > 0.25 && h.y < 1.55 && Math.hypot(h.x - q.p[0], h.z - q.p[2]) < R * 0.75)
            note('HANDBODY', fr, `${p.who}.${hn} inside ${q.who}`);
        });
      }
    });
  }
  return res;
}

if (process.argv[1]?.includes('check_collision')) {
  const l = collisions(), cnt: Record<string, number> = {};
  for (const i of l) cnt[i.kind] = (cnt[i.kind] ?? 0) + 1;
  console.log('COLLISIONS', ['HANDSOLID', 'HANDBODY', 'HANDCAR'].map((k) => `${k}=${cnt[k] ?? 0}`).join(' '), `in ${TOTAL} frames`);
  for (const i of l.slice(0, 20)) console.log(i.kind, `f${i.f}`, i.shot, i.msg);
  process.exit(l.length ? 1 : 0);
}
