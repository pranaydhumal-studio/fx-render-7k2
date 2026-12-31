import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.322, 'whoosh', 'entry hook', 0.3),
  cue(8.304, 'pop', 'reveal', 0.3),
  cue(21.802, 'chime_up', 'third reveal', 0.3),
  cue(31.297, 'buzz_wrong', 'reveal', 0.3),
  cue(36.835, 'coins', 'party', 0.3),
];
