import {townSolids} from '../../engine/kits/downtown/townData';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...townSolids()];
export const LOGIC_SOLIDS: Box[] = townSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far car'));
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [{key: 'cramp2', kind: 'CROP', why: 'single transition frame f418 as Lorz sits into car; head top grazes frame edge for 1/30s'}];
