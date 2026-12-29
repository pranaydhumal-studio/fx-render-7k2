// PURE-3D REALISTIC SAMPLE (29 Dec 2026, Pranay: "Improve this type of video
// quality should look realistic" on Biscuit prime JyITKx3Fj38). Sample-first,
// NOT posted. Reusable realistic kit: baked biscuit face texture (gradient +
// speckle + cracks), real hole depth (inset dark wells + rim), scratched
// steel roughness/bump maps, ACES tone mapping, soft shadows + contact
// grounding, warm key + cool fill, soft steam sprites, fog + vignette DOF feel.
import '@fontsource/archivo-black/400.css';
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

export const PURE3DREAL_FRAMES = 458; // 15.25s @30, biscuit voice opening reused
const WORDS: [string, number, number][] = [["Ruko",0,0.271],["zara!",0.271,0.597],["Biscuit",0.597,1.032],["mein",1.032,1.303],["chhed",1.303,1.629],["kyun",1.629,1.9],["hote",1.9,2.172],["hain?!",2.172,2.552],["Ye",2.552,2.719],["chhed",2.719,3.052],["design",3.052,3.442],["nahi,",3.442,3.775],["factory",3.775,4.22],["ka",4.22,4.387],["smart",4.387,4.721],["jugaad",4.721,5.11],["hai!",5.11,5.388],["Pehle",5.528,5.891],["maida,",5.891,6.315],["cheeni",6.315,6.739],["aur",6.739,6.981],["tel",6.981,7.223],["se",7.223,7.405],["soft",7.405,7.708],["dough",7.708,8.071],["banta",8.071,8.434],["hai.",8.434,8.737],["Bade",8.877,9.14],["rollers",9.14,9.561],["dough",9.561,9.877],["ko",9.877,10.035],["patli",10.035,10.351],["sheet",10.351,10.667],["mein",10.667,10.93],["bel",10.93,11.141],["dete",11.141,11.404],["hain.",11.404,11.72],["Phir",11.86,12.147],["rotary",12.147,12.549],["cutter",12.549,12.95],["gol",12.95,13.18],["biscuit",13.18,13.639],["kaat-ta",13.639,14.098],["hai,",14.098,14.385],["ek",14.385,14.557],["ke",14.557,14.729],["baad",14.729,15.016],["ek!",15.016,15.246]];
const KEY = new Set(['chhed','factory','jugaad','dough','rollers','sheet','cutter','biscuit']);

function rng(seed: number) { let a = seed; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function tex(w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, seed = 7, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!, rng(seed));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
// Baked biscuit face: golden centre -> deep brown rim, toast blotches, speckle, cracks
const biscuitFace = () => tex(1024, 1024, (g, r) => {
  const rg = g.createRadialGradient(512, 512, 60, 512, 512, 512);
  rg.addColorStop(0, '#e9bd72'); rg.addColorStop(0.55, '#d9a24e'); rg.addColorStop(0.85, '#b87c2e'); rg.addColorStop(1, '#8a5518');
  g.fillStyle = rg; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 220; i++) { const x = r() * 1024, y = r() * 1024, rad = 20 + r() * 110;
    const b = g.createRadialGradient(x, y, 2, x, y, rad);
    b.addColorStop(0, r() > 0.5 ? 'rgba(160,98,32,0.35)' : 'rgba(250,226,170,0.32)'); b.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = b; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${r() > 0.45 ? '120,72,20' : '255,240,200'},${0.1 + r() * 0.3})`;
    g.beginPath(); g.arc(r() * 1024, r() * 1024, 0.8 + r() * 2.6, 0, 7); g.fill(); }
  g.strokeStyle = 'rgba(110,64,18,0.4)';
  for (let i = 0; i < 46; i++) { let x = r() * 1024, y = r() * 1024; g.lineWidth = 1 + r() * 1.6; g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < 5; s++) { x += (r() - 0.5) * 90; y += (r() - 0.5) * 90; g.lineTo(x, y); } g.stroke(); }
}, 31);
// Scratched brushed steel (colour + roughness variation in one pass each)
const steelCol = () => tex(512, 512, (g, r) => {
  const grad = g.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#9aa4ae'); grad.addColorStop(0.4, '#c3ccd4'); grad.addColorStop(0.7, '#a7b1ba'); grad.addColorStop(1, '#b9c2cb');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1400; i++) { const y = r() * 512; g.strokeStyle = `rgba(${r() > 0.5 ? '255,255,255' : '60,70,80'},${0.03 + r() * 0.09})`;
    g.lineWidth = 1; g.beginPath(); g.moveTo(0, y); g.lineTo(512, y + (r() - 0.5) * 6); g.stroke(); }
  for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(50,58,66,${0.12 + r() * 0.25})`; g.lineWidth = 0.8 + r();
    const x = r() * 512, y = r() * 512, a = r() * 6.3, l = 20 + r() * 120;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, rad = 14 + r() * 60;
    const b = g.createRadialGradient(x, y, 2, x, y, rad);
    b.addColorStop(0, 'rgba(90,80,60,0.16)'); b.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = b; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
}, 32);
const steelRough = () => tex(512, 512, (g, r) => {
  g.fillStyle = '#6e6e6e'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 1600; i++) { const y = r() * 512, v = 60 + Math.floor(r() * 130);
    g.strokeStyle = `rgba(${v},${v},${v},0.5)`; g.lineWidth = 1 + r() * 2;
    g.beginPath(); g.moveTo(0, y); g.lineTo(512, y + (r() - 0.5) * 5); g.stroke(); }
  for (let i = 0; i < 40; i++) { const x = r() * 512, y = r() * 512, rad = 20 + r() * 90;
    const b = g.createRadialGradient(x, y, 2, x, y, rad);
    b.addColorStop(0, r() > 0.5 ? 'rgba(200,200,200,0.55)' : 'rgba(40,40,40,0.55)'); b.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = b; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
}, 33, false);
const beltTex = () => tex(256, 256, (g, r) => {
  g.fillStyle = '#22262b'; g.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 32) { g.fillStyle = '#2e343b'; g.fillRect(x, 0, 15, 256); g.fillStyle = '#16191d'; g.fillRect(x + 15, 0, 3, 256); }
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(235,205,150,${r() * 0.22})`; g.fillRect(r() * 256, r() * 256, 2, 2); }
  for (let i = 0; i < 300; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.1})`; g.fillRect(r() * 256, r() * 256, 3, 1.4); }
}, 34);
const doughTex = () => tex(512, 512, (g, r) => {
  g.fillStyle = '#e6c98c'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 160; i++) { const x = r() * 512, y = r() * 512, rad = 16 + r() * 70;
    const b = g.createRadialGradient(x, y, 2, x, y, rad);
    b.addColorStop(0, r() > 0.5 ? 'rgba(253,246,226,0.8)' : 'rgba(198,158,92,0.5)'); b.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = b; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
  for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,250,232' : '170,130,70'},${0.12 + r() * 0.28})`;
    g.fillRect(r() * 512, r() * 512, 2.2, 2.2); }
}, 35);
const puffTex = () => tex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 3, 64, 64, 62);
  r.addColorStop(0, 'rgba(255,255,255,0.85)'); r.addColorStop(0.4, 'rgba(255,255,255,0.34)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
}, 36);
const labelTex = (txt: string, bg: string) => tex(512, 128, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 6; g.strokeRect(8, 8, 496, 112);
  g.fillStyle = '#fff'; g.font = '900 56px Arial'; g.textAlign = 'center'; g.fillText(txt, 256, 86);
}, 37);
const gaugeTex = () => tex(256, 256, (g) => {
  g.fillStyle = '#f2ead6'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill();
  g.strokeStyle = '#2c2c2c'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 114, 0, 7); g.stroke();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 10;
    g.strokeStyle = i > 7 ? '#c1271b' : '#2c2c2c'; g.lineWidth = 6; g.beginPath();
    g.moveTo(128 + Math.cos(a) * 86, 128 + Math.sin(a) * 86); g.lineTo(128 + Math.cos(a) * 104, 128 + Math.sin(a) * 104); g.stroke(); }
  const na = Math.PI * 0.75 + 8 * Math.PI * 1.5 / 10;
  g.strokeStyle = '#c1271b'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 90, 128 + Math.sin(na) * 90); g.stroke();
  g.fillStyle = '#2c2c2c'; g.beginPath(); g.arc(128, 128, 14, 0, 7); g.fill();
  g.font = '900 30px Arial'; g.textAlign = 'center'; g.fillText('TEMP', 128, 198);
}, 38);

const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
function useMats() {
  return useMemo(() => {
    const sc = steelCol(), sr = steelRough(), bf = biscuitFace(), dt = doughTex(), bt = beltTex();
    bt.repeat.set(10, 2);
    return {
      steel: std({map: sc, roughnessMap: sr, bumpMap: sr, bumpScale: 0.35, metalness: 0.78, roughness: 1, envMapIntensity: 0.85}),
      steelDark: std({map: sc, color: '#7d868f', roughnessMap: sr, metalness: 0.9, roughness: 1, envMapIntensity: 1.0}),
      iron: std({color: '#33383e', roughnessMap: sr, metalness: 0.8, roughness: 0.85, envMapIntensity: 0.8}),
      bluePaint: std({color: '#1d4e89', roughnessMap: sr, metalness: 0.35, roughness: 0.55, envMapIntensity: 0.9}),
      redPaint: std({color: '#b02318', roughnessMap: sr, metalness: 0.35, roughness: 0.5, envMapIntensity: 0.9}),
      biscuitFace: std({map: bf, bumpMap: bf, bumpScale: 1.4, roughness: 0.92, envMapIntensity: 0.35}),
      biscuitSide: std({map: dt, color: '#a8742c', bumpMap: dt, bumpScale: 1.0, roughness: 0.95}),
      holeWell: std({color: '#241203', roughness: 1, envMapIntensity: 0.05}),
      dough: std({map: dt, color: '#dcbd85', bumpMap: dt, bumpScale: 0.8, roughness: 0.92, envMapIntensity: 0.25}),
      belt: std({map: bt, bumpMap: bt, bumpScale: 0.5, roughness: 0.62, metalness: 0.35, envMapIntensity: 0.9}),
      crumb: std({color: '#c98d3e', roughness: 1}),
      gauge: std({map: gaugeTex(), roughness: 0.3, envMapIntensity: 0.9}),
      puff: puffTex(),
    };
  }, []);
}
type Mats = ReturnType<typeof useMats>;

const HOLES: [number, number][] = [];
for (let ry = -2; ry <= 2; ry++) for (let rx = -2; rx <= 2; rx++) { if (rx * rx + ry * ry <= 5.2) HOLES.push([rx * 0.34, ry * 0.34]); }

// Biscuit with real hole depth: face texture + inset dark wells + raised rim ring
function Biscuit({M, r = 1, holes = true}: {M: Mats; r?: number; holes?: boolean}) {
  const faceGeo = useMemo(() => new THREE.CircleGeometry(r, 48), [r]);
  const sideGeo = useMemo(() => new THREE.CylinderGeometry(r, r * 0.985, r * 0.17, 48, 1, true), [r]);
  return (
    <group>
      <mesh geometry={sideGeo} material={M.biscuitSide} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow />
      <mesh geometry={faceGeo} material={M.biscuitFace} position={[0, 0, r * 0.086]} receiveShadow />
      <mesh geometry={faceGeo} material={M.biscuitFace} position={[0, 0, -r * 0.086]} rotation={[0, Math.PI, 0]} />
      {holes && HOLES.map(([x, y], i) => (
        <group key={i} position={[x * r, y * r, r * 0.086]}>
          <mesh position={[0, 0, -r * 0.028]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[r * 0.075, r * 0.058, r * 0.07, 18, 1, true]} />
            <meshStandardMaterial color="#4a2a08" roughness={1} side={THREE.BackSide} />
          </mesh>
          <mesh position={[0, 0, r * 0.003]}>
            <circleGeometry args={[r * 0.06, 18]} />
            <primitive object={M.holeWell} attach="material" />
          </mesh>
          <mesh position={[0, 0, r * 0.004]}>
            <torusGeometry args={[r * 0.075, r * 0.014, 8, 22]} />
            <meshStandardMaterial color="#8a5518" roughness={0.95} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Steam({M, t, n = 26, spread = 1.6, height = 2.2, base = 0}: {M: Mats; t: number; n?: number; spread?: number; height?: number; base?: number}) {
  const items = useMemo(() => { const r = rng(99); return Array.from({length: n}, () => ({x: (r() - 0.5) * spread, z: (r() - 0.5) * 0.8, ph: r(), sp: 0.55 + r() * 0.5, s: 0.5 + r() * 0.9})); }, [n, spread]);
  return (
    <group position={[0, base, 0]}>
      {items.map((p, i) => {
        const life = (t * 0.16 * p.sp + p.ph) % 1;
        const y = life * height;
        const scale = (0.35 + life * 1.15) * p.s;
        return (
          <sprite key={i} position={[p.x + Math.sin(t * 1.4 + p.ph * 9) * 0.14 * life, y, p.z]} scale={[scale, scale, 1]}>
            <spriteMaterial map={M.puff} transparent opacity={0.34 * Math.sin(Math.PI * Math.min(1, life * 1.15))} depthWrite={false} />
          </sprite>
        );
      })}
    </group>
  );
}

function Belt({M, t, len = 14}: {M: Mats; t: number; len?: number}) {
  const belt = useMemo(() => { const b = M.belt.clone(); (b.map as THREE.Texture) = (M.belt.map as THREE.Texture).clone(); (b.map as THREE.Texture).needsUpdate = true; return b; }, [M]);
  (belt.map as THREE.Texture).offset.x = -(t * 0.55) % 1;
  return (
    <group>
      <mesh material={belt} position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[len, 0.12, 2.0]} />
      </mesh>
      {[-1.06, 1.06].map((z, i) => (
        <mesh key={i} material={M.steel} position={[0, 0.02, z]} castShadow receiveShadow>
          <boxGeometry args={[len, 0.18, 0.09]} />
        </mesh>
      ))}
      {Array.from({length: 9}, (_, i) => (
        <mesh key={i} material={M.steelDark} position={[-len / 2 + 0.8 + i * (len - 1.6) / 8, -0.34, 0.95]} rotation={[Math.PI / 2, 0, t * 3]}>
          <cylinderGeometry args={[0.17, 0.17, 0.1, 20]} />
        </mesh>
      ))}
      {[-3.4, 3.4].map((x, i) => (
        <group key={i} position={[x, -1.15, 0]}>
          {[-1.05, 1.05].map((z, j) => (
            <mesh key={j} material={M.bluePaint} position={[0, 0, z]} castShadow>
              <boxGeometry args={[0.18, 2.1, 0.18]} />
            </mesh>
          ))}
          <mesh material={M.bluePaint} position={[0, -0.95, 0]}>
            <boxGeometry args={[0.16, 0.16, 2.3]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Factory({M, t, sign, signBg}: {M: Mats; t: number; sign: string; signBg: string}) {
  const signMat = useMemo(() => std({map: labelTex(sign, signBg), roughness: 0.85, envMapIntensity: 0.15}), [sign, signBg]);
  return (
    <group>
      <mesh position={[0, 1.6, -4.6]} receiveShadow>
        <boxGeometry args={[20, 9, 0.3]} />
        <meshStandardMaterial color="#46545f" roughnessMap={M.steel.roughnessMap ?? undefined} roughness={0.85} metalness={0.25} />
      </mesh>
      {[-5.5, 0, 5.5].map((x, i) => (
        <group key={i} position={[x, 3.1, -4.4]}>
          <mesh>
            <boxGeometry args={[3.1, 2.1, 0.08]} />
            <meshStandardMaterial color="#b9cdd8" emissive="#9fc0d4" emissiveIntensity={0.28} roughness={0.15} metalness={0.1} />
          </mesh>
          <mesh material={M.iron} position={[0, 0, 0.06]}><boxGeometry args={[0.09, 2.1, 0.05]} /></mesh>
          <mesh material={M.iron} position={[0, 0, 0.06]}><boxGeometry args={[3.1, 0.09, 0.05]} /></mesh>
        </group>
      ))}
      {[-4.2, 4.2].map((x, i) => (
        <group key={i} position={[x, 0.6, -3.7]}>
          <mesh material={M.steel} castShadow receiveShadow><cylinderGeometry args={[0.85, 0.85, 4.6, 28]} /></mesh>
          <mesh material={M.steelDark} position={[0, 2.45, 0]}><sphereGeometry args={[0.85, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
          {[-1.4, 0, 1.4].map((y, j) => (
            <mesh key={j} material={M.steelDark} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.86, 0.045, 10, 36]} />
            </mesh>
          ))}
          <mesh material={M.steel} position={[0, 3.1, 0.5]} rotation={[0.7, 0, 0]}><cylinderGeometry args={[0.14, 0.14, 1.6, 14]} /></mesh>
        </group>
      ))}
      <mesh material={M.steel} position={[0, 4.35, -3.2]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.17, 0.17, 13, 16]} />
      </mesh>
      <mesh position={[0, 3.55, -3.0]} castShadow>
        <boxGeometry args={[3.4, 0.85, 0.14]} />
        <primitive object={signMat} attach="material" />
      </mesh>
      <mesh position={[0, -2.28, 0]} receiveShadow>
        <boxGeometry args={[20, 0.16, 12]} />
        <meshStandardMaterial color="#23282d" roughness={0.92} metalness={0.1} />
      </mesh>
      {[-2.6, 2.6].map((x, i) => (
        <group key={i} position={[x, 4.9, -0.6]}>
          <mesh material={M.iron}><cylinderGeometry args={[0.035, 0.035, 1.4, 8]} /></mesh>
          <mesh position={[0, -0.78, 0]}>
            <coneGeometry args={[0.52, 0.5, 24, 1, true]} />
            <meshStandardMaterial color="#2c343b" roughness={0.5} metalness={0.6} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, -0.95, 0]}>
            <sphereGeometry args={[0.17, 18, 14]} />
            <meshStandardMaterial color="#fff2d8" emissive="#ffdf9e" emissiveIntensity={2.6} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function Crumbs({M, seed = 5, n = 42}: {M: Mats; seed?: number; n?: number}) {
  const items = useMemo(() => { const r = rng(seed); return Array.from({length: n}, () => ({
    x: (r() - 0.5) * 7, z: (r() - 0.5) * 2.1, s: 0.02 + r() * 0.045, rot: r() * 3})); }, [seed, n]);
  return (
    <group>
      {items.map((c, i) => (
        <mesh key={i} material={M.crumb} position={[c.x, 0.02, c.z]} rotation={[c.rot, c.rot * 2, 0]} castShadow>
          <dodecahedronGeometry args={[c.s, 0]} />
        </mesh>
      ))}
    </group>
  );
}

// Shot 1 (0-5.4s): hero biscuit macro on belt, packet behind, slow push+orbit
function ShotHero({M, t}: {M: Mats; t: number}) {
  const x = -t * 0.55;
  return (
    <group>
      <Factory M={M} t={t} sign="BISCUIT LINE" signBg="#6e0d06" />
      <Belt M={M} t={t} />
      <Crumbs M={M} />
      {[-4.6, -2.3, 2.3, 4.6].map((bx, i) => (
        <group key={i} position={[bx + ((x + 6.9) % 9.2) - 2.3, 0.16, -0.55]} rotation={[-Math.PI / 2 + 0.12, 0, i * 0.7]}>
          <Biscuit M={M} r={0.78} />
        </group>
      ))}
      <group position={[0.15, 1.02, 0.55]} rotation={[-0.32, -0.24 + Math.sin(t * 0.7) * 0.05, 0.06]}>
        <Biscuit M={M} r={1.18} />
      </group>
      <group position={[2.55, 0.95, -1.15]} rotation={[0, -0.32, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.9, 1.9, 0.42]} />
          <meshPhysicalMaterial color="#e8930c" roughness={0.34} clearcoat={0.7} clearcoatRoughness={0.35} envMapIntensity={1.1} />
        </mesh>
        <mesh position={[0, 0.62, 0.22]}><boxGeometry args={[1.9, 0.5, 0.02]} /><meshStandardMaterial color="#b81f14" roughness={0.4} /></mesh>
        <group position={[-0.25, -0.32, 0.24]}><Biscuit M={M} r={0.52} /></group>
      </group>
      <Steam M={M} t={t} n={14} spread={3.4} height={1.7} base={0.35} />
    </group>
  );
}

// Shot 2 (5.4-11.7s): sheeter rollers + dough sheet, flour dust
function ShotRollers({M, t}: {M: Mats; t: number}) {
  const lt = t - 5.4;
  return (
    <group>
      <Factory M={M} t={t} sign="SHEETER" signBg="#1d4e89" />
      <Belt M={M} t={t} />
      <Crumbs M={M} seed={8} n={26} />
      {[-2.5, 2.5].map((x, i) => (
        <mesh key={i} material={M.bluePaint} position={[x, 1.35, -0.9]} castShadow receiveShadow>
          <boxGeometry args={[0.34, 3.6, 1.5]} />
        </mesh>
      ))}
      {[1.95, 0.95].map((y, i) => (
        <group key={i} position={[0, y, -0.55]} rotation={[0, 0, Math.PI / 2]}>
          <mesh material={M.steel} rotation={[0, lt * (i ? -2.4 : 2.4), 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.52, 0.52, 4.7, 40]} />
          </mesh>
        </group>
      ))}
      <mesh material={M.dough} position={[0, 1.44, -0.55]} receiveShadow castShadow>
        <boxGeometry args={[4.4, 0.1, 1.15]} />
      </mesh>
      <mesh material={M.dough} position={[0, 0.62, -0.05]} rotation={[0.42, 0, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.07, 1.25]} />
      </mesh>
      <mesh material={M.dough} position={[-1.15, 2.38, -0.55]} scale={[0.85,0.5,0.8]} castShadow receiveShadow>
        <sphereGeometry args={[0.95, 28, 20]} />
      </mesh>
      <mesh material={M.dough} position={[0.8, 2.33, -0.6]} scale={[1.05, 0.45, 0.75]} castShadow receiveShadow>
        <sphereGeometry args={[0.8, 28, 20]} />
      </mesh>
      {[-2.5, 2.5].map((x, i) => (
        <group key={i} position={[x, 1.95, -0.05]} rotation={[0, 0, lt * 2.4]}>
          <mesh material={M.iron} castShadow><cylinderGeometry args={[0.44, 0.44, 0.16, 12]} /></mesh>
        </group>
      ))}
      <mesh material={M.gauge} position={[2.5, 2.9, -0.05]}>
        <circleGeometry args={[0.34, 28]} />
      </mesh>
      <mesh material={M.steelDark} position={[2.5, 2.9, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.37, 0.37, 0.1, 28]} />
      </mesh>
      <Steam M={M} t={t} n={18} spread={4.2} height={1.5} base={1.5} />
    </group>
  );
}

// Shot 3 (11.7-15.25s): rotary cutter + docker pins over biscuit discs, steam
function ShotCutter({M, t}: {M: Mats; t: number}) {
  const lt = t - 11.7;
  const press = Math.abs(Math.sin(lt * 2.6)) * 0.16;
  return (
    <group>
      <Factory M={M} t={t} sign="ROTARY CUTTER" signBg="#6e0d06" />
      <Belt M={M} t={t} />
      <Crumbs M={M} seed={12} />
      {[-3.3, -1.65, 0, 1.65, 3.3].map((bx, i) => (
        <group key={i} position={[bx - (lt * 0.55) % 1.65, 0.13, 0.1]} rotation={[-Math.PI / 2, 0, i * 0.9]}>
          <Biscuit M={M} r={0.72} />
        </group>
      ))}
      <group position={[0, 1.62 - press, -0.35]} rotation={[0, 0, Math.PI / 2]}>
        <mesh material={M.steel} rotation={[0, lt * 3.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.78, 0.78, 4.4, 44]} />
        </mesh>
      </group>
      {Array.from({length: 7}, (_, i) => (
        <mesh key={i} material={M.steelDark} position={[-1.95 + i * 0.65, 1.62 - press, -0.35]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <torusGeometry args={[0.8, 0.055, 10, 40]} />
        </mesh>
      ))}
      {[-2.45, 2.45].map((x, i) => (
        <group key={i}>
          <mesh material={M.bluePaint} position={[x, 1.5, -0.35]} castShadow receiveShadow>
            <boxGeometry args={[0.32, 3.4, 1.3]} />
          </mesh>
          <mesh material={M.redPaint} position={[x, 2.6, 0.42]} castShadow>
            <boxGeometry args={[0.5, 0.62, 0.34]} />
          </mesh>
          {Array.from({length: 6}, (_, j) => (
            <mesh key={j} material={M.iron} position={[x + (j % 3 - 1) * 0.14, 2.6 + (Math.floor(j / 3) - 0.5) * 0.3, 0.6]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.05, 10]} />
            </mesh>
          ))}
        </group>
      ))}
      <mesh material={M.gauge} position={[-2.45, 3.35, 0.36]}>
        <circleGeometry args={[0.3, 28]} />
      </mesh>
      <Steam M={M} t={t} n={30} spread={4.6} height={2.4} base={0.3} />
    </group>
  );
}

function Rig({t}: {t: number}) {
  const {camera, gl, scene} = useThree();
  useMemo(() => {
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.0;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
    const pmrem = new THREE.PMREMGenerator(gl);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.fog = new THREE.Fog('#2a343d', 11, 24);
  }, [gl, scene]);
  const shot = t < 5.4 ? 0 : t < 11.7 ? 1 : 2;
  const lt = shot === 0 ? t : shot === 1 ? t - 5.4 : t - 11.7;
  const dur = shot === 0 ? 5.4 : shot === 1 ? 6.3 : 3.55;
  const p = Math.min(1, lt / dur);
  const ease = 1 - Math.pow(1 - p, 2);
  const dist = [9.8 - ease * 1.6, 10.2 - ease * 1.4, 9.9 - ease * 1.7][shot];
  const ang = [-0.34 + ease * 0.3, 0.3 - ease * 0.34, -0.26 + ease * 0.36][shot];
  const hgt = [3.4 - ease * 0.5, 3.7 - ease * 0.6, 3.5 - ease * 0.7][shot];
  camera.position.set(Math.sin(ang) * dist, hgt, Math.cos(ang) * dist);
  camera.lookAt(0, [1.18, 1.58, 1.22][shot], -0.3);
  return null;
}

export const Pure3DRealistic: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const M = useMats();
  const shot = t < 5.4 ? 0 : t < 11.7 ? 1 : 2;
  const word = WORDS.find(([, a, b]) => t >= a && t < b);
  return (
    <AbsoluteFill style={{background: '#232c34'}}>
      <ThreeCanvas width={720} height={1280} camera={{fov: 42, near: 0.1, far: 60, position: [0, 2.5, 7.6]}} shadows>
        <Rig t={t} />
        <ambientLight intensity={0.22} color="#ffe9c4" />
        <directionalLight position={[4.5, 7, 4]} intensity={2.6} color="#ffd9a0" castShadow
          shadow-mapSize={[2048, 2048]} shadow-camera-left={-7} shadow-camera-right={7}
          shadow-camera-top={7} shadow-camera-bottom={-4} shadow-bias={-0.0004} shadow-radius={4} />
        <directionalLight position={[-5, 3.5, 3]} intensity={0.55} color="#bcd6ff" />
        <pointLight position={[0, 4.2, 1.5]} intensity={26} color="#ffca7a" distance={16} decay={1.8} />
        <pointLight position={[0, 1.2, -2.6]} intensity={14} color="#ff8a3c" distance={10} decay={1.8} />
        {shot === 0 && <ShotHero M={M} t={t} />}
        {shot === 1 && <ShotRollers M={M} t={t} />}
        {shot === 2 && <ShotCutter M={M} t={t} />}
      </ThreeCanvas>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, transparent 52%, rgba(10,14,18,0.55) 100%)', pointerEvents: 'none'}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,190,90,0.10), transparent 30%, transparent 72%, rgba(0,0,0,0.34))', pointerEvents: 'none'}} />
      {t < 3.4 && (
        <div style={{position: 'absolute', top: 64, width: '100%', textAlign: 'center',
          fontFamily: '"Archivo Black", Arial', fontSize: 47, lineHeight: 1.12, color: '#ffd21f',
          textShadow: '0 4px 0 #7a2d00, 0 8px 22px rgba(0,0,0,0.75)', letterSpacing: 0.5}}>
          BISCUIT MEIN<br />CHHED KYUN?!
        </div>
      )}
      {word && (
        <div style={{position: 'absolute', bottom: 205, width: '100%', textAlign: 'center',
          fontFamily: '"Archivo Black", Arial', fontSize: 58,
          color: KEY.has(word[0].toLowerCase().replace(/[^a-z]/g, '')) ? '#ffd21f' : '#ffffff',
          textShadow: '0 4px 0 rgba(0,0,0,0.85), 0 10px 26px rgba(0,0,0,0.8)'}}>
          {word[0]}
        </div>
      )}
    </AbsoluteFill>
  );
};
