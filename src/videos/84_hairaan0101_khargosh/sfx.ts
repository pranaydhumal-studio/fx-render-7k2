import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.897, 'whoosh', 'entry hook', 0.3),
  cue(8.408, 'pop', 'reveal', 0.3),
  cue(21.123, 'chime_up', 'third reveal', 0.3),
  cue(30.429, 'buzz_wrong', 'reveal', 0.3),
  cue(36.188, 'coins', 'party', 0.3),
];
