// SET - Gym interior: mat, mirror wall, dumbbell rack, bench+barbell, posters, kettlebells.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {lookToon as toon} from '../../engine/look/look';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'gym1/voice.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 20),
  sph = new THREE.SphereGeometry(1, 18, 12), plane = new THREE.PlaneGeometry(1, 1),
  torus = new THREE.TorusGeometry(1, 0.09, 10, 28);
const M = {
  wall: toon({color: '#1d3542'}), wallDk: toon({color: '#14262f'}), floor: toon({color: '#2b2f38'}),
  mat: toon({color: '#c0392b'}), matDk: toon({color: '#96281b'}), yellow: toon({color: '#ffd21f'}),
  black: toon({color: '#1c1c22'}), iron: toon({color: '#33383e'}), steel: toon({color: '#b8c0c8', emissive: '#22262c'}, 1.4),
  white: toon({color: '#f6f1e4'}), teal: toon({color: '#2f9e8f'}), orange: toon({color: '#e67e22'}),
  mirror: new THREE.MeshBasicMaterial({color: '#a8d4e6', transparent: true, opacity: 0.55}),
  lamp: new THREE.MeshBasicMaterial({color: new THREE.Color(1.7, 1.6, 1.2)}),
  blob: new THREE.MeshBasicMaterial({color: '#000', transparent: true, opacity: 0.3, depthWrite: false}),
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
const Poster: React.FC<{text: string; bg: string; fg?: string; p: [number, number, number]; s?: [number, number]}> =
  ({text, bg, fg = '#fff', p, s = [3.2, 0.8]}) => (
    <mesh geometry={plane} position={p} scale={[s[0], s[1], 1]}>
      <meshBasicMaterial map={signTex(text, bg, fg)} /></mesh>);

const Dumbbell: React.FC<{p: [number, number, number]; s?: number; col?: THREE.Material}> = ({p, s = 1, col = M.iron}) => (
  <group position={p} scale={s}>
    <C m={M.steel} p={[0, 0, 0]} s={[0.025, 0.34, 0.025]} r={[0, 0, Math.PI / 2]} />
    {[-0.15, 0.15].map((x) => <C key={x} m={col} p={[x, 0, 0]} s={[0.11, 0.07, 0.11]} r={[0, 0, Math.PI / 2]} />)}
    {[-0.2, 0.2].map((x) => <C key={x} m={col} p={[x, 0, 0]} s={[0.085, 0.05, 0.085]} r={[0, 0, Math.PI / 2]} />)}
  </group>);
const Kettlebell: React.FC<{p: [number, number, number]; col: THREE.Material}> = ({p, col}) => (
  <group position={p}>
    <mesh geometry={sph} material={col} scale={[0.16, 0.17, 0.16]} position={[0, 0.16, 0]} castShadow />
    <mesh geometry={torus} material={M.iron} scale={0.11} position={[0, 0.36, 0]} />
  </group>);

export const SetBefore: React.FC<P> = ({f}) => {
  const lampBob = Math.sin(f / 22) * 0.02;
  return (<>
    {/* floor + hero mat */}
    <B m={M.floor} p={[0, -0.05, 10]} s={[26, 0.1, 16]} />
    {[-6, -4.5, -3, -1.5, 0, 1.5, 3, 4.5, 6].map((x) => <B key={x} m={M.wallDk} p={[x, 0.005, 10]} s={[0.06, 0.01, 16]} />)}
    {[7.5, 9, 10.5, 12, 13.5].map((z) => <B key={z} m={M.wallDk} p={[0, 0.006, z]} s={[16, 0.01, 0.06]} />)}
    <B m={M.mat} p={[0, 0.02, 11]} s={[3.4, 0.04, 1.5]} />
    <B m={M.matDk} p={[0, 0.045, 11]} s={[3.4, 0.01, 0.12]} />
    <B m={M.yellow} p={[-1.62, 0.045, 11]} s={[0.12, 0.01, 1.5]} />
    <B m={M.yellow} p={[1.62, 0.045, 11]} s={[0.12, 0.01, 1.5]} />
    {/* back wall + stripes + mirror */}
    <B m={M.wall} p={[0, 2.6, 6.2]} s={[26, 5.4, 0.3]} />
    <B m={M.yellow} p={[0, 3.55, 6.38]} s={[26, 0.16, 0.05]} />
    <B m={M.wallDk} p={[0, 0.55, 6.38]} s={[26, 1.1, 0.05]} />
    <B m={M.mat} p={[0, 1.12, 6.4]} s={[26, 0.1, 0.05]} />
    {[-4.4, 0, 4.4].map((x) => (
      <group key={x} position={[x, 2.15, 6.4]}>
        <mesh geometry={plane} material={M.mirror} scale={[3.6, 1.9, 1]} />
        <B m={M.steel} p={[0, 0.98, 0.01]} s={[3.7, 0.07, 0.04]} />
        <B m={M.steel} p={[0, -0.98, 0.01]} s={[3.7, 0.07, 0.04]} />
      </group>))}
    <Poster text="NO PAIN NO GAIN" bg="#c0392b" p={[0, 4.25, 6.42]} s={[5.2, 1.0]} />
    <Poster text="DAY 1" bg="#ffd21f" fg="#111" p={[-5.6, 4.1, 6.42]} s={[2.2, 0.9]} />
    <Poster text="100 PUSH-UPS" bg="#1a3a6b" p={[5.6, 4.1, 6.42]} s={[2.8, 0.9]} />
    {/* dumbbell rack left */}
    <group position={[-2.7, 0, 9.8]}>
      <B m={M.iron} p={[0, 0.35, 0]} s={[2.2, 0.08, 0.5]} />
      <B m={M.iron} p={[0, 0.85, -0.1]} s={[2.2, 0.08, 0.5]} />
      {[-1.0, 1.0].map((x) => <B key={x} m={M.iron} p={[x, 0.45, 0]} s={[0.09, 0.9, 0.5]} />)}
      {[-0.75, -0.25, 0.25, 0.75].map((x, i) => <Dumbbell key={x} p={[x, 0.52, 0]} s={0.85 + i * 0.12} col={i % 2 ? M.black : M.iron} />)}
      {[-0.6, 0, 0.6].map((x, i) => <Dumbbell key={x} p={[x, 1.0, -0.1]} s={0.7 + i * 0.1} col={M.teal} />)}
    </group>
    {/* bench + barbell right */}
    <group position={[2.8, 0, 9.9]}>
      <B m={M.black} p={[0, 0.48, 0]} s={[1.7, 0.12, 0.45]} />
      {[-0.7, 0.7].map((x) => <B key={x} m={M.iron} p={[x, 0.22, 0]} s={[0.09, 0.45, 0.4]} />)}
      {[-0.85, 0.85].map((x) => <B key={x} m={M.iron} p={[x, 0.75, 0]} s={[0.08, 1.5, 0.08]} />)}
      <C m={M.steel} p={[0, 1.45, 0]} s={[0.03, 2.5, 0.03]} r={[0, 0, Math.PI / 2]} />
      {[-1.1, -0.95, 0.95, 1.1].map((x, i) => <C key={x} m={i % 2 ? M.mat : M.black} p={[x, 1.45, 0]} s={[0.34 - (i % 2) * 0.07, 0.07, 0.34 - (i % 2) * 0.07]} r={[0, 0, Math.PI / 2]} />)}
    </group>
    {/* kettlebells + loose dumbbells foreground */}
    <Kettlebell p={[-2.2, 0, 12.3]} col={M.orange} />
    <Kettlebell p={[2.3, 0, 12.4]} col={M.teal} />
    <Dumbbell p={[-1.9, 0.12, 10.2]} s={1.15} col={M.black} />
    <Dumbbell p={[2.0, 0.12, 10.0]} s={1.15} col={M.black} />
    {/* ceiling lamps */}
    {[-3.5, 0, 3.5].map((x) => (
      <group key={x} position={[x, 4.6 + lampBob, 9.5]}>
        <C m={M.iron} p={[0, 0.45, 0]} s={[0.02, 0.9, 0.02]} />
        <C m={M.black} p={[0, 0, 0]} s={[0.34, 0.18, 0.34]} />
        <mesh geometry={sph} material={M.lamp} scale={0.16} position={[0, -0.12, 0]} />
      </group>))}
    {/* wall clock + fan */}
    <group position={[6.8, 3.2, 6.45]}>
      <C m={M.white} p={[0, 0, 0]} s={[0.42, 0.06, 0.42]} r={[Math.PI / 2, 0, 0]} />
      <B m={M.black} p={[0, 0.12, 0.05]} s={[0.04, 0.26, 0.02]} r={[0, 0, -0.7]} />
      <B m={M.black} p={[0.08, 0.02, 0.05]} s={[0.04, 0.2, 0.02]} r={[0, 0, 1.9]} />
    </group>
  </>);
};
export const SetAfter: React.FC<P> = () => null;
