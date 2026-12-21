// CAMERA - big face hook, character 50-60% of frame, travel on the word.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'CU sly grin, dolly on Tower, arc on bech', keys: [
    K(R.hook, 'preacher', 'CU', 18, 3, 40, {push: 1.06, track: 6, sy: -0.04}),
    K(t('hook', 'Tower'), 'preacher', 'MCU', 12, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.04, track: 6}),
    K(t('hook', 'bech'), 'preacher', 'MS', -16, 4, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 6})]},
  {name: 'deal', why: 'MCU money handover, pullpush on 70,000', keys: [
    K(R.deal, 'shopper2', 'MCU', 16, 3, 42, {push: 1.04, track: 7}),
    K(t('deal', '70,000'), 'preacher', 'MCU', -12, 3, 40, {move: 'pullpush', bump: 0.18, lead: 0.15, dur: 0.9, track: 7}),
    K(t('deal', 'diye'), 'preacher', 'CU', 8, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7})]},
  {name: 'lie', why: 'MS point at tower, arc on scrap', keys: [
    K(R.lie, 'preacher', 'MCU', 18, 3, 42, {push: 1.04, track: 7}),
    K(t('lie', 'scrap'), 'preacher', 'MS', -18, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 7})]},
  {name: 'shame', why: 'CU slump on police/sharm', keys: [
    K(R.shame, 'shopper2', 'MCU', 14, 3, 40, {push: 1.04, track: 8}),
    K(t('shame', 'sharm'), 'shopper2', 'CU', -8, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.7, track: 8})]},
  {name: 'tease', why: 'MS return walk, arc on dobara', keys: [
    K(R.tease, 'preacher', 'MS', 16, 4, 42, {push: 1.04, track: 6}),
    K(t('tease', 'dobara'), 'preacher', 'MCU', -14, 3, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
];
export const KICKS: Kick[] = [{t: t('hook', 'bech'), a: 0.7, z: 0.012}, {t: t('deal', 'diye'), a: 0.55, z: 0.01}, {t: t('shame', 'police'), a: 0.8, z: 0.014}];   // impact shake on story beats
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
