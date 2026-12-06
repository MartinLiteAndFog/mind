struct Params {
    field_uFade: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_uCentre: vec4<f32>,
    field_modelMatrix: mat4x4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vUv: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
@group(0) @binding(1) 
var tex_uMap: texture_2d<f32>;
@group(0) @binding(2) 
var smp_uMap: sampler;
var<private> position_1: vec3<f32>;
var<private> uv_1: vec2<f32>;
var<private> vUv: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    let _e18 = uv_1;
    vUv = _e18;
    let _e20 = params;
    let _e22 = params;
    let _e25 = params;
    let _e28 = position_1;
    gl_Position = (((_e20.field_projectionMatrix * _e22.field_viewMatrix) * _e25.field_modelMatrix) * vec4<f32>(_e28.x, _e28.y, _e28.z, 1f));
    return;
}

fn main_1() {
    drawVertex();
    let _e20 = gl_Position;
    let _e22 = gl_Position;
    gl_Position.z = ((_e20.z + _e22.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) uv: vec2<f32>) -> VertexOutput {
    position_1 = position;
    uv_1 = uv;
    main_1();
    let _e28 = vUv;
    let _e30 = gl_Position;
    return VertexOutput(_e28, _e30);
}
