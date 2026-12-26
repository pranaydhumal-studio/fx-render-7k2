import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.405, 'whoosh', 'entry hook', 0.3),
  cue(6.951, 'pop', 'reveal', 0.3),
  cue(19.996, 'chime_up', 'third reveal', 0.3),
  cue(28.546, 'buzz_wrong', 'reveal', 0.3),
  cue(33.724, 'coins', 'party', 0.3),
];
