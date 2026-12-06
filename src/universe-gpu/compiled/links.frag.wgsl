struct Params {
    field_uColor: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) result: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> vAlpha_1: f32;
var<private> result: vec4<f32>;

fn main_1() {
    let _e9 = params;
    let _e12 = vAlpha_1;
    let _e13 = (_e9.field_uColor.xyz * _e12);
    result = vec4<f32>(_e13.x, _e13.y, _e13.z, 0f);
    return;
}

@fragment 
fn main(@location(0) vAlpha: f32) -> FragmentOutput {
    vAlpha_1 = vAlpha;
    main_1();
    let _e14 = result;
    return FragmentOutput(_e14);
}
