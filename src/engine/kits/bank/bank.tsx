// ENGINE kit "bank/bank": PHYSICAL bank + ATM street set for PlotVote
// "$100 Glitch" (Pranay 2026-12-24 demo, same standard as india/dukaan).
// Real building: stone facade with columns, glass doors/windows showing
// interior counters/desks/plants, fascia signboard ON the building,
// detailed ATM machine (screen, keypad, card slot, cash slot with $100
// bill, receipt slot, side panels), CCTV camera with blinking red light
// above the ATM, sidewalk slabs, curb, road markings, streetlight,
// trash bin, delivery bike, neighbouring buildings for depth, contact
// shadows. Local coords: origin = centre of bank front at street level,
// +z toward camera/street, interior to z=-2.4, ATM front z~0.75,
// sidewalk z=0.9..2.0. Place at z~=10.2, characters z~=11.5 on sidewalk.
export const BANK_GROUND_Y = 0.09; // pavement slab top (0.045+0.09/2); characters MUST stand at this y
import React from 'react';
import * as THREE from 'three';
import {lookToon as toon} from '../../look/look';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 18),
  sph = new THREE.SphereGeometry(1, 16, 12), plane = new THREE.PlaneGeometry(1, 1);
const M = {
  stone: toon({color: '#cfd6dd'}), stoneD: toon({color: '#9aa7b4'}),
  navy: toon({color: '#16283f'}), navyD: toon({color: '#0e1b2c'}),
  teal: toon({color: '#0f766e'}), gold: toon({color: '#e9b64a'}),
  steel: toon({color: '#aeb8c0'}, 1.2), steelD: toon({color: '#5b6672'}),
  iron: toon({color: '#2b3138'}), white: toon({color: '#f4f6f8'}),
  black: toon({color: '#181c22'}), red: toon({color: '#c0392b'}),
  road: toon({color: '#34313f'}), pave: toon({color: '#8f97a3'}), paveD: toon({color: '#6e7683'}),
  green: toon({color: '#2e8b57'}), greenD: toon({color: '#1e6b41'}),
  bill: toon({color: '#7fb069'}), wood: toon({color: '#7a5230'}),
  glass: new THREE.MeshBasicMaterial({color: '#bfe0ea', transparent: true, opacity: 0.3}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.32, depthWrite: false}),
  screen: new THREE.MeshBasicMaterial({color: new THREE.Color(0.35, 1.5, 1.35)}),
  lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(1.9, 1.6, 1.0)}),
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
  g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(18, 18, 1500, 348);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = sub ? 160 : 200; g.font = `900 ${size}px Arial, sans-serif`;
  while (g.measureText(text).width > 1420 && size > 40) { size -= 10; g.font = `900 ${size}px Arial, sans-serif`; }
  g.fillText(text, 768, sub ? 148 : 196);
  if (sub) { g.font = '700 82px Arial, sans-serif'; g.fillText(sub, 768, 290); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; texCache[key] = t; return t;
}
const Board: React.FC<{text: string; sub?: string; bg: string; fg?: string; p: P3; s: [number, number]; ry?: number}> =
  ({text, sub, bg, fg = '#fff', p, s, ry = 0}) => (
    <group position={p} rotation={[0, ry, 0]}>
      <B m={M.navyD} p={[0, 0, -0.045]} s={[s[0] + 0.08, s[1] + 0.08, 0.07]} />
      <mesh geometry={plane} position={[0, 0, 0.001]} scale={[s[0], s[1], 1]}>
        <meshBasicMaterial map={signTex(text, bg, fg, sub)} /></mesh>
    </group>);

// detailed ATM: body, screen w/ text, keypad grid, card slot + card,
// cash slot with $100 bill sticking out, receipt slot, side light strip
const Atm: React.FC<{f: number; p: P3}> = ({f, p}) => {
  const blink = Math.floor(f / 15) % 2 === 0;
  return (
  <group position={p}>
    <Blob p={[0, 0, 0.15]} s={[1.35, 1.0]} />
    <B m={M.steelD} p={[0, 0.06, 0]} s={[0.95, 0.12, 0.62]} />{/* plinth */}
    <B m={M.navy} p={[0, 0.92, 0]} s={[0.88, 1.72, 0.55]} />{/* body */}
    <B m={M.teal} p={[0, 1.83, 0]} s={[0.96, 0.12, 0.62]} />{/* top cap */}
    <Board text="ATM" sub="24 HOURS" bg="#0f766e" fg="#ffffff" p={[0, 1.62, 0.29]} s={[0.72, 0.3]} />
    {/* screen with glowing display */}
    <B m={M.black} p={[-0.14, 1.22, 0.285]} s={[0.5, 0.4, 0.03]} />
    <mesh geometry={plane} position={[-0.14, 1.22, 0.305]} scale={[0.44, 0.34, 1]} material={M.screen} />
    <Board text="$100" bg="#0b3b36" fg="#7CFC9A" p={[-0.14, 1.22, 0.31]} s={[0.4, 0.2]} />
    {/* side buttons beside screen */}
    {[1.36, 1.22, 1.08].map((y) => <B key={y} m={M.gold} p={[0.17, y, 0.29]} s={[0.07, 0.07, 0.03]} />)}
    {/* card slot + green card half-in */}
    <B m={M.black} p={[0.3, 1.36, 0.285]} s={[0.16, 0.035, 0.03]} />
    <B m={M.green} p={[0.3, 1.43, 0.3]} s={[0.13, 0.1, 0.012]} />
    <mesh geometry={sph} material={blink ? M.lampGlow : M.greenD} position={[0.3, 1.28, 0.3]} scale={0.025} />
    {/* keypad 3x4 */}
    <B m={M.steelD} p={[-0.14, 0.86, 0.285]} s={[0.42, 0.3, 0.03]} />
    {[0, 1, 2].map((i) => [0, 1, 2, 3].map((j) => (
      <B key={i + '-' + j} m={j === 3 && i === 2 ? M.red : M.white}
        p={[-0.27 + i * 0.13, 0.96 - j * 0.07, 0.305]} s={[0.09, 0.05, 0.02]} />)))}
    {/* receipt slot + paper */}
    <B m={M.black} p={[0.28, 0.98, 0.285]} s={[0.2, 0.03, 0.03]} />
    <B m={M.white} p={[0.28, 0.9, 0.3]} s={[0.15, 0.14, 0.008]} r={[0.15, 0, 0]} />
    {/* cash slot with $100 bill out */}
    <B m={M.black} p={[0, 0.52, 0.285]} s={[0.62, 0.09, 0.04]} />
    <group position={[0, 0.47, 0.36]} rotation={[0.5, 0, 0]}>
      <B m={M.bill} p={[0, 0, 0]} s={[0.44, 0.02, 0.2]} />
      <Board text="$100" bg="#7fb069" fg="#14532d" p={[0, 0.015, 0]} s={[0.3, 0.11]} />
    </group>
    {/* lower panel lines + side light strips */}
    <B m={M.navyD} p={[0, 0.24, 0.285]} s={[0.7, 0.03, 0.02]} />
    {[-0.46, 0.46].map((x) => <B key={x} m={M.teal} p={[x, 0.95, 0.1]} s={[0.03, 1.6, 0.03]} />)}
  </group>); };

// CCTV camera on wall bracket, blinking red light
const Cctv: React.FC<{f: number; p: P3}> = ({f, p}) => {
  const on = Math.floor(f / 12) % 2 === 0;
  return (
  <group position={p}>
    <B m={M.iron} p={[0, 0.12, -0.14]} s={[0.07, 0.3, 0.07]} />
    <B m={M.iron} p={[0, 0.24, -0.02]} s={[0.07, 0.06, 0.3]} />
    <group position={[0, 0, 0.12]} rotation={[0.42, 0, 0]}>
      <C m={M.white} p={[0, 0, 0]} s={[0.09, 0.34, 0.09]} r={[Math.PI / 2, 0, 0]} />
      <C m={M.black} p={[0, 0, 0.18]} s={[0.065, 0.05, 0.065]} r={[Math.PI / 2, 0, 0]} />
      <mesh geometry={sph} material={on ? new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 0.25, 0.2)}) : M.red}
        position={[0.07, 0.05, 0.1]} scale={0.028} />
    </group>
  </group>); };

const Neighbour: React.FC<{p: P3; w: number; h: number; c: string; win: string}> = ({p, w, h, c, win}) => (
  <group position={p}>
    <B m={toon({color: c})} p={[0, h / 2, 0]} s={[w, h, 2.6]} />
    <B m={M.navyD} p={[0, h + 0.09, 0]} s={[w + 0.25, 0.18, 2.85]} />
    {Array.from({length: Math.floor(w / 0.95)}, (_, i) =>
      Array.from({length: Math.floor(h / 1.35)}, (_, j) => (
        <group key={i + '-' + j} position={[-w / 2 + 0.55 + i * 0.95, 0.95 + j * 1.35, 1.31]}>
          <B m={M.stoneD} p={[0, 0, -0.01]} s={[0.56, 0.82, 0.03]} />
          <B m={toon({color: win})} p={[0, 0, 0.01]} s={[0.46, 0.72, 0.02]} />
          <B m={M.stoneD} p={[0, 0, 0.025]} s={[0.04, 0.72, 0.01]} />
        </group>)))}
  </group>);

// delivery bike: spoked-ish wheels, frame, seat, delivery box
const Bike: React.FC<{p: P3; ry?: number}> = ({p, ry = 0}) => (
  <group position={p} rotation={[0, ry, 0]}>
    <Blob p={[0, 0, 0]} s={[1.9, 0.7]} />
    {[-0.55, 0.55].map((x) => <group key={x} position={[x, 0.34, 0]}>
      <C m={M.black} p={[0, 0, 0]} s={[0.34, 0.07, 0.34]} r={[Math.PI / 2, 0, 0]} />
      <C m={M.steel} p={[0, 0, 0.045]} s={[0.2, 0.02, 0.2]} r={[Math.PI / 2, 0, 0]} />
      {[0, 1, 2].map((i) => <B key={i} m={M.steelD} p={[0, 0, 0.05]} s={[0.6, 0.035, 0.015]} r={[0, 0, i * 1.05]} />)}
    </group>)}
    <B m={M.red} p={[0, 0.52, 0]} s={[0.95, 0.16, 0.2]} r={[0, 0, 0.1]} />
    <B m={M.black} p={[-0.28, 0.72, 0]} s={[0.42, 0.09, 0.24]} />{/* seat */}
    <B m={M.steelD} p={[0.52, 0.78, 0]} s={[0.06, 0.5, 0.06]} r={[0, 0, -0.35]} />
    <B m={M.black} p={[0.62, 0.98, 0]} s={[0.08, 0.05, 0.5]} />{/* handlebar */}
    <mesh geometry={sph} material={M.lampGlow} position={[0.66, 0.82, 0]} scale={0.07} />
    <B m={M.teal} p={[-0.72, 0.82, 0]} s={[0.48, 0.48, 0.48]} />{/* delivery box */}
    <Board text="FOOD" bg="#0f766e" p={[-0.72, 0.82, 0.25]} s={[0.4, 0.2]} />
    <B m={M.iron} p={[-0.1, 0.18, 0.12]} s={[0.04, 0.36, 0.04]} r={[0.4, 0, 0.3]} />{/* stand */}
  </group>);

export const BankSet: React.FC<{f: number; sign?: string; sub?: string}> =
  ({f, sign = 'FIRST CITY BANK', sub = 'ATM • OPEN 24 HOURS'}) => (
  <group>
    {/* ---- street ---- */}
    <B m={M.road} p={[0, -0.03, 4.8]} s={[18, 0.06, 5.8]} />
    {[3.0, 4.3, 5.6].map((z) => <B key={z} m={M.gold} p={[0, 0.005, z]} s={[18, 0.012, 0.09]} />)}
    <B m={M.paveD} p={[0, 0.05, 2.05]} s={[18, 0.1, 0.18]} />
    {Array.from({length: 12}, (_, i) => (
      <B key={i} m={i % 2 ? M.pave : M.paveD} p={[-8.25 + i * 1.5, 0.045, 1.42]} s={[1.44, 0.09, 1.1]} />))}
    <Neighbour p={[-6.1, 0, -1.9]} w={3.8} h={5.6} c="#5b6b7d" win="#f2c14e" />
    <Neighbour p={[6.2, 0, -2.1]} w={4.0} h={6.4} c="#7d6a55" win="#9fd8e8" />
    <Neighbour p={[-10, 0, -2.8]} w={3.6} h={7.2} c="#4a5a6e" win="#f2c14e" />
    <Neighbour p={[10.2, 0, -3]} w={3.8} h={5.0} c="#6e5a4a" win="#9fd8e8" />
    {/* ---- bank building shell ---- */}
    <B m={M.stoneD} p={[0, 0.07, -0.9]} s={[7.6, 0.14, 3.6]} />{/* plinth */}
    <B m={M.pave} p={[0, 0.035, 1.05]} s={[4.2, 0.07, 0.55]} />{/* step */}
    {Array.from({length: 9}, (_, i) => Array.from({length: 4}, (_, j) => (
      <B key={i + '-' + j} m={(i + j) % 2 ? M.white : M.stone}
        p={[-3.36 + i * 0.84, 0.15, -2.2 + j * 0.78]} s={[0.8, 0.02, 0.74]} />)))}
    <B m={M.stone} p={[0, 2.1, -2.55]} s={[7.6, 4.2, 0.18]} />{/* back wall */}
    <B m={M.navy} p={[0, 0.75, -2.44]} s={[7.6, 1.2, 0.05]} />{/* interior band */}
    <B m={M.stone} p={[-3.72, 2.1, -0.9]} s={[0.18, 4.2, 3.5]} />
    <B m={M.stone} p={[3.72, 2.1, -0.9]} s={[0.18, 4.2, 3.5]} />
    <B m={M.stoneD} p={[0, 4.32, -0.9]} s={[8.0, 0.26, 3.9]} />{/* roof slab */}
    <B m={M.navy} p={[0, 4.68, 0.95]} s={[8.0, 0.5, 0.18]} />{/* parapet */}
    <B m={M.navy} p={[0, 3.78, 0.82]} s={[7.7, 0.62, 0.16]} />{/* fascia */}
    <Board text={sign} sub={sub} bg="#16283f" fg="#f2c14e" p={[0, 3.8, 0.92]} s={[6.2, 0.95]} />
    {/* columns with base + capital */}
    {[-3.45, -1.75, 1.75, 3.45].map((x) => <group key={x} position={[x, 0, 0.72]}>
      <B m={M.stoneD} p={[0, 0.24, 0]} s={[0.46, 0.34, 0.46]} />
      <C m={M.stone} p={[0, 1.95, 0]} s={[0.19, 3.1, 0.19]} />
      <B m={M.stoneD} p={[0, 3.55, 0]} s={[0.5, 0.2, 0.5]} />
      <Blob p={[0, 0.09, 0]} s={[0.9, 0.9]} /></group>)}
    {/* glass front: doors centre-left, windows with mullions */}
    <group position={[-1.75, 0, 0.62]}>
      {[-0.42, 0.42].map((x) => <group key={x} position={[x, 0, 0]}>
        <B m={M.glass} p={[0, 1.55, 0]} s={[0.78, 2.85, 0.04]} />
        <B m={M.navyD} p={[0, 3.0, 0]} s={[0.84, 0.09, 0.07]} />
        <B m={M.navyD} p={[0, 0.16, 0]} s={[0.84, 0.2, 0.07]} />
        <C m={M.gold} p={[x > 0 ? -0.3 : 0.3, 1.45, 0.07]} s={[0.025, 0.55, 0.025]} />
      </group>)}
      <Board text="OPEN" bg="#14532d" fg="#7CFC9A" p={[0, 2.55, 0.06]} s={[0.62, 0.3]} />
    </group>
    {[-2.95, 0.0, 2.95].map((x) => <group key={x} position={[x, 0, 0.62]}>
      <B m={M.glass} p={[0, 1.9, 0]} s={[1.35, 2.1, 0.04]} />
      <B m={M.navyD} p={[0, 2.98, 0]} s={[1.45, 0.09, 0.07]} />
      <B m={M.navyD} p={[0, 0.82, 0]} s={[1.45, 0.09, 0.07]} />
      <B m={M.navyD} p={[0, 1.9, 0.01]} s={[0.05, 2.1, 0.05]} />
      <B m={M.navyD} p={[0, 1.9, 0.01]} s={[1.35, 0.05, 0.05]} />
    </group>)}
    {/* interior visible through glass: counter desks, chairs, plant, clock */}
    {[-2.2, -0.4, 1.4].map((x) => <group key={x} position={[x, 0.14, -1.55]}>
      <B m={M.wood} p={[0, 0.52, 0]} s={[1.5, 1.04, 0.55]} />
      <B m={M.navy} p={[0, 1.08, 0]} s={[1.6, 0.07, 0.65]} />
      <B m={M.black} p={[-0.35, 1.32, -0.1]} s={[0.44, 0.3, 0.03]} />
      <mesh geometry={plane} position={[-0.35, 1.32, -0.08]} scale={[0.4, 0.26, 1]} material={M.screen} />
      <B m={M.white} p={[0.35, 1.13, 0.12]} s={[0.4, 0.02, 0.3]} />
    </group>)}
    <Blob p={[-0.4, 0.16, -1.3]} s={[5.6, 1.0]} />
    {[-3.1, 2.9].map((x) => <group key={x} position={[x, 0.14, -0.5]}>
      <C m={M.red} p={[0, 0.28, 0]} s={[0.3, 0.56, 0.3]} />
      <mesh geometry={sph} material={M.green} position={[0, 0.95, 0]} scale={[0.42, 0.5, 0.42]} castShadow />
      <mesh geometry={sph} material={M.greenD} position={[0.22, 0.78, 0.1]} scale={0.28} castShadow />
    </group>)}
    <Board text="RENT DUE" sub="$900 • 6 DAYS" bg="#f4f6f8" fg="#c0392b" p={[2.6, 2.7, -2.42]} s={[1.25, 0.66]} />
    <group position={[-2.7, 3.15, -2.42]}>
      <C m={M.navyD} p={[0, 0, 0]} s={[0.3, 0.05, 0.3]} r={[Math.PI / 2, 0, 0]} />
      <C m={M.white} p={[0, 0, 0.03]} s={[0.27, 0.02, 0.27]} r={[Math.PI / 2, 0, 0]} />
      <B m={M.black} p={[0.06, 0.08, 0.05]} s={[0.025, 0.19, 0.01]} r={[0, 0, -0.6]} />
      <B m={M.black} p={[-0.07, 0.03, 0.05]} s={[0.025, 0.14, 0.01]} r={[0, 0, 1.2]} />
    </group>
    {/* ---- ATM right of doors + CCTV above it ---- */}
    <Atm f={f} p={[2.35, 0.09, 0.95]} />
    <Cctv f={f} p={[2.35, 2.95, 0.78]} />
    <Board text="CAMERA ON" bg="#c0392b" p={[2.35, 2.62, 0.86]} s={[0.95, 0.32]} />
    {/* queue rope posts in front of ATM */}
    {[-0.2, 1.35].map((x) => <group key={x} position={[x + 1.55, 0.09, 1.85]}>
      <C m={M.gold} p={[0, 0.42, 0]} s={[0.035, 0.84, 0.035]} />
      <mesh geometry={sph} material={M.gold} position={[0, 0.87, 0]} scale={0.06} />
      <C m={M.navyD} p={[0, 0.03, 0]} s={[0.17, 0.06, 0.17]} />
    </group>)}
    <B m={M.red} p={[2.12, 0.78, 1.85]} s={[1.55, 0.05, 0.05]} r={[0, 0, 0.04]} />
    {/* ---- street props ---- */}
    <Bike p={[-3.3, 0.09, 1.6]} ry={0.3} />
    <group position={[4.35, 0.09, 1.7]}>
      <C m={M.iron} p={[0, 1.6, 0]} s={[0.045, 3.2, 0.045]} />
      <B m={M.iron} p={[-0.32, 3.18, 0]} s={[0.7, 0.06, 0.06]} />
      <mesh geometry={sph} material={M.lampGlow} position={[-0.62, 3.1, 0]} scale={0.11} />
      <Blob p={[0, 0, 0]} s={[0.7, 0.7]} />
    </group>
    <group position={[-4.5, 0.09, 1.75]}>
      <C m={M.teal} p={[0, 0.42, 0]} s={[0.3, 0.84, 0.3]} />
      <C m={M.navyD} p={[0, 0.88, 0]} s={[0.33, 0.08, 0.33]} />
      <Blob p={[0, 0, 0]} s={[0.85, 0.85]} />
    </group>
    <Board text="NO PARKING" bg="#f4f6f8" fg="#c0392b" p={[-4.5, 1.7, 1.62]} s={[0.95, 0.42]} ry={0.15} />
    <C m={M.iron} p={[-4.5, 0.85, 1.58]} s={[0.03, 1.7, 0.03]} />
  </group>);
