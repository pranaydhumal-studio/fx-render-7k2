import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.667, 'whoosh', 'entry hook', 0.3),
  cue(7.094, 'pop', 'reveal', 0.3),
  cue(19.011, 'chime_up', 'third reveal', 0.3),
  cue(27.177, 'buzz_wrong', 'reveal', 0.3),
  cue(32.15, 'coins', 'party', 0.3),
];
