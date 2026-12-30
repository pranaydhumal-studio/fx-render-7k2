import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.538, 'whoosh', 'entry hook', 0.3),
  cue(7.783, 'pop', 'reveal', 0.3),
  cue(19.918, 'chime_up', 'third reveal', 0.3),
  cue(28.318, 'buzz_wrong', 'reveal', 0.3),
  cue(35.414, 'coins', 'party', 0.3),
];
