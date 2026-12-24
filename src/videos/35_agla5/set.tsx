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
    <group position={[0.28 + shake, 1.35 + bob, 11.9]} scale={0.6} rotation={[0, 0.25, shake * 2]}>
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
  const starts: any = {"run": 0, "chance": 102, "auto": 206, "voteremind": 318, "run2": 397, "dhaba": 498, "chotufile": 600, "shock": 701, "cliff": 815, "vote": 936};
  const lf = f - (starts[sc] ?? 0);
  // plate in hands: scrub wiggle in wash/shrug; slips + caught in shock
  let px = -0.38 + Math.sin(f / 4) * 0.07, py = 0.72 + Math.cos(f / 5) * 0.04, rz = Math.sin(f / 6) * 0.18, rx = 1.15;
  if (sc === 'never') {
    if (lf < 16) { const u = lf / 16; py = 0.72 - u * u * 0.47; px = -0.38 + u * 0.3; rz = u * 2.4; rx = 1.15 + u * 1.2; }
    else if (lf < 30) { const u = (lf - 16) / 14; py = 0.25 + u * 0.43; px = -0.08 - u * 0.3; rz = 2.4 - u * 2.4; rx = 2.35 - u * 1.2; }
    else { px = -0.38; py = 0.7; rz = 0; rx = 1.15; }
  }
  
  return (<>
    {/* bucket / sink with water + foam, front-left of Rohan */}
    <C m={M.teal} p={[-1.28, 0.28, 11.55]} s={[0.34, 0.56, 0.34]} />
    <C m={M.steel} p={[-1.28, 0.58, 11.55]} s={[0.36, 0.05, 0.36]} />
    {[0, 1, 2, 3].map((i) => <mesh key={i} geometry={sph} material={M.white}
      position={[-1.42 + i * 0.11, 0.63 + Math.sin(f / 6 + i * 2) * 0.03, 11.55]} scale={0.09} />)}
    {/* stacked plates front-right */}
    {[0, 1, 2, 3, 4].map((i) => <Plate key={i} p={[0.98, 0.97 + i * 0.05, 10.68]} r={[0, 0, 0]} s={0.4} />)}
    {/* THE plate in Rohan's hands, big and centre-frame */}
    {/* FIX 23Dec: plate held at waist in both hands (push pose), sponge ON plate; wash only, no floating */}
    {sc === 'wash' && (<>
      <Plate p={[-0.38, 0.64, 11.74]} r={[0.95, 0, Math.sin(f / 6) * 0.04]} s={0.34} />
      <B m={M.yellow} p={[-0.38 + Math.sin(f / 3) * 0.1, 0.71, 11.84]} s={[0.13, 0.06, 0.09]} r={[0, 0, Math.sin(f / 3) * 0.3]} />
      {[0, 1, 2].map((i) => <mesh key={'b' + i} geometry={sph} material={M.steam}
        position={[-0.58 + i * 0.2, 0.78 + ((f / 18 + i * 0.33) % 1) * 0.12, 11.82]} scale={0.045 + i * 0.012} />)}
    </>)}
  </>);
};

// V4: proper 3D dhaba kitchen interior (Pranay rejected flat 2D + road scene)
const tileM = toon({color:'#7fb5a8'}), tileDk = toon({color:'#4e7d74'}), cream = toon({color:'#e8dcc0'}),
  floorM = toon({color:'#6b5a4a'}), counterM = toon({color:'#c8b490', emissive:'#1c1f24'},1.3);
const Kitchen: React.FC<{f:number}> = ({f}) => (<>
  {/* floor + back tiled wall + side walls (real room, camera inside) */}
  <B m={floorM} p={[0,-0.06,11.5]} s={[9,0.12,7]} />
  <B m={cream} p={[0,2.2,9.55]} s={[9,4.4,0.18]} />
  {[-3,-2,-1,0,1,2,3].map(x=><B key={'tv'+x} m={tileDk} p={[x*1.05,1.15,9.66]} s={[0.035,2.3,0.03]} />)}
  {[0.35,0.85,1.35,1.85,2.3].map(y=><B key={'th'+y} m={tileDk} p={[0,y,9.66]} s={[7.4,0.035,0.03]} />)}
  <B m={tileM} p={[0,1.15,9.63]} s={[7.4,2.3,0.04]} />
  <B m={cream} p={[-3.4,2.2,11.5]} s={[0.18,4.4,4.2]} />
  <B m={cream} p={[3.4,2.2,11.5]} s={[0.18,4.4,4.2]} />
  {/* waist-height sink counter in front of Rohan, tap + water stream */}
  <B m={counterM} p={[-0.45,0.44,10.62]} s={[2.4,0.88,0.7]} />
  <B m={M.steel} p={[-0.45,0.9,10.62]} s={[2.5,0.07,0.8]} />
  <B m={M.black} p={[-0.45,0.93,10.62]} s={[1.15,0.05,0.5]} />
  <C m={M.steel} p={[-0.45,1.18,10.45]} s={[0.045,0.5,0.045]} />
  <C m={M.steel} p={[-0.45,1.42,10.58]} s={[0.04,0.34,0.04]} r={[Math.PI/2.4,0,0]} />
  <C m={toon({color:'#7ec8e8',emissive:'#1a3a4a'},1.2)} p={[-0.45,1.12,10.72]} s={[0.028,0.42,0.028]} />
  {/* shelf with steel utensils + hanging ladles on back wall */}
  <B m={M.wood} p={[0.9,2.55,9.78]} s={[3.4,0.09,0.42]} />
  {[-0.5,0.15,0.8,1.45,2.1].map((x,i)=><C key={'pot'+i} m={M.steel} p={[x,2.78,9.78]} s={[0.24-(i%2)*0.05,0.34,0.24-(i%2)*0.05]} />)}
  {[-1.9,-1.55,-1.2].map((x,i)=>(<group key={'lad'+i} position={[x,2.35,9.72]}>
    <C m={M.steel} p={[0,-0.22,0]} s={[0.025,0.45,0.025]} />
    <mesh geometry={sph} material={M.steel} position={[0,-0.5,0]} scale={[0.11,0.07,0.05]} /></group>))}
  {/* stove + big pot right, steam */}
  <B m={M.black} p={[2.15,0.45,10.35]} s={[1.15,0.9,0.95]} />
  <C m={M.steel} p={[2.15,1.12,10.35]} s={[0.42,0.42,0.42]} />
  {[0,1,2].map(i=><mesh key={'st'+i} geometry={sph} material={M.steam}
    position={[2.15+Math.sin(f/7+i*2)*0.1,1.5+((f/20+i*0.33)%1)*0.6,10.35]} scale={0.12+i*0.04} />)}
  {/* hanging bulb */}
  <C m={M.black} p={[0,3.6,11.3]} s={[0.02,0.9,0.02]} />
  <mesh geometry={sph} material={toon({color:'#ffd98a',emissive:'#8a5a00'},1.6)} position={[0,3.08,11.3]} scale={0.13} />
  {/* menu board on wall */}
  <mesh geometry={plane} position={[-2.35,2.95,9.68]} scale={[1.5,0.55,1]}>
    <meshBasicMaterial map={signTex('SHARMA DHABA','#e67e22','#fff')} /></mesh>
</>);
// FIX2 23Dec (Pranay: shirt dikh hi nahi rahi): recognisable shirt - canvas-drawn silhouette
// with collar, short sleeves, button placket + buttons, pocket, hem; held up by hands.
let _shirtTex: THREE.Texture | null = null;
function shirtTex() {
  if (_shirtTex) return _shirtTex;
  const c = document.createElement('canvas'); c.width = 640; c.height = 640;
  const g = c.getContext('2d')!;
  g.clearRect(0,0,640,640);
  const body = '#3f8fd2', dark = '#173a5e', light = '#bfe0f7';
  g.lineJoin = 'round';
  // shirt silhouette: sleeves + body in one path
  g.beginPath();
  g.moveTo(225,70);            // left collar
  g.lineTo(150,95);            // left shoulder
  g.lineTo(55,235);            // left sleeve outer
  g.lineTo(150,285);           // left sleeve hem inner
  g.lineTo(175,250);           // armpit
  g.lineTo(175,570);           // left side down
  g.lineTo(465,570);           // hem
  g.lineTo(465,250);           // right side up / armpit
  g.lineTo(490,285);           // right sleeve hem inner
  g.lineTo(585,235);           // right sleeve outer
  g.lineTo(490,95);            // right shoulder
  g.lineTo(415,70);            // right collar
  g.quadraticCurveTo(320,150,225,70); // neck curve
  g.closePath();
  g.fillStyle = body; g.fill();
  g.lineWidth = 16; g.strokeStyle = dark; g.stroke();
  // sleeve hem bands
  g.lineWidth = 10; g.strokeStyle = light;
  g.beginPath(); g.moveTo(78,222); g.lineTo(158,268); g.stroke();
  g.beginPath(); g.moveTo(562,222); g.lineTo(482,268); g.stroke();
  // collar: two triangles + band
  g.fillStyle = light; g.strokeStyle = dark; g.lineWidth = 9;
  g.beginPath(); g.moveTo(225,70); g.lineTo(320,175); g.lineTo(262,78); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(415,70); g.lineTo(320,175); g.lineTo(378,78); g.closePath(); g.fill(); g.stroke();
  // button placket
  g.strokeStyle = dark; g.lineWidth = 8;
  g.beginPath(); g.moveTo(320,175); g.lineTo(320,570); g.stroke();
  g.fillStyle = '#ffffff';
  [230,305,380,455,525].forEach(y=>{ g.beginPath(); g.arc(320,y,15,0,Math.PI*2); g.fill(); g.lineWidth=6; g.strokeStyle=dark; g.stroke(); });
  // chest pocket
  g.fillStyle = light; g.strokeStyle = dark; g.lineWidth = 8;
  g.beginPath(); g.rect(205,300,78,88); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(205,330); g.lineTo(283,330); g.stroke();
  // hem line
  g.strokeStyle = light; g.lineWidth = 10;
  g.beginPath(); g.moveTo(185,535); g.lineTo(455,535); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  _shirtTex = t; return t;
}
const Shirt: React.FC<{f:number; sc:string}> = ({f, sc}) => {
  // shirt scene: Chotu (x=1.35) holds it up first, then it moves to Rohan (x=-0.38) who holds it up.
  // other scenes: Rohan holds the small shirt up in front of his chest, hands at the shoulders.
  const starts: any = {};
  const lf = f - (starts[sc] ?? 0);
  let x = -0.02, y = 0.82;
  if (sc === 'never') {
    if (lf < 40) { x = 0.08; y = 0.86; }
    else if (lf < 65) { const u=(lf-40)/25, e=u*u*(3-2*u); x = 0.08 + (-0.05-0.08)*e; y = 0.86 + 0.0*e + Math.sin(u*Math.PI)*0.12; }
  }
  const sway = Math.sin(f/10)*0.03;
  return (
    <group position={[x, y, 11.82]} rotation={[0, -0.06, sway]}>
      <mesh geometry={plane} scale={[0.68, 0.68, 1]}>
        <meshBasicMaterial map={shirtTex()} transparent alphaTest={0.08} side={THREE.DoubleSide} />
      </mesh>
    </group>);
};
const FileProp: React.FC = () => (
  <group position={[0.18, 0.55, 11.85]} scale={0.78} rotation={[0, -0.15, 0.05]}>
    <B m={M.yellow} p={[0, 0, 0]} s={[0.44, 0.58, 0.06]} />
    <B m={M.white} p={[0.03, 0.06, 0.045]} s={[0.42, 0.56, 0.02]} />
    <mesh geometry={plane} position={[0.03, 0.18, 0.06]} scale={[0.4, 0.14, 1]}>
      <meshBasicMaterial map={signTex('DOCUMENTS', '#c0392b', '#fff')} /></mesh>
    <B m={M.black} p={[0.03, -0.05, 0.06]} s={[0.3, 0.03, 0.01]} />
    <B m={M.black} p={[0.03, -0.16, 0.06]} s={[0.3, 0.03, 0.01]} />
  </group>);
const Ticket: React.FC = () => (
  <group position={[0.0, 0.68, 11.85]} rotation={[0, -0.1, -0.08]}>
    <mesh geometry={plane} scale={[0.54, 0.26, 1]}>
      <meshBasicMaterial map={signTex('BUS TICKET \u20B930', '#1a3a6b', '#fff')} side={THREE.DoubleSide} /></mesh>
  </group>);
export const SetBefore: React.FC<P> = ({f}) => {
  const sc = shotAt(f).name;
  const sign = sc === 'run' ? '20 MINUTE BACHE!' : sc === 'chance' ? '9:20 LAST CHANCE' :
    sc === 'auto' ? 'AUTO \u20B9150?' : sc === 'voteremind' ? 'VOTE YAAD HAI?' :
    sc === 'run2' ? '2 KM BAAKI!' : sc === 'dhaba' ? 'DOCUMENTS KAHAAN?' :
    sc === 'chotufile' ? 'CHOTU FILE LE GAYA!' : sc === 'cliff' ? '9:18! LATE?' : null;
  return (<>
    <Kitchen f={f} />
    <WashStation f={f} sc={sc} />
    <Bag p={[-2.15, 0, 10.6]} />
    {sign && <mesh geometry={plane} position={[0.15, 3.0, 9.68]} scale={[1.7, 0.54, 1]}>
      <meshBasicMaterial map={signTex(sign, '#c0392b', '#fff')} /></mesh>}
    {sc === 'run2' && <Shirt f={f} sc={sc} />}
    {sc === 'run' && <Phone f={f} label="3%" col="#c0392b" />}
    {sc === 'shock' && <Phone f={f} label="2%" col="#c0392b" />}
    {(sc === 'chance' || sc === 'chotufile' || sc === 'cliff') && <FileProp />}
  </>);
};
export const SetAfter: React.FC<P> = () => null;
