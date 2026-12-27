// Cinematic engine params (28 Dec 2026, zero-token engine improver): a scene folder's params.json
// externalises every tunable number so tools/improver/engine_improver.py can tune the engine by
// editing JSON, never code. Scene usage:
//   import PARAMS from './params.json' with { type: 'json' };
//   import { setCineParams } from 'cutout'; setCineParams(PARAMS);
// Defaults = Series 2 demo V3 values (multipliers 1 = unchanged). Only cinematic worlds read the
// grade multipliers (core.js); other channels' LightVerse look is untouched.
export const CINE_PARAM_DEFAULTS = {
  exposureK: 1, saturationK: 1, contrastK: 1, bloomK: 1, warmK: 1, // grade (core.js, cinematic only)
  coneOpacityK: 1, coneIntensityK: 1, glowK: 1, ambK: 1, fogFarK: 1, // lighting (cine.js)
  textureRepeatK: 1, bumpK: 1, // textured sets (cineMat)
  dustK: 1, particleK: 1, // dust motes / sparks / sparkle counts
  cameraAmpK: 1, // cineShot yaw spread + drift + wobble
  headK: 1, limbK: 1, outlineK: 1, // StickRig proportions (reference: big head, thin long limbs, thick outline)
  dressing: 4, // foreground set-dressing pieces a scene's dress() should add
  exprTimeK: 1, // expression-switch timing multiplier (scene reads it)
  captionSize: 64, captionOutline: 7, captionPosY: 1330, // ASS captions (improver rewrites subs.ass)
  vignette: 0, loudnessDb: 0, // assembly (improver ffmpeg step)
};
export const CINE_PARAMS = { ...CINE_PARAM_DEFAULTS };
/** Merge a scene's params.json over defaults. Unknown keys ignored; non-finite values ignored. */
export function setCineParams(p = {}) {
  for (const k of Object.keys(CINE_PARAM_DEFAULTS)) {
    const v = Number(p[k]);
    if (Number.isFinite(v)) CINE_PARAMS[k] = v;
  }
  return CINE_PARAMS;
}
