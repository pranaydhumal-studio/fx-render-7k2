import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.562, 'whoosh', 'entry hook', 0.3),
  cue(8.667, 'pop', 'reveal', 0.3),
  cue(21.787, 'chime_up', 'third reveal', 0.3),
  cue(31.124, 'buzz_wrong', 'reveal', 0.3),
  cue(36.558, 'coins', 'party', 0.3),
];
