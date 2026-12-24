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
  arc = new THREE.TorusGeometry(1, 0.13, 8, 20, Math.PI);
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
      {[-1.18, 1.18].map((x) => <C key={x} m={M.iron} p={[x, 0.42, 0]} s={[0.035, 1.15, 0.035]} r={[Math.PI / 2, 0, 0]} />)}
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
      {[0.25, -1.15].map((x) => <group key={x}>
        <B m={M.leather} p={[x, 0.78, 0]} s={[0.55, 0.13, 1.1]} />
        <B m={M.leather} p={[x - 0.34, 1.02, 0]} s={[0.13, 0.62, 1.1]} r={[0, 0, 0.1]} />
        <C m={M.leather} p={[x - 0.38, 1.34, 0]} s={[0.075, 1.12, 0.075]} r={[Math.PI / 2, 0, 0]} />
        {[-0.36, 0, 0.36].map((z) => <mesh key={z} geometry={sph} material={M.leatherDk} position={[x - 0.26, 1.12, z]} scale={[0.035, 0.05, 0.05]} />)}
      </group>)}
      {/* folded canvas top behind rear seat */}
      <B m={M.canvas} p={[-1.48, 1.08, 0]} s={[0.22, 0.2, 1.05]} r={[0, 0, -0.25]} />
      {[-0.45, 0.45].map((z) => <C key={z} m={M.iron} p={[-1.15, 1.15, z]} s={[0.02, 0.55, 0.02]} r={[0, 0, 0.7]} />)}
      {/* dashboard + steering column/wheel + horn */}
      <B m={M.woodDark} p={[0.78, 0.98, 0]} s={[0.07, 0.34, 1.2]} />
      {[-0.3, 0, 0.3].map((z) => <C key={z} m={M.brass} p={[0.73, 1.04, z]} s={[0.045, 0.03, 0.045]} r={[0, 0, Math.PI / 2]} />)}
      <C m={M.iron} p={[0.62, 1.15, 0.3]} s={[0.025, 0.55, 0.025]} r={[0, 0, 1.05]} />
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
        <C m={M.iron} p={[1.52, 1.15, z]} s={[0.022, 0.42, 0.022]} r={[0, 0, -0.35]} />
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


/** Detailed ATM + security camera + delivery bike + cash. ATM at x=1.15 facing camera (+z). */
const AtmScene: React.FC<{f: number}> = ({f}) => {
  const blink = Math.floor(f / 12) % 2 === 0;
  const billOut = 0.16 + 0.05 * Math.sin(f * 0.15);
  return (<group>
    {/* bank wall behind ATM */}
    <B m={toon({color: '#2e3a5c'})} p={[1.15, 1.9, 10.55]} s={[2.6, 3.8, 0.25]} />
    <B m={toon({color: '#f2c14e', emissive: '#5a3d05'}, 1.4)} p={[1.15, 3.35, 10.72]} s={[2.2, 0.42, 0.06]} />
    {[-0.7, 0, 0.7].map((dx) => <B key={dx} m={toon({color: '#2e3a5c'})} p={[1.15 + dx, 3.35, 10.76]} s={[0.34, 0.26, 0.03]} />)}
    {/* ATM body */}
    <group position={[1.15, 0, 11.05]}>
      <mesh geometry={circ} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.2]} scale={[0.75, 0.55, 1]} />
      <B m={toon({color: '#3f6fb5'})} p={[0, 1.15, 0]} s={[1.15, 1.9, 0.55]} />
      <B m={toon({color: '#2c4f85'})} p={[0, 1.86, 0.05]} s={[1.0, 0.12, 0.62]} />
      <B m={M.black} p={[0, 0.08, 0.1]} s={[0.9, 0.16, 0.6]} />
      {/* screen glowing */}
      <B m={M.black} p={[-0.12, 1.45, 0.29]} s={[0.58, 0.46, 0.04]} />
      <mesh geometry={plane} material={new THREE.MeshBasicMaterial({color: new THREE.Color(0.75, 1.5, 1.7)})} position={[-0.12, 1.45, 0.32]} scale={[0.5, 0.38, 1]} />
      <B m={toon({color: '#ffffff'})} p={[-0.12, 1.52, 0.33]} s={[0.34, 0.07, 0.01]} />
      <B m={toon({color: '#e63946'})} p={[-0.12, 1.38, 0.33]} s={[0.3, 0.09, 0.01]} />
      {/* card slot + keypad */}
      <B m={M.black} p={[0.34, 1.52, 0.29]} s={[0.16, 0.05, 0.04]} />
      <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: new THREE.Color(0.3, 1.8, 0.6)})} position={[0.34, 1.62, 0.3]} scale={0.03} />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) =>
        <B key={r + '-' + c} m={toon({color: r === 3 && c === 2 ? '#e63946' : '#d8dde4'})} p={[0.24 + c * 0.11, 1.28 - r * 0.11, 0.29]} s={[0.08, 0.08, 0.03]} />))}
      {/* cash slot with bill sticking out */}
      <B m={M.black} p={[-0.12, 0.92, 0.29]} s={[0.62, 0.14, 0.04]} />
      <B m={toon({color: '#7fae6a'})} p={[-0.12, 0.88, 0.29 + billOut]} s={[0.44, 0.2, 0.015]} r={[0.5, 0, 0]} />
      <B m={M.cream} p={[-0.12, 0.88, 0.3 + billOut]} s={[0.14, 0.2, 0.017]} r={[0.5, 0, 0]} />
      {/* receipt slot */}
      <B m={M.black} p={[0.34, 0.92, 0.29]} s={[0.18, 0.04, 0.04]} />
      <B m={M.cream} p={[0.34, 0.84, 0.31]} s={[0.12, 0.14, 0.01]} r={[0.3, 0, 0]} />
    </group>
    {/* security camera above ATM, red light blinking */}
    <group position={[1.15, 2.75, 10.85]}>
      <B m={M.iron} p={[0, 0.12, -0.1]} s={[0.06, 0.3, 0.06]} />
      <group rotation={[0.45, 0, 0]}>
        <C m={toon({color: '#e8e8ec'})} p={[0, 0, 0.1]} s={[0.11, 0.42, 0.11]} r={[Math.PI / 2, 0, 0]} />
        <C m={M.black} p={[0, 0, 0.32]} s={[0.085, 0.06, 0.085]} r={[Math.PI / 2, 0, 0]} />
        <mesh geometry={circ} material={new THREE.MeshBasicMaterial({color: new THREE.Color(0.4, 0.7, 1.6)})} position={[0, 0, 0.36]} scale={0.055} />
      </group>
      <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: blink ? new THREE.Color(2.2, 0.15, 0.15) : new THREE.Color(0.5, 0.05, 0.05)})} position={[0.13, 0.05, 0.22]} scale={0.04} />
    </group>
    {/* delivery bike with big box, left */}
    <group position={[-1.75, 0, 11.7]} rotation={[0, 0.5, 0]}>
      <mesh geometry={circ} material={M.blob} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]} scale={[1.0, 0.5, 1]} />
      {[-0.55, 0.55].map((x) => <group key={x}>
        <mesh geometry={torus} material={M.tire} position={[x, 0.34, 0]} scale={0.34} castShadow />
        <mesh geometry={torus} material={M.chrome} position={[x, 0.34, 0]} scale={0.27} />
        {[0, 1, 2].map((i) => <B key={i} m={M.chrome} p={[x, 0.34, 0]} s={[0.025, 0.6, 0.025]} r={[0, 0, i * Math.PI / 3]} />)}
      </group>)}
      <B m={toon({color: '#e63946'})} p={[0.05, 0.62, 0]} s={[1.15, 0.16, 0.22]} r={[0, 0, 0.12]} />
      <B m={M.black} p={[-0.15, 0.82, 0]} s={[0.5, 0.09, 0.3]} />
      <C m={M.iron} p={[0.55, 0.75, 0]} s={[0.03, 0.6, 0.03]} r={[0, 0, -0.3]} />
      <C m={M.black} p={[0.68, 1.02, 0]} s={[0.025, 0.55, 0.025]} r={[Math.PI / 2, 0, 0]} />
      <mesh geometry={sph} material={M.lamp} position={[0.66, 0.88, 0]} scale={0.07} />
      {/* delivery box */}
      <B m={toon({color: '#f2c14e'})} p={[-0.72, 1.05, 0]} s={[0.62, 0.62, 0.62]} />
      <B m={toon({color: '#2e3a5c'})} p={[-0.72, 1.38, 0]} s={[0.66, 0.06, 0.66]} />
      <B m={M.cream} p={[-0.72, 1.05, 0.32]} s={[0.36, 0.24, 0.02]} />
    </group>
    {/* cash stack on ground near Milo */}
    {[0, 1, 2].map((i) => <B key={i} m={toon({color: '#7fae6a'})} p={[0.35 + i * 0.03, 0.03 + i * 0.035, 11.9]} s={[0.4, 0.03, 0.2]} r={[0, i * 0.4, 0]} />)}

    {/* Christmas tree, gifts, parcel, string lights, snow (specials 23-25 Dec) */}
    <mesh geometry={plane} material={toon({color: '#eef3f8'})} rotation={[-Math.PI/2,0,0]} position={[0,0.015,11.8]} scale={[9,4.5,1]} receiveShadow />
    <group position={[-2.35,0,11.2]}>
      <C m={M.woodDark} p={[0,0.25,0]} s={[0.14,0.5,0.14]} />
      {[0,1,2].map(i=><C key={i} m={toon({color: i%2?'#1e7a46':'#17603a'})} p={[0,0.85+i*0.62,0]} s={[0.95-i*0.24,1.15,0.95-i*0.24]} />)}
      {[[0.5,0.9,0.55],[-0.45,1.25,0.5],[0.35,1.6,0.42],[-0.3,1.95,0.35],[0.15,2.25,0.3]].map((p,i)=>
        <mesh key={i} geometry={sph} material={new THREE.MeshBasicMaterial({color: new THREE.Color(...(i%2?[1.9,1.4,0.2]:[2.0,0.25,0.25]))})} position={p as any} scale={0.09} />)}
      <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: new THREE.Color(2.2,1.8,0.4)})} position={[0,2.85,0]} scale={0.16} />
      <B m={toon({color: '#c62828'})} p={[0.75,0.22,0.45]} s={[0.44,0.44,0.44]} />
      <B m={toon({color: '#f2c14e'})} p={[0.75,0.22,0.68]} s={[0.1,0.46,0.02]} />
      <B m={toon({color: '#1e7a46'})} p={[-0.7,0.17,0.5]} s={[0.36,0.34,0.36]} />
    </group>
    {/* glitch parcel in front of Milo, red/green ribbon */}
    <group position={[0.25,0,12.15]}>
      <B m={toon({color: '#b07a45'})} p={[0,0.26,0]} s={[0.72,0.52,0.55]} />
      <B m={toon({color: '#c62828'})} p={[0,0.53,0]} s={[0.74,0.05,0.14]} />
      <B m={toon({color: '#1e7a46'})} p={[0,0.27,0.29]} s={[0.13,0.54,0.02]} />
      <B m={M.cream} p={[0.18,0.36,0.29]} s={[0.3,0.18,0.02]} />
      <group position={[0,0.78,0]}>
        <B m={toon({color: '#3f6fb5'})} p={[0,0,0]} s={[0.42,0.5,0.3]} />
        <mesh geometry={plane} material={new THREE.MeshBasicMaterial({color: new THREE.Color(0.75,1.5,1.7)})} position={[-0.05,0.1,0.16]} scale={[0.24,0.18,1]} />
        <mesh geometry={sph} material={new THREE.MeshBasicMaterial({color: new THREE.Color(2.2,0.15,0.15)})} position={[0.13,-0.1,0.17]} scale={0.06} />
        <B m={toon({color: '#7fae6a'})} p={[-0.05,-0.18,0.22]} s={[0.26,0.12,0.015]} r={[0.5,0,0]} />
      </group>
    </group>
    {/* string lights across bank wall */}
    {Array.from({length:11},(_,i)=><mesh key={i} geometry={sph} material={new THREE.MeshBasicMaterial({color: new THREE.Color(...([[2,0.3,0.3],[0.3,1.8,0.5],[2,1.6,0.2],[0.4,0.8,2]][i%4]))})} position={[-0.1+i*0.25,3.02-Math.sin(i/10*Math.PI)*0.18,10.78]} scale={0.055} />)}
  </group>);
};

export const SetBefore: React.FC<P> = ({st, tod, f}) => (<>
  <Town tod={tod} /><StreetClock hours={st.clock} /><AtmScene f={f} />
</>);
export const SetAfter: React.FC<P> = () => null;
