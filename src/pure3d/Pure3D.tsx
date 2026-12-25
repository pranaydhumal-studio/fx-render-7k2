// PURE-3D SAMPLE (25 Dec 2026, Pranay order): reference-style factory explainer, NO character.
// Same Maggi opening voice as the StickVerse/cutout version; visuals only differ. Sample, not locked style.
import '@fontsource/archivo-black/400.css';
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

const WORDS: [string, number, number][] = [["Ruko",0,0.316],["zara!",0.316,0.695],["Maggi",0.695,0.98],["do",0.98,1.123],["minute",1.123,1.456],["mein",1.456,1.693],["kaise",1.693,1.979],["banti",1.979,2.264],["hai?!",2.264,2.549],["Raaz",2.669,2.956],["ye",2.956,3.128],["hai,",3.128,3.415],["packet",3.415,3.817],["wala",3.817,4.104],["cake",4.104,4.391],["pehle",4.391,4.735],["se",4.735,4.907],["paka",4.907,5.194],["hota",5.194,5.481],["hai!",5.481,5.768],["Factory",5.888,6.296],["mein",6.296,6.551],["maida",6.551,6.857],["aur",6.857,7.061],["paani",7.061,7.366],["se",7.366,7.519],["dough",7.519,7.825],["banta",7.825,8.131],["hai.",8.131,8.386],["Bade",8.506,8.801],["rollers",8.801,9.273],["use",9.273,9.509],["patli",9.509,9.863],["sheet",9.863,10.216],["mein",10.216,10.511],["bel",10.511,10.747],["dete",10.747,11.042],["hain.",11.042,11.396],["Ab",11.516,11.705],["asli",11.705,12.02],["kamaal,",12.02,12.525],["cake",12.525,12.84],["garam",12.84,13.218],["tel",13.218,13.47],["mein",13.47,13.785],["fry",13.785,14.038],["hota",14.038,14.353],["hai.",14.353,14.668]];

// ---------- canvas textures ----------
function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, rx = 1, ry = 1) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const floorTex = () => canvasTex(512, 512, (g) => {
  g.fillStyle = '#3d454d'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${140 + Math.random() * 60},${150 + Math.random() * 60},${160 + Math.random() * 60},0.08)`; g.fillRect(Math.random() * 512, Math.random() * 512, 3, 3); }
  g.strokeStyle = '#232a30'; g.lineWidth = 6;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
}, 24, 8);
const wallTex = () => canvasTex(1024, 512, (g) => {
  const grad = g.createLinearGradient(0, 0, 0, 512); grad.addColorStop(0, '#5b6b78'); grad.addColorStop(1, '#39454f');
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = 'rgba(20,28,34,0.55)'; g.lineWidth = 4;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
  g.beginPath(); g.moveTo(0, 340); g.lineTo(1024, 340); g.stroke();
  // high windows with daylight
  for (let i = 0; i < 4; i++) { const x = 60 + i * 256;
    const wg = g.createLinearGradient(0, 50, 0, 230); wg.addColorStop(0, '#d9eef7'); wg.addColorStop(1, '#9fc4d8');
    g.fillStyle = wg; g.fillRect(x, 50, 190, 180);
    g.strokeStyle = '#26313a'; g.lineWidth = 8; g.strokeRect(x, 50, 190, 180);
    g.lineWidth = 4; g.beginPath(); g.moveTo(x + 95, 50); g.lineTo(x + 95, 230); g.moveTo(x, 140); g.lineTo(x + 190, 140); g.stroke(); }
  g.fillStyle = '#e8b93c'; g.fillRect(0, 452, 1024, 14);
}, 3, 1);
const beltTex = () => canvasTex(256, 128, (g) => {
  g.fillStyle = '#22262b'; g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#2e343b'; for (let x = 0; x < 256; x += 32) g.fillRect(x, 0, 14, 128);
  g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(0, 8, 256, 5); g.fillRect(0, 112, 256, 5);
}, 30, 1);
const cakeTex = () => canvasTex(512, 384, (g) => {
  g.fillStyle = '#dd9f33'; g.fillRect(0, 0, 512, 384);
  for (let r = 0; r < 9; r++) { g.strokeStyle = r % 2 ? '#b57a1e' : '#f2c14e'; g.lineWidth = 15; g.beginPath();
    for (let x = 0; x <= 512; x += 8) { const y = 24 + r * 42 + Math.sin(x / 34 + r) * 13; x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
});
const packetTex = () => canvasTex(512, 384, (g) => {
  g.fillStyle = '#f7c948'; g.fillRect(0, 0, 512, 384);
  g.fillStyle = '#c0392b'; g.fillRect(0, 0, 512, 96);
  g.fillStyle = '#fff'; g.font = '900 54px Arial'; g.textAlign = 'center'; g.fillText('2-MIN', 256, 66);
  g.fillStyle = '#fff8e6'; g.beginPath(); g.ellipse(256, 240, 185, 105, 0, 0, 7); g.fill();
  g.strokeStyle = '#d99a2b'; g.lineWidth = 10;
  for (let r = 0; r < 4; r++) { g.beginPath(); for (let x = 110; x <= 402; x += 8) { const y = 195 + r * 32 + Math.sin(x / 26 + r) * 9; x === 110 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); }
  g.fillStyle = '#7a4a12'; g.font = '900 40px Arial'; g.fillText('NOODLES', 256, 352);
});
const puffTex = () => canvasTex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  r.addColorStop(0, 'rgba(255,255,255,0.85)'); r.addColorStop(0.5, 'rgba(255,255,255,0.32)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});

// ---------- materials (PBR) ----------
const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
let MAT: Record<string, THREE.Material> | null = null;
function mats() {
  if (MAT) return MAT;
  MAT = {
    steel: std({color: '#aeb6bf', metalness: 0.92, roughness: 0.32, envMapIntensity: 1.25}),
    steelDark: std({color: '#6b727a', metalness: 0.9, roughness: 0.45, envMapIntensity: 1.0}),
    iron: std({color: '#33383f', metalness: 0.75, roughness: 0.55}),
    redPaint: std({color: '#b3352a', metalness: 0.25, roughness: 0.42, envMapIntensity: 0.8}),
    bluePaint: std({color: '#24507e', metalness: 0.25, roughness: 0.45, envMapIntensity: 0.8}),
    yellowPaint: std({color: '#e8b93c', metalness: 0.2, roughness: 0.5}),
    dough: std({color: '#d9b878', roughness: 0.92}),
    sheet: std({color: '#eed49e', roughness: 0.85, side: THREE.DoubleSide}),
    strand: std({color: '#e8ae3e', roughness: 0.7}),
    flour: std({color: '#fbf6ea', roughness: 1}),
    oil: std({color: '#d97e16', roughness: 0.12, metalness: 0.05, emissive: '#5a2c00', emissiveIntensity: 0.55, envMapIntensity: 1.4}),
    bubble: std({color: '#f5a83c', roughness: 0.15, transparent: true, opacity: 0.75, emissive: '#8a4d00', emissiveIntensity: 0.7}),
    cake: std({map: cakeTex(), roughness: 0.8}),
    packet: std({map: packetTex(), roughness: 0.55, envMapIntensity: 0.7}),
    packetSide: std({color: '#e0a800', roughness: 0.6}),
    sack: std({color: '#e8dcc0', roughness: 1}),
    wood: std({color: '#8a5c33', roughness: 0.9}),
    glass: std({color: '#bfe0ee', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.3, envMapIntensity: 1.6}),
    water: std({color: '#7ec8e3', roughness: 0.1, transparent: true, opacity: 0.55, envMapIntensity: 1.5}),
    lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 2.0, 1.6)}),
  };
  return MAT;
}
const boxG = new THREE.BoxGeometry(1, 1, 1), cylG = new THREE.CylinderGeometry(1, 1, 1, 36),
  sphG = new THREE.SphereGeometry(1, 24, 18), torG = new THREE.TorusGeometry(1, 0.09, 12, 40),
  planeG = new THREE.PlaneGeometry(1, 1);
type V3 = [number, number, number];
const B: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3}> = ({m, p, s, r}) =>
  <mesh geometry={boxG} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3}> = ({m, p, s, r}) =>
  <mesh geometry={cylG} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{m: THREE.Material; p: V3; s: V3 | number}> = ({m, p, s}) =>
  <mesh geometry={sphG} material={m} position={p} scale={s as any} castShadow />;

// ---------- product ----------
const Cake: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  return <group position={p} rotation={r} scale={s}>
    <B m={M.cake} p={[0, 0, 0]} s={[1.7, 0.42, 1.25]} />
    {[0, 1, 2, 3].map((row) => [-0.6, -0.2, 0.2, 0.6].map((x) =>
      <mesh key={row + '_' + x} geometry={torG} material={M.strand} position={[x, 0.22, -0.45 + row * 0.3]}
        rotation={[Math.PI / 2, 0, 0]} scale={[0.16, 0.16, 0.55]} castShadow />))}
  </group>;
};
const Packet: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  const matsArr = useMemo(() => [M.packetSide, M.packetSide, M.packetSide, M.packetSide, M.packet, M.packetSide], []);
  return <group position={p} rotation={r} scale={s}>
    <mesh geometry={boxG} material={matsArr as any} scale={[1.55, 1.15, 0.3]} castShadow />
    {[-0.72, 0.72].map((x) => <B key={x} m={M.packetSide} p={[x, 0, 0]} s={[0.13, 1.17, 0.32]} />)}
  </group>;
};
const Steam: React.FC<{t: number; p: V3; n?: number; big?: number}> = ({t, p, n = 7, big = 1}) => {
  const tex = useMemo(puffTex, []);
  return <group position={p}>{Array.from({length: n}, (_, i) => {
    const k = (t * 0.22 + i / n) % 1;
    return <sprite key={i} position={[(i % 3 - 1) * 0.45 + Math.sin(t * 1.3 + i * 2) * 0.14, k * 1.5 * big, (i % 2 - 0.5) * 0.4]}
      scale={[(0.5 + k * 0.9) * big, (0.5 + k * 0.9) * big, 1]}>
      <spriteMaterial map={tex} transparent opacity={0.55 * (1 - k)} depthWrite={false} /></sprite>;
  })}</group>;
};

// ---------- factory shell ----------
const Factory: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const belt = useMemo(beltTex, []); belt.offset.x = -t * 0.55;
  const floor = useMemo(floorTex, []), wall = useMemo(wallTex, []);
  return <group>
    <mesh geometry={planeG} rotation={[-Math.PI / 2, 0, 0]} position={[15, 0, 2]} scale={[90, 34, 1]} receiveShadow>
      <meshStandardMaterial map={floor} roughness={0.35} metalness={0.15} envMapIntensity={0.7} /></mesh>
    <mesh geometry={planeG} position={[15, 5, -6]} scale={[90, 10, 1]} receiveShadow>
      <meshStandardMaterial map={wall} roughness={0.8} /></mesh>
    {/* ceiling beams + lamp rows */}
    {[-4, 6, 16, 26, 36].map((x) => <group key={x}>
      <B m={M.iron} p={[x, 8.6, 0]} s={[0.35, 0.5, 15]} />
      {[-2.5, 2.5].map((z) => <group key={z} position={[x, 0, z]}>
        <C m={M.iron} p={[0, 7.9, 0]} s={[0.035, 1.2, 0.035]} />
        <mesh geometry={new THREE.ConeGeometry(0.55, 0.5, 28)} material={M.steelDark} position={[0, 7.25, 0]} castShadow />
        <S m={M.lampGlow} p={[0, 7.05, 0]} s={0.2} /></group>)}
    </group>)}
    {/* wall pipes */}
    <C m={M.steel} p={[15, 5.6, -5.6]} s={[0.16, 80, 0.16]} r={[0, 0, Math.PI / 2]} />
    <C m={M.redPaint} p={[15, 5.25, -5.6]} s={[0.11, 80, 0.11]} r={[0, 0, Math.PI / 2]} />
    {[-2, 8, 18, 28, 38].map((x) => <C key={x} m={M.steelDark} p={[x, 2.8, -5.6]} s={[0.13, 5.6, 0.13]} />)}
    {/* long conveyor */}
    <group position={[15, 0, 0]}>
      <B m={M.steelDark} p={[0, 0.98, 0]} s={[44, 0.14, 2.1]} />
      <mesh geometry={boxG} position={[0, 1.08, 0]} scale={[44, 0.07, 1.8]} receiveShadow>
        <meshStandardMaterial map={belt} roughness={0.85} /></mesh>
      {Array.from({length: 23}, (_, i) => -21 + i * 1.9).map((x) =>
        <group key={x} position={[x, 0.88, 1.02]} rotation={[0, 0, -t * 4]}>
          <mesh geometry={cylG} material={M.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.14, 0.09, 0.14]} /></group>)}
      {[-20, -10, 0, 10, 20].map((x) => [-0.9, 0.9].map((z) =>
        <B key={x + '_' + z} m={M.iron} p={[x, 0.48, z]} s={[0.18, 0.96, 0.18]} />))}
      <B m={M.yellowPaint} p={[0, 0.82, 1.08]} s={[44, 0.14, 0.05]} />
    </group>
    {/* background dressing: tanks, crates, sacks */}
    {[4.5, 14.5, 24.5, 34.5].map((x, i) => <group key={x} position={[x, 0, -4.2]}>
      <C m={M.steel} p={[0, 2.1, 0]} s={[1.15, 4.2, 1.15]} />
      <S m={M.steel} p={[0, 4.2, 0]} s={[1.15, 0.55, 1.15]} />
      <mesh geometry={torG} material={M.steelDark} position={[0, 3.1, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.16, 1.16, 0.7]} />
      <C m={i % 2 ? M.redPaint : M.bluePaint} p={[0, 1.1, 1.12]} s={[0.3, 0.09, 0.3]} r={[Math.PI / 2, 0, 0]} />
    </group>)}
    {[-3.6, 6.8, 16.8, 26.8, 36.8].map((x, i) => <group key={'cr' + x} position={[x, 0, -3.1]} rotation={[0, i * 0.4, 0]}>
      <B m={M.wood} p={[0, 0.45, 0]} s={[1.15, 0.9, 1.15]} />
      <B m={M.wood} p={[0.12, 1.3, 0]} s={[0.9, 0.78, 0.9]} />
      <S m={M.sack} p={[-0.15, 1.95, 0]} s={[0.55, 0.42, 0.52]} />
    </group>)}
  </group>;
};

// ---------- stations ----------
const HookStation: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group>
    <Cake p={[-0.8, 1.52, 0.15]} s={1.08} r={[0.1, -0.35 + t * 0.1, 0.03 * Math.sin(t * 2)]} />
    <Packet p={[1.4, 1.85, -0.55]} s={1.15} r={[0, -0.3, -0.04]} />
    <Cake p={[-2.6 + (t * 0.55 % 1.6), 1.34, -0.25]} s={0.9} r={[0, 0.2, 0]} />
    <Steam t={t} p={[-0.35, 2.15, 0.15]} big={0.9} />
    {[-1.9, 2.9].map((x) => <group key={x} position={[x, 0, -1.7]}>
      <B m={M.bluePaint} p={[0, 1.5, 0]} s={[0.35, 3.0, 0.35]} />
      <B m={M.steel} p={[0, 3.05, 0.55]} s={[0.3, 0.25, 1.4]} />
      <S m={M.lampGlow} p={[0, 2.88, 1.1]} s={[0.32, 0.12, 0.32]} /></group>)}
  </group>;
};
const Mixer: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const spin = t * 2.6;
  return <group position={[10, 0, 0]}>
    <B m={M.iron} p={[0, 0.35, 0]} s={[3.4, 0.7, 3.0]} />
    <C m={M.steel} p={[0, 1.75, 0]} s={[1.65, 2.1, 1.65]} />
    <mesh geometry={torG} material={M.steelDark} position={[0, 2.82, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.66, 1.66, 1.4]} castShadow />
    <mesh geometry={torG} material={M.steelDark} position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.67, 1.67, 1.1]} />
    {/* dough mass churning */}
    <group position={[0, 2.72, 0]} rotation={[0, spin * 0.55, 0]}>
      <S m={M.dough} p={[0, 0, 0]} s={[1.42, 0.42, 1.42]} />
      {[0, 1, 2, 3, 4].map((i) => <S key={i} m={M.dough}
        p={[Math.cos(i * 1.26) * 0.85, 0.16 + 0.07 * Math.sin(t * 5 + i * 2), Math.sin(i * 1.26) * 0.85]} s={[0.52, 0.3, 0.52]} />)}
    </group>
    {/* gantry + motor + paddles */}
    {[-2.0, 2.0].map((x) => <B key={x} m={M.bluePaint} p={[x, 2.5, -0.5]} s={[0.34, 5.0, 0.34]} />)}
    <B m={M.bluePaint} p={[0, 5.05, -0.5]} s={[4.4, 0.4, 0.5]} />
    <B m={M.redPaint} p={[0, 4.55, -0.1]} s={[1.7, 0.85, 1.15]} />
    <C m={M.steelDark} p={[0, 4.55, 0.62]} s={[0.34, 0.22, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <group position={[0, 0, 0]} rotation={[0, spin, 0]}>
      <C m={M.steel} p={[0, 3.55, 0]} s={[0.11, 1.6, 0.11]} />
      {[0, 1, 2].map((i) => <group key={i} rotation={[0, i * 2.09, 0]}>
        <B m={M.steel} p={[0.72, 3.05, 0]} s={[1.35, 0.1, 0.22]} r={[0, 0, -0.35]} />
        <B m={M.steel} p={[1.28, 2.72, 0]} s={[0.16, 0.62, 0.3]} /></group>)}
    </group>
    {/* flour sack + water pipe */}
    <group position={[-2.85, 0, 1.15]}>
      <S m={M.sack} p={[0, 0.62, 0]} s={[0.72, 0.66, 0.66]} />
      <S m={M.flour} p={[0, 1.24, 0]} s={[0.5, 0.18, 0.46]} />
      <B m={M.bluePaint} p={[0, 0.66, 0.64]} s={[0.78, 0.42, 0.04]} /></group>
    <C m={M.steel} p={[2.45, 3.4, -0.6]} s={[0.14, 4.4, 0.14]} />
    <C m={M.steel} p={[1.55, 5.45, -0.6]} s={[0.14, 1.95, 0.14]} r={[0, 0, Math.PI / 2]} />
    <mesh geometry={cylG} material={M.water} position={[0.85, 4.15, -0.6]} scale={[0.055, 2.5, 0.055]} />
    {/* flour dust */}
    {Array.from({length: 22}, (_, i) => {
      const k = (t * 0.16 + i / 22) % 1;
      return <S key={i} m={M.flour} p={[-1.6 + (i * 37 % 32) / 10, 4.6 - k * 1.9, -0.4 + (i * 53 % 12) / 10]} s={0.028} />;
    })}
  </group>;
};
const strandGeo = (() => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 40; i++) { const x = -1.7 + i * 0.085; pts.push(new THREE.Vector3(x, Math.sin(i * 0.85) * 0.075, 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 0.032, 7);
})();
const Rollers: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const spin = t * 3.2;
  return <group position={[20, 0, 0]}>
    {[-1.85, 1.85].map((x) => <group key={x} position={[x, 0, 0]}>
      <B m={M.bluePaint} p={[0, 1.85, -0.75]} s={[0.42, 3.7, 0.42]} />
      <B m={M.bluePaint} p={[0, 1.85, 0.95]} s={[0.42, 3.7, 0.42]} />
      <B m={M.bluePaint} p={[0, 3.78, 0.1]} s={[0.46, 0.34, 2.15]} />
      <B m={M.iron} p={[0, 0.22, 0.1]} s={[0.7, 0.44, 2.3]} /></group>)}
    {/* two big rollers (axis z) */}
    {[[2.95, spin], [1.62, -spin]].map(([y, sp], i) =>
      <group key={i} position={[0, y, 0.1]} rotation={[0, 0, sp]}>
        <mesh geometry={cylG} material={M.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.66, 2.5, 0.66]} castShadow receiveShadow />
        {[0, 1, 2, 3].map((j) => <B key={j} m={M.steelDark} p={[Math.cos(j * 1.57) * 0.64, Math.sin(j * 1.57) * 0.64, 1.26]} s={[0.14, 0.14, 0.06]} />)}
      </group>)}
    {/* gears at front */}
    {[[2.95, spin], [1.62, -spin]].map(([y, sp], i) =>
      <group key={'g' + i} position={[1.85, y, 1.35]} rotation={[0, 0, sp]}>
        <mesh geometry={cylG} material={M.iron} rotation={[Math.PI / 2, 0, 0]} scale={[0.5, 0.2, 0.5]} castShadow />
        {Array.from({length: 10}, (_, j) => <B key={j} m={M.iron}
          p={[Math.cos(j * 0.628) * 0.55, Math.sin(j * 0.628) * 0.55, 0]} s={[0.16, 0.2, 0.2]} r={[0, 0, j * 0.628]} />)}
      </group>)}
    {/* dough lump in, sheet out */}
    <S m={M.dough} p={[-0.5, 3.78, 0.1]} s={[1.15, 0.5, 0.95]} />
    <B m={M.sheet} p={[0, 2.29, 0.1]} s={[2.6, 0.09, 1.9]} />
    <mesh geometry={planeG} material={M.sheet} position={[2.35, 1.72, 0.1]} rotation={[-Math.PI / 2, 0, -0.32]} scale={[2.4, 1.9, 1]} receiveShadow />
    {/* wavy strands on belt below */}
    {Array.from({length: 15}, (_, i) =>
      <mesh key={i} geometry={strandGeo} material={M.strand} castShadow
        position={[2.35 + ((t * 0.55 + i * 0.13) % 0.5), 1.22 + (i % 3) * 0.055, -0.55 + i * 0.1]} />)}
    <B m={M.redPaint} p={[0, 4.35, 0.1]} s={[2.2, 0.5, 1.3]} />
    <C m={M.steelDark} p={[0, 4.35, 0.82]} s={[0.3, 0.2, 0.3]} r={[Math.PI / 2, 0, 0]} />
  </group>;
};
const Fryer: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[30, 0, 0]}>
    <B m={M.steelDark} p={[0, 0.85, 0]} s={[5.4, 1.7, 3.1]} />
    <B m={M.steel} p={[0, 1.74, 1.58]} s={[5.55, 0.14, 0.18]} /><B m={M.steel} p={[0, 1.74, -1.58]} s={[5.55, 0.14, 0.18]} />
    <B m={M.steel} p={[-2.68, 1.74, 0]} s={[0.18, 0.14, 3.25]} /><B m={M.steel} p={[2.68, 1.74, 0]} s={[0.18, 0.14, 3.25]} />
    <mesh geometry={planeG} material={M.oil} position={[0, 1.8, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={[5.0, 2.75, 1]} receiveShadow />
    {/* basket grid */}
    {Array.from({length: 9}, (_, i) => -2.2 + i * 0.55).map((x) =>
      <B key={x} m={M.steelDark} p={[x, 1.86, 0]} s={[0.045, 0.045, 2.7]} />)}
    {[-1.2, -0.6, 0, 0.6, 1.2].map((z) => <B key={z} m={M.steelDark} p={[0, 1.86, z]} s={[4.9, 0.045, 0.045]} />)}
    <Cake p={[-1.35 + Math.sin(t * 0.7) * 0.15, 2.02 + Math.sin(t * 3.1) * 0.035, -0.35]} s={0.88} r={[0.04, 0.25, 0.03 * Math.sin(t * 2.4)]} />
    <Cake p={[1.35 + Math.cos(t * 0.6) * 0.15, 2.02 + Math.cos(t * 2.7) * 0.035, 0.4]} s={0.88} r={[-0.03, -0.2, 0.03 * Math.cos(t * 2.1)]} />
    {/* bubbles */}
    {Array.from({length: 64}, (_, i) => {
      const x = -2.35 + (i * 73 % 470) / 100, z = -1.25 + (i * 41 % 250) / 100;
      const k = (t * (0.5 + (i % 5) * 0.13) + i / 64) % 1;
      return <S key={i} m={M.bubble} p={[x, 1.8 + k * 0.16, z]} s={0.025 + k * 0.05} />;
    })}
    <Steam t={t} p={[0, 2.35, 0]} n={9} big={1.5} />
    {/* hood + chimney */}
    <mesh geometry={new THREE.ConeGeometry(2.9, 1.5, 4)} material={M.steelDark} position={[0, 5.35, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.05, 0.85, 0.7]} castShadow />
    <C m={M.steel} p={[0, 6.3, 0]} s={[0.55, 2.2, 0.55]} />
    {[-2.55, 2.55].map((x) => <B key={x} m={M.iron} p={[x, 2.9, -1.35]} s={[0.22, 3.4, 0.22]} />)}
    <pointLight position={[0, 2.6, 1.6]} intensity={26} distance={9} color="#ffb35c" />
    {/* control panel */}
    <group position={[3.15, 0, 1.2]} rotation={[0, -0.4, 0]}>
      <B m={M.iron} p={[0, 0.85, 0]} s={[0.24, 1.7, 0.24]} />
      <B m={M.steelDark} p={[0, 1.95, 0]} s={[0.95, 0.85, 0.22]} />
      <S m={new THREE.MeshBasicMaterial({color: new THREE.Color(0.4, 2.0, 0.7)})} p={[-0.24, 2.12, 0.14]} s={0.075} />
      <S m={M.redPaint} p={[0.24, 2.12, 0.14]} s={0.09} />
      <B m={M.lampGlow} p={[0, 1.78, 0.13]} s={[0.6, 0.2, 0.03]} /></group>
  </group>;
};

// ---------- camera ----------
type Key = [number, number, V3, V3, V3, V3];
const KEYS: Key[] = [
  [0, 2.65, [3.6, 2.9, 8.6], [2.6, 2.5, 6.9], [0.1, 1.75, 0], [0.0, 1.7, 0]],
  [2.65, 5.888, [-4.2, 3.1, 8.4], [-3.2, 2.7, 6.8], [0.4, 1.85, -0.2], [0.3, 1.8, -0.2]],
  [5.888, 8.506, [15.4, 4.9, 10.2], [14.4, 4.5, 8.6], [10, 2.6, 0], [10, 2.55, 0]],
  [8.506, 11.516, [26.0, 4.1, 10.6], [25.0, 3.7, 9.0], [20.5, 2.3, 0.1], [20.5, 2.25, 0.1]],
  [11.516, 15.1, [35.6, 5.0, 10.2], [34.6, 4.6, 8.6], [30, 1.95, 0], [30, 1.9, 0]],
];
const smooth = (k: number) => k * k * (3 - 2 * k);
const Rig: React.FC<{t: number}> = ({t}) => {
  const {camera, scene, gl} = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.02;
  }, []);
  const key = KEYS.find((k) => t >= k[0] && t < k[1]) ?? KEYS[KEYS.length - 1];
  const k = smooth(Math.min(1, Math.max(0, (t - key[0]) / (key[1] - key[0]))));
  const lerp = (a: V3, b: V3): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const p = lerp(key[2], key[3]), l = lerp(key[4], key[5]);
  camera.position.set(p[0] + Math.sin(t * 0.9) * 0.05, p[1] + Math.sin(t * 1.25) * 0.035, p[2]);
  camera.lookAt(l[0], l[1], l[2]);
  (camera as THREE.PerspectiveCamera).fov = 42;
  camera.updateProjectionMatrix();
  return null;
};
const Lights: React.FC<{t: number}> = ({t}) => {
  const key = KEYS.find((k) => t >= k[0] && t < k[1]) ?? KEYS[KEYS.length - 1];
  const cx = key[4][0];
  const target = useMemo(() => new THREE.Object3D(), []);
  target.position.set(cx, 1.2, 0);
  return <>
    <primitive object={target} />
    <hemisphereLight args={['#dfeaf2', '#3a4148', 0.55]} />
    <directionalLight position={[cx + 6, 11, 7]} target={target} intensity={2.6} color="#fff2dd" castShadow
      shadow-mapSize={[2048, 2048]} shadow-camera-left={-8} shadow-camera-right={8}
      shadow-camera-top={8} shadow-camera-bottom={-8} shadow-camera-near={2} shadow-camera-far={34}
      shadow-bias={-0.0004} shadow-normalBias={0.03} />
    <directionalLight position={[cx - 7, 5, -4]} intensity={0.7} color="#bcd6ea" />
    <pointLight position={[cx, 6.6, 2.5]} intensity={60} distance={20} color="#ffe9c4" />
  </>;
};

export const Pure3D: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const word = WORDS.find((w) => t >= w[1] && t < w[2]);
  return <AbsoluteFill style={{backgroundColor: '#14181d'}}>
    <ThreeCanvas width={720} height={1280} shadows gl={{antialias: true}} camera={{fov: 42, near: 0.1, far: 160}}>
      <color attach="background" args={['#232b33']} />
      <fog attach="fog" args={['#232b33', 26, 70]} />
      <Rig t={t} /><Lights t={t} />
      <Factory t={t} /><HookStation t={t} /><Mixer t={t} /><Rollers t={t} /><Fryer t={t} />
    </ThreeCanvas>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 58%, rgba(0,0,0,0.42) 100%)', pointerEvents: 'none'}} />
    {t < 2.65 && <div style={{position: 'absolute', top: 92, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 54, color: '#ffd21f', letterSpacing: 1,
      textShadow: '0 4px 18px rgba(0,0,0,0.75), 0 2px 0 rgba(0,0,0,0.6)'}}>2 MINUTE KAISE?!</div>}
    {word && <div style={{position: 'absolute', bottom: 205, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 66, color: '#ffffff', letterSpacing: 0.5,
      textShadow: '0 4px 16px rgba(0,0,0,0.85), 0 2px 0 rgba(0,0,0,0.65)'}}>{word[0]}</div>}
  </AbsoluteFill>;
};
export const PURE3D_FRAMES = 451;
