// CAMERA - push-up hero big in frame, travel on numbers.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'MS push-up plank, DAY 1 banner, push in', keys: [
    K(R.hook, 'pos:0.25,0.4,11,1.0', 'FS', 22, 6, 40, {move: 'pullpush', bump: 0.22, lead: 0.05, dur: 0.75, push: 1.12, track: 5, sy: -0.05})]},
  {name: 'hook2', why: 'quick cut close arc on trembling plank', keys: [
    K(R.hook2, 'pos:0.4,0.4,11,0.72', 'MS', -20, 8, 38, {move: 'arc', lead: 0.02, dur: 0.38, push: 1.1, track: 5, sy: -0.05})]},
  {name: 'struggle', why: 'arc around trembling arms on kaanp', keys: [
    K(R.struggle, 'pos:0.25,0.4,11,0.92', 'FS', -16, 5, 40, {push: 1.05, track: 6, sy: -0.05}),
    K(t('struggle', 'kaanp'), 'pos:0.4,0.4,11,0.78', 'MS', 10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.7, push: 1.05, track: 6, sy: -0.05})]},
  {name: 'struggle2', why: 'cut: low arc, rack and bench in frame', keys: [
    K(R.struggle2, 'pos:0.2,0.4,11,1.05', 'FS', 20, 3, 40, {move: 'arc', lead: 0.02, dur: 0.7, push: 1.08, track: 6, sy: -0.05})]},
  {name: 'reps', why: 'counting reps, pullpush each number', keys: [
    K(R.reps, 'pos:0.25,0.4,11,0.92', 'FS', 18, 4, 40, {move: 'pullpush', bump: 0.14, lead: 0.1, dur: 0.8, track: 6, sy: -0.05}),
    K(t('reps', 'Teen...'), 'pos:0.4,0.4,11,0.78', 'MS', -12, 3, 38, {move: 'arc', lead: 0.1, dur: 0.6, track: 6, sy: -0.05})]},
  {name: 'form', why: 'low angle struggle, form bigad', keys: [
    K(R.form, 'pos:0.25,0.4,11,0.92', 'FS', -18, 2, 40, {push: 1.06, track: 7, sy: -0.02}),
    K(t('form', 'rukna'), 'pos:0.4,0.4,11,0.78', 'MS', 12, 4, 38, {move: 'dolly', lead: 0.12, dur: 0.6, push: 1.05, track: 7, sy: -0.05})]},
  {name: 'tease', why: 'pull back gym wide, Day 30 tease, flex payoff', keys: [
    K(R.tease, 'pos:0,0.55,11,1.05', 'WS', 10, 6, 42, {push: 1.04, track: 5, sy: 0}),
    K(t('tease', 'hoga?'), 'pos:0.25,0.4,11,0.92', 'FS', -8, 4, 40, {move: 'arc', lead: 0.12, dur: 0.7, track: 5, sy: 0})]},
];
export const KICKS: Kick[] = [{t: 0.05, a: 0.6, z: 0.01}, {t: t('reps', 'Teen...'), a: 0.5, z: 0.01}, {t: 9.2, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
