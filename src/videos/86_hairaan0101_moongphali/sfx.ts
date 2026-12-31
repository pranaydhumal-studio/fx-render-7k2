import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(2.049, 'whoosh', 'entry hook', 0.3),
  cue(9.013, 'pop', 'reveal', 0.3),
  cue(20.821, 'chime_up', 'third reveal', 0.3),
  cue(29.77, 'buzz_wrong', 'reveal', 0.3),
  cue(35.384, 'coins', 'party', 0.3),
];
