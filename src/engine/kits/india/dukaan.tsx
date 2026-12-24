// ENGINE kit "india/dukaan": PHYSICAL 2010 kirana dukaan set (Pranay
// 2026-12-24: "Physically render karo dukaan vo sab, isme kaam lagega").
// A real building, not boards in a street: raised plinth + step, tiled
// floor, back/side walls with depth, pillars, roof slab + parapet, fascia
// signboard ON the building, striped awning on poles, half-open shutter,
// ceiling fan + hanging bulb, interior shelves full of packets, glass
// counter with jars + weighing scale, table/chairs, wall TV/calendar/
// poster/clock, sachet strips hanging at the front, crates/sacks on the
// floor, pavement + road in front, cycle/STD booth/chai stall placed in
// real space, contact-shadow blobs under everything, neighbouring
// buildings set back for depth. Local coords: origin = centre of the
// shop front at street level, +z toward camera/street, shop interior
// extends to z=-2.3, front pillars z=0.55, pavement z=0.7..1.9, road
// z>1.9. Place at z~=10.2 so characters (z~=11.5) stand on the pavement
// in front of the counter, feet on y=0, shop floor on the 0.12 plinth.
export const DUKAAN_GROUND_Y = 0.09; // pavement slab top (0.045+0.09/2); characters MUST stand at this y
import React from 'react';
import * as THREE from 'three';
import {lookToon as toon} from '../../look/look';
import {Table, Chair, Shelf, Counter, Cycle, StdBooth, TV, Crate} from '../props/props';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 18),
  sph = new THREE.SphereGeometry(1, 16, 12), plane = new THREE.PlaneGeometry(1, 1);
const M = {
  cream: toon({color: '#f0dfba'}), creamD: toon({color: '#d9c08d'}),
  teal: toon({color: '#1f6f6b'}), tealD: toon({color: '#174f4c'}),
  brick: toon({color: '#b45a38'}), brickD: toon({color: '#8f4226'}),
  red: toon({color: '#c0392b'}), yellow: toon({color: '#f2b234'}),
  wood: toon({color: '#8a5c33'}), woodD: toon({color: '#5f3d22'}),
  iron: toon({color: '#33383e'}), steel: toon({color: '#aeb8c0'}, 1.2),
  white: toon({color: '#f6f1e4'}), black: toon({color: '#241f26'}),
  road: toon({color: '#3d3a4a'}), pave: toon({color: '#9a8d7a'}), paveD: toon({color: '#7d7160'}),
  sack: toon({color: '#cbb27f'}), green: toon({color: '#3f9a5c'}),
  glass: new THREE.MeshBasicMaterial({color: '#cfe8ef', transparent: true, opacity: 0.32}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.32, depthWrite: false}),
  steam: new THREE.MeshBasicMaterial({color: '#fff', transparent: true, opacity: 0.4, depthWrite: false}),
  bulb: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.55, 0.95)}),
};
type P3 = [number, number, number];
const B: React.FC<{m: THREE.Material; p: P3; s: P3; r?: P3}> = ({m, p, s, r}) =>
  <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: P3; s: P3; r?: P3}> = ({m, p, s, r}) =>
  <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow />;
const Blob: React.FC<{p: P3; s: [number, number]}> = ({p, s}) =>
  <mesh geometry={plane} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[p[0], p[1] + 0.012, p[2]]} scale={[s[0], s[1], 1]} />;

const texCache: Record<string, THREE.Texture> = {};
function signTex(text: string, bg: string, fg: string, sub?: string) {
  const key = text + bg + (sub ?? ''); if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = 1536; c.height = 384;
  const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 1536, 384);
  g.strokeStyle = fg; g.lineWidth = 16; g.strokeRect(18, 18, 1500, 348);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = sub ? 165 : 205; g.font = `900 ${size}px Arial, sans-serif`;
  while (g.measureText(text).width > 1420 && size > 40) { size -= 10; g.font = `900 ${size}px Arial, sans-serif`; }
  g.fillText(text, 768, sub ? 150 : 196);
  if (sub) { g.font = '700 84px Arial, sans-serif'; g.fillText(sub, 768, 292); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; texCache[key] = t; return t;
}
const Board: React.FC<{text: string; sub?: string; bg: string; fg?: string; p: P3; s: [number, number]; ry?: number}> =
  ({text, sub, bg, fg = '#fff', p, s, ry = 0}) => (
    <group position={p} rotation={[0, ry, 0]}>
      <B m={M.woodD} p={[0, 0, -0.045]} s={[s[0] + 0.08, s[1] + 0.08, 0.07]} />
      <mesh geometry={plane} position={[0, 0, 0.001]} scale={[s[0], s[1], 1]}>
        <meshBasicMaterial map={signTex(text, bg, fg, sub)} /></mesh>
    </group>);

// hanging sachet strip (shampoo/gutka style) - pure kirana
const Sachets: React.FC<{p: P3; seed?: number}> = ({p, seed = 0}) => (
  <group position={p}>
    <C m={M.iron} p={[0, -0.42, 0]} s={[0.006, 0.84, 0.006]} />
    {Array.from({length: 6}, (_, i) => (
      <B key={i} m={toon({color: ['#d64541', '#2f6f73', '#e9b64a', '#3d5a80', '#e67e22', '#6a994e'][(i + seed) % 6]})}
        p={[0, -0.1 - i * 0.135, 0]} s={[0.13, 0.12, 0.015]} r={[0, (i % 2 ? 0.16 : -0.16), 0]} />))}
  </group>);

const ChaiStall: React.FC<{f: number; p: P3; ry?: number}> = ({f, p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Blob p={[0, 0, 0]} s={[2.3, 1.5]} />
    <B m={M.wood} p={[0, 0.55, 0]} s={[1.9, 1.1, 0.8]} />
    <B m={M.woodD} p={[0, 1.13, 0]} s={[2.0, 0.06, 0.9]} />
    {[-0.6, 0, 0.6].map((x) => <B key={x} m={M.woodD} p={[x, 0.55, 0.41]} s={[0.5, 0.85, 0.02]} />)}
    {[-0.95, 0.95].map((x) => <B key={x} m={M.woodD} p={[x, 1.05, 0.42]} s={[0.08, 2.1, 0.08]} />)}
    <B m={M.red} p={[0, 2.12, 0.05]} s={[2.35, 0.09, 1.35]} r={[0.16, 0, 0]} />
    <B m={M.yellow} p={[0, 2.02, 0.68]} s={[2.35, 0.16, 0.03]} />
    <C m={M.steel} p={[-0.5, 1.34, 0.05]} s={[0.24, 0.36, 0.24]} />
    <C m={M.steel} p={[-0.5, 1.55, 0.05]} s={[0.17, 0.06, 0.17]} />
    {[0, 1, 2].map((i) => <mesh key={i} geometry={sph} material={M.steam}
      position={[-0.5 + Math.sin(f / 7 + i * 2) * 0.08, 1.68 + ((f / 22 + i * 0.33) % 1) * 0.5, 0.05]} scale={0.08 + i * 0.03} />)}
    <C m={M.iron} p={[-0.5, 1.18, 0.05]} s={[0.2, 0.05, 0.2]} />
    {[0.15, 0.42, 0.69].map((x) => <C key={x} m={M.white} p={[x, 1.22, 0.25]} s={[0.06, 0.11, 0.06]} />)}
    <B m={M.glass} p={[0.55, 1.38, -0.18]} s={[0.7, 0.44, 0.45]} />
    {[0, 1, 2].map((i) => <B key={i} m={toon({color: '#e0a458'})} p={[0.38 + i * 0.17, 1.24, -0.18]} s={[0.14, 0.1, 0.3]} />)}
    <Board text="CHAI ₹5" bg="#e67e22" p={[0, 1.78, 0.46]} s={[1.15, 0.34]} />
  </group>);

// neighbouring buildings set back on both sides (depth, not backdrop)
const Neighbour: React.FC<{p: P3; w: number; h: number; c: string; win: string}> = ({p, w, h, c, win}) => (
  <group position={p}>
    <B m={toon({color: c})} p={[0, h / 2, 0]} s={[w, h, 2.6]} />
    <B m={toon({color: '#6b5540'})} p={[0, h + 0.09, 0]} s={[w + 0.25, 0.18, 2.85]} />
    {Array.from({length: Math.floor(w / 0.95)}, (_, i) =>
      Array.from({length: Math.floor(h / 1.35)}, (_, j) => (
        <group key={i + '-' + j} position={[-w / 2 + 0.55 + i * 0.95, 0.95 + j * 1.35, 1.31]}>
          <B m={M.creamD} p={[0, 0, -0.01]} s={[0.56, 0.82, 0.03]} />
          <B m={toon({color: win})} p={[0, 0, 0.01]} s={[0.46, 0.72, 0.02]} />
          <B m={M.creamD} p={[0, 0, 0.025]} s={[0.04, 0.72, 0.01]} />
        </group>)))}
  </group>);

export const DukaanSet: React.FC<{f: number; sign?: string; sub?: string}> =
  ({f, sign = 'PAPA KIRANA DUKAAN', sub = '2010 • SAB SAAMAN MILEGA'}) => {
  const fan = f * 0.55;
  return (
  <group>
    {/* ---- street: road, curb, pavement slabs ---- */}
    <B m={M.road} p={[0, -0.03, 4.6]} s={[17, 0.06, 5.6]} />
    {[2.6, 3.7, 4.8].map((z) => <B key={z} m={M.white} p={[0, 0.005, z]} s={[17, 0.012, 0.09]} />)}
    <B m={M.paveD} p={[0, 0.05, 1.95]} s={[17, 0.1, 0.18]} />
    {Array.from({length: 11}, (_, i) => (
      <B key={i} m={i % 2 ? M.pave : M.paveD} p={[-7.5 + i * 1.5, 0.045, 1.3]} s={[1.44, 0.09, 1.15]} />))}
    {/* ---- neighbours behind, both sides ---- */}
    <Neighbour p={[-5.6, 0, -1.7]} w={3.6} h={4.6} c="#a8683a" win="#3d5a80" />
    <Neighbour p={[5.7, 0, -1.9]} w={3.8} h={5.4} c="#7d8a99" win="#2f4858" />
    <Neighbour p={[-9.3, 0, -2.6]} w={3.4} h={6.2} c="#8a7a5c" win="#3d5a80" />
    <Neighbour p={[9.5, 0, -2.8]} w={3.6} h={4.2} c="#9a6a4a" win="#2f4858" />
    {/* ---- dukaan building shell ---- */}
    <B m={M.paveD} p={[0, 0.06, -0.85]} s={[6.9, 0.12, 3.3]} />{/* plinth */}
    <B m={M.pave} p={[0, 0.03, 0.95]} s={[3.4, 0.06, 0.5]} />{/* step */}
    {/* tiled shop floor (checker) */}
    {Array.from({length: 8}, (_, i) => Array.from({length: 4}, (_, j) => (
      <B key={i + '-' + j} m={(i + j) % 2 ? M.cream : M.teal}
        p={[-2.94 + i * 0.84, 0.125, -2.05 + j * 0.72]} s={[0.8, 0.02, 0.68]} />)))}
    <B m={M.cream} p={[0, 1.85, -2.32]} s={[6.9, 3.7, 0.16]} />{/* back wall */}
    <B m={M.teal} p={[0, 0.62, -2.22]} s={[6.9, 1.0, 0.05]} />{/* wainscot */}
    <B m={M.brick} p={[-3.42, 1.85, -0.85]} s={[0.16, 3.7, 3.1]} />{/* side walls */}
    <B m={M.brick} p={[3.42, 1.85, -0.85]} s={[0.16, 3.7, 3.1]} />
    {[-2.2, -0.85, 0.5].map((z) => <React.Fragment key={z}>
      <B m={M.brickD} p={[-3.52, 1.85, z]} s={[0.1, 3.7, 0.34]} />
      <B m={M.brickD} p={[3.52, 1.85, z]} s={[0.1, 3.7, 0.34]} /></React.Fragment>)}
    <B m={M.creamD} p={[0, 3.62, -0.85]} s={[7.3, 0.22, 3.6]} />{/* roof slab */}
    <B m={M.brick} p={[0, 3.95, 0.78]} s={[7.3, 0.5, 0.18]} />{/* parapet front */}
    <B m={M.brick} p={[-3.58, 3.95, -0.85]} s={[0.18, 0.5, 3.4]} />
    <B m={M.brick} p={[3.58, 3.95, -0.85]} s={[0.18, 0.5, 3.4]} />
    <B m={M.creamD} p={[0, 3.28, 0.62]} s={[7.0, 0.5, 0.14]} />{/* fascia band */}
    <Board text={sign} sub={sub} bg="#c0392b" fg="#ffe9a8" p={[0, 3.3, 0.72]} s={[5.6, 0.92]} />
    {/* front pillars with base + capital */}
    {[-3.25, 3.25].map((x) => <group key={x} position={[x, 0, 0.55]}>
      <B m={M.tealD} p={[0, 0.22, 0]} s={[0.42, 0.32, 0.42]} />
      <B m={M.teal} p={[0, 1.72, 0]} s={[0.34, 2.72, 0.34]} />
      <B m={M.tealD} p={[0, 3.12, 0]} s={[0.46, 0.18, 0.46]} />
      <Blob p={[0, 0.09, 0]} s={[0.85, 0.85]} /></group>)}
    {/* striped awning on poles, sloping toward street */}
    <group position={[0, 2.86, 1.05]} rotation={[0.32, 0, 0]}>
      {Array.from({length: 12}, (_, i) => (
        <B key={i} m={i % 2 ? M.white : M.red} p={[-3.3 + i * 0.6, 0, 0]} s={[0.6, 0.045, 1.5]} />))}
      <B m={M.red} p={[0, -0.13, 0.73]} s={[7.2, 0.24, 0.03]} />
    </group>
    {[-3.45, 3.45].map((x) => <C key={x} m={M.iron} p={[x, 1.32, 1.68]} s={[0.035, 2.64, 0.035]} />)}
    {/* half-open rolling shutter, right bay */}
    <group position={[2.55, 0, 0.5]}>
      {Array.from({length: 7}, (_, i) => (
        <B key={i} m={i % 2 ? M.steel : toon({color: '#8d99a3'})} p={[0, 2.95 - i * 0.13, 0]} s={[1.35, 0.115, 0.04]} />))}
      <C m={M.iron} p={[0, 3.08, 0]} s={[0.09, 1.4, 0.09]} r={[0, 0, Math.PI / 2]} />
    </group>
    {/* ceiling fan + hanging bulb inside */}
    <group position={[-0.9, 3.45, -0.9]}>
      <C m={M.iron} p={[0, 0.1, 0]} s={[0.025, 0.35, 0.025]} />
      <group rotation={[0, fan, 0]}>
        {[0, 1, 2].map((i) => <B key={i} m={M.woodD} p={[Math.cos(i * 2.09) * 0.5, -0.08, Math.sin(i * 2.09) * 0.5]}
          s={[0.85, 0.025, 0.2]} r={[0, -i * 2.09, 0]} />)}
      </group>
      <mesh geometry={sph} material={M.iron} position={[0, -0.08, 0]} scale={0.11} />
    </group>
    <C m={M.iron} p={[1.6, 3.2, -0.6]} s={[0.012, 0.75, 0.012]} />
    <mesh geometry={sph} material={M.bulb} position={[1.6, 2.78, -0.6]} scale={0.09} />
    {/* ---- interior: shelves of packets along back + side wall ---- */}
    <Shelf p={[-2.35, 0.12, -2.02]} w={1.7} h={2.35} packets books={false} />
    <Shelf p={[-0.55, 0.12, -2.02]} w={1.7} h={2.35} packets books={false} />
    <Shelf p={[1.25, 0.12, -2.02]} w={1.7} h={2.35} packets books={false} />
    <Shelf p={[-3.18, 0.12, -0.7]} ry={Math.PI / 2} w={1.9} h={2.35} packets books={false} />
    <Blob p={[-0.55, 0.13, -1.7]} s={[5.6, 0.9]} />
    {/* wall dressing: calendar, cricket poster, clock, TV on bracket */}
    <Board text="2010" sub="CALENDAR" bg="#f6f1e4" fg="#c0392b" p={[2.75, 2.5, -2.2]} s={[0.72, 0.9]} />
    <Board text="CRICKET" sub="LIVE MATCH" bg="#26324e" fg="#ffe9a8" p={[-2.9, 2.85, -2.2]} s={[1.15, 0.62]} />
    <group position={[2.0, 3.05, -2.2]}>
      <C m={M.woodD} p={[0, 0, 0]} s={[0.27, 0.05, 0.27]} r={[Math.PI / 2, 0, 0]} />
      <C m={M.white} p={[0, 0, 0.03]} s={[0.24, 0.02, 0.24]} r={[Math.PI / 2, 0, 0]} />
      <B m={M.black} p={[0.05, 0.07, 0.05]} s={[0.025, 0.17, 0.01]} r={[0, 0, -0.6]} />
      <B m={M.black} p={[-0.06, 0.03, 0.05]} s={[0.025, 0.13, 0.01]} r={[0, 0, 1.2]} />
    </group>
    <B m={M.iron} p={[2.85, 1.62, -1.95]} s={[0.7, 0.05, 0.5]} />
    <TV p={[2.85, 1.65, -1.95]} vintage />
    {/* counter centre-right: glass, jars, scale, ledger (props kit) */}
    <Counter p={[0.95, 0.12, -0.55]} w={2.5} />
    <Blob p={[0.95, 0.13, -0.35]} s={[2.9, 1.1]} />
    {/* table + chairs left inside, crates + sacks on floor */}
    <Table p={[-2.15, 0.12, -0.35]} ry={0.12} w={1.25} />
    <Chair p={[-2.85, 0.12, 0.28]} ry={2.7} />
    <Chair p={[-1.45, 0.12, 0.3]} ry={-2.9} />
    <Blob p={[-2.15, 0.13, -0.1]} s={[1.9, 1.4]} />
    <Crate p={[2.75, 0.12, -0.35]} s={0.6} />
    <Crate p={[2.7, 0.72, -0.4]} s={0.52} />
    {[[-3.0, -1.75], [3.0, -1.6]].map(([x, z], i) => (
      <mesh key={i} geometry={sph} material={M.sack} position={[x, 0.42, z]} scale={[0.34, 0.32, 0.3]} castShadow />))}
    {/* sachet strips hanging at the front edge */}
    <Sachets p={[-2.7, 2.62, 0.62]} seed={0} />
    <Sachets p={[-1.35, 2.62, 0.62]} seed={2} />
    <Sachets p={[1.9, 2.62, 0.62]} seed={4} />
    {/* ---- street props in real space ---- */}
    <StdBooth p={[-4.15, 0.09, 1.15]} ry={0.22} />
    <Blob p={[-4.15, 0.09, 1.15]} s={[1.6, 1.4]} />
    <ChaiStall f={f} p={[4.35, 0.09, 1.2]} ry={-0.18} />
    <Cycle p={[2.45, 0.09, 1.55]} ry={-0.35} />
    <Blob p={[2.45, 0.09, 1.55]} s={[1.7, 0.7]} />
    <Board text="STD PCO" bg="#1a5c2e" p={[-4.15, 2.95, 1.3]} s={[1.5, 0.45]} ry={0.22} />
  </group>);
};
