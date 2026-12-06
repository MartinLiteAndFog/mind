// A world's own 3D scenery (World.scene in worlds.ts): what the renderer gives it and what it has to offer.
import type * as THREE from 'three';
import type { Universe } from './model.ts';

export interface WorldScene { object: THREE.Object3D; update(P: Float32Array, V: Float32Array, dt: number, camera: THREE.PerspectiveCamera): void; dispose(): void; /** for performance checks */ stats?(): Record<string, number>; /** where the first view should look instead of the usual start: x y z distance */ view?: number[] }
export interface SceneCtx { u: Universe; size: Float32Array; uniforms: Record<string, THREE.IUniform>; /** 0 = nothing, 1 = blocker, 2 = bot is working */ state(i: number): number }
