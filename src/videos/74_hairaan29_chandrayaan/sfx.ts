import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.303, 'whoosh', 'entry hook', 0.3),
  cue(9.733, 'pop', 'reveal', 0.3),
  cue(24.574, 'chime_up', 'third reveal', 0.3),
  cue(33.591, 'buzz_wrong', 'reveal', 0.3),
  cue(39.562, 'coins', 'party', 0.3),
];
