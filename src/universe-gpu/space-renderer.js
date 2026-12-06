// The same scene graph, uniforms, sorted instances and original shaders as WebGL.
// Only the graphics API changes. scripts/compile-space.ts produces the WGSL stages.
import layers from './compiled/layers.json';
import {
  BG_VERT,
  BODY_VERT,
  HAZE_VERT,
  DISC_VERT,
  DSTAR_VERT,
  DENSE_VERT,
  ORBIT_VERT,
  LINK_VERT,
} from '../universe/shaders.ts';
const stages = import.meta.glob('./compiled/*.wgsl', { eager: true, query: '?raw', import: 'default' });
const keys = new Map([
  [BG_VERT, 'sky'],
  [BODY_VERT, 'bodies'],
  [HAZE_VERT, 'clouds'],
  [DISC_VERT, 'disc'],
  [DSTAR_VERT, 'sparks'],
  [DENSE_VERT, 'dense'],
  [ORBIT_VERT, 'orbits'],
  [LINK_VERT, 'links'],
]);

export async function createSpaceRenderer(canvas) {
  const adapter = await navigator.gpu?.requestAdapter({ powerPreference: 'high-performance' });
  if (!adapter) throw new Error('Kein WebGPU-Adapter');
  const device = await adapter.requestDevice({
    requiredLimits: {
      maxInterStageShaderVariables: adapter.limits.maxInterStageShaderVariables,
      maxTextureDimension2D: adapter.limits.maxTextureDimension2D,
    },
  });
  const context = canvas.getContext('webgpu'),
    format = navigator.gpu.getPreferredCanvasFormat();
  const fallback = (reason) => {
    console.error('Weltall WebGPU:', reason);
    const url = new URL(location.href);
    url.searchParams.set('renderer', 'webgl');
    location.replace(url);
  };
  const programs = new Map();
  await Promise.all(
    Object.entries(layers).map(async ([name, spec]) => {
      const groups = [false, true]
        .map((instanced) =>
          spec.attrs.map((a, loc) => ({ ...a, loc })).filter((a) => a.name.startsWith('i') === instanced),
        )
        .filter((g) => g.length);
      const buffers = groups.map((group) => {
        let offset = 0;
        const attributes = group.map((a) => {
          const attr = {
            shaderLocation: a.loc,
            offset,
            format: a.size === 1 ? 'float32' : 'float32x' + a.size,
          };
          offset += a.size * 4;
          return attr;
        });
        return {
          stepMode: group[0].name.startsWith('i') ? 'instance' : 'vertex',
          arrayStride: offset,
          attributes,
        };
      });
      const module = (ext) =>
        device.createShaderModule({
          label: name + '.' + ext,
          code:
            'diagnostic(off, derivative_uniformity);\n' + stages['./compiled/' + name + '.' + ext + '.wgsl'],
        });
      const component = {
        operation: 'add',
        srcFactor: 'one',
        dstFactor: name === 'bodies' ? 'one-minus-src-alpha' : 'one',
      };
      const pipeline = await device.createRenderPipelineAsync({
        label: name,
        layout: 'auto',
        vertex: { module: module('vert'), buffers },
        fragment: {
          module: module('frag'),
          targets: [
            {
              format,
              blend: name === 'sky' ? undefined : { color: component, alpha: component },
            },
          ],
        },
        primitive: { topology: name === 'links' ? 'line-list' : 'triangle-list' },
        multisample: { count: 4 },
      });
      const values = new Float32Array(
        spec.uniforms.reduce((n, [, type]) => n + (type === 'mat4' ? 16 : 4), 0),
      );
      const uniform = device.createBuffer({
        size: values.byteLength,
        usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
      });
      programs.set(name, { pipeline, spec, groups, uniform, values, images: [] });
    }),
  );
  context.configure({ device, format, alphaMode: 'opaque' });
  device.lost.then((info) => fallback(info.message));
  device.addEventListener('uncapturederror', (event) => fallback(event.error.message));
  const sampler = device.createSampler({
    addressModeU: 'repeat',
    minFilter: 'linear',
    magFilter: 'linear',
    mipmapFilter: 'linear',
    maxAnisotropy: 8,
  });
  const images = new WeakMap(),
    geometries = new WeakMap();
  const black = device
    .createTexture({ size: [1, 1], format: 'rgba8unorm', usage: GPUTextureUsage.TEXTURE_BINDING })
    .createView();
  function textureView(texture) {
    const image = texture.image;
    if (!image?.naturalWidth) return black;
    if (images.has(image)) return images.get(image);
    const levels = Math.floor(Math.log2(Math.max(image.width, image.height))) + 1;
    const gpu = device.createTexture({
      size: [image.width, image.height],
      format: 'rgba8unorm',
      mipLevelCount: levels,
      usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
    });
    let source = image;
    for (let level = 0; level < levels; level++) {
      const width = Math.max(1, image.width >> level),
        height = Math.max(1, image.height >> level);
      if (level) {
        const next = new OffscreenCanvas(width, height);
        next.getContext('2d').drawImage(source, 0, 0, width, height);
        source = next;
      }
      device.queue.copyExternalImageToTexture({ source, flipY: true }, { texture: gpu, mipLevel: level }, [
        width,
        height,
      ]);
    }
    const view = gpu.createView();
    images.set(image, view);
    return view;
  }
  function geometryBuffers(geo, groups) {
    let cache = geometries.get(geo);
    if (!cache) {
      const buffers = groups.map((group) => {
        const attrs = group.map((a) => geo.getAttribute(a.name)),
          stride = attrs.reduce((n, a) => n + a.itemSize, 0);
        const data = new Float32Array(attrs[0].count * stride);
        const buffer = device.createBuffer({
          size: Math.max(4, data.byteLength),
          usage: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST,
        });
        return { attrs, data, stride, buffer, versions: attrs.map(() => -1) };
      });
      let index;
      if (geo.index) {
        const a = geo.index.array;
        index = device.createBuffer({
          size: (a.byteLength + 3) & ~3,
          usage: GPUBufferUsage.INDEX,
          mappedAtCreation: true,
        });
        new Uint8Array(index.getMappedRange()).set(new Uint8Array(a.buffer, a.byteOffset, a.byteLength));
        index.unmap();
      }
      cache = { buffers, index };
      geometries.set(geo, cache);
      geo.addEventListener('dispose', () => {
        buffers.forEach((b) => b.buffer.destroy());
        index?.destroy();
        geometries.delete(geo);
      });
    }
    for (const b of cache.buffers) {
      if (b.attrs.every((a, k) => a.version === b.versions[k])) continue;
      let offset = 0;
      for (const [k, a] of b.attrs.entries()) {
        if (a.version !== b.versions[k]) {
          if (a.itemSize === b.stride) b.data.set(a.array);
          else
            for (let j = 0; j < a.count; j++)
              for (let c = 0; c < a.itemSize; c++)
                b.data[j * b.stride + offset + c] = a.array[j * a.itemSize + c];
          b.versions[k] = a.version;
        }
        offset += a.itemSize;
      }
      device.queue.writeBuffer(b.buffer, 0, b.data);
    }
    return cache;
  }
  let ratio = 1,
    msaa;
  const stats = { triangles: 0, calls: 0 };
  return {
    capabilities: { maxTextureSize: device.limits.maxTextureDimension2D, getMaxAnisotropy: () => 8 },
    info: { render: stats },
    setPixelRatio: (r) => {
      ratio = r;
    },
    getPixelRatio: () => ratio,
    setSize(w, h) {
      canvas.width = Math.floor(w * ratio);
      canvas.height = Math.floor(h * ratio);
      msaa?.destroy();
      msaa = device.createTexture({
        size: [canvas.width, canvas.height],
        sampleCount: 4,
        format,
        usage: GPUTextureUsage.RENDER_ATTACHMENT,
      });
    },
    getDrawingBufferSize: (v) => v.set(canvas.width, canvas.height),
    render(scene, camera) {
      scene.updateMatrixWorld();
      camera.updateMatrixWorld();
      const encoder = device.createCommandEncoder();
      const pass = encoder.beginRenderPass({
        colorAttachments: [
          {
            view: msaa.createView(),
            resolveTarget: context.getCurrentTexture().createView(),
            clearValue: [0, 0, 0, 1],
            loadOp: 'clear',
            storeOp: 'discard',
          },
        ],
      });
      stats.calls = stats.triangles = 0;
      for (const obj of scene.children
        .filter((o) => o.visible)
        .sort((a, b) => a.renderOrder - b.renderOrder)) {
        const geo = obj.geometry,
          mat = obj.material,
          count = geo.instanceCount ?? 1;
        if (!count) continue;
        const program = programs.get(keys.get(mat.vertexShader));
        const { pipeline, spec, groups, values } = program;
        // Uniform writes queued before submit otherwise make every draw sharing a shader use the last object's transforms.
        program.draws ??= new WeakMap();
        let draw = program.draws.get(geo);
        if (!draw) {
          const uniform = device.createBuffer({size:values.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});
          draw={uniform,images:[]};program.draws.set(geo,draw);
          geo.addEventListener('dispose',()=>{uniform.destroy();program.draws.delete(geo);});
        }
        const {uniform}=draw;
        const matrices = {
          viewMatrix: camera.matrixWorldInverse,
          projectionMatrix: camera.projectionMatrix,
          modelMatrix: obj.matrixWorld,
        };
        let j = 0;
        for (const [key, type] of spec.uniforms) {
          const value = mat.uniforms[key]?.value ?? matrices[key];
          if (typeof value === 'number') values[j] = value;
          else value.toArray(values, j);
          j += type === 'mat4' ? 16 : 4;
        }
        device.queue.writeBuffer(uniform, 0, values);
        const views = spec.textures.map((key) => textureView(mat.uniforms[key].value));
        if (!draw.bind || views.some((v, i) => v !== draw.images[i])) {
          const entries = [{ binding: 0, resource: { buffer: uniform } }];
          views.forEach((v, i) =>
            entries.push({ binding: 1 + i * 2, resource: v }, { binding: 2 + i * 2, resource: sampler }),
          );
          draw.bind = device.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });
          draw.images = views;
        }
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, draw.bind);
        const { buffers, index } = geometryBuffers(geo, groups);
        buffers.forEach((b, i) => pass.setVertexBuffer(i, b.buffer));
        const vertices = geo.index?.count ?? geo.attributes.position.count;
        if (index) {
          pass.setIndexBuffer(index, geo.index.array.BYTES_PER_ELEMENT === 4 ? 'uint32' : 'uint16');
          pass.drawIndexed(vertices, count);
        } else pass.draw(vertices, count);
        stats.calls++;
        if (!obj.isLineSegments) stats.triangles += (vertices * count) / 3;
      }
      pass.end();
      device.queue.submit([encoder.finish()]);
    },
  };
}
