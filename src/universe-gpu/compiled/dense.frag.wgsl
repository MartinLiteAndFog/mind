struct Params {
    field_uRes: vec4<f32>,
    field_uCentre: vec4<f32>,
    field_uCentreHole: vec4<f32>,
    field_uWarp: vec4<f32>,
    field_uMotionScale: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_uDenseLight: vec4<f32>,
    field_uDenseCutoff: vec4<f32>,
    field_uArtGrade: vec4<f32>,
    field_uDenseLocal: vec4<f32>,
    field_uHalf: vec4<f32>,
    field_uNucleus: vec4<f32>,
    field_uPrevVP: mat4x4<f32>,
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
var<private> vP_1: vec2<f32>;
var<private> vCol_1: vec3<f32>;
var<private> vTrail_1: f32;
var<private> result: vec4<f32>;

fn main_1() {
    var shape: f32;
    var y: f32;
    var x: f32;
    var q: f32;

    let _e40 = vTrail_1;
    if (_e40 > 0.01f) {
        {
            let _e45 = vP_1;
            let _e47 = vP_1;
            y = max(0f, (1f - ((_e45.y * _e47.y) * 2.5f)));
            let _e59 = vP_1;
            let _e63 = vTrail_1;
            let _e65 = vP_1;
            x = (smoothstep(-1f, -0.7f, _e59.x) * (1f - smoothstep(_e63, 1f, _e65.x)));
            let _e71 = y;
            let _e72 = y;
            let _e74 = x;
            let _e80 = vTrail_1;
            let _e81 = vP_1;
            shape = (((_e71 * _e72) * _e74) * mix(0.15f, 1f, smoothstep(-1f, _e80, _e81.x)));
        }
    } else {
        {
            let _e88 = vP_1;
            let _e89 = vP_1;
            q = max(0f, (1f - dot(_e88, _e89)));
            let _e94 = q;
            let _e95 = q;
            shape = (_e94 * _e95);
        }
    }
    let _e97 = vCol_1;
    let _e98 = shape;
    let _e99 = (_e97 * _e98);
    result = vec4<f32>(_e99.x, _e99.y, _e99.z, 0f);
    return;
}

@fragment 
fn main(@location(0) vP: vec2<f32>, @location(1) vCol: vec3<f32>, @location(2) vTrail: f32) -> FragmentOutput {
    vP_1 = vP;
    vCol_1 = vCol;
    vTrail_1 = vTrail;
    main_1();
    let _e52 = result;
    return FragmentOutput(_e52);
}
