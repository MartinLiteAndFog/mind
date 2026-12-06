struct Params {
    field_uFade: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_uCentre: vec4<f32>,
    field_modelMatrix: mat4x4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) result: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
@group(0) @binding(1) 
var tex_uMap: texture_2d<f32>;
@group(0) @binding(2) 
var smp_uMap: sampler;
var<private> vUv_1: vec2<f32>;
var<private> result: vec4<f32>;

fn main_1() {
    var c: vec3<f32>;

    let _e17 = vUv_1;
    let _e18 = textureSample(tex_uMap, smp_uMap, _e17);
    c = (max((_e18.xyz - vec3(0.035f)), vec3(0f)) * 1.04f);
    let _e29 = c;
    let _e33 = vUv_1;
    let _e34 = params;
    let _e39 = params;
    c = (_e29 * (1f - smoothstep(0.84f, 0.99f, (length((_e33 - vec2<f32>(_e34.field_uCentre.x, (1f - _e39.field_uCentre.y)))) * 2f))));
    let _e52 = c;
    let _e53 = params;
    let _e58 = params;
    let _e62 = ((_e52 * _e53.field_uFade.x) * (1f - _e58.field_uStarNear.x));
    result = vec4<f32>(_e62.x, _e62.y, _e62.z, 0f);
    return;
}

@fragment 
fn main(@location(0) vUv: vec2<f32>) -> FragmentOutput {
    vUv_1 = vUv;
    main_1();
    let _e24 = result;
    return FragmentOutput(_e24);
}
