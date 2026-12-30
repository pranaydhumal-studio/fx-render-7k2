import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.451, 'whoosh', 'entry hook', 0.3),
  cue(8.368, 'pop', 'reveal', 0.3),
  cue(21.942, 'chime_up', 'third reveal', 0.3),
  cue(31.238, 'buzz_wrong', 'reveal', 0.3),
  cue(37.182, 'coins', 'party', 0.3),
];
