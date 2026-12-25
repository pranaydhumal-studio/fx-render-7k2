// SET - 1904 marathon: downtown street kit + detailed open-top 1904 touring car (local, replaces kit sedan
// whose rear view read as a red box) + period street props for object detailing.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon as toon} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import type {CarP} from '../../engine/kits/downtown/street';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20),
  sph = new THREE.SphereGeometry(1, 18, 12), plane = new THREE.PlaneGeometry(1, 1),
  circ = new THREE.CircleGeometry(1, 24), torus = new THREE.TorusGeometry(1, 0.09, 10, 28),
  arc = new THREE.TorusGeometry(1, 0.13, 8, 20, Math.PI), cone = new THREE.ConeGeometry(1, 1, 24);
const M = {
  red: toon({color: '#9c352b'}, 1), redDark: toon({color: '#73241d'}, 1), cream: toon({color: '#efe3c2'}),
  brass: toon({color: '#c9973f', emissive: '#4a3208'}, 1.5), chrome: toon({color: '#d8dde4', emissive: '#30343c'}, 1.5),
  tire: toon({color: '#2a252c'}), wood: toon({color: '#8a5c33'}), woodDark: toon({color: '#5f3d22'}),
  leather: toon({color: '#59301f'}), leatherDk: toon({color: '#4e2818'}), black: toon({color: '#241f26'}),
  iron: toon({color: '#33383e'}), canvas: toon({color: '#3d3630'}),
  glass: new THREE.MeshBasicMaterial({color: '#b9d9ea', transparent: true, opacity: 0.28, depthWrite: false, side: THREE.DoubleSide}),
  lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.7, 1.5, 1.05)}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}),
  smoke: new THREE.MeshBasicMaterial({color: '#e8e2d4', transparent: true, opacity: 0.45, depthWrite: false}),
  dirt: toon({color: '#8a6a44'}), dirtDk: toon({color: '#6f5434'}), dirtLt: toon({color: '#9c7c50'}),
  dust: new THREE.MeshBasicMaterial({color: '#d9bd8f', transparent: true, opacity: 0.16, depthWrite: false}),
};
const B: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]}> =
  ({m, p, s, r}) => <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: [number, number, number]; s: [number, number, number]; r?: [number, number, number]}> =
  ({m, p, s, r}) => <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow />;

/** spoked wheel: tyre torus + rim + 12 wooden spokes + brass hub; spins around z (axle) */
const Wheel: React.FC<{p: [number, number, number]; spin: number; r?: number}> = ({p, spin, r = 0.42}) => (
  <group position={p}>
    <mesh geometry={torus} material={M.tire} scale={r} castShadow />
    <mesh geometry={torus} material={M.cream} scale={r * 0.82} />
    <group rotation={[0, 0, spin]}>
      {Array.from({length: 6}, (_, i) => <B key={i} m={M.wood} p={[0, 0, 0]} s={[0.035, r * 1.62, 0.035]} r={[0, 0, i * Math.PI / 6]} />)}
    </group>
    <C m={M.brass} p={[0, 0, 0]} s={[0.09, 0.12, 0.09]} r={[Math.PI / 2, 0, 0]} />
    <mesh geometry={sph} material={M.brass} scale={0.055} />
  </group>
);

/** Detailed 1904 open touring car. Local: front +x, length 3.5, tub top y~1.0, seat centre x=0.25 (Lorz sits there). */
export const VintageCar: React.FC<{c: CarP; f: number}> = ({c, f}) => {
  const sp = c.spin ?? 0, moving = sp !== 0;
  return (
    <group position={c.p} rotation={[0, c.ry ?? 0, 0]}>
      <mesh geometry={circ} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[1.95, 0.85, 1]} />
      {/* chassis + axles */}
      <B m={M.black} p={[0, 0.34, 0]} s={[3.1, 0.09, 0.9]} />
      {[-1.18, 1.18].map((x) => <C key={x} m={M.iron} p={[x, 0.42, 0]} s={[0.035, 1.35, 0.035]} r={[Math.PI / 2, 0, 0]} />)}
      {/* wheels + fenders */}
      {[-1.18, 1.18].map((x) => [-0.66, 0.66].map((z) => (
        <group key={x + '_' + z}>
          <Wheel p={[x, 0.42, z]} spin={sp} />
          <mesh geometry={arc} material={M.redDark} position={[x, 0.44, z]} scale={[0.52, 0.52, 1.6]} castShadow />
        </group>)))}
      {/* running boards between fenders */}
      {[-0.68, 0.68].map((z) => <group key={z}>
        <B m={M.black} p={[0, 0.4, z]} s={[1.5, 0.045, 0.3]} />
        {[-0.6, -0.3, 0, 0.3, 0.6].map((x) => <B key={x} m={M.iron} p={[x, 0.428, z]} s={[0.05, 0.012, 0.26]} />)}
      </group>)}
      {/* passenger tub: floor, side panels with door outline + handle + trim, rear panel */}
      <B m={M.red} p={[-0.45, 0.55, 0]} s={[2.3, 0.34, 1.24]} />
      {[-0.63, 0.63].map((z) => <group key={z}>
        <B m={M.red} p={[-0.45, 0.86, z]} s={[2.3, 0.34, 0.05]} />
        <B m={M.cream} p={[-0.45, 1.045, z]} s={[2.34, 0.045, 0.07]} />
        <B m={M.redDark} p={[-0.45, 0.7, z * 1.01]} s={[2.3, 0.05, 0.02]} />
        {/* door outline (front door under Lorz) + handle + hinges */}
        <B m={M.redDark} p={[0.25, 0.87, z * 1.03]} s={[0.78, 0.03, 0.015]} />
        <B m={M.redDark} p={[0.25, 0.58, z * 1.03]} s={[0.78, 0.03, 0.015]} />
        <B m={M.redDark} p={[-0.13, 0.72, z * 1.03]} s={[0.03, 0.32, 0.015]} />
        <B m={M.redDark} p={[0.63, 0.72, z * 1.03]} s={[0.03, 0.32, 0.015]} />
        <B m={M.brass} p={[0.52, 0.94, z * 1.06]} s={[0.16, 0.035, 0.035]} />
        {[-0.1, 0.6].map((x) => <B key={x} m={M.iron} p={[x, 0.98, z * 1.04]} s={[0.07, 0.05, 0.03]} />)}
      </group>)}
      <B m={M.red} p={[-1.62, 0.82, 0]} s={[0.06, 0.62, 1.24]} />
      <B m={M.cream} p={[-1.62, 1.15, 0]} s={[0.08, 0.05, 1.28]} />
      {/* bench seats: front (Lorz) + rear, tufted backrests */}
      {[0.25, -0.95].map((x) => <group key={x}>
        <B m={M.leather} p={[x, 0.78, 0]} s={[0.55, 0.13, 1.1]} />
        <B m={M.leather} p={[x - 0.34, 1.02, 0]} s={[0.13, 0.62, 1.1]} r={[0, 0, 0.1]} />
        <C m={M.leather} p={[x - 0.38, 1.34, 0]} s={[0.075, 1.12, 0.075]} r={[Math.PI / 2, 0, 0]} />
        {[-0.36, 0, 0.36].map((z) => <mesh key={z} geometry={sph} material={M.leatherDk} position={[x - 0.26, 1.12, z]} scale={[0.035, 0.05, 0.05]} />)}
      </group>)}
      {/* folded canvas top behind rear seat */}
      <B m={M.canvas} p={[-1.48, 1.08, 0]} s={[0.22, 0.2, 1.05]} r={[0, 0, -0.25]} />
      {[-0.45, 0.45].map((z) => <C key={z} m={M.iron} p={[-1.35, 0.95, z]} s={[0.02, 0.55, 0.02]} r={[0, 0, 0.7]} />)}
      {/* dashboard + steering column/wheel + horn */}
      <B m={M.woodDark} p={[0.78, 0.98, 0]} s={[0.07, 0.34, 1.2]} />
      {[-0.3, 0, 0.3].map((z) => <C key={z} m={M.brass} p={[0.73, 1.04, z]} s={[0.045, 0.03, 0.045]} r={[0, 0, Math.PI / 2]} />)}
      <C m={M.iron} p={[0.62, 0.95, 0.3]} s={[0.025, 0.55, 0.025]} r={[0, 0, 1.05]} />
      <group position={[0.42, 1.12, 0.3]} rotation={[0, 0, 0.5]}>
        <mesh geometry={torus} material={M.woodDark} scale={0.21} castShadow />
        {[0, 2.1, 4.2].map((a) => <B key={a} m={M.iron} p={[0, 0, 0]} s={[0.025, 0.4, 0.025]} r={[0, 0, a]} />)}
        <mesh geometry={sph} material={M.brass} scale={0.045} />
      </group>
      <mesh geometry={sph} material={M.black} position={[0.68, 1.18, 0.58]} scale={0.06} />
      {/* windshield: brass frame + glass, raked */}
      <group position={[0.86, 1.24, 0]} rotation={[0, 0, -0.16]}>
        <mesh geometry={plane} material={M.glass} rotation={[0, Math.PI / 2, 0]} scale={[1.16, 0.4, 1]} />
        <B m={M.brass} p={[0, 0.21, 0]} s={[0.035, 0.035, 1.2]} /><B m={M.brass} p={[0, -0.21, 0]} s={[0.035, 0.035, 1.2]} />
        {[-0.59, 0.59].map((z) => <B key={z} m={M.brass} p={[0, 0, z]} s={[0.035, 0.44, 0.035]} />)}
        <B m={M.brass} p={[0, 0, 0]} s={[0.025, 0.4, 0.025]} />
      </group>
      {/* hood with side vents + top hinge line + leather strap */}
      <B m={M.red} p={[1.28, 0.82, 0]} s={[0.85, 0.42, 1.02]} />
      <B m={M.redDark} p={[1.28, 1.045, 0]} s={[0.87, 0.04, 1.04]} />
      {[-0.52, 0.52].map((z) => <group key={z}>
        {[0, 1, 2, 3, 4].map((i) => <B key={i} m={M.redDark} p={[1.08 + i * 0.13, 0.86, z]} s={[0.06, 0.2, 0.015]} />)}
        <B m={M.leatherDk} p={[1.28, 0.82, z]} s={[0.07, 0.46, 0.02]} />
      </group>)}
      {/* brass grille with vertical slats + cap */}
      <B m={M.brass} p={[1.74, 0.8, 0]} s={[0.07, 0.58, 0.92]} />
      {[-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((z) => <B key={z} m={M.black} p={[1.785, 0.8, z]} s={[0.02, 0.5, 0.05]} />)}
      <C m={M.brass} p={[1.7, 1.13, 0]} s={[0.05, 0.09, 0.05]} />
      <mesh geometry={sph} material={M.brass} position={[1.7, 1.2, 0]} scale={0.045} />
      {/* brass headlamps on stalks + side lamps */}
      {[-0.58, 0.58].map((z) => <group key={z}>
        <C m={M.iron} p={[1.52, 0.95, z]} s={[0.022, 0.42, 0.022]} r={[0, 0, -0.35]} />
        <C m={M.brass} p={[1.66, 1.18, z]} s={[0.13, 0.2, 0.13]} r={[0, 0, Math.PI / 2]} />
        <mesh geometry={circ} material={M.lamp} position={[1.77, 1.18, z]} rotation={[0, Math.PI / 2, 0]} scale={0.105} />
        <mesh geometry={torus} material={M.brass} position={[1.77, 1.18, z]} rotation={[0, Math.PI / 2, 0]} scale={0.115} />
      </group>)}
      {[-0.66, 0.66].map((z) => <group key={z}>
        <B m={M.brass} p={[0.8, 1.22, z]} s={[0.11, 0.16, 0.11]} />
        <mesh geometry={plane} material={M.lamp} position={[0.86, 1.22, z]} rotation={[0, Math.PI / 2, 0]} scale={0.08} />
      </group>)}
      {/* spare wheel on rear + number plate + exhaust */}
      <group position={[-1.78, 0.78, 0]} rotation={[0, Math.PI / 2, 0]}><Wheel p={[0, 0, 0]} spin={0} r={0.36} /></group>
      <B m={M.cream} p={[-1.86, 0.38, 0]} s={[0.03, 0.17, 0.42]} />
      <C m={M.iron} p={[-1.5, 0.22, -0.45]} s={[0.035, 0.7, 0.035]} r={[0, 0, Math.PI / 2]} />
      {moving && [0, 1, 2].map((i) => { const k = ((f * 0.09 + i / 3) % 1);
        return <mesh key={i} geometry={sph} material={M.smoke} position={[-1.95 - k * 0.9, 0.26 + k * 0.35, -0.45]} scale={0.09 + k * 0.17} />; })}
    </group>
  );
};

/** period street props: crates, barrels, lamp posts, bunting + 1904 banner (kept clear of runners' legs) */
const Props: React.FC = () => (
  <group>
    {[[-6.8, 6.9], [7.4, 6.9], [4.9, 6.95]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>
      <C m={M.iron} p={[0, 1.7, 0]} s={[0.045, 3.4, 0.045]} />
      <C m={M.iron} p={[0, 0.18, 0]} s={[0.16, 0.36, 0.16]} />
      <B m={M.brass} p={[0, 3.55, 0]} s={[0.3, 0.42, 0.3]} />
      <mesh geometry={plane} material={M.lamp} position={[0, 3.55, 0.16]} scale={0.22} />
      <mesh geometry={sph} material={M.iron} position={[0, 3.85, 0]} scale={[0.24, 0.12, 0.24]} />
    </group>)}
    {[[-3.4, 6.75], [6.3, 6.8], [3.1, 6.7]].map(([x, z], i) => <group key={'b' + i} position={[x, 0, z]} rotation={[0, i * 0.7, 0]}>
      <C m={M.wood} p={[0, 0.42, 0]} s={[0.34, 0.84, 0.34]} />
      {[0.14, 0.42, 0.7].map((y) => <mesh key={y} geometry={torus} material={M.iron} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.345} />)}
      <C m={M.woodDark} p={[0, 0.85, 0]} s={[0.32, 0.04, 0.32]} />
    </group>)}
    {[[-2.2, 6.85], [5.4, 6.75]].map(([x, z], i) => <group key={'c' + i} position={[x, 0, z]} rotation={[0, i ? -0.4 : 0.3, 0]}>
      <B m={M.wood} p={[0, 0.3, 0]} s={[0.62, 0.6, 0.62]} />
      <B m={M.woodDark} p={[0, 0.3, 0.32]} s={[0.66, 0.09, 0.02]} /><B m={M.woodDark} p={[0, 0.3, 0.32]} s={[0.09, 0.64, 0.02]} />
      <B m={M.wood} p={[0.08, 0.85, 0]} s={[0.48, 0.46, 0.48]} />
      <B m={M.woodDark} p={[0.08, 0.85, 0.25]} s={[0.52, 0.07, 0.02]} />
    </group>)}
    {/* bunting across the street, high above heads */}
    {[-2.5, 3.5].map((x) => <group key={'bn' + x} position={[x, 0, 0]}>
      {Array.from({length: 13}, (_, i) => { const zz = 5.2 + i * 0.55, yy = 4.6 - Math.sin(i / 12 * Math.PI) * 0.45;
        return <mesh key={i} geometry={plane} material={toon({color: ['#c8432a', '#f2e3c0', '#2f6f73', '#e9b64a'][i % 4]})}
          position={[0, yy, zz]} rotation={[0, Math.PI / 2, 0]} scale={[0.34, 0.42, 1]} />; })}
    </group>)}
  </group>
);


/** 1904 street dressing: dirt road over the asphalt (no lane paint), wheel ruts, wooden boardwalk + porch
 *  posts in front of the storefronts, and drifting dust puffs kicked up along the road. */
const DirtStreet: React.FC<{f: number; st: Stage}> = ({f, st}) => (
  <group>
    <mesh geometry={plane} material={M.dirt} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 13.2]} scale={[56, 10.2, 1]} receiveShadow />
    {Array.from({length: 26}, (_, i) => { const x = -24 + (i * 37 % 48), z = 8.8 + (i * 53 % 88) / 10;
      return <mesh key={'p' + i} geometry={circ} material={i % 2 ? M.dirtDk : M.dirtLt} rotation={[-Math.PI / 2, 0, 0]}
        position={[x, 0.016, z]} scale={[0.9 + (i % 4) * 0.45, 0.4 + (i % 3) * 0.22, 1]} />; })}
    {[9.0, 10.1, 11.6, 12.7].map((z) => <B key={'rut' + z} m={M.dirtDk} p={[0, 0.014, z]} s={[56, 0.008, 0.22]} />)}
    {/* wooden boardwalk over the sidewalk */}
    <mesh geometry={plane} material={M.wood} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 6.25]} scale={[56, 4.1, 1]} receiveShadow />
    {Array.from({length: 40}, (_, i) => <B key={'pl' + i} m={M.woodDark} p={[-27.3 + i * 1.4, 0.024, 6.25]} s={[0.07, 0.008, 4.1]} />)}
    {/* porch posts + beam in front of storefronts */}
    {Array.from({length: 13}, (_, i) => -18 + i * 3).map((x) => <group key={'post' + x}>
      <B m={M.woodDark} p={[x, 1.6, 5.55]} s={[0.16, 3.2, 0.16]} />
      <B m={M.woodDark} p={[x, 3.05, 5.55]} s={[0.3, 0.14, 0.3]} />
    </group>)}
    <B m={M.woodDark} p={[0, 3.62, 5.55]} s={[40, 0.16, 0.18]} />
    {/* dust puffs drifting along the road + thicker cloud behind any moving car */}
    {Array.from({length: 14}, (_, i) => { const k = ((f * 0.006 + i / 14) % 1);
      return <mesh key={'d' + i} geometry={sph} material={M.dust}
        position={[-13 + k * 26, 0.3 + (i % 4) * 0.18, 9.6 + (i % 5) * 0.75]} scale={[0.55 + (i % 3) * 0.25, 0.3, 0.45]} />; })}
    {st.cars.map((c, ci) => (c.spin ?? 0) !== 0 && [0, 1, 2, 3].map((i) => { const k = ((f * 0.05 + i / 4) % 1);
      return <mesh key={'cd' + ci + i} geometry={sph} material={M.dust}
        position={[c.p[0] - 1.9 - k * 2.2, 0.3 + k * 0.55, c.p[2] + (i % 2 ? 0.4 : -0.4)]} scale={0.3 + k * 0.5} />; }))}
  </group>
);



let towerTex: THREE.CanvasTexture | null = null;
function getTowerTex() {
  if (towerTex) return towerTex;
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 384;
  const g = cv.getContext('2d')!; g.strokeStyle = '#33261f'; g.fillStyle = '#33261f'; g.lineWidth = 13; g.lineCap = 'round';
  const leg = (sx: number) => { g.beginPath(); g.moveTo(128 + sx * 16, 70); g.quadraticCurveTo(128 + sx * 34, 220, 128 + sx * 92, 378); g.stroke(); };
  leg(1); leg(-1);
  g.lineWidth = 7;
  for (const [y, w] of [[150, 52], [205, 68], [262, 84], [320, 100]] as const) { g.beginPath(); g.moveTo(128 - w, y); g.lineTo(128 + w, y); g.stroke();
    g.beginPath(); g.moveTo(128 - w, y); g.lineTo(128 + w * 0.82, y + 52); g.moveTo(128 + w, y); g.lineTo(128 - w * 0.82, y + 52); g.stroke(); }
  g.fillRect(88, 196, 80, 13); g.fillRect(104, 118, 48, 11);
  g.beginPath(); g.moveTo(128, 118); g.lineTo(128, 26); g.stroke();
  g.beginPath(); g.arc(128, 20, 8, 0, 7); g.fill();
  g.beginPath(); g.arc(128, 378, 74, Math.PI, 0); g.lineWidth = 11; g.stroke();
  towerTex = new THREE.CanvasTexture(cv); return towerTex;
}

/** Eiffel tower silhouette from tapered lattice legs + decks + spire, Paris cafe props, cash on table. */
const ironDk = toon({color: '#33261f'});
const Paris: React.FC<{f: number}> = ({f}) => {
  const leg = (sx: number, sz: number) => (
    <group>
      <B m={ironDk} p={[1.5 + sx * 1.55, 1.6, 3.2 + sz * 1.55]} s={[0.22, 3.6, 0.22]} r={[sz * 0.32, 0, -sx * 0.32]} />
      <B m={ironDk} p={[1.5 + sx * 0.72, 4.6, 3.2 + sz * 0.72]} s={[0.16, 3.0, 0.16]} r={[sz * 0.2, 0, -sx * 0.2]} />
      <B m={ironDk} p={[1.5 + sx * 0.3, 7.2, 3.2 + sz * 0.3]} s={[0.11, 2.6, 0.11]} r={[sz * 0.1, 0, -sx * 0.1]} />
    </group>);
  return (
  <group>
    <mesh geometry={plane} position={[1.85, 1.62, 4.7]} scale={[2.15, 3.24, 1]}>
      <meshBasicMaterial map={getTowerTex()} transparent alphaTest={0.4} side={THREE.DoubleSide} />
    </mesh>
    {/* cafe tables with umbrellas along the sidewalk */}
    {[[-3.6, 7.6], [2.8, 7.6], [6.4, 7.6]].map(([x, z], i) => <group key={'cf' + i} position={[x, 0, z]}>
      <C m={M.cream} p={[0, 0.72, 0]} s={[0.55, 0.05, 0.55]} />
      <C m={M.iron} p={[0, 0.36, 0]} s={[0.04, 0.72, 0.04]} />
      <C m={M.iron} p={[0, 1.35, 0]} s={[0.03, 1.9, 0.03]} />
      <mesh geometry={sph} material={toon({color: i % 2 ? '#2f6f73' : '#c8432a'})} position={[0.02 * Math.sin(f * 0.42 + i * 2), 2.05, 0]} rotation={[0, 0, 0.05 + 0.035 * Math.sin(f * 0.42 + i * 2 - 0.6)]} scale={[1.05, 0.32, 1.05]} castShadow />
      {[-0.85, 0.85].map((cx) => <group key={cx} position={[cx, 0, 0.25]}>
        <B m={M.wood} p={[0, 0.45, 0]} s={[0.42, 0.05, 0.42]} />
        <B m={M.wood} p={[0, 0.75, cx > 0 ? -0.2 : 0.2]} s={[0.42, 0.55, 0.05]} />
        <B m={M.woodDark} p={[0, 0.22, 0]} s={[0.36, 0.44, 0.36]} />
      </group>)}
    </group>)}
    {/* deal table between the two men: cash stacks + fake order paper */}
    <group position={[-0.2, 0, 10.35]}>
      <C m={M.cream} p={[0, 0.74, 0]} s={[0.62, 0.05, 0.62]} />
      <C m={M.iron} p={[0, 0.37, 0]} s={[0.045, 0.74, 0.045]} />
      {[[-0.28, 0.1], [0.05, -0.18], [0.3, 0.16]].map(([x, z], i) => <group key={'cash' + i} position={[x, 0.8, z]} rotation={[0, i * 0.5, 0]}>
        <B m={toon({color: '#7fae6a'})} p={[0, 0.05, 0]} s={[0.34, 0.1, 0.18]} />
        <B m={M.cream} p={[0, 0.05, 0]} s={[0.1, 0.105, 0.185]} />
      </group>)}
      <B m={M.cream} p={[-0.05, 0.78, 0.32]} s={[0.4, 0.012, 0.28]} r={[0, 0.4, 0]} />
      <mesh geometry={sph} material={M.red} position={[0.08, 0.8, 0.38]} scale={[0.06, 0.02, 0.06]} />
    </group>
    {/* wind dust: every particle drifts the same +x direction as hat/coat flutter */}
    {Array.from({length: 16}, (_, i) => { const k = ((f * 0.008 + i / 16) % 1);
      return <mesh key={'wd' + i} geometry={sph} material={M.dust}
        position={[-7 + k * 15, 0.18 + (i % 5) * 0.22 + 0.06 * Math.sin(f * 0.2 + i), 8.2 + (i % 4) * 0.55]}
        scale={[0.3 + (i % 3) * 0.12, 0.1, 0.22]} />; })}
  </group>);
};

const HairaanProp: React.FC<{f:number}> = ({f}) => (<group position={[0.3,0,7.7]} scale={0.68}>
 <mesh geometry={plane} material={toon({color:'#e8dcc8'})} rotation={[-Math.PI/2,0,0]} position={[0,0.03,0.8]} scale={[8.5,3.6,1]} receiveShadow />
 <group position={[0.7,0,-0.3]}>
   {[-1.85,1.85].map(x=>(<group key={x} position={[x,0,0]}>
     <C m={toon({color:'#d8c9a8'})} p={[0,2.1,0]} s={[0.42,4.2,0.42]} />
     <B m={toon({color:'#b89b6a'})} p={[0,4.32,0]} s={[1.0,0.28,1.0]} />
     <B m={toon({color:'#b89b6a'})} p={[0,0.16,0]} s={[1.0,0.32,1.0]} />
     {[0.9,1.7,2.5,3.3].map(y=><mesh key={y} geometry={torus} material={toon({color:'#b89b6a'})} position={[0,y,0]} rotation={[Math.PI/2,0,0]} scale={0.44} />)}
   </group>))}
   <B m={toon({color:'#d8c9a8'})} p={[0,4.72,0]} s={[4.9,0.55,1.0]} />
   <mesh geometry={cone} material={toon({color:'#a33b2e'})} position={[0,5.35,0]} rotation={[0,Math.PI/4,0]} scale={[3.6,0.85,0.85]} />
   <group position={[-0.82,1.95,0.28]} rotation={[0,0.5,0]}>
     <B m={M.woodDark} p={[0,0,0]} s={[1.55,3.9,0.14]} />
     {[-0.45,0,0.45].map(x=><B key={x} m={M.wood} p={[x,0,0.09]} s={[0.3,3.6,0.05]} />)}
     <mesh geometry={sph} material={M.brass} position={[0.58,0,0.18]} scale={0.13} />
   </group>
   <group position={[0.82,1.95,0.28]} rotation={[0,-0.5,0]}>
     <B m={M.woodDark} p={[0,0,0]} s={[1.55,3.9,0.14]} />
     {[-0.45,0,0.45].map(x=><B key={x} m={M.wood} p={[x,0,0.09]} s={[0.3,3.6,0.05]} />)}
     <mesh geometry={sph} material={M.brass} position={[-0.58,0,0.18]} scale={0.13} />
   </group>
 </group>
 <group position={[-0.15,0,1.7]} scale={1.0}>
   <B m={toon({color:'#8d99ae'})} p={[0,0.55,0]} s={[1.15,1.1,0.9]} />
   <B m={toon({color:'#6c7a89'})} p={[0,1.18,0]} s={[1.35,0.18,1.05]} />
   <group position={[0,2.15,0]} rotation={[0,0.35*Math.sin(f*0.05),0]}>
     <mesh geometry={sph} material={toon({color:'#e8c39a'})} scale={[0.62,0.78,0.58]} castShadow />
     <mesh geometry={cone} material={toon({color:'#e8c39a'})} position={[0.72,0,0.18]} rotation={[0,0,-Math.PI/2]} scale={[0.16,0.55,0.16]} />
     <mesh geometry={cone} material={toon({color:'#e8c39a'})} position={[-0.72,0,-0.18]} rotation={[0,0,Math.PI/2]} scale={[0.16,0.55,0.16]} />
     {[-0.3,0.3].map(x=><mesh key={x} geometry={sph} material={M.black} position={[x,0.22,0.52]} scale={0.09} />)}
     {[-0.3,0.3].map(x=><mesh key={'b'+x} geometry={sph} material={M.black} position={[x,0.22,-0.52]} scale={0.09} />)}
     <mesh geometry={cone} material={toon({color:'#f2f2f2'})} position={[0,-0.75,0.3]} rotation={[Math.PI,0,0]} scale={[0.5,0.95,0.35]} />
     <mesh geometry={cone} material={toon({color:'#f2f2f2'})} position={[0,-0.75,-0.3]} rotation={[Math.PI,0,0]} scale={[0.5,0.95,0.35]} />
     <mesh geometry={torus} material={toon({color:'#27a04c'})} position={[0,0.62,0]} rotation={[Math.PI/2.4,0,0]} scale={0.55} />
   </group>
   <group position={[0.95,1.55,0.35]} rotation={[0,0,0.4]}>
     <mesh geometry={torus} material={M.brass} scale={0.22} />
     <C m={M.brass} p={[0,-0.42,0]} s={[0.06,0.55,0.06]} />
     <B m={M.brass} p={[0.14,-0.62,0]} s={[0.24,0.09,0.06]} />
     <B m={M.brass} p={[0.12,-0.42,0]} s={[0.2,0.09,0.06]} />
   </group>
 </group>
 <group position={[-2.45,0,1.65]} rotation={[0,0.3,0]} scale={0.9}>
   <B m={toon({color:'#ffffff'})} p={[0,2.0,0]} s={[1.7,2.5,0.1]} />
   <B m={toon({color:'#c0392b'})} p={[0,3.02,0.07]} s={[1.7,0.5,0.05]} />
   {Array.from({length:4},(_,r)=>Array.from({length:5},(_,c)=><B key={r+'_'+c} m={toon({color:(r*5+c)===0?'#ffd21f':'#dfe9f5'})} p={[-0.6+c*0.3,2.45-r*0.38,0.07]} s={[0.24,0.3,0.04]} />))}
   <C m={M.woodDark} p={[-0.6,0.4,0]} s={[0.08,0.9,0.08]} /><C m={M.woodDark} p={[0.6,0.4,0]} s={[0.08,0.9,0.08]} />
 </group>
</group>);

export const SetBefore: React.FC<P> = ({st, tod, f}) => (<>
  <Town tod={tod} /><StreetClock hours={st.clock} /><HairaanProp f={f} /><Props />
  
</>);
export const SetAfter: React.FC<P> = () => null;
