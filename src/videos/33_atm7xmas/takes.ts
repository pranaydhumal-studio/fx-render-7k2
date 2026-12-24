// CAMERA - Ep4: shocked hook, Milo+guard two-shots, move/cut every 2-3s.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const t = T;
export const TAKES: Take[] = [
  {name: 'press', why: 'CU Milo presses, arc on guard', keys: [
    K(R.press, 'youngman', 'CU', 14, 3, 40, {push: 1.08, track: 6, sy: -0.04}),
    K(t('press', 'wish!'), 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.7, track: 6})]},
  {name: 'bill', why: 'MCU bounce, dolly on third', keys: [
    K(R.bill, 'youngman', 'MCU', -12, 3, 40, {push: 1.05, track: 6}),
    K(t('bill', 'paid."'), 'youngman', 'CU', 10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 6})]},
  {name: 'rent', why: 'MS proud to worried, dolly on Rent', keys: [
    K(R.rent, 'youngman', 'MS', 16, 4, 42, {push: 1.04, track: 7}),
    K(t('rent', 'Rent'), 'youngman', 'MCU', -12, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7})]},
  {name: 'stare', why: 'MS two-shot, arc on then', keys: [
    K(R.stare, 'youngman', 'MS', -16, 4, 42, {push: 1.04, track: 7}),
    K(t('stare', 'dark.'), 'cop', 'MCU', -12, 3, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 7})]},
  {name: 'ask', why: 'CU guard asks', keys: [
    K(R.ask, 'cop', 'MCU', -12, 3, 40, {push: 1.06, track: 7}),
    K(t('ask', 'pocket!"'), 'cop', 'CU', 8, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7})]},
  {name: 'heart', why: 'CU Milo freeze, dolly on Camera', keys: [
    K(R.heart, 'youngman', 'MCU', 12, 3, 40, {push: 1.05, track: 8}),
    K(t('heart', 'Camera'), 'youngman', 'CU', -10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 8})]},
  {name: 'watch', why: 'MCU Milo whisper, arc on Press', keys: [
    K(R.watch, 'youngman', 'MCU', -14, 3, 40, {push: 1.05, track: 7}),
    K(t('watch', 'gone!'), 'youngman', 'MS', 14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.7, track: 7})]},
  {name: 'guardpress', why: 'MS guard presses, dolly on pressed', keys: [
    K(R.guardpress, 'cop', 'MS', -16, 4, 42, {push: 1.04, track: 7}),
    K(t('guardpress', 'itself!'), 'cop', 'MCU', -10, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7})]},
  {name: 'whir', why: 'MCU both react, pullpush on Another', keys: [
    K(R.whir, 'youngman', 'MCU', 12, 3, 40, {push: 1.05, track: 6}),
    K(t('whir', 'receipt.'), 'cop', 'MCU', -12, 3, 40, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'guardmoney', why: 'CU guard with money, dolly on free', keys: [
    K(R.guardmoney, 'cop', 'MCU', -12, 3, 40, {push: 1.05, track: 6}),
    K(t('guardmoney', 'full!'), 'cop', 'CU', 10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 6})]},
  {name: 'look', why: 'MCU guard looks up, arc on Milo', keys: [
    K(R.look, 'cop', 'MCU', 12, 3, 40, {push: 1.05, track: 8}),
    K(t('look', 'receipt.'), 'youngman', 'MCU', -12, 3, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 8})]},
  {name: 'delete', why: 'CU Milo asks, slow push cliffhanger', keys: [
    K(R.delete, 'youngman', 'MCU', 10, 3, 40, {push: 1.07, track: 6}),
    K(t('delete', 'everything."'), 'youngman', 'CU', -8, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'pocket', why: 'CU guard pockets bill, dolly on pocketed', keys: [
    K(R.pocket, 'cop', 'MCU', -12, 3, 40, {push: 1.05, track: 6}),
    K(t('pocket', 'shaking.'), 'cop', 'CU', 10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 6})]},
  {name: 'whisper', why: 'MCU two-shot whisper, arc on talk', keys: [
    K(R.whisper, 'cop', 'MCU', 12, 3, 40, {push: 1.05, track: 7}),
    K(t('whisper', 'Tomorrow.'), 'youngman', 'MCU', -12, 3, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 7})]},
  {name: 'siren', why: 'MS both freeze, pullpush on siren', keys: [
    K(R.siren, 'youngman', 'MS', -14, 4, 42, {push: 1.04, track: 6}),
    K(t('siren', 'coming!'), 'cop', 'MCU', 12, 3, 40, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.8, track: 6})]},
  {name: 'saw', why: 'MCU Milo tally, dolly on everything', keys: [
    K(R.saw, 'youngman', 'MCU', 12, 3, 40, {push: 1.05, track: 8}),
    K(t('saw', 'left.'), 'youngman', 'CU', -10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.8, track: 8})]},
  {name: 'vote', why: 'MS two-shot end card hold, slow push', keys: [
    K(R.vote, 'youngman', 'MS', -10, 4, 44, {push: 1.06, track: 8})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
