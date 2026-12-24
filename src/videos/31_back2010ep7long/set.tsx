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
  const bob = Math.sin(f / 9) * 0.05, shake = label.includes('2026') ? Math.sin(f * 1.4) * 0.03 : 0;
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
  const t0 = SHOT_REAL.paper * 30, u = Math.min(1, Math.max(0, (f - t0) / 75));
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
  const t0 = SHOT_REAL.paper * 30, u = Math.min(1, Math.max(0, (f - t0) / 80));
  return <mesh geometry={plane} position={[-0.4 + u * 3.4, 1.5 + Math.sin(u * 9) * 0.45 - u * 0.8, 11.0]}
    rotation={[u * 7, u * 5, u * 9]} scale={[0.42, 0.55, 1]}>
    <meshBasicMaterial map={signTex('ADDRESS?', '#f6f1e4', '#c0392b')} side={THREE.DoubleSide} /></mesh>;
};
const Notes: React.FC<{f: number}> = ({f}) => (
  <group position={[1.8, 1.8 + Math.sin(f / 8) * 0.06, 11.1]} rotation={[0, -0.2, Math.sin(f / 11) * 0.12]}>
    <mesh geometry={plane} scale={[1.15, 0.58, 1]}><meshBasicMaterial map={signTex('₹500', '#2e7d32', '#fff')} /></mesh>
  </group>);
const PROP: Record<string,string> = {"s000": "dukaan", "s001": "notes", "s002": "notes", "s003": "", "s004": "board", "s005": "", "s006": "briefcase", "s007": "gupta", "s008": "gupta", "s009": "board", "s010": "notes", "s011": "notes", "s012": "board", "s013": "dukaan", "s014": "chai", "s015": "chai", "s016": "board", "s017": "cycle", "s018": "chai", "s019": "", "s020": "calendar", "s021": "notes", "s022": "briefcase", "s023": "", "s024": "notes", "s025": "notes", "s026": "", "s027": "dukaan", "s028": "", "s029": "phone", "s030": "phone", "s031": "std", "s032": "chai", "s033": "", "s034": "dukaan", "s035": "chai", "s036": "chai", "s037": "phone", "s038": "phone", "s039": "tv", "s040": "tv", "s041": "notes", "s042": "", "s043": "poster", "s044": "poster", "s045": "poster", "s046": "", "s047": "board", "s048": "board", "s049": "phone", "s050": "phone", "s051": "", "s052": "chai", "s053": "notes", "s054": "cycle", "s055": "cycle", "s056": "chai", "s057": "cycle", "s058": "calendar", "s059": "calendar", "s060": "", "s061": "phone", "s062": "chai", "s063": "notes", "s064": "notes", "s065": "notes", "s066": "calendar", "s067": "calendar", "s068": "", "s069": "notes", "s070": "notes", "s071": "notes", "s072": "notes", "s073": "briefcase", "s074": "briefcase", "s075": "", "s076": "", "s077": "briefcase", "s078": "notes", "s079": "", "s080": "briefcase", "s081": "notes", "s082": "gupta", "s083": "notes", "s084": "", "s085": "board", "s086": "", "s087": "phone", "s088": "dukaan", "s089": "", "s090": "briefcase", "s091": "notes", "s092": "calendar", "s093": "calendar", "s094": "board", "s095": "briefcase", "s096": "", "s097": "gupta", "s098": "gupta", "s099": "board", "s100": "", "s101": "briefcase", "s102": "briefcase", "s103": "calendar", "s104": "board", "s105": "", "s106": "notes", "s107": "briefcase", "s108": "", "s109": "notes", "s110": "", "s111": "notes", "s112": "gupta", "s113": "dukaan", "s114": "dukaan", "s115": "dukaan", "s116": "board", "s117": "cycle", "s118": "dukaan", "s119": "dukaan", "s120": "briefcase", "s121": "notes", "s122": "notes", "s123": "notes", "s124": "", "s125": "dukaan", "s126": "notes", "s127": "briefcase", "s128": "notes", "s129": "notes", "s130": "dukaan", "s131": "", "s132": "notes", "s133": "notes", "s134": "board", "s135": "gupta", "s136": "briefcase", "s137": "", "s138": "notes", "s139": "", "s140": "gupta", "s141": "", "s142": "", "s143": "tv", "s144": "board", "s145": "", "s146": "", "s147": "", "s148": "gupta", "s149": "dukaan", "s150": "briefcase", "s151": "dukaan", "s152": "dukaan", "s153": "board", "s154": "cycle", "s155": "gupta", "s156": "", "s157": "board", "s158": "vote"};
export const SetBefore: React.FC<P> = ({st, tod, f}) => {
  const sc = shotAt(f).name;
  return (<>
    <Town tod={tod} /><StreetClock hours={st.clock} />
    <Sign text="PAPA KIRANA DUKAAN" bg="#c0392b" p={[-1.6, 3.05, 9.4]} s={[4.2, 0.8]} />
    <Sign text="STD PCO" bg="#1a5c2e" p={[2.6, 2.7, 9.6]} s={[1.9, 0.6]} />
    <ChaiStall f={f} />
    <Sign text="CHAI Rs5" bg="#e67e22" p={[2.3, 2.75, 10.1]} s={[2.0, 0.55]} />
    {PROP[sc] === 'phone' && <Phone f={f} label="NOKIA" col="#1a5c2e" />}
    {PROP[sc] === 'notes' && <Notes f={f} />}
    {PROP[sc] === 'briefcase' && <Sign text="Rs 1,00,000" bg="#5b3a1a" p={[1.7, 1.15, 10.6]} s={[1.9, 0.55]} />}
    {PROP[sc] === 'board' && <Sign text="GUPTA PAPA COUNTER" bg="#c0392b" p={[0.1, 3.6, 9.2]} s={[4.6, 0.7]} />}
    {PROP[sc] === 'gupta' && <Sign text="GUPTA KIRANA" bg="#1a3a6b" p={[2.9, 3.3, 9.4]} s={[2.6, 0.65]} />}
    {PROP[sc] === 'std' && <Sign text="STD PCO 1 MIN FREE" bg="#1a5c2e" p={[-2.7, 2.2, 9.8]} s={[2.8, 0.6]} />}
    {PROP[sc] === 'chai' && <Sign text="CHAI Rs5" bg="#e67e22" p={[2.3, 3.35, 10.1]} s={[2.0, 0.55]} />}
    {PROP[sc] === 'tv' && <Sign text="CHRISTMAS 2010" bg="#26324e" p={[-2.8, 2.9, 9.6]} s={[2.4, 0.6]} />}
    {PROP[sc] === 'poster' && <Sign text="CRICKET 2010" bg="#6c3483" p={[-2.8, 2.9, 9.6]} s={[2.4, 0.6]} />}
    {PROP[sc] === 'calendar' && <Sign text="2010" bg="#f6f1e4" fg="#c0392b" p={[-2.8, 2.9, 9.6]} s={[1.6, 0.8]} />}
    <group position={[-2.2, 0, 10.6]}>
      {[-0.45, 0.45].map((x) => <C key={x} m={M.black} p={[x, 0.42, 0]} s={[0.42, 0.07, 0.42]} r={[Math.PI / 2, 0, 0]} />)}
      <B m={M.teal} p={[0, 0.72, 0]} s={[1.05, 0.07, 0.07]} r={[0, 0, 0.18]} />
      <B m={M.woodDk} p={[-0.35, 0.98, 0]} s={[0.34, 0.08, 0.2]} />
    </group>
  </>);
};
export const SetAfter: React.FC<P> = () => null;
