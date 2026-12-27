import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.885, 'whoosh', 'entry hook', 0.3),
  cue(6.967, 'pop', 'reveal', 0.3),
  cue(18.05, 'chime_up', 'third reveal', 0.3),
  cue(26.262, 'buzz_wrong', 'reveal', 0.3),
  cue(31.39, 'coins', 'party', 0.3),
];
