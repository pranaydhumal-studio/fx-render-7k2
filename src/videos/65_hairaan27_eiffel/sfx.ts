import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.758, 'whoosh', 'entry hook', 0.3),
  cue(6.941, 'pop', 'reveal', 0.3),
  cue(18.138, 'chime_up', 'third reveal', 0.3),
  cue(26.54, 'buzz_wrong', 'reveal', 0.3),
  cue(32.104, 'coins', 'party', 0.3),
];
