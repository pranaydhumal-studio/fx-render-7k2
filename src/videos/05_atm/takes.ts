// CAMERA - shocked-face hook, character 50-60% of frame, move/cut every 2-3s.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
const t = T;
export const TAKES: Take[] = [
  {name: 'hook', why: 'CU shocked Milo, dolly on $100, arc on Cancel', keys: [
    K(R.hook, 'youngman', 'CU', 14, 3, 40, {push: 1.08, track: 6, sy: -0.04}),
    K(t('hook', '$100'), 'youngman', 'MCU', -12, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, push: 1.05, track: 6}),
    K(t('hook', 'Cancel'), 'youngman', 'MS', 16, 4, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 6})]},
  {name: 'money', why: 'MCU grin to camera, pullpush on free', keys: [
    K(R.money, 'youngman', 'MCU', -14, 3, 40, {push: 1.05, track: 7}),
    K(t('money', 'free'), 'youngman', 'CU', 10, 3, 38, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.8, track: 7})]},
  {name: 'rent', why: 'MS slump, dolly on $900, arc on delivers', keys: [
    K(R.rent, 'youngman', 'MS', 16, 4, 42, {push: 1.04, track: 7}),
    K(t('rent', '$900,'), 'youngman', 'MCU', -12, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7}),
    K(t('rent', 'delivers'), 'youngman', 'MS', -18, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 7})]},
  {name: 'camera', why: 'CU freeze looking up, dolly on blinked', keys: [
    K(R.camera, 'youngman', 'MCU', 12, 3, 40, {push: 1.05, track: 8}),
    K(t('camera', 'blinked'), 'youngman', 'CU', -10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 8}),
    K(t('camera', 'stealing'), 'youngman', 'MCU', 14, 3, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 8})]},
  {name: 'choice', why: 'MS think, pullpush on flashed', keys: [
    K(R.choice, 'youngman', 'MS', -16, 4, 42, {push: 1.04, track: 7}),
    K(t('choice', 'flashed'), 'youngman', 'MCU', 12, 3, 40, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.8, track: 7})]},
  {name: 'vote', why: 'MCU vote card feel, dolly on A, arc on Your', keys: [
    K(R.vote, 'youngman', 'MCU', 10, 3, 40, {push: 1.04, track: 6}),
    K(t('vote', 'A,'), 'youngman', 'MS', -14, 4, 42, {move: 'dolly', lead: 0.15, dur: 0.7, track: 6}),
    K(t('vote', 'Your'), 'youngman', 'MCU', 8, 3, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 6})]},
  {name: 'again', why: 'CU press, pullpush on another, arc on laughed', keys: [
    K(R.again, 'youngman', 'CU', 14, 3, 40, {push: 1.08, track: 6, sy: -0.04}),
    K(t('again', 'another'), 'youngman', 'MCU', -12, 3, 40, {move: 'pullpush', bump: 0.18, lead: 0.15, dur: 0.8, track: 6}),
    K(t('again', 'laughed'), 'youngman', 'MS', 16, 4, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 6})]},
  {name: 'nine', why: 'MCU proud, dolly on covered', keys: [
    K(R.nine, 'youngman', 'MCU', -14, 3, 40, {push: 1.05, track: 7}),
    K(t('nine', 'covered'), 'youngman', 'CU', 10, 3, 38, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7})]},
  {name: 'guard', why: 'MCU shock, arc to guard on Hey', keys: [
    K(R.guard, 'youngman', 'MCU', 12, 3, 40, {push: 1.05, track: 8}),
    K(t('guard', 'guard'), 'youngman', 'MS', -16, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 8}),
    K(t('guard', 'Hey'), 'cop', 'MCU', -12, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, track: 8})]},
  {name: 'bike', why: 'MS Milo + bike side, dolly on closer', keys: [
    K(R.bike, 'youngman', 'MS', 16, 4, 42, {push: 1.04, track: 7}),
    K(t('bike', 'closer'), 'youngman', 'MCU', -12, 3, 40, {move: 'dolly', lead: 0.15, dur: 0.6, track: 7})]},
  {name: 'dilemma', why: 'MCU think, pullpush on buzzed', keys: [
    K(R.dilemma, 'youngman', 'MCU', -14, 3, 40, {push: 1.05, track: 7}),
    K(t('dilemma', 'buzzed'), 'youngman', 'CU', 10, 3, 38, {move: 'pullpush', bump: 0.16, lead: 0.15, dur: 0.8, track: 7})]},
  {name: 'vote2', why: 'MCU vote, dolly on A, arc on Your', keys: [
    K(R.vote2, 'youngman', 'MCU', 10, 3, 40, {push: 1.04, track: 6}),
    K(t('vote2', 'A,'), 'youngman', 'MS', -14, 4, 42, {move: 'dolly', lead: 0.15, dur: 0.7, track: 6}),
    K(t('vote2', 'Your'), 'youngman', 'MCU', 8, 3, 40, {move: 'arc', lead: 0.15, dur: 0.7, track: 6})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
