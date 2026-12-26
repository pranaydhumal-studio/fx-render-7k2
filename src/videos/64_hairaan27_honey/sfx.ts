import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.56, 'whoosh', 'entry hook', 0.3),
  cue(7.777, 'pop', 'reveal', 0.3),
  cue(18.094, 'chime_up', 'third reveal', 0.3),
  cue(25.997, 'buzz_wrong', 'reveal', 0.3),
  cue(32.119, 'coins', 'party', 0.3),
];
