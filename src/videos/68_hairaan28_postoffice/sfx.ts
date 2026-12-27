import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.055, 'whoosh', 'entry hook', 0.3),
  cue(8.2, 'pop', 'reveal', 0.3),
  cue(20.066, 'chime_up', 'third reveal', 0.3),
  cue(27.509, 'buzz_wrong', 'reveal', 0.3),
  cue(33.467, 'coins', 'party', 0.3),
];
