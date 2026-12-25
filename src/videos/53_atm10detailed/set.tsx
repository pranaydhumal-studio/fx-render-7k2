// SET - PlotVote Part 10 DETAILED remake (Pranay 25 Dec: flat-box ATM/parcel rejected).
// Physical bank kit (detailed ATM/CCTV/facade/interior) + detailed Christmas
// overlay: parcel tape+label, miniature ATM screen/keypad/card+cash slots/red
// button/receipt, readable gold cards, tree/gifts/wreath/lights.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon as toon} from '../../engine/look/look';
import {BankSet} from '../../engine/kits/bank/bank';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
type P3 = [number, number, number];
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20),
  cone = new THREE.CylinderGeometry(0.02, 1, 1, 20), sph = new THREE.SphereGeometry(1, 18, 12),
  plane = new THREE.PlaneGeometry(1, 1), torus = new THREE.TorusGeometry(1, 0.14, 10, 32);
const M = {
  navy: toon({color: '#16283f'}), navyD: toon({color: '#0e1b2c'}), teal: toon({color: '#0f766e'}),
  steel: toon({color: '#aeb8c0'}, 1.2), steelD: toon({color: '#5b6672'}), black: toon({color: '#181c22'}),
  white: toon({color: '#f4f6f8'}), cream: toon({color: '#efe3c2'}), red: toon({color: '#c62828'}),
  green: toon({color: '#1e7a46'}), greenD: toon({color: '#14532d'}), gold: toon({color: '#e9b64a', emissive: '#5a3d05'}, 1.4),
  goldD: toon({color: '#b8860b'}), bill: toon({color: '#7fb069'}), card: toon({color: '#8a5a33'}),
  cardD: toon({color: '#6f4525'}), tape: toon({color: '#d9c9a3'}), woodD: toon({color: '#5f3d22'}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}),
  snow: toon({color: '#eef3f8'}),
};
const B: React.FC<{m: THREE.Material; p: P3; s: P3; r?: P3}> = ({m, p, s, r}) =>
  <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: P3; s: P3; r?: P3}> = ({m, p, s, r}) =>
  <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow />;
const texCache: Record<string, THREE.Texture> = {};
function signTex(text: string, bg: string, fg: string, sub?: string) {
  const key = text + bg + (sub ?? ''); if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const g = c.getContext('2d')!; g.fillStyle = bg; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = fg; g.lineWidth = 16; g.strokeRect(20, 20, 984, 472);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  let size = sub ? 210 : 260; g.font = `900 ${size}px Arial, sans-serif`;
  while (g.measureText(text).width > 930 && size > 40) { size -= 10; g.font = `900 ${size}px Arial, sans-serif`; }
  g.fillText(text, 512, sub ? 190 : 262);
  if (sub) { g.font = '800 104px Arial, sans-serif'; g.fillText(sub, 512, 385); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; texCache[key] = t; return t;
}
const Board: React.FC<{text: string; sub?: string; bg: string; fg?: string; p: P3; s: [number, number]; r?: P3}> =
  ({text, sub, bg, fg = '#fff', p, s, r}) => (
    <group position={p} rotation={r}>
      <B m={M.navyD} p={[0, 0, -0.02]} s={[s[0] + 0.03, s[1] + 0.03, 0.025]} />
      <mesh geometry={plane} position={[0, 0, 0.002]} scale={[s[0], s[1], 1]}>
        <meshBasicMaterial map={signTex(text, bg, fg, sub)} /></mesh>
    </group>);
const GoldCard: React.FC<{name: string; p: P3; r?: P3}> = ({name, p, r}) => (
  <group position={p} rotation={r} scale={0.68}>
    <B m={M.gold} p={[0, 0, 0]} s={[0.62, 0.4, 0.03]} />
    <B m={M.goldD} p={[0, -0.17, 0.017]} s={[0.62, 0.05, 0.005]} />
    <B m={M.cream} p={[-0.2, 0.08, 0.017]} s={[0.13, 0.1, 0.005]} />
    <B m={M.goldD} p={[-0.2, 0.08, 0.021]} s={[0.13, 0.018, 0.003]} />
    <B m={M.goldD} p={[-0.2, 0.08, 0.021]} s={[0.018, 0.1, 0.003]} />
    <Board text={name} bg="#e9b64a" fg="#4a3208" p={[0.08, 0.09, 0.018]} s={[0.38, 0.15]} />
    {[-0.22, -0.08, 0.06, 0.2].map((x) => <B key={x} m={M.navyD} p={[x, -0.07, 0.018]} s={[0.09, 0.035, 0.005]} />)}
  </group>);
const TinyAtm: React.FC<{f: number}> = ({f}) => {
  const dark = f >= 985, blink = Math.floor(f / 12) % 2 === 0;
  const screen = new THREE.MeshBasicMaterial({color: dark ? new THREE.Color(0.08, 0.1, 0.12) : new THREE.Color(0.35, 1.5, 1.35)});
  return (
    <group position={[0.55, 0.62, 11.95]}>
      <B m={M.steelD} p={[0, 0.03, 0]} s={[0.62, 0.06, 0.42]} />
      <B m={M.navy} p={[0, 0.42, 0]} s={[0.56, 0.74, 0.38]} />
      <B m={M.teal} p={[0, 0.82, 0]} s={[0.62, 0.07, 0.44]} />
      <Board text="ATM" bg="#0f766e" p={[0, 0.7, 0.2]} s={[0.4, 0.13]} />
      <B m={M.black} p={[-0.1, 0.5, 0.195]} s={[0.34, 0.26, 0.02]} />
      <mesh geometry={plane} position={[-0.1, 0.5, 0.208]} scale={[0.3, 0.22, 1]} material={screen} />
      {!dark && <Board text="$100" bg="#0b3b36" fg="#7CFC9A" p={[-0.1, 0.5, 0.212]} s={[0.26, 0.13]} />}
      <B m={M.black} p={[0.18, 0.58, 0.195]} s={[0.14, 0.025, 0.02]} />
      <B m={M.green} p={[0.18, 0.63, 0.2]} s={[0.11, 0.08, 0.01]} />
      <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: !dark && blink ? new THREE.Color(0.3, 1.9, 0.6) : new THREE.Color(0.1, 0.3, 0.15)})}
        position={[0.18, 0.52, 0.2]} scale={0.02} />
      <B m={M.steelD} p={[-0.1, 0.27, 0.195]} s={[0.3, 0.17, 0.02]} />
      {[0, 1, 2].map((i) => [0, 1, 2, 3].map((j) => (
        <B key={i + '-' + j} m={j === 3 && i === 2 ? M.red : M.white}
          p={[-0.19 + i * 0.09, 0.325 - j * 0.037, 0.21]} s={[0.06, 0.026, 0.012]} />)))}
      <C m={dark ? M.steelD : M.red} p={[0.18, 0.3, 0.21]} s={[0.055, 0.04, 0.055]} r={[Math.PI / 2, 0, 0]} />
      <C m={M.steel} p={[0.18, 0.3, 0.195]} s={[0.07, 0.02, 0.07]} r={[Math.PI / 2, 0, 0]} />
      <B m={M.black} p={[0.18, 0.42, 0.195]} s={[0.14, 0.02, 0.02]} />
      <B m={M.white} p={[0.18, 0.36, 0.21]} s={[0.1, 0.1, 0.006]} r={[0.25, 0, 0]} />
      <B m={M.black} p={[0, 0.13, 0.195]} s={[0.44, 0.06, 0.025]} />
      <group position={[0, 0.1, 0.26]} rotation={[0.55, 0, 0]}>
        <B m={M.bill} p={[0, 0, 0]} s={[0.34, 0.015, 0.16]} />
        <Board text="$100" bg="#7fb069" fg="#14532d" p={[0, 0.012, 0]} s={[0.24, 0.1]} r={[-Math.PI / 2, 0, 0]} />
      </group>
      {[-0.3, 0.3].map((x) => <B key={x} m={M.teal} p={[x, 0.42, 0.08]} s={[0.02, 0.7, 0.02]} />)}
    </group>);
};
const Parcel: React.FC = () => (
  <group position={[0.55, 0.09, 11.95]}>
    <mesh geometry={plane} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.1]} scale={[1.15, 0.85, 1]} />
    <B m={M.card} p={[0, 0.26, 0]} s={[0.85, 0.52, 0.62]} />
    <B m={M.cardD} p={[0, 0.53, 0]} s={[0.87, 0.03, 0.64]} />
    <B m={M.cardD} p={[0, 0.26, 0.315]} s={[0.85, 0.04, 0.01]} />
    <B m={M.tape} p={[0, 0.545, 0]} s={[0.16, 0.012, 0.64]} />
    <B m={M.tape} p={[0, 0.26, 0.318]} s={[0.16, 0.52, 0.012]} />
    <B m={M.red} p={[0, 0.545, 0]} s={[0.87, 0.014, 0.1]} />
    <Board text="MILO" sub="FRAGILE" bg="#f4f6f8" fg="#16283f" p={[-0.22, 0.32, 0.32]} s={[0.34, 0.2]} />
    <Board text="25 DEC" bg="#c62828" p={[0.26, 0.14, 0.32]} s={[0.3, 0.13]} />
    {[-0.3, 0.3].map((x) => <B key={x} m={M.cardD} p={[x, 0.05, 0.32]} s={[0.1, 0.06, 0.01]} />)}
  </group>);
const Tree: React.FC = () => (
  <group position={[-2.05, 0.09, 11.25]}>
    <mesh geometry={plane} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[1.9, 1.2, 1]} />
    <C m={M.woodD} p={[0, 0.22, 0]} s={[0.13, 0.45, 0.13]} />
    <C m={M.red} p={[0, 0.12, 0]} s={[0.34, 0.24, 0.34]} />
    {[0, 1, 2, 3].map((i) => (
      <mesh key={i} geometry={cone} material={i % 2 ? M.green : M.greenD}
        position={[0, 0.95 + i * 0.52, 0]} scale={[0.95 - i * 0.19, 1.05, 0.95 - i * 0.19]} castShadow />))}
    {[0, 1, 2].map((i) => (
      <mesh key={'g' + i} geometry={torus} material={M.gold} rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0.75 + i * 0.55, 0]} scale={0.72 - i * 0.17} />))}
    {[[0.55, 0.8, 0.5], [-0.5, 1.1, 0.45], [0.42, 1.45, 0.4], [-0.35, 1.8, 0.32], [0.25, 2.1, 0.26], [-0.15, 2.35, 0.2]].map((p, i) => (
      <mesh key={i} geometry={sph}
        material={new THREE.MeshBasicMaterial({color: new THREE.Color(...([[2, 0.3, 0.3], [2, 1.6, 0.2], [0.4, 0.8, 2]][i % 3]))})}
        position={p as P3} scale={0.075} />))}
    <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.8, 0.4)})}
      position={[0, 2.78, 0]} scale={0.14} />
    <group position={[0.85, 0, 0.45]}>
      <B m={M.red} p={[0, 0.2, 0]} s={[0.42, 0.4, 0.42]} />
      <B m={M.gold} p={[0, 0.2, 0.215]} s={[0.09, 0.42, 0.01]} />
      <B m={M.gold} p={[0, 0.41, 0]} s={[0.44, 0.02, 0.09]} />
      <Board text="MILO" bg="#f4f6f8" fg="#c62828" p={[0.12, 0.28, 0.22]} s={[0.2, 0.1]} />
    </group>
    <group position={[-0.8, 0, 0.5]}>
      <B m={M.teal} p={[0, 0.16, 0]} s={[0.36, 0.32, 0.36]} />
      <B m={M.white} p={[0, 0.16, 0.185]} s={[0.08, 0.34, 0.01]} />
      <B m={M.white} p={[0, 0.33, 0]} s={[0.38, 0.02, 0.08]} />
    </group>
  </group>);
const Xmas: React.FC<{f: number}> = ({f}) => (
  <group>
    <Tree /><Parcel /><TinyAtm f={f} />
    <GoldCard name="MILO" p={[0.02, 0.88, 11.82]} r={[-0.1, 0.35, 0.08]} />
    <GoldCard name="GUARD" p={[1.08, 0.88, 11.82]} r={[-0.1, -0.35, -0.08]} />
    <Board text="DEBT" sub="ERASED" bg="#f4f6f8" fg="#14532d" p={[1.55, 0.42, 12.2]} s={[0.42, 0.3]} r={[-0.15, -0.3, 0]} />
    <group position={[-1.75, 2.35, 10.95]}>
      <mesh geometry={torus} material={M.greenD} scale={0.34} castShadow />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <mesh key={i} geometry={sph} material={M.red}
          position={[Math.cos(i * 1.05) * 0.34, Math.sin(i * 1.05) * 0.34, 0.06]} scale={0.045} />))}
      <B m={M.red} p={[0, -0.4, 0.05]} s={[0.16, 0.09, 0.03]} />
    </group>
    {Array.from({length: 17}, (_, i) => (
      <mesh key={i} geometry={sph}
        material={new THREE.MeshBasicMaterial({color: new THREE.Color(...([[2, 0.3, 0.3], [0.3, 1.8, 0.5], [2, 1.6, 0.2], [0.4, 0.8, 2]][i % 4]))})}
        position={[-3.2 + i * 0.4, 2.95 - Math.sin(i / 16 * Math.PI) * 0.2, 11.05]} scale={0.05} />))}
    {[[-1.6, 12.35, 1.6, 0.5], [2.9, 12.3, 1.8, 0.55], [-3.6, 12.2, 1.4, 0.45]].map(([x, z, w, d], i) => (
      <mesh key={i} geometry={plane} material={M.snow} rotation={[-Math.PI / 2, 0, 0]}
        position={[x, 0.098, z]} scale={[w, d, 1]} receiveShadow />))}
  </group>);
export const SetBefore: React.FC<P> = ({f}) => (<>
  <group position={[0, 0, 10.2]}><BankSet f={f} /></group>
  <Xmas f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
