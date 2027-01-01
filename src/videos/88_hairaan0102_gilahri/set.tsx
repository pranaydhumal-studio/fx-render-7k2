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


// ---- Kiribati hero props: readable clocks, globe with pins, calendar, island, fireworks ----
const clockCache: Record<string, THREE.CanvasTexture> = {};
function clockTex(label: string, time: string, hour: number, min: number, bg: string) {
  const key = label + time;
  if (clockCache[key]) return clockCache[key];
  const cv = document.createElement('canvas'); cv.width = 384; cv.height = 448;
  const g = cv.getContext('2d')!;
  g.fillStyle = bg; g.fillRect(0, 0, 384, 448);
  g.strokeStyle = '#241726'; g.lineWidth = 12; g.strokeRect(8, 8, 368, 432);
  g.fillStyle = '#ffffff'; g.beginPath(); g.arc(192, 168, 128, 0, 7); g.fill();
  g.lineWidth = 14; g.strokeStyle = '#241726'; g.beginPath(); g.arc(192, 168, 128, 0, 7); g.stroke();
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6;
    g.lineWidth = i % 3 ? 6 : 11; g.beginPath();
    g.moveTo(192 + Math.sin(a) * 104, 168 - Math.cos(a) * 104);
    g.lineTo(192 + Math.sin(a) * 120, 168 - Math.cos(a) * 120); g.stroke(); }
  const ha = ((hour % 12) + min / 60) * Math.PI / 6, ma = min * Math.PI / 30;
  g.lineCap = 'round'; g.strokeStyle = '#c0392b'; g.lineWidth = 17; g.beginPath();
  g.moveTo(192, 168); g.lineTo(192 + Math.sin(ha) * 72, 168 - Math.cos(ha) * 72); g.stroke();
  g.strokeStyle = '#241726'; g.lineWidth = 12; g.beginPath();
  g.moveTo(192, 168); g.lineTo(192 + Math.sin(ma) * 102, 168 - Math.cos(ma) * 102); g.stroke();
  g.fillStyle = '#241726'; g.beginPath(); g.arc(192, 168, 13, 0, 7); g.fill();
  g.textAlign = 'center'; g.fillStyle = '#ffffff';
  g.font = '900 52px Arial, sans-serif'; g.fillText(label, 192, 352);
  g.font = '900 62px Arial, sans-serif'; g.fillStyle = '#ffd21f'; g.fillText(time, 192, 420);
  const t = new THREE.CanvasTexture(cv); clockCache[key] = t; return t;
}
const ClockCard: React.FC<{label: string; time: string; hour: number; min: number; bg: string;
  p: [number,number,number]; s?: number}> = ({label, time, hour, min, bg, p, s: sc = 1}) => (
  <group position={p} scale={sc}>
    <B m={M.woodDark} p={[0, 0, -0.05]} s={[1.34, 1.58, 0.07]} />
    <mesh geometry={plane} position={[0, 0, 0.01]} scale={[1.26, 1.48, 1]}>
      <meshBasicMaterial map={clockTex(label, time, hour, min, bg)} />
    </mesh>
    <C m={M.woodDark} p={[0, -1.25, -0.05]} s={[0.06, 1.0, 0.06]} />
  </group>);

let globeTexture: THREE.CanvasTexture | null = null;
function globeTex() {
  if (globeTexture) return globeTexture;
  const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 512;
  const g = cv.getContext('2d')!;
  g.fillStyle = '#1f7fc1'; g.fillRect(0, 0, 1024, 512);
  g.strokeStyle = 'rgba(255,255,255,0.35)'; g.lineWidth = 3;
  for (let i = 1; i < 8; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke();
    g.beginPath(); g.moveTo(0, i * 64); g.lineTo(1024, i * 64); g.stroke(); }
  g.fillStyle = '#35c05e';
  const blob = (x: number, y: number, w: number, h: number) => { g.beginPath(); g.ellipse(x, y, w, h, 0.3, 0, 7); g.fill(); };
  blob(180, 150, 130, 80); blob(260, 330, 70, 110); blob(520, 140, 90, 60); blob(560, 290, 85, 105);
  blob(700, 150, 150, 85); blob(820, 350, 85, 55); blob(660, 235, 42, 62);
  // India (left-centre of visible face) + Kiribati (right, Pacific) pins with labels
  const pin = (x: number, y: number, txt: string, col: string) => {
    g.fillStyle = col; g.beginPath(); g.arc(x, y, 20, 0, 7); g.fill();
    g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.stroke();
    g.font = '900 44px Arial, sans-serif'; g.textAlign = 'center';
    g.lineWidth = 10; g.strokeStyle = '#123a5c'; g.strokeText(txt, x, y - 42);
    g.fillStyle = '#ffffff'; g.fillText(txt, x, y - 42); };
  pin(392, 218, 'INDIA', '#ff8c1a'); pin(640, 252, 'KIRIBATI', '#e8262f');
  g.strokeStyle = '#ffd21f'; g.lineWidth = 7; g.setLineDash([16, 12]);
  g.beginPath(); g.moveTo(412, 210); g.quadraticCurveTo(520, 130, 620, 240); g.stroke(); g.setLineDash([]);
  globeTexture = new THREE.CanvasTexture(cv); return globeTexture;
}
const Globe: React.FC<{p: [number,number,number]; s?: number; f: number}> = ({p, s: sc = 1, f}) => (
  <group position={p} scale={sc}>
    <C m={M.woodDark} p={[0, -1.28, 0]} s={[0.55, 0.12, 0.55]} />
    <C m={brassMat} p={[0, -1.05, 0]} s={[0.07, 0.42, 0.07]} />
    <group rotation={[0, 0, 0.41]}>
      <mesh geometry={sph} scale={0.92} rotation={[0, -1.25 + 0.06 * Math.sin(f * 0.03), 0]}>
        <meshStandardMaterial map={globeTex()} roughness={0.35} />
      </mesh>
      <mesh geometry={torus} material={brassMat} scale={0.99} rotation={[0, Math.PI / 2.6, 0]} />
    </group>
    <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.28, depthWrite: false})}
      position={[-0.38, 0.42, 0.78]} scale={[0.16, 0.30, 0.03]} rotation={[0, -0.4, 0.4]} />
  </group>);

const Palm: React.FC<{p: [number,number,number]; s?: number; f: number; lean?: number}> = ({p, s: sc = 1, f, lean = 0.18}) => (
  <group position={p} scale={sc}>
    {[0,1,2,3].map(i => <C key={i} m={toon({color: '#9a6a3f'})}
      p={[lean * i * i * 0.16, 0.45 + i * 0.82, 0]} s={[0.17 - i * 0.02, 0.9, 0.17 - i * 0.02]} r={[0, 0, -lean * (0.4 + i * 0.35)]} />)}
    {[0,1,2,3,4,5,6].map(i => { const a = i * Math.PI * 2 / 7;
      return <mesh key={'fr'+i} geometry={cone} material={toon({color: i % 2 ? '#1e8a46' : '#35c05e'})}
        position={[lean * 1.5 + Math.cos(a) * 0.85, 3.72 + 0.05 * Math.sin(f * 0.09 + i), Math.sin(a) * 0.62]}
        rotation={[Math.sin(a) * 1.25, 0, -Math.cos(a) * 1.25]} scale={[0.30, 1.75, 0.09]} />; })}
    {[-0.22, 0.22].map(x => <mesh key={'co'+x} geometry={sph} material={toon({color: '#6b4a26'})}
      position={[lean * 1.5 + x, 3.42, 0.18]} scale={0.21} />)}
  </group>);

const Firework: React.FC<{p: [number,number,number]; col: string; f: number; ph: number}> = ({p, col, f, ph}) => {
  const k = ((f * 0.022 + ph) % 1), r = 0.35 + k * 1.35, op = 1 - k * 0.75;
  return (<group position={p}>
    {Array.from({length: 14}, (_, i) => { const a = i * Math.PI * 2 / 14;
      return <mesh key={i} geometry={sph}
        material={new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: op, depthWrite: false})}
        position={[Math.cos(a) * r, Math.sin(a) * r, 0]} scale={0.115 - k * 0.04} />; })}
    <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: op, depthWrite: false})} scale={0.12} />
  </group>);
};

const ChaiTable: React.FC<{f: number}> = ({f}) => (
  <group position={[-0.35, 0, 2.05]}>
    <B m={M.wood} p={[0, 1.32, 0]} s={[2.7, 0.13, 1.15]} />
    <B m={toon({color: '#c8432a'})} p={[0, 1.405, 0]} s={[2.45, 0.045, 0.95]} />
    {[-1.18, 1.18].map(x => [-0.44, 0.44].map(z =>
      <B key={x+'_'+z} m={M.woodDark} p={[x, 0.65, z]} s={[0.13, 1.3, 0.13]} />))}
    {/* steel kettle: body, lid knob, spout, handle */}
    <group position={[-0.82, 1.43, 0]}>
      <mesh geometry={sph} material={steelMat} position={[0, 0.30, 0]} scale={[0.40, 0.34, 0.36]} />
      <C m={steelMat} p={[0, 0.63, 0]} s={[0.20, 0.07, 0.20]} />
      <mesh geometry={sph} material={M.black} position={[0, 0.72, 0]} scale={0.075} />
      <C m={steelMat} p={[0.44, 0.42, 0]} s={[0.075, 0.48, 0.075]} r={[0, 0, -0.85]} />
      <mesh geometry={arc} material={M.black} position={[0, 0.55, 0]} scale={[0.34, 0.34, 1]} />
      {[0,1].map(i => { const kk = ((f * 0.03 + i * 0.5) % 1);
        return <mesh key={'steam'+i} geometry={sph} material={M.smoke}
          position={[0.62, 0.72 + kk * 0.5, 0]} scale={0.07 + kk * 0.10} />; })}
    </group>
    {/* 3 chai cups with saucers + chai surface */}
    {[0.05, 0.62, 1.12].map((x, i) => (<group key={'cup'+i} position={[x, 1.43, i % 2 ? 0.24 : -0.18]}>
      <C m={toon({color: '#ffffff'})} p={[0, 0.025, 0]} s={[0.20, 0.035, 0.20]} />
      <C m={toon({color: ['#2f6f73', '#e9b64a', '#c8432a'][i]})} p={[0, 0.14, 0]} s={[0.145, 0.22, 0.145]} />
      <C m={toon({color: '#b06a28'})} p={[0, 0.245, 0]} s={[0.125, 0.02, 0.125]} />
      <mesh geometry={torus} material={toon({color: ['#2f6f73', '#e9b64a', '#c8432a'][i]})}
        position={[0.17, 0.14, 0]} scale={0.085} />
    </group>))}
    {/* biscuit plate */}
    <group position={[0.55, 1.43, 0.38]}>
      <C m={toon({color: '#ffffff'})} p={[0, 0.03, 0]} s={[0.34, 0.045, 0.34]} />
      {[-0.14, 0.02, 0.16].map((x, i) => <C key={'bis'+i} m={toon({color: '#d9a45b'})}
        p={[x, 0.09 + i * 0.035, (i - 1) * 0.09]} s={[0.15, 0.04, 0.15]} r={[0.15 * i, 0, 0.1]} />)}
    </group>
  </group>);

/** PROMPT.md set: terrace New Year bright + lab colour jars Sr/Ba/Na/Cu +
 *  flame colours + fireworks bursts. NO shadows anywhere. */
const Jar: React.FC<{x: number; col: string; label: string; f: number; flame: boolean}> = ({x, col, label, f, flame}) => (
  <group position={[x, 1.43, 1.55]}>
    <C m={M.glass} p={[0, 0.34, 0]} s={[0.30, 0.68, 0.30]} />
    <C m={toon({color: col})} p={[0, 0.24, 0]} s={[0.26, 0.44, 0.26]} />
    <C m={M.woodDark} p={[0, 0.72, 0]} s={[0.32, 0.09, 0.32]} />
    <Board txt={label} bg="#fff7e0" fg="#241726" p={[0, 0.30, 0.33]} s={[0.52, 0.34]} />
    {flame && <group position={[0, 1.05 + 0.05 * Math.sin(f * 0.3 + x), 0]}>
      <mesh geometry={cone} material={new THREE.MeshBasicMaterial({color: col, transparent: true, opacity: 0.92, depthWrite: false})}
        scale={[0.20, 0.62, 0.20]} />
      <mesh geometry={cone} material={new THREE.MeshBasicMaterial({color: '#ffffff', transparent: true, opacity: 0.85, depthWrite: false})}
        position={[0, -0.10, 0]} scale={[0.10, 0.34, 0.10]} />
    </group>}
  </group>);

const HeroProp: React.FC<{f: number; shot: string}> = ({f, shot}) => {
  const party = ['s12party','s13share','s14question','s15cta','s16loop'].includes(shot);
  const safety = shot === 's13share';
  const cols: [string, string][] = [['#e8262f','BEEJ CHHUPA\nKAR BHOOLTI'],['#2470e0','BHOOLA BEEJ\nPED BANTA'],['#f2b234','HAZAARON\nBEEJ SAAL MEIN'],['#1faa4d','JUNGLE KI\nMAALI']];
  return (<group position={[0.75,0,7.7]} scale={0.68}>
   <mesh geometry={plane} material={toon({color:'#f2dfae'})} rotation={[-Math.PI/2,0,0]} position={[0,0.03,3.4]} scale={[10.5,6.2,1]} />
   <mesh geometry={plane} material={toon({color:'#7b2d8b'})} rotation={[-Math.PI/2,0,0]} position={[0,0.045,3.2]} scale={[6.4,4.6,1]} />
   <mesh geometry={plane} material={toon({color:'#e9b64a'})} rotation={[-Math.PI/2,0,0]} position={[0,0.055,3.2]} scale={[5.9,4.1,1]} />
   <B m={toon({color:'#c96f4a'})} p={[0,0.85,-0.55]} s={[9.6,1.7,0.35]} />
   <B m={toon({color:'#e8dcc0'})} p={[0,1.78,-0.55]} s={[9.8,0.18,0.5]} />
   {[-4.1,-2.9,-1.6,-0.3,1.1,2.5,3.8].map((x,i)=>(
     <group key={'city'+i} position={[x,0,-1.5-(i%3)*0.5]}>
       <B m={toon({color:['#3d4a66','#5a4a7a','#2f6f73'][i%3]})} p={[0,1.5+(i%3)*0.45,0]} s={[1.05,3.0+(i%3)*0.9,0.7]} />
       {[0,1,2,3].map(j=><mesh key={j} geometry={plane} material={M.lamp}
         position={[-0.28+(j%2)*0.56,1.1+Math.floor(j/2)*0.85+(i%3)*0.3,0.37]} scale={[0.24,0.3,1]} />)}
     </group>))}
   {Array.from({length:15},(_,i)=>{ const x=-4.2+i*0.6, y=4.95-Math.sin(i/14*Math.PI)*0.42;
     return <mesh key={'bun'+i} geometry={plane} material={toon({color:['#c8432a','#f2b234','#2f6f73','#e8262f'][i%4]})}
       position={[x,y,0.35]} rotation={[0,0,0.06*Math.sin(f*0.08+i)]} scale={[0.40,0.50,1]} />; })}
   {Array.from({length:17},(_,i)=>{ const x=-4.3+i*0.54, y=4.38-Math.sin(i/16*Math.PI)*0.5;
     return <mesh key={'bulb'+i} geometry={sph}
       material={new THREE.MeshBasicMaterial({color:['#ffd21f','#ff4d6d','#35c0ff','#7dff8a'][i%4]})}
       position={[x,y,0.75]} scale={0.075+0.02*Math.sin(f*0.25+i*1.7)} />; })}
   {[-3.3,3.45].map((x,i)=>(<group key={'plant'+i} position={[x,0,1.15]}>
     <C m={toon({color:'#b2542e'})} p={[0,0.34,0]} s={[0.42,0.68,0.42]} />
     <C m={toon({color:'#8a3d20'})} p={[0,0.70,0]} s={[0.47,0.10,0.47]} />
     {[0,1,2,3,4].map(j=><mesh key={j} geometry={cone} material={toon({color:j%2?'#1e8a46':'#35c05e'})}
       position={[Math.cos(j*1.26)*0.34,1.22,Math.sin(j*1.26)*0.26]}
       rotation={[Math.sin(j*1.26)*0.75,0,-Math.cos(j*1.26)*0.75]} scale={[0.20,0.95,0.07]} />)}
   </group>))}
   <Board txt={'GILAHRI\nPED WALI'} bg="#123a5c" fg="#ffd21f" p={[0,3.62,0.42]} s={[2.6,1.05]} />
   {cols.map(([col,txt],i)=>(
     <Board key={'card'+i} txt={txt} bg={col} fg="#ffffff"
       p={[-2.85+i*1.9,2.62,0.5]} s={[1.55,0.92]} r={[0,0,(i%2?1:-1)*0.02]} />))}
   <group position={[-0.35,0,1.55]}>
     <B m={M.wood} p={[0,1.36,0]} s={[4.3,0.13,1.15]} />
     <B m={toon({color:'#7b2d8b'})} p={[0,1.445,0]} s={[4.05,0.045,0.95]} />
     {[-1.95,1.95].map(x=>[-0.44,0.44].map(z=><B key={x+'_'+z} m={M.woodDark} p={[x,0.68,z]} s={[0.13,1.36,0.13]} />))}
   </group>
   {/* Squirrel + big tail + acorns + sprouting tree */}
   <group position={[2.9,0,1.1]}>
     <B m={toon({color:'#35c05e'})} p={[0,0.3,0]} s={[3.6,0.6,1.6]} />
     <C m={toon({color:'#7a4a22'})} p={[1.45,1.6,0.3]} s={[0.2,3.2,0.2]} r={[0,0,0.12]} />
     {[-0.5,0.35].map((x,i)=>(<mesh key={'canopy'+i} geometry={sph} material={toon({color:i?'#35c05e':'#1e8a46'})} position={[1.35+x,3.55+i*0.3,0.35]} scale={[0.75,0.65,0.55]} />))}
     <group position={[-0.55,1.85,0.55]}>
       <mesh geometry={sph} material={toon({color:'#c97b3d'})} scale={[0.68,0.82,0.52]} />
       <mesh geometry={sph} material={toon({color:'#f2dfae'})} position={[0.1,-0.2,0.36]} scale={[0.42,0.56,0.26]} />
       <mesh geometry={sph} material={toon({color:'#d98a4a'})} position={[0.35,0.78,0.1]} scale={[0.46,0.44,0.4]} />
       {[-0.05,0.55].map((x,i)=>(<mesh key={'ear'+i} geometry={cone} material={toon({color:'#c97b3d'})} position={[x,1.28,0]} rotation={[0,0,i?-0.25:0.25]} scale={[0.15,0.48,0.08]} />))}
       <mesh geometry={sph} material={M.black} position={[0.62,0.88,0.42]} scale={0.08} />
       <mesh geometry={sph} material={toon({color:'#8a4a2a'})} position={[0.82,0.68,0.4]} scale={0.09} />
       <mesh geometry={sph} material={toon({color:'#b96a2e'})} position={[-0.78,0.75,-0.1]} rotation={[0,0,0.55]} scale={[0.42,1.15,0.3]} />
       {[-0.3,0.42].map((x,i)=>(<mesh key={'paw'+i} geometry={sph} material={toon({color:'#c97b3d'})} position={[x,-0.85,0.3]} scale={[0.34,0.18,0.28]} />))}
     </group>
     {[-1.45,-1.05,0.35].map((x,i)=>(<group key={'acorn'+i} position={[x,0.72,0.85]}>
       <mesh geometry={sph} material={toon({color:'#a8642e'})} scale={[0.24,0.32,0.24]} />
       <mesh geometry={sph} material={toon({color:'#6e421c'})} position={[0,0.24,0]} scale={[0.27,0.16,0.27]} /></group>))}
     <group position={[0.55,0.6,0.9]}>
       <C m={toon({color:'#1e8a46'})} p={[0,0.35,0]} s={[0.06,0.7,0.06]} />
       {[-0.28,0.28].map((x,i)=>(<mesh key={'leaf'+i} geometry={sph} material={toon({color:'#35c05e'})} position={[x,0.82,0]} rotation={[0,0,i?-0.6:0.6]} scale={[0.34,0.16,0.1]} />))}
     </group>
     <Board txt="BHOOLA BEEJ = PED" bg="#14632e" fg="#ffffff" p={[0.0,4.6,0.6]} s={[2.4,0.45]} />
   </group>
   {party && <group>
     <Board txt={'GILAHRI\nMAALI NO.1'} bg="#c0392b" fg="#ffffff" p={[0,4.55,0.9]} s={[2.5,1.0]} r={[0,0,-0.02]} />
     {[[-3.95,'#e8262f'],[-3.55,'#f2b234'],[4.05,'#7b2d8b'],[3.68,'#1f7fc1']].map(([x,col],i)=>(
       <group key={'bal'+i} position={[x as number,2.55+0.16*Math.sin(f*0.07+i*2),1.25]}>
         <mesh geometry={sph} material={new THREE.MeshStandardMaterial({color:col as string,roughness:0.25})} scale={[0.34,0.42,0.34]} />
         <mesh geometry={cone} material={toon({color:col as string})} position={[0,-0.46,0]} rotation={[Math.PI,0,0]} scale={[0.09,0.14,0.09]} />
         <C m={M.black} p={[0.05,-0.95,0]} s={[0.012,0.95,0.012]} r={[0,0,0.1]} />
       </group>))}
   </group>}
   {safety && <Board txt={'BEEJ BHOOLO\nPED UGAO'} bg="#fff7e0" fg="#c0392b"
     p={[2.6,1.95,1.35]} s={[2.15,0.95]} r={[0,-0.14,0]} />}
  </group>);
};

export const SetBefore: React.FC<P> = ({st, tod, f}) => (<>
  <Town tod={tod} /><StreetClock hours={st.clock} /><HeroProp f={f} shot={shotAt(f).name} /><Props />
</>);
export const SetAfter: React.FC<P> = () => null;
