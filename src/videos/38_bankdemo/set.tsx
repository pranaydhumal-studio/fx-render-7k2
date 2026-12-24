// SET - PlotVote bank demo: physical bank+ATM set (engine kit bank/bank)
// at z=10.2; Milo + guard on sidewalk z~11.5 in front of ATM.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {BankSet} from '../../engine/kits/bank/bank';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f}) => (
  <group position={[0, 0, 10.2]}>
    <BankSet f={f} />
  </group>
);
export const SetAfter: React.FC<P> = () => null;
