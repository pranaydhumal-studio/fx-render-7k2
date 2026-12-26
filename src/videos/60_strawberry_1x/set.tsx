// SET - 1904 marathon: downtown street kit + detailed open-top 1904 touring car (local, replaces kit sedan
// whose rear view read as a red box) + period street props for object detailing.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon as toon} from '../../engine/look/look';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {shotAt} from '../../engine/core/clock';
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

// ---- text board helper (canvas texture, uncropped signs per PROMPT.md) ----
const texCache: Record<string, THREE.CanvasTexture> = {};
function textTex(txt: string, bg: string, fg: string) {
  const key = txt + bg + fg;
  if (texCache[key]) return texCache[key];
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 256;
  const g = cv.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(10, 10, 492, 236);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
  const lines = txt.split('\n');
  g.font = `900 ${lines.length > 2 ? 54 : 72}px Arial, sans-serif`;
  lines.forEach((ln, i) => g.fillText(ln, 256, 128 + (i - (lines.length - 1) / 2) * 78));
  const t = new THREE.CanvasTexture(cv); texCache[key] = t; return t;
}
const Board: React.FC<{txt: string; bg: string; fg: string; p: [number,number,number]; s: [number,number]; r?: [number,number,number]}> =
  ({txt, bg, fg, p, s: sc, r}) => (
    <group position={p} rotation={r}>
      <B m={M.woodDark} p={[0, 0, -0.04]} s={[sc[0] + 0.1, sc[1] + 0.1, 0.06]} />
      <mesh geometry={plane} position={[0, 0, 0.01]} scale={[sc[0], sc[1], 1]}>
        <meshBasicMaterial map={textTex(txt, bg, fg)} />
      </mesh>
    </group>);

// ---- REAL props (Pranay 16:10): glossy detailed fruit, correct real-world scale ----
// Strawberry unit height ~1.0 (hand-size at s=0.45, giant only s11 at s=4.4).
const strawMat = new THREE.MeshPhysicalMaterial({color: '#d90429', roughness: 0.26, clearcoat: 0.9, clearcoatRoughness: 0.25});
const strawPit = new THREE.MeshStandardMaterial({color: '#8f0218', roughness: 0.5});
const acheneMat = new THREE.MeshStandardMaterial({color: '#ffe9a8', roughness: 0.45});
const leafMat = new THREE.MeshStandardMaterial({color: '#1e8a46', roughness: 0.55});
const leafDk = new THREE.MeshStandardMaterial({color: '#14632f', roughness: 0.6});
const bananaMat = new THREE.MeshStandardMaterial({color: '#f6c90e', roughness: 0.42});
const bananaMat2 = new THREE.MeshStandardMaterial({color: '#eab308', roughness: 0.48});
const ridgeMat = new THREE.MeshStandardMaterial({color: '#c78f06', roughness: 0.55});
const steelMat = new THREE.MeshStandardMaterial({color: '#b9c2cc', roughness: 0.3, metalness: 0.85});
const brassMat = new THREE.MeshStandardMaterial({color: '#c9973f', roughness: 0.32, metalness: 0.8});
const ironMat = new THREE.MeshStandardMaterial({color: '#3a4048', roughness: 0.45, metalness: 0.7});

const Strawberry: React.FC<{p: [number,number,number]; s?: number; f: number; achenes?: number; r?: [number,number,number]}> =
({p, s: sc = 1, f, achenes = 70, r}) => {
  const rows = Math.max(5, Math.round(achenes / 9));
  const seeds: React.ReactNode[] = [];
  for (let row = 0; row < rows; row++) {
    const yy = 0.34 - row * (0.72 / Math.max(1, rows - 1));
    const taper = yy > 0 ? Math.sqrt(Math.max(0.15, 1 - (yy / 0.5) ** 2)) : Math.max(0.18, 1 - (-yy / 0.58) * 0.8);
    const rx = 0.335 * taper, rz = 0.30 * taper;
    const n = Math.max(3, Math.round(9 * taper));
    for (let i = 0; i < n; i++) {
      const th = -1.25 + (2.5 * (i + (row % 2) * 0.5)) / n;
      const x = Math.sin(th) * rx, z = Math.cos(th) * rz;
      seeds.push(<group key={row + '_' + i} position={[x, yy, z]} rotation={[0.15, th, 0]}>
        <mesh geometry={sph} material={strawPit} scale={[0.024, 0.034, 0.010]} />
        <mesh geometry={sph} material={acheneMat} position={[0, 0, 0.008]} scale={[0.014, 0.025, 0.011]} />
      </group>);
    }
  }
  return (<group position={p} scale={sc} rotation={r ?? [0, -0.15, 0.05 * Math.sin(f * 0.07)]}>
    <mesh geometry={sph} material={strawMat} position={[0, 0.08, 0]} scale={[0.34, 0.40, 0.30]} />
    <mesh geometry={cone} material={strawMat} position={[0, -0.28, 0]} rotation={[Math.PI, 0, 0]} scale={[0.27, 0.56, 0.24]} />
    <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.32, depthWrite: false})}
      position={[-0.15, 0.22, 0.26]} scale={[0.07, 0.16, 0.02]} rotation={[0, -0.4, 0.35]} />
    {seeds}
    {[0,1,2,3,4,5,6,7].map(i => { const a = i * Math.PI / 4;
      return <mesh key={'leaf'+i} geometry={cone} material={i % 2 ? leafMat : leafDk}
        position={[Math.cos(a) * 0.20, 0.47, Math.sin(a) * 0.17]}
        rotation={[Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25]} scale={[0.085, 0.34, 0.03]} />; })}
    <C m={leafDk} p={[0.03, 0.60, 0]} s={[0.028, 0.24, 0.028]} r={[0, 0, -0.35]} />
  </group>);
};

// Banana bunch unit ~1.1 wide x 0.95 tall: 7 curved ridged bananas from one crown.
const BananaBunch: React.FC<{p: [number,number,number]; s?: number; f: number; r?: [number,number,number]}> =
({p, s: sc = 1, f, r}) => {
  const bananas: React.ReactNode[] = [];
  [-1, -0.66, -0.33, 0, 0.33, 0.66, 1].forEach((dir, bi) => {
    const z = (bi % 3 - 1) * 0.11, segs: React.ReactNode[] = [];
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      const x = dir * (0.04 + 0.30 * t), y = 0.40 - 0.66 * t + 0.34 * t * t;
      const w = 0.135 - 0.05 * t;
      segs.push(<group key={i} position={[x, y, z]} rotation={[0, 0, dir * (0.15 + 0.75 * t)]}>
        <mesh geometry={sph} material={bi % 2 ? bananaMat : bananaMat2} scale={[w, 0.19, w * 0.92]} />
        <mesh geometry={box} material={ridgeMat} position={[0, 0, w * 0.92]} scale={[0.022, 0.28, 0.014]} />
        <mesh geometry={box} material={ridgeMat} position={[w * 0.75, 0, w * 0.55]} scale={[0.012, 0.26, 0.012]} />
      </group>);
    }
    const tipX = dir * 0.37, tipY = 0.10;
    bananas.push(<group key={bi}>{segs}
      <mesh geometry={sph} material={toon({color: '#5f3d22'})} position={[tipX, tipY, z]} scale={0.035} />
    </group>);
  });
  return (<group position={p} scale={sc} rotation={r ?? [0, 0.2, 0.06 * Math.sin(f * 0.08)]}>
    {bananas}
    <C m={toon({color: '#6b8e23'})} p={[0, 0.52, 0]} s={[0.09, 0.30, 0.09]} r={[0, 0, 0.18]} />
    <C m={toon({color: '#a8b56b'})} p={[-0.03, 0.66, 0]} s={[0.085, 0.04, 0.085]} r={[0, 0, 0.18]} />
  </group>);
};

/** PROMPT.md set: L1 market stall always; L4 lab board s05/s09; L3 banana tree s06/s07;
 *  L2 giant strawberry s11; PASS s07 / FAIL s09 stamps; tarazu s12. NO shadows (exp noshadow). */
const HairaanProp: React.FC<{f: number; shot: string}> = ({f, shot}) => (<group position={[0.75,0,7.7]} scale={0.68}>
 <mesh geometry={plane} material={toon({color:'#fff3d6'})} rotation={[-Math.PI/2,0,0]} position={[0,0.03,0.8]} scale={[8.5,3.6,1]} />
 <group position={[0,0,0.15]}>
   <B m={M.wood} p={[0,1.5,0]} s={[5.4,0.18,1.9]} />
   {[-2.45,2.45].map(x=>[-0.75,0.75].map(z=><B key={x+'_'+z} m={M.woodDark} p={[x,0.72,z]} s={[0.18,1.45,0.18]} />))}
   <B m={toon({color:'#27a04c'})} p={[0,3.85,-0.45]} s={[5.8,0.16,2.0]} r={[0.16,0,0]} />
   {[0,1,2,3,4,5,6].map(i=><B key={'aw'+i} m={toon({color:i%2?'#ffffff':'#27a04c'})} p={[-2.5+i*0.83,3.96,-0.1]} s={[0.8,0.14,1.15]} r={[0.16,0,0]} />)}
   {[-2.65,2.65].map(x=><C key={'pole'+x} m={M.iron} p={[x,2.7,0.35]} s={[0.07,2.4,0.07]} />)}
   {[-1.9,-0.65,0.65,1.9].map((x,i)=>(<group key={'crate'+i} position={[x,1.82,0.45]}>
     {[0.16,0.34,0.52].map(y=><B key={'fs'+y} m={M.wood} p={[0,y-0.34,0.44]} s={[1.08,0.11,0.04]} />)}
     {[0.16,0.34,0.52].map(y=><B key={'bs'+y} m={M.wood} p={[0,y-0.34,-0.44]} s={[1.08,0.11,0.04]} />)}
     {[-0.52,0.52].map(dx=><group key={'side'+dx}>{[0.16,0.34,0.52].map(y=><B key={y} m={M.woodDark} p={[dx,y-0.34,0]} s={[0.04,0.11,0.88]} />)}</group>)}
     {[-0.52,0.52].map(dx=>[-0.42,0.42].map(dz=><B key={'post'+dx+dz} m={M.woodDark} p={[dx,-0.05,dz]} s={[0.09,0.62,0.09]} />))}
     <B m={M.woodDark} p={[0,-0.36,0]} s={[1.05,0.07,0.85]} />
     {i===0 && [-0.32,0,0.32].map(dx=>[-0.18,0.16].map(dz=><group key={'org'+dx+dz} position={[dx,0.30,dz]}>
       <mesh geometry={sph} material={new THREE.MeshStandardMaterial({color:'#f07d12',roughness:0.5})} scale={0.17} />
       <mesh geometry={cone} material={leafMat} position={[0.05,0.17,0]} rotation={[0,0,-0.7]} scale={[0.05,0.16,0.02]} /></group>))}
     {i===1 && [-0.34,-0.12,0.12,0.34].map((dx,j)=><Strawberry key={'cs'+j} p={[dx,0.34,j%2?0.14:-0.12]} s={0.36} f={f} achenes={36} r={[0.2,j*0.8,0.15]} />)}
     {i===2 && <BananaBunch p={[0,0.52,0]} s={0.78} f={f} r={[0,0.3,0]} />}
     {i===3 && [-0.3,0,0.3].map(dx=>[0,1,2].map(j=><mesh key={'grp'+dx+j} geometry={sph}
       material={new THREE.MeshStandardMaterial({color:'#7b2d8b',roughness:0.3})} position={[dx+(j-1)*0.13,0.26+j*0.10,0.05]} scale={0.115} />))}
   </group>))}
 </group>
 <Board txt={'STRAWBERRY\n₹120'} bg="#fff7e0" fg="#c0392b" p={[-1.45,2.82,0.75]} s={[1.15,0.6]} r={[0,0.18,0]} />
 <Board txt={'KELA ₹60\nDARJAN'} bg="#fff7e0" fg="#1e7a3c" p={[1.65,2.82,0.75]} s={[1.15,0.6]} r={[0,-0.18,0]} />
 <C m={M.woodDark} p={[-1.45,2.25,0.68]} s={[0.045,0.65,0.045]} /><C m={M.woodDark} p={[1.65,2.25,0.68]} s={[0.045,0.65,0.045]} />
 {/* tarazu FRONT of counter, fully visible between characters, needle swings s12 */}
 <group position={[-0.55,1.59,1.78]} scale={1.28}>
   <B m={ironMat} p={[0,0.04,0]} s={[0.62,0.09,0.44]} />
   {[-0.26,0.26].map(x=>[-0.16,0.16].map(z=><mesh key={'foot'+x+z} geometry={sph} material={ironMat} position={[x,-0.02,z]} scale={0.05} />))}
   <C m={steelMat} p={[0,0.48,0]} s={[0.045,0.88,0.045]} />
   <mesh geometry={sph} material={brassMat} position={[0,1.02,0]} scale={0.075} />
   <C m={brassMat} p={[0,0.16,0]} s={[0.11,0.10,0.11]} />
   <group position={[0,0.94,0]} rotation={[0,0,shot==='s12tarazu' ? 0.13*Math.sin(f*0.22) : 0.04]}>
     <B m={brassMat} p={[0,0,0]} s={[1.55,0.045,0.045]} />
     {[-0.72,0.72].map(x=><mesh key={'end'+x} geometry={sph} material={brassMat} position={[x,0,0]} scale={0.05} />)}
     {[-0.68,0.68].map(x=>(<group key={'pan'+x} position={[x,0,0]}>
       {[-0.30,0,0.30].map(a=><C key={'chain'+a} m={steelMat} p={[a*0.55,-0.20,0]} s={[0.012,0.44,0.012]} r={[0,0,a]} />)}
       <C m={brassMat} p={[0,-0.44,0]} s={[0.36,0.055,0.36]} />
       <mesh geometry={torus} material={brassMat} position={[0,-0.41,0]} rotation={[Math.PI/2,0,0]} scale={0.35} />
     </group>))}
     <Strawberry p={[-0.78,-0.20,0.05]} s={0.34} f={f} achenes={36} />
     <Strawberry p={[-0.56,-0.20,-0.06]} s={0.30} f={f} achenes={36} r={[0.2,1.2,0.2]} />
     <group position={[0.68,-0.34,0]}><C m={ironMat} p={[0,0.07,0]} s={[0.13,0.15,0.13]} />
       <mesh geometry={torus} material={ironMat} position={[0,0.19,0]} scale={0.07} /></group>
   </group>
   <C m={toon({color:'#ffffff'})} p={[0,0.64,0.10]} s={[0.18,0.035,0.18]} r={[Math.PI/2,0,0]} />
   {[0,1,2,3,4].map(i=><B key={'tick'+i} m={M.black} p={[Math.sin(-0.9+i*0.45)*0.13,0.64+Math.cos(-0.9+i*0.45)*0.13,0.13]} s={[0.018,0.05,0.01]} r={[0,0,0.9-i*0.45]} />)}
   <B m={M.black} p={[0.045,0.70,0.135]} s={[0.025,0.19,0.015]} r={[0,0,shot==='s12tarazu' ? -0.5+0.35*Math.sin(f*0.22) : -0.5]} />
 </group>
 {[-1.55,-1.28].map((x,i)=>(<group key={'weight'+i} position={[x,1.59,1.78]}>
   <C m={ironMat} p={[0,0.09+i*0.03,0]} s={[0.15-i*0.035,0.18+i*0.06,0.15-i*0.035]} />
   <mesh geometry={torus} material={ironMat} position={[0,0.24+i*0.06,0]} scale={0.075-i*0.015} /></group>))}
 {shot !== 's11giant' && <group><C m={M.woodDark} p={[-1.62,3.55,0.95]} s={[0.018,0.55,0.018]} /><BananaBunch p={[-1.62,2.72,0.95]} s={1.02} f={f} /></group>}
 {shot !== 's11giant' && <Strawberry p={[1.45,1.84,1.30]} s={0.48} f={f} achenes={80} />}
 {(shot==='s05lab' || shot==='s09fail') && <group position={[-2.0,0,1.5]}>
   <Board txt={'EK PHOOL\nEK OVARY\n= BERRY'} bg="#ffffff" fg="#1a3a6b" p={[0,2.8,0]} s={[1.7,1.35]} r={[0,0.22,0]} />
   <C m={M.woodDark} p={[-0.7,0.85,0]} s={[0.09,1.7,0.09]} /><C m={M.woodDark} p={[0.7,0.85,0]} s={[0.09,1.7,0.09]} />
   {/* magnifying glass: brass rim + glass + highlight + wood handle */}
   <group position={[1.30,1.55,0.40]} rotation={[0,0,-0.45]}>
     <mesh geometry={torus} material={brassMat} scale={0.34} />
     <mesh geometry={circ} material={M.glass} scale={0.325} />
     <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.4,depthWrite:false})}
       position={[-0.13,0.15,0.02]} scale={[0.05,0.11,0.01]} rotation={[0,0,0.5]} />
     <C m={brassMat} p={[0,-0.42,0]} s={[0.055,0.16,0.055]} />
     <C m={M.woodDark} p={[0,-0.72,0]} s={[0.065,0.48,0.065]} />
   </group>
   {/* test tube rack: glass tubes, liquid, rounded bottoms, rims */}
   <group position={[1.02,0.62,0.55]}>
     <B m={M.wood} p={[0,0.28,0]} s={[1.0,0.07,0.34]} /><B m={M.woodDark} p={[0,-0.28,0]} s={[1.0,0.07,0.34]} />
     {[-0.46,0.46].map(x=><B key={'rackside'+x} m={M.woodDark} p={[x,0,0]} s={[0.07,0.62,0.34]} />)}
     {[0,1,2].map(i=>(<group key={'tube'+i} position={[-0.32+i*0.32,0.18,0]}>
       <C m={M.glass} p={[0,0,0]} s={[0.105,0.78,0.105]} />
       <mesh geometry={sph} material={M.glass} position={[0,-0.39,0]} scale={[0.105,0.09,0.105]} />
       <C m={toon({color:['#3fa7d6','#e8262f','#35c05e'][i],emissive:'#1a1a1a'})} p={[0,-0.20,0]} s={[0.088,0.38,0.088]} />
       <mesh geometry={torus} material={steelMat} position={[0,0.39,0]} rotation={[Math.PI/2,0,0]} scale={0.105} />
     </group>))}
   </group>
 </group>}
 {(shot==='s06banana' || shot==='s07pass') && <group position={[-2.5,0,0.9]}>
   <C m={toon({color:'#6b8e23'})} p={[0,2.0,0]} s={[0.34,4.0,0.34]} r={[0,0,0.1]} />
   {[0,1,2,3,4,5].map(i=><mesh key={'bleaf'+i} geometry={cone} material={toon({color:i%2?'#27a04c':'#35c05e'})}
     position={[Math.cos(i*1.047)*1.15,4.25,Math.sin(i*1.047)*0.8]}
     rotation={[Math.sin(i*1.047)*1.15,0,-Math.cos(i*1.047)*1.15]} scale={[0.42,2.3,0.12]} />)}
   <BananaBunch p={[0.55,3.05,0.55]} s={1.35} f={f} />
   <mesh geometry={sph} material={toon({color:'#8e44ad'})} position={[-0.5,2.55,0.5]} scale={[0.18,0.34,0.18]} />
 </group>}
 {shot==='s07pass' && <group><C m={M.woodDark} p={[0.55,1.95,1.85]} s={[0.05,1.5,0.05]} /><Board txt={'KELA\nPASS ✓'} bg="#1e7a3c" fg="#ffffff" p={[0.55,2.82,1.9]} s={[1.25,0.8]} r={[0,-0.15,-0.06]} /></group>}
 {shot==='s09fail' && <group><C m={M.woodDark} p={[0.35,2.35,1.85]} s={[0.05,1.5,0.05]} /><Board txt={'STRAWBERRY\nFAIL ✗'} bg="#c0392b" fg="#ffffff" p={[0.35,3.35,1.9]} s={[1.4,0.8]} r={[0,-0.15,0.06]} /></group>}
 {shot==='s11giant' && <group>
   <Strawberry p={[0.15,2.75,0.55]} s={4.4} f={f} achenes={150} />
   <BananaBunch p={[-2.45,2.15,1.0]} s={1.0} f={f} />
   <Board txt={'~200 DAANE\n= ~200 PHAL'} bg="#fff7e0" fg="#c0392b" p={[-2.45,1.45,1.95]} s={[1.3,0.75]} r={[0,-0.2,0]} />
 </group>}
</group>);

export const SetBefore: React.FC<P> = ({st, tod, f}) => (<>
  <Town tod={tod} /><StreetClock hours={st.clock} /><HairaanProp f={f} shot={shotAt(f).name} /><Props />
  
</>);
export const SetAfter: React.FC<P> = () => null;
