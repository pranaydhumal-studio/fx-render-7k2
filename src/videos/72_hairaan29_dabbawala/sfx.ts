import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.814, 'whoosh', 'entry hook', 0.3),
  cue(8.738, 'pop', 'reveal', 0.3),
  cue(23.131, 'chime_up', 'third reveal', 0.3),
  cue(32.004, 'buzz_wrong', 'reveal', 0.3),
  cue(38.625, 'coins', 'party', 0.3),
];
