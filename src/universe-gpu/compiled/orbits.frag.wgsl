struct Params {
    field_uRes: vec4<f32>,
    field_uColor: vec4<f32>,
    field_uDash: vec4<f32>,
    field_uWidth: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) result: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> vP_1: vec2<f32>;
var<private> vAlpha_1: f32;
var<private> vN_1: f32;
var<private> result: vec4<f32>;

fn main_1() {
    var d: f32;
    var w: f32;
    var line: f32;
    var local: f32;
    var dash: f32;

    let _e17 = vP_1;
    d = length(_e17);
    let _e20 = d;
    let _e21 = fwidth(_e20);
    let _e22 = params;
    w = (_e21 * _e22.field_uWidth.x);
    let _e28 = w;
    let _e31 = w;
    let _e34 = d;
    line = (1f - smoothstep((_e28 * 0.5f), (_e31 * 1.5f), abs((_e34 - 1f))));
    let _e41 = params;
    if (_e41.field_uDash.x > 0f) {
        let _e46 = params;
        let _e51 = params;
        let _e58 = vP_1;
        let _e60 = vP_1;
        let _e63 = vN_1;
        local = smoothstep((_e46.field_uDash.x - 0.12f), (_e51.field_uDash.x + 0.12f), (0.5f + (0.5f * sin((atan2(_e58.y, _e60.x) * _e63)))));
    } else {
        local = 1f;
    }
    let _e71 = local;
    dash = _e71;
    let _e73 = params;
    let _e76 = line;
    let _e78 = dash;
    let _e80 = vAlpha_1;
    let _e81 = (((_e73.field_uColor.xyz * _e76) * _e78) * _e80);
    result = vec4<f32>(_e81.x, _e81.y, _e81.z, 0f);
    return;
}

@fragment 
fn main(@location(0) vP: vec2<f32>, @location(1) vAlpha: f32, @location(2) vN: f32) -> FragmentOutput {
    vP_1 = vP;
    vAlpha_1 = vAlpha;
    vN_1 = vN;
    main_1();
    let _e28 = result;
    return FragmentOutput(_e28);
}
