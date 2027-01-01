// Registers the video chosen by the VIDEO env var (render.command asks). Story = src/videos/<VIDEO>/.
import {Composition} from 'remotion';
import {Video, TOTAL} from './engine/render/Video';
import {Pure3D, PURE3D_FRAMES} from './pure3d/Pure3D';
import {Pure3DFull, PURE3DFULL_FRAMES} from './pure3d/Pure3DFull';
import {Pure3DBiscuit, PURE3DBISCUIT_FRAMES} from './pure3d/Pure3DBiscuit';
import {Pure3DChips, PURE3DCHIPS_FRAMES} from './pure3d/Pure3DChips';
import {Pure3DPopcorn, PURE3DPOPCORN_FRAMES} from './pure3d/Pure3DPopcorn';
import {Pure3DRealistic, PURE3DREAL_FRAMES} from './pure3d/Pure3DRealistic';
import {Pure3DChai, PURE3DCHAI_FRAMES} from './pure3d/Pure3DChai';
import {Pure3DNamkeen, PURE3DNAMKEEN_FRAMES} from './pure3d/Pure3DNamkeen';
import {BridgeShort, BRIDGE_FRAMES} from './videos/mromi-bridge/Bridge';
import {CricketTrial, CRICKET_FRAMES} from './videos/cricket-trial/Cricket';
export const Root = () => (<>
  <Composition id="Video" component={Video} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="Preview" component={Video} durationInFrames={TOTAL} fps={30} width={540} height={960} />
  <Composition id="VideoWide" component={Video} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
  <Composition id="PreviewWide" component={Video} durationInFrames={TOTAL} fps={30} width={960} height={540} />
  <Composition id="Pure3D" component={Pure3D} durationInFrames={PURE3D_FRAMES} fps={30} width={720} height={1280} />
  <Composition id="Pure3DFull" component={Pure3DFull} durationInFrames={PURE3DFULL_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pure3DBiscuit" component={Pure3DBiscuit} durationInFrames={PURE3DBISCUIT_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pure3DChips" component={Pure3DChips} durationInFrames={PURE3DCHIPS_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pure3DPopcorn" component={Pure3DPopcorn} durationInFrames={PURE3DPOPCORN_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pure3DChai" component={Pure3DChai} durationInFrames={PURE3DCHAI_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pure3DNamkeen" component={Pure3DNamkeen} durationInFrames={PURE3DNAMKEEN_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="Pure3DRealistic" component={Pure3DRealistic} durationInFrames={PURE3DREAL_FRAMES} fps={30} width={720} height={1280} />
  <Composition id="MromiBridge" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
  <Composition id="CricketTrial" component={CricketTrial} durationInFrames={CRICKET_FRAMES} fps={30} width={1080} height={1920} />
</>);
