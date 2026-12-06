struct Params {
    field_uColor: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vAlpha: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> position_1: vec3<f32>;
var<private> aAlpha_1: f32;
var<private> vAlpha: f32;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    let _e10 = aAlpha_1;
    vAlpha = _e10;
    let _e12 = params;
    let _e14 = params;
    let _e17 = position_1;
    gl_Position = ((_e12.field_projectionMatrix * _e14.field_viewMatrix) * vec4<f32>(_e17.x, _e17.y, _e17.z, 1f));
    return;
}

fn main_1() {
    drawVertex();
    let _e12 = gl_Position;
    let _e14 = gl_Position;
    gl_Position.z = ((_e12.z + _e14.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) aAlpha: f32) -> VertexOutput {
    position_1 = position;
    aAlpha_1 = aAlpha;
    main_1();
    let _e18 = vAlpha;
    let _e20 = gl_Position;
    return VertexOutput(_e18, _e20);
}
