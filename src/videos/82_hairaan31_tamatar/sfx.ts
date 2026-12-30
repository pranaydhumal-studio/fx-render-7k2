import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.582, 'whoosh', 'entry hook', 0.3),
  cue(7.577, 'pop', 'reveal', 0.3),
  cue(19.647, 'chime_up', 'third reveal', 0.3),
  cue(27.113, 'buzz_wrong', 'reveal', 0.3),
  cue(33.503, 'coins', 'party', 0.3),
];
