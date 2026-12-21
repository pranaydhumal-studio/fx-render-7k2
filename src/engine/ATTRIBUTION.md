# Attribution — ideas/thresholds adapted from open-source style engines (2026-12-21)

No third-party code or assets are copied into this engine; implementations are
ours. The concepts and measured thresholds below were adapted with thanks:

1. **WinkLore/ricksclips-style-shorts** (MIT License, Copyright (c) 2026 WinkLore)
   - Every-frame collision check idea -> `check/check_collision.ts` (COLLIDE gate)
   - Smooth-camera test thresholds (dead rest <= 13f, shake / zoom-jump / one-bell
     move) -> `tools/smooth_camera.py`
2. **thuann-vn/claude-3d-animated-shorts** (MIT License, Copyright (c) 2026 thuann-vn;
   its props are CC0 Kenney models)
   - Ready-made furniture/props library idea -> `kits/props/props.tsx`
     (our own procedural models, no Kenney assets used)
3. **NurMohammadDuari/ricksclips-animation-skill** (CC BY 4.0)
   - Quality-gate numbers compared in `check/GATE_NUMBERS.md`; adopted where
     stricter than ours (camera moving share, caption size band, first-face rule).

Style is learned, never copied: no character, story, script or shot from any
of these projects (or from the reference channel) is used.
