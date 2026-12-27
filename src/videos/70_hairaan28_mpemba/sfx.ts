import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.393, 'whoosh', 'entry hook', 0.3),
  cue(7.746, 'pop', 'reveal', 0.3),
  cue(20.577, 'chime_up', 'third reveal', 0.3),
  cue(28.257, 'buzz_wrong', 'reveal', 0.3),
  cue(33.255, 'coins', 'party', 0.3),
];
