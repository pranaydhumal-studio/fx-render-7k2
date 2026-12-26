// LightEngine cast library — 20 characters (26 Dec 2026; Pranay 16:41 IST: "20 characters banao aur use karo").
// Ready characters so every video does not repeat the same two faces. Usage in an episode scene.js:
//   import { Card, RAJU, MEERA } from 'cutout';
//   const r = w.addCard(new Card(RAJU, { pose: 'stand', expr: 'surprised', name: 'raju' })).at(x, y, z);
// CAST[key] carries the look (cfg), a Kokoro voice suggestion and where the character fits best.
// Channel hero characters (Rohan, Milo) keep their place; rotate side characters from this library.
// Head shapes (Pranay 26 Dec 2026: "Head ka shape same kuu rakha hai vo bhi change karo"): every
// character has a different skull silhouette via cfg.headShape (kit/card.js HEAD_SHAPES) — distinctness
// is silhouette first, colour second. Milo keeps the original round head (hero recognition).
// Voice = suggestion only: cast to age/gender/personality, natural prosody, NO pitch-shift, 90+ gate.
import { PALETTE } from './palette.js';

export const CAST = {
  // ---- existing six: outfit configs copied exactly from their episode scene.js files (channel
  // continuity); headShape added 26 Dec 2026 on Pranay's order so no two skulls match.
  // Sources: demos (Raju/Chacha), plotvote-part11 (Milo/Guard), agla-part9/10 (Rohan/Officer).
  raju: {
    name: 'Raju', voice: 'hm_psi', voiceNote: 'young Hinglish male, curious energy',
    bestFor: 'Hairaan/demo hero — sawaal poochhne wala ladka, fact reels ka main chehra',
    cfg: { id: 'raju', headShape: 'forehead', body: '#e86a17', pattern: ['vest', 'collar'], hat: 'cap', hatColor: '#ffd23f', hair: 'tuft', turn: 0.4 },
  },
  chacha: {
    name: 'Chacha', voice: 'hm_omega', voiceNote: 'older Hinglish male, samjhane wala andaaz',
    bestFor: 'Hairaan/demo explainer — jawab dene wala bada, Raju ka partner',
    cfg: { id: 'chacha', headShape: 'oval', body: '#2e7d5b', pattern: ['pinstripe', 'belt'], hat: 'cap', hatColor: '#37404a', hair: 'part', turn: -0.35 },
  },
  milo: {
    name: 'Milo', voice: 'am_puck', voiceNote: 'young English male, energetic (PlotVote locked)',
    bestFor: 'PlotVote hero — English story ka main character, fix rakho',
    cfg: { id: 'milo', headShape: 'round', body: PALETTE.outfitTeal, pattern: ['vest', 'collar'], hat: 'cap', hatColor: PALETTE.hatRed, hair: 'tuft', turn: 0.4 },
  },
  guard: {
    name: 'Guard', voice: 'am_onyx', voiceNote: 'deep older English male (PlotVote locked)',
    bestFor: 'PlotVote authority — guard/officer/boss type English scenes',
    cfg: { id: 'guard', headShape: 'wide', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#ffd23f', hat: 'cap', hatColor: '#16283a', hair: 'part', turn: -0.35 },
  },
  rohan: {
    name: 'Rohan', voice: 'hm_psi', voiceNote: 'young Hinglish male (Agla Series 1 hero voice family)',
    bestFor: 'Agla Episode hero — sheher me sangharsh wala ladka, fix rakho',
    cfg: { id: 'rohan', headShape: 'pointy', body: '#3f9a5c', pattern: ['collar'], hair: 'tuft', turn: 0.4 },
  },
  officer: {
    name: 'Officer', voice: 'hm_omega', voiceNote: 'older Hinglish male, sakht par sahi',
    bestFor: 'Agla/office scenes — officer, interviewer, manager type authority',
    cfg: { id: 'officer', headShape: 'square', body: '#34479a', pattern: ['pinstripe', 'tie', 'belt'], tie: '#e3262b', hair: 'part', turn: -0.35 },
  },
  // ---- four new faces (26 Dec 2026) using the cast extras in card.js:
  // hair 'bun'|'ponytail', pattern 'sari'|'kurta', hat 'pagdi', glasses, beard, mustache, bindi, earrings
  meera: {
    name: 'Meera', voice: 'hf_alpha', voiceNote: 'young Hindi female — nayi casting, sample-first gate lagega',
    bestFor: 'Ladki lead/partner — Hairaan facts, Agla nayi series, delivery/office scenes',
    cfg: {
      id: 'meera', headShape: 'egg', body: '#d81b74', pattern: ['sari'], sash: '#ffd23f', hair: 'bun', hairTie: '#e3262b',
      bindi: '#e3262b', earrings: '#ffd23f', shoe: '#7a1042', turn: 0.4,
    },
  },
  dada: {
    name: 'Dada ji', voice: 'hm_omega', voiceNote: 'older Hindi male, dheere aur pyaar se (pace slow, pitch-shift nahi)',
    bestFor: 'Buddha samjhane wala — purani baatein, gaon/ghar scenes, Back to 2010 side character',
    cfg: {
      id: 'dada', headShape: 'long', body: '#f0e2c4', pattern: ['kurta'], sash: '#b97a1e', hair: 'part', hairColor: '#e8edf3',
      beard: '#8fa3ba', glasses: 'round', shoe: '#5a3a1e', turn: -0.35,
    },
  },
  seth: {
    name: 'Seth ji', voice: 'hm_omega', voiceNote: 'older Hindi male, bhaari dukaanwala andaaz',
    bestFor: 'Dukaanwala — kirana/market/money scenes, Back to 2010 aur Agla ke bazaar wale hisse',
    cfg: {
      id: 'seth', headShape: 'pear', body: '#7a1f2b', pattern: ['kurta'], sash: '#ffd23f', hat: 'pagdi', hatColor: '#ff7a1a', hatColor2: '#ffd23f',
      mustache: '#1a1a1f', shoe: '#3a1414', turn: -0.35,
    },
  },
  sharma: {
    name: "Sharma Ma'am", voice: 'hf_beta', voiceNote: 'adult Hindi female, teacher wala saaf andaaz — sample-first gate lagega',
    bestFor: 'Teacher/aunty authority — school, office, mohalla scenes; samjhane ya daantne wali',
    cfg: {
      id: 'sharma', headShape: 'diamond', body: '#6a2fb8', pattern: ['sari'], sash: '#7fd3ff', hair: 'ponytail', hairTie: '#ffd23f',
      glasses: 'square', bindi: '#d81b74', earrings: '#e9f3ff', shoe: '#341457', turn: -0.35,
    },
  },

  // ---- 10 NEW faces -> 20 total (Pranay 26 Dec 2026 16:41 IST: "20 characters banao aur use karo
  // qko series to nahi follow ho rahi hai idr"). Hairaan has no series continuity, so cast ROTATES
  // from all 20; never same pair consecutive, lead rotates, cast logged per episode.
  priya: {
    name: 'Priya', voice: 'hf_alpha', voiceNote: 'young Hindi female, bright curious (strawberry cast, sample-first)',
    bestFor: 'College ladki lead — market/food/city facts, sawaal poochhne wali',
    cfg: { id: 'priya', headShape: 'heart', body: '#ff5d8f', pattern: ['collar', 'buttons'], hair: 'ponytail', hairTie: '#ffd23f', earrings: '#ffd23f', skin: '#c98a5a', shoe: '#7a1042', turn: 0.4 },
  },
  rohit: {
    name: 'Rohit', voice: 'hm_psi', voiceNote: 'young Hinglish male, dost-wala andaaz (strawberry cast)',
    bestFor: 'College ladka dost — entry karke tokne/react karne wala, facts partner',
    cfg: { id: 'rohit', headShape: 'angular', body: '#2f6fed', pattern: ['stripes', 'collar'], patternColor: 'rgba(255,255,255,0.85)', hair: 'curls', skin: '#a96b3f', shoe: '#16283a', turn: -0.35 },
  },
  vendor: {
    name: 'Vendor Bhaiya', voice: 'hm_omega', voiceNote: 'adult Hindi male, bazaar wala bhaari andaaz (strawberry cast)',
    bestFor: 'Thela/stall wala — market, khana, daam wale facts ki punchline',
    cfg: { id: 'vendor', headShape: 'barrel', body: '#8a5a2b', pattern: ['kurta'], sash: '#ffd23f', hair: 'part', mustache: '#1a1a1f', skin: '#8f5a33', shoe: '#3a2410', turn: -0.35 },
  },
  guddi: {
    name: 'Guddi', voice: 'hf_beta', voiceNote: 'young Hindi female, school-girl energy (sample-first, pitch-shift nahi)',
    bestFor: 'School girl — science/space/animal facts, masoom sawaal wali',
    cfg: { id: 'guddi', headShape: 'dome', body: '#3f7fbf', pattern: ['collar', 'tie'], tie: '#e3262b', hair: 'ponytail', hairTie: '#e3262b', skin: '#e0aa76', shoe: '#1a1a1f', turn: 0.4 },
  },
  auto: {
    name: 'Auto Bhaiya', voice: 'hm_omega', voiceNote: 'adult Hindi male, sheher ki sadak wala andaaz',
    bestFor: 'Auto driver — city/traffic/price facts, Mumbai-Delhi scenes',
    cfg: { id: 'auto', headShape: 'trapezoid', body: '#f2b705', pattern: ['collar', 'buttons'], hair: 'part', mustache: '#1a1a1f', skin: '#7d4f2c', shoe: '#3a2410', turn: -0.35 },
  },
  nurse: {
    name: 'Nurse Didi', voice: 'hf_alpha', voiceNote: 'adult Hindi female, shaant samjhane wali (sample-first)',
    bestFor: 'Nurse — body/health/science facts, hospital scenes',
    cfg: { id: 'nurse', headShape: 'shield', body: '#eef6f8', pattern: ['collar', 'buttons'], hair: 'bun', hairTie: '#2f9e8f', earrings: '#2f9e8f', skin: '#d99e6b', shoe: '#2f9e8f', turn: 0.4 },
  },
  kisan: {
    name: 'Kisan Tau', voice: 'hm_omega', voiceNote: 'older Hindi male, gaon wala dheera andaaz',
    bestFor: 'Farmer — fasal/mausam/gaon/price facts, kheton ke scenes',
    cfg: { id: 'kisan', headShape: 'wedge', body: '#7a9a3d', pattern: ['kurta'], sash: '#f0e2c4', hat: 'pagdi', pagdiStyle: 'kisan', hatColor: '#f0e2c4', hatColor2: '#7a9a3d', beard: '#a89f92', beardStyle: 'tau', beardStrand: 'rgba(70,60,50,0.35)', skin: '#8f5a33', shoe: '#3a2410', turn: -0.35 },
  },
  sardar: {
    name: 'Sardar Ji', voice: 'hm_omega', voiceNote: 'adult Hindi male, garam-joshi wala andaaz',
    bestFor: 'Sardar ji — dhaba/truck/Punjab/food facts, khule dil wala explainer',
    cfg: { id: 'sardar', headShape: 'teardrop', body: '#14666b', pattern: ['kurta'], sash: '#ffd23f', hat: 'pagdi', pagdiStyle: 'dastar', hatColor: '#7a2436', hatColor2: '#a83a4a', beard: '#17171c', beardStyle: 'full', skin: '#c98a5a', shoe: '#0d3a3e', turn: -0.35 },
  },
  chef: {
    name: 'Chef', voice: 'hm_psi', voiceNote: 'young Hinglish male, kitchen energy',
    bestFor: 'Chef — khana/factory/how-it-is-made facts, kitchen scenes',
    cfg: { id: 'chef', headShape: 'capsule', body: '#f4f6f8', pattern: ['collar', 'buttons'], hat: 'hardhat', hatColor: '#ffffff', hair: 'part', mustache: '#1a1a1f', skin: '#dda06b', shoe: '#1a1a1f', turn: 0.4 },
  },
  chotu: {
    name: 'Chotu', voice: 'hm_psi', voiceNote: 'young Hinglish, baccha-energy (sample-first, pitch-shift nahi)',
    bestFor: 'Astronaut-kid style chhota hero — space/science facts, bada sapna wala',
    cfg: { id: 'chotu', headShape: 'bulb', body: '#e8edf3', pattern: ['vest', 'collar', 'belt'], hat: 'cap', hatColor: '#e3262b', hair: 'tuft', skin: '#e8b07d', shoe: '#e3262b', turn: 0.4 },
  },
};

// Drop-in configs for scene.js: import { RAJU, MEERA } from 'cutout'; new Card(RAJU, {...})
export const RAJU = CAST.raju.cfg;
export const CHACHA = CAST.chacha.cfg;
export const MILO = CAST.milo.cfg;
export const GUARD = CAST.guard.cfg;
export const ROHAN = CAST.rohan.cfg;
export const OFFICER = CAST.officer.cfg;
export const MEERA = CAST.meera.cfg;
export const DADA = CAST.dada.cfg;
export const SETH = CAST.seth.cfg;
export const SHARMA = CAST.sharma.cfg;
export const PRIYA = CAST.priya.cfg;
export const ROHIT = CAST.rohit.cfg;
export const VENDOR = CAST.vendor.cfg;
export const GUDDI = CAST.guddi.cfg;
export const AUTO = CAST.auto.cfg;
export const NURSE = CAST.nurse.cfg;
export const KISAN = CAST.kisan.cfg;
export const SARDAR = CAST.sardar.cfg;
export const CHEF = CAST.chef.cfg;
export const CHOTU = CAST.chotu.cfg;

/** Lineup order for proof sheets: heroes first, then the new faces. */
export const CAST_ORDER = ['raju', 'chacha', 'milo', 'guard', 'rohan', 'officer', 'meera', 'dada', 'seth', 'sharma', 'priya', 'rohit', 'vendor', 'guddi', 'auto', 'nurse', 'kisan', 'sardar', 'chef', 'chotu'];
