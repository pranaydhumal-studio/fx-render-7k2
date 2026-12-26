import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const CAPS_SIZE = 118;
export const OVERLAY = {
  badge: "DAY 13/30 ?! HAIRAAN",
  hud: "DOPAHAR = NEW YEAR?!",
  voteAt: 37.554,
  vote: '+ FOLLOW KARO',
  bigFn: (t: number) => t < 2.2 ? {text: "DOPAHAR MEIN NEW YEAR?!", top: 250, size: 54, col: '#ffd21f', scale: 1, rot: -2} : null,
};
