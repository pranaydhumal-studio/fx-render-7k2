// PROPS KIT: ready furniture / set dressing in our flat-character toon style.
// Inspired by thuann-vn/claude-3d-animated-shorts' CC0 Kenney prop library
// (MIT repo, see engine/ATTRIBUTION.md) - but every model here is our own
// procedural geometry: no external assets, nothing to download, a handful of
// boxes/cylinders each so render time does not move. Real sizes in metres,
// origin on the floor centre, front facing +z. Colour via props, defaults warm.
import React from 'react';
import * as THREE from 'three';
import {lookToon as toon} from '../../look/look';

const box = new THREE.BoxGeometry(1, 1, 1), cyl = new THREE.CylinderGeometry(1, 1, 1, 18),
  sph = new THREE.SphereGeometry(1, 16, 12), cone = new THREE.ConeGeometry(1, 1, 18),
  torus = new THREE.TorusGeometry(1, 0.08, 8, 24);
const mat = (c: string, g = 0) => toon({color: c}, g);
const WOOD = '#8a5c33', WOOD_D = '#5f3d22', CREAM = '#efe3c2', IRON = '#33383e', BRASS = '#a87c2e';
type P3 = [number, number, number];
const B: React.FC<{m: THREE.Material; p: P3; s: P3; r?: P3}> = ({m, p, s, r}) =>
  <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: P3; s: P3; r?: P3}> = ({m, p, s, r}) =>
  <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow />;
const S: React.FC<{m: THREE.Material; p: P3; s: P3}> = ({m, p, s}) =>
  <mesh geometry={sph} material={m} position={p} scale={s} castShadow />;
type Base = {p?: P3; ry?: number; c?: string};
const G: React.FC<Base & {children: React.ReactNode}> = ({p = [0, 0, 0], ry = 0, children}) =>
  <group position={p} rotation={[0, ry, 0]}>{children}</group>;
const legs4 = (m: THREE.Material, w: number, d: number, h: number, t = 0.05) =>
  ([[-1, -1], [1, -1], [-1, 1], [1, 1]] as const).map(([a, b], i) =>
    <B key={i} m={m} p={[a * (w / 2 - t), h / 2, b * (d / 2 - t)]} s={[t, h, t]} />);

// DETAIL RULE (Pranay 2026-12-24): props must read in detail, never flat
// boxes — table = legs+plank top+drawer/knob+objects on top; shelf =
// packets/jars; counter = glass front+items+scale; cycle = spokes; STD
// booth = signage board; CRT TV = antenna+knobs (TV vintage below).
export const Table: React.FC<Base & {w?: number; d?: number; h?: number; objects?: boolean}> =
  ({w = 1.4, d = 0.85, h = 0.75, objects = true, c = WOOD, ...b}) => (
  <G {...b}>{legs4(mat(WOOD_D), w, d, h - 0.05)}
    <B m={mat(c)} p={[0, h - 0.025, 0]} s={[w, 0.05, d]} />
    {[-d / 6, d / 6].map((z) => <B key={z} m={mat(WOOD_D)} p={[0, h + 0.001, z]} s={[w - 0.04, 0.004, 0.012]} />)}
    <B m={mat(WOOD_D)} p={[0, h - 0.11, d / 2 - 0.04]} s={[w - 0.16, 0.12, 0.03]} />
    <B m={mat(WOOD_D)} p={[0, h - 0.11, -d / 2 + 0.04]} s={[w - 0.16, 0.12, 0.03]} />
    {[-1, 1].map((a) => <B key={a} m={mat(WOOD_D)} p={[a * (w / 2 - 0.04), h - 0.11, 0]} s={[0.03, 0.12, d - 0.16]} />)}
    <B m={mat('#6e4525')} p={[w / 4, h - 0.13, d / 2 - 0.015]} s={[w / 2.4, 0.16, 0.02]} />
    <S m={mat(BRASS, 1)} p={[w / 4, h - 0.13, d / 2 + 0.01]} s={[0.025, 0.025, 0.025]} />
    {[-1, 1].map((a) => <B key={'s' + a} m={mat(WOOD_D)} p={[a * (w / 2 - 0.05), 0.16, 0]} s={[0.035, 0.035, d - 0.1]} />)}
    {objects && <>
      <B m={mat('#a03b2a')} p={[-w / 3, h + 0.035, 0.08]} s={[0.3, 0.07, 0.22]} r={[0, 0.3, 0]} />
      <B m={mat(CREAM)} p={[-w / 3, h + 0.075, 0.08]} s={[0.27, 0.012, 0.19]} r={[0, 0.3, 0]} />
      <C m={mat('#2f6f73')} p={[w / 3.2, h + 0.055, -0.1]} s={[0.05, 0.11, 0.05]} />
      <mesh geometry={torus} material={mat('#2f6f73')} position={[w / 3.2 + 0.055, h + 0.055, -0.1]} scale={0.032} />
      <C m={mat('#e9b64a')} p={[0.05, h + 0.09, 0.18]} s={[0.035, 0.18, 0.035]} />
      <C m={mat(IRON)} p={[0.05, h + 0.19, 0.18]} s={[0.02, 0.03, 0.02]} />
    </>}</G>);
export const Chair: React.FC<Base> = ({c = WOOD, ...b}) => (
  <G {...b}>{legs4(mat(WOOD_D), 0.44, 0.42, 0.45, 0.04)}
    <B m={mat(c)} p={[0, 0.47, 0]} s={[0.46, 0.05, 0.44]} />
    {[-0.19, 0.19].map((x) => <B key={x} m={mat(WOOD_D)} p={[x, 0.72, -0.2]} s={[0.04, 0.55, 0.04]} />)}
    <B m={mat(c)} p={[0, 0.92, -0.2]} s={[0.44, 0.14, 0.035]} />
    <B m={mat(c)} p={[0, 0.7, -0.2]} s={[0.44, 0.09, 0.035]} /></G>);
export const Stool: React.FC<Base> = ({c = '#a03b2a', ...b}) => (
  <G {...b}><C m={mat(IRON)} p={[0, 0.03, 0]} s={[0.24, 0.05, 0.24]} />
    <C m={mat(IRON)} p={[0, 0.32, 0]} s={[0.035, 0.55, 0.035]} />
    <C m={mat(c)} p={[0, 0.64, 0]} s={[0.21, 0.09, 0.21]} /></G>);
export const Shelf: React.FC<Base & {w?: number; h?: number; books?: boolean; packets?: boolean}> = ({w = 1.1, h = 1.9, books = true, packets = false, c = WOOD_D, ...b}) => (
  <G {...b}>{[-w / 2 + 0.03, w / 2 - 0.03].map((x) => <B key={x} m={mat(c)} p={[x, h / 2, 0]} s={[0.06, h, 0.32]} />)}
    <B m={mat(c)} p={[0, h - 0.03, 0]} s={[w, 0.06, 0.32]} />
    {[0.06, 0.55, 1.02, 1.45].map((y) => <B key={y} m={mat(c)} p={[0, y, 0]} s={[w - 0.06, 0.045, 0.3]} />)}
    {packets && [0.09, 0.58, 1.05, 1.48].flatMap((y, r) =>
      Array.from({length: 6}, (_, i) => {
        const cols = ['#d64541', '#e9b64a', '#2f6f73', '#3d5a80', '#e67e22', '#6a994e'];
        const x = -w / 2 + 0.15 + i * ((w - 0.26) / 6);
        return i % 3 === 2
          ? <group key={r + '-' + i}><C m={mat(cols[(i + r) % 6])} p={[x, y + 0.14, 0.02]} s={[0.055, 0.28, 0.055]} />
              <C m={mat(BRASS, 1)} p={[x, y + 0.3, 0.02]} s={[0.058, 0.04, 0.058]} />
              <B m={mat(CREAM)} p={[x, y + 0.14, 0.078]} s={[0.07, 0.12, 0.005]} /></group>
          : <group key={r + '-' + i}><B m={mat(cols[(i + r * 2) % 6])} p={[x, y + 0.16, 0.02]} s={[0.11, 0.32, 0.07]} />
              <B m={mat('#ffffff')} p={[x, y + 0.2, 0.058]} s={[0.08, 0.14, 0.005]} />
              <B m={mat(cols[(i + r * 2 + 3) % 6])} p={[x, y + 0.3, 0.058]} s={[0.08, 0.05, 0.005]} /></group>;
      }))}
    {books && !packets && [0.09, 0.58, 1.05, 1.48].flatMap((y, r) =>
      Array.from({length: 7}, (_, i) => (
        <B key={r + '-' + i} m={mat(['#a03b2a', '#2f6f73', '#e9b64a', '#3d5a80', '#6a994e', '#bc6c25', '#7f4f24'][(i + r * 3) % 7])}
          p={[-w / 2 + 0.14 + i * ((w - 0.24) / 7), y + 0.17, 0.02]} s={[0.055, 0.3 + ((i * 37 + r * 11) % 5) * 0.02, 0.2]} />)))}</G>);
export const Sofa: React.FC<Base> = ({c = '#2f6f73', ...b}) => (
  <G {...b}><B m={mat(c)} p={[0, 0.32, 0]} s={[1.9, 0.42, 0.85]} />
    <B m={mat(c)} p={[0, 0.72, -0.34]} s={[1.9, 0.55, 0.2]} />
    {[-0.86, 0.86].map((x) => <B key={x} m={mat(c)} p={[x, 0.55, 0]} s={[0.2, 0.5, 0.85]} />)}
    {[-0.42, 0.42].map((x) => <B key={x} m={mat('#3a838a')} p={[x, 0.56, 0.05]} s={[0.78, 0.12, 0.66]} />)}
    {legs4(mat(WOOD_D), 1.8, 0.75, 0.12, 0.06)}</G>);
export const Bed: React.FC<Base> = ({c = '#e9e2d0', ...b}) => (
  <G {...b}><B m={mat(WOOD_D)} p={[0, 0.55, -1.02]} s={[1.5, 1.1, 0.08]} />
    <B m={mat(WOOD)} p={[0, 0.2, 0]} s={[1.5, 0.28, 2.1]} />
    <B m={mat(CREAM)} p={[0, 0.42, 0]} s={[1.42, 0.18, 2.0]} />
    <B m={mat(c)} p={[0, 0.5, 0.32]} s={[1.44, 0.1, 1.35]} />
    <B m={mat('#ffffff')} p={[0, 0.56, -0.72]} s={[0.85, 0.14, 0.45]} /></G>);
export const DeskLamp: React.FC<Base> = ({c = BRASS, ...b}) => (
  <G {...b}><C m={mat(IRON)} p={[0, 0.02, 0]} s={[0.11, 0.04, 0.11]} />
    <C m={mat(IRON)} p={[0, 0.22, 0]} s={[0.02, 0.4, 0.02]} r={[0, 0, 0.35]} />
    <mesh geometry={cone} material={mat(c, 1)} position={[0.14, 0.44, 0]} scale={[0.13, 0.16, 0.13]} rotation={[0, 0, 2.6]} castShadow />
    <S m={new THREE.MeshBasicMaterial({color: new THREE.Color(1.8, 1.55, 1.0)})} p={[0.19, 0.4, 0]} s={[0.04, 0.04, 0.04]} /></G>);
export const FloorLamp: React.FC<Base> = ({c = CREAM, ...b}) => (
  <G {...b}><C m={mat(IRON)} p={[0, 0.03, 0]} s={[0.16, 0.05, 0.16]} />
    <C m={mat(IRON)} p={[0, 0.8, 0]} s={[0.025, 1.55, 0.025]} />
    <C m={mat(c)} p={[0, 1.62, 0]} s={[0.24, 0.3, 0.24]} />
    <S m={new THREE.MeshBasicMaterial({color: new THREE.Color(1.7, 1.45, 0.95)})} p={[0, 1.58, 0]} s={[0.07, 0.07, 0.07]} /></G>);
export const Plant: React.FC<Base & {s?: number}> = ({s = 1, c = '#b5651d', ...b}) => (
  <G {...b}><group scale={s}>
    <C m={mat(c)} p={[0, 0.18, 0]} s={[0.2, 0.36, 0.2]} />
    <C m={mat('#8a4a16')} p={[0, 0.37, 0]} s={[0.23, 0.06, 0.23]} />
    {[[0, 0.72, 0, 0.3], [-0.2, 0.58, 0.08, 0.2], [0.2, 0.6, -0.06, 0.22], [0.05, 0.55, 0.18, 0.18]].map(([x, y, z, r], i) =>
      <S key={i} m={mat(i % 2 ? '#4a7c3a' : '#5d9448')} p={[x, y, z]} s={[r, r * 0.85, r]} />)}
  </group></G>);
export const Crate: React.FC<Base & {s?: number}> = ({s = 0.55, c = WOOD, ...b}) => (
  <G {...b}><group scale={s / 0.55}>
    <B m={mat(c)} p={[0, 0.275, 0]} s={[0.55, 0.55, 0.55]} />
    {[0.06, 0.49].map((y) => <B key={y} m={mat(WOOD_D)} p={[0, y, 0.28]} s={[0.57, 0.07, 0.02]} />)}
    <B m={mat(WOOD_D)} p={[0, 0.275, 0.28]} s={[0.72, 0.07, 0.02]} r={[0, 0, 0.785]} />
    <B m={mat(WOOD_D)} p={[0, 0.275, 0.28]} s={[0.72, 0.07, 0.02]} r={[0, 0, -0.785]} />
  </group></G>);
export const Barrel: React.FC<Base> = ({c = WOOD, ...b}) => (
  <G {...b}><C m={mat(c)} p={[0, 0.42, 0]} s={[0.3, 0.84, 0.3]} />
    {[0.14, 0.42, 0.7].map((y) => <mesh key={y} geometry={torus} material={mat(IRON)}
      position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} scale={0.305} />)}</G>);
export const Counter: React.FC<Base & {w?: number; items?: boolean}> = ({w = 2.2, items = true, c = WOOD_D, ...b}) => (
  <G {...b}><B m={mat(c)} p={[0, 0.5, 0]} s={[w, 1.0, 0.62]} />
    <B m={mat(WOOD)} p={[0, 1.03, 0]} s={[w + 0.12, 0.06, 0.72]} />
    {Array.from({length: Math.floor(w / 0.55)}, (_, i) =>
      <B key={i} m={mat('#4e3320')} p={[-w / 2 + 0.32 + i * 0.55, 0.5, 0.32]} s={[0.42, 0.78, 0.02]} />)}
    <B m={new THREE.MeshBasicMaterial({color: '#cfe8ef', transparent: true, opacity: 0.35})}
      p={[0, 0.82, 0.335]} s={[w - 0.15, 0.3, 0.01]} />
    <B m={mat(BRASS, 1)} p={[0, 0.98, 0.335]} s={[w - 0.1, 0.025, 0.02]} />
    {items && <>
      {[-0.7, -0.45, 0.55, 0.8].map((fx, i) =>
        <group key={i}><C m={mat(['#d64541', '#e9b64a', '#2f6f73', '#e67e22'][i])}
          p={[fx * w / 2, 1.2, 0.12]} s={[0.075, 0.28, 0.075]} />
          <C m={mat(BRASS, 1)} p={[fx * w / 2, 1.36, 0.12]} s={[0.078, 0.04, 0.078]} /></group>)}
      <group position={[0.1, 1.06, -0.05]}>
        <B m={mat(IRON)} p={[0, 0.03, 0]} s={[0.34, 0.06, 0.24]} />
        <C m={mat(BRASS, 1)} p={[0, 0.22, 0]} s={[0.02, 0.34, 0.02]} />
        <B m={mat(BRASS, 1)} p={[0, 0.4, 0]} s={[0.52, 0.02, 0.02]} />
        {[-0.24, 0.24].map((x) => <group key={x}>
          <C m={mat(IRON)} p={[x, 0.33, 0]} s={[0.006, 0.14, 0.006]} />
          <C m={mat(BRASS, 1)} p={[x, 0.25, 0]} s={[0.1, 0.025, 0.1]} /></group>)}
      </group>
      <B m={mat('#a03b2a')} p={[-w / 2 + 0.28, 1.1, -0.15]} s={[0.34, 0.08, 0.25]} r={[0, -0.2, 0]} />
    </>}</G>);

// 2010 cycle: spoked wheels, frame, handlebar, seat, carrier, bell, stand.
export const Cycle: React.FC<Base & {c?: string}> = ({c = '#1d3557', ...b}) => {
  const wheel = (x: number) => (
    <group key={x} position={[x, 0.35, 0]}>
      <mesh geometry={torus} material={mat(IRON)} scale={0.35} />
      <mesh geometry={torus} material={mat('#9aa5ad')} scale={0.325} />
      {Array.from({length: 8}, (_, i) =>
        <C key={i} m={mat('#c8d0d6')} p={[0, 0, 0]} s={[0.004, 0.65, 0.004]} r={[0, 0, i * Math.PI / 8]} />)}
      <C m={mat(BRASS, 1)} p={[0, 0, 0]} s={[0.03, 0.05, 0.03]} r={[Math.PI / 2, 0, 0]} />
    </group>);
  return (
  <G {...b}>{wheel(-0.55)}{wheel(0.55)}
    <C m={mat(c)} p={[0, 0.62, 0]} s={[0.022, 1.05, 0.022]} r={[0, 0, Math.PI / 2 - 0.12]} />
    <C m={mat(c)} p={[-0.28, 0.55, 0]} s={[0.022, 0.75, 0.022]} r={[0, 0, 0.9]} />
    <C m={mat(c)} p={[0.32, 0.58, 0]} s={[0.022, 0.7, 0.022]} r={[0, 0, -0.55]} />
    <C m={mat(IRON)} p={[0.5, 0.85, 0]} s={[0.018, 0.4, 0.018]} r={[0, 0, -0.25]} />
    <C m={mat(IRON)} p={[0.56, 1.05, 0]} s={[0.016, 0.46, 0.016]} r={[Math.PI / 2, 0, 0]} />
    {[-0.21, 0.21].map((z) => <C key={z} m={mat('#22252a')} p={[0.56, 1.05, z]} s={[0.022, 0.09, 0.022]} r={[Math.PI / 2, 0, 0]} />)}
    <S m={mat(BRASS, 1)} p={[0.56, 1.09, 0.1]} s={[0.03, 0.02, 0.03]} />
    <C m={mat(IRON)} p={[-0.38, 0.85, 0]} s={[0.018, 0.3, 0.018]} />
    <B m={mat('#4a2c17')} p={[-0.4, 1.02, 0]} s={[0.3, 0.06, 0.16]} />
    <B m={mat(IRON)} p={[-0.62, 0.78, 0]} s={[0.42, 0.02, 0.3]} />
    {[-0.14, 0, 0.14].map((z) => <B key={z} m={mat(IRON)} p={[-0.62, 0.79, z]} s={[0.42, 0.012, 0.02]} />)}
    <C m={mat(IRON)} p={[-0.05, 0.35, 0.02]} s={[0.09, 0.03, 0.09]} r={[Math.PI / 2, 0, 0]} />
    <C m={mat(IRON)} p={[-0.18, 0.2, 0.1]} s={[0.012, 0.45, 0.012]} r={[0.35, 0, 0.3]} />
  </G>);
};

// STD/PCO booth: frame, glass panels, yellow signage board, phone shelf.
export const StdBooth: React.FC<Base> = ({...b}) => (
  <G {...b}>
    {legs4(mat(IRON), 1.0, 0.9, 2.3, 0.06)}
    <B m={mat('#c0392b')} p={[0, 2.42, 0]} s={[1.2, 0.1, 1.1]} />
    <B m={mat('#f4c20d')} p={[0, 2.18, 0.47]} s={[1.05, 0.36, 0.04]} />
    <B m={mat('#1d3557')} p={[0, 2.18, 0.495]} s={[0.85, 0.2, 0.01]} />
    <B m={new THREE.MeshBasicMaterial({color: '#cfe8ef', transparent: true, opacity: 0.4})}
      p={[0, 1.25, 0.44]} s={[0.9, 1.5, 0.02]} />
    {[-0.51, 0.51].map((x) =>
      <B key={x} m={new THREE.MeshBasicMaterial({color: '#cfe8ef', transparent: true, opacity: 0.35})}
        p={[x, 1.25, 0]} s={[0.02, 1.5, 0.85]} />)}
    <B m={mat('#8a5c33')} p={[0, 0.5, -0.38]} s={[0.95, 1.0, 0.05]} />
    <B m={mat(WOOD)} p={[0, 1.02, -0.15]} s={[0.8, 0.05, 0.4]} />
    <B m={mat('#22252a')} p={[-0.18, 1.14, -0.15]} s={[0.3, 0.18, 0.24]} />
    <B m={mat('#22252a')} p={[0.22, 1.1, -0.15]} s={[0.09, 0.12, 0.3]} r={[0, 0, 0.15]} />
    <C m={mat('#22252a')} p={[0.05, 0.85, -0.1]} s={[0.008, 0.45, 0.008]} r={[0, 0, 0.4]} />
  </G>);
export const TV: React.FC<Base & {vintage?: boolean}> = ({vintage = false, ...b}) => (
  <G {...b}>{vintage ? <>
    <B m={mat(WOOD_D)} p={[0, 0.42, 0]} s={[0.78, 0.62, 0.42]} />
    <B m={new THREE.MeshBasicMaterial({color: '#b9d9ea'})} p={[-0.06, 0.44, 0.22]} s={[0.52, 0.42, 0.02]} />
    {[0.62, 0.42].map((y) => <C key={y} m={mat(BRASS, 1)} p={[0.3, y, 0.22]} s={[0.045, 0.03, 0.045]} r={[Math.PI / 2, 0, 0]} />)}
    <C m={mat(IRON)} p={[-0.18, 0.95, 0]} s={[0.008, 0.55, 0.008]} r={[0, 0, 0.5]} />
    <C m={mat(IRON)} p={[0.18, 0.95, 0]} s={[0.008, 0.55, 0.008]} r={[0, 0, -0.5]} />
    {legs4(mat(WOOD_D), 0.7, 0.36, 0.12, 0.04)}</> : <>
    <B m={mat('#1c1e24')} p={[0, 0.62, 0]} s={[1.25, 0.72, 0.05]} />
    <B m={new THREE.MeshBasicMaterial({color: '#7fb6d9'})} p={[0, 0.62, 0.03]} s={[1.16, 0.64, 0.01]} />
    <B m={mat(IRON)} p={[0, 0.13, 0]} s={[0.5, 0.26, 0.3]} /></>}</G>);
export const Rug: React.FC<Base & {w?: number; d?: number}> = ({w = 2.4, d = 1.7, c = '#a03b2a', ...b}) => (
  <G {...b}><B m={mat(c)} p={[0, 0.012, 0]} s={[w, 0.024, d]} />
    <B m={mat(CREAM)} p={[0, 0.026, 0]} s={[w - 0.3, 0.006, d - 0.3]} />
    <B m={mat(c)} p={[0, 0.03, 0]} s={[w - 0.55, 0.006, d - 0.55]} /></G>);
