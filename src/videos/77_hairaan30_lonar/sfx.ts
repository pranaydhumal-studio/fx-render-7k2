import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.624, 'whoosh', 'entry hook', 0.3),
  cue(8.506, 'pop', 'reveal', 0.3),
  cue(24.541, 'chime_up', 'third reveal', 0.3),
  cue(34.069, 'buzz_wrong', 'reveal', 0.3),
  cue(39.832, 'coins', 'party', 0.3),
];
