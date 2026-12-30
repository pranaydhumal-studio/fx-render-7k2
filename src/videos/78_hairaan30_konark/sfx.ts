import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.211, 'whoosh', 'entry hook', 0.3),
  cue(7.186, 'pop', 'reveal', 0.3),
  cue(19.508, 'chime_up', 'third reveal', 0.3),
  cue(28.605, 'buzz_wrong', 'reveal', 0.3),
  cue(34.9, 'coins', 'party', 0.3),
];
