import {type Sfx, cue} from '../../engine/audio/sfx_api';
export const SFX: Sfx[] = [
  cue(0.1, 'pop', 'hook', 0.3),
  cue(1.999, 'whoosh', 'entry hook', 0.3),
  cue(8.664, 'pop', 'reveal', 0.3),
  cue(22.479, 'chime_up', 'third reveal', 0.3),
  cue(31.338, 'buzz_wrong', 'reveal', 0.3),
  cue(37.271, 'coins', 'party', 0.3),
];
