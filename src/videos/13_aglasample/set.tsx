// SET - Agla Ep1: downtown town (city) + station/chai/dhaba boards + story props per shot.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon as toon} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {shotAt, SHOT_REAL} from '../../engine/core/clock';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20),
  sph = new THREE.SphereGeometry(1, 18, 12), plane = new THREE.PlaneGeometry(1, 1);
const M = {
  red: toon({color: '#c0392b'}, 1), yellow: toon({color: '#f2b234'}), teal: toon({color: '#2f6f73'}),
  wood: toon({color: '#8a5c33'}), woodDk: toon({color: '#5f3d22'}), black: toon({color: '#241f26'}),
  white: toon({color: '#f6f1e4'}), steel: toon({color: '#b8c0c8', emissive: '#22262c'}, 1.4),
  green: toon({color: '#3f9a5c'}), orange: toon({color: '#e67e22'}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}),
  steam: new THREE.MeshBasicMaterial({color: '#fff', transparent: true, opacity: 0.4, depthWrite: false}),
};
const B: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]}> =
  ({m, p, s, r}) => <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]}> =
  ({m, p, s, r}) => <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow />;
const texCache: Record<string, THREE.Texture> = {};
function signTex(text: string, bg: string, fg: string) {
  const key = text + bg; if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = 1024; c.height = 256;
  const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(14, 14, 996, 228);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = 150; g.font = `900 ${size}px Arial, sans-serif`;
  while (g.measureText(text).width > 940 && size > 40) { size -= 10; g.font = `900 ${size}px Arial, sans-serif`; }
  g.fillText(text, 512, 134);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; texCache[key] = t; return t;
}
const Sign: React.FC<{text: string; bg: string; fg?: string; p: [number, number, number]; s?: [number, number]}> =
  ({text, bg, fg = '#fff', p, s = [3.4, 0.85]}) => (
    <group position={p}>
      <B m={M.woodDk} p={[-s[0] / 2 + 0.15, -p[1] / 2 - 0.2, -0.06]} s={[0.09, p[1], 0.09]} />
      <B m={M.woodDk} p={[s[0] / 2 - 0.15, -p[1] / 2 - 0.2, -0.06]} s={[0.09, p[1], 0.09]} />
      <mesh geometry={plane} scale={[s[0], s[1], 1]}><meshBasicMaterial map={signTex(text, bg, fg)} /></mesh>
    </group>);
const Phone: React.FC<{f: number; label: string; col: string}> = ({f, label, col}) => {
  const bob = Math.sin(f / 9) * 0.05, shake = label.includes('MAA') ? Math.sin(f * 1.4) * 0.03 : 0;
  return (
    <group position={[0.92 + shake, 2.05 + bob, 11.15]} rotation={[0, 0.25, shake * 2]}>
      <B m={M.black} p={[0, 0, 0]} s={[0.62, 1.15, 0.07]} />
      <mesh geometry={plane} position={[0, 0, 0.045]} scale={[0.52, 1.02, 1]}>
        <meshBasicMaterial map={signTex(label, col, '#fff')} /></mesh>
    </group>);
};
const Bag: React.FC<{p: [number, number, number]}> = ({p}) => (
  <group position={p}>
    <mesh geometry={sph} material={M.teal} scale={[0.26, 0.33, 0.22]} position={[0, 0.4, 0]} castShadow />
    <B m={M.yellow} p={[0, 0.62, 0.24]} s={[0.4, 0.1, 0.06]} />
    <mesh geometry={plane} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 0]} scale={[0.85, 0.6, 1]} />
  </group>);
const ChaiStall: React.FC<{f: number}> = ({f}) => (
  <group position={[2.3, 0, 10.2]}>
    <B m={M.wood} p={[0, 0.55, 0]} s={[1.9, 1.1, 0.8]} />
    <B m={M.red} p={[0, 2.05, 0]} s={[2.3, 0.1, 1.3]} r={[0.18, 0, 0]} />
    {[-0.95, 0.95].map((x) => <B key={x} m={M.woodDk} p={[x, 1.0, 0.45]} s={[0.08, 2.0, 0.08]} />)}
    <C m={M.steel} p={[-0.45, 1.28, 0.1]} s={[0.24, 0.36, 0.24]} />
    {[0, 1, 2].map((i) => <mesh key={i} geometry={sph} material={M.steam}
      position={[-0.45 + Math.sin(f / 7 + i * 2) * 0.08, 1.6 + ((f / 22 + i * 0.33) % 1) * 0.55, 0.1]} scale={0.09 + i * 0.03} />)}
    {[0.25, 0.55, 0.85].map((x) => <C key={x} m={M.white} p={[x, 1.16, 0.25]} s={[0.07, 0.12, 0.07]} />)}
  </group>);
const Dhaba: React.FC = () => (
  <group position={[2.35, 0, 10.2]}>
    <B m={M.orange} p={[0, 0.55, 0]} s={[2.0, 1.1, 0.85]} />
    <B m={M.teal} p={[0, 2.1, 0]} s={[2.4, 0.1, 1.35]} r={[0.16, 0, 0]} />
    {[-1.0, 1.0].map((x) => <B key={x} m={M.woodDk} p={[x, 1.05, 0.48]} s={[0.08, 2.1, 0.08]} />)}
    {[0, 1, 2, 3, 4, 5].map((i) => <C key={i} m={M.steel} p={[-0.55, 1.16 + i * 0.055, 0.22]} s={[0.3, 0.045, 0.3]} />)}
    <C m={M.steel} p={[0.5, 1.3, 0]} s={[0.34, 0.4, 0.34]} />
  </group>);
const Bench: React.FC = () => (
  <group position={[0.1, 0, 10.4]}>
    {[0.45, 0.75, 1.0].map((y) => <B key={y} m={M.wood} p={[0, y, y > 0.5 ? -0.22 : 0]} s={[2.6, 0.09, 0.42]} />)}
    {[-1.1, 1.1].map((x) => <B key={x} m={M.black} p={[x, 0.24, 0]} s={[0.09, 0.48, 0.5]} />)}
  </group>);
const Bus: React.FC<{f: number}> = ({f}) => {
  const t0 = 0, u = Math.min(1, Math.max(0, (f - t0) / 75));
  const x = -4 + u * 13;
  return (
    <group position={[x, 0, 8.2]}>
      <B m={M.green} p={[0, 1.15, 0]} s={[4.4, 1.9, 1.2]} />
      <B m={M.yellow} p={[0, 1.75, 0.62]} s={[4.0, 0.55, 0.04]} />
      {[-1.5, 1.5].map((wx) => <C key={wx} m={M.black} p={[wx, 0.38, 0.55]} s={[0.38, 0.16, 0.38]} r={[Math.PI / 2, 0, 0]} />)}
      <mesh geometry={plane} position={[0, 2.35, 0.62]} scale={[1.8, 0.45, 1]}>
        <meshBasicMaterial map={signTex('LAST BUS', '#1a5c2e', '#fff')} /></mesh>
    </group>);
};
const Paper: React.FC<{f: number}> = ({f}) => {
  const t0 = 0, u = Math.min(1, Math.max(0, (f - t0) / 80));
  return <mesh geometry={plane} position={[-0.4 + u * 3.4, 1.5 + Math.sin(u * 9) * 0.45 - u * 0.8, 11.0]}
    rotation={[u * 7, u * 5, u * 9]} scale={[0.42, 0.55, 1]}>
    <meshBasicMaterial map={signTex('ADDRESS?', '#f6f1e4', '#c0392b')} side={THREE.DoubleSide} /></mesh>;
};
const Notes: React.FC<{f: number}> = ({f}) => (
  <group position={[1.8, 1.8 + Math.sin(f / 8) * 0.06, 11.1]} rotation={[0, -0.2, Math.sin(f / 11) * 0.12]}>
    <mesh geometry={plane} scale={[1.15, 0.58, 1]}><meshBasicMaterial map={signTex('₹500', '#2e7d32', '#fff')} /></mesh>
  </group>);
// V2 props (Pranay: plate dikhi nahi): big visible plate in Rohan's hands + bucket/sink + stacked plates.
const Plate: React.FC<{p: [number, number, number]; r?: [number, number, number]; s?: number}> = ({p, r = [1.15, 0, 0], s = 1}) => (
  <group position={p} rotation={r} scale={s}>
    <C m={M.steel} p={[0, 0, 0]} s={[0.44, 0.05, 0.44]} />
    <C m={M.white} p={[0, 0.035, 0]} s={[0.33, 0.03, 0.33]} />
    <C m={M.steel} p={[0, 0.055, 0]} s={[0.2, 0.02, 0.2]} />
  </group>);
const WashStation: React.FC<{f: number; sc: string}> = ({f, sc}) => {
  const starts: any = {hook: 0, wash: 108, sharma: 202, shrug: 283, shock: 364};
  const lf = f - (starts[sc] ?? 0);
  // plate in hands: scrub wiggle in wash/shrug; slips + caught in shock
  let px = -0.38 + Math.sin(f / 4) * 0.07, py = 0.72 + Math.cos(f / 5) * 0.04, rz = Math.sin(f / 6) * 0.18, rx = 1.15;
  if (sc === 'shock') {
    if (lf < 16) { const u = lf / 16; py = 0.72 - u * u * 0.47; px = -0.38 + u * 0.3; rz = u * 2.4; rx = 1.15 + u * 1.2; }
    else if (lf < 30) { const u = (lf - 16) / 14; py = 0.25 + u * 0.43; px = -0.08 - u * 0.3; rz = 2.4 - u * 2.4; rx = 2.35 - u * 1.2; }
    else { px = -0.38; py = 0.7; rz = 0; rx = 1.15; }
  }
  if (sc === 'shrug') { py = 0.66; }
  return (<>
    {/* bucket / sink with water + foam, front-left of Rohan */}
    <C m={M.teal} p={[-1.15, 0.3, 11.3]} s={[0.4, 0.6, 0.4]} />
    <C m={M.steel} p={[-1.15, 0.61, 11.3]} s={[0.42, 0.05, 0.42]} />
    {[0, 1, 2, 3].map((i) => <mesh key={i} geometry={sph} material={M.white}
      position={[-1.32 + i * 0.14, 0.67 + Math.sin(f / 6 + i * 2) * 0.03, 11.3]} scale={0.09} />)}
    {/* stacked plates front-right */}
    {[0, 1, 2, 3, 4].map((i) => <Plate key={i} p={[0.48, 0.1 + i * 0.08, 11.35]} r={[0, 0, 0]} s={0.72} />)}
    {/* THE plate in Rohan's hands, big and centre-frame */}
    <Plate p={[px, py, 11.62]} r={[rx, 0, rz]} s={0.62} />
    {/* sponge scrubbing on the plate */}
    {sc !== 'shock' && <B m={M.yellow} p={[px + Math.sin(f / 3) * 0.22, py + 0.14, 11.85]} s={[0.2, 0.12, 0.08]} r={[0, 0, Math.sin(f / 3) * 0.4]} />}
    {/* soap bubbles */}
    {[0, 1, 2].map((i) => <mesh key={'b' + i} geometry={sph} material={M.steam}
      position={[px - 0.25 + i * 0.25, py + 0.3 + ((f / 18 + i * 0.33) % 1) * 0.35, 11.8]} scale={0.07 + i * 0.02} />)}
  </>);
};
export const SetBefore: React.FC<P> = ({st, tod, f}) => {
  const sc = shotAt(f).name;
  return (<>
    <Town tod={tod} /><StreetClock hours={st.clock} />
    {(sc === 'wash' || sc === 'shrug' || sc === 'shock') && <WashStation f={f} sc={sc} />}
    <Dhaba /><Sign text="SHARMA DHABA" bg="#e67e22" p={[2.35, 2.8, 10.1]} s={[2.8, 0.6]} />
    {(sc === 'hook' || sc === 'hook') && <Sign text="MOTION FIX!" bg="#c0392b" p={[-2.2, 3.0, 9.4]} s={[3.0, 0.8]} />}
    {sc === 'hook' && <Phone f={f} label="3%" col="#c0392b" />}
    {(sc === 'hook' || sc === 'hook') && <Sign text="KHANA + KONA" bg="#2e7d32" p={[-2.2, 3.0, 9.4]} s={[3.2, 0.8]} />}
    {(sc === 'hook' || sc === 'hook') && <Sign text="INTERVIEW 9 BAJE" bg="#1a3a6b" p={[-2.2, 3.0, 9.4]} s={[3.4, 0.8]} />}
    <Bag p={[-1.25, 0, 11.1]} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;
