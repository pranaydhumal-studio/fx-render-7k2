import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.547, 'whoosh', 'entry hook', 0.3),
  cue(7.748, 'pop', 'reveal', 0.3),
  cue(18.979, 'chime_up', 'third reveal', 0.3),
  cue(28.339, 'buzz_wrong', 'reveal', 0.3),
  cue(34.472, 'coins', 'party', 0.3),
];
