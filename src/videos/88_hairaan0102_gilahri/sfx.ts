import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.991, 'whoosh', 'entry hook', 0.3),
  cue(8.715, 'pop', 'reveal', 0.3),
  cue(22.121, 'chime_up', 'third reveal', 0.3),
  cue(31.085, 'buzz_wrong', 'reveal', 0.3),
  cue(36.613, 'coins', 'party', 0.3),
];
