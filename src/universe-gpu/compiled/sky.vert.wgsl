struct Params {
    field_uRes: vec4<f32>,
    field_uTime: vec4<f32>,
    field_uWarp: vec4<f32>,
    field_uTan: vec4<f32>,
    field_uNebK: vec4<f32>,
    field_uStarStyle: vec4<f32>,
    field_uArtGrade: vec4<f32>,
    field_uArtGas: vec4<f32>,
    field_uArtHalf: vec4<f32>,
    field_uArtAngle: vec4<f32>,
    field_uArtCentre: vec4<f32>,
    field_uRight: vec4<f32>,
    field_uUp: vec4<f32>,
    field_uFwd: vec4<f32>,
    field_uCam: vec4<f32>,
    field_uBgA: vec4<f32>,
    field_uBgB: vec4<f32>,
    field_uBgC: vec4<f32>,
    field_uNebOff: vec4<f32>,
    field_uNebSpan: vec4<f32>,
    field_uFarSize: vec4<f32>,
    field_uFarSize2_: vec4<f32>,
    field_uHoleSize: vec4<f32>,
    field_uFarK: vec4<f32>,
    field_uFarK2_: vec4<f32>,
    field_uFarDir: vec4<f32>,
    field_uFarDir2_: vec4<f32>,
    field_uVolK: vec4<f32>,
    field_uVolC: vec4<f32>,
    field_uVolR: vec4<f32>,
    field_uVolS: vec4<f32>,
    field_uVolP: vec4<f32>,
    field_uHole: vec4<f32>,
    field_uHoleAxis: vec4<f32>,
    field_uHoleR: vec4<f32>,
    field_uCentreHole: vec4<f32>,
}

struct VertexOutput {
    @location(0) vUv: vec2<f32>,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
@group(0) @binding(1) 
var tex_uArtMap: texture_2d<f32>;
@group(0) @binding(2) 
var smp_uArtMap: sampler;
@group(0) @binding(3) 
var tex_uNeb: texture_2d<f32>;
@group(0) @binding(4) 
var smp_uNeb: sampler;
@group(0) @binding(5) 
var tex_uFar: texture_2d<f32>;
@group(0) @binding(6) 
var smp_uFar: sampler;
@group(0) @binding(7) 
var tex_uFar2_: texture_2d<f32>;
@group(0) @binding(8) 
var smp_uFar2_: sampler;
@group(0) @binding(9) 
var tex_uHoleTex: texture_2d<f32>;
@group(0) @binding(10) 
var smp_uHoleTex: sampler;
@group(0) @binding(11) 
var tex_uVol: texture_2d<f32>;
@group(0) @binding(12) 
var smp_uVol: sampler;
var<private> position_1: vec3<f32>;
var<private> vUv: vec2<f32>;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    let _e87 = position_1;
    vUv = _e87.xy;
    let _e90 = position_1;
    let _e91 = _e90.xy;
    gl_Position = vec4<f32>(_e91.x, _e91.y, 0f, 1f);
    return;
}

fn main_1() {
    drawVertex();
    let _e89 = gl_Position;
    let _e91 = gl_Position;
    gl_Position.z = ((_e89.z + _e91.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>) -> VertexOutput {
    position_1 = position;
    main_1();
    let _e104 = vUv;
    let _e106 = gl_Position;
    return VertexOutput(_e104, _e106);
}
