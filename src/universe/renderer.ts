import type { WebGLRenderer } from 'three';

type UniverseRenderer = Pick<
  WebGLRenderer,
  'render' | 'setSize' | 'setPixelRatio' | 'getPixelRatio' | 'getDrawingBufferSize'
> & {
  capabilities: Pick<WebGLRenderer['capabilities'], 'maxTextureSize' | 'getMaxAnisotropy'>;
  info: { render: Pick<WebGLRenderer['info']['render'], 'calls' | 'triangles'> };
};
export let spaceRenderer: UniverseRenderer | undefined;
export async function prepareSpace(canvas: HTMLCanvasElement) {
  // @ts-expect-error Native WebGPU renderer implemented as an ES module.
  const { createSpaceRenderer } = await import('../universe-gpu/space-renderer.js');
  spaceRenderer = await createSpaceRenderer(canvas);
}
