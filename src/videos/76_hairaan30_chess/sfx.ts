import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.427, 'whoosh', 'entry hook', 0.3),
  cue(7.905, 'pop', 'reveal', 0.3),
  cue(20.74, 'chime_up', 'third reveal', 0.3),
  cue(29.215, 'buzz_wrong', 'reveal', 0.3),
  cue(35.192, 'coins', 'party', 0.3),
];
