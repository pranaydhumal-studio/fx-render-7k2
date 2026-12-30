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
import { grassHD, cobble, brick, facadeHD, roofHD, stoneHD, ctex, rep } from "../mromi-bridge/paint";

export const CRICKET_FRAMES = 1452; // 48.4s @30fps (47.8 voice + 0.6 tail)
const FPS = 30;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
const seg = (t: number, a: number, b: number) => smooth((t - a) / (b - a));
// deterministic hash 0..1 — natural scatter, koi grid/row pattern nahi
const hash = (i: number, k = 0) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

// ---------- cast (distinct silhouettes: slim kid / stout coach / dress maa) ----------
const ARMAAN: Outfit = { jacket: "#2563eb", pants: "#1e293b", boots: "#f4f1ea", hat: "hair", hair: "#171717", skin: "#c99067", buttons: "#ffd93b" };
const COACH: Outfit = { jacket: "#f59e0b", pants: "#334155", boots: "#3b2a1a", hat: "cap", cap: "#dc2626", moustache: "#e5e7eb", skin: "#b57a4e", build: "stout", buttons: "#7c2d12" };
const MAA: Outfit = { jacket: "#be185d", pants: "#7c2d4e", boots: "#5a3b2a", hat: "bonnet", dress: "#c25a7a", hair: "#2a1a12", skin: "#c99067", buttons: "#ffd93b" };
const KID1: Outfit = { jacket: "#16a34a", pants: "#f4f1ea", boots: "#3b2a1a", hat: "hair", hair: "#171717", skin: "#a66a42" };
const KID2: Outfit = { jacket: "#e2453c", pants: "#2563eb", boots: "#f4f1ea", hat: "cap", cap: "#f59e0b", skin: "#c99067" };
const KID3: Outfit = { jacket: "#7c3aed", pants: "#1e293b", boots: "#3b2a1a", hat: "hair", hair: "#2a1a12", skin: "#b57a4e" };
const KID4: Outfit = { jacket: "#0ea5e9", pants: "#7c2d12", boots: "#241726", hat: "cap", cap: "#16a34a", skin: "#8a5a3b" };
const KID5: Outfit = { jacket: "#f2c14e", pants: "#334155", boots: "#f4f1ea", hat: "hair", hair: "#3b2415", skin: "#d9a06b" };
const KID6: Outfit = { jacket: "#ec4899", pants: "#1e293b", boots: "#5a3b2a", hat: "bonnet", dress: "#f4a9b8", hair: "#171717", skin: "#b57a4e" };
const KID7: Outfit = { jacket: "#ffffff", pants: "#16a34a", boots: "#241726", hat: "hair", hair: "#5a4632", skin: "#c99067" };
const KID8: Outfit = { jacket: "#334155", pants: "#f2c14e", boots: "#3b2a1a", hat: "cap", cap: "#7c3aed", skin: "#a66a42" };
const KID9: Outfit = { jacket: "#f97316", pants: "#f4f1ea", boots: "#2563eb", hat: "hair", hair: "#171717", skin: "#8a5a3b" };
const OUTFITS: Record<string, Outfit> = { armaan: ARMAAN, coach: COACH, maa: MAA, kid1: KID1, kid2: KID2, kid3: KID3, kid4: KID4, kid5: KID5, kid6: KID6, kid7: KID7, kid8: KID8, kid9: KID9 };
const SEEDS: Record<string, number> = { armaan: 3, coach: 5, maa: 2, kid1: 7, kid2: 8, kid3: 9, kid4: 11, kid5: 13, kid6: 17, kid7: 19, kid8: 23, kid9: 29 };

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

type ActorDef = { who: string; x: number; z: number; s?: number; expr: Expr; mode?: string; phase?: number; side?: boolean; mirror?: boolean; wave?: number; look?: number; bob?: number; tilt?: number };
const Actor: React.FC<{ a: ActorDef; camPos: THREE.Vector3; t?: number }> = ({ a, camPos, t = 0 }) => {
  const tex = charTex(a.who, a.expr, a.mode ?? "stand", a.phase ?? 0, !!a.side, a.wave ?? 0, a.look ?? 0);
  const s = (a.s ?? 1) * 1.08;
  const yaw = Math.atan2(camPos.x - a.x, camPos.z - a.z);
  return (
    <group>
      {/* contact shadow: character zameen se juda lage, floating na lage (ref style) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[a.x + 0.28 * s, 0.02, a.z + 0.1]}>
        <circleGeometry args={[0.52 * s, 24]} />
        <meshBasicMaterial color="#1a2b12" transparent opacity={0.34} depthWrite={false} />
      </mesh>
      <mesh position={[a.x, 1.08 * s + (a.bob ?? 0), a.z]} rotation={[0, yaw, a.tilt ?? 0]} scale={[a.mirror ? -s : s, s, s]}>
        <planeGeometry args={[1.3, 2.16]} />
        <meshLambertMaterial map={tex} alphaTest={0.5} side={THREE.DoubleSide} />
      </mesh>
      {/* clothes detail + anger/tension (ref: purple face, steam puffs, sweat) */}
      <group position={[a.x, a.bob ?? 0, a.z]} rotation={[0, yaw, 0]}>
        {a.who === "armaan" && !a.side && <>
          <mesh position={[0.19 * s, 1.24 * s, 0.03]}><planeGeometry args={[0.17 * s, 0.17 * s]} /><meshBasicMaterial map={signTex("num7", "7", "#ffffff", "#dc2626")} /></mesh>
          <Box p={[0, 1.02 * s, 0.03]} s={[0.52 * s, 0.07 * s, 0.02]} c="#ffd93b" />
          <Box p={[-0.2 * s, 1.42 * s, 0.03]} s={[0.16 * s, 0.16 * s, 0.02]} c="#1d4ed8" />
        </>}
        {a.who === "coach" && !a.side && <>
          <mesh position={[0, 1.34 * s, 0.04]} rotation={[0.4, 0, 0]}><torusGeometry args={[0.17 * s, 0.018 * s, 8, 24]} /><meshBasicMaterial color="#ffd93b" /></mesh>
          <Box p={[0.12 * s, 1.16 * s, 0.05]} s={[0.13 * s, 0.07 * s, 0.04]} c="#d7dde5" />
          <Box p={[0, 2.13 * s, 0.03]} s={[0.5 * s, 0.07 * s, 0.02]} c="#ffffff" />
        </>}
        {a.who === "maa" && !a.side && <>
          <Box p={[0, 0.55 * s, 0.03]} s={[0.78 * s, 0.09 * s, 0.02]} c="#ffd93b" />
          <Box p={[0, 0.72 * s, 0.03]} s={[0.7 * s, 0.05 * s, 0.02]} c="#ffffff" />
        </>}
        {a.expr === "stern" && <>
          <mesh position={[0, 1.58 * s, 0.045]} scale={[1, 0.82, 1]}><circleGeometry args={[0.23 * s, 24]} /><meshBasicMaterial color="#7c3aed" transparent opacity={0.2} depthWrite={false} /></mesh>
          {[-1, 1].map((sd) => [0, 1, 2].map((k) => {
            const u = ((t * 1.4 + k / 3) % 1);
            return <Sph key={sd + "-" + k} p={[sd * (0.42 + u * 0.28) * s, (1.95 + u * 0.42) * s, 0.05]} rad={(0.045 + u * 0.055) * s} c="#ffffff" />;
          }))}
        </>}
        {(a.expr === "nervous" || a.expr === "shock") && <>
          <mesh position={[0, 1.58 * s, 0.045]} scale={[1, 0.82, 1]}><circleGeometry args={[0.23 * s, 24]} /><meshBasicMaterial color="#f97316" transparent opacity={0.1} depthWrite={false} /></mesh>
          {[-1, 1].map((sd) => [0, 1].map((k) => {
            const u = ((t * 1.8 + k / 2 + (sd > 0 ? 0.25 : 0)) % 1);
            return <Sph key={sd + "-" + k} p={[sd * 0.36 * s, (2.02 - u * 0.5) * s, 0.06]} rad={0.03 * s} c="#7dd3fc" s={[0.8, 1.5, 0.8]} />;
          }))}
        </>}
      </group>
    </group>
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

// ---------- detailed set dressing (bridge-demo level: painted textures + depth layers) ----------
const signTex = (key: string, text: string, bg: string, fg: string) => ctex("sign" + key, 1024, 256, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 256);
  g.strokeStyle = fg; g.lineWidth = 14; g.strokeRect(18, 18, 988, 220);
  g.fillStyle = fg; g.font = "900 104px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 512, 134);
});
const Sign: React.FC<{ p: [number, number, number]; w: number; text: string; bg: string; fg: string; ry?: number }> = ({ p, w, text, bg, fg, ry = 0 }) => (
  <mesh position={p} rotation={[0, ry, 0]}><planeGeometry args={[w, w / 4]} />
    <meshLambertMaterial map={signTex(text.replace(/\W/g, ""), text, bg, fg)} /></mesh>
);
const Ground: React.FC<{ tex: THREE.Texture; rx: number; ry: number; w: number; d: number; z: number }> = ({ tex, rx, ry, w, d, z }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, z]}><planeGeometry args={[w, d]} />
    <meshLambertMaterial map={rep(tex, rx, ry)} /></mesh>
);
const House: React.FC<{ x: number; z: number; c: string; roof: string; w?: number; h?: number; brickWall?: boolean }> = ({ x, z, c, roof, w = 3.4, h = 2.6, brickWall }) => {
  const v = hash(Math.round(x * 10) + 50, Math.round(z * 10));
  const chimX = (v > 0.5 ? 1 : -1) * w * (0.22 + v * 0.18);
  return (
  <group position={[x, 0, z]} rotation={[0, (v - 0.5) * 0.14, 0]}>
    <Box p={[0, h / 2, 0]} s={[w, h, 2.6]} c={c} />
    <mesh position={[0, h / 2, 1.32]}><planeGeometry args={[w, h]} />
      <meshLambertMaterial map={facadeHD(`cr${x}_${z}_${c}`, w, h, { wall: c, shutter: roof, door: true, brick: brickWall })} /></mesh>
    <mesh position={[0, h + 0.55, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[w * 0.8, 1.25, 4]} />
      <meshLambertMaterial map={rep(roofHD(roof), 3, 1)} /></mesh>
    <Box p={[chimX, h + 0.65 + v * 0.3, -0.4]} s={[0.38 + v * 0.14, 0.85 + v * 0.4, 0.42]} c={v > 0.6 ? "#7d6f5c" : "#9a4f2e"} />
    <Box p={[chimX, h + 1.12 + v * 0.5, -0.4]} s={[0.54, 0.14, 0.56]} c="#6b4423" />
    <Box p={[0, 0.09, 1.55]} s={[w * 0.9, 0.18, 0.5]} c="#b7a98f" />
    <Bush x={-w / 2 + 0.3} z={1.55} s={0.42 + v * 0.3} />{v > 0.25 && <Bush x={w / 2 - 0.3} z={1.55} s={0.65 - v * 0.25} />}
    {[-0.7, 0, 0.7].map((dx, i) => <Sph key={i} p={[dx * w / 2 + (hash(i, Math.round(x)) - 0.5) * 0.3, 0.18 + hash(i, 9) * 0.14, 1.72]} rad={0.06 + hash(i, 4) * 0.05} c={["#e2453c", "#f2c14e", "#f4a9b8", "#ffffff", "#7c3aed"][(i + Math.round(Math.abs(x))) % 5]} />)}
  </group>
  );
};
const Bush: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => (
  <group position={[x, 0, z]} scale={s}>
    <Sph p={[0, 0.42, 0]} rad={0.55} c="#3e8e4f" s={[1.25, 0.8, 1]} />
    <Sph p={[-0.45, 0.34, 0.15]} rad={0.4} c="#4da65e" s={[1.1, 0.75, 1]} />
    <Sph p={[0.45, 0.36, -0.1]} rad={0.42} c="#357a44" s={[1.1, 0.75, 1]} />
    {[[-0.3, 0.62, 0.35], [0.15, 0.7, 0.3], [0.5, 0.55, 0.25]].map(([px, py, pz], i) =>
      <Sph key={i} p={[px, py, pz]} rad={0.07} c={["#f4a9b8", "#ffd93b", "#ffffff"][i]} />)}
  </group>
);
const Tree: React.FC<{ x: number; z: number; s?: number }> = ({ x, z, s = 1 }) => {
  const v = hash(Math.round(x * 7) + 90, Math.round(z * 7));
  const greens = [["#3e8e4f", "#4da65e", "#357a44", "#56b368"], ["#2f7a3e", "#57a773", "#3e8e4f", "#6fbf73"], ["#4a7c2f", "#6aa84f", "#386641", "#8fbc5a"]][Math.floor(v * 3) % 3];
  return (
  <group position={[x, 0, z]} scale={[s * (0.9 + v * 0.25), s * (0.92 + hash(v * 100, 3) * 0.22), s]} rotation={[0, v * 3.1, (v - 0.5) * 0.05]}>
    <Cyl p={[0, 0.9, 0]} rt={0.13} rb={0.22} h={1.8} c="#6b4423" />
    <Cyl p={[-0.35, 1.85, 0]} rt={0.06} rb={0.09} h={0.95} c="#6b4423" r={[0, 0, 0.65]} />
    <Cyl p={[0.35, 1.9, 0.1]} rt={0.06} rb={0.09} h={0.95} c="#7a4f2a" r={[0.2, 0, -0.6]} />
    <Sph p={[(v - 0.5) * 0.4, 2.75, 0]} rad={1.05 + v * 0.3} c={greens[0]} />
    <Sph p={[-0.9, 2.25, 0.25]} rad={0.7 + hash(v * 50, 1) * 0.3} c={greens[1]} />
    <Sph p={[0.9, 2.35, -0.2]} rad={0.72 + hash(v * 50, 2) * 0.32} c={greens[2]} />
    <Sph p={[0.15, 3.35, -0.3]} rad={0.62 + hash(v * 50, 5) * 0.3} c={greens[3]} />
    <Sph p={[-0.35, 2.5, 0.75]} rad={0.62} c="#46995a" />
    {v > 0.35 && [[-0.7, 2.1, 0.8], [0.55, 2.6, 0.75], [0.05, 3.1, 0.65], [-1.15, 2.5, 0.4]].map(([px, py, pz], i) =>
      <Sph key={i} p={[px, py, pz]} rad={0.07 + hash(i, v * 20) * 0.04} c={v > 0.7 ? "#f2c14e" : "#e2453c"} />)}
  </group>
  );
};
const Lamp: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, 1.5, 0]} rt={0.05} rb={0.08} h={3} c="#2f3a45" />
    <Box p={[0, 3.15, 0]} s={[0.34, 0.46, 0.34]} c="#2f3a45" />
    <Box p={[0, 3.15, 0]} s={[0.24, 0.34, 0.24]} c="#ffe9a8" />
    <mesh position={[0, 3.52, 0]}><coneGeometry args={[0.34, 0.3, 4]} /><meshLambertMaterial color="#2f3a45" /></mesh>
  </group>
);
const Bench: React.FC<{ x: number; z: number; ry?: number }> = ({ x, z, ry = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    {[0, 1, 2].map((i) => <Box key={i} p={[0, 0.46, -0.18 + i * 0.18]} s={[1.8, 0.06, 0.14]} c="#a8724a" />)}
    {[0, 1].map((i) => <Box key={i} p={[0, 0.78 + i * 0.24, -0.3]} s={[1.8, 0.13, 0.05]} c="#8c5a2b" />)}
    {[-0.75, 0.75].map((dx, i) => <Box key={i} p={[dx, 0.23, 0]} s={[0.08, 0.46, 0.5]} c="#2f3a45" />)}
  </group>
);
const Cycle: React.FC<{ x: number; z: number; ry?: number; c?: string }> = ({ x, z, ry = 0, c = "#c0392b" }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    {[-0.55, 0.55].map((dx, i) => (
      <group key={i} position={[dx, 0.42, 0]}>
        <mesh><torusGeometry args={[0.42, 0.035, 8, 28]} /><meshLambertMaterial color="#241726" /></mesh>
        {[0, 1, 2].map((k) => <Box key={k} p={[0, 0, 0]} s={[0.8, 0.025, 0.025]} c="#cbd5e1" r={[0, 0, k * Math.PI / 3]} />)}
      </group>
    ))}
    <Box p={[-0.05, 0.72, 0]} s={[1.0, 0.06, 0.06]} c={c} r={[0, 0, 0.18]} />
    <Box p={[-0.28, 0.62, 0]} s={[0.75, 0.06, 0.06]} c={c} r={[0, 0, -0.55]} />
    <Box p={[0.42, 0.78, 0]} s={[0.65, 0.06, 0.06]} c={c} r={[0, 0, 0.95]} />
    <Box p={[-0.38, 1.02, 0]} s={[0.34, 0.07, 0.2]} c="#5a3b2a" />
    <Box p={[0.62, 1.12, 0]} s={[0.05, 0.05, 0.55]} c="#334155" />
    <Box p={[0.78, 0.82, 0]} s={[0.3, 0.3, 0.42]} c="#c98a4b" />
  </group>
);
const Bunting: React.FC<{ x1: number; x2: number; y: number; z: number }> = ({ x1, x2, y, z }) => {
  const cols = ["#e2453c", "#f2c14e", "#2563eb", "#16a34a", "#f4a9b8", "#f97316", "#ffffff"];
  const n = Math.max(6, Math.round(Math.abs(x2 - x1) / 0.55));
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1), x = lerp(x1, x2, u), yy = y - Math.sin(u * Math.PI) * 0.35;
        const fv = hash(i, Math.round(z * 3));
        return <mesh key={i} position={[x + (fv - 0.5) * 0.08, yy - 0.12 - fv * 0.06, z]} rotation={[0, (fv - 0.5) * 0.5, Math.PI + (fv - 0.5) * 0.24]}>
          <coneGeometry args={[0.14 + fv * 0.07, 0.28 + fv * 0.14, 3]} /><meshLambertMaterial color={cols[Math.floor(hash(i, 7) * cols.length) % cols.length]} side={THREE.DoubleSide} /></mesh>;
      })}
    </group>
  );
};
const Hills: React.FC = () => (
  <group>
    <Sph p={[-20, -1.5, -34]} rad={10} c="#6aa24e" s={[1.7, 0.55, 1]} />
    <Sph p={[16, -2, -38]} rad={12} c="#78b257" s={[1.8, 0.5, 1]} />
    <Sph p={[0, -3, -46]} rad={14} c="#8bbf63" s={[2.1, 0.45, 1]} />
  </group>
);
const Clouds: React.FC = () => (
  <group>
    {[[-11, 8.2, -24, 1.6], [9, 9.2, -26, 1.4], [0, 10.5, -30, 1.9], [-17, 10, -28, 1.2], [16, 7.6, -22, 1.1]].map(([x, y, z, r], i) => (
      <group key={i} position={[x, y, z]}>
        <Sph p={[0, 0, 0]} rad={r} c="#ffffff" s={[1.8, 0.55, 1]} />
        <Sph p={[-r * 0.9, -0.15, 0.2]} rad={r * 0.7} c="#f2f7fc" s={[1.5, 0.5, 1]} />
        <Sph p={[r * 0.9, -0.1, -0.2]} rad={r * 0.75} c="#e8f1f9" s={[1.5, 0.5, 1]} />
      </group>
    ))}
    <Sph p={[13.5, 10.8, -27]} rad={1.15} c="#ffd93b" />
    {[[-6, 7.4, -20], [-4.8, 7.8, -21], [6.5, 8.1, -20]].map(([x, y, z], i) => (
      <group key={i} position={[x, y, z]}>
        <Box p={[-0.16, 0, 0]} s={[0.34, 0.045, 0.045]} c="#334155" r={[0, 0, 0.45]} />
        <Box p={[0.16, 0, 0]} s={[0.34, 0.045, 0.045]} c="#334155" r={[0, 0, -0.45]} />
      </group>
    ))}
  </group>
);
const Crate: React.FC<{ x: number; z: number; y?: number; ry?: number }> = ({ x, z, y = 0, ry = 0 }) => (
  <group position={[x, y, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 0.3, 0]} s={[0.85, 0.6, 0.65]} c="#c98a4b" />
    {[0.12, 0.3, 0.48].map((yy, i) => <Box key={i} p={[0, yy, 0.34]} s={[0.87, 0.07, 0.03]} c="#8c5a2b" />)}
    {[-0.36, 0.36].map((dx, i) => <Box key={i} p={[dx, 0.3, 0.34]} s={[0.08, 0.6, 0.03]} c="#8c5a2b" />)}
  </group>
);
const Pot: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, 0.22, 0]} rt={0.3} rb={0.2} h={0.44} c="#b5653f" />
    <Bush x={0} z={0} s={0.62} />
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
const Shoe: React.FC<{ p: [number, number, number]; s?: number; torn?: boolean; ry?: number; c?: string }> = ({ p, s = 1, torn, ry = 0, c = "#2563eb" }) => (
  <group position={p} scale={s} rotation={[0, ry, 0]}>
    <Box p={[0, 0.07, 0]} s={[0.62, 0.1, 0.24]} c="#f4f1ea" />
    <Box p={[-0.08, 0.2, 0]} s={[0.42, 0.18, 0.22]} c={torn ? "#94a3b8" : c} />
    <Sph p={[0.24, 0.13, 0]} rad={0.13} c={torn ? "#cbd5e1" : c} s={[1.3, 0.75, 0.9]} />
    {[-0.18, -0.08, 0.02].map((dx, i) => <Box key={i} p={[dx, 0.3, 0]} s={[0.05, 0.03, 0.2]} c="#ffffff" />)}
    {torn && <Box p={[0.34, 0.22, 0.05]} s={[0.2, 0.03, 0.16]} c="#64748b" r={[0, 0, 0.7]} />}
  </group>
);

// ground texture detail: pathar, ghaas ke guchhe, mitti ke dhabbe (deterministic scatter)
const GravelFG: React.FC = () => (
  <group>
    {Array.from({ length: 64 }, (_, i) => {
      const x = -7.5 + hash(i, 1) * 15, z = 3.6 - hash(i, 2) * 3.4, r = 0.035 + hash(i, 3) * 0.075;
      return <mesh key={i} position={[x, 0.03, z]} scale={[1 + hash(i, 4) * 0.7, 0.42, 0.8 + hash(i, 5) * 0.5]} rotation={[0, hash(i, 6) * 3.1, 0]}><sphereGeometry args={[r, 9, 7]} /><meshLambertMaterial color={["#9a8a76", "#b7a98f", "#7d6f5c", "#c9b99b", "#8a7a62"][Math.floor(hash(i, 7) * 5) % 5]} /></mesh>;
    })}
    {Array.from({ length: 24 }, (_, i) => (
      <mesh key={"g" + i} position={[-7 + hash(i, 11) * 14, 0.09, 3.4 - hash(i, 12) * 3]} rotation={[(hash(i, 13) - 0.5) * 0.3, hash(i, 14) * 3, (hash(i, 15) - 0.5) * 0.45]}>
        <coneGeometry args={[0.05 + hash(i, 16) * 0.045, 0.16 + hash(i, 17) * 0.14, 5]} /><meshLambertMaterial color={["#4e9440", "#7fbc58", "#5d9c46"][i % 3]} /></mesh>
    ))}
  </group>
);
const Scatter: React.FC<{ kind: "grass" | "stone" }> = ({ kind }) => (
  <group>
    {Array.from({ length: 150 }, (_, i) => {
      let x = -10 + hash(i, kind === "grass" ? 21 : 31) * 20;
      if (Math.abs(x) < 1.55) x += Math.sign(x || 1) * (1.6 + hash(i, 22));
      const z = 3.8 - hash(i, 23) * 15.5, r = 0.03 + hash(i, 24) * 0.055;
      return kind === "grass"
        ? <mesh key={i} position={[x, 0.08, z]} rotation={[(hash(i, 25) - 0.5) * 0.3, hash(i, 26) * 3.1, (hash(i, 27) - 0.5) * 0.4]} scale={[1, 0.75 + hash(i, 28) * 0.8, 1]}><coneGeometry args={[r * 1.5, 0.15, 5]} /><meshLambertMaterial color={["#4e9440", "#6fae4e", "#7fbc58", "#3e7a34"][Math.floor(hash(i, 29) * 4) % 4]} /></mesh>
        : <mesh key={i} position={[x, 0.025, z]} scale={[1 + hash(i, 25) * 0.8, 0.42, 0.8 + hash(i, 26) * 0.5]} rotation={[0, hash(i, 27) * 3.1, 0]}><sphereGeometry args={[r * 1.6, 8, 6]} /><meshLambertMaterial color={["#9a8a76", "#b7a98f", "#7d6f5c", "#c9b99b"][Math.floor(hash(i, 29) * 4) % 4]} /></mesh>;
    })}
    {/* bade irregular patches: texture tiling todne ke liye */}
    {Array.from({ length: 22 }, (_, i) => (
      <mesh key={"d" + i} rotation={[-Math.PI / 2, 0, hash(i, 41) * 3.1]} position={[-10 + hash(i, 42) * 20, 0.012 + i * 0.0004, 3 - hash(i, 43) * 14]}
        scale={[1 + hash(i, 44) * 1.6, 0.55 + hash(i, 45) * 0.8, 1]}>
        <circleGeometry args={[0.65 + hash(i, 46) * 1.15, 20]} />
        <meshBasicMaterial color={kind === "grass" ? ["#5d8a3c", "#86b95e", "#6f9c46"][i % 3] : ["#8a7a62", "#a08b6d", "#77644e"][i % 3]} transparent opacity={0.16 + hash(i, 47) * 0.16} depthWrite={false} />
      </mesh>
    ))}
  </group>
);
const Maidan: React.FC = () => (
  <group>
    <Ground tex={grassHD()} rx={7} ry={5} w={70} d={50} z={-8} /><Scatter kind="grass" /><GravelFG />
    {/* mowed stripes */}
    {[[-9.4, 3.4], [-6.1, 3.0], [-3.2, 2.7], [3.1, 2.9], [6.3, 3.3], [9.6, 3.1]].map(([x, w], i) => (
      <mesh key={i} rotation={[-Math.PI / 2, 0, (hash(i, 51) - 0.5) * 0.035]} position={[x, 0.005, -5 + (hash(i, 52) - 0.5) * 2]}>
        <planeGeometry args={[w, 27 + hash(i, 53) * 5]} /><meshLambertMaterial color={i % 2 ? "#6fae4e" : "#7fbc58"} transparent opacity={0.3 + hash(i, 54) * 0.22} /></mesh>
    ))}
    {/* pitch + creases + worn patches */}
    <Box p={[0, 0.03, -3]} s={[2.3, 0.06, 16]} c="#dcbd82" />
    {[2.6, 3.8, -8.6, -9.8].map((z, i) => <Box key={i} p={[0, 0.075, z]} s={[2.3, 0.02, 0.13]} c="#ffffff" />)}
    <Sph p={[-0.5, 0.06, -6]} rad={0.45} c="#c9a86a" s={[1, 0.12, 1.6]} />
    <Sph p={[0.55, 0.06, 0.5]} rad={0.4} c="#c9a86a" s={[1, 0.12, 1.4]} />
    {/* boundary rope */}
    <mesh position={[0, 0.09, -3]} rotation={[Math.PI / 2, 0, 0]} scale={[1.25, 1, 1]}>
      <torusGeometry args={[8.6, 0.045, 8, 64]} /><meshLambertMaterial color="#e2453c" /></mesh>
    <Hills />
    {/* back row houses (depth layer 2) */}
    <House x={-12} z={-19} c="#f4a9b8" roof="#7c2d4e" w={4.4} h={3.6} />
    <House x={-6.5} z={-20} c="#a8d8ea" roof="#2f5f6a" w={4.6} h={4.0} brickWall />
    <House x={0.5} z={-20.5} c="#f6e3c5" roof="#c0392b" w={4.8} h={3.8} />
    <House x={7.5} z={-20} c="#cdeac0" roof="#357a44" w={4.4} h={4.2} />
    <House x={13} z={-19} c="#f2c14e" roof="#8c5a2b" w={4.2} h={3.5} brickWall />
    {/* front row houses */}
    <House x={-8.6} z={-13.5} c="#f2c14e" roof="#c0392b" w={3.8} h={3.0} />
    <House x={-4.2} z={-14.5} c="#f6e3c5" roof="#8c5a2b" w={3.4} h={2.7} brickWall />
    <House x={4.4} z={-14.5} c="#a8d8ea" roof="#2f5f6a" w={3.8} h={3.0} />
    <House x={8.8} z={-13.5} c="#f4a9b8" roof="#7c2d4e" w={3.4} h={2.8} />
    {/* scoreboard hut */}
    <group position={[-6.8, 0, -10.5]} rotation={[0, 0.35, 0]}>
      <Box p={[0, 1.1, 0]} s={[2.4, 2.2, 1.6]} c="#7a4f2a" />
      <mesh position={[0, 1.35, 0.82]}><planeGeometry args={[2.0, 1.15]} />
        <meshLambertMaterial map={signTex("score", "120 / 3", "#241726", "#ffd93b")} /></mesh>
      <mesh position={[0, 2.55, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[2.0, 0.8, 4]} />
        <meshLambertMaterial map={rep(roofHD("#c0392b"), 3, 1)} /></mesh>
      <Sign p={[0, 2.28, 0.85]} w={1.9} text="MAIDAN" bg="#dc2626" fg="#ffffff" />
    </group>
    {/* trees: 3 depth layers */}
    <Tree x={-6.2} z={-9.5} s={1.25} /><Tree x={6.6} z={-9} s={1.1} />
    <Tree x={-10.5} z={-6} s={1.0} /><Tree x={10.8} z={-5.5} s={1.2} />
    <Tree x={-12.5} z={-15} s={1.5} /><Tree x={12.8} z={-15.5} s={1.45} />
    <Tree x={-3.2} z={-16.5} s={1.35} /><Tree x={3.4} z={-16.8} s={1.3} />
    <Bush x={-4.8} z={-6.5} /><Bush x={5.0} z={-6.2} s={1.1} /><Bush x={-8.8} z={-3} s={0.9} /><Bush x={9.2} z={-2.5} />
    <Lamp x={-5.4} z={-4.5} /><Lamp x={5.6} z={-4.2} />
    <Bench x={-4.6} z={-5.6} ry={0.3} /><Bench x={4.9} z={-5.4} ry={-0.3} />
    <Bunting x1={-6.2} x2={6.6} y={4.4} z={-9.3} />
    <Bunting x1={-10.5} x2={-6.2} y={3.9} z={-7.5} />
    <Bunting x1={6.6} x2={10.8} y={3.9} z={-7.2} />
    {/* kit bag, bats, cones, cycle */}
    <group position={[4.35, 0, -2.5]} rotation={[0, -0.4, 0]}>
      <Box p={[0, 0.32, 0]} s={[1.25, 0.62, 0.55]} c="#1e3a8a" />
      <Box p={[0, 0.66, 0]} s={[1.28, 0.1, 0.58]} c="#dc2626" />
      <Box p={[-0.75, 0.62, 0.1]} s={[0.16, 1.25, 0.05]} c="#e8cfa4" r={[0, 0, 0.28]} />
      <Box p={[-0.95, 0.58, -0.12]} s={[0.16, 1.15, 0.05]} c="#dcb87e" r={[0, 0, 0.42]} />
    </group>
    {[[-2.6, -5.5], [-2.6, -2.5], [2.6, -5.5], [2.6, -2.5]].map(([x, z], i) => (
      <mesh key={i} position={[x, 0.22, z]}><coneGeometry args={[0.22, 0.45, 14]} /><meshLambertMaterial color="#f97316" /></mesh>
    ))}
    <Cycle x={-4.1} z={-1.6} ry={0.5} />
    <Pot x={5.9} z={-7.6} /><Pot x={-5.9} z={-7.8} />
  </group>
);
const Dukaan: React.FC = () => (
  <group>
    <Ground tex={cobble()} rx={8} ry={6} w={60} d={40} z={-5} /><Scatter kind="stone" /><GravelFG />
    <Hills />
    {/* neighbouring shops + houses behind (depth) */}
    <House x={-10.5} z={-11} c="#a8d8ea" roof="#2f5f6a" w={4.2} h={3.6} />
    <House x={10.5} z={-11} c="#f2c14e" roof="#c0392b" w={4.2} h={3.6} brickWall />
    <House x={-6} z={-14} c="#f4a9b8" roof="#7c2d4e" w={4.6} h={4.2} />
    <House x={6.5} z={-14} c="#cdeac0" roof="#357a44" w={4.6} h={4.0} />
    <Tree x={-8.2} z={-8} s={1.3} /><Tree x={8.4} z={-8} s={1.25} />
    {/* main shop: painted brick facade */}
    <mesh position={[0, 2.15, -6.72]}><planeGeometry args={[11.5, 4.3]} />
      <meshLambertMaterial map={facadeHD("shopmain", 11.5, 4.3, { wall: "#f6e3c5", shutter: "#c0392b", brick: true })} /></mesh>
    <Box p={[0, 2.15, -7.05]} s={[11.5, 4.3, 0.6]} c="#e8d3ae" />
    <Sign p={[0, 4.02, -6.5]} w={5.6} text="SHARMA SPORTS" bg="#dc2626" fg="#ffd93b" />
    <Box p={[0, 4.35, -6.7]} s={[11.9, 0.35, 0.8]} c="#8c5a2b" />
    {/* striped awning */}
    {Array.from({ length: 12 }, (_, i) => (
      <Box key={i} p={[-5.25 + i * 0.95, 3.62, -6.05]} s={[0.95, 0.09, 2.1]} c={i % 2 ? "#ffffff" : "#e2453c"} r={[0.3, 0, 0]} />
    ))}
    {[-5.4, 5.4].map((x, i) => <Cyl key={i} p={[x, 1.65, -5.25]} rt={0.05} rb={0.05} h={3.3} c="#6b4423" />)}
    {/* shelves with shoes + price tags */}
    {[-3.4, -1.15, 1.15, 3.4].map((x, i) => (
      <group key={i}>
        <Box p={[x, 1.55, -6.5]} s={[1.95, 2.55, 0.2]} c="#8c5a2b" />
        {[0.85, 1.55, 2.25].map((y, j) => (
          <group key={j}>
            <Box p={[x, y - 0.28, -6.28]} s={[1.85, 0.07, 0.55]} c="#6b4423" />
            {hash(i * 3 + j, 61) > 0.14 && <Shoe p={[x - 0.43, y - 0.24, -6.22]} s={0.78 + hash(i + j, 62) * 0.2} ry={0.1 + hash(i + j, 63) * 0.35} c={["#2563eb", "#dc2626", "#16a34a", "#f59e0b", "#7c3aed", "#111827"][(i * 3 + j) % 6]} />}
            {hash(i * 3 + j, 64) > 0.2 && <Shoe p={[x + 0.43, y - 0.24, -6.22]} s={0.76 + hash(i + j, 65) * 0.22} ry={-0.35 + hash(i + j, 66) * 0.35} c={["#f97316", "#0ea5e9", "#ec4899", "#334155", "#16a34a", "#dc2626"][(i * 2 + j + 1) % 6]} />}
            <Box p={[x, y - 0.42, -6.05]} s={[0.34, 0.2, 0.03]} c="#ffd93b" />
          </group>
        ))}
      </group>
    ))}
    <Sign p={[-4.95, 2.5, -6.45]} w={1.7} text="SALE!" bg="#ffd93b" fg="#dc2626" />
    <Sign p={[4.95, 2.5, -6.45]} w={1.7} text="₹1,200" bg="#16a34a" fg="#ffffff" /><Newspaper p={[-6.15, 1.6, -5.75]} ry={0.28} headline="SHOES SALE" /><InteriorWindow p={[6.2, 2.4, -6.35]} />
    {/* hanging shoes + bunting + wires */}
    <Bunting x1={-5.4} x2={5.4} y={3.35} z={-5.2} />
    {[-2.6, 0, 2.6].map((x, i) => (
      <group key={i}>
        <Cyl p={[x, 3.05, -5.5]} rt={0.015} rb={0.015} h={0.55} c="#334155" />
        <Shoe p={[x, 2.62, -5.5]} s={0.8} ry={i * 0.5} />
      </group>
    ))}
    {/* street dressing */}
    <Crate x={-4.7} z={-4.4} ry={0.3} /><Crate x={-4.6} z={-4.35} y={0.62} ry={-0.15} /><Crate x={4.8} z={-4.5} ry={-0.25} />
    <Sph p={[5.5, 0.38, -3.9]} rad={0.42} c="#d9c39a" s={[1, 0.9, 1]} />
    <Sph p={[-5.5, 0.36, -3.8]} rad={0.4} c="#cbb59a" s={[1, 0.9, 1]} />
    <Cycle x={-3.9} z={-2.9} ry={0.9} c="#2563eb" />
    <Lamp x={-6.3} z={-3.2} /><Lamp x={6.5} z={-3.0} />
    <Bench x={4.2} z={-2.7} ry={-0.4} />
    <Pot x={-5.9} z={-5.6} /><Pot x={5.9} z={-5.6} />
    <Bush x={-7.2} z={-4.6} /><Bush x={7.4} z={-4.4} s={1.1} />
    <Tree x={-7.6} z={-2.2} s={0.95} /><Tree x={7.8} z={-2.0} />
  </group>
);
const Ghar: React.FC = () => (
  <group>
    <Ground tex={stoneHD()} rx={5} ry={4} w={46} d={34} z={-4} /><Scatter kind="stone" /><GravelFG />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, -2.2]}><planeGeometry args={[13, 7.5]} />
      <meshLambertMaterial map={rep(cobble(), 3.5, 2.2)} /></mesh>
    <Hills />
    {/* neighbour houses behind */}
    <House x={-9.5} z={-12} c="#a8d8ea" roof="#2f5f6a" w={4.2} h={3.8} />
    <House x={9.5} z={-12} c="#f4a9b8" roof="#7c2d4e" w={4.2} h={3.6} brickWall />
    <House x={0} z={-15} c="#cdeac0" roof="#357a44" w={5} h={4.4} />
    <Tree x={-7.4} z={-7} s={1.35} /><Tree x={7.6} z={-7.2} s={1.3} />
    {/* main house: painted facade + tiled roof edge */}
    <Box p={[0, 2.3, -6.8]} s={[12, 4.6, 0.6]} c="#f0d2a0" />
    <mesh position={[0, 2.3, -6.45]}><planeGeometry args={[12, 4.6]} />
      <meshLambertMaterial map={facadeHD("ghar-main", 12, 4.6, { wall: "#f7d9a8", shutter: "#357a44", door: true })} /></mesh>
    <mesh position={[0, 5.05, -6.55]} rotation={[0.35, 0, 0]}><boxGeometry args={[12.7, 0.16, 1.7]} />
      <meshLambertMaterial map={rep(roofHD("#b5653f"), 8, 1)} /></mesh>
    <Sign p={[-4.6, 3.6, -6.38]} w={2.0} text="ARMAAN KA GHAR" bg="#2563eb" fg="#ffffff" /><InteriorWindow p={[4.15, 2.35, -6.32]} /><Newspaper p={[-5.9, 1.55, -5.9]} ry={0.18} headline="TRIAL NEWS" />
    {/* clothesline */}
    <group position={[4.3, 0, -4.6]}>
      <Cyl p={[-1.7, 1.35, 0]} rt={0.04} rb={0.05} h={2.7} c="#6b4423" />
      <Cyl p={[1.7, 1.35, 0]} rt={0.04} rb={0.05} h={2.7} c="#6b4423" />
      <Box p={[0, 2.62, 0]} s={[3.45, 0.03, 0.03]} c="#334155" />
      {[["#2563eb", -1.15], ["#ffffff", -0.35], ["#e2453c", 0.45], ["#f2c14e", 1.2]].map(([c, dx], i) => (
        <Box key={i} p={[dx as number, 2.08, 0]} s={[0.62, 1.05, 0.04]} c={c as string} r={[0, 0, (i - 1.5) * 0.04]} />
      ))}
    </group>
    {/* charpai */}
    <group position={[-3.1, 0, -3.4]} rotation={[0, 0.35, 0]}>
      <Box p={[0, 0.5, 0]} s={[2.2, 0.1, 1]} c="#c98a4b" />
      {[0, 1, 2, 3, 4].map((i) => <Box key={i} p={[-0.9 + i * 0.45, 0.56, 0]} s={[0.16, 0.03, 0.95]} c={i % 2 ? "#e2453c" : "#f2c14e"} />)}
      {[[-1, -0.4], [1, -0.4], [-1, 0.4], [1, 0.4]].map(([x, z], i) => <Cyl key={i} p={[x, 0.25, z]} rt={0.05} rb={0.05} h={0.5} c="#6b4423" />)}
      <Box p={[-0.75, 0.68, 0]} s={[0.55, 0.16, 0.7]} c="#f6e3c5" />
    </group>
    {/* matka, buckets, handpump, tulsi */}
    <Sph p={[3.7, 0.42, -3.7]} rad={0.42} c="#b5653f" s={[1, 1.05, 1]} />
    <Cyl p={[3.7, 0.92, -3.7]} rt={0.2} rb={0.26} h={0.22} c="#9a4f2e" />
    <Cyl p={[2.9, 0.26, -3.1]} rt={0.3} rb={0.23} h={0.52} c="#3b82f6" />
    <Cyl p={[-4.9, 0.24, -2.7]} rt={0.28} rb={0.21} h={0.48} c="#e2453c" />
    <group position={[-5.3, 0, -4.3]}>
      <Cyl p={[0, 0.55, 0]} rt={0.11} rb={0.14} h={1.1} c="#2f6f4f" />
      <Box p={[0.32, 0.98, 0]} s={[0.55, 0.11, 0.11]} c="#2f6f4f" />
      <Box p={[-0.42, 1.22, 0]} s={[0.85, 0.07, 0.07]} c="#334155" r={[0, 0, 0.5]} />
      <Box p={[0, 0.06, 0]} s={[0.9, 0.12, 0.9]} c="#b7a98f" />
    </group>
    <group position={[5.5, 0, -2.9]}>
      <Box p={[0, 0.4, 0]} s={[0.65, 0.8, 0.65]} c="#c98a4b" />
      <Bush x={0} z={0} s={0.7} />
    </group>
    {/* thali table */}
    <Box p={[1.9, 0.4, -2.5]} s={[1.1, 0.08, 0.8]} c="#8c5a2b" />
    {[[-0.45, -0.3], [0.45, -0.3], [-0.45, 0.3], [0.45, 0.3]].map(([x, z], i) => <Cyl key={i} p={[1.9 + x, 0.2, -2.5 + z]} rt={0.04} rb={0.04} h={0.4} c="#6b4423" />)}
    <Cyl p={[1.9, 0.5, -2.5]} rt={0.34} rb={0.26} h={0.07} c="#d7dde5" />
    <Sph p={[1.82, 0.58, -2.52]} rad={0.13} c="#f6e3c5" s={[1, 0.55, 1]} />
    <Sph p={[2.05, 0.58, -2.4]} rad={0.1} c="#e08a2e" s={[1, 0.6, 1]} />
    <Cycle x={-4.4} z={-1.5} ry={0.7} c="#16a34a" />
    <Crate x={5.2} z={-4.7} ry={0.2} /><Crate x={-5.8} z={-5.6} ry={-0.3} />
    <Pot x={-2.2} z={-5.7} /><Pot x={2.4} z={-5.7} /><Pot x={6.1} z={-5.5} />
    <Bush x={-6.6} z={-3.4} s={1.1} /><Bush x={6.8} z={-3.6} />
    <Bunting x1={-6} x2={6} y={4.35} z={-5.9} />
    <Lamp x={-6.4} z={-1.8} /><Lamp x={6.6} z={-1.6} />
  </group>
);


const Newspaper: React.FC<{ p: [number, number, number]; ry?: number; headline: string }> = ({ p, ry = 0, headline }) => (
  <group position={p} rotation={[0, ry, -0.04]}>
    <Box p={[0, 0, -0.03]} s={[1.15, 1.55, 0.04]} c="#f6efdd" />
    <Sign p={[0, 0.52, 0.01]} w={1.05} text={headline} bg="#241726" fg="#ffd93b" />
    {[0.18, -0.02, -0.22, -0.42, -0.62].map((y, i) => <Box key={i} p={[-0.22, y, 0.01]} s={[0.62, 0.07, 0.02]} c={i % 2 ? "#94a3b8" : "#475569"} />)}
    <Box p={[0.36, -0.18, 0.01]} s={[0.3, 0.55, 0.02]} c="#a8d8ea" />
    <Sph p={[0.36, -0.05, 0.04]} rad={0.11} c="#c0272d" />
    <Box p={[0.36, -0.55, 0.01]} s={[0.3, 0.07, 0.02]} c="#dc2626" />
  </group>
);
const CoinStack: React.FC<{ p: [number, number, number]; label?: string; s?: number }> = ({ p, label = "₹300", s = 0.62 }) => (
  <group position={p} scale={s}>
    {[0, 1, 2, 3, 4].map((i) => <Cyl key={i} p={[0, 0.06 + i * 0.11, 0]} rt={0.34} rb={0.34} h={0.1} c={i % 2 ? "#f2c14e" : "#ffd93b"} />)}
    {[[-0.55, 0.3], [0.55, -0.2]].map(([x, z], i) => <Cyl key={i} p={[x, 0.05, z]} rt={0.26} rb={0.26} h={0.09} c="#f2c14e" />)}
    <Sign p={[0, 0.95, 0.1]} w={1.0} text={label} bg="#241726" fg="#ffd93b" />
  </group>
);
const InteriorWindow: React.FC<{ p: [number, number, number] }> = ({ p }) => (
  <group position={p}>
    <Box p={[0, 0, 0]} s={[2.3, 2.7, 0.12]} c="#7a4f2a" />
    <Box p={[0, 0, 0.08]} s={[1.95, 2.35, 0.06]} c="#3b2415" />
    <Box p={[0, 0, 0.12]} s={[1.75, 2.15, 0.04]} c="#f7b267" />
    <Box p={[-0.62, 0.15, 0.16]} s={[0.42, 2.1, 0.03]} c="#be185d" />
    <Box p={[0.62, 0.15, 0.16]} s={[0.42, 2.1, 0.03]} c="#be185d" />
    <Box p={[0, 0.45, 0.17]} s={[0.85, 0.08, 0.03]} c="#6b4423" />
    {[-0.28, 0, 0.28].map((x, i) => <Cyl key={i} p={[x, 0.68, 0.18]} rt={0.09} rb={0.11} h={0.34} c={["#e2453c", "#f2c14e", "#16a34a"][i]} />)}
    <Sph p={[0.3, -0.35, 0.2]} rad={0.17} c="#ffe9a8" />
    <Cyl p={[0.3, -0.72, 0.2]} rt={0.05} rb={0.16} h={0.45} c="#8c5a2b" />
    <Box p={[-0.32, -0.62, 0.18]} s={[0.55, 0.7, 0.03]} c="#5a3b2a" />
    <Box p={[0, 1.42, 0.05]} s={[2.55, 0.22, 0.2]} c="#5a3b2a" />
  </group>
);
const Crowd: React.FC<{ t: number; camPos: THREE.Vector3; z: number; n?: number }> = ({ t, camPos, z, n = 12 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const who = `kid${(i % 9) + 1}`;
      const x = -8.2 + i * (16.4 / Math.max(1, n - 1)) + (hash(i, 71) - 0.5) * 0.85;
      const zz = z - hash(i, 72) * 1.9;
      const expr = (["laugh", "grin", "shock", "neutral", "grin", "laugh"] as const)[Math.floor(hash(i, 73) * 6) % 6];
      return <Actor key={i} t={t} a={{ who, x, z: zz, s: 0.5 + hash(i, 74) * 0.24, expr, mode: hash(i, 75) > 0.72 ? "stroll" : "stand", phase: (t * (1 + hash(i, 76)) + hash(i, 77)) % 1, wave: hash(i, 78) > 0.55 ? 1 : 0, look: x < 0 ? 1 : -1, bob: Math.abs(Math.sin(t * (4.5 + hash(i, 79) * 3) + i * 1.7)) * 0.055, tilt: Math.sin(t * 5 + i * 2.3) * 0.045 }} camPos={camPos} />;
    })}
  </group>
);
// ---------- alive layer: hawa, movement, extra detailing (Pranay: jitna ho sake) ----------
const SwayTree: React.FC<{ x: number; z: number; s?: number; t: number; ph?: number }> = ({ x, z, s = 1, t, ph = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, 0, Math.sin(t * 1.1 + ph) * 0.035]}>
    <Tree x={0} z={0} s={s} />
  </group>
);
const Leaves: React.FC<{ t: number }> = ({ t }) => (
  <group>
    {Array.from({ length: 26 }, (_, i) => {
      const seed = i * 37.7;
      const fall = ((t * 0.14 + (seed % 1)) % 1);
      const x = -7 + ((seed * 1.37) % 14) + Math.sin(t * 1.6 + seed) * 0.55;
      const y = 4.6 - fall * 4.4;
      const z = -6.5 + ((seed * 0.71) % 6);
      return <Sph key={i} p={[x, y, z]} rad={0.055} c={["#7fbc58", "#f2c14e", "#4da65e"][i % 3]} s={[1.6, 0.5, 1]} />;
    })}
  </group>
);
const FlyBirds: React.FC<{ t: number }> = ({ t }) => (
  <group>
    {[0, 1, 2, 3].map((i) => {
      const x = -16 + ((t * (0.55 + i * 0.07) + i * 6) % 34);
      const y = 7.6 + i * 0.45 + Math.sin(t * 2 + i) * 0.18;
      const flap = Math.sin(t * 9 + i * 1.7) * 0.55;
      return (
        <group key={i} position={[x, y, -19 - i * 1.5]}>
          <Box p={[-0.17, 0, 0]} s={[0.36, 0.045, 0.045]} c="#334155" r={[0, 0, 0.4 + flap]} />
          <Box p={[0.17, 0, 0]} s={[0.36, 0.045, 0.045]} c="#334155" r={[0, 0, -0.4 - flap]} />
        </group>
      );
    })}
  </group>
);
const DriftClouds: React.FC<{ t: number }> = ({ t }) => (
  <group position={[Math.sin(t * 0.07) * 2.2, 0, 0]}><Clouds /></group>
);
const PoleWires: React.FC<{ z: number }> = ({ z }) => (
  <group>
    {[-9, 9].map((x, i) => (
      <group key={i} position={[x, 0, z]}>
        <Cyl p={[0, 2.6, 0]} rt={0.07} rb={0.1} h={5.2} c="#5a4632" />
        <Box p={[0, 4.85, 0]} s={[1.5, 0.09, 0.09]} c="#5a4632" />
        <Box p={[0, 4.35, 0]} s={[1.1, 0.08, 0.08]} c="#5a4632" />
      </group>
    ))}
    {[4.85, 4.35].map((y, j) => (
      <group key={j}>
        {Array.from({ length: 18 }, (_, i) => {
          const u = i / 17, x = lerp(-9, 9, u), yy = y - Math.sin(u * Math.PI) * 0.55;
          return <Box key={i} p={[x, yy, z]} s={[1.05, 0.025, 0.025]} c="#241726" r={[0, 0, Math.cos(u * Math.PI) * -0.19]} />;
        })}
      </group>
    ))}
  </group>
);
const Poster: React.FC<{ p: [number, number, number]; text: string; bg: string; fg: string; ry?: number }> = ({ p, text, bg, fg, ry = 0 }) => (
  <group position={p} rotation={[0, ry, 0.03]}>
    <Box p={[0, 0, -0.02]} s={[0.95, 1.3, 0.03]} c="#ffffff" />
    <Sign p={[0, 0.28, 0.01]} w={0.85} text={text} bg={bg} fg={fg} />
    <Box p={[0, -0.32, 0.01]} s={[0.7, 0.08, 0.02]} c="#334155" />
    <Box p={[0, -0.5, 0.01]} s={[0.55, 0.08, 0.02]} c="#94a3b8" />
  </group>
);
const BatRack: React.FC<{ x: number; z: number; ry?: number }> = ({ x, z, ry = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 0.65, 0]} s={[1.5, 1.3, 0.12]} c="#6b4423" />
    {[-0.55, -0.2, 0.15, 0.5].map((dx, i) => (
      <group key={i} position={[dx, 0, 0.16]} rotation={[0, 0, (i - 1.5) * 0.09]}>
        <Box p={[0, 0.52, 0]} s={[0.2, 1.0, 0.05]} c={["#e8cfa4", "#dcb87e", "#e8cfa4", "#cfa96e"][i]} />
        <Cyl p={[0, 1.18, 0]} rt={0.035} rb={0.035} h={0.36} c="#241726" />
        <Box p={[0, 0.62, 0.04]} s={[0.14, 0.3, 0.02]} c={["#dc2626", "#2563eb", "#16a34a", "#f59e0b"][i]} />
      </group>
    ))}
  </group>
);
const BallBasket: React.FC<{ x: number; z: number }> = ({ x, z }) => (
  <group position={[x, 0, z]}>
    <Cyl p={[0, 0.3, 0]} rt={0.48} rb={0.36} h={0.6} c="#c98a4b" />
    {[[-0.2, 0.62, 0.1], [0.18, 0.64, -0.05], [0, 0.78, 0.12], [-0.05, 0.6, -0.25]].map(([px, py, pz], i) =>
      <Ball key={i} p={[px, py, pz]} />)}
  </group>
);
const JerseyLine: React.FC<{ x: number; y: number; z: number; t: number }> = ({ x, y, z, t }) => (
  <group position={[x, y, z]}>
    <Box p={[0, 0.42, 0]} s={[2.6, 0.035, 0.035]} c="#334155" />
    {["#2563eb", "#dc2626", "#16a34a", "#f59e0b"].map((c, i) => (
      <group key={i} position={[-0.95 + i * 0.64, 0, 0]} rotation={[Math.sin(t * 2.2 + i * 1.3) * 0.09, 0, Math.sin(t * 1.7 + i) * 0.06]}>
        <Box p={[0, 0, 0]} s={[0.5, 0.78, 0.04]} c={c} />
        <Box p={[-0.34, 0.24, 0]} s={[0.2, 0.34, 0.04]} c={c} r={[0, 0, 0.5]} />
        <Box p={[0.34, 0.24, 0]} s={[0.2, 0.34, 0.04]} c={c} r={[0, 0, -0.5]} />
        <Box p={[0, 0.05, 0.03]} s={[0.34, 0.1, 0.02]} c="#ffffff" />
      </group>
    ))}
  </group>
);
const Auto: React.FC<{ x: number; z: number; ry?: number }> = ({ x, z, ry = 0 }) => (
  <group position={[x, 0, z]} rotation={[0, ry, 0]}>
    <Box p={[0, 0.62, 0]} s={[1.55, 0.85, 2.5]} c="#16a34a" />
    <Box p={[0, 1.32, 0.25]} s={[1.45, 0.75, 1.9]} c="#f2c14e" />
    <Box p={[0, 1.38, 1.05]} s={[1.25, 0.6, 0.08]} c="#a8d8ea" />
    <Box p={[0, 0.95, 1.28]} s={[1.3, 0.5, 0.1]} c="#241726" />
    <Sph p={[-0.45, 0.72, 1.34]} rad={0.13} c="#ffe9a8" /><Sph p={[0.45, 0.72, 1.34]} rad={0.13} c="#ffe9a8" />
    {[[-0.72, 0.85], [0.72, 0.85], [0, -1.05]].map(([px, pz], i) => (
      <mesh key={i} position={[px, 0.32, pz]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.3, 0.11, 8, 20]} /><meshLambertMaterial color="#241726" /></mesh>
    ))}
    <Sign p={[0, 1.78, 1.22]} w={1.1} text="AUTO" bg="#241726" fg="#ffd93b" />
  </group>
);
const ChaiStall: React.FC<{ x: number; z: number; t: number }> = ({ x, z, t }) => (
  <group position={[x, 0, z]} rotation={[0, -0.25, 0]}>
    <Box p={[0, 0.55, 0]} s={[1.7, 1.1, 0.9]} c="#8c5a2b" />
    {[-0.75, 0.75].map((dx, i) => <Cyl key={i} p={[dx, 1.5, 0.35]} rt={0.04} rb={0.04} h={1.9} c="#6b4423" />)}
    {Array.from({ length: 6 }, (_, i) => <Box key={i} p={[-0.75 + i * 0.3, 2.42, 0.1]} s={[0.3, 0.06, 1.35]} c={i % 2 ? "#ffffff" : "#2563eb"} r={[0.22, 0, 0]} />)}
    <Sign p={[0, 2.05, 0.5]} w={1.5} text="CHAI ₹10" bg="#b45309" fg="#ffffff" />
    <Cyl p={[-0.45, 1.28, 0.15]} rt={0.2} rb={0.16} h={0.36} c="#d7dde5" />
    <Sph p={[-0.45, 1.62 + Math.sin(t * 3) * 0.05, 0.15]} rad={0.14} c="#ffffff" s={[1, 0.7, 1]} />
    {[0.05, 0.35, 0.62].map((dx, i) => <Cyl key={i} p={[dx, 1.2, 0.3]} rt={0.07} rb={0.055} h={0.16} c="#f6e3c5" />)}
    <Sph p={[0.55, 1.32, -0.15]} rad={0.22} c="#e08a2e" s={[1, 0.75, 1]} />
  </group>
);
const Alive: React.FC<{ loc: string; t: number }> = ({ loc, t }) => (
  <group>
    <DriftClouds t={t} /><FlyBirds t={t} /><Leaves t={t} />
    <SwayTree x={-6.9} z={-3.4} s={0.92} t={t} ph={0} />
    <SwayTree x={7.1} z={-3.1} s={0.98} t={t} ph={2.1} />
    <PoleWires z={loc === "maidan" ? -12.5 : -9.5} />
    {loc === "maidan" && <>
      <BatRack x={-3.6} z={-3.2} ry={0.35} />
      <BallBasket x={3.9} z={-2.6} />
      <Poster p={[-5.55, 1.7, -4.35]} text="TRIAL" bg="#dc2626" fg="#ffffff" ry={0.25} />
      <Poster p={[5.75, 1.7, -4.05]} text="7 DIN" bg="#2563eb" fg="#ffd93b" ry={-0.25} />
      {/* helmet + pads + bottles + towel on bench */}
      <group position={[-4.45, 0.62, -5.45]}>
        <Sph p={[0, 0.12, 0]} rad={0.3} c="#1e3a8a" s={[1, 0.8, 1]} />
        <Box p={[0, 0.02, 0.3]} s={[0.5, 0.2, 0.05]} c="#94a3b8" />
      </group>
      {[4.55, 4.9].map((x, i) => <Box key={i} p={[x, 0.55, -5.35]} s={[0.3, 0.85, 0.14]} c="#f4f1ea" r={[0.15, 0, (i - 0.5) * 0.2]} />)}
      {[-3.1, -2.85, 3.15].map((x, i) => <Cyl key={i} p={[x, 0.28, -1.9]} rt={0.07} rb={0.08} h={0.5} c={["#3b82f6", "#e2453c", "#16a34a"][i]} />)}
      <Box p={[4.95, 0.95, -5.62]} s={[0.65, 0.5, 0.05]} c="#f4a9b8" r={[0, -0.3, Math.sin(t * 2.4) * 0.07]} />
      {/* kite in sky */}
      <group position={[5.5 + Math.sin(t * 0.6) * 1.2, 6.4 + Math.sin(t * 1.3) * 0.35, -15]} rotation={[0, 0, Math.sin(t * 1.8) * 0.3]}>
        <mesh rotation={[0, 0, Math.PI / 4]}><planeGeometry args={[0.85, 0.85]} /><meshLambertMaterial color="#e2453c" side={THREE.DoubleSide} /></mesh>
        <Box p={[0, -0.75, 0]} s={[0.05, 0.9, 0.03]} c="#f2c14e" r={[0, 0, Math.sin(t * 3) * 0.25]} />
      </group>
    </>}
    {loc === "dukaan" && <>
      <BatRack x={-4.15} z={-5.7} ry={0.15} />
      <BallBasket x={4.25} z={-5.55} />
      <JerseyLine x={0} y={2.95} z={-5.05} t={t} />
      <Poster p={[-6.15, 1.65, -4.9]} text="OFFER" bg="#16a34a" fg="#ffffff" ry={0.3} />
      <Poster p={[6.3, 1.65, -4.8]} text="SHOES" bg="#dc2626" fg="#ffd93b" ry={-0.3} />
      <ChaiStall x={-6.9} z={-3.4} t={t} />
      <Auto x={7.3} z={-3.2} ry={-0.5} />
      {/* shoe boxes stack + helmets */}
      {[0, 1, 2].map((i) => <Box key={i} p={[3.55, 0.22 + i * 0.42, -4.15]} s={[0.95, 0.4, 0.6]} c={["#2563eb", "#dc2626", "#f59e0b"][i]} r={[0, i * 0.14, 0]} />)}
      {[-2.2, 2.2].map((x, i) => (
        <group key={i} position={[x, 2.92, -6.25]}>
          <Sph p={[0, 0, 0]} rad={0.34} c={i ? "#dc2626" : "#1e3a8a"} s={[1, 0.82, 1]} />
          <Box p={[0, -0.12, 0.32]} s={[0.55, 0.22, 0.05]} c="#94a3b8" />
        </group>
      ))}
      {/* gali: drain, stones, parked scooter-ish boxes */}
      <Box p={[0, 0.03, -1.15]} s={[13, 0.05, 0.45]} c="#64748b" />
      {[-4, -1.5, 1.8, 4.4].map((x, i) => <Sph key={i} p={[x, 0.09, -0.55 - (i % 2) * 0.5]} rad={0.16} c="#9aa5b1" s={[1.3, 0.55, 1]} />)}
    </>}
    {loc === "ghar" && <>
      <Poster p={[-6.3, 1.7, -4.6]} text="TRIAL" bg="#2563eb" fg="#ffffff" ry={0.3} />
      <JerseyLine x={-3.4} y={2.75} z={-5.15} t={t} />
      {/* rangoli */}
      {[0.95, 0.7, 0.45].map((r, i) => (
        <mesh key={i} position={[0.4, 0.02 + i * 0.004, -1.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[r, 0.055, 8, 40]} /><meshLambertMaterial color={["#e2453c", "#f2c14e", "#16a34a"][i]} /></mesh>
      ))}
      {/* gas cylinder, broom, utensils, swing */}
      <Cyl p={[6.15, 0.52, -4.9]} rt={0.3} rb={0.3} h={1.05} c="#dc2626" />
      <Cyl p={[6.15, 1.12, -4.9]} rt={0.11} rb={0.11} h={0.18} c="#94a3b8" />
      <group position={[-6.15, 0, -2.9]} rotation={[0, 0, 0.32]}>
        <Cyl p={[0, 0.75, 0]} rt={0.035} rb={0.035} h={1.5} c="#8c5a2b" />
        <mesh position={[0, 0.08, 0]}><coneGeometry args={[0.24, 0.5, 10]} /><meshLambertMaterial color="#d9b45b" /></mesh>
      </group>
      {[-1.4, -0.95, -0.5].map((x, i) => <Cyl key={i} p={[x, 0.16, -5.75]} rt={0.19} rb={0.14} h={0.3} c="#d7dde5" />)}
      <group position={[6.4, 0, -6.2]}>
        <Cyl p={[-0.85, 1.35, 0]} rt={0.05} rb={0.06} h={2.7} c="#6b4423" />
        <Cyl p={[0.85, 1.35, 0]} rt={0.05} rb={0.06} h={2.7} c="#6b4423" />
        <Box p={[0, 2.72, 0]} s={[1.9, 0.09, 0.09]} c="#6b4423" />
        <group rotation={[Math.sin(t * 1.5) * 0.16, 0, 0]}>
          <Cyl p={[-0.55, 1.85, 0]} rt={0.02} rb={0.02} h={1.7} c="#334155" />
          <Cyl p={[0.55, 1.85, 0]} rt={0.02} rb={0.02} h={1.7} c="#334155" />
          <Box p={[0, 0.98, 0]} s={[1.35, 0.09, 0.5]} c="#c98a4b" />
        </group>
      </group>
      {/* diyas */}
      {[-2.6, 2.9].map((x, i) => (
        <group key={i} position={[x, 0, -1.7]}>
          <Cyl p={[0, 0.09, 0]} rt={0.2} rb={0.11} h={0.17} c="#b5653f" />
          <Sph p={[0, 0.3 + Math.sin(t * 7 + i * 2) * 0.03, 0]} rad={0.09} c="#ffd93b" s={[0.8, 1.5, 0.8]} />
        </group>
      ))}
    </>}
  </group>
);

// ---------- scene plan per voice line ----------
type Shot = { loc: "maidan" | "dukaan" | "ghar"; camA: [number, number, number]; camB: [number, number, number]; look: [number, number, number]; lookB?: [number, number, number]; fovA?: number; fovB?: number; board?: string; boardC?: string };
// Cinematic camera (ref style study): low angle hero shots, dolly/orbit moves, wide scale shots,
// prop close-ups, deep perspective leading lines (pitch/gali). Eye-level flat framing removed.
const SHOTS: { a: number; b: number; s: Shot }[] = [
  { a: 0, b: 3.82, s: { loc: "maidan", camA: [2.7, 1.45, 7.2], camB: [1.0, 0.95, 4.6], look: [0, 1.25, 0], fovA: 52, fovB: 48, board: "DISTRICT TRIAL • 7 DIN!", boardC: "#dc2626" } },
  { a: 3.82, b: 8.05, s: { loc: "maidan", camA: [-4.9, 2.5, 9.8], camB: [-2.2, 1.0, 5.6], look: [0, 1.2, -0.8], fovA: 56, fovB: 50, board: "TRIAL KA LETTER AA GAYA!", boardC: "#2563eb" } },
  { a: 8.05, b: 12.43, s: { loc: "dukaan", camA: [4.4, 2.3, 9.2], camB: [1.5, 1.15, 5.4], look: [-0.1, 1.75, -2.4], fovA: 54, fovB: 50, board: "NAYE SHOES ₹1,200 • JEB ₹300", boardC: "#b45309" } },
  { a: 12.43, b: 16.68, s: { loc: "ghar", camA: [-4.8, 2.4, 8.6], camB: [0.5, 0.95, 5.6], look: [0.1, 1.2, -1.9], fovA: 52, fovB: 48 } },
  { a: 16.68, b: 21.13, s: { loc: "ghar", camA: [3.2, 0.85, 5.6], camB: [1.7, 1.0, 4.2], look: [0, 1.25, -1.8], fovA: 52, fovB: 47, board: "BAS EK MAUKA!", boardC: "#be185d" } },
  { a: 21.13, b: 24.7, s: { loc: "maidan", camA: [-5.6, 2.9, 10.8], camB: [-2.4, 1.0, 5.4], look: [0, 1.2, -1], fovA: 55, fovB: 50, board: "PHATE SHOES MEIN YORKER?", boardC: "#dc2626" } },
  { a: 24.7, b: 27.81, s: { loc: "maidan", camA: [4.6, 1.9, 6.8], camB: [3.4, 1.05, -2.6], look: [0, 1.0, -0.5], lookB: [0, 0.75, -5.6], fovA: 54, fovB: 50, board: "SPEED 120!", boardC: "#16a34a" } },
  { a: 27.81, b: 31.6, s: { loc: "maidan", camA: [2.7, 0.85, 5.4], camB: [1.6, 1.0, 4.4], look: [0, 1.25, -1], fovA: 52, fovB: 48, board: "SHOES PHATE = BAHAR!", boardC: "#dc2626" } },
  { a: 31.6, b: 35.71, s: { loc: "dukaan", camA: [-4.6, 2.4, 9.0], camB: [-0.7, 1.1, 5.6], look: [0.1, 1.65, -2], fovA: 54, fovB: 50, board: "₹900 KA JUGAAD KAHAAN SE?", boardC: "#b45309" } },
  { a: 35.71, b: 39.5, s: { loc: "maidan", camA: [0.8, 0.9, 5.0], camB: [-3.4, 4.2, 15.5], look: [0, 1.3, 0], lookB: [0, 1.5, -2], fovA: 50, fovB: 60, board: "7 DIN • EK TRIAL • POORA GHAR", boardC: "#2563eb" } },
  { a: 39.5, b: 48.4, s: { loc: "maidan", camA: [-4.6, 2.6, 10.5], camB: [3.2, 1.5, 8.2], look: [0, 1.35, -1.1], fovA: 54, fovB: 50 } },
];
const shotAt = (t: number) => SHOTS.find((x) => t >= x.a && t < x.b) ?? SHOTS[SHOTS.length - 1];

function actorsAt(t: number): ActorDef[] {
  const walk = (speed = 1.6) => (t * speed) % 1;
  if (t < 3.82) return [{ who: "armaan", x: 0, z: 0, s: 1.12, expr: t < 1.2 ? "shock" : t < 2.6 ? "nervous" : "shock", mode: "stand", bob: Math.abs(Math.sin(t * 9)) * 0.05, tilt: Math.sin(t * 9) * 0.045 }];
  if (t < 8.05) {
    const u = seg(t, 3.82, 5.2);
    return [
      { who: "coach", x: lerp(-3.0, -0.95, u), z: -1, expr: t < 5.2 ? "grin" : "laugh", mode: u < 1 ? "march" : "stand", phase: walk(), wave: t > 5.2 ? 1 : 0, look: 1, bob: t > 5.2 ? Math.abs(Math.sin(t * 6)) * 0.07 : 0, tilt: t > 5.2 ? Math.sin(t * 6) * 0.05 : 0 },
      { who: "armaan", x: 1.1, z: -0.6, expr: t < 5.0 ? "neutral" : t < 6.4 ? "shock" : "laugh", mode: "stand", look: -1, bob: t > 5.0 ? Math.abs(Math.sin(t * 8)) * 0.11 : 0, tilt: t > 5.0 ? Math.sin(t * 8) * 0.06 : 0 },
    ];
  }
  if (t < 12.43) return [
    { who: "armaan", x: -0.95, z: -1.6, expr: t < 10 ? "nervous" : "shock", mode: "stand", look: 1, bob: Math.sin(t * 10) * 0.025, tilt: Math.sin(t * 10) * 0.04 },
    { who: "coach", x: 1.05, z: -1.9, expr: t < 10.2 ? "neutral" : "stern", mode: "stand", look: -1, tilt: t > 10.2 ? -0.05 : 0 },
  ];
  if (t < 16.68) {
    const u = seg(t, 12.43, 13.8);
    return [
      { who: "maa", x: lerp(-2.6, -0.85, u), z: -2, expr: "nervous", mode: u < 1 ? "stroll" : "stand", phase: walk(1.1), look: 1, tilt: Math.sin(t * 5) * 0.035 },
      { who: "armaan", x: 1.0, z: -1.7, expr: t < 14 ? "neutral" : "nervous", mode: "stand", look: -1, tilt: t > 14 ? 0.06 : 0 },
    ];
  }
  if (t < 21.13) return [
    { who: "armaan", x: -0.8, z: -1.6, expr: t < 18.5 ? "nervous" : "laugh", mode: "stand", wave: 1, look: 1, bob: Math.abs(Math.sin(t * 6)) * 0.08, tilt: Math.sin(t * 6) * 0.05 },
    { who: "maa", x: 0.9, z: -2, expr: t > 19.4 ? "relief" : t > 18.5 ? "shock" : "nervous", mode: "stand", look: -1, bob: t > 19.4 ? Math.abs(Math.sin(t * 5)) * 0.05 : 0 },
  ];
  if (t < 24.7) return [
    { who: "coach", x: -1.25, z: -1.2, expr: "stern", mode: "stand", wave: 1, look: 1, bob: Math.abs(Math.sin(t * 7)) * 0.05, tilt: Math.sin(t * 7) * 0.06 },
    { who: "armaan", x: 1.0, z: -0.8, expr: t < 22.6 ? "shock" : "grin", mode: "stand", look: -1, bob: Math.abs(Math.sin(t * 7)) * 0.08, tilt: Math.sin(t * 7) * 0.05 },
  ];
  if (t < 27.81) {
    // bowling run-up (side view) toward stumps at z=-8.6, ball flies, celebrate
    const run = seg(t, 24.7, 26.0);
    const z = lerp(2.2, -3.2, run);
    const celeb = t > 26.55;
    return [
      { who: "armaan", x: 0, z, expr: celeb ? "laugh" : "grin", mode: celeb ? "stand" : "march", phase: walk(2.6), side: !celeb, mirror: true, wave: celeb ? 1 : 0, bob: celeb ? Math.abs(Math.sin(t * 9)) * 0.14 : 0 },
      { who: "coach", x: 2.3, z: -4.6, s: 0.92, expr: celeb ? "shock" : "stern", mode: "stand", look: -1, bob: celeb ? Math.abs(Math.sin(t * 9)) * 0.12 : 0, tilt: celeb ? Math.sin(t * 9) * 0.07 : 0 },
    ];
  }
  if (t < 31.6) return [
    { who: "coach", x: -1.1, z: -1.2, expr: t < 29.4 ? "laugh" : "stern", mode: "stand", wave: 1, look: 1, bob: Math.abs(Math.sin(t * 6)) * 0.06, tilt: Math.sin(t * 6) * 0.05 },
    { who: "armaan", x: 1.0, z: -0.9, expr: t < 29.4 ? "laugh" : "shock", mode: "stand", look: -1, bob: t > 29.4 ? Math.sin(t * 11) * 0.04 : Math.abs(Math.sin(t * 7)) * 0.07, tilt: Math.sin(t * 9) * 0.05 },
  ];
  if (t < 35.71) {
    const u = seg(t, 31.6, 34.6);
    return [{ who: "armaan", x: lerp(-1.15, 0.35, u), z: -1.8, expr: t < 33.5 ? "nervous" : "shock", mode: "stroll", phase: walk(1.2), look: 1, tilt: Math.sin(t * 8) * 0.04 }];
  }
  if (t < 39.5) return [{ who: "armaan", x: 0, z: 0, s: 1.1, expr: t < 37.5 ? "grin" : "laugh", mode: "stand", wave: 1, bob: Math.abs(Math.sin(t * 6)) * 0.09, tilt: Math.sin(t * 6) * 0.05 }];
  return [
    { who: "coach", x: -1.45, z: -1.4, expr: "laugh", mode: "stand", wave: 1, look: 1, bob: Math.abs(Math.sin(t * 6)) * 0.06, tilt: Math.sin(t * 6) * 0.05 },
    { who: "armaan", x: 0, z: -0.9, s: 1.08, expr: t < 42 ? "shock" : "grin", mode: "stand", bob: Math.abs(Math.sin(t * 7)) * 0.09, tilt: Math.sin(t * 7) * 0.05 },
    { who: "maa", x: 1.45, z: -1.4, expr: "laugh", mode: "stand", wave: 1, look: -1, bob: Math.abs(Math.sin(t * 6 + 1)) * 0.06, tilt: Math.sin(t * 6 + 1) * 0.05 },
  ];
}

const Inner: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const { camera } = useThree();
  const { s, a, b } = shotAt(t);
  const prog = clamp01((t - a) / (b - a));
  const u = smooth(Math.min(1, prog / 0.62)) * 0.88 + prog * 0.12;
  const camPos = useMemo(() => new THREE.Vector3(), []);
  camPos.set(lerp(s.camA[0], s.camB[0], u), lerp(s.camA[1], s.camB[1], u) + Math.sin(t * 1.7) * 0.035, lerp(s.camA[2], s.camB[2], u));
  const cam = camera as THREE.PerspectiveCamera;
  cam.position.copy(camPos);
  cam.fov = lerp(s.fovA ?? 50, s.fovB ?? 48, u); cam.near = 0.1; cam.far = 220; cam.updateProjectionMatrix();
  const lk = s.lookB ?? s.look;
  cam.lookAt(lerp(s.look[0], lk[0], u), lerp(s.look[1], lk[1], u), lerp(s.look[2], lk[2], u));

  const ballFly = seg(t, 26.0, 26.5);
  const fallen = seg(t, 26.45, 26.85);
  return (
    <>
      <color attach="background" args={[t >= 39.5 ? "#f2a56b" : t >= 35.71 ? "#f7c98b" : t >= 27.81 && t < 31.6 ? "#f6d7a8" : "#aee2f5"]} />
      <fog attach="fog" args={["#d8ecf7", 30, 85]} />
      <hemisphereLight args={["#bfe3ff", "#7a9a52", 0.75]} />
      <ambientLight intensity={0.42} />
      <directionalLight position={t >= 35.71 ? [-8, 4, 6] : [7, 9, 5]} intensity={t >= 39.5 ? 2.5 : 2.1} color={t >= 35.71 ? "#ff9a4d" : "#ffe3b3"} />
      <directionalLight position={[-7, 3.5, -5]} intensity={0.55} color="#9fc4ff" />
      {s.loc === "maidan" && <Maidan />}
      {s.loc === "dukaan" && <Dukaan />}
      {s.loc === "ghar" && <Ghar />}
      <Alive loc={s.loc} t={t} />
      {/* background log movement: gali/maidan mein chalte log */}
      <Actor a={{ who: "kid1", x: -9 + ((t * 0.85) % 18), z: -8.8, s: 0.78, expr: "grin", mode: "march", phase: (t * 1.7) % 1, look: 1 }} camPos={camPos} />
      <Actor a={{ who: "kid5", x: 9 - ((t * 0.65 + 7) % 18), z: -7.4, s: 0.72, expr: "neutral", mode: "stroll", phase: (t * 1.3) % 1, look: -1 }} camPos={camPos} />
      <Actor a={{ who: "kid8", x: -8 + ((t * 0.5 + 11) % 16), z: -10.6, s: 0.68, expr: "laugh", mode: "march", phase: (t * 1.5) % 1, wave: 1, look: 1 }} camPos={camPos} />
      {s.loc === "maidan" && <Stumps x={0} z={-7.2} fallen={t >= 24.7 && t < 27.81 ? fallen : 0} />}
      {s.loc === "maidan" && t < 24.7 && <Stumps x={0} z={2.6} fallen={0} />}
      {/* script props */}
      {t < 3.82 && <Shoe p={[1.0, 0.02, 0.75]} s={1.05} torn ry={-0.5} />}
      {t >= 3.82 && t < 8.05 && (
        <group position={[lerp(-2.25, -0.2, seg(t, 3.82, 5.2)), 1.28, -0.72]} rotation={[0, 0.5, Math.sin(t * 6) * 0.08]} scale={0.82}>
          <Box p={[0, 0, 0]} s={[0.72, 0.94, 0.03]} c="#ffffff" />
          <Box p={[0, 0.2, 0.03]} s={[0.38, 0.07, 0.02]} c="#dc2626" />
          <Box p={[0, 0.02, 0.03]} s={[0.38, 0.05, 0.02]} c="#334155" />
          <Box p={[0, -0.14, 0.03]} s={[0.3, 0.05, 0.02]} c="#334155" />
        </group>
      )}
      {t >= 8.05 && t < 12.43 && <Shoe p={[0, 0.02, -0.7]} s={0.95} torn ry={0.4} />}
      {t >= 21.13 && t < 24.7 && <Ball p={[1.45, 1.25 + Math.abs(Math.sin(t * 5)) * 0.18, -0.55]} />}
      {t >= 24.7 && t < 26.0 && <Ball p={[0.42, 1.25 + Math.abs(Math.sin(t * 10)) * 0.12, lerp(2.2, -3.2, seg(t, 24.7, 26.0)) - 0.25]} />}
      {t >= 24.7 && t < 27.81 && ballFly > 0 && (
        <Ball p={[0, lerp(1.5, 0.35, ballFly) + Math.sin(ballFly * Math.PI) * 0.25, lerp(-3.4, -7.15, ballFly)]} />
      )}
      {t >= 27.81 && t < 31.6 && <Shoe p={[0.15, 0.02, 0.15]} s={0.95} torn ry={-0.35} />}
      {t >= 35.71 && t < 39.5 && <Ball p={[0.62, 2.15 + Math.abs(Math.sin(t * 5)) * 0.1, 0.25]} />}
      {actorsAt(t).map((ac, i) => <Actor key={i} t={t} a={ac} camPos={camPos} />)}
      {s.loc === "maidan" && <Crowd t={t} camPos={camPos} z={-11.5} n={14} />}
      {s.loc === "dukaan" && <Crowd t={t} camPos={camPos} z={-8.6} n={8} />}
      {/* interactive prop close-ups foreground (ref style) */}
      {t < 3.82 && <><Shoe p={[1.75, 0.02, 1.9]} s={1.2} torn ry={-0.6} /><Ball p={[-1.8, 0.2, 1.9]} /></>}
      {t >= 8.05 && t < 12.43 && <><CoinStack p={[2.05, 0, 0.9]} /><Shoe p={[-2.05, 0.02, 1.1]} s={1.15} torn ry={0.5} /></>}
      {t >= 21.13 && t < 24.7 && <group position={[-2.15, 0.24, 1.35]} scale={1.7}><Ball p={[0, 0, 0]} /></group>}
      {t >= 27.81 && t < 31.6 && <Shoe p={[-1.95, 0.02, 1.45]} s={1.25} torn ry={0.45} />}
      {t >= 31.6 && t < 35.71 && <><CoinStack p={[-2.15, 0, 0.85]} label="₹300 / ₹900" /><Newspaper p={[2.55, 1.0, 0.35]} ry={-0.35} headline="TRIAL 7 DIN" /></>}
      {t >= 3.82 && t < 8.05 && <Newspaper p={[2.75, 1.05, 0.45]} ry={-0.3} headline="DISTRICT TRIAL" />}
      {/* background people (bridge-demo crowd layer) */}
      {s.loc === "maidan" && <>
        <Actor a={{ who: "kid1", x: -4.4, z: -7.6, s: 0.72, expr: "grin", mode: "march", phase: (t * 1.4) % 1, look: 1 }} camPos={camPos} />
        <Actor a={{ who: "kid6", x: 4.6, z: -8.0, s: 0.72, expr: "laugh", mode: "stand", wave: 1, look: -1, bob: Math.abs(Math.sin(t * 6)) * 0.05 }} camPos={camPos} />
        <Actor a={{ who: "kid9", x: 6.1, z: -6.4, s: 0.66, expr: "neutral", mode: "stroll", phase: (t * 1.1 + 0.4) % 1, look: -1 }} camPos={camPos} />
      </>}
      {s.loc === "dukaan" && <>
        <Actor a={{ who: "kid1", x: -4.9, z: -3.4, s: 0.8, expr: "neutral", mode: "stroll", phase: (t * 1.2) % 1, look: 1 }} camPos={camPos} />
        <Actor a={{ who: "kid7", x: 5.1, z: -3.7, s: 0.8, expr: "grin", mode: "stand", look: -1 }} camPos={camPos} />
      </>}
      {s.loc === "ghar" && <>
        <Actor a={{ who: "kid4", x: -5.6, z: -5.2, s: 0.7, expr: "laugh", mode: "stand", wave: 1, look: 1, bob: Math.abs(Math.sin(t * 7)) * 0.05 }} camPos={camPos} />
      </>}
    </>
  );
};

const Board: React.FC<{ text: string; c: string; pop: number }> = ({ text, c, pop }) => (
  <div style={{
    position: "absolute", top: 122, left: 0, right: 0, display: "flex", justifyContent: "center",
    transform: `scale(${0.85 + 0.15 * pop})`, opacity: pop,
  }}>
    <div style={{
      background: c, color: "#fff", fontFamily: "'Archivo Black', sans-serif", fontSize: 36,
      padding: "12px 26px", borderRadius: 18, border: "5px solid #241726", boxShadow: "0 10px 0 rgba(36,23,38,.85)",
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
    ["A", "Coach sir se madad", "#2563eb", 40.55],
    ["B", "Mohalle mein kaam", "#16a34a", 42.2],
    ["C", "Phate shoes mein trial", "#dc2626", 43.8],
  ];
  // whip/zoom transition shot boundaries par (ref style): 0.22s scale+pan+blur
  const bounds = [3.82, 8.05, 12.43, 16.68, 21.13, 24.7, 27.81, 31.6, 35.71, 39.5];
  const sinceCut = Math.min(...bounds.map((x) => t - x).filter((x) => x >= 0), 9);
  const whip = sinceCut < 0.13 ? Math.pow(1 - sinceCut / 0.13, 2) : 0;
  const dir = 1;
  return (
    <AbsoluteFill style={{ background: "#aee2f5" }}>
      <div style={{ position: "absolute", inset: 0, transform: `scale(${1 + whip * 0.055}) translateX(${dir * whip * 16}px)`, filter: whip > 0.02 ? `blur(${(whip * 3).toFixed(1)}px)` : undefined }}>
        <ThreeCanvas width={1080} height={1920} gl={{ antialias: true, stencil: false, powerPreference: "high-performance" }} camera={{ fov: 50, near: 0.1, far: 220 }}>
          <Inner />
        </ThreeCanvas>
      </div>
      {/* warm cinematic grade + vignette */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 42%, rgba(255,190,90,0.10) 0%, rgba(255,160,60,0.04) 45%, rgba(24,10,4,0.34) 100%), linear-gradient(to bottom, rgba(70,130,220,0.10), transparent 30%, transparent 72%, rgba(60,30,5,0.16))" }} />
      {/* PART badge + money HUD */}
      <div style={{ position: "absolute", top: 44, left: 40, background: "#f59e0b", color: "#241726", fontFamily: "'Archivo Black', sans-serif", fontSize: 34, padding: "9px 20px", borderRadius: 18, border: "5px solid #241726" }}>
        PART 1
      </div>
      <div style={{ position: "absolute", top: 44, right: 40, background: "rgba(36,23,38,.88)", color: "#ffd93b", fontFamily: "'Archivo Black', sans-serif", fontSize: 32, padding: "10px 18px", borderRadius: 18, border: "4px solid #ffd93b" }}>
        JEB ₹300
      </div>
      {s.board && !vote && !(t >= 24.7 && t < 26.5) && <Board text={s.board} c={s.boardC ?? "#dc2626"} pop={t >= 26.5 && t < 27.81 ? seg(t, 26.5, 26.8) : pop} />}
      {vote && (
        <div style={{ position: "absolute", top: 138, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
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
