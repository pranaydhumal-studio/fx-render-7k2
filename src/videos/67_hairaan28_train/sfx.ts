import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.112, 'whoosh', 'entry hook', 0.3),
  cue(6.682, 'pop', 'reveal', 0.3),
  cue(19.899, 'chime_up', 'third reveal', 0.3),
  cue(27.001, 'buzz_wrong', 'reveal', 0.3),
  cue(32.383, 'coins', 'party', 0.3),
];
