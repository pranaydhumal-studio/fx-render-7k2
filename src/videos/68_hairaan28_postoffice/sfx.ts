import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.773, 'whoosh', 'entry hook', 0.3),
  cue(10.351, 'pop', 'reveal', 0.3),
  cue(23.498, 'chime_up', 'third reveal', 0.3),
  cue(33.398, 'buzz_wrong', 'reveal', 0.3),
  cue(39.348, 'coins', 'party', 0.3),
];
