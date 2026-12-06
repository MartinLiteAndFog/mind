struct Params {
    field_uRes: vec4<f32>,
    field_uColor: vec4<f32>,
    field_uDash: vec4<f32>,
    field_uWidth: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vP: vec2<f32>,
    @location(1) vAlpha: f32,
    @location(2) vN: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> position_1: vec3<f32>;
var<private> iC_1: vec3<f32>;
var<private> iAx_1: vec3<f32>;
var<private> iAz_1: vec3<f32>;
var<private> iRA_1: vec2<f32>;
var<private> vP: vec2<f32>;
var<private> vAlpha: f32;
var<private> vN: f32;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    var wp: vec3<f32>;
    var dist: f32;
    var px: f32;

    let _e21 = position_1;
    vP = (_e21.xy * 1.04f);
    let _e25 = iC_1;
    let _e26 = iAx_1;
    let _e27 = vP;
    let _e30 = iAz_1;
    let _e31 = vP;
    let _e35 = iRA_1;
    wp = (_e25 + (((_e26 * _e27.x) + (_e30 * _e31.y)) * _e35.x));
    let _e40 = params;
    let _e42 = iC_1;
    let _e51 = iRA_1;
    dist = max(length((_e40.field_viewMatrix * vec4<f32>(_e42.x, _e42.y, _e42.z, 1f)).xyz), (_e51.x * 0.3f));
    let _e57 = iRA_1;
    let _e64 = params.field_projectionMatrix[1][1];
    let _e66 = params;
    let _e73 = dist;
    px = ((((_e57.x * _e64) * _e66.field_uRes.y) * 0.5f) / _e73);
    let _e76 = iRA_1;
    let _e80 = px;
    vAlpha = (_e76.y * smoothstep(10f, 46f, _e80));
    let _e83 = px;
    vN = floor(clamp((_e83 * 0.22f), 8f, 420f));
    let _e90 = vAlpha;
    if (_e90 <= 0f) {
        {
            gl_Position = vec4<f32>(2f, 2f, 2f, 1f);
            return;
        }
    }
    let _e99 = params;
    let _e101 = params;
    let _e104 = wp;
    gl_Position = ((_e99.field_projectionMatrix * _e101.field_viewMatrix) * vec4<f32>(_e104.x, _e104.y, _e104.z, 1f));
    return;
}

fn main_1() {
    drawVertex();
    let _e23 = gl_Position;
    let _e25 = gl_Position;
    gl_Position.z = ((_e23.z + _e25.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) iC: vec3<f32>, @location(2) iAx: vec3<f32>, @location(3) iAz: vec3<f32>, @location(4) iRA: vec2<f32>) -> VertexOutput {
    position_1 = position;
    iC_1 = iC;
    iAx_1 = iAx;
    iAz_1 = iAz;
    iRA_1 = iRA;
    main_1();
    let _e40 = vP;
    let _e42 = vAlpha;
    let _e44 = vN;
    let _e46 = gl_Position;
    return VertexOutput(_e40, _e42, _e44, _e46);
}
