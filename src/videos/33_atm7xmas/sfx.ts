import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'press shock', 0.3),
  cue(2.4, 'coins', 'third bill', 0.3),
  cue(10.1, 'buzz_wrong', 'guard asks', 0.3),
  cue(19.8, 'coins', 'guard bill', 0.3),
  cue(26.3, 'pop', 'delete footage', 0.3),
  cue(28.7, 'paper', 'guard pockets bill', 0.3),
  cue(33.4, 'riser', 'siren wails', 0.3),
  cue(39.5, 'ding', 'vote card', 0.3),
];
