struct Params {
    field_uTime: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) result: vec4<f32>,
}

const ROT2_: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));
const ROT3_: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> vP_1: vec2<f32>;
var<private> vColor_1: vec3<f32>;
var<private> vSeed_1: f32;
var<private> vFade_1: f32;
var<private> result: vec4<f32>;

fn hash11_(p: f32) -> f32 {
    var p_1: f32;

    p_1 = p;
    let _e16 = p_1;
    p_1 = fract((_e16 * 0.1031f));
    let _e20 = p_1;
    let _e21 = p_1;
    p_1 = (_e20 * (_e21 + 33.33f));
    let _e25 = p_1;
    let _e26 = p_1;
    let _e27 = p_1;
    p_1 = (_e25 * (_e26 + _e27));
    let _e30 = p_1;
    return fract(_e30);
}

fn hash21_(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var p3_: vec3<f32>;

    p_3 = p_2;
    let _e16 = p_3;
    p3_ = fract((vec3<f32>(_e16.xyx) * 0.1031f));
    let _e23 = p3_;
    let _e24 = p3_;
    let _e25 = p3_;
    p3_ = (_e23 + vec3(dot(_e24, (_e25.yzx + vec3(33.33f)))));
    let _e33 = p3_;
    let _e35 = p3_;
    let _e38 = p3_;
    return fract(((_e33.x + _e35.y) * _e38.z));
}

fn hash31_(p3_1: vec3<f32>) -> f32 {
    var p3_2: vec3<f32>;

    p3_2 = p3_1;
    let _e16 = p3_2;
    p3_2 = fract((_e16 * 0.1031f));
    let _e20 = p3_2;
    let _e21 = p3_2;
    let _e22 = p3_2;
    p3_2 = (_e20 + vec3(dot(_e21, (_e22.zyx + vec3(31.32f)))));
    let _e30 = p3_2;
    let _e32 = p3_2;
    let _e35 = p3_2;
    return fract(((_e30.x + _e32.y) * _e35.z));
}

fn hash33_(p3_3: vec3<f32>) -> vec3<f32> {
    var p3_4: vec3<f32>;

    p3_4 = p3_3;
    let _e16 = p3_4;
    p3_4 = fract((_e16 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e23 = p3_4;
    let _e24 = p3_4;
    let _e25 = p3_4;
    p3_4 = (_e23 + vec3(dot(_e24, (_e25.yxz + vec3(33.33f)))));
    let _e33 = p3_4;
    let _e35 = p3_4;
    let _e38 = p3_4;
    return fract(((_e33.xxy + _e35.yxx) * _e38.zyx));
}

fn noise2_(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var i: vec2<f32>;
    var f: vec2<f32>;

    p_5 = p_4;
    let _e16 = p_5;
    i = floor(_e16);
    let _e19 = p_5;
    f = fract(_e19);
    let _e22 = f;
    let _e23 = f;
    let _e27 = f;
    f = ((_e22 * _e23) * (vec2(3f) - (2f * _e27)));
    let _e32 = i;
    let _e33 = hash21_(_e32);
    let _e34 = i;
    let _e39 = hash21_((_e34 + vec2<f32>(1f, 0f)));
    let _e40 = f;
    let _e43 = i;
    let _e48 = hash21_((_e43 + vec2<f32>(0f, 1f)));
    let _e49 = i;
    let _e54 = hash21_((_e49 + vec2<f32>(1f, 1f)));
    let _e55 = f;
    let _e58 = f;
    return mix(mix(_e33, _e39, _e40.x), mix(_e48, _e54, _e55.x), _e58.y);
}

fn noise3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var i_1: vec3<f32>;
    var f_1: vec3<f32>;

    p_7 = p_6;
    let _e16 = p_7;
    i_1 = floor(_e16);
    let _e19 = p_7;
    f_1 = fract(_e19);
    let _e22 = f_1;
    let _e23 = f_1;
    let _e27 = f_1;
    f_1 = ((_e22 * _e23) * (vec3(3f) - (2f * _e27)));
    let _e32 = i_1;
    let _e33 = hash31_(_e32);
    let _e34 = i_1;
    let _e40 = hash31_((_e34 + vec3<f32>(1f, 0f, 0f)));
    let _e41 = f_1;
    let _e44 = i_1;
    let _e50 = hash31_((_e44 + vec3<f32>(0f, 1f, 0f)));
    let _e51 = i_1;
    let _e57 = hash31_((_e51 + vec3<f32>(1f, 1f, 0f)));
    let _e58 = f_1;
    let _e61 = f_1;
    let _e64 = i_1;
    let _e70 = hash31_((_e64 + vec3<f32>(0f, 0f, 1f)));
    let _e71 = i_1;
    let _e77 = hash31_((_e71 + vec3<f32>(1f, 0f, 1f)));
    let _e78 = f_1;
    let _e81 = i_1;
    let _e87 = hash31_((_e81 + vec3<f32>(0f, 1f, 1f)));
    let _e88 = i_1;
    let _e94 = hash31_((_e88 + vec3<f32>(1f, 1f, 1f)));
    let _e95 = f_1;
    let _e98 = f_1;
    let _e101 = f_1;
    return mix(mix(mix(_e33, _e40, _e41.x), mix(_e50, _e57, _e58.x), _e61.y), mix(mix(_e70, _e77, _e78.x), mix(_e87, _e94, _e95.x), _e98.y), _e101.z);
}

fn fbm2_(p_8: vec2<f32>) -> f32 {
    var p_9: vec2<f32>;
    var a: f32 = 0.5f;
    var s: f32 = 0f;
    var i_2: i32 = 0i;

    p_9 = p_8;
    loop {
        let _e24 = i_2;
        if !((_e24 < 4i)) {
            break;
        }
        {
            let _e31 = s;
            let _e32 = a;
            let _e33 = p_9;
            let _e34 = noise2_(_e33);
            s = (_e31 + (_e32 * _e34));
            let _e37 = p_9;
            p_9 = (((ROT2_ * _e37) * 2.03f) + vec2<f32>(13.1f, 7.7f));
            let _e45 = a;
            a = (_e45 * 0.5f);
        }
        continuing {
            let _e28 = i_2;
            i_2 = (_e28 + 1i);
        }
    }
    let _e48 = s;
    return _e48;
}

fn fbm3_(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var a_1: f32 = 0.5f;
    var s_1: f32 = 0f;
    var i_3: i32 = 0i;

    p_11 = p_10;
    loop {
        let _e24 = i_3;
        if !((_e24 < 5i)) {
            break;
        }
        {
            let _e31 = s_1;
            let _e32 = a_1;
            let _e33 = p_11;
            let _e34 = noise3_(_e33);
            s_1 = (_e31 + (_e32 * _e34));
            let _e37 = p_11;
            p_11 = (((ROT3_ * _e37) * 2.02f) + vec3<f32>(13.1f, 7.7f, 3.3f));
            let _e46 = a_1;
            a_1 = (_e46 * 0.5f);
        }
        continuing {
            let _e28 = i_3;
            i_3 = (_e28 + 1i);
        }
    }
    let _e49 = s_1;
    return _e49;
}

fn specks(rd: vec3<f32>, scale: f32, density: f32) -> f32 {
    var rd_1: vec3<f32>;
    var scale_1: f32;
    var density_1: f32;
    var q: vec3<f32>;
    var id: vec3<f32>;
    var f_2: vec3<f32>;
    var h: vec3<f32>;
    var d: f32;

    rd_1 = rd;
    scale_1 = scale;
    density_1 = density;
    let _e22 = rd_1;
    let _e24 = scale_1;
    let _e26 = scale_1;
    q = (((ROT3_ * _e22) * _e24) + vec3((_e26 * 0.37f)));
    let _e32 = q;
    id = floor(_e32);
    let _e35 = q;
    f_2 = (fract(_e35) - vec3(0.5f));
    let _e41 = id;
    let _e42 = hash33_(_e41);
    h = _e42;
    let _e44 = f_2;
    let _e45 = id;
    let _e49 = hash33_((_e45 + vec3(17f)));
    d = length((_e44 - ((_e49 - vec3(0.5f)) * 0.8f)));
    let _e62 = h;
    let _e66 = d;
    let _e70 = density_1;
    let _e72 = h;
    return ((1f - smoothstep(0f, (0.09f * (0.4f + _e62.y)), _e66)) * step((1f - _e70), _e72.x));
}

fn worldHaze(p_12: vec2<f32>, d_1: f32) -> vec4<f32> {
    var p_13: vec2<f32>;
    var d_2: f32;
    var m: f32;
    var n: f32;
    var n2_: f32;
    var col: vec3<f32>;

    p_13 = p_12;
    d_2 = d_1;
    let _e20 = d_2;
    if (_e20 >= 1f) {
        return vec4(0f);
    }
    let _e27 = d_2;
    m = pow(max(0f, (1f - _e27)), 1.5f);
    let _e33 = p_13;
    let _e36 = vSeed_1;
    let _e41 = params;
    let _e48 = fbm2_((((_e33 * 2.5f) + vec2((_e36 * 50f))) + vec2((_e41.field_uTime.x * 0.01f))));
    n = _e48;
    let _e50 = p_13;
    let _e53 = vSeed_1;
    let _e58 = fbm2_(((_e50 * 5f) - vec2((_e53 * 20f))));
    n2_ = _e58;
    let _e60 = vColor_1;
    let _e61 = m;
    let _e63 = n;
    let _e71 = vColor_1;
    let _e77 = m;
    let _e79 = n2_;
    col = (((_e60 * _e61) * ((pow(_e63, 1.6f) * 1.2f) + 0.06f)) + (((mix(_e71, vec3(1f), vec3(0.6f)) * _e77) * pow(_e79, 3f)) * 0.35f));
    let _e87 = col;
    let _e89 = (_e87 * 0.42f);
    return vec4<f32>(_e89.x, _e89.y, _e89.z, 0f);
}

fn main_1() {
    let _e16 = vP_1;
    let _e17 = vP_1;
    let _e19 = worldHaze(_e16, length(_e17));
    let _e21 = vFade_1;
    let _e24 = params;
    let _e28 = ((_e19.xyz * _e21) * (1f - _e24.field_uStarNear.x));
    result = vec4<f32>(_e28.x, _e28.y, _e28.z, 0f);
    return;
}

@fragment 
fn main(@location(0) vP: vec2<f32>, @location(1) vColor: vec3<f32>, @location(2) vSeed: f32, @location(3) vFade: f32) -> FragmentOutput {
    vP_1 = vP;
    vColor_1 = vColor;
    vSeed_1 = vSeed;
    vFade_1 = vFade;
    main_1();
    let _e32 = result;
    return FragmentOutput(_e32);
}
