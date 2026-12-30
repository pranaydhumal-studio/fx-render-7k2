// Agla Episode Series 2 "Cricket Trial" Part 1 — mromidev engine style:
// flat 2D ink-outline characters (mromi-bridge/toon.ts, MIT) in a colourful 3D town/maidan.
// Voice/captions/cover assembled outside (existing s2ep1 assets); this renders the visual track only.
// Timeline synced to s2ep1/timing.json bounds (visual t = voice t, cover added in assembly).
import "@fontsource/archivo-black/400.css";
import React, { useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { Pen, bodyFront, bodySide, Outfit, Expr } from "../mromi-bridge/toon";

export const CRICKET_FRAMES = 1452; // 48.4s @30fps (47.8 voice + 0.6 tail)
const FPS = 30;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const seg = (t: number, a: number, b: number) => smooth((t - a) / (b - a));

// ---------- cast (distinct silhouettes: slim kid / stout coach / dress maa) ----------
const ARMAAN: Outfit = { jacket: "#2563eb", pants: "#1e293b", boots: "#f4f1ea", hat: "hair", hair: "#171717", skin: "#c99067" };
const COACH: Outfit = { jacket: "#f59e0b", pants: "#334155", boots: "#3b2a1a", hat: "cap", cap: "#dc2626", moustache: "#e5e7eb", skin: "#b57a4e", build: "stout" };
const MAA: Outfit = { jacket: "#be185d", pants: "#7c2d4e", boots: "#5a3b2a", hat: "bonnet", dress: "#c25a7a", hair: "#2a1a12", skin: "#c99067" };
const OUTFITS: Record<string, Outfit> = { armaan: ARMAAN, coach: COACH, maa: MAA };
const SEEDS: Record<string, number> = { armaan: 3, coach: 5, maa: 2 };

// ---------- character sprite textures (cached, quantized phase) ----------
const texCache = new Map<string, THREE.CanvasTexture>();
function charTex(who: string, expr: Expr, mode: string, phase: number, side: boolean, wave: number, look: number) {
  const ph = Math.round(phase * 20) / 20;
  const key = [who, expr, mode, ph, side ? "S" : "F", Math.round(wave * 4), look].join("|");
  let tex = texCache.get(key);
  if (tex) return tex;
  const cv = document.createElement("canvas");
  cv.width = 720; cv.height = 1200;
  const g = cv.getContext("2d")!;
  g.setTransform(1.2, 0, 0, 1.2, 0, 0);
  const pen = new Pen(g);
  const o = OUTFITS[who];
  if (side) bodySide(pen, o, { phase: ph, expr, mode: mode === "stand" ? "stand" : "march", stride: 1.15, seed: SEEDS[who] });
  else bodyFront(pen, o, { phase: ph, expr, mode: (mode === "stand" ? "stand" : mode === "stroll" ? "stroll" : "march") as never, wave: wave || undefined, look, seed: SEEDS[who] });
  tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  texCache.set(key, tex);
  return tex;
}

type ActorDef = { who: string; x: number; z: number; s?: number; expr: Expr; mode?: string; phase?: number; side?: boolean; mirror?: boolean; wave?: number; look?: number; bob?: number };
const Actor: React.FC<{ a: ActorDef; camPos: THREE.Vector3 }> = ({ a, camPos }) => {
  const tex = charTex(a.who, a.expr, a.mode ?? "stand", a.phase ?? 0, !!a.side, a.wave ?? 0, a.look ?? 0);
  const s = (a.s ?? 1) * 1.32;
  const yaw = Math.atan2(camPos.x - a.x, camPos.z - a.z);
  return (
    <mesh position={[a.x, 1.08 * s + (a.bob ?? 0), a.z]} rotation={[0, yaw, 0]} scale={[a.mirror ? -s : s, s, s]}>
      <planeGeometry args={[1.3, 2.16]} />
      <meshLambertMaterial map={tex} alphaTest={0.5} side={THREE.DoubleSide} />
    </mesh>
  );
};

// ---------- 3D set pieces ----------
const M = (c: string) => new THREE.MeshLambertMaterial({ color: c });
const Box: React.FC<{ p: [number, number, number]; s: [number, number, number]; c: string; r?: [number, number, number] }> = ({ p, s, c, r }) => (
  <mesh position={p} rotation={r}><boxGeometry args={s} /><meshLambertMaterial color={c} /></mesh>
);
const Cyl: React.FC<{ p: [number, number, number]; rt: number; rb: number; h: number; c: string; r?: [number, number, number] }> = ({ p, rt, rb, h, c, r }) => (
  <mesh position={p} rotation={r}><cylinderGeometry args={[rt, rb, h, 14]} /><meshLambertMaterial color={c} /></mesh>
);
const Sph: React.FC<{ p: [number, number, number]; rad: number; c: string; s?: [number, number, number] }> = ({ p, rad, c, s }) => (
  <mesh position={p} scale={s}><sphereGeometry args={[rad, 20, 16]} /><meshLambertMaterial color={c} /></mesh>
);

const House: React.FC<{ x: number; z: number; c: string; roof: string; w?: number; h?: number }> = ({ x, z, c, roof, w = 3.4, h = 2.6 }) => (
  <group position={[x, 0, z]}>
    <Box p={[0, h / 2, 0]} s={[w, h, 2.6]} c={c} />
    <mesh position={[0, h + 0.55, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[w * 0.78, 1.2, 4]} /><meshLambertMaterial color={roof} /></mesh>
    <Box p={[-w / 4, 0.75, 1.32]} s={[0.7, 1.5, 0.06]} c="#5a3b2a" />
    <Box p={[w / 4, 1.6, 1.32]} s={[0.8, 0.8, 0.06]} c="#bfe3f2" />
    <Box p={[w / 4, 1.6, 1.36]} s={[0.08, 0.8, 0.04]} c="#5a3b2a" />
    <Box p={[w / 4, 1.6, 1.36]} s={[0.8, 0.08, 0.04]} c="#5a3b2a" />
  </group>
);
const Tree: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={s}>
    <Cyl p={[0, 0.9, 0]} rt={0.14} rb={0.2} h={1.8} c="#6b4423" />
    <Sph p={[0, 2.5, 0]} rad={1.15} c="#3e8e4f" />
    <Sph p={[-0.8, 2.0, 0.2]} rad={0.8} c="#4da65e" />
    <Sph p={[0.8, 2.1, -0.2]} rad={0.85} c="#357a44" />
  </group>
);
const Stumps: React.FC<{ x: number; z: number; fallen: number }> = ({ x, z, fallen }) => (
  <group position={[x, 0, z]}>
    {[-0.16, 0, 0.16].map((dx, i) => (
      <group key={i} position={[dx, 0, 0]} rotation={[fallen * (0.9 + i * 0.35), 0, fallen * (i - 1) * 0.5]}>
        <Cyl p={[0, 0.36, 0]} rt={0.035} rb={0.035} h={0.72} c="#f5c542" />
      </group>
    ))}
    {fallen < 0.3 && <>
      <Box p={[-0.08, 0.75, 0]} s={[0.13, 0.035, 0.035]} c="#e08a2e" />
      <Box p={[0.08, 0.75, 0]} s={[0.13, 0.035, 0.035]} c="#e08a2e" />
    </>}
  </group>
);
const Ball: React.FC<{ p: [number, number, number] }> = ({ p }) => (
  <group position={p}>
    <Sph p={[0, 0, 0]} rad={0.11} c="#c0272d" />
    <mesh rotation={[Math.PI / 2.4, 0.4, 0]}><torusGeometry args={[0.105, 0.012, 8, 24]} /><meshLambertMaterial color="#ffffff" /></mesh>
  </group>
);
const Shoe: React.FC<{ p: [number, number, number]; s?: number; torn?: boolean; ry?: number }> = ({ p, s = 1, torn, ry = 0 }) => (
  <group position={p} scale={s} rotation={[0, ry, 0]}>
    <Box p={[0, 0.07, 0]} s={[0.62, 0.1, 0.24]} c="#f4f1ea" />
    <Box p={[-0.08, 0.2, 0]} s={[0.42, 0.18, 0.22]} c={torn ? "#94a3b8" : "#2563eb"} />
    <Sph p={[0.24, 0.13, 0]} rad={0.13} c={torn ? "#cbd5e1" : "#3b82f6"} s={[1.3, 0.75, 0.9]} />
    {[-0.18, -0.08, 0.02].map((dx, i) => <Box key={i} p={[dx, 0.3, 0]} s={[0.05, 0.03, 0.2]} c="#ffffff" />)}
    {torn && <Box p={[0.34, 0.22, 0.05]} s={[0.2, 0.03, 0.16]} c="#64748b" r={[0, 0, 0.7]} />}
  </group>
);

const Maidan: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -6]}><planeGeometry args={[60, 44]} /><meshLambertMaterial color="#58a85c" /></mesh>
    <Box p={[0, 0.02, -3]} s={[2.2, 0.05, 15]} c="#d9b878" />
    <Box p={[0, 0.06, 2.6]} s={[2.2, 0.02, 0.14]} c="#ffffff" />
    <Box p={[0, 0.06, -8.6]} s={[2.2, 0.02, 0.14]} c="#ffffff" />
    <House x={-7.5} z={-13} c="#f2c14e" roof="#c0392b" />
    <House x={-3.6} z={-14.5} c="#f6e3c5" roof="#8c5a2b" w={3} h={2.3} />
    <House x={4.2} z={-14} c="#a8d8ea" roof="#2f5f6a" />
    <House x={8.2} z={-12.5} c="#f4a9b8" roof="#7c2d4e" w={3} h={2.4} />
    <Tree x={-5.6} z={-9} s={1.2} /><Tree x={6.2} z={-8.5} /><Tree x={-8.6} z={-5} s={0.9} /><Tree x={9} z={-4} s={1.1} />
    <Sph p={[-11, 7.5, -22]} rad={1.6} c="#ffffff" s={[1.8, 0.55, 1]} />
    <Sph p={[9, 8.6, -24]} rad={1.4} c="#ffffff" s={[1.9, 0.5, 1]} />
    <Sph p={[13, 10, -26]} rad={1.1} c="#ffd93b" />
  </group>
);
const Dukaan: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -4]}><planeGeometry args={[50, 34]} /><meshLambertMaterial color="#cbb59a" /></mesh>
    <Box p={[0, 2.1, -7]} s={[11, 4.2, 0.5]} c="#f6e3c5" />
    <Box p={[0, 4.45, -6.9]} s={[11.4, 0.55, 0.7]} c="#c0392b" />
    <Box p={[0, 3.55, -6.2]} s={[10, 0.12, 1.9]} c="#e2453c" r={[0.28, 0, 0]} />
    {[-3.4, -1.15, 1.15, 3.4].map((x, i) => (
      <group key={i}>
        <Box p={[x, 1.55, -6.55]} s={[1.9, 2.5, 0.18]} c="#8c5a2b" />
        {[0.85, 1.55, 2.25].map((y, j) => (
          <group key={j}>
            <Box p={[x, y - 0.28, -6.35]} s={[1.8, 0.07, 0.5]} c="#6b4423" />
            <Shoe p={[x - 0.42, y - 0.24, -6.3]} s={0.85} ry={0.25} />
            <Shoe p={[x + 0.42, y - 0.24, -6.3]} s={0.85} ry={-0.2} />
          </group>
        ))}
      </group>
    ))}
    <House x={-8.6} z={-9} c="#a8d8ea" roof="#2f5f6a" w={3} h={2.4} />
    <House x={8.6} z={-9} c="#f2c14e" roof="#c0392b" w={3} h={2.4} />
    <Tree x={-6.4} z={-3.5} s={0.9} /><Tree x={6.6} z={-3} />
  </group>
);
const Ghar: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, -3]}><planeGeometry args={[40, 28]} /><meshLambertMaterial color="#d9a066" /></mesh>
    <Box p={[0, 2.3, -6.5]} s={[12, 4.6, 0.5]} c="#f7d9a8" />
    <Box p={[0, 4.85, -6.4]} s={[12.5, 0.5, 0.8]} c="#b5653f" />
    <Box p={[-3.2, 1.15, -6.15]} s={[1.3, 2.3, 0.15]} c="#6b4423" />
    <Box p={[3.1, 2.5, -6.15]} s={[1.7, 1.5, 0.12]} c="#bfe3f2" />
    <Box p={[3.1, 2.5, -6.05]} s={[0.09, 1.5, 0.06]} c="#6b4423" />
    <Box p={[3.1, 2.5, -6.05]} s={[1.7, 0.09, 0.06]} c="#6b4423" />
    {/* charpai */}
    <group position={[-2.9, 0, -3.4]} rotation={[0, 0.35, 0]}>
      <Box p={[0, 0.5, 0]} s={[2.2, 0.1, 1]} c="#c98a4b" />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-0.9 + i * 0.45, 0.56, 0]} s={[0.16, 0.03, 0.95]} c={i % 2 ? "#e2453c" : "#f2c14e"} />)}
      {[[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]].map(([x, z], i) => <Cyl key={i} p={[x, 0.25, z]} rt={0.05} rb={0.05} h={0.5} c="#6b4423" />)}
    </group>
    {/* matka + thali table */}
    <Sph p={[3.6, 0.42, -3.6]} rad={0.42} c="#b5653f" s={[1, 1.05, 1]} />
    <Cyl p={[3.6, 0.92, -3.6]} rt={0.2} rb={0.26} h={0.22} c="#9a4f2e" />
    <Box p={[1.9, 0.4, -2.6]} s={[1.1, 0.08, 0.8]} c="#8c5a2b" />
    {[[-0.45, -0.3], [0.45, -0.3], [-0.45, 0.3], [0.45, 0.3]].map(([x, z], i) => <Cyl key={i} p={[1.9 + x, 0.2, -2.6 + z]} rt={0.04} rb={0.04} h={0.4} c="#6b4423" />)}
    <Cyl p={[1.9, 0.5, -2.6]} rt={0.34} rb={0.26} h={0.07} c="#d7dde5" />
    <Sph p={[1.82, 0.58, -2.62]} rad={0.13} c="#f6e3c5" s={[1, 0.55, 1]} />
    <Sph p={[2.05, 0.58, -2.5]} rad={0.1} c="#e08a2e" s={[1, 0.6, 1]} />
    <Tree x={-6.8} z={-4} /><Tree x={7} z={-4.5} s={1.15} />
  </group>
);

// ---------- scene plan per voice line ----------
type Shot = { loc: "maidan" | "dukaan" | "ghar"; camA: [number, number, number]; camB: [number, number, number]; look: [number, number, number]; board?: string; boardC?: string };
const SHOTS: { a: number; b: number; s: Shot }[] = [
  { a: 0, b: 3.82, s: { loc: "maidan", camA: [1.6, 1.7, 5.2], camB: [0.7, 1.5, 3.9], look: [0, 1.25, 0], board: "DISTRICT TRIAL • 7 DIN!", boardC: "#dc2626" } },
  { a: 3.82, b: 8.05, s: { loc: "maidan", camA: [-3.4, 1.9, 5.6], camB: [-2.2, 1.7, 4.4], look: [0, 1.2, -1], board: "TRIAL KA LETTER AA GAYA!", boardC: "#2563eb" } },
  { a: 8.05, b: 12.43, s: { loc: "dukaan", camA: [2.6, 1.9, 4.6], camB: [1.4, 1.7, 3.4], look: [0, 1.25, -2], board: "NAYE SHOES ₹1,200 • JEB ₹300", boardC: "#b45309" } },
  { a: 12.43, b: 16.68, s: { loc: "ghar", camA: [-2.8, 1.8, 4.8], camB: [-1.7, 1.6, 3.6], look: [0.2, 1.2, -2] } },
  { a: 16.68, b: 21.13, s: { loc: "ghar", camA: [2.8, 1.7, 4.6], camB: [1.7, 1.55, 3.3], look: [0, 1.2, -2], board: "BAS EK MAUKA!", boardC: "#be185d" } },
  { a: 21.13, b: 24.7, s: { loc: "maidan", camA: [-3.6, 2.0, 5.8], camB: [-2.4, 1.8, 4.6], look: [0, 1.15, -1], board: "PHATE SHOES MEIN YORKER?", boardC: "#dc2626" } },
  { a: 24.7, b: 27.81, s: { loc: "maidan", camA: [3.4, 1.8, 2.6], camB: [2.7, 1.55, -1.6], look: [0, 0.85, -4.6], board: "SPEED 120!", boardC: "#16a34a" } },
  { a: 27.81, b: 31.6, s: { loc: "maidan", camA: [2.9, 1.8, 4.8], camB: [1.9, 1.6, 3.6], look: [0, 1.2, -1], board: "SHOES PHATE = BAHAR!", boardC: "#dc2626" } },
  { a: 31.6, b: 35.71, s: { loc: "dukaan", camA: [-2.7, 1.9, 4.8], camB: [-1.6, 1.7, 3.5], look: [0, 1.2, -2], board: "₹900 KA JUGAAD KAHAAN SE?", boardC: "#b45309" } },
  { a: 35.71, b: 39.5, s: { loc: "maidan", camA: [0.4, 1.6, 5.4], camB: [0, 1.45, 3.8], look: [0, 1.3, 0], board: "7 DIN • EK TRIAL • POORA GHAR", boardC: "#2563eb" } },
  { a: 39.5, b: 48.4, s: { loc: "maidan", camA: [-1.0, 2.4, 7.4], camB: [0, 2.25, 6.6], look: [0, 1.75, -1] } },
];
const shotAt = (t: number) => SHOTS.find((x) => t >= x.a && t < x.b) ?? SHOTS[SHOTS.length - 1];

function actorsAt(t: number): ActorDef[] {
  const walk = (speed = 1.6) => (t * speed) % 1;
  if (t < 3.82) return [{ who: "armaan", x: 0, z: 0, s: 1.12, expr: "shock", mode: "stand", bob: Math.sin(t * 9) * 0.02 }];
  if (t < 8.05) {
    const u = seg(t, 3.82, 5.2);
    return [
      { who: "coach", x: lerp(-3.4, -1.15, u), z: -1, expr: "grin", mode: u < 1 ? "march" : "stand", phase: walk(), wave: t > 5.2 ? 1 : 0, look: 1 },
      { who: "armaan", x: 1.1, z: -0.6, expr: t < 5.4 ? "neutral" : "shock", mode: "stand", look: -1, bob: t > 5.4 ? Math.abs(Math.sin(t * 7)) * 0.06 : 0 },
    ];
  }
  if (t < 12.43) return [
    { who: "armaan", x: -0.95, z: -1.6, expr: "nervous", mode: "stand", look: 1 },
    { who: "coach", x: 1.05, z: -1.9, expr: "stern", mode: "stand", look: -1 },
  ];
  if (t < 16.68) {
    const u = seg(t, 12.43, 13.8);
    return [
      { who: "maa", x: lerp(-2.6, -0.85, u), z: -2, expr: "nervous", mode: u < 1 ? "stroll" : "stand", phase: walk(1.1), look: 1 },
      { who: "armaan", x: 1.0, z: -1.7, expr: "neutral", mode: "stand", look: -1 },
    ];
  }
  if (t < 21.13) return [
    { who: "armaan", x: -0.8, z: -1.6, expr: "grin", mode: "stand", wave: 1, look: 1, bob: Math.abs(Math.sin(t * 5)) * 0.04 },
    { who: "maa", x: 0.9, z: -2, expr: t > 19 ? "relief" : "nervous", mode: "stand", look: -1 },
  ];
  if (t < 24.7) return [
    { who: "coach", x: -1.25, z: -1.2, expr: "stern", mode: "stand", wave: 1, look: 1 },
    { who: "armaan", x: 1.0, z: -0.8, expr: "grin", mode: "stand", look: -1, bob: Math.abs(Math.sin(t * 6)) * 0.05 },
  ];
  if (t < 27.81) {
    // bowling run-up (side view) toward stumps at z=-8.6, ball flies, celebrate
    const run = seg(t, 24.7, 26.0);
    const z = lerp(2.2, -3.2, run);
    const celeb = t > 26.55;
    return [
      { who: "armaan", x: 0, z, expr: celeb ? "laugh" : "stern", mode: celeb ? "stand" : "march", phase: walk(2.6), side: !celeb, mirror: true, wave: celeb ? 1 : 0, bob: celeb ? Math.abs(Math.sin(t * 9)) * 0.14 : 0 },
      { who: "coach", x: 2.3, z: -4.6, s: 0.92, expr: celeb ? "shock" : "neutral", mode: "stand", look: -1 },
    ];
  }
  if (t < 31.6) return [
    { who: "coach", x: -1.1, z: -1.2, expr: "grin", mode: "stand", wave: 1, look: 1 },
    { who: "armaan", x: 1.0, z: -0.9, expr: t < 29.6 ? "laugh" : "nervous", mode: "stand", look: -1 },
  ];
  if (t < 35.71) {
    const u = seg(t, 31.6, 34.6);
    return [{ who: "armaan", x: lerp(-2.4, 0.4, u), z: -1.8, expr: "nervous", mode: "stroll", phase: walk(1.2), look: 1 }];
  }
  if (t < 39.5) return [{ who: "armaan", x: 0, z: 0, s: 1.1, expr: "grin", mode: "stand", wave: 1, bob: Math.abs(Math.sin(t * 5)) * 0.05 }];
  return [
    { who: "coach", x: -1.45, z: -1.4, expr: "grin", mode: "stand", wave: 1, look: 1 },
    { who: "armaan", x: 0, z: -0.9, s: 1.08, expr: "shock", mode: "stand", bob: Math.abs(Math.sin(t * 6)) * 0.06 },
    { who: "maa", x: 1.45, z: -1.4, expr: "relief", mode: "stand", wave: 1, look: -1 },
  ];
}

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const { camera } = useThree();
  const { s, a, b } = shotAt(t);
  const u = smooth((t - a) / (b - a));
  const camPos = useMemo(() => new THREE.Vector3(), []);
  camPos.set(lerp(s.camA[0], s.camB[0], u), lerp(s.camA[1], s.camB[1], u), lerp(s.camA[2], s.camB[2], u));
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.copy(camPos);
  cam.fov = 42; cam.near = 0.1; cam.far = 200; cam.updateProjectionMatrix();
  cam.lookAt(s.look[0], s.look[1], s.look[2]);

  const ballFly = seg(t, 26.0, 26.5);
  const fallen = seg(t, 26.45, 26.85);
  return (
    <>
      <color attach="background" args={[t >= 35.71 && t < 39.5 ? "#f7c98b" : "#aee2f5"]} />
      <fog attach="fog" args={["#cfeaf7", 26, 60]} />
      <ambientLight intensity={1.15} />
      <directionalLight position={[6, 10, 6]} intensity={1.6} />
      <directionalLight position={[-6, 4, -4]} intensity={0.35} />
      {s.loc === "maidan" && <Maidan />}
      {s.loc === "dukaan" && <Dukaan />}
      {s.loc === "ghar" && <Ghar />}
      {s.loc === "maidan" && <Stumps x={0} z={-8.6} fallen={t >= 24.7 && t < 27.81 ? fallen : 0} />}
      {s.loc === "maidan" && t < 24.7 && <Stumps x={0} z={2.6} fallen={0} />}
      {/* script props */}
      {t < 3.82 && <Shoe p={[1.0, 0.02, 0.75]} s={1.05} torn ry={-0.5} />}
      {t >= 3.82 && t < 8.05 && (
        <group position={[-0.55, 1.35, -0.85]} rotation={[0, 0.5, Math.sin(t * 6) * 0.08]}>
          <Box p={[0, 0, 0]} s={[0.5, 0.66, 0.03]} c="#ffffff" />
          <Box p={[0, 0.2, 0.03]} s={[0.38, 0.07, 0.02]} c="#dc2626" />
          <Box p={[0, 0.02, 0.03]} s={[0.38, 0.05, 0.02]} c="#334155" />
          <Box p={[0, -0.14, 0.03]} s={[0.3, 0.05, 0.02]} c="#334155" />
        </group>
      )}
      {t >= 8.05 && t < 12.43 && <Shoe p={[0, 0.02, -0.4]} s={1.35} torn ry={0.4} />}
      {t >= 21.13 && t < 24.7 && <Ball p={[1.45, 1.25 + Math.abs(Math.sin(t * 5)) * 0.18, -0.55]} />}
      {t >= 24.7 && t < 27.81 && ballFly > 0 && (
        <Ball p={[0, lerp(1.5, 0.35, ballFly) + Math.sin(ballFly * Math.PI) * 0.25, lerp(-3.4, -8.55, ballFly)]} />
      )}
      {t >= 27.81 && t < 31.6 && <Shoe p={[0.15, 0.02, 0.15]} s={1.45} torn ry={-0.35} />}
      {t >= 35.71 && t < 39.5 && <Ball p={[0.62, 2.15 + Math.abs(Math.sin(t * 5)) * 0.1, 0.25]} />}
      {actorsAt(t).map((ac, i) => <Actor key={i} a={ac} camPos={camPos} />)}
    </>
  );
};

const Board: React.FC<{ text: string; c: string; pop: number }> = ({ text, c, pop }) => (
  <div style={{
    position: "absolute", top: 150, left: 0, right: 0, display: "flex", justifyContent: "center",
    transform: `scale(${0.85 + 0.15 * pop})`, opacity: pop,
  }}>
    <div style={{
      background: c, color: "#fff", fontFamily: "'Archivo Black', sans-serif", fontSize: 54,
      padding: "18px 34px", borderRadius: 22, border: "6px solid #241726", boxShadow: "0 10px 0 rgba(36,23,38,.85)",
      textAlign: "center", maxWidth: 940, lineHeight: 1.15,
    }}>{text}</div>
  </div>
);

export const CricketTrial: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const { s, a } = shotAt(t);
  const pop = seg(t, a, a + 0.35);
  const vote = t >= 39.5;
  const cards: [string, string, string, number][] = [
    ["A", "Coach sir se madad", "#2563eb", 40.6],
    ["B", "Mohalle mein kaam", "#16a34a", 42.8],
    ["C", "Phate shoes mein trial", "#dc2626", 45.0],
  ];
  return (
    <AbsoluteFill style={{ background: "#aee2f5" }}>
      <ThreeCanvas width={1080} height={1920} gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 42, near: 0.1, far: 200 }}>
        <Inner />
      </ThreeCanvas>
      {/* Gym-style intro (Pranay): title letters ke andar video, zoom-reveal full screen, ~3.2s.
          Voice hook is NOT delayed — intro plays over the hook line, whoosh added in assembly. */}
      {t < 3.2 && (() => {
        const p = clamp01(t / 3.2);
        const zoom = 1 + Math.pow(p, 2.2) * 8;
        const fade = p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1;
        return (
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{
            position: "absolute", inset: 0, opacity: fade,
            transform: `scale(${zoom})`, transformOrigin: "50% 46%",
          }}>
            <defs>
              <mask id="titleCut">
                <rect x={0} y={0} width={1080} height={1920} fill="#ffffff" />
                <text x={540} y={800} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize={182} fill="#000000" letterSpacing={2}>CRICKET</text>
                <text x={540} y={1040} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize={182} fill="#000000" letterSpacing={20}>TRIAL</text>
                <text x={540} y={1185} textAnchor="middle" fontFamily="'Archivo Black', sans-serif" fontSize={74} fill="#000000" letterSpacing={6}>7 DIN • ₹300</text>
              </mask>
            </defs>
            <rect x={-4000} y={-4000} width={9080} height={9920} fill="#14101f" mask="url(#titleCut)" />
          </svg>
        );
      })()}
      {/* PART badge + money HUD */}
      <div style={{ position: "absolute", top: 44, left: 40, background: "#f59e0b", color: "#241726", fontFamily: "'Archivo Black', sans-serif", fontSize: 46, padding: "12px 26px", borderRadius: 18, border: "5px solid #241726" }}>
        PART 1
      </div>
      <div style={{ position: "absolute", top: 44, right: 40, background: "rgba(36,23,38,.88)", color: "#ffd93b", fontFamily: "'Archivo Black', sans-serif", fontSize: 42, padding: "14px 24px", borderRadius: 18, border: "4px solid #ffd93b" }}>
        JEB ₹300
      </div>
      {s.board && !vote && t >= 3.2 && <Board text={s.board} c={s.boardC ?? "#dc2626"} pop={pop} />}
      {vote && (
        <div style={{ position: "absolute", top: 150, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
          <div style={{ background: "#241726", color: "#ffd93b", fontFamily: "'Archivo Black', sans-serif", fontSize: 58, padding: "16px 40px", borderRadius: 22, border: "5px solid #ffd93b" }}>
            AB TUM BOLO! 👇
          </div>
          {cards.map(([k, label, c, at]) => {
            const u = seg(t, at, at + 0.4);
            return u > 0 ? (
              <div key={k} style={{
                background: c, color: "#fff", fontFamily: "'Archivo Black', sans-serif", fontSize: 44,
                padding: "14px 30px", borderRadius: 22, border: "6px solid #241726", width: 780, textAlign: "center",
                transform: `scale(${0.8 + 0.2 * u})`, opacity: u, boxShadow: "0 10px 0 rgba(36,23,38,.85)",
              }}>{k}) {label}</div>
            ) : null;
          })}
        </div>
      )}
    </AbsoluteFill>
  );
};
