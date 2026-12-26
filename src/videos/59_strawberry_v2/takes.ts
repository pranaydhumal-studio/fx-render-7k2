import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {name: 's01hook', why: 'PROMPT.md shot list', keys: [K(R.s01hook, 'youngwoman', 'CU', 8, 3, 40, {push: 1.15, track: 6}), K(R.s01hook + 1.4, 'youngwoman', 'CU', -8, 4, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's02market', why: 'PROMPT.md shot list', keys: [K(R.s02market, ["youngman", "youngwoman"], 'MCU', -12, 4, 42, {push: 1.08, track: 6}), K(R.s02market + 1.4, ["youngman", "youngwoman"], 'MCU', 12, 5, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's03hookcam', why: 'PROMPT.md shot list', keys: [K(R.s03hookcam, 'youngman', 'CU', 10, 3, 40, {push: 1.18, track: 6}), K(R.s03hookcam + 1.4, 'youngman', 'CU', -10, 4, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's04react', why: 'PROMPT.md shot list', keys: [K(R.s04react, 'youngwoman', 'CU', -10, 4, 40, {push: 1.15, track: 6}), K(R.s04react + 1.4, 'youngwoman', 'CU', 10, 5, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's05lab', why: 'PROMPT.md shot list', keys: [K(R.s05lab, ["youngman", "youngwoman"], 'MCU', 12, 4, 42, {push: 1.05, track: 6}), K(R.s05lab + 1.4, ["youngman", "youngwoman"], 'MCU', -12, 5, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's06banana', why: 'PROMPT.md shot list', keys: [K(R.s06banana, ["youngman", "youngwoman"], 'MCU', -14, 5, 42, {push: 1.08, track: 6}), K(R.s06banana + 1.4, ["youngman", "youngwoman"], 'MCU', 14, 6, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's07pass', why: 'PROMPT.md shot list', keys: [K(R.s07pass, 'youngman', 'MS', 10, 3, 40, {push: 1.12, track: 6}), K(R.s07pass + 1.4, 'youngman', 'MS', -10, 4, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's08counter', why: 'PROMPT.md shot list', keys: [K(R.s08counter, 'youngwoman', 'MCU', -8, 4, 40, {push: 1.12, track: 6}), K(R.s08counter + 1.4, 'youngwoman', 'MCU', 8, 5, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's09fail', why: 'PROMPT.md shot list', keys: [K(R.s09fail, ["youngman", "youngwoman"], 'MCU', 12, 4, 42, {push: 1.06, track: 6}), K(R.s09fail + 1.4, ["youngman", "youngwoman"], 'MCU', -12, 5, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's10shock', why: 'PROMPT.md shot list', keys: [K(R.s10shock, 'youngwoman', 'CU', 8, 3, 40, {push: 1.18, track: 6}), K(R.s10shock + 1.4, 'youngwoman', 'CU', -8, 4, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's11giant', why: 'PROMPT.md shot list', keys: [K(R.s11giant, ["youngman", "youngwoman"], 'FS', 0, 6, 44, {push: 1.1, track: 6}), K(R.s11giant + 1.4, ["youngman", "youngwoman"], 'FS', 0, 7, 44, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's12tarazu', why: 'PROMPT.md shot list', keys: [K(R.s12tarazu, ["youngwoman", "man"], 'MCU', 14, 4, 42, {push: 1.06, track: 6}), K(R.s12tarazu + 1.4, ["youngwoman", "man"], 'MCU', -14, 5, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's13hasi', why: 'PROMPT.md shot list', keys: [K(R.s13hasi, 'youngwoman', 'MCU', -10, 3, 40, {push: 1.1, track: 6}), K(R.s13hasi + 1.4, 'youngwoman', 'MCU', 10, 4, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's14share', why: 'PROMPT.md shot list', keys: [K(R.s14share, 'youngman', 'MS', 10, 3, 40, {push: 1.1, track: 6}), K(R.s14share + 1.4, 'youngman', 'MS', -10, 4, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's15question', why: 'PROMPT.md shot list', keys: [K(R.s15question, 'youngwoman', 'MS', -12, 4, 40, {push: 1.08, track: 6}), K(R.s15question + 1.4, 'youngwoman', 'MS', 12, 5, 40, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
  {name: 's16cta', why: 'PROMPT.md shot list', keys: [K(R.s16cta, ["youngman", "youngwoman"], 'MCU', 0, 4, 42, {push: 1.05, track: 6}), K(R.s16cta + 1.4, ["youngman", "youngwoman"], 'MCU', 0, 5, 42, {move: 'arc', lead: 0.15, dur: 0.8, track: 6})]},
];
export const KICKS: Kick[] = [{t: R.s03hookcam, a: 0.7, z: 0.012}, {t: R.s11giant, a: 0.7, z: 0.012}];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
