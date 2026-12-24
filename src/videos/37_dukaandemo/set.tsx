// SET - Dukaan physical set demo: real 3D kirana building (engine kit
// india/dukaan) at z=10.2; characters stand on pavement z~11.5 in front
// of the counter. No floating boards, no backdrop town.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {DukaanSet} from '../../engine/kits/india/dukaan';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f}) => (
  <group position={[0, 0, 10.2]}>
    <DukaanSet f={f} />
  </group>
);
export const SetAfter: React.FC<P> = () => null;
