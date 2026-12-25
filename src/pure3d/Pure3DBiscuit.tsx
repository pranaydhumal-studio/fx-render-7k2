// PURE-3D EPISODE 2 BISCUIT CHHED (26 Dec 2026, HELD pending Pranay approval; adapted from Maggi station kit)
// PURE-3D SAMPLE v2 (25 Dec 2026, Pranay: "Aur thoda accha banao video").
// Reference-style factory explainer, NO character. Same Maggi opening voice/captions as v1;
// v2 = textured materials, glossy bubbling-oil hero shot, warm grade, denser machine detail.
// Sample only, not locked style, not posted.
import '@fontsource/archivo-black/400.css';
import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const WORDS: [string, number, number][] = [["Ruko", 0.0, 0.271], ["zara!", 0.271, 0.597], ["Biscuit", 0.597, 1.032], ["mein", 1.032, 1.303], ["chhed", 1.303, 1.629], ["kyun", 1.629, 1.9], ["hote", 1.9, 2.172], ["hain?!", 2.172, 2.552], ["Ye", 2.552, 2.719], ["chhed", 2.719, 3.052], ["design", 3.052, 3.442], ["nahi,", 3.442, 3.775], ["factory", 3.775, 4.22], ["ka", 4.22, 4.387], ["smart", 4.387, 4.721], ["jugaad", 4.721, 5.11], ["hai!", 5.11, 5.388], ["Pehle", 5.528, 5.891], ["maida,", 5.891, 6.315], ["cheeni", 6.315, 6.739], ["aur", 6.739, 6.981], ["tel", 6.981, 7.223], ["se", 7.223, 7.405], ["soft", 7.405, 7.708], ["dough", 7.708, 8.071], ["banta", 8.071, 8.434], ["hai.", 8.434, 8.737], ["Bade", 8.877, 9.14], ["rollers", 9.14, 9.561], ["dough", 9.561, 9.877], ["ko", 9.877, 10.035], ["patli", 10.035, 10.351], ["sheet", 10.351, 10.667], ["mein", 10.667, 10.93], ["bel", 10.93, 11.141], ["dete", 11.141, 11.404], ["hain.", 11.404, 11.72], ["Phir", 11.86, 12.147], ["rotary", 12.147, 12.549], ["cutter", 12.549, 12.95], ["gol", 12.95, 13.18], ["biscuit", 13.18, 13.639], ["kaat-ta", 13.639, 14.098], ["hai,", 14.098, 14.385], ["ek", 14.385, 14.557], ["ke", 14.557, 14.729], ["baad", 14.729, 15.016], ["ek!", 15.016, 15.246], ["Usi", 15.386, 15.584], ["waqt", 15.584, 15.831], ["chhoti", 15.831, 16.177], ["pins", 16.177, 16.425], ["har", 16.425, 16.623], ["biscuit", 16.623, 17.018], ["mein", 17.018, 17.266], ["chhed", 17.266, 17.563], ["bana", 17.563, 17.81], ["deti", 17.81, 18.057], ["hain.", 18.057, 18.354], ["Oven", 18.494, 18.755], ["mein", 18.755, 19.017], ["garam", 19.017, 19.331], ["hawa", 19.331, 19.592], ["dough", 19.592, 19.906], ["ki", 19.906, 20.063], ["nami", 20.063, 20.324], ["ko", 20.324, 20.481], ["bhaap", 20.481, 20.795], ["banati", 20.795, 21.161], ["hai.", 21.161, 21.422], ["Chhed", 21.562, 21.864], ["na", 21.864, 22.015], ["hon,", 22.015, 22.267], ["to", 22.267, 22.418], ["bhaap", 22.418, 22.72], ["biscuit", 22.72, 23.123], ["ko", 23.123, 23.274], ["phula", 23.274, 23.576], ["degi!", 23.576, 23.878], ["Bhaap", 24.018, 24.314], ["inhi", 24.314, 24.561], ["chhedon", 24.561, 24.957], ["se", 24.957, 25.105], ["bahar", 25.105, 25.401], ["nikal", 25.401, 25.698], ["jaati", 25.698, 25.994], ["hai.", 25.994, 26.241], ["Isi", 26.381, 26.585], ["liye", 26.585, 26.839], ["biscuit", 26.839, 27.247], ["phoolta", 27.247, 27.654], ["nahi,", 27.654, 27.96], ["tedha-medha", 27.96, 28.571], ["bhi", 28.571, 28.775], ["nahi", 28.775, 29.029], ["hota.", 29.029, 29.335], ["Har", 29.475, 29.701], ["biscuit", 29.701, 30.153], ["ek", 30.153, 30.323], ["jaisa", 30.323, 30.662], ["pakta", 30.662, 31.002], ["hai,", 31.002, 31.284], ["upar", 31.284, 31.567], ["se", 31.567, 31.737], ["neeche", 31.737, 32.132], ["tak.", 32.132, 32.415], ["Oven", 32.555, 32.832], ["se", 32.832, 32.998], ["nikal", 32.998, 33.331], ["kar", 33.331, 33.553], ["biscuit", 33.553, 33.996], ["thandi", 33.996, 34.384], ["hawa", 34.384, 34.661], ["mein", 34.661, 34.938], ["crisp", 34.938, 35.271], ["hota", 35.271, 35.548], ["hai.", 35.548, 35.825], ["Phir", 35.965, 36.226], ["machine", 36.226, 36.645], ["biscuits", 36.645, 37.115], ["ko", 37.115, 37.272], ["seedhi", 37.272, 37.638], ["line", 37.638, 37.899], ["mein", 37.899, 38.16], ["stack", 38.16, 38.474], ["karti", 38.474, 38.788], ["hai.", 38.788, 39.049], ["Packet", 39.189, 39.524], ["mein", 39.524, 39.763], ["seal", 39.763, 40.002], ["hokar", 40.002, 40.289], ["biscuit", 40.289, 40.672], ["dukaan", 40.672, 41.006], ["tak", 41.006, 41.198], ["pahunchta", 41.198, 41.676], ["hai.", 41.676, 41.915], ["Ghar", 42.055, 42.279], ["par", 42.279, 42.458], ["chai", 42.458, 42.681], ["mein", 42.681, 42.905], ["dubo,", 42.905, 43.173], ["phir", 43.173, 43.397], ["bhi", 43.397, 43.576], ["shape", 43.576, 43.844], ["nahi", 43.844, 44.068], ["bigadta!", 44.068, 44.47], ["Matlab", 44.61, 44.998], ["chhed", 44.998, 45.331], ["kamzori", 45.331, 45.775], ["nahi,", 45.775, 46.108], ["perfect", 46.108, 46.552], ["baking", 46.552, 46.94], ["ka", 46.94, 47.106], ["raaz", 47.106, 47.384], ["hai!", 47.384, 47.661], ["Tum", 47.801, 47.999], ["biscuit", 47.999, 48.396], ["chai", 48.396, 48.644], ["mein", 48.644, 48.893], ["dubo", 48.893, 49.141], ["kar", 49.141, 49.339], ["khaate", 49.339, 49.686], ["ho", 49.686, 49.835], ["ya", 49.835, 49.984], ["sookha?", 49.984, 50.381], ["Comment", 50.521, 50.926], ["karo,", 50.926, 51.229], ["aur", 51.229, 51.432], ["biscuit", 51.432, 51.836], ["wale", 51.836, 52.089], ["dost", 52.089, 52.342], ["ko", 52.342, 52.494], ["bhejo!", 52.494, 52.848], ["Kal", 52.988, 53.202], ["ka", 53.202, 53.363], ["fact,", 53.363, 53.684], ["chips", 53.684, 54.006], ["packet", 54.006, 54.381], ["mein", 54.381, 54.649], ["hawa", 54.649, 54.916], ["kyun", 54.916, 55.184], ["hoti", 55.184, 55.452], ["hai?", 55.452, 55.72], ["Roz", 55.86, 56.052], ["ek", 56.052, 56.197], ["shocking", 56.197, 56.63], ["fact", 56.63, 56.87], ["ke", 56.87, 57.015], ["liye", 57.015, 57.255], ["subscribe", 57.255, 57.736], ["karo!", 57.736, 58.025]];


// ---------- procedural textures (seeded: identical on every cloud machine) ----------
function rng(seed: number) { let a = seed; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, rx = 1, ry = 1, seed = 7) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d')!, rng(seed));
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
const floorTex = () => canvasTex(512, 512, (g, r) => {
  g.fillStyle = '#2f363d'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2600; i++) { const v = 90 + r() * 110; g.fillStyle = `rgba(${v},${v + 8},${v + 16},0.13)`; g.fillRect(r() * 512, r() * 512, 2.5, 2.5); }
  for (let i = 0; i < 26; i++) { g.fillStyle = 'rgba(255,214,150,0.025)'; g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + r() * 70, 8 + r() * 16, r() * 3, 0, 7); g.fill(); }
  g.strokeStyle = '#171d22'; g.lineWidth = 7;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
  g.strokeStyle = 'rgba(255,255,255,0.14)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128 + 4, 0); g.lineTo(i * 128 + 4, 512); g.stroke(); }
}, 24, 8, 11);
const wallTex = () => canvasTex(1024, 512, (g, r) => {
  const grad = g.createLinearGradient(0, 0, 0, 512); grad.addColorStop(0, '#54687a'); grad.addColorStop(0.6, '#3a4954'); grad.addColorStop(1, '#26313a');
  g.fillStyle = grad; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.05})`; g.fillRect(r() * 1024, r() * 512, 3, 3); }
  g.strokeStyle = 'rgba(16,24,30,0.6)'; g.lineWidth = 4;
  for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); }
  g.beginPath(); g.moveTo(0, 340); g.lineTo(1024, 340); g.stroke();
  for (let i = 0; i < 4; i++) { const x = 60 + i * 256;
    const wg = g.createLinearGradient(0, 50, 0, 230); wg.addColorStop(0, '#fff3d6'); wg.addColorStop(0.55, '#cfe8f2'); wg.addColorStop(1, '#8fb8cc');
    g.fillStyle = wg; g.fillRect(x, 50, 190, 180);
    g.fillStyle = 'rgba(255,255,255,0.35)'; g.beginPath(); g.moveTo(x + 20, 230); g.lineTo(x + 110, 50); g.lineTo(x + 150, 50); g.lineTo(x + 60, 230); g.fill();
    g.strokeStyle = '#1f2a32'; g.lineWidth = 9; g.strokeRect(x, 50, 190, 180);
    g.lineWidth = 4; g.beginPath(); g.moveTo(x + 95, 50); g.lineTo(x + 95, 230); g.moveTo(x, 140); g.lineTo(x + 190, 140); g.stroke(); }
  g.fillStyle = '#f0b41e'; g.fillRect(0, 452, 1024, 16);
  g.fillStyle = '#20262c'; for (let x = 0; x < 1024; x += 64) { g.beginPath(); g.moveTo(x, 468); g.lineTo(x + 32, 452); g.lineTo(x + 64, 452); g.lineTo(x + 32, 468); g.fill(); }
}, 3, 1, 12);
const beltTex = () => canvasTex(256, 128, (g, r) => {
  g.fillStyle = '#191d21'; g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#262d34'; for (let x = -32; x < 256; x += 32) { g.beginPath(); g.moveTo(x, 128); g.lineTo(x + 16, 64); g.lineTo(x, 0); g.lineTo(x + 15, 0); g.lineTo(x + 31, 64); g.lineTo(x + 15, 128); g.fill(); }
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(255,220,160,${r() * 0.16})`; g.fillRect(r() * 256, r() * 128, 2, 2); }
  g.fillStyle = 'rgba(255,255,255,0.10)'; g.fillRect(0, 6, 256, 4); g.fillRect(0, 116, 256, 4);
}, 30, 1, 13);
const steelTex = () => canvasTex(512, 512, (g, r) => {
  const grad = g.createLinearGradient(0, 0, 512, 0); grad.addColorStop(0, '#a3abb4'); grad.addColorStop(0.35, '#bcc4cc'); grad.addColorStop(0.6, '#aab2ba'); grad.addColorStop(1, '#b6bec6');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { const x = r() * 512; g.strokeStyle = `rgba(${r() > 0.5 ? '255,255,255' : '70,80,90'},${0.03 + r() * 0.07})`; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (r() - 0.5) * 8, 512); g.stroke(); }
  g.strokeStyle = 'rgba(50,58,66,0.65)'; g.lineWidth = 5; g.strokeRect(4, 4, 504, 504);
  g.fillStyle = '#5d666f';
  [[26, 26], [486, 26], [26, 486], [486, 486], [256, 26], [256, 486]].forEach(([x, y]) => {
    g.beginPath(); g.arc(x, y, 11, 0, 7); g.fill();
    g.fillStyle = '#d7dee5'; g.beginPath(); g.arc(x - 3, y - 3, 4, 0, 7); g.fill(); g.fillStyle = '#5d666f'; });
}, 2, 1, 14);
const doughTex = () => canvasTex(512, 512, (g, r) => {
  g.fillStyle = '#d8b26e'; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 130; i++) { const x = r() * 512, y = r() * 512, rad = 18 + r() * 62;
    const rg = g.createRadialGradient(x, y, 2, x, y, rad);
    const floury = r() > 0.55;
    rg.addColorStop(0, floury ? 'rgba(252,244,222,0.75)' : 'rgba(176,128,58,0.55)'); rg.addColorStop(1, 'rgba(216,178,110,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
  for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(${r() > 0.5 ? '255,248,228' : '150,104,44'},${0.12 + r() * 0.25})`; g.fillRect(r() * 512, r() * 512, 2.4, 2.4); }
}, 2, 2, 15);
const cakeTex = () => canvasTex(512, 384, (g, r) => {
  g.fillStyle = '#c07f1d'; g.fillRect(0, 0, 512, 384);
  for (let row = 0; row < 11; row++) {
    for (const [col, w, dy] of [['#8a5510', 17, 4], ['#e8a83a', 14, 0], ['#ffd977', 5, -4]] as [string, number, number][]) {
      g.strokeStyle = col; g.lineWidth = w; g.beginPath();
      for (let x = 0; x <= 512; x += 6) { const y = 20 + row * 35 + dy + Math.sin(x / 30 + row * 1.7) * 12; x === 0 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); } }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,236,180,${r() * 0.35})`; g.fillRect(r() * 512, r() * 384, 2.2, 2.2); }
}, 1, 1, 16);
const packetTex = () => canvasTex(512, 384, (g) => {
  const grad = g.createLinearGradient(0, 0, 512, 384); grad.addColorStop(0, '#ffcf3e'); grad.addColorStop(0.55, '#f5a800'); grad.addColorStop(1, '#e07b00');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 384);
  g.fillStyle = 'rgba(255,255,255,0.28)'; g.beginPath(); g.moveTo(60, 384); g.lineTo(210, 0); g.lineTo(280, 0); g.lineTo(130, 384); g.fill();
  g.fillStyle = '#b81f14'; g.fillRect(0, 0, 512, 100);
  g.fillStyle = '#8f130b'; g.fillRect(0, 100, 512, 8);
  g.fillStyle = '#fff'; g.font = '900 62px Arial'; g.textAlign = 'center'; g.fillText('BISCUIT', 256, 72);
  g.fillStyle = '#e8b45a'; g.beginPath(); g.arc(226, 238, 104, 0, 7); g.fill();
  g.strokeStyle = '#a86a14'; g.lineWidth = 9; g.beginPath(); g.arc(226, 238, 104, 0, 7); g.stroke();
  g.fillStyle = '#8a5510';
  for (let ry = -2; ry <= 2; ry++) for (let rx = -2; rx <= 2; rx++) {
    if (rx * rx + ry * ry > 5) continue;
    g.beginPath(); g.arc(226 + rx * 40, 238 + ry * 40, 9, 0, 7); g.fill(); }
  g.save(); g.translate(428, 196); g.rotate(0.22); g.fillStyle = '#b81f14'; g.beginPath();
  for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, rad = i % 2 ? 40 : 52; const x = Math.cos(a) * rad, y = Math.sin(a) * rad; i === 0 ? g.moveTo(x, y) : g.lineTo(x, y); }
  g.closePath(); g.fill(); g.fillStyle = '#fff'; g.font = '900 21px Arial';
  g.fillText('CHAI', 0, -4); g.fillText('TIME', 0, 20); g.restore();
  g.fillStyle = '#6e3c08'; g.font = '900 40px Arial'; g.fillText('CRISP + TASTY', 256, 366);
});
const oilTex = () => canvasTex(512, 384, (g, r) => {
  const grad = g.createRadialGradient(256, 192, 30, 256, 192, 340);
  grad.addColorStop(0, '#e88a10'); grad.addColorStop(0.55, '#c96a08'); grad.addColorStop(1, '#8a4203');
  g.fillStyle = grad; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 90; i++) { const x = r() * 512, y = r() * 384, rad = 14 + r() * 60;
    g.strokeStyle = `rgba(255,${170 + r() * 60},60,${0.14 + r() * 0.3})`; g.lineWidth = 2 + r() * 4;
    g.beginPath(); g.arc(x, y, rad, r() * 6, r() * 6 + 2.2); g.stroke(); }
  for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,${205 + r() * 45},110,${0.25 + r() * 0.6})`; g.beginPath(); g.arc(r() * 512, r() * 384, 1 + r() * 3.4, 0, 7); g.fill(); }
  for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(255,246,220,${0.35 + r() * 0.5})`; g.beginPath(); g.arc(r() * 512, r() * 384, 2 + r() * 5, 0, 7); g.fill(); }
}, 2, 1.4, 17);
const hazardTex = () => canvasTex(256, 64, (g) => {
  g.fillStyle = '#f0b41e'; g.fillRect(0, 0, 256, 64); g.fillStyle = '#1c2126';
  for (let x = -64; x < 256; x += 64) { g.beginPath(); g.moveTo(x, 64); g.lineTo(x + 32, 0); g.lineTo(x + 64, 0); g.lineTo(x + 32, 64); g.fill(); }
}, 6, 1, 18);
const gaugeTex = () => canvasTex(256, 256, (g) => {
  g.fillStyle = '#f4ecd8'; g.beginPath(); g.arc(128, 128, 122, 0, 7); g.fill();
  g.strokeStyle = '#333'; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 116, 0, 7); g.stroke();
  for (let i = 0; i <= 10; i++) { const a = Math.PI * 0.75 + i * Math.PI * 1.5 / 10;
    g.strokeStyle = i > 7 ? '#c1271b' : '#333'; g.lineWidth = 6; g.beginPath();
    g.moveTo(128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88); g.lineTo(128 + Math.cos(a) * 106, 128 + Math.sin(a) * 106); g.stroke(); }
  const na = Math.PI * 0.75 + 7.6 * Math.PI * 1.5 / 10;
  g.strokeStyle = '#c1271b'; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + Math.cos(na) * 92, 128 + Math.sin(na) * 92); g.stroke();
  g.fillStyle = '#333'; g.beginPath(); g.arc(128, 128, 15, 0, 7); g.fill();
  g.font = '900 30px Arial'; g.textAlign = 'center'; g.fillText('TEMP', 128, 196);
});
const hotOilTex = () => canvasTex(512, 160, (g) => {
  g.fillStyle = '#b81f14'; g.fillRect(0, 0, 512, 160);
  g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(10, 10, 492, 140);
  g.fillStyle = '#fff'; g.font = '900 76px Arial'; g.textAlign = 'center'; g.fillText('HOT OIL', 256, 108);
});
const puffTex = () => canvasTex(128, 128, (g) => {
  const r = g.createRadialGradient(64, 64, 4, 64, 64, 62);
  r.addColorStop(0, 'rgba(255,255,255,0.9)'); r.addColorStop(0.45, 'rgba(255,255,255,0.38)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});

// ---------- materials ----------
const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
let MAT: Record<string, THREE.Material> | null = null;
function mats() {
  if (MAT) return MAT;
  const steelT = steelTex(), doughT = doughTex(), cakeT = cakeTex(), oilT = oilTex();
  MAT = {
    steel: std({map: steelT, bumpMap: steelT, bumpScale: 0.012, metalness: 0.88, roughness: 0.3, envMapIntensity: 1.45}),
    steelPlain: std({color: '#b9c1ca', metalness: 0.92, roughness: 0.24, envMapIntensity: 1.5}),
    steelDark: std({color: '#5f676f', metalness: 0.9, roughness: 0.42, envMapIntensity: 1.1}),
    iron: std({color: '#2b3036', metalness: 0.78, roughness: 0.5}),
    redPaint: std({color: '#c1271b', metalness: 0.3, roughness: 0.36, envMapIntensity: 0.95}),
    bluePaint: std({color: '#1d4e89', metalness: 0.3, roughness: 0.4, envMapIntensity: 0.95}),
    yellowPaint: std({color: '#f0b41e', metalness: 0.25, roughness: 0.45}),
    hazard: std({map: hazardTex(), roughness: 0.6}),
    gauge: std({map: gaugeTex(), roughness: 0.35, envMapIntensity: 0.8}),
    hotOil: std({map: hotOilTex(), roughness: 0.5}),
    dough: std({map: doughT, color: '#d9b878', bumpMap: doughT, bumpScale: 0.05, roughness: 0.94}),
    sheet: std({map: doughT, bumpMap: doughT, bumpScale: 0.03, color: '#f2d894', roughness: 0.82, side: THREE.DoubleSide}),
    strand: new THREE.MeshPhysicalMaterial({color: '#c97e14', roughness: 0.52, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 1.1}),
    strandPale: new THREE.MeshPhysicalMaterial({color: '#dda63e', roughness: 0.55, clearcoat: 0.2, envMapIntensity: 1.0}),
    flour: std({color: '#fdf8ec', roughness: 1}),
    oil: new THREE.MeshPhysicalMaterial({map: oilT, color: '#d97c10', bumpMap: oilT, bumpScale: 0.04, roughness: 0.16, metalness: 0,
      clearcoat: 0.6, clearcoatRoughness: 0.2, emissive: '#7a3c00', emissiveIntensity: 1.25, envMapIntensity: 0.9}),
    bubble: std({color: '#ffb84d', roughness: 0.1, transparent: true, opacity: 0.85, emissive: '#a85c00', emissiveIntensity: 0.9, envMapIntensity: 1.6}),
    foam: std({color: '#ffd9a0', roughness: 0.3, transparent: true, opacity: 0.55, emissive: '#b87a20', emissiveIntensity: 0.35}),
    cake: std({map: cakeT, bumpMap: cakeT, bumpScale: 0.06, roughness: 0.62, envMapIntensity: 0.7}),
    packet: std({map: packetTex(), roughness: 0.42, envMapIntensity: 0.9}),
    packetSide: std({color: '#d97c00', roughness: 0.5}),
    sack: std({map: doughT, color: '#e8dcc0', roughness: 1}),
    wood: std({color: '#7d4f27', roughness: 0.88}),
    glass: std({color: '#bfe0ee', roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.3, envMapIntensity: 1.6}),
    water: std({color: '#8fd4f2', roughness: 0.05, transparent: true, opacity: 0.6, envMapIntensity: 1.8}),
    silver: std({color: '#cfd6dd', metalness: 0.85, roughness: 0.28, envMapIntensity: 1.4}),
    ceramic: std({color: '#f4f1e8', roughness: 0.22, envMapIntensity: 1.0}),
    ceramicBlue: std({color: '#1d4e89', roughness: 0.25, envMapIntensity: 1.0}),
    soup: std({color: '#d97c10', roughness: 0.15, emissive: '#6e3400', emissiveIntensity: 0.5, envMapIntensity: 1.2}),
    biscuit: std({map: doughT, color: '#c98d3e', bumpMap: doughT, bumpScale: 0.04, roughness: 0.9}),
    choc: std({color: '#4a2a12', roughness: 0.55}),
    masala: std({color: '#b83a10', roughness: 0.9}),
    lampGlow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.6, 2.25, 1.7)}),
  };
  return MAT;
}
const boxG = new THREE.BoxGeometry(1, 1, 1), cylG = new THREE.CylinderGeometry(1, 1, 1, 40),
  sphG = new THREE.SphereGeometry(1, 26, 20), torG = new THREE.TorusGeometry(1, 0.09, 14, 44),
  planeG = new THREE.PlaneGeometry(1, 1);
type V3 = [number, number, number];
const B: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3}> = ({m, p, s, r}) =>
  <mesh geometry={boxG} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const C: React.FC<{m: THREE.Material; p: V3; s: V3; r?: V3}> = ({m, p, s, r}) =>
  <mesh geometry={cylG} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
const S: React.FC<{m: THREE.Material; p: V3; s: V3 | number}> = ({m, p, s}) =>
  <mesh geometry={sphG} material={m} position={p} scale={s as any} castShadow />;

// ---------- product ----------
const strandGeo = (() => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= 44; i++) { const x = -1.7 + i * 0.078; pts.push(new THREE.Vector3(x, Math.sin(i * 0.85) * 0.08, 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 72, 0.036, 8);
})();

const Cake: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  return <group position={p} rotation={r} scale={s}>
    <B m={M.cake} p={[0, 0, 0]} s={[1.7, 0.42, 1.25]} />
    {[0, 1, 2, 3, 4, 5].map((row) =>
      <mesh key={'strand' + row} geometry={strandGeo} material={row % 2 ? M.strand : M.strandPale}
        position={[0, 0.24, -0.5 + row * 0.2]} scale={[0.46, 0.55, 0.55]} castShadow />)}
  </group>;
};
const Packet: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  const matsArr = useMemo(() => [M.packetSide, M.packetSide, M.packetSide, M.packetSide, M.packet, M.packetSide], []);
  return <group position={p} rotation={r} scale={s}>
    <mesh geometry={boxG} material={matsArr as any} scale={[1.55, 1.15, 0.3]} castShadow />
    {[-0.72, 0.72].map((x) => <B key={x} m={M.packetSide} p={[x, 0, 0]} s={[0.13, 1.17, 0.32]} />)}
    {[-0.55, 0.55].map((y) => <B key={'crimp' + y} m={M.packetSide} p={[0, y, 0.1]} s={[1.5, 0.09, 0.14]} />)}
  </group>;
};

const HOLES: [number, number][] = [];
for (let ry = -2; ry <= 2; ry++) for (let rx = -2; rx <= 2; rx++)
  if (rx * rx + ry * ry <= 5) HOLES.push([rx * 0.34, ry * 0.34]);
const BiscuitDisc: React.FC<{p: V3; s?: number; r?: V3; pale?: boolean}> = ({p, s = 1, r, pale}) => {
  const M = mats();
  return <group position={p} rotation={r} scale={s}>
    <mesh geometry={cylG} material={pale ? M.sheet : M.biscuit} scale={[1, 0.17, 1]} castShadow receiveShadow />
    <mesh geometry={torG} material={pale ? M.dough : M.biscuit} rotation={[Math.PI / 2, 0, 0]} scale={[0.97, 0.97, 0.55]} castShadow />
    {HOLES.map(([x, z], i) => <C key={i} m={M.choc} p={[x, 0.095, z]} s={[0.075, 0.05, 0.075]} />)}
  </group>;
};
const ChipsPacket: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  const tex = useMemo(() => canvasTex(512, 384, (g) => {
    const grad = g.createLinearGradient(0, 0, 512, 384); grad.addColorStop(0, '#12b5a5'); grad.addColorStop(1, '#0a7d8c');
    g.fillStyle = grad; g.fillRect(0, 0, 512, 384);
    g.fillStyle = 'rgba(255,255,255,0.3)'; g.beginPath(); g.moveTo(70, 384); g.lineTo(220, 0); g.lineTo(290, 0); g.lineTo(140, 384); g.fill();
    g.fillStyle = '#fff'; g.font = '900 84px Arial'; g.textAlign = 'center'; g.fillText('CHIPS', 256, 130);
    g.fillStyle = '#ffd977'; g.beginPath(); g.ellipse(256, 258, 130, 72, 0.15, 0, 7); g.fill();
    g.strokeStyle = '#c97e14'; g.lineWidth = 8; g.beginPath(); g.ellipse(256, 258, 130, 72, 0.15, 0, 7); g.stroke();
    g.fillStyle = '#063f4a'; g.font = '900 36px Arial'; g.fillText('HAWA KYUN?', 256, 362);
  }), []);
  const arr = useMemo(() => [M.bluePaint, M.bluePaint, M.bluePaint, M.bluePaint, std({map: tex, roughness: 0.42}), M.bluePaint], [tex]);
  return <group position={p} rotation={r} scale={s}>
    <mesh geometry={boxG} material={arr as any} scale={[1.55, 1.2, 0.42]} castShadow />
    {[-0.58, 0.58].map((y) => <B key={y} m={M.bluePaint} p={[0, y, 0.12]} s={[1.5, 0.1, 0.2]} />)}
  </group>;
};
const Steam: React.FC<{t: number; p: V3; n?: number; big?: number}> = ({t, p, n = 9, big = 1}) => {
  const tex = useMemo(puffTex, []);
  return <group position={p}>{Array.from({length: n}, (_, i) => {
    const k = (t * 0.24 + i / n) % 1;
    return <sprite key={i} position={[(i % 3 - 1) * 0.5 + Math.sin(t * 1.4 + i * 2) * 0.16, k * 1.7 * big, (i % 2 - 0.5) * 0.45]}
      scale={[(0.55 + k * 1.05) * big, (0.55 + k * 1.05) * big, 1]}>
      <spriteMaterial map={tex} transparent opacity={0.92 * (1 - k)} depthWrite={false} /></sprite>;
  })}</group>;
};
const Gauge: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  return <group position={p} rotation={r} scale={s}>
    <C m={M.iron} p={[0, 0, 0]} s={[0.34, 0.12, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <mesh geometry={new THREE.CircleGeometry(0.31, 36)} material={M.gauge} position={[0, 0, 0.065]} />
  </group>;
};

// ---------- factory shell ----------
const Factory: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const belt = useMemo(beltTex, []); belt.offset.x = -t * 0.55;
  const floor = useMemo(floorTex, []), wall = useMemo(wallTex, []);
  return <group>
    <mesh geometry={planeG} rotation={[-Math.PI / 2, 0, 0]} position={[55, 0, 2]} scale={[210, 34, 1]} receiveShadow>
      <meshStandardMaterial map={floor} roughness={0.22} metalness={0.25} envMapIntensity={1.0} /></mesh>
    <mesh geometry={planeG} position={[55, 5, -6]} scale={[210, 10, 1]} receiveShadow>
      <meshStandardMaterial map={wall} roughness={0.75} /></mesh>
    {[-4, 6, 16, 26, 36, 46, 56, 66, 76, 86, 96, 106, 116, 126].map((x) => <group key={x}>
      <B m={M.iron} p={[x, 8.6, 0]} s={[0.35, 0.5, 15]} />
      {[-2.5, 2.5].map((z) => <group key={z} position={[x, 0, z]}>
        <C m={M.iron} p={[0, 7.9, 0]} s={[0.035, 1.2, 0.035]} />
        <mesh geometry={new THREE.ConeGeometry(0.58, 0.52, 30)} material={M.redPaint} position={[0, 7.25, 0]} castShadow />
        <S m={M.lampGlow} p={[0, 7.02, 0]} s={0.22} /></group>)}
    </group>)}
    <C m={M.steelPlain} p={[55, 5.6, -5.6]} s={[0.16, 200, 0.16]} r={[0, 0, Math.PI / 2]} />
    <C m={M.redPaint} p={[55, 5.25, -5.6]} s={[0.11, 200, 0.11]} r={[0, 0, Math.PI / 2]} />
    {[-2, 8, 18, 28, 38, 48, 58, 68, 78, 88, 98, 108, 118].map((x) => <group key={x}>
      <C m={M.steelDark} p={[x, 2.8, -5.6]} s={[0.13, 5.6, 0.13]} />
    </group>)}
    <group position={[55, 0, 0]}>
      <B m={M.steelDark} p={[0, 0.98, 0]} s={[150, 0.14, 2.1]} />
      <mesh geometry={boxG} position={[0, 1.08, 0]} scale={[150, 0.07, 1.8]} receiveShadow>
        <meshStandardMaterial map={belt} roughness={0.8} /></mesh>
      {Array.from({length: 79}, (_, i) => -74 + i * 1.9).map((x) =>
        <group key={x} position={[x, 0.88, 1.02]} rotation={[0, 0, -t * 4]}>
          <mesh geometry={cylG} material={M.steelPlain} rotation={[Math.PI / 2, 0, 0]} scale={[0.14, 0.09, 0.14]} /></group>)}
      {[-70, -50, -30, -10, 10, 30, 50, 70].map((x) => [-0.9, 0.9].map((z) =>
        <B key={x + '_' + z} m={M.iron} p={[x, 0.48, z]} s={[0.18, 0.96, 0.18]} />))}
      <B m={M.hazard} p={[0, 0.82, 1.08]} s={[150, 0.12, 0.05]} />
    </group>
    {[4.5, 14.5, 24.5, 34.5, 44.5, 54.5, 64.5, 74.5, 84.5, 94.5, 104.5, 114.5].map((x, i) => <group key={x} position={[x, 0, -4.2]}>
      <C m={M.steel} p={[0, 2.1, 0]} s={[1.15, 4.2, 1.15]} />
      <S m={M.steelPlain} p={[0, 4.2, 0]} s={[1.15, 0.55, 1.15]} />
      <mesh geometry={torG} material={M.steelDark} position={[0, 3.1, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.16, 1.16, 0.7]} />
      <mesh geometry={torG} material={M.steelDark} position={[0, 1.4, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.16, 1.16, 0.7]} />
      <C m={i % 2 ? M.redPaint : M.bluePaint} p={[0, 1.1, 1.12]} s={[0.3, 0.09, 0.3]} r={[Math.PI / 2, 0, 0]} />
      <Gauge p={[0.55, 2.5, 1.02]} s={0.85} r={[0, 0.45, 0]} />
    </group>)}
    {[-3.6, 6.8, 16.8, 26.8, 36.8, 46.8, 56.8, 66.8, 76.8, 86.8, 96.8, 106.8, 116.8].map((x, i) => <group key={'cr' + x} position={[x, 0, -3.1]} rotation={[0, i * 0.4, 0]}>
      <B m={M.wood} p={[0, 0.45, 0]} s={[1.15, 0.9, 1.15]} />
      <B m={M.wood} p={[0.12, 1.3, 0]} s={[0.9, 0.78, 0.9]} />
      {[-0.5, 0.5].map((dx) => <B key={dx} m={M.iron} p={[dx, 0.45, 0.59]} s={[0.09, 0.92, 0.03]} />)}
      <S m={M.sack} p={[-0.15, 1.95, 0]} s={[0.55, 0.42, 0.52]} />
    </group>)}
  </group>;
};

// ---------- stations ----------
const HookStation: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const beltX = -3.4 + ((t * 0.55) % 6.8);
  return <group>
    <BiscuitDisc p={[-0.85, 2.0, 0.35]} s={1.25} r={[1.15, -0.2 + t * 0.06, 0.04 * Math.sin(t * 2)]} />
    <Packet p={[1.5, 1.95, -0.55]} s={1.2} r={[0, -0.3, -0.04]} />
    <BiscuitDisc p={[beltX, 1.3, -0.3]} s={0.72} r={[0, 0.2, 0]} />
    <Packet p={[beltX + 3.4 > 3.6 ? beltX - 3.4 : beltX + 3.4, 1.68, -0.35]} s={0.85} r={[0, -0.15, 0]} />
    <BiscuitDisc p={[0.55, 1.32, 0.75]} s={0.8} r={[0, 0.5, 0]} />
    {[-1.9, 2.9].map((x) => <group key={x} position={[x, 0, -1.7]}>
      <B m={M.bluePaint} p={[0, 1.5, 0]} s={[0.35, 3.0, 0.35]} />
      <B m={M.steelPlain} p={[0, 3.05, 0.55]} s={[0.3, 0.25, 1.4]} />
      <S m={M.lampGlow} p={[0, 2.88, 1.1]} s={[0.34, 0.12, 0.34]} /></group>)}
    <pointLight position={[0, 3.4, 2.6]} intensity={34} distance={11} color="#ffd9a0" />
  </group>;
};
const Mixer: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const spin = t * 2.6;
  return <group position={[10, 0, 0]}>
    <B m={M.iron} p={[0, 0.35, 0]} s={[3.4, 0.7, 3.0]} />
    <B m={M.hazard} p={[0, 0.42, 1.52]} s={[3.42, 0.34, 0.04]} />
    <C m={M.steel} p={[0, 1.75, 0]} s={[1.65, 2.1, 1.65]} />
    <mesh geometry={torG} material={M.steelPlain} position={[0, 2.82, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.66, 1.66, 1.5]} castShadow />
    <mesh geometry={torG} material={M.steelDark} position={[0, 1.15, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.67, 1.67, 1.1]} />
    {Array.from({length: 12}, (_, i) => <S key={'bolt' + i} m={M.iron}
      p={[Math.cos(i * 0.524) * 1.68, 2.82, Math.sin(i * 0.524) * 1.68]} s={0.055} />)}
    <group position={[0, 2.72, 0]} rotation={[0, spin * 0.55, 0]}>
      <S m={M.dough} p={[0, 0, 0]} s={[1.42, 0.44, 1.42]} />
      {[0, 1, 2, 3, 4, 5].map((i) => <S key={i} m={M.dough}
        p={[Math.cos(i * 1.05) * 0.88, 0.18 + 0.09 * Math.sin(t * 5 + i * 2), Math.sin(i * 1.05) * 0.88]}
        s={[0.55, 0.32, 0.55]} />)}
      {[0, 1, 2].map((i) => <S key={'fl' + i} m={M.flour}
        p={[Math.cos(i * 2.1 + 0.6) * 0.6, 0.4, Math.sin(i * 2.1 + 0.6) * 0.6]} s={[0.3, 0.09, 0.3]} />)}
    </group>
    {[-2.0, 2.0].map((x) => <B key={x} m={M.bluePaint} p={[x, 2.5, -0.5]} s={[0.34, 5.0, 0.34]} />)}
    <B m={M.bluePaint} p={[0, 5.05, -0.5]} s={[4.4, 0.4, 0.5]} />
    <B m={M.redPaint} p={[0, 4.55, -0.1]} s={[1.7, 0.85, 1.15]} />
    {[-0.55, -0.28, 0, 0.28, 0.55].map((x) => <B key={'fin' + x} m={M.iron} p={[x, 4.55, 0.49]} s={[0.09, 0.7, 0.05]} />)}
    <C m={M.steelDark} p={[0, 4.55, 0.62]} s={[0.34, 0.22, 0.34]} r={[Math.PI / 2, 0, 0]} />
    <Gauge p={[1.35, 3.6, 0.9]} s={1.05} r={[0, 0.5, 0]} />
    <group position={[0, 0, 0]} rotation={[0, spin, 0]}>
      <C m={M.steelPlain} p={[0, 3.55, 0]} s={[0.11, 1.6, 0.11]} />
      {[0, 1, 2].map((i) => <group key={i} rotation={[0, i * 2.09, 0]}>
        <B m={M.steelPlain} p={[0.72, 3.05, 0]} s={[1.35, 0.1, 0.22]} r={[0, 0, -0.35]} />
        <B m={M.steelPlain} p={[1.28, 2.72, 0]} s={[0.16, 0.62, 0.3]} /></group>)}
    </group>
    <group position={[-2.85, 0, 1.15]}>
      <S m={M.sack} p={[0, 0.62, 0]} s={[0.72, 0.66, 0.66]} />
      <S m={M.flour} p={[0, 1.24, 0]} s={[0.5, 0.18, 0.46]} />
      <B m={M.bluePaint} p={[0, 0.66, 0.64]} s={[0.78, 0.42, 0.04]} /></group>
    <C m={M.steelPlain} p={[2.45, 3.4, -0.6]} s={[0.14, 4.4, 0.14]} />
    <C m={M.steelPlain} p={[1.55, 5.45, -0.6]} s={[0.14, 1.95, 0.14]} r={[0, 0, Math.PI / 2]} />
    <mesh geometry={torG} material={M.redPaint} position={[2.45, 4.3, -0.35]} scale={[0.26, 0.26, 0.5]} />
    <mesh geometry={cylG} material={M.water} position={[0.85, 4.15, -0.6]} scale={[0.06, 2.5, 0.06]} />
    {Array.from({length: 36}, (_, i) => {
      const k = (t * 0.17 + i / 36) % 1;
      return <S key={i} m={M.flour} p={[-1.7 + (i * 37 % 34) / 10, 4.7 - k * 2.0, -0.4 + (i * 53 % 13) / 10]} s={0.032 + (i % 3) * 0.012} />;
    })}
    <pointLight position={[0, 5.2, 3.0]} intensity={30} distance={12} color="#ffe2b0" />
  </group>;
};
const Rollers: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  const spin = t * 3.2;
  return <group position={[20, 0, 0]}>
    {[-1.85, 1.85].map((x) => <group key={x} position={[x, 0, 0]}>
      <B m={M.bluePaint} p={[0, 1.85, -0.75]} s={[0.42, 3.7, 0.42]} />
      <B m={M.bluePaint} p={[0, 1.85, 0.95]} s={[0.42, 3.7, 0.42]} />
      <B m={M.bluePaint} p={[0, 3.78, 0.1]} s={[0.46, 0.34, 2.15]} />
      <B m={M.iron} p={[0, 0.22, 0.1]} s={[0.7, 0.44, 2.3]} />
      <B m={M.hazard} p={[0, 0.24, 1.27]} s={[0.72, 0.3, 0.04]} /></group>)}
    {[[2.95, spin], [1.62, -spin]].map(([y, sp], i) =>
      <group key={i} position={[0, y, 0.1]} rotation={[0, 0, sp]}>
        <mesh geometry={cylG} material={M.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.66, 2.5, 0.66]} castShadow receiveShadow />
        {[-1.26, 1.26].map((z) => <mesh key={z} geometry={torG} material={M.steelDark}
          position={[0, 0, z]} scale={[0.67, 0.67, 0.55]} />)}
        {[0, 1, 2, 3, 4, 5].map((j) => <B key={j} m={M.steelDark}
          p={[Math.cos(j * 1.047) * 0.64, Math.sin(j * 1.047) * 0.64, 1.28]} s={[0.13, 0.13, 0.06]} />)}
      </group>)}
    {[[2.95, spin], [1.62, -spin]].map(([y, sp], i) =>
      <group key={'g' + i} position={[1.85, y, 1.38]} rotation={[0, 0, sp]}>
        <mesh geometry={cylG} material={M.iron} rotation={[Math.PI / 2, 0, 0]} scale={[0.5, 0.2, 0.5]} castShadow />
        {Array.from({length: 12}, (_, j) => <B key={j} m={M.iron}
          p={[Math.cos(j * 0.524) * 0.56, Math.sin(j * 0.524) * 0.56, 0]} s={[0.15, 0.19, 0.2]} r={[0, 0, j * 0.524]} />)}
        <C m={M.steelPlain} p={[0, 0, 0.12]} s={[0.16, 0.1, 0.16]} r={[Math.PI / 2, 0, 0]} />
      </group>)}
    <S m={M.dough} p={[-0.5, 3.78 + Math.sin(t * 6) * 0.02, 0.1]} s={[1.18, 0.52, 0.98]} />
    <S m={M.flour} p={[-0.9, 4.22, 0.1]} s={[0.55, 0.16, 0.6]} />
    <B m={M.sheet} p={[0, 2.29, 0.1]} s={[2.6, 0.09, 1.9]} />
    <mesh geometry={planeG} material={M.sheet} position={[2.35, 1.72 + Math.sin(t * 7) * 0.015, 0.1]}
      rotation={[-Math.PI / 2, 0, -0.32]} scale={[2.4, 1.9, 1]} receiveShadow />
    {[-1.2, 0, 1.2].map((dx, i) => <BiscuitDisc key={i} pale p={[2.35 + dx * 0.55, 1.3, 0.1 + (i - 1) * 0.62]} s={0.52} />)}
    {/* dense animated bubbles */}
    {Array.from({length: 120}, (_, i) => {
      const x = -2.45 + (i * 73 % 490) / 100, z = -1.35 + (i * 41 % 270) / 100;
      const k = (t * (0.55 + (i % 5) * 0.16) + i / 120) % 1;
      return <S key={i} m={i % 4 ? M.bubble : M.foam} p={[x, 1.82 + k * 0.22, z]} s={0.024 + k * 0.045} />;
    })}
    <Steam t={t} p={[0, 2.4, 0]} n={13} big={1.65} />
    <mesh geometry={new THREE.ConeGeometry(2.9, 1.5, 4)} material={M.steel} position={[0, 5.35, 0]} rotation={[0, Math.PI / 4, 0]} scale={[1.05, 0.85, 0.7]} castShadow />
    <C m={M.steelPlain} p={[0, 6.3, 0]} s={[0.55, 2.2, 0.55]} />
    {[-2.55, 2.55].map((x) => <B key={x} m={M.iron} p={[x, 2.9, -1.35]} s={[0.22, 3.4, 0.22]} />)}
    <pointLight position={[0, 2.7, 2.2]} intensity={52} distance={11} color="#ffab4a" />
    <pointLight position={[-2.6, 3.4, 2.8]} intensity={22} distance={10} color="#ffd9a0" />
    <group position={[3.15, 0, 1.2]} rotation={[0, -0.4, 0]}>
      <B m={M.iron} p={[0, 0.85, 0]} s={[0.24, 1.7, 0.24]} />
      <B m={M.steelDark} p={[0, 1.95, 0]} s={[0.95, 0.85, 0.22]} />
      <S m={new THREE.MeshBasicMaterial({color: new THREE.Color(0.4, 2.2, 0.7)})} p={[-0.24, 2.12, 0.14]} s={0.075} />
      <S m={M.redPaint} p={[0.24, 2.12, 0.14]} s={0.09} />
      <B m={M.lampGlow} p={[0, 1.78, 0.13]} s={[0.6, 0.2, 0.03]} /></group>
  </group>;
};


// ---------- full-episode extra stations (25 Dec, roz 1 pure-3D) ----------
const Sign: React.FC<{text: string; p: V3; s?: number; r?: V3; bg?: string}> = ({text, p, s = 1, r, bg = '#123a5c'}) => {
  const tex = useMemo(() => canvasTex(512, 128, (g) => {
    g.fillStyle = bg; g.fillRect(0, 0, 512, 128);
    g.strokeStyle = '#ffd21f'; g.lineWidth = 8; g.strokeRect(8, 8, 496, 112);
    g.fillStyle = '#ffffff'; g.font = '900 52px Arial'; g.textAlign = 'center';
    g.fillText(text, 256, 84);
  }), [text, bg]);
  return <group position={p} rotation={r} scale={s}>
    <B m={mats().iron} p={[0, 0, -0.05]} s={[2.3, 0.62, 0.08]} />
    <mesh geometry={planeG} position={[0, 0, 0.01]} scale={[2.2, 0.55, 1]}>
      <meshBasicMaterial map={tex} /></mesh>
  </group>;
};
const Frame: React.FC<{w?: number; h?: number}> = ({w = 4.4, h = 4.6}) => {
  const M = mats();
  return <group>
    {[-w / 2, w / 2].map((x) => <group key={x} position={[x, 0, -0.9]}>
      <B m={M.bluePaint} p={[0, h / 2, 0]} s={[0.34, h, 0.34]} />
      <B m={M.iron} p={[0, 0.2, 0.35]} s={[0.66, 0.4, 1.5]} />
      <B m={M.hazard} p={[0, 0.22, 1.12]} s={[0.68, 0.28, 0.04]} /></group>)}
    <B m={M.bluePaint} p={[0, h + 0.12, -0.9]} s={[w + 0.5, 0.36, 0.44]} />
  </group>;
};
const Motor: React.FC<{p: V3}> = ({p}) => {
  const M = mats();
  return <group position={p}>
    <B m={M.redPaint} p={[0, 0, 0]} s={[1.35, 0.8, 0.95]} />
    {[-0.45, -0.22, 0, 0.22, 0.45].map((x) => <B key={x} m={M.iron} p={[x, 0, 0.5]} s={[0.08, 0.66, 0.05]} />)}
    <C m={M.steelDark} p={[0, 0, 0.58]} s={[0.3, 0.2, 0.3]} r={[Math.PI / 2, 0, 0]} />
  </group>;
};
const Sachet: React.FC<{p: V3; s?: number; r?: V3}> = ({p, s = 1, r}) => {
  const M = mats();
  return <group position={p} rotation={r} scale={s}>
    <B m={M.silver} p={[0, 0, 0]} s={[0.78, 0.58, 0.09]} />
    <B m={M.redPaint} p={[0, 0.14, 0.055]} s={[0.78, 0.2, 0.02]} />
    {[-0.27, 0.27].map((y) => <B key={y} m={M.steelDark} p={[0, y, 0]} s={[0.8, 0.07, 0.11]} />)}
    <S m={M.masala} p={[0, -0.08, 0.07]} s={[0.2, 0.12, 0.04]} />
  </group>;
};
const bowlGeo = new THREE.CylinderGeometry(1.05, 0.52, 0.62, 40, 1, true);
const Bowl: React.FC<{p: V3; s?: number; soupy?: boolean}> = ({p, s = 1, soupy = true}) => {
  const M = mats();
  return <group position={p} scale={s}>
    <mesh geometry={bowlGeo} material={M.ceramic} castShadow receiveShadow />
    <mesh geometry={torG} material={M.ceramicBlue} position={[0, 0.31, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.05, 1.05, 0.55]} />
    <C m={M.ceramicBlue} p={[0, -0.34, 0]} s={[0.5, 0.1, 0.5]} />
    {soupy && <mesh geometry={new THREE.CircleGeometry(0.98, 36)} material={M.soup}
      position={[0, 0.27, 0]} rotation={[-Math.PI / 2, 0, 0]} />}
    {[0, 1, 2, 3, 4].map((row) =>
      <mesh key={row} geometry={strandGeo} material={row % 2 ? M.strand : M.strandPale}
        position={[0, 0.34 + (row % 2) * 0.05, -0.42 + row * 0.21]} scale={[0.52, 0.6, 0.6]} castShadow />)}
    <S m={M.masala} p={[0.3, 0.44, 0.1]} s={[0.22, 0.07, 0.2]} />
  </group>;
};

const Cutter: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const spin = t * 4.2;
  return <group position={[40, 0, 0]}>
    <Frame w={4.6} h={4.4} /><Sign text="ROTARY CUTTER" p={[0, 4.95, -0.55]} s={1.05} />
    <Motor p={[0, 4.15, -0.9]} />
    <mesh geometry={planeG} material={M.sheet} position={[-1.9, 3.35, 0.1]} rotation={[-Math.PI / 2, 0, 0.3]} scale={[2.6, 1.9, 1]} receiveShadow />
    <group position={[0, 2.85, 0.1]} rotation={[0, 0, spin]}>
      <mesh geometry={cylG} material={M.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.72, 2.3, 0.72]} castShadow receiveShadow />
      {Array.from({length: 16}, (_, j) => <B key={j} m={M.steelPlain}
        p={[Math.cos(j * 0.393) * 0.76, Math.sin(j * 0.393) * 0.76, 0]} s={[0.16, 0.1, 2.32]} r={[0, 0, j * 0.393]} />)}
    </group>
    <group position={[0, 1.78, 0.1]} rotation={[0, 0, -spin]}>
      <mesh geometry={cylG} material={M.steelDark} rotation={[Math.PI / 2, 0, 0]} scale={[0.42, 2.3, 0.42]} castShadow />
      {Array.from({length: 12}, (_, j) => <B key={j} m={M.iron}
        p={[Math.cos(j * 0.524) * 0.46, Math.sin(j * 0.524) * 0.46, 0]} s={[0.13, 0.13, 2.32]} r={[0, 0, j * 0.524]} />)}
    </group>
    {[-1.15, -0.38, 0.38, 1.15].map((dx, i) => {
      const fall = (t * 0.7 + i * 0.25) % 1;
      return <BiscuitDisc key={i} pale p={[0.7 + dx * 0.8, 2.0 - fall * 0.62, -0.35 + (i % 2) * 0.8]} s={0.58} r={[fall * 0.5, i, 0]} />;
    })}
    {[-1.5, -0.5, 0.5, 1.5].map((dx, i) => <BiscuitDisc key={'row' + i} pale p={[dx, 1.3, 0.55]} s={0.55} />)}
    <Gauge p={[-2.3, 3.3, 0.55]} s={1.0} r={[0, 0.4, 0]} />
    <C m={M.steelPlain} p={[2.45, 2.6, -0.9]} s={[0.13, 4.4, 0.13]} />
    <mesh geometry={torG} material={M.redPaint} position={[2.45, 3.6, -0.62]} scale={[0.25, 0.25, 0.5]} />
  </group>;
};
const Wavy: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[50, 0, 0]}>
    <Frame w={5.0} h={3.9} /><Sign text="WAVY BELT" p={[0, 4.45, -0.55]} s={1.05} bg="#7a3c08" />
    {[[-1.7, 2.9], [0, 3.25], [1.7, 2.9]].map(([x, y], i) =>
      <group key={i} position={[x, y, -0.2]} rotation={[0, 0, t * (i % 2 ? -2.4 : 2.4)]}>
        <mesh geometry={cylG} material={M.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.52, 2.0, 0.52]} castShadow />
        {Array.from({length: 10}, (_, j) => <B key={j} m={M.steelDark}
          p={[Math.cos(j * 0.628) * 0.55, Math.sin(j * 0.628) * 0.55, 0]} s={[0.14, 0.14, 2.02]} r={[0, 0, j * 0.628]} />)}
      </group>)}
    {Array.from({length: 26}, (_, i) =>
      <mesh key={i} geometry={strandGeo} material={i % 3 ? M.strand : M.strandPale} castShadow
        position={[-0.4 + ((t * 0.55 + i * 0.17) % 1.1), 1.28 + (i % 5) * 0.075 + Math.sin(t * 5 + i) * 0.015, -0.78 + (i % 13) * 0.13]} />)}
    {Array.from({length: 10}, (_, i) =>
      <mesh key={'fg' + i} geometry={strandGeo} material={M.strandPale} castShadow
        position={[0.3 + ((t * 0.55 + i * 0.23) % 0.9), 1.62 + (i % 3) * 0.09, 0.95]} scale={[1.15, 1.1, 1.1]} />)}
    <Motor p={[2.75, 3.5, -0.9]} /><Gauge p={[-2.5, 2.7, 0.4]} s={0.95} r={[0, 0.4, 0]} />
  </group>;
};
const Steamer: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[60, 0, 0]}>
    <Sign text="STEAM" p={[0, 5.15, -0.4]} s={1.1} bg="#0e4d64" />
    <B m={M.steel} p={[0, 3.35, -0.55]} s={[5.2, 2.5, 2.6]} />
    <B m={M.iron} p={[0, 2.62, 0.78]} s={[4.3, 1.15, 0.12]} />
    <B m={M.iron} p={[0, 2.62, 0.85]} s={[3.9, 0.85, 0.04]} />
    {[2.38, 2.62, 2.86].map((y) => <B key={y} m={M.steelPlain} p={[0, y, 0.89]} s={[3.9, 0.07, 0.03]} />)}
    <B m={M.soup} p={[0, 2.24, 0.89]} s={[3.9, 0.12, 0.03]} />
    <B m={M.steelDark} p={[0, 4.72, -0.55]} s={[5.45, 0.28, 2.85]} />
    {[-2.45, 2.45].map((x) => <B key={x} m={M.bluePaint} p={[x, 1.05, -0.4]} s={[0.4, 2.1, 0.4]} />)}
    <B m={M.hazard} p={[0, 1.42, 0.82]} s={[4.35, 0.3, 0.05]} />
    {Array.from({length: 14}, (_, i) =>
      <mesh key={i} geometry={strandGeo} material={i % 2 ? M.strandPale : M.strand} castShadow
        position={[-0.5 + ((t * 0.55 + i * 0.19) % 1.0), 1.45 + (i % 4) * 0.1, 0.35 + (i % 7) * 0.12]} />)}
    <Steam t={t} p={[-1.4, 2.7, 1.35]} n={13} big={1.7} />
    <Steam t={t + 0.7} p={[1.3, 2.7, 1.35]} n={13} big={1.7} />
    <C m={M.steelPlain} p={[-2.1, 5.6, -0.8]} s={[0.34, 2.0, 0.34]} />
    <C m={M.steelPlain} p={[2.1, 5.6, -0.8]} s={[0.34, 2.0, 0.34]} />
    <C m={M.redPaint} p={[0, 4.95, -0.8]} s={[0.13, 4.4, 0.13]} r={[0, 0, Math.PI / 2]} />
    <Gauge p={[2.05, 3.7, 0.85]} s={1.15} />
    <mesh geometry={torG} material={M.redPaint} position={[-2.05, 3.7, 0.85]} scale={[0.3, 0.3, 0.5]} />
  </group>;
};
const Mold: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const press = 3.15 + Math.sin(t * 2.6) * 0.42;
  return <group position={[70, 0, 0]}>
    <Frame w={4.6} h={4.7} /><Sign text="CAKE MOLD" p={[0, 5.25, -0.55]} s={1.05} />
    <Motor p={[0, 4.55, -0.9]} />
    {[-0.8, 0.8].map((x) => <C key={x} m={M.steelPlain} p={[x, 3.95, -0.2]} s={[0.11, 1.5, 0.11]} />)}
    <B m={M.steelDark} p={[0, press, -0.2]} s={[2.5, 0.42, 1.9]} />
    <B m={M.iron} p={[0, press - 0.3, -0.2]} s={[2.05, 0.2, 1.55]} />
    {[-1.05, 1.05].map((x) => <B key={x} m={M.hazard} p={[x, press, 0.77]} s={[0.4, 0.42, 0.04]} />)}
    {Array.from({length: 12}, (_, i) =>
      <mesh key={i} geometry={strandGeo} material={i % 2 ? M.strand : M.strandPale} castShadow
        position={[0, 1.34 + (i % 4) * 0.09, -0.5 + (i % 6) * 0.2]} scale={[0.62, 0.7, 0.7]} />)}
    <Cake p={[2.15, 1.38, 0.15]} s={0.95} r={[0, -0.25, 0]} />
    <Cake p={[-2.3, 1.38, -0.25]} s={0.9} r={[0, 0.3, 0]} />
    <Gauge p={[-2.3, 3.6, 0.45]} s={1.0} r={[0, 0.4, 0]} />
    <Steam t={t} p={[0, 1.85, 0.3]} n={7} big={0.9} />
  </group>;
};
const SachetStation: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const fan = t * 9;
  return <group position={[80, 0, 0]}>
    <Frame w={5.0} h={4.5} /><Sign text="TASTEMAKER" p={[0, 4.85, -0.55]} s={1.1} bg="#8f130b" />
    <group position={[-1.9, 3.6, -0.7]}>
      <mesh geometry={torG} material={M.steelDark} scale={[0.85, 0.85, 0.7]} />
      <group rotation={[0, 0, fan]}>{[0, 1, 2, 3].map((i) =>
        <B key={i} m={M.steelPlain} p={[Math.cos(i * 1.571) * 0.42, Math.sin(i * 1.571) * 0.42, 0]} s={[0.72, 0.3, 0.05]} r={[0, 0, i * 1.571 + 0.5]} />)}
      </group><C m={M.iron} p={[0, 0, 0.08]} s={[0.2, 0.16, 0.2]} r={[Math.PI / 2, 0, 0]} />
    </group>
    <mesh geometry={new THREE.ConeGeometry(1.05, 1.25, 4)} material={M.steel} position={[1.25, 4.15, -0.3]} rotation={[Math.PI, Math.PI / 4, 0]} castShadow />
    <B m={M.steelDark} p={[1.25, 3.35, -0.3]} s={[0.55, 0.75, 0.55]} />
    {Array.from({length: 5}, (_, i) => {
      const k = (t * 0.55 + i / 5) % 1;
      return <Sachet key={i} p={[1.25, 3.0 - k * 1.45, 0.25]} s={0.95} r={[k * 0.25, -0.15, k * 0.3]} />;
    })}
    <Cake p={[-0.65, 1.4, 0.2]} s={1.05} r={[0, -0.2, 0]} />
    <Sachet p={[0.75, 1.62, 0.45]} s={1.15} r={[-0.12, -0.1, 0.08]} />
    <Cake p={[2.45, 1.38, -0.3]} s={0.9} r={[0, 0.25, 0]} />
    <Sachet p={[-2.45, 1.58, 0.35]} s={1.0} r={[0, 0.3, -0.1]} />
    <Gauge p={[2.5, 3.7, 0.35]} s={0.95} r={[0, -0.35, 0]} />
  </group>;
};
const Seal: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const jaw = Math.abs(Math.sin(t * 2.2)) * 0.55;
  return <group position={[90, 0, 0]}>
    <Frame w={4.8} h={4.6} /><Sign text="SEAL" p={[0, 5.15, -0.55]} s={1.05} bg="#7a3c08" />
    <Motor p={[0, 4.5, -0.9]} />
    <B m={M.steelDark} p={[0, 3.35 - jaw, -0.1]} s={[2.3, 0.34, 0.75]} />
    <B m={M.redPaint} p={[0, 3.12 - jaw, -0.1]} s={[2.3, 0.14, 0.75]} />
    <B m={M.steelDark} p={[0, 1.32, -0.1]} s={[2.3, 0.3, 0.75]} />
    <Packet p={[0, 2.05, 0.05]} s={1.35} r={[0, -0.12, 0]} />
    <Packet p={[-2.5, 1.78, -0.3]} s={1.05} r={[0, 0.25, 0]} />
    <Packet p={[2.55, 1.78, -0.25]} s={1.05} r={[0, -0.3, 0]} />
    <Steam t={t} p={[0, 2.95, 0.3]} n={6} big={0.7} />
    <Gauge p={[-2.4, 3.8, 0.4]} s={1.0} r={[0, 0.4, 0]} />
    {[-1.5, 1.5].map((x) => <C key={x} m={M.steelPlain} p={[x, 2.5, -0.75]} s={[0.09, 2.6, 0.09]} />)}
  </group>;
};
const Safar: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[100, 0, 0]}>
    <Sign text="DUKAAN TAK" p={[0, 5.2, -1.6]} s={1.05} bg="#123a5c" />
    {[-2.6, 0, 2.6].map((x, i) => <group key={x} position={[x, 0, -2.6]}>
      <B m={M.wood} p={[0, 1.9, 0]} s={[2.3, 3.8, 0.35]} />
      {[0.85, 1.9, 2.95].map((y) => <group key={y}>
        <B m={M.wood} p={[0, y, 0.35]} s={[2.3, 0.12, 0.75]} />
        {[-0.7, 0, 0.7].map((dx) => <Packet key={dx} p={[dx, y + 0.48, 0.38]} s={0.62} r={[0, (i + dx) * 0.12, 0]} />)}
      </group>)}
    </group>)}
    <Packet p={[-0.9 + Math.sin(t * 0.8) * 0.25, 1.95, 0.35]} s={1.45} r={[0, -0.22, -0.03]} />
    <BiscuitDisc p={[1.55, 1.95, 0.3]} s={0.95} r={[1.1, -0.35, 0]} />
    <BiscuitDisc p={[1.55, 1.3, 0.55]} s={0.8} />
    <group position={[-2.9, 3.9, -0.6]}>
      <C m={M.iron} p={[0, 0, 0]} s={[0.72, 0.14, 0.72]} r={[Math.PI / 2, 0, 0]} />
      <mesh geometry={new THREE.CircleGeometry(0.66, 36)} material={M.gauge} position={[0, 0, 0.08]} />
    </group>
  </group>;
};
const Home: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const dip = Math.sin(t * 1.7) * 0.22;
  return <group position={[110, 0, 0]}>
    <B m={M.wood} p={[0, 1.02, 0.1]} s={[7.2, 0.18, 3.0]} />
    {[-2.4, 0, 2.4].map((x) => <group key={x} position={[x, 0, 0.1]}>
      <B m={M.bluePaint} p={[0, 0.46, 0]} s={[2.15, 0.92, 2.5]} />
      <B m={M.steelPlain} p={[0, 0.62, 1.28]} s={[0.7, 0.07, 0.05]} /></group>)}
    <B m={M.ceramic} p={[0, 3.1, -1.85]} s={[7.2, 4.2, 0.18]} />
    {[-2.2, 2.2].map((x) => <group key={x} position={[x, 3.7, -1.7]}>
      <B m={new THREE.MeshBasicMaterial({color: '#bfe3f2'})} p={[0, 0, 0]} s={[1.7, 1.9, 0.06]} />
      <B m={M.wood} p={[0, 0, 0.05]} s={[1.82, 0.1, 0.06]} /><B m={M.wood} p={[0, -0.95, 0.05]} s={[1.82, 0.1, 0.06]} />
      <B m={M.wood} p={[0, 0, 0.05]} s={[0.09, 1.95, 0.06]} /></group>)}
    <Sign text="GHAR PAR" p={[0, 4.95, -1.65]} s={1.0} bg="#7a3c08" />
    <B m={M.wood} p={[0, 3.05, -1.55]} s={[4.6, 0.12, 0.55]} />
    {[-1.8, -1.15, -0.5, 0.15, 0.8, 1.45].map((x, i) => <group key={'jar' + x} position={[x, 3.42, -1.55]}>
      <C m={i % 2 ? M.glass : M.ceramic} p={[0, 0, 0]} s={[0.24, 0.62, 0.24]} />
      <C m={i % 3 ? M.redPaint : M.yellowPaint} p={[0, 0.36, 0]} s={[0.26, 0.1, 0.26]} />
      <S m={i % 2 ? M.masala : M.flour} p={[0, -0.08, 0]} s={[0.19, 0.24, 0.19]} /></group>)}
    <group position={[-0.55, 1.11, 0.45]}>
      <C m={M.ceramic} p={[0, 0.06, 0]} s={[1.05, 0.1, 1.05]} />
      <mesh geometry={new THREE.CylinderGeometry(0.78, 0.55, 0.95, 36, 1, true)} material={M.ceramicBlue} position={[0, 0.58, 0]} castShadow />
      <mesh geometry={new THREE.CircleGeometry(0.74, 36)} material={std({color: '#a85c1a', roughness: 0.15, emissive: '#5a2c00', emissiveIntensity: 0.45})}
        position={[0, 1.0, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      <mesh geometry={torG} material={M.ceramicBlue} position={[0.88, 0.58, 0]} scale={[0.42, 0.42, 0.5]} castShadow />
      <BiscuitDisc p={[-0.35, 1.55 + dip, 0.1]} s={0.72} r={[1.15, -0.2, 0.25]} />
      <Steam t={t} p={[0, 1.35, 0]} n={8} big={0.9} />
    </group>
    <group position={[1.85, 1.11, 0.4]}>
      <C m={M.ceramic} p={[0, 0.07, 0]} s={[1.25, 0.12, 1.25]} />
      {[0, 1, 2].map((i) => <BiscuitDisc key={i} p={[(i - 1) * 0.35, 0.24 + i * 0.19, (i % 2) * 0.3 - 0.15]} s={0.78} r={[0, i * 0.7, 0]} />)}
    </group>
    <Packet p={[-2.05, 1.85, -0.45]} s={1.2} r={[0, 0.3, 0]} />
    <pointLight position={[0, 4.4, 3.2]} intensity={40} distance={13} color="#ffd9a0" />
  </group>;
};
const EndStation: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[120, 0, 0]}>
    <B m={M.wood} p={[0, 1.02, 0.1]} s={[7.0, 0.18, 3.0]} />
    {[-2.3, 0, 2.3].map((x) => <B key={x} m={M.bluePaint} p={[x, 0.46, 0.1]} s={[2.1, 0.92, 2.5]} />)}
    <BiscuitDisc p={[-0.95, 2.2, 0.2]} s={1.08} r={[1.12, -0.2 + Math.sin(t * 0.9) * 0.07, 0]} />
    <C m={M.ceramic} p={[-0.95, 1.18, 0.2]} s={[1.45, 0.1, 1.45]} />
    <Packet p={[0.75, 2.0, -0.35]} s={1.45} r={[0, -0.28, -0.03]} />
    <ChipsPacket p={[2.55, 1.95, 0.15]} s={1.25} r={[0, -0.35, 0.03]} />
    <group position={[-0.15, 1.11, 0.75]}>
      <mesh geometry={new THREE.CylinderGeometry(0.62, 0.45, 0.78, 32, 1, true)} material={M.ceramicBlue} position={[0, 0.45, 0]} castShadow />
      <mesh geometry={new THREE.CircleGeometry(0.58, 32)} material={std({color: '#a85c1a', roughness: 0.15})}
        position={[0, 0.8, 0]} rotation={[-Math.PI / 2, 0, 0]} />
      <Steam t={t} p={[0, 1.0, 0]} n={6} big={0.7} />
    </group>
    <Sign text="KAISE BANTA HAI?!" p={[0.25, 4.85, -1.2]} s={0.98} bg="#8f130b" />
    <pointLight position={[0, 4.2, 3.2]} intensity={38} distance={13} color="#ffd9a0" />
  </group>;
};


// ---------- biscuit stations ----------
const Docker: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const spin = t * 3.4;
  return <group position={[50, 0, 0]}>
    <Frame w={5.0} h={4.4} /><Sign text="DOCKER PINS" p={[0, 4.95, -0.55]} s={1.1} bg="#8f130b" />
    <Motor p={[2.75, 3.9, -0.9]} />
    <B m={M.sheet} p={[0, 1.22, 0.1]} s={[4.6, 0.09, 1.9]} />
    <group position={[0, 2.35, 0.1]} rotation={[0, 0, spin]}>
      <mesh geometry={cylG} material={M.steel} rotation={[Math.PI / 2, 0, 0]} scale={[0.78, 2.3, 0.78]} castShadow receiveShadow />
      {Array.from({length: 10}, (_, j) => Array.from({length: 6}, (_, k) =>
        <mesh key={j + '_' + k} geometry={new THREE.ConeGeometry(0.055, 0.34, 10)} material={M.steelPlain} castShadow
          position={[Math.cos(j * 0.628) * 0.92, Math.sin(j * 0.628) * 0.92, -0.9 + k * 0.36]}
          rotation={[0, 0, j * 0.628 - Math.PI / 2]} />))}
      {[-1.16, 1.16].map((z) => <mesh key={z} geometry={torG} material={M.redPaint} position={[0, 0, z]} scale={[0.8, 0.8, 0.6]} />)}
    </group>
    {[-1.7, -0.55, 0.6, 1.75].map((dx, i) => <BiscuitDisc key={i} pale p={[dx, 1.38, 0.1 + (i % 2) * 0.35]} s={0.62} />)}
    <Gauge p={[-2.5, 3.4, 0.45]} s={1.0} r={[0, 0.4, 0]} />
    <C m={M.steelPlain} p={[-2.6, 2.4, -0.9]} s={[0.13, 4.2, 0.13]} />
    <mesh geometry={torG} material={M.redPaint} position={[-2.6, 3.4, -0.62]} scale={[0.25, 0.25, 0.5]} />
    <pointLight position={[0, 4.4, 3.0]} intensity={34} distance={12} color="#ffe2b0" />
  </group>;
};
const Oven: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[60, 0, 0]}>
    <Sign text="OVEN" p={[0, 4.45, 0.42]} s={1.05} bg="#8f130b" />
    <B m={M.steel} p={[0, 3.2, -0.9]} s={[5.4, 3.0, 2.4]} />
    <B m={M.iron} p={[0, 2.35, 0.32]} s={[4.5, 1.7, 0.14]} />
    <B m={new THREE.MeshBasicMaterial({color: new THREE.Color(1.7, 0.6, 0.12)})} p={[0, 2.3, 0.4]} s={[4.15, 1.4, 0.05]} />
    {[-1.5, -0.5, 0.5, 1.5].map((dx, i) => <BiscuitDisc key={'in'+i} p={[dx, 2.28, 0.44]} s={0.52} r={[1.35, 0, 0]} />)}
    {[1.78, 2.78].map((y) => <B key={y} m={M.iron} p={[0, y, 0.46]} s={[4.15, 0.09, 0.04]} />)}
    <B m={M.steelDark} p={[0, 4.85, -0.9]} s={[5.65, 0.3, 2.65]} />
    {[-2.5, 2.5].map((x) => <B key={x} m={M.bluePaint} p={[x, 0.85, -0.5]} s={[0.42, 1.7, 0.42]} />)}
    <B m={M.hazard} p={[0, 1.32, 0.45]} s={[4.55, 0.3, 0.05]} />
    <C m={M.steelPlain} p={[-1.9, 5.9, -1.1]} s={[0.36, 2.0, 0.36]} />
    <C m={M.steelPlain} p={[1.9, 5.9, -1.1]} s={[0.36, 2.0, 0.36]} />
    <Gauge p={[2.15, 3.9, 0.4]} s={1.15} />
    <mesh geometry={torG} material={M.redPaint} position={[-2.15, 3.9, 0.4]} scale={[0.3, 0.3, 0.5]} />
    {[-1.6, -0.5, 0.6, 1.7].map((dx, i) => <BiscuitDisc key={i} p={[dx + Math.sin(t * 0.55 + i) * 0.08, 1.3, 0.75]} s={0.6} />)}
    <group position={[-1.85, 1.55, 1.05]}>
      <S m={M.biscuit} p={[0, 0, 0]} s={[0.62, 0.5, 0.62]} />
      <B m={M.choc} p={[0, 0.34, 0.42]} s={[0.5, 0.07, 0.1]} r={[0.4, 0, 0.3]} />
    </group>
    <Steam t={t} p={[1.2, 2.2, 1.0]} n={10} big={1.25} />
    <pointLight position={[0, 2.6, 2.4]} intensity={46} distance={11} color="#ff9a3a" />
  </group>;
};
const Vent: React.FC<{t: number}> = ({t}) => {
  const M = mats();
  return <group position={[70, 0, 0]}>
    <Frame w={5.0} h={4.3} /><Sign text="BHAAP OUT!" p={[0, 4.85, -0.55]} s={1.1} bg="#0e4d64" />
    <Motor p={[2.75, 3.8, -0.9]} />
    <BiscuitDisc p={[-0.7, 1.95, 0.35]} s={1.15} r={[0.95, -0.15, 0]} />
    <Steam t={t} p={[-0.7, 2.7, 0.95]} n={16} big={1.45} />
    <Steam t={t + 0.5} p={[0.2, 2.45, 0.95]} n={12} big={1.1} />
    {[-1.9, -0.95, 0.95, 1.9].map((dx, i) => <BiscuitDisc key={i} p={[dx, 1.3, 0.15 + (i % 2) * 0.5]} s={0.62} />)}
    <BiscuitDisc p={[1.65, 2.05, -0.25]} s={0.85} r={[1.05, 0.25, 0]} />
    <Gauge p={[-2.5, 3.5, 0.45]} s={1.0} r={[0, 0.4, 0]} />
    <C m={M.steelPlain} p={[2.6, 2.5, -0.9]} s={[0.13, 4.4, 0.13]} />
    <pointLight position={[0, 4.4, 3.0]} intensity={34} distance={12} color="#ffe2b0" />
  </group>;
};
const Cooling: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const fan = t * 9;
  return <group position={[80, 0, 0]}>
    <Frame w={5.0} h={4.5} /><Sign text="COOLING" p={[0, 4.9, -0.55]} s={1.1} bg="#0e4d64" />
    <group position={[-1.85, 3.45, -0.55]}>
      <mesh geometry={torG} material={M.steelDark} scale={[0.9, 0.9, 0.7]} />
      <group rotation={[0, 0, fan]}>{[0, 1, 2, 3].map((i) =>
        <B key={i} m={M.redPaint} p={[Math.cos(i * 1.571) * 0.45, Math.sin(i * 1.571) * 0.45, 0.07]} s={[0.82, 0.38, 0.05]} r={[0, 0, i * 1.571 + 0.5]} />)}
      </group><C m={M.iron} p={[0, 0, 0.08]} s={[0.2, 0.16, 0.2]} r={[Math.PI / 2, 0, 0]} />
    </group>
    {[-1.8, -0.9, 0, 0.9, 1.8].map((dx, i) => <BiscuitDisc key={i} p={[dx + Math.sin(t * 0.55 + i * 1.3) * 0.1, 1.3, 0.25]} s={0.6} />)}
    {[-1.35, -0.45, 0.45, 1.35].map((dx, i) => <BiscuitDisc key={'b' + i} p={[dx, 1.3, -0.55]} s={0.55} />)}
    <Steam t={t} p={[0.8, 1.75, 0.3]} n={6} big={0.7} />
    <Gauge p={[2.5, 3.7, 0.35]} s={0.95} r={[0, -0.35, 0]} />
    <Motor p={[2.75, 4.35, -0.9]} />
  </group>;
};
const Stack: React.FC<{t: number}> = ({t}) => {
  const M = mats(); const push = Math.sin(t * 2.4) * 0.35;
  return <group position={[84.5, 0, 0]}>
    <Frame w={4.2} h={4.5} /><Sign text="STACKING" p={[0, 4.9, -0.55]} s={1.0} bg="#7a3c08" />
    {Array.from({length: 7}, (_, i) => <BiscuitDisc key={i} p={[-0.55, 1.32 + i * 0.21, 0.2]} s={0.78} r={[0, i * 0.35, 0]} />)}
    {Array.from({length: 5}, (_, i) => <BiscuitDisc key={'s' + i} p={[1.15, 1.32 + i * 0.21, -0.15]} s={0.72} r={[0, i * 0.5, 0]} />)}
    <B m={M.steelDark} p={[-1.85 + push, 2.15, 0.2]} s={[0.28, 1.9, 1.5]} />
    <C m={M.steelPlain} p={[-2.15, 2.9, -0.6]} s={[0.09, 1.6, 0.09]} r={[0, 0, Math.PI / 2]} />
    <Packet p={[1.75, 1.72, 0.55]} s={0.95} r={[0, -0.3, 0]} />
    <Gauge p={[-2.05, 3.8, 0.4]} s={0.9} r={[0, 0.4, 0]} />
  </group>;
};

// ---------- camera ----------
type Key = [number, number, V3, V3, V3, V3];
const KEYS: Key[] = [
  [0, 2.552, [4.7, 4.35, 6.55], [3.9, 3.8, 5.05], [0, 1.8, 0.1], [0, 1.78, 0.1]],
  [2.552, 5.528, [-4, 3, 8], [-3, 2.6, 6.4], [0.4, 1.9, -0.2], [0.3, 1.85, -0.2]],
  [5.528, 8.877, [15.2, 3.65, 8.55], [14.1, 3.3, 6.95], [10, 2.1, 0], [10, 2.05, 0]],
  [8.877, 11.86, [25.2, 3.65, 8.55], [24.1, 3.3, 6.95], [20, 2.1, 0], [20, 2.05, 0]],
  [11.86, 15.386, [45.2, 3.65, 8.55], [44.1, 3.3, 6.95], [40, 2.1, 0], [40, 2.05, 0]],
  [15.386, 18.494, [55.0, 3.95, 7.7], [54.2, 3.6, 6.6], [50, 2.0, 0.1], [50, 1.95, 0.1]],
  [18.494, 21.562, [65.2, 3.65, 8.55], [64.1, 3.3, 6.95], [60, 2.1, 0], [60, 2.05, 0]],
  [21.562, 24.018, [64.7, 4.35, 6.55], [63.9, 3.8, 5.05], [58.6, 1.7, 0.1], [58.6, 1.68, 0.1]],
  [24.018, 26.381, [75.0, 3.95, 7.7], [74.2, 3.6, 6.6], [69.8, 2.05, 0.1], [69.8, 2.0, 0.1]],
  [26.381, 29.475, [75.2, 3.65, 8.55], [74.1, 3.3, 6.95], [70, 2.1, 0], [70, 2.05, 0]],
  [29.475, 32.555, [85.2, 3.65, 8.55], [84.1, 3.3, 6.95], [80, 2.1, 0], [80, 2.05, 0]],
  [32.555, 35.965, [84.4, 3.9, 7.3], [83.7, 3.6, 6.3], [79.4, 2.0, 0], [79.4, 1.95, 0]],
  [35.965, 39.189, [89.7, 3.65, 8.55], [88.6, 3.3, 6.95], [84.5, 2.1, 0], [84.5, 2.05, 0]],
  [39.189, 40.6, [95.0, 3.75, 8.1], [94.3, 3.45, 7.1], [90, 2.2, 0], [90, 2.15, 0]],
  [40.6, 42.055, [94.8, 3.8, 9.8], [95.9, 3.5, 8.2], [100, 2.5, -0.2], [100, 2.45, -0.2]],
  [42.055, 44.61, [115.2, 3.65, 8.55], [114.1, 3.3, 6.95], [110, 2.1, 0], [110, 2.05, 0]],
  [44.61, 47.801, [124.7, 4.35, 6.55], [123.9, 3.8, 5.05], [118.6, 2.1, 0.1], [118.6, 2.08, 0.1]],
  [47.801, 50.521, [104.8, 3.8, 9.8], [105.9, 3.5, 8.2], [110, 2.5, -0.2], [110, 2.45, -0.2]],
  [50.521, 52.988, [125.2, 3.65, 8.55], [124.1, 3.3, 6.95], [120, 2.1, 0], [120, 2.05, 0]],
  [52.988, 55.86, [124.7, 4.35, 6.55], [123.9, 3.8, 5.05], [121.6, 2.0, 0.1], [121.6, 1.98, 0.1]],
  [55.86, 58.04, [115.2, 3.85, 9.6], [116.2, 3.55, 8.3], [119.9, 2.35, 0], [119.9, 2.3, 0]],
];
const smooth = (k: number) => k * k * (3 - 2 * k);
const Rig: React.FC<{t: number}> = ({t}) => {
  const {camera, scene, gl} = useThree();
  useMemo(() => {
    const pm = new THREE.PMREMGenerator(gl);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    gl.toneMapping = THREE.ACESFilmicToneMapping; gl.toneMappingExposure = 1.0;
  }, []);
  const key = KEYS.find((k) => t >= k[0] && t < k[1]) ?? KEYS[KEYS.length - 1];
  const raw = Math.min(1, Math.max(0, (t - key[0]) / (key[1] - key[0])));
  // smooth push with slight overshoot settle
  const k = smooth(raw) + Math.sin(raw * Math.PI) * 0.045 * (1 - raw);
  const lerp = (a: V3, b: V3): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const p = lerp(key[2], key[3]), l = lerp(key[4], key[5]);
  camera.position.set(p[0] + Math.sin(t * 0.9) * 0.05, p[1] + Math.sin(t * 1.25) * 0.035, p[2]);
  camera.lookAt(l[0], l[1], l[2]);
  (camera as THREE.PerspectiveCamera).fov = 42;
  camera.updateProjectionMatrix();
  return null;
};
const Lights: React.FC<{t: number}> = ({t}) => {
  const key = KEYS.find((k) => t >= k[0] && t < k[1]) ?? KEYS[KEYS.length - 1];
  const cx = key[4][0];
  const target = useMemo(() => new THREE.Object3D(), []);
  target.position.set(cx, 1.2, 0);
  return <>
    <primitive object={target} />
    <hemisphereLight args={['#ffe8c8', '#2e3438', 0.42]} />
    <directionalLight position={[cx + 6, 11, 7]} target={target} intensity={2.7} color="#ffe7c2" castShadow
      shadow-mapSize={[2048, 2048]} shadow-camera-left={-8} shadow-camera-right={8}
      shadow-camera-top={8} shadow-camera-bottom={-8} shadow-camera-near={2} shadow-camera-far={34}
      shadow-bias={-0.0004} shadow-normalBias={0.03} />
    <directionalLight position={[cx - 7, 5, -4]} intensity={0.85} color="#a8cdea" />
    <pointLight position={[cx, 6.6, 2.5]} intensity={54} distance={20} color="#ffdfae" />
  </>;
};

const KEYWORDS = new Set(['biscuit','chhed','design','factory','jugaad','maida','cheeni','dough','rollers','sheet','rotary','cutter','gol','pins','oven','bhaap','phula','chhedon','phoolta','crisp','stack','packet','seal','dukaan','chai','dubo','shape','kamzori','perfect','baking','raaz','sookha','comment','dost','chips','hawa','shocking','subscribe']);
export const Pure3DBiscuit: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / 30;
  const word = WORDS.find((w) => t >= w[1] && t < w[2]);
  return <AbsoluteFill style={{backgroundColor: '#10151a'}}>
    <ThreeCanvas width={1080} height={1920} shadows gl={{antialias: true}} camera={{fov: 42, near: 0.1, far: 160}}>
      <color attach="background" args={['#1d262e']} />
      <fog attach="fog" args={['#1d262e', 30, 78]} />
      <Rig t={t} /><Lights t={t} />
      <Factory t={t} /><HookStation t={t} /><Mixer t={t} /><Rollers t={t} /><Cutter t={t} /><Docker t={t} /><Oven t={t} /><Vent t={t} /><Cooling t={t} /><Stack t={t} /><Seal t={t} /><Safar t={t} /><Home t={t} /><EndStation t={t} />
    </ThreeCanvas>
    {/* warm grade + vignette */}
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,176,66,0.10) 0%, transparent 32%, transparent 72%, rgba(20,10,0,0.20) 100%)', pointerEvents: 'none'}} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, transparent 54%, rgba(0,0,0,0.5) 100%)', pointerEvents: 'none'}} />
    {t < 2.552 && <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 66, color: '#ffd21f', letterSpacing: 0,
      textShadow: '0 4px 18px rgba(0,0,0,0.8), 0 2px 0 rgba(0,0,0,0.65)'}}>BISCUIT MEIN CHHED KYUN?!</div>}
    {t >= 21.562 && t < 24.018 && <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 76, color: '#ffd21f',
      textShadow: '0 4px 18px rgba(0,0,0,0.85)'}}>BHAAP PHULA DEGI!</div>}
    {t >= 47.801 && t < 50.521 && <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 84, color: '#ffd21f',
      textShadow: '0 4px 18px rgba(0,0,0,0.85)'}}>CHAI DIP YA SOOKHA?</div>}
    {t >= 52.988 && t < 55.86 && <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 72, color: '#ffd21f',
      textShadow: '0 4px 18px rgba(0,0,0,0.85)'}}>KAL: CHIPS MEIN HAWA?</div>}
    {t >= 44.61 && t < 47.801 && <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 84, color: '#ffd21f',
      textShadow: '0 4px 18px rgba(0,0,0,0.85)'}}>CHHED = RAAZ!</div>}
    {t >= 55.86 && <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center'}}>
      <span style={{fontFamily: "'Archivo Black', sans-serif", fontSize: 64, color: '#ffffff',
        backgroundColor: '#c1271b', borderRadius: 999, padding: '18px 54px',
        boxShadow: '0 8px 28px rgba(0,0,0,0.55)'}}>SUBSCRIBE</span></div>}
    {word && <div style={{position: 'absolute', bottom: 295, width: '100%', textAlign: 'center',
      fontFamily: "'Archivo Black', sans-serif", fontSize: 98, letterSpacing: 0.5,
      color: KEYWORDS.has(word[0].toLowerCase().replace(/[^a-z-]/g, '')) ? '#ffd21f' : '#ffffff',
      textShadow: '0 5px 20px rgba(0,0,0,0.9), 0 3px 0 rgba(0,0,0,0.75)'}}>{word[0]}</div>}
  </AbsoluteFill>;
};
export const PURE3DBISCUIT_FRAMES = 1741;
