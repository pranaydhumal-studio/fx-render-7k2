// SET - Merged format chai demo: physical chai-dukaan building (engine kit
// india/dukaan, sign renamed) close behind characters + detailed props in
// frame: counter/shelf packets/TV antenna inside, kettle+cups on table,
// cycle spokes right. Sign board hung inside frame under awning (no crop).
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon as toon} from '../../engine/look/look';
import {DukaanSet} from '../../engine/kits/india/dukaan';
import {Table, Cycle} from '../../engine/kits/props/props';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const cyl = new THREE.CylinderGeometry(1, 1, 1, 20), sph = new THREE.SphereGeometry(1, 18, 12),
  plane = new THREE.PlaneGeometry(1, 1), box = new THREE.BoxGeometry(1, 1, 1);
const steel = toon({color: '#b8c0c8', emissive: '#22262c'}, 1.4);
const white = toon({color: '#f6f1e4'}), woodDk = toon({color: '#5f3d22'});
const steamM = new THREE.MeshBasicMaterial({color: '#fff', transparent: true, opacity: 0.45, depthWrite: false});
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
const KettleCups: React.FC<{f: number}> = ({f}) => (
  <group position={[-1.32, 0.86, 10.95]}>
    <mesh geometry={cyl} material={steel} position={[-0.28, 0.17, 0]} scale={[0.2, 0.34, 0.2]} castShadow />
    <mesh geometry={cyl} material={steel} position={[-0.28, 0.37, 0]} scale={[0.13, 0.06, 0.13]} />
    <mesh geometry={box} material={woodDk} position={[-0.5, 0.26, 0]} scale={[0.16, 0.05, 0.05]} rotation={[0, 0, 0.5]} />
    {[0, 1, 2].map((i) => <mesh key={i} geometry={sph} material={steamM}
      position={[-0.28 + Math.sin(f / 7 + i * 2) * 0.06, 0.5 + ((f / 22 + i * 0.33) % 1) * 0.45, 0]} scale={0.07 + i * 0.025} />)}
    {[0.12, 0.38].map((x) => <mesh key={x} geometry={cyl} material={white} position={[x, 0.06, 0.08]} scale={[0.07, 0.12, 0.07]} castShadow />)}
  </group>);
export const SetBefore: React.FC<P> = ({f}) => (
  <>
    <group position={[0, 0, 10.2]}>
      <DukaanSet f={f} sign="NUKKAD CHAI DUKAAN" sub="CHAI = DAWA?!" />
    </group>
    <group position={[0, 2.02, 10.8]}>
      <mesh geometry={box} material={woodDk} position={[-0.72, 0.5, -0.03]} scale={[0.035, 0.55, 0.035]} />
      <mesh geometry={box} material={woodDk} position={[0.72, 0.5, -0.03]} scale={[0.035, 0.55, 0.035]} />
      <mesh geometry={plane} scale={[1.7, 0.4, 1]}>
        <meshBasicMaterial map={signTex('CHAI = DAWA?!', '#c0392b', '#ffe9a8')} /></mesh>
    </group>
    <Table p={[-1.32, 0.09, 10.95]} ry={0.1} w={1.15} />
    <KettleCups f={f} />
    <Cycle p={[1.52, 0.09, 10.95]} ry={-0.3} />
  </>
);
export const SetAfter: React.FC<P> = () => null;
