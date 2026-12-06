struct Params {
    field_uTime: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vP: vec2<f32>,
    @location(1) vColor: vec3<f32>,
    @location(2) vSeed: f32,
    @location(3) vFade: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> position_1: vec3<f32>;
var<private> iPos_1: vec3<f32>;
var<private> iRS_1: vec2<f32>;
var<private> iColor_1: vec3<f32>;
var<private> vP: vec2<f32>;
var<private> vColor: vec3<f32>;
var<private> vSeed: f32;
var<private> vFade: f32;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    var mv: vec4<f32>;

    let _e17 = params;
    let _e19 = iPos_1;
    mv = (_e17.field_viewMatrix * vec4<f32>(_e19.x, _e19.y, _e19.z, 1f));
    let _e27 = position_1;
    vP = _e27.xy;
    let _e29 = iColor_1;
    vColor = _e29;
    let _e30 = iRS_1;
    vSeed = _e30.y;
    let _e34 = mv;
    let _e37 = iRS_1;
    vFade = smoothstep(0.9f, 3f, (length(_e34.xyz) / _e37.x));
    let _e41 = vFade;
    if (_e41 <= 0f) {
        {
            gl_Position = vec4<f32>(2f, 2f, 2f, 1f);
            return;
        }
    }
    let _e50 = mv;
    let _e52 = mv;
    let _e54 = position_1;
    let _e56 = iRS_1;
    let _e59 = (_e52.xy + (_e54.xy * _e56.x));
    mv.x = _e59.x;
    mv.y = _e59.y;
    let _e64 = params;
    let _e66 = mv;
    gl_Position = (_e64.field_projectionMatrix * _e66);
    return;
}

fn main_1() {
    drawVertex();
    let _e19 = gl_Position;
    let _e21 = gl_Position;
    gl_Position.z = ((_e19.z + _e21.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) iPos: vec3<f32>, @location(2) iRS: vec2<f32>, @location(3) iColor: vec3<f32>) -> VertexOutput {
    position_1 = position;
    iPos_1 = iPos;
    iRS_1 = iRS;
    iColor_1 = iColor;
    main_1();
    let _e34 = vP;
    let _e36 = vColor;
    let _e38 = vSeed;
    let _e40 = vFade;
    let _e42 = gl_Position;
    return VertexOutput(_e34, _e36, _e38, _e40, _e42);
}
