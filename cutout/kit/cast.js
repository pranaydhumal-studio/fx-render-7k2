// LightEngine cast library (26 Dec 2026, Pranay: "8-10 characters ki library banao").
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
      beard: '#c3cedd', glasses: 'round', shoe: '#5a3a1e', turn: -0.35,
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

/** Lineup order for proof sheets: heroes first, then the new faces. */
export const CAST_ORDER = ['raju', 'chacha', 'milo', 'guard', 'rohan', 'officer', 'meera', 'dada', 'seth', 'sharma'];
