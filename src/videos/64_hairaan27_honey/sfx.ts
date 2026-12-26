import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.523, 'whoosh', 'entry hook', 0.3),
  cue(7.947, 'pop', 'reveal', 0.3),
  cue(17.917, 'chime_up', 'third reveal', 0.3),
  cue(25.744, 'buzz_wrong', 'reveal', 0.3),
  cue(31.556, 'coins', 'party', 0.3),
];
