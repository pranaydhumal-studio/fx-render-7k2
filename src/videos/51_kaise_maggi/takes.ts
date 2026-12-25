import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 'hook', why: 'factory station behind duo', keys: [K(R.hook, 'youngman', 'CU', 10, 3, 40, {push: 1.18, track: 6, sx: -0.18}), K(R.hook + 1.6, 'youngman', 'MCU', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'dough', why: 'factory station behind duo', keys: [K(R.dough, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.dough + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'rollers', why: 'factory station behind duo', keys: [K(R.rollers, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.rollers + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'cutter', why: 'factory station behind duo', keys: [K(R.cutter, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.cutter + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'waves', why: 'factory station behind duo', keys: [K(R.waves, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.waves + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'steam', why: 'factory station behind duo', keys: [K(R.steam, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.steam + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'cake', why: 'factory station behind duo', keys: [K(R.cake, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.cake + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'fryer', why: 'factory station behind duo', keys: [K(R.fryer, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.fryer + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'sachet', why: 'factory station behind duo', keys: [K(R.sachet, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.sachet + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'pack', why: 'factory station behind duo', keys: [K(R.pack, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.pack + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'tip', why: 'factory station behind duo', keys: [K(R.tip, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.tip + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
  {name: 'end', why: 'factory station behind duo', keys: [K(R.end, 'youngman', 'MS', 10, 3, 40, {push: 1.05, track: 6, sx: -0.18}), K(R.end + 1.6, 'youngman', 'MS', -14, 4, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6, sx: -0.18})]},
];
export const KICKS: Kick[] = [{t: R.fryer, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
