// LOOK - gym interior daylight; DAY 1 banner + rep counter HUD (dynamic overlay).
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {shots: [] as string[], centre: [0, 11] as [number, number], pool: [0, 0, 11] as [number, number, number],
  lamp: [0, 2.3, 11] as [number, number, number], lampPt: [0, 2.25, 11] as [number, number, number], cool: [0, 2.2, 11] as [number, number, number], warm: [0, 2.7, 11] as [number, number, number]};
export const MOOD = (_f: number) => 0;
export const STORE_FX = false;
export const CAPS_UPPER = true;
export const CAPS_SIZE = 92;
const repAt = (t: number) => t < 4.9 ? 0 : t < 5.45 ? 1 : t < 6.0 ? 2 : 3;
export const OVERLAY = {
  badge: 'DAY 1',
  hudFn: (t: number) => `PUSH-UPS  ${repAt(t)}/10`,
  bigFn: (t: number) => {
    if (t < 1.6) return {text: 'DAY 1!', top: 300, size: 170, col: '#ffd21f', scale: 1 + 0.14 * Math.abs(Math.sin(t * 9)), rot: -2};
    if (t >= 4.56 && t < 6.4) { const n = repAt(t); return {text: `${Math.max(1, n)}!`, top: 290, size: 200, col: '#7CFC00', scale: 1.08, rot: 2}; }
    if (t >= 8.71) return {text: 'DAY 30?', top: 300, size: 160, col: '#ffd21f', scale: 1 + 0.05 * Math.sin((t - 8.71) * 10), rot: -2};
    return null;
  },
};
