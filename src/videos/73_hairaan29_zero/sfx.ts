import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.577, 'whoosh', 'entry hook', 0.3),
  cue(8.339, 'pop', 'reveal', 0.3),
  cue(23.897, 'chime_up', 'third reveal', 0.3),
  cue(33.172, 'buzz_wrong', 'reveal', 0.3),
  cue(39.52, 'coins', 'party', 0.3),
];
