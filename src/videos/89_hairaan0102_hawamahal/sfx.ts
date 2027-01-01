import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(2.25, 'whoosh', 'entry hook', 0.3),
  cue(8.884, 'pop', 'reveal', 0.3),
  cue(21.544, 'chime_up', 'third reveal', 0.3),
  cue(29.516, 'buzz_wrong', 'reveal', 0.3),
  cue(35.186, 'coins', 'party', 0.3),
];
