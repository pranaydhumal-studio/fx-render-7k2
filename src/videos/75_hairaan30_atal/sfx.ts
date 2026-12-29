import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.867, 'whoosh', 'entry hook', 0.3),
  cue(8.499, 'pop', 'reveal', 0.3),
  cue(23.396, 'chime_up', 'third reveal', 0.3),
  cue(32.801, 'buzz_wrong', 'reveal', 0.3),
  cue(38.968, 'coins', 'party', 0.3),
];
