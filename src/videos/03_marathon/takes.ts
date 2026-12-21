// CAMERA - one take per beat, travel on the word, MS/FS so characters fill 45-55% of frame height.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'MS side tracking so the red car body + spoked wheels read, dolly on "car", FS arc on "jeet"', keys: [
    K(R.hook, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sy: -0.10}),
    K(t('hook', 'car'), 'youngman', 'MS', 4, 3, 40, {move: 'dolly', lead: 0.2, dur: 0.7, push: 1.04, track: 6, sy: -0.10}),
    K(t('hook', 'jeet'), 'youngman', 'FS', -14, 4, 40, {move: 'arc', lead: 0.2, dur: 0.8, track: 6, sy: -0.06})]},
  {name: 'count', why: 'FS on the field, pull-push reveal on "sirf 14"', keys: [
    K(R.count, 'youngman', 'MCU', 18, 3, 42, {push: 1.04, track: 8}),
    K(t('count', 'sirf'), 'youngman', 'MCU', -14, 3, 42, {move: 'pullpush', bump: 0.18, lead: 0.15, dur: 0.9, track: 8}),
    K(t('count', 'finish'), 'youngman', 'CU', 8, 3, 38, {move: 'dolly', lead: 0.2, dur: 0.7, track: 8})]},
  {name: 'heat', why: 'MS tired runners, arc across faces on "dhool"', keys: [
    K(R.heat, 'youngman', 'MCU', 20, 3, 42, {push: 1.05, track: 8}),
    K(t('heat', 'dhool'), 'youngman', 'CU', -12, 3, 38, {move: 'arc', lead: 0.2, dur: 0.9, track: 8})]},
  {name: 'cramp', why: 'MS Lorz cramps, whip to car arrival, settle on wave', keys: [
    K(R.cramp, 'youngman', 'MS', 14, 3, 40, {push: 1.04, track: 8}),
    K(t('cramp', 'cramp'), 'youngman', 'MCU', 6, 3, 38, {move: 'dolly', lead: 0.12, dur: 0.5, track: 8}),
    K(t('cramp', 'seedha'), 'youngman', 'MS', -20, 4, 40, {move: 'arc', lead: 0.2, dur: 0.9, track: 6}),
    K(t('cramp', 'gaya'), 'youngman', 'FS', -8, 4, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.02, track: 6, sy: -0.04, sx: 0.10})]},
  {name: 'apple', why: 'MS Carvajal, dolly in as stomach turns on "kharab", arc on "nap"', keys: [
    K(R.apple, 'goldman', 'MS', 16, 5, 42, {push: 1.04, track: 6}),
    K(t('apple', 'kharab'), 'goldman', 'MCU', -8, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.6, track: 6}),
    K(t('apple', 'nap'), 'goldman', 'MS', -18, 6, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'hicks', why: 'MS Hicks with trainers, push on "zeher" for the chaos beat', keys: [
    K(R.hicks, 'man', 'MS', 18, 5, 44, {push: 1.04, track: 6}),
    K(t('hicks', 'zeher'), 'man', 'MCU', -10, 4, 36, {move: 'dolly', lead: 0.15, dur: 0.6, track: 6})]},
  {name: 'finish', why: 'FS Lorz crosses first, arc celebration on "jashn"', keys: [
    K(R.finish, 'youngman', 'FS', 16, 5, 42, {push: 1.04, track: 6}),
    K(t('finish', 'jashn'), 'youngman', 'MS', -16, 6, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'twist', why: 'MS Lorz celebrating, whip-feel dolly on "sach", settle slump on "disqualify"', keys: [
    K(R.twist, 'youngman', 'MS', 14, 5, 42, {push: 1.03, track: 6}),
    K(t('twist', 'sach'), 'youngman', 'MCU', -8, 4, 36, {move: 'dolly', lead: 0.12, dur: 0.5, track: 6}),
    K(t('twist', 'disqualify'), 'youngman', 'MS', -18, 6, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
