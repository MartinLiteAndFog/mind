import{B as D,k as W,H as K,a as G,d as j,f as U,i as E,g as I}from"./shaders-COucBNfa.js";const Z=`struct Params {
    field_uRes: vec4<f32>,
    field_uGlow: vec4<f32>,
    field_uMinPx: vec4<f32>,
    field_uNear: vec4<f32>,
    field_uStarStyle: vec4<f32>,
    field_uWarp: vec4<f32>,
    field_uMotionScale: vec4<f32>,
    field_uPrevVP: mat4x4<f32>,
    field_uTime: vec4<f32>,
    field_uVoiceRim: vec4<f32>,
    field_uBlocker: vec4<f32>,
    field_uActive: vec4<f32>,
    field_uSelect: vec4<f32>,
    field_uBgA: vec4<f32>,
    field_uBgB: vec4<f32>,
    field_uBgC: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct FragmentOutput {
    @location(0) result: vec4<f32>,
}

const ROT2_: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));
const ROT3_: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));
const tech_AMBER: vec3<f32> = vec3<f32>(1f, 0.62f, 0.28f);
const ozean_GROUND: f32 = 0.02f;
const ozean_SKY: f32 = 0.012f;
const wueste_SPIN: f32 = 0.025f;
const kristall_SPEED: f32 = 0.02f;
const stadt_PI2_: f32 = 6.2831855f;
const saturn_F: f32 = 0.902f;

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> vStarTrail_1: f32;
var<private> vP_1: vec2<f32>;
var<private> vDir_1: vec2<f32>;
var<private> vColor_1: vec3<f32>;
var<private> vL_1: vec3<f32>;
var<private> vPal1_1: vec3<f32>;
var<private> vPal2_1: vec3<f32>;
var<private> vLook_1: vec4<f32>;
var<private> vKind_1: f32;
var<private> vSeed_1: f32;
var<private> vPx_1: f32;
var<private> vFade_1: f32;
var<private> vBlock_1: f32;
var<private> vRun_1: f32;
var<private> vSel_1: f32;
var<private> vHover_1: f32;
var<private> vFore_1: f32;
var<private> vDist_1: f32;
var<private> result: vec4<f32>;

fn hash11_(p: f32) -> f32 {
    var p_1: f32;

    p_1 = p;
    let _e58 = p_1;
    p_1 = fract((_e58 * 0.1031f));
    let _e62 = p_1;
    let _e63 = p_1;
    p_1 = (_e62 * (_e63 + 33.33f));
    let _e67 = p_1;
    let _e68 = p_1;
    let _e69 = p_1;
    p_1 = (_e67 * (_e68 + _e69));
    let _e72 = p_1;
    return fract(_e72);
}

fn hash21_(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var p3_: vec3<f32>;

    p_3 = p_2;
    let _e58 = p_3;
    p3_ = fract((vec3<f32>(_e58.xyx) * 0.1031f));
    let _e65 = p3_;
    let _e66 = p3_;
    let _e67 = p3_;
    p3_ = (_e65 + vec3(dot(_e66, (_e67.yzx + vec3(33.33f)))));
    let _e75 = p3_;
    let _e77 = p3_;
    let _e80 = p3_;
    return fract(((_e75.x + _e77.y) * _e80.z));
}

fn hash31_(p3_1: vec3<f32>) -> f32 {
    var p3_2: vec3<f32>;

    p3_2 = p3_1;
    let _e58 = p3_2;
    p3_2 = fract((_e58 * 0.1031f));
    let _e62 = p3_2;
    let _e63 = p3_2;
    let _e64 = p3_2;
    p3_2 = (_e62 + vec3(dot(_e63, (_e64.zyx + vec3(31.32f)))));
    let _e72 = p3_2;
    let _e74 = p3_2;
    let _e77 = p3_2;
    return fract(((_e72.x + _e74.y) * _e77.z));
}

fn hash33_(p3_3: vec3<f32>) -> vec3<f32> {
    var p3_4: vec3<f32>;

    p3_4 = p3_3;
    let _e58 = p3_4;
    p3_4 = fract((_e58 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e65 = p3_4;
    let _e66 = p3_4;
    let _e67 = p3_4;
    p3_4 = (_e65 + vec3(dot(_e66, (_e67.yxz + vec3(33.33f)))));
    let _e75 = p3_4;
    let _e77 = p3_4;
    let _e80 = p3_4;
    return fract(((_e75.xxy + _e77.yxx) * _e80.zyx));
}

fn noise2_(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var i: vec2<f32>;
    var f: vec2<f32>;

    p_5 = p_4;
    let _e58 = p_5;
    i = floor(_e58);
    let _e61 = p_5;
    f = fract(_e61);
    let _e64 = f;
    let _e65 = f;
    let _e69 = f;
    f = ((_e64 * _e65) * (vec2(3f) - (2f * _e69)));
    let _e74 = i;
    let _e75 = hash21_(_e74);
    let _e76 = i;
    let _e81 = hash21_((_e76 + vec2<f32>(1f, 0f)));
    let _e82 = f;
    let _e85 = i;
    let _e90 = hash21_((_e85 + vec2<f32>(0f, 1f)));
    let _e91 = i;
    let _e96 = hash21_((_e91 + vec2<f32>(1f, 1f)));
    let _e97 = f;
    let _e100 = f;
    return mix(mix(_e75, _e81, _e82.x), mix(_e90, _e96, _e97.x), _e100.y);
}

fn noise3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var i_1: vec3<f32>;
    var f_1: vec3<f32>;

    p_7 = p_6;
    let _e58 = p_7;
    i_1 = floor(_e58);
    let _e61 = p_7;
    f_1 = fract(_e61);
    let _e64 = f_1;
    let _e65 = f_1;
    let _e69 = f_1;
    f_1 = ((_e64 * _e65) * (vec3(3f) - (2f * _e69)));
    let _e74 = i_1;
    let _e75 = hash31_(_e74);
    let _e76 = i_1;
    let _e82 = hash31_((_e76 + vec3<f32>(1f, 0f, 0f)));
    let _e83 = f_1;
    let _e86 = i_1;
    let _e92 = hash31_((_e86 + vec3<f32>(0f, 1f, 0f)));
    let _e93 = i_1;
    let _e99 = hash31_((_e93 + vec3<f32>(1f, 1f, 0f)));
    let _e100 = f_1;
    let _e103 = f_1;
    let _e106 = i_1;
    let _e112 = hash31_((_e106 + vec3<f32>(0f, 0f, 1f)));
    let _e113 = i_1;
    let _e119 = hash31_((_e113 + vec3<f32>(1f, 0f, 1f)));
    let _e120 = f_1;
    let _e123 = i_1;
    let _e129 = hash31_((_e123 + vec3<f32>(0f, 1f, 1f)));
    let _e130 = i_1;
    let _e136 = hash31_((_e130 + vec3<f32>(1f, 1f, 1f)));
    let _e137 = f_1;
    let _e140 = f_1;
    let _e143 = f_1;
    return mix(mix(mix(_e75, _e82, _e83.x), mix(_e92, _e99, _e100.x), _e103.y), mix(mix(_e112, _e119, _e120.x), mix(_e129, _e136, _e137.x), _e140.y), _e143.z);
}

fn fbm2_(p_8: vec2<f32>) -> f32 {
    var p_9: vec2<f32>;
    var a: f32 = 0.5f;
    var s: f32 = 0f;
    var i_2: i32 = 0i;

    p_9 = p_8;
    loop {
        let _e66 = i_2;
        if !((_e66 < 4i)) {
            break;
        }
        {
            let _e73 = s;
            let _e74 = a;
            let _e75 = p_9;
            let _e76 = noise2_(_e75);
            s = (_e73 + (_e74 * _e76));
            let _e79 = p_9;
            p_9 = (((ROT2_ * _e79) * 2.03f) + vec2<f32>(13.1f, 7.7f));
            let _e87 = a;
            a = (_e87 * 0.5f);
        }
        continuing {
            let _e70 = i_2;
            i_2 = (_e70 + 1i);
        }
    }
    let _e90 = s;
    return _e90;
}

fn fbm3_(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var a_1: f32 = 0.5f;
    var s_1: f32 = 0f;
    var i_3: i32 = 0i;

    p_11 = p_10;
    loop {
        let _e66 = i_3;
        if !((_e66 < 5i)) {
            break;
        }
        {
            let _e73 = s_1;
            let _e74 = a_1;
            let _e75 = p_11;
            let _e76 = noise3_(_e75);
            s_1 = (_e73 + (_e74 * _e76));
            let _e79 = p_11;
            p_11 = (((ROT3_ * _e79) * 2.02f) + vec3<f32>(13.1f, 7.7f, 3.3f));
            let _e88 = a_1;
            a_1 = (_e88 * 0.5f);
        }
        continuing {
            let _e70 = i_3;
            i_3 = (_e70 + 1i);
        }
    }
    let _e91 = s_1;
    return _e91;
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
    let _e64 = rd_1;
    let _e66 = scale_1;
    let _e68 = scale_1;
    q = (((ROT3_ * _e64) * _e66) + vec3((_e68 * 0.37f)));
    let _e74 = q;
    id = floor(_e74);
    let _e77 = q;
    f_2 = (fract(_e77) - vec3(0.5f));
    let _e83 = id;
    let _e84 = hash33_(_e83);
    h = _e84;
    let _e86 = f_2;
    let _e87 = id;
    let _e91 = hash33_((_e87 + vec3(17f)));
    d = length((_e86 - ((_e91 - vec3(0.5f)) * 0.8f)));
    let _e104 = h;
    let _e108 = d;
    let _e112 = density_1;
    let _e114 = h;
    return ((1f - smoothstep(0f, (0.09f * (0.4f + _e104.y)), _e108)) * step((1f - _e112), _e114.x));
}

fn planetFrame(n: vec3<f32>, speed: f32) -> vec3<f32> {
    var n_1: vec3<f32>;
    var speed_1: f32;
    var w: vec3<f32>;
    var tilt: f32;
    var ct: f32;
    var st: f32;
    var a_2: f32;
    var c: f32;
    var s_2: f32;

    n_1 = n;
    speed_1 = speed;
    let _e62 = n_1;
    let _e63 = params;
    w = (_e62 * mat3x3<f32>(_e63.field_viewMatrix[0].xyz, _e63.field_viewMatrix[1].xyz, _e63.field_viewMatrix[2].xyz));
    let _e76 = vSeed_1;
    tilt = ((_e76 - 0.5f) * 0.8f);
    let _e82 = tilt;
    ct = cos(_e82);
    let _e85 = tilt;
    st = sin(_e85);
    let _e88 = w;
    let _e90 = w;
    let _e92 = ct;
    let _e94 = w;
    let _e96 = st;
    let _e99 = w;
    let _e101 = st;
    let _e103 = w;
    let _e105 = ct;
    w = vec3<f32>(_e88.x, ((_e90.y * _e92) - (_e94.z * _e96)), ((_e99.y * _e101) + (_e103.z * _e105)));
    let _e109 = params;
    let _e112 = speed_1;
    let _e114 = vSeed_1;
    a_2 = ((_e109.field_uTime.x * _e112) + (_e114 * 40f));
    let _e119 = a_2;
    c = cos(_e119);
    let _e122 = a_2;
    s_2 = sin(_e122);
    let _e125 = w;
    let _e127 = c;
    let _e129 = w;
    let _e131 = s_2;
    let _e134 = w;
    let _e136 = w;
    let _e138 = c;
    let _e140 = w;
    let _e142 = s_2;
    return vec3<f32>(((_e125.x * _e127) + (_e129.z * _e131)), _e134.y, ((_e136.z * _e138) - (_e140.x * _e142)));
}

fn planetOctaves(freq: f32) -> f32 {
    var freq_1: f32;

    freq_1 = freq;
    let _e60 = vPx_1;
    let _e64 = freq_1;
    return clamp(log2((max(_e60, 1f) / (2f * _e64))), 0f, 9f);
}

fn pfbm(q_1: vec3<f32>, oct: f32) -> f32 {
    var q_2: vec3<f32>;
    var oct_1: f32;
    var a_3: f32 = 0.5f;
    var s_3: f32 = 0f;
    var i_4: i32 = 0i;
    var w_1: f32;

    q_2 = q_1;
    oct_1 = oct;
    loop {
        let _e68 = i_4;
        if !((_e68 < 9i)) {
            break;
        }
        {
            let _e75 = oct_1;
            let _e76 = i_4;
            w_1 = clamp((_e75 - f32(_e76)), 0f, 1f);
            let _e83 = w_1;
            if (_e83 <= 0f) {
                {
                    let _e86 = s_3;
                    let _e87 = a_3;
                    s_3 = (_e86 + _e87);
                    break;
                }
            }
            let _e89 = s_3;
            let _e90 = a_3;
            let _e92 = q_2;
            let _e93 = noise3_(_e92);
            let _e94 = w_1;
            s_3 = (_e89 + (_e90 * mix(0.5f, _e93, _e94)));
            let _e98 = q_2;
            q_2 = (((ROT3_ * _e98) * 2.02f) + vec3<f32>(13.1f, 7.7f, 3.3f));
            let _e107 = a_3;
            a_3 = (_e107 * 0.5f);
        }
        continuing {
            let _e72 = i_4;
            i_4 = (_e72 + 1i);
        }
    }
    let _e110 = s_3;
    return _e110;
}

fn planetDay(n_2: vec3<f32>, soft: f32) -> f32 {
    var n_3: vec3<f32>;
    var soft_1: f32;

    n_3 = n_2;
    soft_1 = soft;
    let _e62 = soft_1;
    let _e64 = soft_1;
    let _e65 = n_3;
    let _e66 = vL_1;
    return smoothstep(-(_e62), _e64, dot(_e65, _e66));
}

fn planetShade(albedo: vec3<f32>, n_4: vec3<f32>, soft_2: f32) -> vec3<f32> {
    var albedo_1: vec3<f32>;
    var n_5: vec3<f32>;
    var soft_3: f32;
    var l: f32;
    var wrap: f32;

    albedo_1 = albedo;
    n_5 = n_4;
    soft_3 = soft_2;
    let _e64 = n_5;
    let _e65 = vL_1;
    l = dot(_e64, _e65);
    let _e68 = l;
    let _e69 = soft_3;
    let _e72 = soft_3;
    wrap = clamp(((_e68 + _e69) / (1f + _e72)), 0f, 1f);
    let _e79 = albedo_1;
    let _e81 = wrap;
    let _e82 = wrap;
    let _e86 = wrap;
    return (_e79 * (0.035f + (((_e81 * _e82) * (3f - (2f * _e86))) * 1.05f)));
}

fn planetSpec(n_6: vec3<f32>, power: f32) -> f32 {
    var n_7: vec3<f32>;
    var power_1: f32;
    var h_1: vec3<f32>;

    n_7 = n_6;
    power_1 = power;
    let _e62 = vL_1;
    h_1 = normalize((_e62 + vec3<f32>(0f, 0f, 1f)));
    let _e70 = n_7;
    let _e71 = h_1;
    let _e75 = power_1;
    let _e79 = n_7;
    let _e80 = vL_1;
    return (pow(max(dot(_e70, _e71), 0f), _e75) * smoothstep(0f, 0.1f, dot(_e79, _e80)));
}

fn planetFinish(col: vec3<f32>, air: vec3<f32>, thick: f32, p_12: vec2<f32>, d_1: f32, n_8: vec3<f32>, cover: f32) -> vec4<f32> {
    var col_1: vec3<f32>;
    var air_1: vec3<f32>;
    var thick_1: f32;
    var p_13: vec2<f32>;
    var d_2: f32;
    var n_9: vec3<f32>;
    var cover_1: f32;
    var l_1: f32;
    var rim: f32;
    var lit: f32;
    var c_1: vec3<f32>;
    var out1_: f32;
    var edge: f32;
    var dir: vec2<f32>;
    var side: f32;
    var halo: f32;
    var far: f32;

    col_1 = col;
    air_1 = air;
    thick_1 = thick;
    p_13 = p_12;
    d_2 = d_1;
    n_9 = n_8;
    cover_1 = cover;
    let _e72 = n_9;
    let _e73 = vL_1;
    l_1 = dot(_e72, _e73);
    let _e77 = n_9;
    rim = pow((1f - clamp(_e77.z, 0f, 1f)), 3f);
    let _e89 = l_1;
    lit = smoothstep(-0.3f, 0.4f, _e89);
    let _e92 = col_1;
    let _e93 = air_1;
    let _e94 = rim;
    let _e96 = lit;
    let _e98 = thick_1;
    let _e103 = cover_1;
    c_1 = ((_e92 + ((((_e93 * _e94) * _e96) * _e98) * 1.3f)) * _e103);
    let _e106 = d_2;
    out1_ = max((_e106 - 1f), 0f);
    let _e113 = params;
    let _e118 = params;
    let _e121 = d_2;
    edge = (1f - smoothstep((_e113.field_uGlow.x * 0.5f), _e118.field_uGlow.x, _e121));
    let _e125 = p_13;
    let _e126 = d_2;
    dir = (_e125 / vec2(max(_e126, 0.0001f)));
    let _e135 = dir;
    let _e136 = vL_1;
    let _e139 = vL_1;
    side = smoothstep(-0.5f, 0.7f, (dot(_e135, _e136.xy) + (_e139.z * 0.35f)));
    let _e146 = out1_;
    let _e150 = thick_1;
    let _e155 = thick_1;
    halo = (exp((-(_e146) / (0.012f + (0.05f * _e150)))) * _e155);
    let _e161 = vPx_1;
    let _e164 = out1_;
    far = (((1f - smoothstep(3f, 24f, _e161)) * exp((-(_e164) * 9f))) * 0.35f);
    let _e173 = c_1;
    let _e174 = air_1;
    let _e175 = halo;
    let _e177 = side;
    let _e181 = vPal1_1;
    let _e182 = air_1;
    let _e186 = far;
    let _e190 = cover_1;
    let _e193 = edge;
    c_1 = (_e173 + ((((((_e174 * _e175) * _e177) * 0.9f) + (mix(_e181, _e182, vec3(0.5f)) * _e186)) * (1f - _e190)) * _e193));
    let _e196 = c_1;
    let _e197 = cover_1;
    return vec4<f32>(_e196.x, _e196.y, _e196.z, _e197);
}

fn tech_chart(q_3: vec3<f32>) -> vec3<f32> {
    var q_4: vec3<f32>;
    var a_4: vec3<f32>;
    var uv: vec2<f32>;
    var f_3: f32;
    var local: f32;
    var local_1: f32;
    var local_2: f32;

    q_4 = q_3;
    let _e61 = q_4;
    a_4 = abs(_e61);
    let _e66 = a_4;
    let _e68 = a_4;
    let _e71 = a_4;
    let _e73 = a_4;
    if ((_e66.x >= _e68.y) && (_e71.x >= _e73.z)) {
        {
            let _e77 = q_4;
            let _e79 = a_4;
            uv = (_e77.zy / vec2(_e79.x));
            let _e83 = q_4;
            if (_e83.x > 0f) {
                local = 0f;
            } else {
                local = 1f;
            }
            let _e90 = local;
            f_3 = _e90;
        }
    } else {
        let _e91 = a_4;
        let _e93 = a_4;
        if (_e91.y >= _e93.z) {
            {
                let _e96 = q_4;
                let _e98 = a_4;
                uv = (_e96.xz / vec2(_e98.y));
                let _e102 = q_4;
                if (_e102.y > 0f) {
                    local_1 = 2f;
                } else {
                    local_1 = 3f;
                }
                let _e109 = local_1;
                f_3 = _e109;
            }
        } else {
            {
                let _e110 = q_4;
                let _e112 = a_4;
                uv = (_e110.xy / vec2(_e112.z));
                let _e116 = q_4;
                if (_e116.z > 0f) {
                    local_2 = 4f;
                } else {
                    local_2 = 5f;
                }
                let _e123 = local_2;
                f_3 = _e123;
            }
        }
    }
    let _e124 = uv;
    uv = (atan(_e124) * 1.2732395f);
    let _e128 = uv;
    let _e133 = ((_e128 * 0.5f) + vec2(0.5f));
    let _e134 = f_3;
    return vec3<f32>(_e133.x, _e133.y, _e134);
}

fn tech_hexd(p_14: vec2<f32>) -> f32 {
    var p_15: vec2<f32>;

    p_15 = p_14;
    let _e61 = p_15;
    p_15 = abs(_e61);
    let _e63 = p_15;
    let _e68 = p_15;
    return max(dot(_e63, vec2<f32>(0.5f, 0.8660254f)), _e68.x);
}

fn tech_line(e: f32, w_2: f32, px: f32, k: f32, mean: f32) -> f32 {
    var e_1: f32;
    var w_3: f32;
    var px_1: f32;
    var k_1: f32;
    var mean_1: f32;

    e_1 = e;
    w_3 = w_2;
    px_1 = px;
    k_1 = k;
    mean_1 = mean;
    let _e69 = mean_1;
    let _e71 = w_3;
    let _e72 = px_1;
    let _e76 = w_3;
    let _e77 = px_1;
    let _e81 = e_1;
    let _e84 = k_1;
    return mix(_e69, (1f - smoothstep((_e71 - (_e72 * 0.5f)), (_e76 + (_e77 * 0.5f)), _e81)), _e84);
}

fn tech_run(a_5: f32, b: f32, lane: f32, sd: f32, pxc: f32) -> vec2<f32> {
    var a_6: f32;
    var b_1: f32;
    var lane_1: f32;
    var sd_1: f32;
    var pxc_1: f32;
    var ox: f32;
    var s_4: f32;
    var h_2: f32;
    var x0_: f32;
    var x1_: f32;
    var dx: f32;
    var line: f32;
    var pd: f32;
    var pad: f32;

    a_6 = a_5;
    b_1 = b;
    lane_1 = lane;
    sd_1 = sd;
    pxc_1 = pxc;
    let _e69 = lane_1;
    let _e70 = sd_1;
    let _e72 = hash21_(vec2<f32>(_e69, _e70));
    ox = (_e72 * 6f);
    let _e76 = a_6;
    let _e77 = ox;
    s_4 = floor(((_e76 + _e77) / 5f));
    let _e83 = s_4;
    let _e84 = lane_1;
    let _e85 = sd_1;
    let _e90 = hash21_(vec2<f32>(_e83, (_e84 + (_e85 * 3.1f))));
    h_2 = _e90;
    let _e92 = h_2;
    if (_e92 > 0.42f) {
        return vec2(0f);
    }
    let _e97 = s_4;
    let _e100 = ox;
    x0_ = (((_e97 * 5f) - _e100) + 0.5f);
    let _e105 = x0_;
    let _e108 = h_2;
    x1_ = ((_e105 + 2f) + floor((fract((_e108 * 13.7f)) * 2.99f)));
    let _e117 = x0_;
    let _e118 = a_6;
    let _e120 = a_6;
    let _e121 = x1_;
    dx = max(max((_e117 - _e118), (_e120 - _e121)), 0f);
    let _e129 = pxc_1;
    let _e134 = pxc_1;
    let _e138 = dx;
    let _e139 = b_1;
    line = (1f - smoothstep((0.11f - (_e129 * 0.5f)), (0.11f + (_e134 * 0.5f)), length(vec2<f32>(_e138, _e139))));
    let _e145 = a_6;
    let _e146 = x0_;
    let _e148 = b_1;
    let _e151 = a_6;
    let _e152 = x1_;
    let _e154 = b_1;
    pd = min(length(vec2<f32>((_e145 - _e146), _e148)), length(vec2<f32>((_e151 - _e152), _e154)));
    let _e161 = pxc_1;
    let _e166 = pxc_1;
    let _e170 = pd;
    let _e177 = pxc_1;
    let _e182 = pxc_1;
    let _e186 = pd;
    pad = ((1f - smoothstep((0.3f - (_e161 * 0.5f)), (0.3f + (_e166 * 0.5f)), _e170)) * mix(1f, 0.35f, (1f - smoothstep((0.1f - (_e177 * 0.5f)), (0.1f + (_e182 * 0.5f)), _e186))));
    let _e192 = line;
    let _e193 = pad;
    return vec2<f32>(_e192, _e193);
}

fn tech_ringP(p_16: vec2<f32>, N: vec3<f32>) -> vec3<f32> {
    var p_17: vec2<f32>;
    var N_1: vec3<f32>;
    var local_3: f32;
    var nz: f32;

    p_17 = p_16;
    N_1 = N;
    let _e63 = N_1;
    if (_e63.z < 0f) {
        local_3 = -1f;
    } else {
        local_3 = 1f;
    }
    let _e71 = local_3;
    let _e72 = N_1;
    nz = (_e71 * max(abs(_e72.z), 0.002f));
    let _e79 = p_17;
    let _e80 = N_1;
    let _e82 = p_17;
    let _e85 = N_1;
    let _e87 = p_17;
    let _e92 = nz;
    return vec3<f32>(_e79.x, _e79.y, (-(((_e80.x * _e82.x) + (_e85.y * _e87.y))) / _e92));
}

fn tech_ringShadow(n_10: vec3<f32>, N_2: vec3<f32>, R: f32, W: f32) -> f32 {
    var n_11: vec3<f32>;
    var N_3: vec3<f32>;
    var R_1: f32;
    var W_1: f32;
    var den: f32;
    var local_4: f32;
    var t: f32;
    var s_5: f32;
    var local_5: f32;

    n_11 = n_10;
    N_3 = N_2;
    R_1 = R;
    W_1 = W;
    let _e67 = N_3;
    let _e68 = vL_1;
    den = dot(_e67, _e68);
    let _e71 = den;
    if (_e71 < 0f) {
        local_4 = -1f;
    } else {
        local_4 = 1f;
    }
    let _e78 = local_4;
    let _e79 = den;
    den = (_e78 * max(abs(_e79), 0.002f));
    let _e84 = N_3;
    let _e85 = n_11;
    let _e88 = den;
    t = (-(dot(_e84, _e85)) / _e88);
    let _e91 = n_11;
    let _e92 = t;
    let _e93 = vL_1;
    let _e97 = R_1;
    s_5 = (length((_e91 + (_e92 * _e93))) - _e97);
    let _e100 = t;
    if (_e100 > 0f) {
        let _e104 = W_1;
        let _e107 = W_1;
        let _e110 = s_5;
        local_5 = (1f - smoothstep((_e104 * 0.7f), (_e107 * 1.3f), abs(_e110)));
    } else {
        local_5 = 0f;
    }
    let _e116 = local_5;
    return _e116;
}

fn tech_ring(p_18: vec2<f32>, cover_2: f32, Nw: vec3<f32>, R_2: f32, W_2: f32, rot: f32, dens: f32, seed: f32) -> vec4<f32> {
    var p_19: vec2<f32>;
    var cover_3: f32;
    var Nw_1: vec3<f32>;
    var R_3: f32;
    var W_3: f32;
    var rot_1: f32;
    var dens_1: f32;
    var seed_1: f32;
    var N_4: vec3<f32>;
    var P: vec3<f32>;
    var r: f32;
    var s_6: f32;
    var aa: f32;
    var band: f32;
    var tone: f32;
    var vis: f32;
    var sl: f32;
    var local_6: f32;
    var sh: f32;
    var alb: vec3<f32>;
    var sunK: f32;
    var col_2: vec3<f32>;
    var Pw: vec3<f32>;
    var e1_: vec3<f32>;
    var e2_: vec3<f32>;
    var ang: f32;
    var M: f32 = 28f;
    var sec: f32;
    var hs: f32;
    var th: f32;
    var S: vec3<f32>;
    var dv: vec3<f32>;
    var rs: f32;
    var st_1: f32;
    var lc: vec3<f32>;

    p_19 = p_18;
    cover_3 = cover_2;
    Nw_1 = Nw;
    R_3 = R_2;
    W_3 = W_2;
    rot_1 = rot;
    dens_1 = dens;
    seed_1 = seed;
    let _e75 = params;
    let _e86 = Nw_1;
    N_4 = normalize((mat3x3<f32>(_e75.field_viewMatrix[0].xyz, _e75.field_viewMatrix[1].xyz, _e75.field_viewMatrix[2].xyz) * _e86));
    let _e90 = p_19;
    let _e91 = N_4;
    let _e92 = tech_ringP(_e90, _e91);
    P = _e92;
    let _e94 = P;
    r = length(_e94);
    let _e97 = r;
    let _e98 = R_3;
    s_6 = (_e97 - _e98);
    let _e101 = r;
    let _e102 = fwidth(_e101);
    aa = max(_e102, 0.0001f);
    let _e106 = s_6;
    let _e107 = aa;
    let _e111 = W_3;
    let _e113 = s_6;
    let _e114 = aa;
    let _e118 = W_3;
    let _e122 = aa;
    band = clamp(((min((_e106 + (_e107 * 0.5f)), _e111) - max((_e113 - (_e114 * 0.5f)), -(_e118))) / _e122), 0f, 1f);
    let _e134 = s_6;
    let _e135 = W_3;
    let _e139 = seed_1;
    let _e147 = W_3;
    let _e148 = vPx_1;
    tone = mix(0.8f, (0.62f + (0.38f * smoothstep(-0.3f, 0.3f, cos((((_e134 / _e135) * 7f) + (_e139 * 9f)))))), clamp(((_e147 * _e148) / 5f), 0f, 1f));
    let _e158 = cover_3;
    let _e162 = P;
    vis = mix((1f - _e158), 1f, step(0f, _e162.z));
    let _e167 = P;
    let _e168 = vL_1;
    sl = dot(_e167, _e168);
    let _e171 = sl;
    if (_e171 < 0f) {
        let _e176 = P;
        let _e177 = sl;
        let _e178 = vL_1;
        local_6 = smoothstep(0.95f, 1.05f, length((_e176 - (_e177 * _e178))));
    } else {
        local_6 = 1f;
    }
    let _e185 = local_6;
    sh = _e185;
    let _e191 = vPal1_1;
    alb = mix(vec3<f32>(0.55f, 0.6f, 0.68f), _e191, vec3(0.4f));
    let _e198 = N_4;
    let _e199 = vL_1;
    let _e204 = sh;
    sunK = ((0.25f + (0.75f * abs(dot(_e198, _e199)))) * _e204);
    let _e207 = alb;
    let _e210 = sunK;
    let _e214 = tone;
    let _e216 = band;
    col_2 = (((_e207 * (0.04f + (0.95f * _e210))) * _e214) * _e216);
    let _e219 = P;
    let _e220 = params;
    Pw = (_e219 * mat3x3<f32>(_e220.field_viewMatrix[0].xyz, _e220.field_viewMatrix[1].xyz, _e220.field_viewMatrix[2].xyz));
    let _e233 = Nw_1;
    e1_ = normalize(cross(_e233, vec3<f32>(1f, 0f, 0f)));
    let _e241 = Nw_1;
    let _e242 = e1_;
    e2_ = cross(_e241, _e242);
    let _e245 = Pw;
    let _e246 = e2_;
    let _e248 = Pw;
    let _e249 = e1_;
    let _e252 = rot_1;
    ang = (atan2(dot(_e245, _e246), dot(_e248, _e249)) - _e252);
    let _e257 = ang;
    let _e260 = M;
    sec = floor(((_e257 / 6.2831855f) * _e260));
    let _e264 = sec;
    let _e265 = seed_1;
    let _e269 = hash21_(vec2<f32>(_e264, (_e265 * 71f)));
    hs = _e269;
    let _e271 = sec;
    let _e274 = M;
    let _e278 = rot_1;
    th = ((((_e271 + 0.5f) / _e274) * 6.2831855f) + _e278);
    let _e281 = R_3;
    let _e282 = th;
    let _e284 = e1_;
    let _e286 = th;
    let _e288 = e2_;
    S = (_e281 * ((cos(_e282) * _e284) + (sin(_e286) * _e288)));
    let _e293 = Pw;
    let _e294 = S;
    dv = (_e293 - _e294);
    let _e299 = vPx_1;
    rs = max(0.016f, (1.3f / max(_e299, 1f)));
    let _e305 = dv;
    let _e306 = dv;
    let _e309 = rs;
    let _e310 = rs;
    let _e314 = hs;
    let _e315 = dens_1;
    let _e320 = hs;
    st_1 = ((exp((-(dot(_e305, _e306)) / (_e309 * _e310))) * step(_e314, _e315)) * (0.55f + (0.45f * fract((_e320 * 5.3f)))));
    let _e328 = vPal2_1;
    let _e335 = hs;
    lc = mix(tech_AMBER, mix(_e328, vec3(1f), vec3(0.5f)), vec3(step(0.4f, fract((_e335 * 7.3f)))));
    let _e343 = col_2;
    let _e344 = lc;
    let _e345 = st_1;
    let _e353 = vPx_1;
    col_2 = (_e343 + (((_e344 * _e345) * 1.5f) * mix(0.5f, 1f, smoothstep(6f, 30f, _e353))));
    let _e358 = col_2;
    let _e359 = band;
    let _e364 = vis;
    return (vec4<f32>(_e358.x, _e358.y, _e358.z, _e359) * _e364);
}

fn planet_tech(p_20: vec2<f32>, d_3: f32, n_12: vec3<f32>, cover_4: f32) -> vec4<f32> {
    var p_21: vec2<f32>;
    var d_4: f32;
    var n_13: vec3<f32>;
    var cover_5: f32;
    var lichter: f32;
    var raster: f32;
    var ringe: f32;
    var l_2: f32;
    var q_5: vec3<f32>;
    var px_2: f32;
    var tilt_1: f32;
    var axis: vec3<f32>;
    var hr: vec3<f32>;
    var Nw1_: vec3<f32>;
    var Nw2_: vec3<f32>;
    var R1_: f32;
    var R2_: f32;
    var k1r: f32;
    var k2r: f32;
    var c_2: vec4<f32> = vec4(0f);
    var ch: vec3<f32>;
    var t_1: vec2<f32>;
    var sd_2: f32;
    var popR: f32;
    var built: f32;
    var core: f32;
    var N1_: f32;
    var c1_: f32;
    var g1_: vec2<f32>;
    var i1_: vec2<f32>;
    var f1_: vec2<f32>;
    var m1_: vec2<f32>;
    var h1_: vec3<f32>;
    var hx: f32;
    var k1_: f32;
    var w1_: f32;
    var s1_: f32;
    var hexD: bool;
    var i2_: vec2<f32>;
    var f2_: vec2<f32>;
    var cc: vec2<f32>;
    var e2_1: f32;
    var c2_: f32;
    var hd: f32 = 0f;
    var hn: f32;
    var u: vec2<f32>;
    var hs_1: vec2<f32> = vec2<f32>(1f, 1.7320508f);
    var hc: vec4<f32>;
    var ha: vec2<f32>;
    var hb: vec2<f32>;
    var A: bool;
    var local_7: vec2<f32>;
    var hl: vec2<f32>;
    var local_8: vec2<f32>;
    var n2_: vec2<f32>;
    var g2_: vec2<f32>;
    var m2_: vec2<f32>;
    var h2_: vec3<f32>;
    var k2_: f32;
    var w2_: f32;
    var s2_: f32;
    var h3_: vec3<f32>;
    var c3_: f32;
    var s3_: f32;
    var w3_: f32;
    var n3_: vec2<f32>;
    var g3_: vec2<f32>;
    var i3_: vec2<f32>;
    var f3_: vec2<f32>;
    var cc3_: vec2<f32>;
    var m3_: vec2<f32>;
    var k3a: f32;
    var w3_1: f32;
    var k3_: f32;
    var hq: f32;
    var hg: f32;
    var hw: f32;
    var circ: f32;
    var T: f32 = 150f;
    var kT: f32;
    var tr: f32 = 0f;
    var pad_1: f32 = 0f;
    var gT: vec2<f32>;
    var fT: vec2<f32>;
    var pxc_2: f32;
    var rh: vec2<f32>;
    var rv: vec2<f32>;
    var trace: f32;
    var padG: f32;
    var tone_1: f32;
    var alb_1: vec3<f32>;
    var wth: f32;
    var rsh: f32;
    var gloss: f32;
    var col_3: vec3<f32>;
    var spec: vec3<f32>;
    var vis_1: f32;
    var work: f32;
    var cy: vec3<f32>;
    var cyan: f32;
    var em: vec3<f32>;
    var qc: vec3<f32>;
    var oc: f32;
    var cl: f32;
    var Lb: vec3<f32>;
    var cs: f32;
    var cloudC: vec3<f32>;
    var r1_: vec4<f32>;
    var a_7: f32;
    var r2_: vec4<f32>;
    var a_8: f32;

    p_21 = p_20;
    d_4 = d_3;
    n_13 = n_12;
    cover_5 = cover_4;
    let _e67 = vLook_1;
    lichter = _e67.y;
    let _e70 = vLook_1;
    raster = _e70.z;
    let _e73 = vLook_1;
    ringe = _e73.w;
    let _e76 = n_13;
    let _e77 = vL_1;
    l_2 = dot(_e76, _e77);
    let _e80 = n_13;
    let _e82 = planetFrame(_e80, 0.02f);
    q_5 = _e82;
    let _e84 = q_5;
    let _e85 = fwidth(_e84);
    px_2 = max((length(_e85) * 0.64f), 0.00001f);
    let _e92 = vSeed_1;
    tilt_1 = ((_e92 - 0.5f) * 0.8f);
    let _e99 = tilt_1;
    let _e101 = tilt_1;
    axis = vec3<f32>(0f, cos(_e99), -(sin(_e101)));
    let _e106 = vSeed_1;
    let _e112 = hash33_(vec3<f32>((_e106 * 113f), 5f, 9f));
    hr = _e112;
    let _e114 = axis;
    let _e116 = hr;
    let _e123 = hr;
    Nw1_ = normalize((_e114 + vec3<f32>((0.3f * (_e116.x - 0.5f)), 0f, (0.3f * (_e123.y - 0.5f)))));
    let _e132 = axis;
    let _e134 = hr;
    let _e142 = hr;
    Nw2_ = normalize((_e132 + vec3<f32>((0.9f * (_e134.y - 0.5f)), 0f, (0.9f * (0.5f - _e142.z)))));
    let _e152 = hr;
    R1_ = (1.55f + (0.15f * _e152.z));
    let _e159 = hr;
    R2_ = (2f + (0.2f * _e159.x));
    let _e166 = ringe;
    k1r = smoothstep(0.02f, 0.25f, _e166);
    let _e171 = ringe;
    k2r = smoothstep(0.5f, 0.8f, _e171);
    let _e177 = cover_5;
    if (_e177 > 0f) {
        {
            let _e180 = q_5;
            let _e181 = tech_chart(_e180);
            ch = _e181;
            let _e183 = ch;
            t_1 = _e183.xy;
            let _e186 = ch;
            let _e190 = vSeed_1;
            sd_2 = ((_e186.z * 7.13f) + (_e190 * 91.7f));
            let _e195 = q_5;
            let _e198 = vSeed_1;
            let _e204 = planetOctaves(2.3f);
            let _e207 = pfbm(((_e195 * 2.3f) + vec3((_e198 * 13f))), min(_e204, 4f));
            popR = _e207;
            let _e211 = popR;
            built = smoothstep(0.38f, 0.6f, _e211);
            let _e216 = popR;
            core = smoothstep(0.55f, 0.75f, _e216);
            let _e220 = vSeed_1;
            N1_ = (3f + floor((_e220 * 2.99f)));
            let _e227 = N1_;
            c1_ = (1f / _e227);
            let _e230 = t_1;
            let _e231 = N1_;
            g1_ = (_e230 * _e231);
            let _e234 = g1_;
            i1_ = floor(_e234);
            let _e237 = g1_;
            f1_ = fract(_e237);
            let _e240 = f1_;
            let _e242 = f1_;
            m1_ = min(_e240, (vec2(1f) - _e242));
            let _e247 = i1_;
            let _e248 = sd_2;
            let _e252 = hash33_(vec3<f32>(_e247.x, _e247.y, _e248));
            h1_ = _e252;
            let _e254 = i1_;
            let _e255 = sd_2;
            let _e261 = hash31_(vec3<f32>(_e254.x, _e254.y, (_e255 + 4.1f)));
            hx = _e261;
            let _e265 = c1_;
            let _e266 = px_2;
            k1_ = smoothstep(1.5f, 5f, (_e265 / _e266));
            let _e270 = c1_;
            w1_ = (_e270 * 0.028f);
            let _e274 = m1_;
            let _e276 = m1_;
            let _e279 = c1_;
            let _e281 = w1_;
            let _e282 = px_2;
            let _e283 = k1_;
            let _e287 = w1_;
            let _e289 = c1_;
            let _e295 = tech_line((min(_e274.x, _e276.y) * _e279), _e281, _e282, _e283, (1f - pow((1f - ((2f * _e287) / _e289)), 2f)));
            s1_ = _e295;
            let _e297 = hx;
            hexD = (_e297 < 0.25f);
            let _e308 = hexD;
            if _e308 {
                {
                    let _e310 = h1_;
                    hn = (3f + floor((_e310.x * 2.99f)));
                    let _e317 = f1_;
                    let _e318 = hn;
                    u = (_e317 * _e318);
                    let _e325 = u;
                    let _e326 = u;
                    let _e330 = (_e326 - vec2<f32>(0.5f, 0.8660254f));
                    let _e336 = hs_1;
                    hc = (floor((vec4<f32>(_e325.x, _e325.y, _e330.x, _e330.y) / _e336.xyxy)) + vec4(0.5f));
                    let _e344 = u;
                    let _e345 = hc;
                    let _e347 = hs_1;
                    ha = (_e344 - (_e345.xy * _e347));
                    let _e351 = u;
                    let _e352 = hc;
                    let _e357 = hs_1;
                    hb = (_e351 - ((_e352.zw + vec2(0.5f)) * _e357));
                    let _e361 = ha;
                    let _e362 = ha;
                    let _e364 = hb;
                    let _e365 = hb;
                    A = (dot(_e361, _e362) < dot(_e364, _e365));
                    let _e369 = A;
                    if _e369 {
                        let _e370 = ha;
                        local_7 = _e370;
                    } else {
                        let _e371 = hb;
                        local_7 = _e371;
                    }
                    let _e373 = local_7;
                    hl = _e373;
                    let _e375 = A;
                    if _e375 {
                        let _e376 = hc;
                        local_8 = _e376.xy;
                    } else {
                        let _e378 = hc;
                        local_8 = (_e378.zw + vec2(9.43f));
                    }
                    let _e384 = local_8;
                    i2_ = _e384;
                    let _e385 = hl;
                    let _e386 = tech_hexd(_e385);
                    hd = _e386;
                    let _e387 = c1_;
                    let _e388 = hn;
                    c2_ = (_e387 / _e388);
                    let _e390 = c2_;
                    cc = vec2(_e390);
                    let _e393 = hd;
                    let _e395 = c2_;
                    e2_1 = ((0.5f - _e393) * _e395);
                    let _e397 = hl;
                    f2_ = (_e397 + vec2(0.5f));
                }
            } else {
                {
                    let _e402 = h1_;
                    n2_ = (vec2(2f) + floor((_e402.xy * 3.99f)));
                    let _e410 = f1_;
                    let _e411 = n2_;
                    g2_ = (_e410 * _e411);
                    let _e414 = g2_;
                    i2_ = floor(_e414);
                    let _e416 = g2_;
                    f2_ = fract(_e416);
                    let _e418 = c1_;
                    let _e419 = n2_;
                    cc = (vec2(_e418) / _e419);
                    let _e422 = f2_;
                    let _e424 = f2_;
                    let _e428 = cc;
                    m2_ = (min(_e422, (vec2(1f) - _e424)) * _e428);
                    let _e431 = m2_;
                    let _e433 = m2_;
                    e2_1 = min(_e431.x, _e433.y);
                    let _e436 = cc;
                    let _e438 = cc;
                    c2_ = min(_e436.x, _e438.y);
                }
            }
            let _e441 = i2_;
            let _e442 = i1_;
            let _e445 = (_e441 + (_e442 * 17f));
            let _e446 = sd_2;
            let _e452 = hash33_(vec3<f32>(_e445.x, _e445.y, (_e446 + 1.3f)));
            h2_ = _e452;
            let _e456 = c2_;
            let _e457 = px_2;
            k2_ = smoothstep(1.5f, 5f, (_e456 / _e457));
            let _e461 = c2_;
            w2_ = (_e461 * 0.06f);
            let _e465 = e2_1;
            let _e466 = w2_;
            let _e467 = px_2;
            let _e468 = k2_;
            let _e470 = w2_;
            let _e472 = c2_;
            let _e476 = tech_line(_e465, _e466, _e467, _e468, min(((4f * _e470) / _e472), 1f));
            s2_ = _e476;
            let _e481 = hexD;
            if _e481 {
                {
                    let _e482 = h2_;
                    h3_ = _e482;
                    let _e483 = c2_;
                    c3_ = _e483;
                    let _e484 = c2_;
                    w3_ = (_e484 * 0.03f);
                    let _e488 = hd;
                    let _e492 = c2_;
                    let _e494 = w3_;
                    let _e495 = px_2;
                    let _e496 = k2_;
                    let _e498 = tech_line((abs((_e488 - 0.27f)) * _e492), _e494, _e495, _e496, 0.2f);
                    s3_ = _e498;
                }
            } else {
                {
                    let _e500 = h2_;
                    n3_ = (vec2(1f) + floor((_e500.xy * 2.99f)));
                    let _e508 = f2_;
                    let _e509 = n3_;
                    g3_ = (_e508 * _e509);
                    let _e512 = g3_;
                    i3_ = floor(_e512);
                    let _e515 = g3_;
                    f3_ = fract(_e515);
                    let _e518 = cc;
                    let _e519 = n3_;
                    cc3_ = (_e518 / _e519);
                    let _e522 = f3_;
                    let _e524 = f3_;
                    let _e528 = cc3_;
                    m3_ = (min(_e522, (vec2(1f) - _e524)) * _e528);
                    let _e531 = cc3_;
                    let _e533 = cc3_;
                    c3_ = min(_e531.x, _e533.y);
                    let _e536 = i3_;
                    let _e537 = i2_;
                    let _e541 = i1_;
                    let _e544 = ((_e536 + (_e537 * 5f)) + (_e541 * 37f));
                    let _e545 = sd_2;
                    let _e551 = hash33_(vec3<f32>(_e544.x, _e544.y, (_e545 + 2.7f)));
                    h3_ = _e551;
                    let _e554 = c3_;
                    let _e555 = px_2;
                    k3a = smoothstep(1.5f, 5f, (_e554 / _e555));
                    let _e559 = c3_;
                    w3_1 = (_e559 * 0.07f);
                    let _e563 = m3_;
                    let _e565 = m3_;
                    let _e568 = w3_1;
                    let _e569 = px_2;
                    let _e570 = k3a;
                    let _e572 = w3_1;
                    let _e574 = c3_;
                    let _e578 = tech_line(min(_e563.x, _e565.y), _e568, _e569, _e570, min(((4f * _e572) / _e574), 1f));
                    let _e579 = built;
                    s3_ = (_e578 * _e579);
                }
            }
            let _e583 = c3_;
            let _e584 = px_2;
            k3_ = smoothstep(1.5f, 5f, (_e583 / _e584));
            let _e588 = h3_;
            let _e594 = hash31_(((_e588 * 91f) + vec3(3.3f)));
            hq = _e594;
            let _e596 = hq;
            hg = fract((_e596 * 17.3f));
            let _e601 = hq;
            hw = fract((_e601 * 41.7f));
            let _e606 = raster;
            let _e609 = hq;
            let _e610 = raster;
            let _e614 = k3_;
            circ = mix((_e606 * 0.75f), step(_e609, (_e610 * 0.75f)), _e614);
            let _e622 = T;
            let _e624 = px_2;
            kT = smoothstep(2f, 5f, ((1f / _e622) / _e624));
            let _e632 = kT;
            let _e635 = circ;
            if ((_e632 > 0f) && (_e635 > 0f)) {
                {
                    let _e639 = t_1;
                    let _e640 = T;
                    gT = (_e639 * _e640);
                    let _e643 = gT;
                    fT = (fract(_e643) - vec2(0.5f));
                    let _e649 = px_2;
                    let _e650 = T;
                    pxc_2 = (_e649 * _e650);
                    let _e653 = gT;
                    let _e655 = fT;
                    let _e657 = gT;
                    let _e660 = sd_2;
                    let _e661 = pxc_2;
                    let _e662 = tech_run(_e653.x, _e655.y, floor(_e657.y), _e660, _e661);
                    rh = _e662;
                    let _e664 = gT;
                    let _e666 = fT;
                    let _e668 = gT;
                    let _e673 = sd_2;
                    let _e676 = pxc_2;
                    let _e677 = tech_run(_e664.y, _e666.x, (floor(_e668.x) + 517f), (_e673 + 2f), _e676);
                    rv = _e677;
                    let _e679 = rh;
                    let _e681 = rv;
                    tr = max(_e679.x, _e681.x);
                    let _e684 = rh;
                    let _e686 = rv;
                    pad_1 = max(_e684.y, _e686.y);
                }
            }
            let _e689 = circ;
            let _e691 = tr;
            let _e692 = pad_1;
            let _e694 = kT;
            trace = (_e689 * mix(0.11f, max(_e691, _e692), _e694));
            let _e698 = circ;
            let _e700 = pad_1;
            let _e701 = kT;
            padG = (_e698 * mix(0.03f, _e700, _e701));
            let _e708 = h1_;
            let _e712 = k1_;
            let _e717 = h2_;
            let _e721 = k2_;
            let _e727 = h3_;
            let _e731 = k3_;
            tone_1 = ((mix(0.7f, (0.55f + (0.3f * _e708.z)), _e712) * mix(1f, (0.8f + (0.4f * _e717.z)), _e721)) * mix(1f, (0.86f + (0.28f * _e727.z)), _e731));
            let _e735 = vPal1_1;
            let _e736 = tone_1;
            alb_1 = (_e735 * _e736);
            let _e739 = alb_1;
            let _e740 = alb_1;
            let _e747 = k2_;
            let _e750 = h2_;
            alb_1 = mix(_e739, (_e740 * vec3<f32>(1.1f, 0.98f, 0.86f)), vec3(((0.45f * _e747) * step(0.75f, _e750.y))));
            let _e756 = alb_1;
            let _e757 = alb_1;
            let _e760 = vPal2_1;
            let _e766 = k2_;
            let _e768 = h2_;
            alb_1 = mix(_e756, (_e757 * (vec3(0.75f) + (0.5f * _e760))), vec3(((0.3f * _e766) * step(_e768.y, 0.18f))));
            let _e775 = q_5;
            let _e778 = vSeed_1;
            let _e784 = planetOctaves(22f);
            let _e787 = pfbm(((_e775 * 22f) + vec3((_e778 * 31f))), min(_e784, 5f));
            wth = _e787;
            let _e789 = alb_1;
            let _e792 = wth;
            let _e797 = built;
            alb_1 = (_e789 * ((0.75f + (0.5f * _e792)) * mix(0.82f, 1f, _e797)));
            let _e801 = alb_1;
            let _e804 = s1_;
            let _e809 = s2_;
            let _e810 = s3_;
            alb_1 = (_e801 * ((1f - (0.6f * _e804)) * (1f - (0.45f * max(_e809, _e810)))));
            let _e816 = alb_1;
            let _e817 = vPal1_1;
            let _e823 = trace;
            alb_1 = mix(_e816, ((_e817 * 1.45f) + vec3(0.05f)), vec3((_e823 * 0.55f)));
            let _e830 = n_13;
            let _e831 = params;
            let _e842 = Nw1_;
            let _e845 = R1_;
            let _e847 = tech_ringShadow(_e830, normalize((mat3x3<f32>(_e831.field_viewMatrix[0].xyz, _e831.field_viewMatrix[1].xyz, _e831.field_viewMatrix[2].xyz) * _e842)), _e845, 0.05f);
            let _e848 = k1r;
            let _e850 = n_13;
            let _e851 = params;
            let _e862 = Nw2_;
            let _e865 = R2_;
            let _e867 = tech_ringShadow(_e850, normalize((mat3x3<f32>(_e851.field_viewMatrix[0].xyz, _e851.field_viewMatrix[1].xyz, _e851.field_viewMatrix[2].xyz) * _e862)), _e865, 0.03f);
            let _e868 = k2r;
            rsh = (1f - (0.75f * ((_e847 * _e848) + (_e867 * _e868))));
            let _e874 = rsh;
            rsh = max(_e874, 0.2f);
            let _e879 = hg;
            let _e881 = k3_;
            gloss = mix(0.16f, step(0.84f, _e879), _e881);
            let _e884 = alb_1;
            let _e885 = n_13;
            let _e887 = planetShade(_e884, _e885, 0.12f);
            let _e888 = rsh;
            col_3 = (_e887 * _e888);
            let _e895 = n_13;
            let _e897 = planetSpec(_e895, 80f);
            let _e900 = gloss;
            let _e902 = n_13;
            let _e904 = planetSpec(_e902, 10f);
            let _e909 = rsh;
            spec = ((vec3<f32>(0.85f, 0.92f, 1f) * (((_e897 * 0.9f) * _e900) + (_e904 * 0.05f))) * _e909);
            let _e916 = l_2;
            vis_1 = (1f - smoothstep(-0.12f, 0.28f, _e916));
            let _e921 = built;
            let _e924 = core;
            let _e927 = hw;
            let _e929 = built;
            let _e932 = core;
            let _e936 = k3_;
            work = mix(((0.12f * _e921) * (0.3f + _e924)), step(_e927, ((0.12f * _e929) * (0.3f + _e932))), _e936);
            let _e939 = vPal2_1;
            cy = _e939;
            let _e941 = s1_;
            let _e944 = s2_;
            let _e945 = built;
            let _e950 = s3_;
            let _e954 = trace;
            let _e958 = padG;
            cyan = (((((_e941 * 0.8f) + ((_e944 * _e945) * 0.22f)) + (_e950 * 0.1f)) + (_e954 * 1.1f)) + (_e958 * 0.8f));
            let _e963 = cy;
            let _e964 = cyan;
            let _e968 = raster;
            let _e972 = work;
            let _e978 = h3_;
            em = (((_e963 * _e964) * (0.35f + (0.65f * _e968))) + (((tech_AMBER * _e972) * 0.45f) * (0.6f + (0.8f * _e978.y))));
            let _e985 = em;
            let _e986 = lichter;
            let _e989 = vis_1;
            let _e993 = popR;
            em = (_e985 * (((_e986 * 1.6f) * _e989) * (0.6f + (0.6f * _e993))));
            let _e998 = n_13;
            let _e1000 = planetFrame(_e998, 0.032f);
            qc = _e1000;
            let _e1003 = planetOctaves(3.1f);
            oc = min(_e1003, 5f);
            let _e1009 = qc;
            let _e1012 = vSeed_1;
            let _e1017 = oc;
            let _e1018 = pfbm(((_e1009 * 3.1f) + vec3((_e1012 * 7f))), _e1017);
            cl = (smoothstep(0.56f, 0.8f, _e1018) * 0.5f);
            let _e1023 = vL_1;
            let _e1025 = planetFrame(_e1023, 0.032f);
            Lb = _e1025;
            let _e1029 = qc;
            let _e1030 = Lb;
            let _e1036 = vSeed_1;
            let _e1041 = oc;
            let _e1044 = pfbm((((_e1029 + (_e1030 * 0.02f)) * 3.1f) + vec3((_e1036 * 7f))), min(_e1041, 3f));
            cs = (smoothstep(0.56f, 0.8f, _e1044) * 0.5f);
            let _e1053 = vPal2_1;
            let _e1057 = n_13;
            let _e1059 = planetShade(mix(vec3<f32>(0.78f, 0.82f, 0.88f), _e1053, vec3(0.08f)), _e1057, 0.15f);
            let _e1060 = rsh;
            cloudC = (_e1059 * _e1060);
            let _e1063 = col_3;
            let _e1064 = spec;
            let _e1068 = cs;
            let _e1072 = em;
            let _e1075 = cl;
            col_3 = (((_e1063 + _e1064) * (1f - (0.45f * _e1068))) + (_e1072 * (1f - (0.6f * _e1075))));
            let _e1080 = col_3;
            let _e1081 = cloudC;
            let _e1082 = em;
            let _e1086 = cl;
            col_3 = mix(_e1080, (_e1081 + (_e1082 * 0.15f)), vec3(_e1086));
            let _e1089 = col_3;
            let _e1094 = vPal2_1;
            let _e1099 = p_21;
            let _e1100 = d_4;
            let _e1101 = n_13;
            let _e1102 = cover_5;
            let _e1103 = planetFinish(_e1089, mix(vec3<f32>(0.55f, 0.72f, 0.98f), _e1094, vec3(0.25f)), 0.32f, _e1099, _e1100, _e1101, _e1102);
            c_2 = _e1103;
        }
    } else {
        {
            let _e1110 = vPal2_1;
            let _e1115 = p_21;
            let _e1116 = d_4;
            let _e1117 = n_13;
            let _e1118 = cover_5;
            let _e1119 = planetFinish(vec3(0f), mix(vec3<f32>(0.55f, 0.72f, 0.98f), _e1110, vec3(0.25f)), 0.32f, _e1115, _e1116, _e1117, _e1118);
            c_2 = _e1119;
        }
    }
    let _e1120 = k1r;
    if (_e1120 > 0f) {
        {
            let _e1123 = p_21;
            let _e1124 = cover_5;
            let _e1125 = Nw1_;
            let _e1126 = R1_;
            let _e1128 = params;
            let _e1135 = ringe;
            let _e1138 = vSeed_1;
            let _e1139 = tech_ring(_e1123, _e1124, _e1125, _e1126, 0.05f, (_e1128.field_uTime.x * 0.02f), (0.25f + (0.55f * _e1135)), _e1138);
            r1_ = _e1139;
            let _e1141 = r1_;
            let _e1145 = k1r;
            a_7 = ((_e1141.w * 0.85f) * _e1145);
            let _e1148 = c_2;
            let _e1151 = a_7;
            let _e1154 = r1_;
            let _e1156 = k1r;
            let _e1158 = ((_e1148.xyz * (1f - _e1151)) + (_e1154.xyz * _e1156));
            let _e1159 = c_2;
            let _e1161 = a_7;
            c_2 = vec4<f32>(_e1158.x, _e1158.y, _e1158.z, max(_e1159.w, _e1161));
        }
    }
    let _e1167 = k2r;
    if (_e1167 > 0f) {
        {
            let _e1170 = p_21;
            let _e1171 = cover_5;
            let _e1172 = Nw2_;
            let _e1173 = R2_;
            let _e1175 = params;
            let _e1183 = ringe;
            let _e1186 = vSeed_1;
            let _e1189 = tech_ring(_e1170, _e1171, _e1172, _e1173, 0.03f, (-(_e1175.field_uTime.x) * 0.014f), (0.2f + (0.6f * _e1183)), (_e1186 + 0.37f));
            r2_ = _e1189;
            let _e1191 = r2_;
            let _e1195 = k2r;
            a_8 = ((_e1191.w * 0.8f) * _e1195);
            let _e1198 = c_2;
            let _e1201 = a_8;
            let _e1204 = r2_;
            let _e1206 = k2r;
            let _e1208 = ((_e1198.xyz * (1f - _e1201)) + (_e1204.xyz * _e1206));
            let _e1209 = c_2;
            let _e1211 = a_8;
            c_2 = vec4<f32>(_e1208.x, _e1208.y, _e1208.z, max(_e1209.w, _e1211));
        }
    }
    let _e1217 = c_2;
    return _e1217;
}

fn venus_rotY(q_6: vec3<f32>, a_9: f32) -> vec3<f32> {
    var q_7: vec3<f32>;
    var a_10: f32;
    var c_3: f32;
    var s_7: f32;

    q_7 = q_6;
    a_10 = a_9;
    let _e63 = a_10;
    c_3 = cos(_e63);
    let _e66 = a_10;
    s_7 = sin(_e66);
    let _e69 = q_7;
    let _e71 = c_3;
    let _e73 = q_7;
    let _e75 = s_7;
    let _e78 = q_7;
    let _e80 = q_7;
    let _e82 = c_3;
    let _e84 = q_7;
    let _e86 = s_7;
    return vec3<f32>(((_e69.x * _e71) + (_e73.z * _e75)), _e78.y, ((_e80.z * _e82) - (_e84.x * _e86)));
}

fn planet_venus(p_22: vec2<f32>, d_5: f32, n_14: vec3<f32>, cover_6: f32) -> vec4<f32> {
    var p_23: vec2<f32>;
    var d_6: f32;
    var n_15: vec3<f32>;
    var cover_7: f32;
    var bands: f32;
    var swirl: f32;
    var haze: f32;
    var sd_3: vec3<f32>;
    var q_8: vec3<f32>;
    var u_1: vec3<f32>;
    var lat: f32;
    var alat: f32;
    var near: f32;
    var wo: f32;
    var w1_1: f32;
    var w2_1: f32;
    var phi: f32;
    var dir_1: vec2<f32>;
    var cl_1: f32;
    var arm: f32;
    var yy: f32;
    var bf: f32;
    var bnd: f32;
    var qs: vec3<f32>;
    var fo: f32;
    var fil: f32;
    var mo: f32;
    var pm: f32;
    var vort: f32 = 0f;
    var r_1: f32;
    var qv: vec3<f32>;
    var hz: f32;
    var t_2: f32;
    var light: vec3<f32>;
    var alb_2: vec3<f32>;
    var rim_1: f32;
    var hazeCol: vec3<f32>;
    var soft_4: f32;
    var col_4: vec3<f32>;
    var l_3: f32;
    var twi: f32;
    var day: f32;
    var air_2: vec3<f32>;

    p_23 = p_22;
    d_6 = d_5;
    n_15 = n_14;
    cover_7 = cover_6;
    let _e67 = cover_7;
    if (_e67 <= 0f) {
        let _e72 = vPal1_1;
        let _e82 = vLook_1;
        let _e86 = p_23;
        let _e87 = d_6;
        let _e88 = n_15;
        let _e89 = cover_7;
        let _e90 = planetFinish(vec3(0f), mix(_e72, vec3<f32>(1f, 0.92f, 0.75f), vec3(0.5f)), (0.45f + (0.5f * _e82.w)), _e86, _e87, _e88, _e89);
        return _e90;
    }
    let _e91 = vLook_1;
    bands = _e91.y;
    let _e94 = vLook_1;
    swirl = _e94.z;
    let _e97 = vLook_1;
    haze = _e97.w;
    let _e100 = vSeed_1;
    let _e103 = vSeed_1;
    let _e106 = vSeed_1;
    sd_3 = vec3<f32>((_e100 * 31.7f), (_e103 * 17.3f), (_e106 * 7.9f));
    let _e111 = n_15;
    let _e113 = planetFrame(_e111, 0.03f);
    q_8 = _e113;
    let _e115 = n_15;
    let _e117 = planetFrame(_e115, 0.045f);
    u_1 = _e117;
    let _e119 = q_8;
    lat = _e119.y;
    let _e122 = lat;
    alat = abs(_e122);
    let _e127 = vPx_1;
    near = smoothstep(6f, 40f, _e127);
    let _e131 = planetOctaves(1.6f);
    wo = min(_e131, 3f);
    let _e135 = q_8;
    let _e138 = sd_3;
    let _e140 = wo;
    let _e141 = pfbm(((_e135 * 1.6f) + _e138), _e140);
    w1_1 = (_e141 - 0.5f);
    let _e145 = q_8;
    let _e148 = sd_3;
    let _e153 = wo;
    let _e156 = pfbm((((_e145 * 1.6f) + _e148) + vec3(5.3f)), min(_e153, 2f));
    w2_1 = (_e156 - 0.5f);
    let _e160 = vSeed_1;
    phi = (_e160 * 6.2832f);
    let _e164 = phi;
    let _e166 = phi;
    dir_1 = vec2<f32>(cos(_e164), sin(_e166));
    let _e170 = q_8;
    let _e172 = dir_1;
    let _e174 = q_8;
    cl_1 = (dot(_e170.xz, _e172) / max(length(_e174.xz), 0.001f));
    let _e185 = cl_1;
    arm = (0.42f * smoothstep(0.6f, -0.8f, _e185));
    let _e189 = alat;
    let _e190 = arm;
    let _e192 = w1_1;
    let _e199 = swirl;
    yy = exp(-(pow((((_e189 - _e190) + (_e192 * 0.18f)) / (0.09f + (0.05f * (1f - _e199)))), 2f)));
    let _e209 = yy;
    let _e213 = alat;
    yy = (_e209 * (1f - smoothstep(0.55f, 0.75f, _e213)));
    let _e218 = vSeed_1;
    bf = (8f + (_e218 * 5f));
    let _e223 = lat;
    let _e229 = bf;
    let _e231 = w1_1;
    let _e234 = swirl;
    let _e239 = w2_1;
    bnd = sin((((asin(clamp(_e223, -1f, 1f)) * _e229) + (_e231 * (2f + (4f * _e234)))) + (_e239 * 2f)));
    let _e245 = bnd;
    let _e249 = lat;
    let _e250 = bf;
    let _e254 = w2_1;
    let _e261 = near;
    bnd = (((_e245 * 0.5f) + (0.25f * sin((((_e249 * _e250) * 2.3f) + (_e254 * 3f))))) * _e261);
    let _e263 = q_8;
    let _e264 = lat;
    let _e265 = lat;
    let _e269 = w2_1;
    let _e274 = swirl;
    let _e277 = venus_rotY(_e263, ((((_e264 * _e265) * 2.5f) + (_e269 * 0.8f)) * (0.4f + _e274)));
    qs = _e277;
    let _e280 = planetOctaves(12f);
    fo = min(_e280, 5f);
    let _e284 = qs;
    let _e288 = qs;
    let _e292 = qs;
    let _e297 = sd_3;
    let _e299 = w1_1;
    let _e301 = w2_1;
    let _e306 = fo;
    let _e307 = pfbm(((vec3<f32>((_e284.x * 3.5f), (_e288.y * 16f), (_e292.z * 3.5f)) + _e297) + (vec3<f32>(_e299, 0f, _e301) * 2f)), _e306);
    fil = (_e307 - 0.5f);
    let _e311 = fil;
    let _e315 = alat;
    fil = (_e311 * (1f - smoothstep(0.7f, 0.9f, _e315)));
    let _e319 = q_8;
    let _e322 = sd_3;
    let _e324 = w2_1;
    let _e325 = w1_1;
    let _e330 = planetOctaves(7f);
    let _e333 = pfbm((((_e319 * 7f) + _e322) + vec3<f32>(_e324, _e325, 0f)), min(_e330, 4f));
    mo = (_e333 - 0.5f);
    let _e339 = alat;
    pm = smoothstep(0.72f, 0.93f, _e339);
    let _e344 = pm;
    if (_e344 > 0f) {
        {
            let _e347 = q_8;
            r_1 = length(_e347.xz);
            let _e351 = q_8;
            let _e352 = r_1;
            let _e355 = swirl;
            let _e359 = lat;
            let _e362 = params;
            let _e368 = venus_rotY(_e351, (((_e352 * (8f + (6f * _e355))) * sign(_e359)) - (_e362.field_uTime.x * 0.01f)));
            qv = _e368;
            let _e370 = qv;
            let _e374 = qv;
            let _e378 = qv;
            let _e383 = sd_3;
            let _e386 = planetOctaves(6f);
            let _e389 = pfbm((vec3<f32>((_e370.x * 6f), (_e374.y * 2f), (_e378.z * 2.5f)) + _e383), min(_e386, 3f));
            let _e392 = pm;
            vort = ((_e389 - 0.5f) * _e392);
            let _e394 = vort;
            let _e399 = r_1;
            let _e405 = r_1;
            let _e410 = pm;
            let _e412 = swirl;
            vort = (_e394 + (((0.12f - ((0.35f * smoothstep(0f, 0.18f, _e399)) * (1f - smoothstep(0.18f, 0.4f, _e405)))) * _e410) * _e412));
        }
    }
    let _e415 = u_1;
    let _e419 = u_1;
    let _e423 = u_1;
    let _e428 = sd_3;
    let _e434 = planetOctaves(8f);
    let _e437 = pfbm(((vec3<f32>((_e415.x * 3f), (_e419.y * 11f), (_e423.z * 3f)) + _e428) + vec3(9.1f)), min(_e434, 4f));
    hz = _e437;
    let _e440 = bnd;
    let _e443 = bands;
    let _e448 = fil;
    let _e451 = bands;
    let _e456 = yy;
    let _e459 = swirl;
    let _e463 = near;
    let _e466 = mo;
    let _e470 = vort;
    let _e473 = swirl;
    t_2 = (((((0.62f + (_e440 * (0.05f + (0.13f * _e443)))) + (_e448 * (0.1f + (0.3f * _e451)))) - ((_e456 * (0.06f + (0.16f * _e459))) * _e463)) + (_e466 * 0.12f)) + (_e470 * (0.25f + (0.35f * _e473))));
    let _e479 = t_2;
    let _e482 = hz;
    t_2 = (_e479 - (smoothstep(0.55f, 0.8f, _e482) * 0.05f));
    let _e487 = vPal1_1;
    light = mix(_e487, vec3<f32>(1f, 0.97f, 0.88f), vec3(0.35f));
    let _e496 = vPal2_1;
    let _e497 = light;
    let _e498 = t_2;
    alb_2 = mix(_e496, _e497, vec3(clamp(_e498, 0f, 1f)));
    let _e505 = alb_2;
    let _e506 = light;
    let _e509 = hz;
    alb_2 = mix(_e505, _e506, vec3((smoothstep(0.45f, 0.75f, _e509) * 0.22f)));
    let _e516 = n_15;
    rim_1 = pow((1f - clamp(_e516.z, 0f, 1f)), 2f);
    let _e525 = light;
    hazeCol = mix(_e525, vec3<f32>(1f, 0.93f, 0.78f), vec3(0.4f));
    let _e534 = alb_2;
    let _e535 = hazeCol;
    let _e536 = rim_1;
    let _e539 = haze;
    alb_2 = mix(_e534, _e535, vec3((_e536 * (0.35f + (0.45f * _e539)))));
    let _e547 = haze;
    soft_4 = (0.22f + (0.16f * _e547));
    let _e551 = alb_2;
    let _e552 = n_15;
    let _e553 = soft_4;
    let _e554 = planetShade(_e551, _e552, _e553);
    col_4 = _e554;
    let _e556 = n_15;
    let _e557 = vL_1;
    l_3 = dot(_e556, _e557);
    let _e560 = l_3;
    let _e565 = haze;
    twi = exp(-(pow(((_e560 - 0.02f) / (0.12f + (0.08f * _e565))), 2f)));
    let _e574 = col_4;
    let _e581 = twi;
    col_4 = (_e574 * mix(vec3(1f), vec3<f32>(1.15f, 0.85f, 0.55f), vec3((_e581 * 0.45f))));
    let _e587 = n_15;
    let _e588 = soft_4;
    let _e589 = planetDay(_e587, _e588);
    day = _e589;
    let _e591 = col_4;
    let _e592 = hazeCol;
    let _e593 = rim_1;
    let _e595 = day;
    let _e597 = haze;
    let _e604 = l_3;
    col_4 = (_e591 + (((((_e592 * _e593) * _e595) * _e597) * 0.18f) * smoothstep(-0.1f, 0.5f, _e604)));
    let _e608 = vPal1_1;
    air_2 = mix(_e608, vec3<f32>(1f, 0.92f, 0.75f), vec3(0.5f));
    let _e617 = col_4;
    let _e618 = air_2;
    let _e621 = haze;
    let _e624 = p_23;
    let _e625 = d_6;
    let _e626 = n_15;
    let _e627 = cover_7;
    let _e628 = planetFinish(_e617, _e618, (0.45f + (0.5f * _e621)), _e624, _e625, _e626, _e627);
    return _e628;
}

fn poesie_pal(x: f32, a_11: vec3<f32>, b_2: vec3<f32>, c_4: vec3<f32>, e_2: vec3<f32>) -> vec3<f32> {
    var x_1: f32;
    var a_12: vec3<f32>;
    var b_3: vec3<f32>;
    var c_5: vec3<f32>;
    var e_3: vec3<f32>;
    var f_4: f32;
    var i_5: f32;
    var t_3: f32;
    var local_9: vec3<f32>;
    var local_10: vec3<f32>;
    var local_11: vec3<f32>;
    var c0_: vec3<f32>;
    var local_12: vec3<f32>;
    var local_13: vec3<f32>;
    var local_14: vec3<f32>;
    var c1_1: vec3<f32>;

    x_1 = x;
    a_12 = a_11;
    b_3 = b_2;
    c_5 = c_4;
    e_3 = e_2;
    let _e69 = x_1;
    f_4 = (fract(_e69) * 4f);
    let _e74 = f_4;
    i_5 = floor(_e74);
    let _e79 = f_4;
    t_3 = smoothstep(0.15f, 0.85f, fract(_e79));
    let _e83 = i_5;
    if (_e83 < 0.5f) {
        let _e86 = a_12;
        local_11 = _e86;
    } else {
        let _e87 = i_5;
        if (_e87 < 1.5f) {
            let _e90 = b_3;
            local_10 = _e90;
        } else {
            let _e91 = i_5;
            if (_e91 < 2.5f) {
                let _e94 = c_5;
                local_9 = _e94;
            } else {
                let _e95 = e_3;
                local_9 = _e95;
            }
            let _e97 = local_9;
            local_10 = _e97;
        }
        let _e99 = local_10;
        local_11 = _e99;
    }
    let _e101 = local_11;
    c0_ = _e101;
    let _e103 = i_5;
    if (_e103 < 0.5f) {
        let _e106 = b_3;
        local_14 = _e106;
    } else {
        let _e107 = i_5;
        if (_e107 < 1.5f) {
            let _e110 = c_5;
            local_13 = _e110;
        } else {
            let _e111 = i_5;
            if (_e111 < 2.5f) {
                let _e114 = e_3;
                local_12 = _e114;
            } else {
                let _e115 = a_12;
                local_12 = _e115;
            }
            let _e117 = local_12;
            local_13 = _e117;
        }
        let _e119 = local_13;
        local_14 = _e119;
    }
    let _e121 = local_14;
    c1_1 = _e121;
    let _e123 = c0_;
    let _e124 = c1_1;
    let _e125 = t_3;
    return mix(_e123, _e124, vec3(_e125));
}

fn poesie_lines(v: f32, width: f32) -> f32 {
    var v_1: f32;
    var width_1: f32;
    var w_4: f32;
    var dl: f32;
    var l_4: f32;

    v_1 = v;
    width_1 = width;
    let _e63 = v_1;
    let _e64 = fwidth(_e63);
    w_4 = _e64;
    let _e66 = v_1;
    dl = abs((fract(_e66) - 0.5f));
    let _e73 = width_1;
    let _e74 = width_1;
    let _e75 = w_4;
    let _e81 = dl;
    l_4 = (1f - smoothstep(_e73, (_e74 + max((_e75 * 1.3f), 0.01f)), _e81));
    let _e85 = l_4;
    let _e89 = w_4;
    return (_e85 * (1f - smoothstep(0.12f, 0.35f, _e89)));
}

fn planet_poesie(p_24: vec2<f32>, d_7: f32, n_16: vec3<f32>, cover_8: f32) -> vec4<f32> {
    var p_25: vec2<f32>;
    var d_8: f32;
    var n_17: vec3<f32>;
    var cover_9: f32;
    var kBand: f32;
    var kInk: f32;
    var kDream: f32;
    var q_9: vec3<f32>;
    var sd_4: vec3<f32>;
    var ow: f32;
    var wx: f32;
    var wy: f32;
    var qw: vec3<f32>;
    var lon: f32;
    var t_4: f32;
    var comb: f32;
    var rose: vec3<f32>;
    var lav: vec3<f32>;
    var peach: vec3<f32>;
    var mint: vec3<f32>;
    var band_1: vec3<f32>;
    var wash: vec3<f32>;
    var lum: f32;
    var fe: f32;
    var inkN: f32;
    var th_1: f32;
    var aw: f32;
    var ink: f32;
    var shore: f32;
    var inkCol: vec3<f32>;
    var s_8: f32;
    var press: f32;
    var script: f32;
    var of_: f32;
    var local_15: f32;
    var fine: f32;
    var feather: f32;
    var writing: f32;
    var alb_3: vec3<f32>;
    var strokeOnPaper: vec3<f32>;
    var strokeOnInk: vec3<f32>;
    var lit_1: f32;
    var local_16: f32;
    var gN: f32;
    var gold: f32;
    var goldCol: vec3<f32> = vec3<f32>(1f, 0.8f, 0.42f);
    var qc_1: vec3<f32>;
    var local_17: f32;
    var cN: f32;
    var cloud: f32;
    var soft_5: f32;
    var col_5: vec3<f32>;
    var day_1: f32;
    var near_1: f32;
    var gq: vec3<f32>;
    var gi: vec3<f32>;
    var gf: vec3<f32>;
    var h_3: vec3<f32>;
    var flake: f32;
    var bio: vec3<f32>;
    var night: f32;
    var bay: f32;
    var glow: f32;
    var air_3: vec3<f32>;

    p_25 = p_24;
    d_8 = d_7;
    n_17 = n_16;
    cover_9 = cover_8;
    let _e67 = cover_9;
    if (_e67 <= 0f) {
        let _e76 = vPal1_1;
        let _e82 = vLook_1;
        let _e86 = p_25;
        let _e87 = d_8;
        let _e88 = n_17;
        let _e89 = cover_9;
        let _e90 = planetFinish(vec3(0f), mix(vec3<f32>(1f, 0.66f, 0.82f), _e76, vec3(0.3f)), (0.45f + (0.25f * _e82.w)), _e86, _e87, _e88, _e89);
        return _e90;
    }
    let _e91 = vLook_1;
    kBand = _e91.y;
    let _e94 = vLook_1;
    kInk = _e94.z;
    let _e97 = vLook_1;
    kDream = _e97.w;
    let _e100 = n_17;
    let _e102 = planetFrame(_e100, 0.018f);
    q_9 = _e102;
    let _e104 = vSeed_1;
    let _e107 = vSeed_1;
    let _e110 = vSeed_1;
    sd_4 = vec3<f32>((_e104 * 37f), (_e107 * 11f), (_e110 * 23f));
    let _e116 = planetOctaves(1.25f);
    ow = min(_e116, 2f);
    let _e120 = q_9;
    let _e123 = sd_4;
    let _e125 = ow;
    let _e126 = pfbm(((_e120 * 1.25f) + _e123), _e125);
    wx = (_e126 - 0.5f);
    let _e130 = q_9;
    let _e133 = sd_4;
    let _e140 = ow;
    let _e143 = pfbm((((_e130 * 1.25f) + _e133) + vec3<f32>(5.2f, 1.3f, 8.4f)), min(_e140, 1f));
    wy = (_e143 - 0.5f);
    let _e147 = q_9;
    let _e148 = wx;
    let _e149 = wy;
    let _e150 = wx;
    qw = (_e147 + (vec3<f32>(_e148, _e149, -(_e150)) * 1.1f));
    let _e157 = qw;
    let _e159 = qw;
    lon = atan2(_e157.z, _e159.x);
    let _e163 = qw;
    let _e166 = kBand;
    let _e171 = wx;
    let _e173 = kBand;
    let _e180 = lon;
    let _e183 = wy;
    let _e190 = vSeed_1;
    t_4 = ((((_e163.y * (2f + (_e166 * 2.5f))) + (_e171 * (1.2f + (_e173 * 1.4f)))) + (0.22f * sin(((_e180 * 2f) + (_e183 * 6f))))) + (_e190 * 4f));
    let _e197 = vPx_1;
    let _e201 = kBand;
    comb = (smoothstep(40f, 120f, _e197) * (0.3f + (0.7f * _e201)));
    let _e206 = t_4;
    let _e207 = comb;
    let _e210 = lon;
    let _e213 = qw;
    let _e218 = wy;
    let _e227 = wy;
    t_4 = (_e206 + (((_e207 * 0.07f) * sin((((_e210 * 22f) + (_e213.y * 6f)) + (_e218 * 10f)))) * smoothstep(-0.1f, 0.25f, _e227)));
    let _e235 = vPal1_1;
    rose = mix(vec3<f32>(0.95f, 0.6f, 0.77f), _e235, vec3(0.45f));
    let _e244 = vPal1_1;
    lav = mix(vec3<f32>(0.68f, 0.58f, 0.95f), _e244, vec3(0.15f));
    let _e253 = vPal1_1;
    peach = mix(vec3<f32>(1f, 0.7f, 0.5f), _e253, vec3(0.15f));
    let _e262 = vPal1_1;
    mint = mix(vec3<f32>(0.52f, 0.9f, 0.78f), _e262, vec3(0.1f));
    let _e267 = t_4;
    let _e270 = rose;
    let _e271 = lav;
    let _e272 = peach;
    let _e273 = mint;
    let _e274 = poesie_pal((_e267 * 0.5f), _e270, _e271, _e272, _e273);
    band_1 = _e274;
    let _e276 = rose;
    let _e277 = lav;
    let _e279 = peach;
    let _e281 = mint;
    wash = ((((_e276 + _e277) + _e279) + _e281) * 0.25f);
    let _e286 = wash;
    let _e287 = band_1;
    let _e290 = kBand;
    band_1 = mix(_e286, _e287, vec3((0.35f + (0.65f * _e290))));
    let _e295 = band_1;
    lum = dot(_e295, vec3<f32>(0.3f, 0.55f, 0.15f));
    let _e302 = lum;
    let _e304 = band_1;
    band_1 = (clamp(mix(vec3(_e302), _e304, vec3(1.35f)), vec3(0f), vec3(1f)) * 0.88f);
    let _e315 = t_4;
    fe = fract((_e315 * 2f));
    let _e320 = band_1;
    let _e324 = kBand;
    let _e329 = fe;
    band_1 = (_e320 * (1f - ((0.05f + (0.07f * _e324)) * smoothstep(0.82f, 0.98f, _e329))));
    let _e334 = band_1;
    let _e337 = wy;
    band_1 = (_e334 * (0.94f + (0.12f * (_e337 + 0.5f))));
    let _e343 = q_9;
    let _e346 = wy;
    let _e347 = wx;
    let _e348 = wy;
    let _e353 = sd_4;
    let _e357 = planetOctaves(1.8f);
    let _e360 = pfbm((((_e343 * 1.8f) + (vec3<f32>(_e346, _e347, _e348) * 0.9f)) + _e353.zxy), min(_e357, 3f));
    inkN = _e360;
    let _e362 = inkN;
    let _e368 = t_4;
    inkN = ((_e362 * 0.75f) + (0.25f * (0.5f + (0.5f * cos(((_e368 * 3.14159f) + 1f))))));
    let _e379 = kInk;
    th_1 = (0.665f - (_e379 * 0.1f));
    let _e389 = vPx_1;
    aw = (0.012f + (0.02f * (1f - smoothstep(30f, 200f, _e389))));
    let _e395 = th_1;
    let _e396 = aw;
    let _e398 = th_1;
    let _e399 = aw;
    let _e401 = inkN;
    ink = smoothstep((_e395 - _e396), (_e398 + _e399), _e401);
    let _e404 = inkN;
    let _e405 = th_1;
    shore = exp((-(abs((_e404 - _e405))) * 38f));
    let _e413 = vPal2_1;
    let _e416 = inkN;
    let _e417 = th_1;
    inkCol = (_e413 * (0.75f + (0.5f * (_e416 - _e417))));
    let _e423 = q_9;
    let _e426 = wx;
    let _e427 = wy;
    let _e428 = wx;
    let _e433 = sd_4;
    let _e437 = planetOctaves(2.6f);
    let _e440 = pfbm((((_e423 * 2.6f) + (vec3<f32>(_e426, _e427, _e428) * 1.6f)) + _e433.yzx), min(_e437, 2.5f));
    s_8 = _e440;
    let _e444 = lon;
    let _e447 = s_8;
    let _e451 = vSeed_1;
    press = (0.5f + (0.5f * sin((((_e444 * 3f) + (_e447 * 18f)) + (_e451 * 9f)))));
    let _e459 = s_8;
    let _e464 = press;
    let _e466 = press;
    let _e469 = poesie_lines((_e459 * 16f), (0.03f + ((0.07f * _e464) * _e466)));
    let _e472 = press;
    let _e473 = wx;
    script = (_e469 * smoothstep(0.35f, 0.75f, (_e472 + _e473)));
    let _e479 = planetOctaves(9f);
    of_ = min(_e479, 2f);
    let _e483 = of_;
    if (_e483 > 0f) {
        let _e486 = q_9;
        let _e489 = sd_4;
        let _e491 = of_;
        let _e492 = pfbm(((_e486 * 9f) + _e489), _e491);
        local_15 = _e492;
    } else {
        local_15 = 0.5f;
    }
    let _e495 = local_15;
    fine = _e495;
    let _e497 = s_8;
    let _e500 = fine;
    let _e505 = poesie_lines(((_e497 * 48f) + (_e500 * 3f)), 0.04f);
    let _e508 = press;
    let _e513 = of_;
    feather = ((_e505 * smoothstep(0.3f, 0.9f, _e508)) * smoothstep(0.2f, 1f, _e513));
    let _e517 = script;
    let _e518 = feather;
    let _e527 = kDream;
    writing = (clamp((_e517 + (_e518 * 0.6f)), 0f, 1f) * (0.35f + (0.65f * _e527)));
    let _e532 = band_1;
    let _e533 = inkCol;
    let _e534 = ink;
    alb_3 = mix(_e532, _e533, vec3(_e534));
    let _e538 = vPal2_1;
    let _e539 = band_1;
    strokeOnPaper = mix(_e538, _e539, vec3(0.45f));
    let _e544 = inkCol;
    strokeOnInk = mix(_e544, vec3<f32>(0.75f, 0.72f, 1f), vec3(0.35f));
    let _e553 = alb_3;
    let _e554 = strokeOnPaper;
    let _e555 = strokeOnInk;
    let _e556 = ink;
    let _e559 = writing;
    alb_3 = mix(_e553, mix(_e554, _e555, vec3(_e556)), vec3((_e559 * 0.55f)));
    let _e564 = alb_3;
    let _e568 = s_8;
    let _e571 = ink;
    alb_3 = (_e564 * mix(1f, (0.8f + (0.45f * _e568)), _e571));
    let _e574 = n_17;
    let _e575 = vL_1;
    lit_1 = dot(_e574, _e575);
    let _e579 = planetOctaves(5f);
    let _e582 = lit_1;
    if ((_e579 > 0.3f) && (_e582 > -0.2f)) {
        let _e587 = q_9;
        let _e590 = sd_4;
        let _e594 = wx;
        let _e599 = noise3_((((_e587 * 5f) + (_e590 * 1.7f)) + (vec3(_e594) * 2f)));
        local_16 = _e599;
    } else {
        local_16 = 0f;
    }
    let _e602 = local_16;
    gN = _e602;
    let _e605 = kDream;
    let _e610 = kDream;
    let _e614 = gN;
    let _e617 = ink;
    let _e622 = kDream;
    gold = ((smoothstep((0.83f - (_e605 * 0.05f)), (0.87f - (_e610 * 0.05f)), _e614) * (1f - _e617)) * (0.25f + (0.75f * _e622)));
    let _e632 = gold;
    let _e637 = fine;
    gold = (_e632 * (0.55f + (0.9f * smoothstep(0.35f, 0.65f, _e637))));
    let _e642 = alb_3;
    let _e643 = goldCol;
    let _e646 = gold;
    alb_3 = mix(_e642, (_e643 * 0.72f), vec3((clamp(_e646, 0f, 1f) * 0.7f)));
    let _e654 = n_17;
    let _e656 = planetFrame(_e654, 0.03f);
    qc_1 = _e656;
    let _e658 = lit_1;
    if (_e658 < -0.4f) {
        local_17 = 0.5f;
    } else {
        let _e663 = qc_1;
        let _e669 = wx;
        let _e671 = wy;
        let _e676 = sd_4;
        let _e680 = planetOctaves(2.2f);
        let _e683 = pfbm((((_e663 * vec3<f32>(2f, 4.5f, 2f)) + (vec3<f32>(_e669, 0f, _e671) * 0.6f)) + _e676.zyx), min(_e680, 2.5f));
        local_17 = _e683;
    }
    let _e685 = local_17;
    cN = _e685;
    let _e689 = cN;
    let _e693 = kDream;
    cloud = (smoothstep(0.55f, 0.82f, _e689) * (0.25f + (0.45f * _e693)));
    let _e698 = alb_3;
    let _e700 = cloud;
    alb_3 = (_e698 * (1f - (_e700 * 0.22f)));
    let _e707 = kDream;
    soft_5 = (0.16f + (0.06f * _e707));
    let _e711 = alb_3;
    let _e712 = n_17;
    let _e713 = soft_5;
    let _e714 = planetShade(_e711, _e712, _e713);
    col_5 = _e714;
    let _e716 = n_17;
    let _e717 = soft_5;
    let _e718 = planetDay(_e716, _e717);
    day_1 = _e718;
    let _e720 = col_5;
    let _e725 = n_17;
    let _e727 = planetSpec(_e725, 70f);
    let _e729 = ink;
    col_5 = (_e720 + (((vec3<f32>(1f, 0.88f, 0.95f) * _e727) * _e729) * 0.35f));
    let _e734 = col_5;
    let _e735 = goldCol;
    let _e736 = n_17;
    let _e738 = planetSpec(_e736, 24f);
    let _e740 = gold;
    col_5 = (_e734 + (((_e735 * _e738) * _e740) * 0.4f));
    let _e747 = vPx_1;
    near_1 = smoothstep(260f, 520f, _e747);
    let _e750 = near_1;
    if (_e750 > 0f) {
        {
            let _e753 = q_9;
            gq = (_e753 * 70f);
            let _e757 = gq;
            gi = floor(_e757);
            let _e760 = gq;
            gf = (fract(_e760) - vec3(0.5f));
            let _e766 = gi;
            let _e770 = hash33_((_e766 + vec3(7f)));
            h_3 = _e770;
            let _e775 = gf;
            let _e776 = h_3;
            let _e787 = gold;
            let _e791 = h_3;
            flake = ((1f - smoothstep(0f, 0.12f, length((_e775 - ((_e776 - vec3(0.5f)) * 0.6f))))) * step((0.93f - (_e787 * 0.3f)), _e791.x));
            let _e796 = col_5;
            let _e797 = goldCol;
            let _e798 = flake;
            let _e800 = n_17;
            let _e802 = planetSpec(_e800, 6f);
            let _e804 = near_1;
            let _e808 = kDream;
            let _e813 = gold;
            let _e817 = ink;
            col_5 = (_e796 + ((((((_e797 * _e798) * _e802) * _e804) * (0.4f + (0.6f * _e808))) * (0.3f + _e813)) * (1f - _e817)));
        }
    }
    let _e821 = col_5;
    let _e826 = n_17;
    let _e827 = soft_5;
    let _e828 = planetShade(vec3<f32>(1f, 0.9f, 0.95f), _e826, _e827);
    let _e829 = cloud;
    col_5 = mix(_e821, _e828, vec3(_e829));
    let _e836 = vPal2_1;
    bio = mix(vec3<f32>(0.35f, 1f, 0.86f), (normalize((_e836 + vec3(0.05f))) * 1.1f), vec3(0.35f));
    let _e848 = day_1;
    night = (1f - _e848);
    let _e851 = inkN;
    let _e852 = th_1;
    bay = exp((-(max((_e851 - _e852), 0f)) * 14f));
    let _e861 = ink;
    let _e864 = bay;
    let _e868 = script;
    let _e872 = feather;
    let _e876 = shore;
    let _e879 = ink;
    glow = ((_e861 * (((0.12f + (0.4f * _e864)) + (0.9f * _e868)) + (0.5f * _e872))) + (_e876 * (0.45f + (0.25f * _e879))));
    let _e885 = col_5;
    let _e886 = bio;
    let _e887 = glow;
    let _e889 = night;
    let _e891 = kInk;
    let _e896 = cloud;
    col_5 = (_e885 + (((((_e886 * _e887) * _e889) * _e891) * 0.75f) * (1f - (_e896 * 0.6f))));
    let _e906 = vPal1_1;
    air_3 = mix(vec3<f32>(1f, 0.66f, 0.82f), _e906, vec3(0.3f));
    let _e911 = col_5;
    let _e912 = air_3;
    let _e915 = kDream;
    let _e918 = p_25;
    let _e919 = d_8;
    let _e920 = n_17;
    let _e921 = cover_9;
    let _e922 = planetFinish(_e911, _e912, (0.45f + (0.25f * _e915)), _e918, _e919, _e920, _e921);
    return _e922;
}

fn gasriese_n1_(x_2: f32) -> f32 {
    var x_3: f32;
    var i_6: f32;
    var f_5: f32;

    x_3 = x_2;
    let _e61 = x_3;
    i_6 = floor(_e61);
    let _e64 = x_3;
    f_5 = fract(_e64);
    let _e67 = f_5;
    let _e68 = f_5;
    let _e72 = f_5;
    f_5 = ((_e67 * _e68) * (3f - (2f * _e72)));
    let _e76 = i_6;
    let _e77 = hash11_(_e76);
    let _e78 = i_6;
    let _e81 = hash11_((_e78 + 1f));
    let _e82 = f_5;
    return mix(_e77, _e81, _e82);
}

fn gasriese_tA() -> f32 {
    var local_18: f32;

    let _e61 = vSeed_1;
    let _e66 = hash11_(((_e61 * 91.7f) + 3.1f));
    let _e69 = vSeed_1;
    let _e74 = hash11_(((_e69 * 13.3f) + 0.7f));
    if (_e74 > 0.5f) {
        local_18 = 1f;
    } else {
        local_18 = -1f;
    }
    let _e81 = local_18;
    return ((0.32f + (0.3f * _e66)) * _e81);
}

fn gasriese_tB() -> f32 {
    let _e59 = vSeed_1;
    let _e64 = hash11_(((_e59 * 57.1f) + 1.3f));
    return ((_e64 - 0.5f) * 1.4f);
}

fn gasriese_frame(n_18: vec3<f32>, speed_2: f32) -> vec3<f32> {
    var n_19: vec3<f32>;
    var speed_3: f32;
    var w_5: vec3<f32>;
    var t_5: f32;
    var ct_1: f32;
    var st_2: f32;
    var u_2: f32;
    var cu: f32;
    var su: f32;
    var a_13: f32;
    var c_6: f32;
    var s_9: f32;

    n_19 = n_18;
    speed_3 = speed_2;
    let _e63 = n_19;
    let _e64 = params;
    w_5 = (_e63 * mat3x3<f32>(_e64.field_viewMatrix[0].xyz, _e64.field_viewMatrix[1].xyz, _e64.field_viewMatrix[2].xyz));
    let _e77 = gasriese_tA();
    t_5 = _e77;
    let _e79 = t_5;
    ct_1 = cos(_e79);
    let _e82 = t_5;
    st_2 = sin(_e82);
    let _e85 = gasriese_tB();
    u_2 = _e85;
    let _e87 = u_2;
    cu = cos(_e87);
    let _e90 = u_2;
    su = sin(_e90);
    let _e93 = w_5;
    let _e95 = cu;
    let _e97 = w_5;
    let _e99 = su;
    let _e102 = w_5;
    let _e104 = su;
    let _e106 = w_5;
    let _e108 = cu;
    let _e111 = w_5;
    w_5 = vec3<f32>(((_e93.x * _e95) - (_e97.y * _e99)), ((_e102.x * _e104) + (_e106.y * _e108)), _e111.z);
    let _e114 = w_5;
    let _e116 = w_5;
    let _e118 = ct_1;
    let _e120 = w_5;
    let _e122 = st_2;
    let _e125 = w_5;
    let _e127 = st_2;
    let _e129 = w_5;
    let _e131 = ct_1;
    w_5 = vec3<f32>(_e114.x, ((_e116.y * _e118) - (_e120.z * _e122)), ((_e125.y * _e127) + (_e129.z * _e131)));
    let _e135 = params;
    let _e138 = speed_3;
    let _e140 = vSeed_1;
    a_13 = ((_e135.field_uTime.x * _e138) + (_e140 * 40f));
    let _e145 = a_13;
    c_6 = cos(_e145);
    let _e148 = a_13;
    s_9 = sin(_e148);
    let _e151 = w_5;
    let _e153 = c_6;
    let _e155 = w_5;
    let _e157 = s_9;
    let _e160 = w_5;
    let _e162 = w_5;
    let _e164 = c_6;
    let _e166 = w_5;
    let _e168 = s_9;
    return vec3<f32>(((_e151.x * _e153) + (_e155.z * _e157)), _e160.y, ((_e162.z * _e164) - (_e166.x * _e168)));
}

fn gasriese_axis() -> vec3<f32> {
    var t_6: f32;
    var u_3: f32;

    let _e59 = gasriese_tA();
    t_6 = _e59;
    let _e61 = gasriese_tB();
    u_3 = _e61;
    let _e63 = params;
    let _e74 = t_6;
    let _e76 = u_3;
    let _e79 = t_6;
    let _e81 = u_3;
    let _e84 = t_6;
    return normalize((mat3x3<f32>(_e63.field_viewMatrix[0].xyz, _e63.field_viewMatrix[1].xyz, _e63.field_viewMatrix[2].xyz) * vec3<f32>((cos(_e74) * sin(_e76)), (cos(_e79) * cos(_e81)), -(sin(_e84)))));
}

fn gasriese_band(a_14: f32, b_4: f32, x_4: f32, h_4: f32) -> f32 {
    var a_15: f32;
    var b_5: f32;
    var x_5: f32;
    var h_5: f32;

    a_15 = a_14;
    b_5 = b_4;
    x_5 = x_4;
    h_5 = h_4;
    let _e67 = a_15;
    let _e68 = h_5;
    let _e70 = a_15;
    let _e71 = h_5;
    let _e73 = x_5;
    let _e75 = b_5;
    let _e76 = h_5;
    let _e78 = b_5;
    let _e79 = h_5;
    let _e81 = x_5;
    return (smoothstep((_e67 - _e68), (_e70 + _e71), _e73) - smoothstep((_e75 - _e76), (_e78 + _e79), _e81));
}

fn gasriese_ring(r_2: f32, fw: f32, rc: ptr<function, vec3<f32>>) -> f32 {
    var r_3: f32;
    var fw_1: f32;
    var k_2: f32;
    var s_10: f32;
    var x_6: f32;
    var fx: f32;
    var h_6: f32;
    var C: f32;
    var B: f32;
    var A_1: f32;
    var F: f32;
    var r1_1: f32;
    var r2_1: f32;
    var r3_: f32;
    var g: f32;
    var cream: vec3<f32>;

    r_3 = r_2;
    fw_1 = fw;
    let _e64 = vLook_1;
    k_2 = _e64.w;
    let _e69 = k_2;
    let _e73 = vSeed_1;
    let _e78 = hash11_(((_e73 * 33f) + 2f));
    s_10 = (mix(0.6f, 1.05f, _e69) * (0.92f + (0.16f * _e78)));
    let _e83 = r_3;
    let _e86 = s_10;
    x_6 = ((_e83 - 1.22f) / _e86);
    let _e89 = fw_1;
    let _e90 = s_10;
    fx = (_e89 / _e90);
    let _e94 = fx;
    h_6 = (0.003f + _e94);
    let _e99 = x_6;
    let _e100 = h_6;
    let _e103 = gasriese_band(0.02f, 0.3f, _e99, (_e100 + 0.015f));
    C = (_e103 * 0.16f);
    let _e109 = x_6;
    let _e110 = h_6;
    let _e111 = gasriese_band(0.3f, 0.73f, _e109, _e110);
    let _e116 = x_6;
    B = (_e111 * mix(0.55f, 0.95f, smoothstep(0.3f, 0.62f, _e116)));
    let _e123 = x_6;
    let _e124 = h_6;
    let _e125 = gasriese_band(0.8f, 1.05f, _e123, _e124);
    let _e132 = x_6;
    let _e133 = h_6;
    let _e136 = gasriese_band(0.985f, 0.996f, _e132, (_e133 * 0.5f));
    A_1 = ((_e125 * 0.62f) * (1f - (0.9f * _e136)));
    let _e143 = x_6;
    let _e144 = h_6;
    let _e145 = gasriese_band(1.105f, 1.113f, _e143, _e144);
    F = (_e145 * 0.45f);
    let _e149 = x_6;
    let _e152 = vSeed_1;
    let _e156 = gasriese_n1_(((_e149 * 60f) + (_e152 * 50f)));
    r1_1 = _e156;
    let _e158 = x_6;
    let _e163 = gasriese_n1_(((_e158 * 230f) + 17f));
    r2_1 = _e163;
    let _e165 = x_6;
    let _e170 = gasriese_n1_(((_e165 * 900f) + 5f));
    r3_ = _e170;
    let _e174 = r1_1;
    let _e179 = fx;
    let _e189 = r2_1;
    let _e194 = fx;
    let _e204 = r3_;
    let _e209 = fx;
    g = (((1f + ((0.6f * (_e174 - 0.5f)) * clamp((1f - (_e179 * 90f)), 0f, 1f))) + ((0.55f * (_e189 - 0.5f)) * clamp((1f - (_e194 * 345f)), 0f, 1f))) + ((0.45f * (_e204 - 0.5f)) * clamp((1f - (_e209 * 1350f)), 0f, 1f)));
    let _e219 = vPal1_1;
    cream = mix(_e219, vec3<f32>(0.93f, 0.87f, 0.76f), vec3(0.6f));
    let _e232 = cream;
    let _e235 = x_6;
    let _e243 = x_6;
    let _e249 = r1_1;
    (*rc) = ((mix(vec3<f32>(0.5f, 0.48f, 0.45f), _e232, vec3(smoothstep(0.22f, 0.42f, _e235))) * mix(1f, 0.88f, smoothstep(0.78f, 0.85f, _e243))) * (0.92f + (0.16f * _e249)));
    let _e253 = C;
    let _e254 = B;
    let _e256 = A_1;
    let _e258 = F;
    let _e260 = g;
    let _e267 = k_2;
    return (clamp(((((_e253 + _e254) + _e256) + _e258) * _e260), 0f, 0.97f) * smoothstep(0f, 0.12f, _e267));
}

fn gasriese_bands(z: f32) -> f32 {
    var z_1: f32;

    z_1 = z;
    let _e63 = z_1;
    let _e66 = vSeed_1;
    let _e73 = z_1;
    let _e74 = vSeed_1;
    let _e78 = gasriese_n1_((_e73 + (_e74 * 31f)));
    return mix((0.5f + (0.5f * sin(((_e63 * 1.7f) + (_e66 * 9f))))), _e78, 0.55f);
}

fn gasriese_surface(n_20: vec3<f32>) -> vec3<f32> {
    var n_21: vec3<f32>;
    var kb: f32;
    var ks: f32;
    var qs_1: vec3<f32>;
    var grsM: f32 = 0f;
    var grsR: f32 = 1f;
    var whiteM: f32 = 0f;
    var collar: f32 = 0f;
    var i_7: i32 = 0i;
    var fi: f32;
    var on: f32;
    var h1_1: f32;
    var h2_1: f32;
    var local_19: f32;
    var local_20: f32;
    var sl_1: f32;
    var local_21: vec2<f32>;
    var sz: vec2<f32>;
    var lo: f32;
    var rxz: f32;
    var c_7: vec3<f32>;
    var e_4: vec3<f32>;
    var nn: vec3<f32>;
    var u_4: f32;
    var v_2: f32;
    var cd: f32;
    var rr: f32;
    var front: f32;
    var local_22: f32;
    var th_2: f32;
    var ct_2: f32;
    var st_3: f32;
    var u2_: f32;
    var v2_: f32;
    var rad: f32;
    var m: f32;
    var lat_1: f32;
    var bandN: f32;
    var z0_: f32;
    var flow: f32;
    var cf: f32;
    var sf: f32;
    var e0_: f32;
    var wA: f32;
    var z1_: f32;
    var e1_1: f32;
    var wB: f32;
    var z2_: f32;
    var s_11: f32;
    var e2_2: f32;
    var zone: f32;
    var D: f32;
    var tone_2: f32;
    var zoneC: vec3<f32>;
    var beltC: vec3<f32>;
    var ochre: vec3<f32>;
    var alb_4: vec3<f32>;
    var red: vec3<f32>;
    var grsC: vec3<f32>;
    var pol: f32;
    var lum_1: f32;

    n_21 = n_20;
    let _e61 = vLook_1;
    kb = _e61.y;
    let _e64 = vLook_1;
    ks = _e64.z;
    let _e67 = n_21;
    let _e69 = gasriese_frame(_e67, 0.035f);
    qs_1 = _e69;
    loop {
        let _e81 = i_7;
        if !((_e81 < 5i)) {
            break;
        }
        {
            let _e88 = i_7;
            fi = f32(_e88);
            let _e91 = ks;
            let _e94 = fi;
            on = clamp(((_e91 * 6f) - (_e94 * 1.1f)), 0f, 1f);
            let _e102 = on;
            if (_e102 <= 0f) {
                break;
            }
            let _e105 = vSeed_1;
            let _e108 = fi;
            let _e112 = hash11_(((_e105 * 71.3f) + (_e108 * 7.1f)));
            h1_1 = _e112;
            let _e114 = vSeed_1;
            let _e117 = fi;
            let _e121 = hash11_(((_e114 * 19.9f) + (_e117 * 3.3f)));
            h2_1 = _e121;
            let _e123 = i_7;
            if (_e123 == 0i) {
                let _e129 = h1_1;
                local_20 = (-0.36f + (0.1f * (_e129 - 0.5f)));
            } else {
                let _e134 = h1_1;
                if (_e134 > 0.5f) {
                    local_19 = 1f;
                } else {
                    local_19 = -1f;
                }
                let _e141 = local_19;
                let _e144 = h2_1;
                local_20 = (_e141 * (0.28f + (0.4f * _e144)));
            }
            let _e149 = local_20;
            sl_1 = _e149;
            let _e151 = i_7;
            if (_e151 == 0i) {
                let _e159 = ks;
                local_21 = (vec2<f32>(0.21f, 0.12f) * mix(0.8f, 1.1f, _e159));
            } else {
                let _e167 = h2_1;
                local_21 = (vec2<f32>(0.075f, 0.05f) * (0.7f + (0.6f * _e167)));
            }
            let _e172 = local_21;
            sz = _e172;
            let _e174 = h1_1;
            let _e177 = fi;
            lo = ((_e174 * 37f) + (_e177 * 2.1f));
            let _e183 = sl_1;
            let _e184 = sl_1;
            rxz = sqrt((1f - (_e183 * _e184)));
            let _e189 = rxz;
            let _e190 = lo;
            let _e193 = sl_1;
            let _e194 = rxz;
            let _e195 = lo;
            c_7 = vec3<f32>((_e189 * cos(_e190)), _e193, (_e194 * sin(_e195)));
            let _e200 = c_7;
            let _e204 = c_7;
            e_4 = normalize(vec3<f32>(-(_e200.z), 0f, _e204.x));
            let _e209 = e_4;
            let _e210 = c_7;
            nn = cross(_e209, _e210);
            let _e213 = qs_1;
            let _e214 = e_4;
            let _e216 = sz;
            u_4 = (dot(_e213, _e214) / _e216.x);
            let _e220 = qs_1;
            let _e221 = nn;
            let _e223 = sz;
            v_2 = (dot(_e220, _e221) / _e223.y);
            let _e227 = qs_1;
            let _e228 = c_7;
            cd = dot(_e227, _e228);
            let _e231 = u_4;
            let _e232 = u_4;
            let _e234 = v_2;
            let _e235 = v_2;
            rr = ((_e231 * _e232) + (_e234 * _e235));
            let _e240 = cd;
            front = step(0f, _e240);
            let _e243 = on;
            let _e244 = front;
            let _e246 = rr;
            let _e254 = params;
            let _e259 = fi;
            let _e265 = sl_1;
            if (_e265 < 0f) {
                local_22 = 1f;
            } else {
                local_22 = -1f;
            }
            let _e272 = local_22;
            th_2 = ((((_e243 * _e244) * exp((-(_e246) * 1.3f))) * (2.3f + (0.3f * sin(((_e254.field_uTime.x * 0.03f) + _e259))))) * _e272);
            let _e275 = th_2;
            ct_2 = cos(_e275);
            let _e278 = th_2;
            st_3 = sin(_e278);
            let _e281 = u_4;
            let _e282 = ct_2;
            let _e284 = v_2;
            let _e285 = st_3;
            u2_ = ((_e281 * _e282) - (_e284 * _e285));
            let _e289 = u_4;
            let _e290 = st_3;
            let _e292 = v_2;
            let _e293 = ct_2;
            v2_ = ((_e289 * _e290) + (_e292 * _e293));
            let _e297 = c_7;
            let _e298 = cd;
            let _e300 = e_4;
            let _e301 = u2_;
            let _e302 = sz;
            let _e307 = nn;
            let _e308 = v2_;
            let _e309 = sz;
            qs_1 = (((_e297 * _e298) + (_e300 * (_e301 * _e302.x))) + (_e307 * (_e308 * _e309.y)));
            let _e314 = rr;
            rad = sqrt(_e314);
            let _e317 = on;
            let _e318 = front;
            let _e323 = rad;
            m = ((_e317 * _e318) * (1f - smoothstep(0.72f, 1f, _e323)));
            let _e328 = collar;
            let _e329 = on;
            let _e330 = front;
            let _e332 = rad;
            collar = max(_e328, ((_e329 * _e330) * exp(-(pow(((_e332 - 1.08f) / 0.14f), 2f)))));
            let _e343 = i_7;
            if (_e343 == 0i) {
                {
                    let _e346 = m;
                    grsM = _e346;
                    let _e347 = rad;
                    grsR = _e347;
                }
            } else {
                let _e348 = whiteM;
                let _e349 = m;
                whiteM = max(_e348, _e349);
            }
        }
        continuing {
            let _e85 = i_7;
            i_7 = (_e85 + 1i);
        }
    }
    let _e351 = qs_1;
    lat_1 = _e351.y;
    let _e356 = kb;
    let _e358 = vSeed_1;
    bandN = (mix(7f, 17f, _e356) + floor((_e358 * 4f)));
    let _e364 = lat_1;
    let _e365 = bandN;
    z0_ = (_e364 * _e365);
    let _e368 = z0_;
    let _e369 = vSeed_1;
    let _e373 = gasriese_n1_((_e368 + (_e369 * 31f)));
    let _e378 = params;
    let _e383 = vSeed_1;
    flow = (((_e373 - 0.5f) * 0.16f) * sin(((_e378.field_uTime.x * 0.013f) + (_e383 * 6f))));
    let _e390 = flow;
    cf = cos(_e390);
    let _e393 = flow;
    sf = sin(_e393);
    let _e396 = qs_1;
    let _e398 = cf;
    let _e400 = qs_1;
    let _e402 = sf;
    let _e405 = qs_1;
    let _e407 = qs_1;
    let _e409 = cf;
    let _e411 = qs_1;
    let _e413 = sf;
    qs_1 = vec3<f32>(((_e396.x * _e398) + (_e400.z * _e402)), _e405.y, ((_e407.z * _e409) - (_e411.x * _e413)));
    let _e418 = z0_;
    let _e419 = gasriese_bands(_e418);
    e0_ = (1f - (abs((_e419 - 0.5f)) * 2f));
    let _e427 = qs_1;
    let _e431 = qs_1;
    let _e435 = qs_1;
    let _e440 = vSeed_1;
    let _e446 = planetOctaves(9f);
    let _e449 = pfbm((vec3<f32>((_e427.x * 3f), (_e431.y * 9f), (_e435.z * 3f)) + vec3((_e440 * 17f))), min(_e446, 5f));
    wA = _e449;
    let _e451 = z0_;
    let _e452 = wA;
    let _e457 = e0_;
    z1_ = (_e451 + ((_e452 - 0.5f) * (0.35f + (1.6f * _e457))));
    let _e464 = z1_;
    let _e465 = gasriese_bands(_e464);
    e1_1 = (1f - (abs((_e465 - 0.5f)) * 2f));
    let _e473 = qs_1;
    let _e477 = qs_1;
    let _e481 = z1_;
    let _e485 = qs_1;
    let _e494 = planetOctaves(8f);
    let _e497 = pfbm((vec3<f32>((_e473.x * 6f), ((_e477.y * 6f) + (_e481 * 0.35f)), (_e485.z * 6f)) + vec3(5.3f)), min(_e494, 7f));
    wB = _e497;
    let _e499 = z1_;
    let _e500 = wB;
    let _e505 = e1_1;
    z2_ = (_e499 + ((_e500 - 0.5f) * (0.25f + (1.4f * _e505))));
    let _e511 = z2_;
    let _e512 = gasriese_bands(_e511);
    s_11 = _e512;
    let _e515 = s_11;
    e2_2 = (1f - (abs((_e515 - 0.5f)) * 2f));
    let _e525 = s_11;
    zone = smoothstep(0.38f, 0.62f, _e525);
    let _e528 = qs_1;
    let _e532 = qs_1;
    let _e536 = z2_;
    let _e540 = qs_1;
    let _e549 = planetOctaves(22f);
    let _e552 = pfbm((vec3<f32>((_e528.x * 10f), ((_e532.y * 34f) + (_e536 * 0.5f)), (_e540.z * 10f)) + vec3(9.1f)), min(_e549, 7f));
    D = _e552;
    let _e554 = z2_;
    let _e559 = vSeed_1;
    let _e563 = gasriese_n1_((((_e554 * 0.5f) + 7f) + (_e559 * 13f)));
    tone_2 = _e563;
    let _e565 = vPal1_1;
    let _e572 = tone_2;
    zoneC = mix(_e565, vec3<f32>(0.97f, 0.94f, 0.88f), vec3((0.3f + (0.45f * _e572))));
    let _e578 = vPal2_1;
    let _e579 = vPal2_1;
    let _e585 = tone_2;
    beltC = mix(_e578, (_e579 * vec3<f32>(1.2f, 0.85f, 0.68f)), vec3(_e585));
    let _e589 = vPal1_1;
    let _e590 = vPal2_1;
    ochre = (mix(_e589, _e590, vec3(0.5f)) * vec3<f32>(1.08f, 1f, 0.82f));
    let _e600 = beltC;
    let _e601 = zoneC;
    let _e602 = zone;
    alb_4 = mix(_e600, _e601, vec3(_e602));
    let _e606 = zoneC;
    let _e607 = beltC;
    let _e611 = alb_4;
    let _e614 = kb;
    alb_4 = mix(mix(_e606, _e607, vec3(0.45f)), _e611, vec3((0.5f + (0.5f * _e614))));
    let _e619 = alb_4;
    let _e620 = ochre;
    let _e621 = e2_2;
    let _e624 = wB;
    alb_4 = mix(_e619, _e620, vec3(((_e621 * 0.4f) * _e624)));
    let _e628 = alb_4;
    let _e635 = wB;
    let _e637 = e2_2;
    alb_4 = mix(_e628, vec3<f32>(0.95f, 0.93f, 0.9f), vec3(((smoothstep(0.58f, 0.8f, _e635) * _e637) * 0.45f)));
    let _e643 = alb_4;
    let _e646 = D;
    alb_4 = (_e643 * (0.74f + (0.52f * _e646)));
    let _e650 = alb_4;
    let _e653 = vSeed_1;
    let _e659 = hash33_(vec3<f32>((_e653 * 7f), 1f, 3f));
    alb_4 = (_e650 * (vec3(1f) + (0.08f * (_e659 - vec3(0.5f)))));
    let _e667 = vPal2_1;
    red = mix(_e667, vec3<f32>(0.8f, 0.36f, 0.2f), vec3(0.6f));
    let _e676 = red;
    let _e679 = red;
    let _e684 = grsR;
    let _e690 = wB;
    let _e696 = D;
    grsC = ((mix((_e676 * 1.12f), (_e679 * 0.78f), vec3(smoothstep(0f, 0.75f, _e684))) * (0.85f + (0.3f * _e690))) * (0.9f + (0.2f * _e696)));
    let _e701 = alb_4;
    let _e702 = zoneC;
    let _e705 = collar;
    alb_4 = mix(_e701, (_e702 * 1.05f), vec3((_e705 * 0.5f)));
    let _e710 = alb_4;
    let _e711 = grsC;
    let _e712 = grsM;
    alb_4 = mix(_e710, _e711, vec3(_e712));
    let _e715 = alb_4;
    let _e722 = D;
    let _e726 = whiteM;
    alb_4 = mix(_e715, (vec3<f32>(0.96f, 0.95f, 0.92f) * (0.9f + (0.15f * _e722))), vec3(_e726));
    let _e731 = lat_1;
    pol = smoothstep(0.62f, 0.9f, abs(_e731));
    let _e735 = alb_4;
    let _e741 = zoneC;
    let _e742 = beltC;
    let _e753 = D;
    lum_1 = mix(dot(_e735, vec3<f32>(0.3f, 0.5f, 0.2f)), (dot(mix(_e741, _e742, vec3(0.5f)), vec3<f32>(0.3f, 0.5f, 0.2f)) * (0.8f + (0.4f * _e753))), 0.6f);
    let _e760 = alb_4;
    let _e765 = lum_1;
    let _e769 = wA;
    let _e775 = D;
    let _e779 = pol;
    alb_4 = mix(_e760, (((vec3<f32>(0.62f, 0.68f, 0.8f) * _e765) * (0.75f + (0.5f * _e769))) * (0.85f + (0.3f * _e775))), vec3((_e779 * 0.75f)));
    let _e784 = alb_4;
    let _e787 = n_21;
    alb_4 = (_e784 * (0.55f + (0.45f * pow(max(_e787.z, 0f), 0.4f))));
    let _e796 = alb_4;
    let _e797 = n_21;
    let _e799 = planetShade(_e796, _e797, 0.12f);
    return _e799;
}

fn planet_gasriese(p_26: vec2<f32>, d_9: f32, n_22: vec3<f32>, cover_10: f32) -> vec4<f32> {
    var p_27: vec2<f32>;
    var d_10: f32;
    var n_23: vec3<f32>;
    var cover_11: f32;
    var kr: f32;
    var A_2: vec3<f32>;
    var local_23: f32;
    var local_24: f32;
    var az: f32;
    var air_4: vec3<f32>;
    var col_6: vec3<f32> = vec3(0f);
    var la: f32;
    var t_7: f32;
    var R_4: vec3<f32>;
    var tmp: vec3<f32>;
    var o: vec4<f32>;
    var X: vec3<f32>;
    var r_4: f32;
    var fw_2: f32;
    var rc_1: vec3<f32>;
    var ro: f32;
    var la_1: f32;
    var ss: f32;
    var lit_2: f32;
    var tl: f32;
    var local_25: f32;
    var sh_1: f32;
    var ring: vec3<f32>;

    p_27 = p_26;
    d_10 = d_9;
    n_23 = n_22;
    cover_11 = cover_10;
    let _e67 = vLook_1;
    kr = _e67.w;
    let _e70 = gasriese_axis();
    A_2 = _e70;
    let _e72 = A_2;
    if (abs(_e72.z) < 0.015f) {
        let _e77 = A_2;
        if (_e77.z < 0f) {
            local_23 = -0.015f;
        } else {
            local_23 = 0.015f;
        }
        let _e85 = local_23;
        local_24 = _e85;
    } else {
        let _e86 = A_2;
        local_24 = _e86.z;
    }
    let _e89 = local_24;
    az = _e89;
    let _e95 = vPal1_1;
    air_4 = mix(vec3<f32>(0.75f, 0.82f, 0.95f), _e95, vec3(0.3f));
    let _e103 = cover_11;
    if (_e103 > 0f) {
        {
            let _e106 = n_23;
            let _e107 = gasriese_surface(_e106);
            col_6 = _e107;
            let _e108 = vL_1;
            let _e109 = A_2;
            la = dot(_e108, _e109);
            let _e112 = kr;
            let _e115 = la;
            if ((_e112 > 0.01f) && (abs(_e115) > 0.01f)) {
                {
                    let _e120 = n_23;
                    let _e121 = A_2;
                    let _e124 = la;
                    t_7 = (-(dot(_e120, _e121)) / _e124);
                    let _e127 = t_7;
                    if (_e127 > 0f) {
                        {
                            let _e130 = n_23;
                            let _e131 = t_7;
                            let _e132 = vL_1;
                            R_4 = (_e130 + (_e131 * _e132));
                            let _e137 = col_6;
                            let _e140 = R_4;
                            let _e143 = vPx_1;
                            let _e149 = gasriese_ring(length(_e140), (2f / max(_e143, 1f)), (&tmp));
                            col_6 = (_e137 * (1f - (0.85f * _e149)));
                        }
                    }
                }
            }
        }
    }
    let _e153 = col_6;
    let _e154 = air_4;
    let _e156 = p_27;
    let _e157 = d_10;
    let _e158 = n_23;
    let _e159 = cover_11;
    let _e160 = planetFinish(_e153, _e154, 0.3f, _e156, _e157, _e158, _e159);
    o = _e160;
    let _e162 = kr;
    if (_e162 <= 0.01f) {
        let _e165 = o;
        return _e165;
    }
    let _e166 = p_27;
    let _e167 = p_27;
    let _e169 = A_2;
    let _e172 = p_27;
    let _e174 = A_2;
    let _e179 = az;
    X = vec3<f32>(_e166.x, _e166.y, (-(((_e167.x * _e169.x) + (_e172.y * _e174.y))) / _e179));
    let _e185 = X;
    r_4 = length(_e185);
    let _e188 = r_4;
    let _e191 = r_4;
    if ((_e188 < 1.15f) || (_e191 > 2.6f)) {
        let _e195 = o;
        return _e195;
    }
    let _e196 = p_27;
    let _e197 = X;
    let _e199 = A_2;
    let _e202 = az;
    let _e207 = r_4;
    let _e211 = vPx_1;
    fw_2 = ((length((_e196 - ((_e197.z * _e199.xy) / vec2(_e202)))) / max(_e207, 0.001f)) / max(_e211, 1f));
    let _e217 = r_4;
    let _e218 = fw_2;
    let _e221 = gasriese_ring(_e217, _e218, (&rc_1));
    ro = _e221;
    let _e223 = A_2;
    let _e224 = vL_1;
    la_1 = dot(_e223, _e224);
    let _e230 = la_1;
    let _e231 = az;
    ss = smoothstep(-0.04f, 0.04f, (_e230 * sign(_e231)));
    let _e240 = la_1;
    let _e247 = kr;
    lit_2 = ((0.3f + (0.7f * smoothstep(0f, 0.3f, abs(_e240)))) * (1f + (0.6f * _e247)));
    let _e252 = X;
    let _e253 = vL_1;
    tl = dot(_e252, _e253);
    let _e256 = tl;
    if (_e256 < 0f) {
        let _e261 = X;
        let _e262 = tl;
        let _e263 = vL_1;
        local_25 = smoothstep(0.96f, 1.04f, length((_e261 - (_e262 * _e263))));
    } else {
        local_25 = 1f;
    }
    let _e270 = local_25;
    sh_1 = _e270;
    let _e272 = rc_1;
    let _e273 = lit_2;
    let _e275 = sh_1;
    let _e277 = ro;
    let _e281 = ro;
    let _e285 = ss;
    ring = ((((_e272 * _e273) * _e275) * _e277) * mix((0.35f * (1f - _e281)), 1f, _e285));
    let _e289 = X;
    if (_e289.z > 0f) {
        let _e293 = o;
        let _e295 = ring;
        let _e296 = o;
        let _e299 = ro;
        let _e302 = (_e295 + (_e296.xyz * (1f - _e299)));
        o.x = _e302.x;
        o.y = _e302.y;
        o.z = _e302.z;
    } else {
        let _e309 = o;
        let _e311 = o;
        let _e313 = ring;
        let _e315 = cover_11;
        let _e318 = (_e311.xyz + (_e313 * (1f - _e315)));
        o.x = _e318.x;
        o.y = _e318.y;
        o.z = _e318.z;
    }
    let _e325 = o;
    return _e325;
}

fn ozean_rot(q_10: vec3<f32>, c_8: vec3<f32>, a_16: f32) -> vec3<f32> {
    var q_11: vec3<f32>;
    var c_9: vec3<f32>;
    var a_17: f32;
    var co: f32;
    var si: f32;

    q_11 = q_10;
    c_9 = c_8;
    a_17 = a_16;
    let _e67 = a_17;
    co = cos(_e67);
    let _e70 = a_17;
    si = sin(_e70);
    let _e73 = q_11;
    let _e74 = co;
    let _e76 = c_9;
    let _e77 = q_11;
    let _e79 = si;
    let _e82 = c_9;
    let _e83 = c_9;
    let _e84 = q_11;
    let _e88 = co;
    return (((_e73 * _e74) + (cross(_e76, _e77) * _e79)) + ((_e82 * dot(_e83, _e84)) * (1f - _e88)));
}

fn ozean_eye(i_8: f32) -> vec3<f32> {
    var i_9: f32;
    var h1_2: f32;
    var h2_2: f32;
    var local_26: f32;
    var lat_2: f32;
    var lon_1: f32;
    var r_5: f32;

    i_9 = i_8;
    let _e63 = vSeed_1;
    let _e66 = i_9;
    let _e70 = hash11_(((_e63 * 91.7f) + (_e66 * 13.3f)));
    h1_2 = _e70;
    let _e72 = vSeed_1;
    let _e75 = i_9;
    let _e79 = hash11_(((_e72 * 37.1f) + (_e75 * 7.9f)));
    h2_2 = _e79;
    let _e83 = h2_2;
    let _e86 = h1_2;
    if (_e86 > 0.5f) {
        local_26 = 1f;
    } else {
        local_26 = -1f;
    }
    let _e93 = local_26;
    lat_2 = ((0.3f + (0.3f * _e83)) * _e93);
    let _e96 = h1_2;
    let _e99 = i_9;
    lon_1 = ((_e96 * 6.2832f) + (_e99 * 2.1f));
    let _e105 = lat_2;
    let _e106 = lat_2;
    r_5 = sqrt((1f - (_e105 * _e106)));
    let _e111 = lon_1;
    let _e113 = r_5;
    let _e115 = lat_2;
    let _e116 = lon_1;
    let _e118 = r_5;
    return vec3<f32>((cos(_e111) * _e113), _e115, (sin(_e116) * _e118));
}

fn ozean_cloud(cq: vec3<f32>, oct_2: f32, cumOn: f32) -> f32 {
    var cq_1: vec3<f32>;
    var oct_3: f32;
    var cumOn_1: f32;
    var t_8: vec3<f32>;
    var boost: f32 = 0f;
    var i_10: i32 = 0i;
    var c_10: vec3<f32>;
    var r_6: f32;
    var rad_1: f32;
    var k_3: f32;
    var lat_3: f32;
    var mid: f32;
    var s_12: vec3<f32>;
    var w_6: f32;
    var f_6: f32;
    var trop: f32;
    var itcz: f32;
    var thr: f32;
    var c_11: f32;
    var tc: vec3<f32>;
    var cu_1: f32;

    cq_1 = cq;
    oct_3 = oct_2;
    cumOn_1 = cumOn;
    let _e67 = cq_1;
    t_8 = _e67;
    loop {
        let _e73 = i_10;
        if !((_e73 < 3i)) {
            break;
        }
        {
            let _e80 = i_10;
            let _e82 = ozean_eye(f32(_e80));
            c_10 = _e82;
            let _e84 = t_8;
            let _e86 = c_10;
            r_6 = acos(clamp(dot(normalize(_e84), _e86), -1f, 1f));
            let _e96 = vSeed_1;
            let _e99 = i_10;
            let _e102 = hash11_(((_e96 * 5.3f) + f32(_e99)));
            rad_1 = (0.16f + (0.06f * _e102));
            let _e106 = r_6;
            let _e108 = rad_1;
            k_3 = exp((-(_e106) / _e108));
            let _e112 = t_8;
            let _e113 = c_10;
            let _e115 = k_3;
            let _e117 = c_10;
            let _e121 = ozean_rot(_e112, _e113, ((7f * _e115) * sign(_e117.y)));
            t_8 = _e121;
            let _e122 = boost;
            let _e124 = k_3;
            let _e128 = r_6;
            boost = (_e122 + ((0.32f * _e124) * smoothstep(0.012f, 0.05f, _e128)));
        }
        continuing {
            let _e77 = i_10;
            i_10 = (_e77 + 1i);
        }
    }
    let _e132 = cq_1;
    lat_3 = abs(_e132.y);
    let _e138 = lat_3;
    let _e143 = lat_3;
    mid = (smoothstep(0.35f, 0.55f, _e138) * (1f - smoothstep(0.8f, 0.95f, _e143)));
    let _e148 = t_8;
    let _e153 = mid;
    let _e160 = vSeed_1;
    s_12 = ((_e148 * vec3<f32>(3.2f, (3.2f * (1f + (1.6f * _e153))), 3.2f)) + vec3((_e160 * 23f)));
    let _e166 = t_8;
    let _e169 = vSeed_1;
    let _e174 = noise3_(((_e166 * 1.4f) + vec3((_e169 * 11f))));
    w_6 = _e174;
    let _e176 = s_12;
    let _e177 = w_6;
    s_12 = (_e176 + vec3(((_e177 - 0.5f) * 1.6f)));
    let _e184 = s_12;
    let _e185 = oct_3;
    let _e186 = pfbm(_e184, _e185);
    f_6 = _e186;
    let _e191 = lat_3;
    trop = (1f - smoothstep(0.15f, 0.42f, _e191));
    let _e195 = lat_3;
    let _e197 = lat_3;
    itcz = (exp(((-(_e195) * _e197) / 0.004f)) * 0.08f);
    let _e205 = f_6;
    let _e206 = boost;
    let _e207 = itcz;
    let _e209 = mid;
    let _e213 = trop;
    f_6 = (_e205 + (((_e206 + _e207) + (_e209 * 0.06f)) - (_e213 * 0.07f)));
    let _e220 = vLook_1;
    thr = mix(0.74f, 0.4f, _e220.y);
    let _e224 = thr;
    let _e225 = thr;
    let _e228 = f_6;
    c_11 = smoothstep(_e224, (_e225 + 0.22f), _e228);
    let _e231 = c_11;
    let _e232 = c_11;
    let _e236 = c_11;
    c_11 = ((_e231 * _e232) * (3f - (2f * _e236)));
    let _e240 = cumOn_1;
    if (_e240 > 0f) {
        {
            let _e243 = t_8;
            let _e246 = f_6;
            let _e251 = vSeed_1;
            tc = (((_e243 * 24f) + vec3((_e246 * 4f))) + vec3((_e251 * 3f)));
            let _e257 = tc;
            let _e258 = noise3_(_e257);
            let _e259 = tc;
            let _e265 = noise3_(((_e259 * 2.1f) + vec3(5f)));
            cu_1 = (_e258 * _e265);
            let _e268 = c_11;
            let _e271 = cu_1;
            let _e273 = trop;
            let _e275 = thr;
            let _e278 = thr;
            let _e279 = f_6;
            let _e282 = cumOn_1;
            c_11 = max(_e268, ((((smoothstep(0.3f, 0.55f, _e271) * _e273) * smoothstep((_e275 - 0.22f), _e278, _e279)) * _e282) * 0.7f));
        }
    }
    let _e287 = c_11;
    return clamp(_e287, 0f, 1f);
}

fn planet_ozean(p_28: vec2<f32>, d_11: f32, n_24: vec3<f32>, cover_12: f32) -> vec4<f32> {
    var p_29: vec2<f32>;
    var d_12: f32;
    var n_25: vec3<f32>;
    var cover_13: f32;
    var q_12: vec3<f32>;
    var l_5: f32;
    var tint: f32;
    var sea: vec3<f32>;
    var oL: f32;
    var h_7: f32;
    var thr_1: f32;
    var land: f32;
    var shelf: f32;
    var oR: f32;
    var reefN: f32 = 0.5f;
    var reef: f32;
    var deep: f32;
    var col_7: vec3<f32>;
    var turq: vec3<f32>;
    var sand: vec3<f32> = vec3<f32>(0.78f, 0.72f, 0.55f);
    var green: vec3<f32> = vec3<f32>(0.16f, 0.34f, 0.14f);
    var ground: vec3<f32>;
    var lat_4: f32;
    var iceBase: f32;
    var iceN: f32 = 0.5f;
    var iceLim: f32;
    var ice: f32;
    var cq_2: vec3<f32>;
    var oC: f32;
    var cumOn_2: f32;
    var cl_2: f32;
    var ls: vec3<f32>;
    var sq: vec3<f32>;
    var shK: f32;
    var local_27: f32;
    var sh_2: f32;
    var water: f32;
    var surf: vec3<f32>;
    var oW: f32;
    var wv: vec2<f32> = vec2(0f);
    var nw: vec3<f32>;
    var glint: f32;
    var cloudCol: vec3<f32>;
    var dusk: f32;

    p_29 = p_28;
    d_12 = d_11;
    n_25 = n_24;
    cover_13 = cover_12;
    let _e69 = cover_13;
    if (_e69 <= 0f) {
        let _e79 = p_29;
        let _e80 = d_12;
        let _e81 = n_25;
        let _e82 = cover_13;
        let _e83 = planetFinish(vec3(0f), vec3<f32>(0.42f, 0.66f, 1f), 0.32f, _e79, _e80, _e81, _e82);
        return _e83;
    }
    let _e84 = n_25;
    let _e85 = planetFrame(_e84, ozean_GROUND);
    q_12 = _e85;
    let _e87 = n_25;
    let _e88 = vL_1;
    l_5 = dot(_e87, _e88);
    let _e91 = vSeed_1;
    let _e94 = hash11_((_e91 * 71.3f));
    tint = (_e94 - 0.5f);
    let _e98 = vPal1_1;
    let _e100 = tint;
    let _e106 = tint;
    sea = (_e98 * vec3<f32>((1f - (_e100 * 0.12f)), 1f, (1f + (_e106 * 0.12f))));
    let _e114 = planetOctaves(2.2f);
    oL = min(_e114, 6f);
    let _e118 = q_12;
    let _e121 = vSeed_1;
    let _e126 = oL;
    let _e127 = pfbm(((_e118 * 2.2f) + vec3((_e121 * 17f))), _e126);
    h_7 = _e127;
    let _e131 = vLook_1;
    thr_1 = mix(0.8f, 0.6f, _e131.z);
    let _e135 = thr_1;
    let _e136 = thr_1;
    let _e140 = vPx_1;
    let _e147 = h_7;
    land = smoothstep(_e135, ((_e136 + 0.006f) + ((0.02f / max(_e140, 1f)) * 30f)), _e147);
    let _e150 = thr_1;
    let _e153 = thr_1;
    let _e154 = h_7;
    shelf = smoothstep((_e150 - 0.09f), _e153, _e154);
    let _e158 = planetOctaves(18f);
    oR = clamp(_e158, 0f, 1f);
    let _e165 = oR;
    let _e168 = h_7;
    let _e169 = thr_1;
    if ((_e165 > 0f) && (abs((_e168 - (_e169 - 0.025f))) < 0.015f)) {
        let _e178 = q_12;
        let _e181 = vSeed_1;
        let _e186 = noise3_(((_e178 * 18f) + vec3((_e181 * 5f))));
        let _e187 = oR;
        reefN = mix(0.5f, _e186, _e187);
    }
    let _e192 = h_7;
    let _e193 = thr_1;
    let _e202 = reefN;
    let _e205 = oR;
    reef = (((1f - smoothstep(0f, 0.012f, abs((_e192 - (_e193 - 0.025f))))) * smoothstep(0.45f, 0.7f, _e202)) * _e205);
    let _e211 = h_7;
    deep = (1f - smoothstep(0.3f, 0.52f, _e211));
    let _e215 = sea;
    let _e218 = sea;
    let _e221 = deep;
    col_7 = mix((_e215 * 0.85f), (_e218 * 0.38f), vec3(_e221));
    let _e225 = sea;
    turq = (mix(_e225, vec3<f32>(0.22f, 0.82f, 0.8f), vec3(0.65f)) * 1.25f);
    let _e236 = col_7;
    let _e237 = turq;
    let _e238 = shelf;
    let _e239 = shelf;
    col_7 = mix(_e236, _e237, vec3(((_e238 * _e239) * 0.9f)));
    let _e245 = col_7;
    let _e250 = reef;
    col_7 = mix(_e245, vec3<f32>(0.55f, 0.92f, 0.85f), vec3((_e250 * 0.8f)));
    let _e265 = sand;
    let _e266 = green;
    let _e267 = thr_1;
    let _e270 = thr_1;
    let _e273 = h_7;
    ground = mix(_e265, _e266, vec3(smoothstep((_e267 + 0.01f), (_e270 + 0.06f), _e273)));
    let _e278 = col_7;
    let _e279 = ground;
    let _e280 = land;
    col_7 = mix(_e278, _e279, vec3(_e280));
    let _e283 = q_12;
    lat_4 = abs(_e283.y);
    let _e289 = vLook_1;
    iceBase = mix(1.02f, 0.72f, _e289.w);
    let _e295 = lat_4;
    let _e296 = iceBase;
    if (_e295 > (_e296 - 0.08f)) {
        let _e301 = q_12;
        let _e304 = vSeed_1;
        let _e309 = noise3_(((_e301 * 7f) + vec3((_e304 * 9f))));
        let _e311 = planetOctaves(7f);
        iceN = mix(0.5f, _e309, clamp(_e311, 0f, 1f));
    }
    let _e316 = iceBase;
    let _e317 = iceN;
    iceLim = (_e316 + ((_e317 - 0.5f) * 0.12f));
    let _e324 = iceLim;
    let _e325 = iceLim;
    let _e328 = lat_4;
    ice = smoothstep(_e324, (_e325 + 0.025f), _e328);
    let _e331 = col_7;
    let _e336 = ice;
    col_7 = mix(_e331, vec3<f32>(0.92f, 0.95f, 0.98f), vec3(_e336));
    let _e339 = n_25;
    let _e340 = planetFrame(_e339, ozean_SKY);
    cq_2 = _e340;
    let _e343 = planetOctaves(3.2f);
    oC = min(_e343, 6f);
    let _e349 = vPx_1;
    cumOn_2 = smoothstep(60f, 160f, _e349);
    let _e352 = cq_2;
    let _e353 = oC;
    let _e354 = cumOn_2;
    let _e355 = ozean_cloud(_e352, _e353, _e354);
    cl_2 = _e355;
    let _e357 = vL_1;
    let _e358 = planetFrame(_e357, ozean_SKY);
    ls = _e358;
    let _e360 = cq_2;
    let _e361 = ls;
    let _e362 = cq_2;
    let _e363 = ls;
    let _e364 = cq_2;
    sq = normalize((_e360 + ((_e361 - (_e362 * dot(_e363, _e364))) * 0.018f)));
    let _e375 = vPx_1;
    let _e378 = cl_2;
    let _e382 = l_5;
    shK = ((smoothstep(20f, 60f, _e375) * (1f - _e378)) * step(0f, _e382));
    let _e386 = shK;
    if (_e386 > 0.01f) {
        let _e389 = sq;
        let _e390 = oC;
        let _e394 = ozean_cloud(_e389, min(_e390, 3f), 0f);
        let _e395 = shK;
        local_27 = (_e394 * _e395);
    } else {
        local_27 = 0f;
    }
    let _e399 = local_27;
    sh_2 = _e399;
    let _e402 = land;
    let _e405 = ice;
    water = ((1f - _e402) * (1f - _e405));
    let _e409 = col_7;
    let _e410 = n_25;
    let _e412 = planetShade(_e409, _e410, 0.12f);
    let _e415 = sh_2;
    surf = (_e412 * (1f - (0.45f * _e415)));
    let _e421 = planetOctaves(40f);
    oW = clamp(_e421, 0f, 1f);
    let _e429 = oW;
    let _e432 = water;
    let _e434 = cl_2;
    let _e440 = n_25;
    let _e442 = planetSpec(_e440, 14f);
    if (((_e429 > 0f) && ((_e432 * (1f - _e434)) > 0.02f)) && (_e442 > 0.02f)) {
        let _e446 = q_12;
        let _e452 = noise3_(((_e446 * 40f) + vec3(3.1f)));
        let _e453 = q_12;
        let _e459 = noise3_(((_e453 * 40f) + vec3(17.7f)));
        wv = (vec2<f32>(_e452, _e459) - vec2(0.5f));
    }
    let _e464 = n_25;
    let _e465 = wv;
    let _e468 = oW;
    let _e469 = ((_e465 * 0.08f) * _e468);
    nw = normalize((_e464 + vec3<f32>(_e469.x, _e469.y, 0f)));
    let _e477 = nw;
    let _e479 = planetSpec(_e477, 110f);
    let _e482 = n_25;
    let _e484 = planetSpec(_e482, 14f);
    glint = ((_e479 * 0.9f) + (_e484 * 0.1f));
    let _e489 = surf;
    let _e494 = glint;
    let _e496 = water;
    let _e499 = sh_2;
    surf = (_e489 + (((vec3<f32>(1f, 0.96f, 0.86f) * _e494) * _e496) * (1f - (_e499 * 0.7f))));
    let _e505 = vPal2_1;
    let _e511 = n_25;
    let _e513 = planetShade(mix(_e505, vec3(1f), vec3(0.3f)), _e511, 0.16f);
    cloudCol = _e513;
    let _e515 = surf;
    let _e516 = cloudCol;
    let _e517 = cl_2;
    col_7 = mix(_e515, _e516, vec3(_e517));
    let _e523 = l_5;
    let _e528 = l_5;
    dusk = (smoothstep(-0.12f, 0.05f, _e523) * (1f - smoothstep(0.05f, 0.3f, _e528)));
    let _e533 = col_7;
    let _e540 = dusk;
    col_7 = (_e533 * mix(vec3(1f), vec3<f32>(1.25f, 0.72f, 0.5f), vec3((_e540 * 0.6f))));
    let _e546 = col_7;
    let _e552 = p_29;
    let _e553 = d_12;
    let _e554 = n_25;
    let _e555 = cover_13;
    let _e556 = planetFinish(_e546, vec3<f32>(0.42f, 0.66f, 1f), 0.32f, _e552, _e553, _e554, _e555);
    return _e556;
}

fn wueste_face(uv_1: vec2<f32>, axis_1: f32, sgn: f32) -> vec3<f32> {
    var uv_2: vec2<f32>;
    var axis_2: f32;
    var sgn_1: f32;

    uv_2 = uv_1;
    axis_2 = axis_1;
    sgn_1 = sgn;
    let _e68 = axis_2;
    if (_e68 < 0.5f) {
        let _e71 = sgn_1;
        let _e72 = uv_2;
        let _e74 = uv_2;
        return normalize(vec3<f32>(_e71, _e72.x, _e74.y));
    }
    let _e78 = axis_2;
    if (_e78 < 1.5f) {
        let _e81 = uv_2;
        let _e83 = sgn_1;
        let _e84 = uv_2;
        return normalize(vec3<f32>(_e81.x, _e83, _e84.y));
    }
    let _e88 = uv_2;
    let _e90 = uv_2;
    let _e92 = sgn_1;
    return normalize(vec3<f32>(_e88.x, _e90.y, _e92));
}

fn wueste_trough(s_13: f32, w_7: f32, dg: ptr<function, f32>) -> f32 {
    var s_14: f32;
    var w_8: f32;
    var t_9: f32;

    s_14 = s_13;
    w_8 = w_7;
    let _e67 = w_8;
    let _e68 = s_14;
    let _e72 = w_8;
    t_9 = clamp(((_e67 - abs(_e68)) / (0.55f * _e72)), 0f, 1f);
    let _e80 = t_9;
    let _e83 = t_9;
    let _e86 = s_14;
    let _e91 = w_8;
    (*dg) = ((((6f * _e80) * (1f - _e83)) * -(sign(_e86))) / (0.55f * _e91));
    let _e94 = t_9;
    let _e95 = t_9;
    let _e99 = t_9;
    return ((_e94 * _e95) * (3f - (2f * _e99)));
}

fn wueste_craters(q_13: vec3<f32>, dens_2: f32, grad: ptr<function, vec3<f32>>, rimB: ptr<function, f32>, floorD: ptr<function, f32>) {
    var q_14: vec3<f32>;
    var dens_3: f32;
    var a_18: vec3<f32>;
    var axis_3: f32;
    var sgn_2: f32;
    var uv_3: vec2<f32>;
    var F_1: f32 = 3f;
    var i_11: i32 = 0i;
    var vis_2: f32;
    var cell: vec2<f32>;
    var h_8: vec3<f32>;
    var live: f32;
    var cuv: vec2<f32>;
    var R_5: f32;
    var m_1: f32;
    var fr: vec2<f32>;
    var c_12: vec3<f32>;
    var dv_1: vec3<f32>;
    var dist: f32;
    var r_7: f32;
    var fade: f32;
    var dep: f32;
    var rimH: f32;
    var x_7: f32;
    var ex: f32;
    var local_28: f32;
    var dh: f32;

    q_14 = q_13;
    dens_3 = dens_2;
    let _e69 = q_14;
    a_18 = abs(_e69);
    let _e75 = a_18;
    let _e77 = a_18;
    let _e80 = a_18;
    let _e82 = a_18;
    if ((_e75.x >= _e77.y) && (_e80.x >= _e82.z)) {
        {
            axis_3 = 0f;
            let _e87 = q_14;
            sgn_2 = sign(_e87.x);
            let _e90 = q_14;
            let _e92 = a_18;
            uv_3 = (_e90.yz / vec2(_e92.x));
        }
    } else {
        let _e96 = a_18;
        let _e98 = a_18;
        if (_e96.y >= _e98.z) {
            {
                axis_3 = 1f;
                let _e102 = q_14;
                sgn_2 = sign(_e102.y);
                let _e105 = q_14;
                let _e107 = a_18;
                uv_3 = (_e105.xz / vec2(_e107.y));
            }
        } else {
            {
                axis_3 = 2f;
                let _e112 = q_14;
                sgn_2 = sign(_e112.z);
                let _e115 = q_14;
                let _e117 = a_18;
                uv_3 = (_e115.xy / vec2(_e117.z));
            }
        }
    }
    loop {
        let _e125 = i_11;
        if !((_e125 < 5i)) {
            break;
        }
        {
            let _e134 = vPx_1;
            let _e137 = F_1;
            vis_2 = smoothstep(2.5f, 7f, ((_e134 * 0.2f) / _e137));
            let _e141 = vis_2;
            if (_e141 <= 0f) {
                break;
            }
            let _e144 = uv_3;
            let _e145 = F_1;
            cell = floor((_e144 * _e145));
            let _e149 = cell;
            let _e150 = axis_3;
            let _e153 = sgn_2;
            let _e157 = i_11;
            let _e165 = vSeed_1;
            let _e170 = hash33_((vec3<f32>(_e149.x, _e149.y, (((_e150 * 7f) + (_e153 * 3f)) + (f32(_e157) * 31f))) + vec3((_e165 * 41f))));
            h_8 = _e170;
            let _e172 = h_8;
            let _e176 = h_8;
            let _e182 = dens_3;
            let _e185 = i_11;
            live = step(fract(((_e172.x * 13.7f) + (_e176.y * 7.3f))), (_e182 * (0.3f + (0.1f * f32(_e185)))));
            let _e192 = cell;
            let _e197 = h_8;
            let _e201 = F_1;
            cuv = (((_e192 + vec2(0.25f)) + (0.5f * _e197.xy)) / vec2(_e201));
            let _e207 = h_8;
            let _e210 = h_8;
            let _e214 = F_1;
            R_5 = ((0.05f + ((0.15f * _e207.z) * _e210.z)) / _e214);
            let _e217 = R_5;
            let _e219 = cuv;
            let _e220 = cuv;
            let _e224 = F_1;
            m_1 = (((_e217 * (1f + dot(_e219, _e220))) * _e224) * 1.15f);
            let _e229 = cuv;
            let _e230 = F_1;
            let _e232 = cell;
            fr = ((_e229 * _e230) - _e232);
            let _e235 = live;
            let _e236 = m_1;
            let _e237 = fr;
            let _e239 = fr;
            let _e243 = fr;
            let _e247 = fr;
            live = (_e235 * step(_e236, min(min(_e237.x, _e239.y), min((1f - _e243.x), (1f - _e247.y)))));
            let _e254 = live;
            if (_e254 > 0f) {
                {
                    let _e257 = cuv;
                    let _e258 = axis_3;
                    let _e259 = sgn_2;
                    let _e260 = wueste_face(_e257, _e258, _e259);
                    c_12 = _e260;
                    let _e262 = q_14;
                    let _e263 = c_12;
                    dv_1 = (_e262 - _e263);
                    let _e266 = dv_1;
                    dist = length(_e266);
                    let _e269 = dist;
                    let _e270 = R_5;
                    r_7 = (_e269 / _e270);
                    let _e273 = r_7;
                    if (_e273 < 1.8f) {
                        {
                            let _e276 = vis_2;
                            let _e280 = r_7;
                            fade = (_e276 * (1f - smoothstep(1.4f, 1.8f, _e280)));
                            dep = 0.38f;
                            rimH = 0.09f;
                            let _e289 = r_7;
                            x_7 = (_e289 - 1f);
                            let _e293 = x_7;
                            let _e295 = x_7;
                            ex = exp(((-(_e293) * _e295) / 0.07f));
                            let _e301 = r_7;
                            if (_e301 < 1f) {
                                let _e305 = dep;
                                let _e307 = r_7;
                                local_28 = ((2f * _e305) * _e307);
                            } else {
                                local_28 = 0f;
                            }
                            let _e311 = local_28;
                            let _e312 = rimH;
                            let _e313 = ex;
                            let _e317 = x_7;
                            dh = (_e311 + ((_e312 * _e313) * ((-2f * _e317) / 0.07f)));
                            let _e324 = (*grad);
                            let _e325 = dh;
                            let _e326 = dv_1;
                            let _e328 = dist;
                            let _e333 = fade;
                            (*grad) = (_e324 + (((_e325 * _e326) / vec3(max(_e328, 0.000001f))) * _e333));
                            let _e336 = (*rimB);
                            let _e337 = ex;
                            let _e338 = fade;
                            let _e342 = h_8;
                            (*rimB) = (_e336 + ((_e337 * _e338) * (0.6f + (0.4f * _e342.y))));
                            let _e348 = (*floorD);
                            let _e352 = r_7;
                            let _e355 = fade;
                            (*floorD) = (_e348 + ((1f - smoothstep(0.35f, 0.95f, _e352)) * _e355));
                        }
                    }
                }
            }
            let _e358 = F_1;
            F_1 = (_e358 * 2.2f);
        }
        continuing {
            let _e129 = i_11;
            i_11 = (_e129 + 1i);
        }
    }
    return;
}

fn planet_wueste(p_30: vec2<f32>, d_13: f32, n_26: vec3<f32>, cover_14: f32) -> vec4<f32> {
    var p_31: vec2<f32>;
    var d_14: f32;
    var n_27: vec3<f32>;
    var cover_15: f32;
    var kr_1: f32;
    var pk: f32;
    var st_4: f32;
    var haze_1: vec3<f32>;
    var col_8: vec3<f32> = vec3(0f);
    var q_15: vec3<f32>;
    var Lb_1: vec3<f32>;
    var s_15: vec3<f32>;
    var A_3: f32;
    var D_1: f32;
    var dark: f32;
    var bright: f32;
    var dust: vec3<f32>;
    var darkC: vec3<f32>;
    var alb_5: vec3<f32>;
    var grad_1: vec3<f32> = vec3(0f);
    var lon_2: f32;
    var dl_1: f32;
    var along: f32;
    var span: f32;
    var cw: f32;
    var y0_: f32;
    var sy: f32;
    var w_9: f32;
    var dg1_: f32;
    var dg2_: f32;
    var g1_1: f32;
    var span2_: f32;
    var g2_1: f32;
    var gc: f32;
    var cvis: f32;
    var rimB_1: f32 = 0f;
    var floorD_1: f32 = 0f;
    var dv_2: f32;
    var dn: f32;
    var dir_2: vec3<f32>;
    var ph: f32;
    var dm: f32;
    var dh_1: f32;
    var local_29: f32;
    var edge_1: f32;
    var lat_5: f32;
    var cap: f32;
    var frost: f32;
    var nb: vec3<f32>;
    var l0_: f32;
    var l_6: f32;
    var soft_6: f32;
    var wr: f32;
    var lit_3: f32;
    var wm: f32;
    var rim_2: f32;
    var veil: f32;

    p_31 = p_30;
    d_14 = d_13;
    n_27 = n_26;
    cover_15 = cover_14;
    let _e70 = vLook_1;
    kr_1 = _e70.y;
    let _e73 = vLook_1;
    pk = _e73.z;
    let _e76 = vLook_1;
    st_4 = _e76.w;
    let _e83 = vPal1_1;
    haze_1 = mix(vec3<f32>(0.88f, 0.66f, 0.47f), _e83, vec3(0.25f));
    let _e91 = cover_15;
    if (_e91 > 0f) {
        {
            let _e94 = n_27;
            let _e95 = planetFrame(_e94, wueste_SPIN);
            q_15 = _e95;
            let _e97 = vL_1;
            let _e98 = planetFrame(_e97, wueste_SPIN);
            Lb_1 = _e98;
            let _e100 = q_15;
            let _e101 = vSeed_1;
            let _e104 = vSeed_1;
            let _e107 = vSeed_1;
            s_15 = (_e100 + vec3<f32>((_e101 * 17f), (_e104 * 5f), (-(_e107) * 11f)));
            let _e114 = s_15;
            let _e118 = planetOctaves(1.8f);
            let _e121 = pfbm((_e114 * 1.8f), min(_e118, 5f));
            A_3 = _e121;
            let _e123 = s_15;
            let _e126 = A_3;
            let _e132 = planetOctaves(7f);
            let _e135 = pfbm(((_e123 * 7f) + vec3((_e126 * 1.5f))), min(_e132, 8f));
            D_1 = _e135;
            let _e139 = A_3;
            let _e140 = D_1;
            dark = smoothstep(0.52f, 0.4f, (_e139 + ((_e140 - 0.5f) * 0.45f)));
            let _e150 = A_3;
            let _e151 = D_1;
            bright = smoothstep(0.55f, 0.64f, (_e150 - ((_e151 - 0.5f) * 0.15f)));
            let _e159 = vPal1_1;
            dust = (mix(_e159, vec3<f32>(0.97f, 0.78f, 0.58f), vec3(0.38f)) * 1.12f);
            let _e170 = vPal1_1;
            darkC = mix((_e170 * vec3<f32>(0.42f, 0.36f, 0.33f)), vec3<f32>(0.17f, 0.13f, 0.11f), vec3(0.35f));
            let _e184 = vPal1_1;
            let _e185 = dust;
            let _e186 = bright;
            alb_5 = mix(_e184, _e185, vec3(_e186));
            let _e190 = alb_5;
            let _e191 = darkC;
            let _e192 = dark;
            alb_5 = mix(_e190, _e191, vec3(_e192));
            let _e195 = alb_5;
            let _e198 = D_1;
            alb_5 = (_e195 * (0.84f + (0.32f * _e198)));
            let _e205 = q_15;
            let _e207 = q_15;
            lon_2 = atan2(_e205.z, _e207.x);
            let _e211 = lon_2;
            let _e212 = vSeed_1;
            let _e217 = ((_e211 - (_e212 * 6.2832f)) + 3.14159f);
            dl_1 = ((_e217 - (floor((_e217 / 6.28318f)) * 6.28318f)) - 3.14159f);
            let _e226 = dl_1;
            along = (_e226 / 0.85f);
            let _e233 = along;
            span = (1f - smoothstep(0.7f, 1f, abs(_e233)));
            let _e238 = s_15;
            let _e241 = noise3_((_e238 * 4f));
            cw = _e241;
            let _e246 = dl_1;
            let _e249 = vSeed_1;
            let _e256 = cw;
            y0_ = ((-0.13f + (0.05f * sin(((_e246 * 2.3f) + (_e249 * 9f))))) + ((_e256 - 0.5f) * 0.06f));
            let _e263 = q_15;
            let _e265 = y0_;
            sy = (_e263.y - _e265);
            let _e271 = span;
            let _e277 = D_1;
            w_9 = ((0.03f * (0.55f + (0.45f * _e271))) * (0.8f + (0.4f * _e277)));
            let _e284 = sy;
            let _e285 = w_9;
            let _e288 = wueste_trough(_e284, _e285, (&dg1_));
            g1_1 = _e288;
            let _e293 = along;
            span2_ = (1f - smoothstep(0.35f, 0.65f, abs((_e293 + 0.15f))));
            let _e300 = sy;
            let _e303 = w_9;
            let _e308 = wueste_trough((_e300 - 0.06f), (_e303 * 0.6f), (&dg2_));
            g2_1 = _e308;
            let _e310 = g1_1;
            let _e312 = g2_1;
            let _e314 = span2_;
            let _e317 = span;
            gc = ((_e310 + ((0.7f * _e312) * _e314)) * _e317);
            let _e322 = vPx_1;
            cvis = smoothstep(30f, 110f, _e322);
            let _e325 = grad_1;
            let _e328 = dg1_;
            let _e330 = dg2_;
            let _e332 = span2_;
            let _e336 = span;
            let _e338 = cvis;
            let _e344 = q_15;
            let _e345 = q_15;
            grad_1 = (_e325 + ((((-0.012f * (_e328 + ((0.7f * _e330) * _e332))) * _e336) * _e338) * (vec3<f32>(0f, 1f, 0f) - (_e344 * _e345.y))));
            let _e351 = alb_5;
            let _e352 = alb_5;
            let _e358 = gc;
            alb_5 = mix(_e351, (_e352 * vec3<f32>(0.66f, 0.6f, 0.58f)), vec3((_e358 * 0.85f)));
            let _e367 = q_15;
            let _e368 = kr_1;
            let _e371 = st_4;
            wueste_craters(_e367, (_e368 * (1f - (0.4f * _e371))), (&grad_1), (&rimB_1), (&floorD_1));
            let _e381 = alb_5;
            let _e384 = rimB_1;
            let _e391 = floorD_1;
            alb_5 = (_e381 * ((1f + (0.09f * clamp(_e384, 0f, 1.5f))) - (0.06f * clamp(_e391, 0f, 1f))));
            let _e400 = vPx_1;
            dv_2 = smoothstep(380f, 1100f, _e400);
            let _e403 = dv_2;
            if (_e403 > 0f) {
                {
                    let _e406 = s_15;
                    let _e409 = noise3_((_e406 * 26f));
                    dn = _e409;
                    let _e411 = vSeed_1;
                    let _e416 = vSeed_1;
                    dir_2 = normalize(vec3<f32>(cos((_e411 * 6.3f)), 0.35f, sin((_e416 * 6.3f))));
                    let _e423 = q_15;
                    let _e424 = dir_2;
                    let _e428 = dn;
                    ph = ((dot(_e423, _e424) * 430f) + (_e428 * 14f));
                    let _e433 = dv_2;
                    let _e436 = dn;
                    let _e439 = dark;
                    let _e440 = floorD_1;
                    let _e444 = gc;
                    dm = ((_e433 * smoothstep(0.35f, 0.65f, _e436)) * clamp(((_e439 + (_e440 * 0.6f)) + (_e444 * 0.6f)), 0f, 1f));
                    let _e453 = ph;
                    let _e457 = ph;
                    dh_1 = (cos(_e453) + (0.6f * cos((2f * _e457))));
                    let _e463 = grad_1;
                    let _e467 = dh_1;
                    let _e469 = dm;
                    let _e471 = dir_2;
                    let _e472 = q_15;
                    let _e473 = q_15;
                    let _e474 = dir_2;
                    grad_1 = (_e463 + (((0.301f * _e467) * _e469) * (_e471 - (_e472 * dot(_e473, _e474)))));
                    let _e480 = alb_5;
                    let _e483 = dm;
                    let _e487 = ph;
                    alb_5 = (_e480 * (1f - ((0.12f * _e483) * (0.5f + (0.5f * sin(_e487))))));
                }
            }
            let _e496 = pk;
            let _e498 = q_15;
            if (_e498.y < 0f) {
                local_29 = 0.05f;
            } else {
                local_29 = 0f;
            }
            let _e505 = local_29;
            edge_1 = (mix(1.06f, 0.6f, _e496) + _e505);
            let _e508 = q_15;
            let _e511 = D_1;
            let _e517 = A_3;
            lat_5 = ((abs(_e508.y) + ((_e511 - 0.5f) * 0.18f)) + ((_e517 - 0.5f) * 0.12f));
            let _e524 = edge_1;
            let _e527 = edge_1;
            let _e530 = lat_5;
            let _e533 = pk;
            cap = (smoothstep((_e524 - 0.012f), (_e527 + 0.012f), _e530) * step(0.01f, _e533));
            let _e537 = edge_1;
            let _e540 = edge_1;
            let _e541 = lat_5;
            let _e544 = cap;
            let _e548 = pk;
            frost = ((smoothstep((_e537 - 0.07f), _e540, _e541) * (1f - _e544)) * step(0.01f, _e548));
            let _e552 = alb_5;
            let _e553 = alb_5;
            let _e554 = vPal2_1;
            let _e558 = frost;
            alb_5 = mix(_e552, mix(_e553, _e554, vec3(0.35f)), vec3((_e558 * 0.6f)));
            let _e563 = alb_5;
            let _e564 = vPal2_1;
            let _e567 = D_1;
            let _e571 = cap;
            alb_5 = mix(_e563, (_e564 * (0.92f + (0.12f * _e567))), vec3(_e571));
            let _e574 = grad_1;
            let _e577 = cap;
            grad_1 = (_e574 * (1f - (0.6f * _e577)));
            let _e581 = alb_5;
            let _e583 = vSeed_1;
            let _e586 = hash11_((_e583 * 91.7f));
            alb_5 = (_e581 * (vec3(1f) + ((_e586 - 0.5f) * vec3<f32>(0.08f, 0f, -0.08f))));
            let _e598 = q_15;
            let _e599 = grad_1;
            nb = normalize((_e598 - _e599));
            let _e603 = q_15;
            let _e604 = Lb_1;
            l0_ = dot(_e603, _e604);
            let _e607 = nb;
            let _e608 = Lb_1;
            l_6 = dot(_e607, _e608);
            let _e613 = st_4;
            soft_6 = (0.06f + (0.12f * _e613));
            let _e617 = l_6;
            let _e618 = soft_6;
            let _e621 = soft_6;
            wr = clamp(((_e617 + _e618) / (1f + _e621)), 0f, 1f);
            let _e628 = wr;
            let _e629 = wr;
            let _e633 = wr;
            let _e640 = l0_;
            lit_3 = (((_e628 * _e629) * (3f - (2f * _e633))) * smoothstep(-0.14f, 0f, _e640));
            let _e644 = alb_5;
            let _e646 = lit_3;
            col_8 = (_e644 * (0.03f + (_e646 * 1.05f)));
            let _e651 = l0_;
            let _e652 = soft_6;
            let _e657 = soft_6;
            wm = clamp(((_e651 + (_e652 * 2f)) / (1f + (_e657 * 2f))), 0f, 1f);
            let _e667 = n_27;
            rim_2 = pow((1f - clamp(_e667.z, 0f, 1f)), 2f);
            let _e676 = st_4;
            let _e679 = rim_2;
            let _e686 = rim_2;
            veil = (((_e676 * (0.25f + (0.55f * _e679))) * 0.6f) + (0.08f * _e686));
            let _e690 = col_8;
            let _e691 = haze_1;
            let _e693 = wm;
            let _e694 = wm;
            let _e698 = wm;
            let _e704 = veil;
            col_8 = mix(_e690, (_e691 * (0.03f + ((_e693 * _e694) * (3f - (2f * _e698))))), vec3(clamp(_e704, 0f, 0.8f)));
        }
    }
    let _e710 = col_8;
    let _e711 = haze_1;
    let _e716 = st_4;
    let _e719 = p_31;
    let _e720 = d_14;
    let _e721 = n_27;
    let _e722 = cover_15;
    let _e723 = planetFinish(_e710, (_e711 * 1.1f), (0.2f + (0.45f * _e716)), _e719, _e720, _e721, _e722);
    return _e723;
}

fn eis_band(x_8: f32, w_10: f32, aa_1: f32) -> f32 {
    var x_9: f32;
    var w_11: f32;
    var aa_2: f32;

    x_9 = x_8;
    w_11 = w_10;
    aa_2 = aa_1;
    let _e68 = w_11;
    let _e69 = x_9;
    let _e72 = aa_2;
    let _e80 = w_11;
    let _e83 = aa_2;
    return (clamp((((_e68 - abs(_e69)) / _e72) + 0.5f), 0f, 1f) * min(1f, ((_e80 * 2f) / _e83)));
}

fn eis_ridge(col_9: vec3<f32>, x_10: f32, w_12: f32, aa_3: f32, lc_1: vec3<f32>, amt: f32, rough: ptr<function, f32>) -> vec3<f32> {
    var col_10: vec3<f32>;
    var x_11: f32;
    var w_13: f32;
    var aa_4: f32;
    var lc_2: vec3<f32>;
    var amt_1: f32;
    var halo_1: f32;
    var dark_1: f32;
    var core_1: f32;

    col_10 = col_9;
    x_11 = x_10;
    w_13 = w_12;
    aa_4 = aa_3;
    lc_2 = lc_1;
    amt_1 = amt;
    let _e75 = x_11;
    let _e76 = w_13;
    let _e79 = aa_4;
    let _e80 = eis_band(_e75, (_e76 * 2.8f), _e79);
    halo_1 = _e80;
    let _e82 = x_11;
    let _e83 = w_13;
    let _e84 = aa_4;
    let _e85 = eis_band(_e82, _e83, _e84);
    dark_1 = _e85;
    let _e87 = x_11;
    let _e88 = w_13;
    let _e91 = aa_4;
    let _e92 = eis_band(_e87, (_e88 * 0.28f), _e91);
    core_1 = _e92;
    let _e94 = col_10;
    let _e95 = col_10;
    let _e98 = lc_2;
    let _e105 = halo_1;
    let _e108 = amt_1;
    col_10 = mix(_e94, (_e95 * mix(vec3(1f), (_e98 * 1.6f), vec3(0.5f))), vec3(((_e105 * 0.45f) * _e108)));
    let _e112 = col_10;
    let _e113 = lc_2;
    let _e114 = dark_1;
    let _e117 = amt_1;
    col_10 = mix(_e112, _e113, vec3(((_e114 * 0.82f) * _e117)));
    let _e121 = col_10;
    let _e122 = col_10;
    let _e130 = core_1;
    let _e131 = amt_1;
    col_10 = mix(_e121, mix(_e122, vec3<f32>(0.9f, 0.88f, 0.84f), vec3(0.55f)), vec3(((_e130 * _e131) * 0.75f)));
    let _e137 = (*rough);
    let _e138 = dark_1;
    let _e139 = amt_1;
    (*rough) = max(_e137, (_e138 * _e139));
    let _e142 = col_10;
    return _e142;
}

fn eis_vor(x_12: vec3<f32>, cid: ptr<function, vec3<f32>>) -> vec2<f32> {
    var x_13: vec3<f32>;
    var i_12: vec3<f32>;
    var f_7: vec3<f32>;
    var f1_1: f32 = 8f;
    var f2_1: f32 = 8f;
    var k_4: i32 = 0i;
    var o_1: vec3<f32>;
    var r_8: vec3<f32>;
    var dd: f32;

    x_13 = x_12;
    let _e65 = x_13;
    i_12 = floor(_e65);
    let _e68 = x_13;
    f_7 = fract(_e68);
    let _e75 = i_12;
    (*cid) = _e75;
    loop {
        let _e78 = k_4;
        if !((_e78 < 27i)) {
            break;
        }
        {
            let _e85 = k_4;
            let _e89 = k_4;
            let _e95 = k_4;
            o_1 = (vec3<f32>(f32((_e85 % 3i)), f32(((_e89 / 3i) % 3i)), f32((_e95 / 9i))) - vec3(1f));
            let _e104 = o_1;
            let _e105 = i_12;
            let _e106 = o_1;
            let _e108 = hash33_((_e105 + _e106));
            let _e115 = f_7;
            r_8 = (((_e104 + (_e108 * 0.8f)) + vec3(0.1f)) - _e115);
            let _e118 = r_8;
            let _e119 = r_8;
            dd = dot(_e118, _e119);
            let _e122 = dd;
            let _e123 = f1_1;
            if (_e122 < _e123) {
                {
                    let _e125 = f1_1;
                    f2_1 = _e125;
                    let _e126 = dd;
                    f1_1 = _e126;
                    let _e127 = i_12;
                    let _e128 = o_1;
                    (*cid) = (_e127 + _e128);
                }
            } else {
                let _e130 = dd;
                let _e131 = f2_1;
                if (_e130 < _e131) {
                    {
                        let _e133 = dd;
                        f2_1 = _e133;
                    }
                }
            }
        }
        continuing {
            let _e82 = k_4;
            k_4 = (_e82 + 1i);
        }
    }
    let _e134 = f1_1;
    let _e135 = f2_1;
    return sqrt(vec2<f32>(_e134, _e135));
}

fn planet_eis(p_32: vec2<f32>, d_15: f32, n_28: vec3<f32>, cover_16: f32) -> vec4<f32> {
    var p_33: vec2<f32>;
    var d_16: f32;
    var n_29: vec3<f32>;
    var cover_17: f32;
    var rs_1: f32;
    var gl: f32;
    var du: f32;
    var q_16: vec3<f32>;
    var sd_5: vec3<f32>;
    var px_3: f32;
    var base: f32;
    var reg: f32;
    var ice_1: vec3<f32>;
    var brown: vec3<f32>;
    var fresh: vec3<f32>;
    var col_11: vec3<f32>;
    var rough_1: f32 = 0f;
    var wv_1: vec3<f32>;
    var qw_1: vec3<f32>;
    var cn: f32;
    var thr_2: f32;
    var cm: f32;
    var qL: vec3<f32>;
    var cid_1: vec3<f32>;
    var f_8: vec2<f32>;
    var h_9: vec3<f32>;
    var e_5: f32;
    var vis_3: f32;
    var lump: f32;
    var plate: f32;
    var matrixC: vec3<f32>;
    var plateC: vec3<f32>;
    var chaosC: vec3<f32>;
    var i_13: i32 = 0i;
    var fi_1: f32;
    var ax: vec3<f32>;
    var bx: vec3<f32>;
    var seg: f32;
    var w_14: f32;
    var amt_2: f32;
    var local_30: vec3<f32>;
    var i_14: i32 = 0i;
    var fi_2: f32;
    var ax_1: vec3<f32>;
    var t1_: vec3<f32>;
    var t2_: vec3<f32>;
    var phi_1: f32;
    var c0_1: f32;
    var k_5: f32;
    var x_14: f32;
    var seg_1: f32;
    var r_9: vec3<f32>;
    var j: i32 = 0i;
    var fj: f32;
    var s_16: f32;
    var vis_4: f32;
    var v_3: f32;
    var seg_2: f32;
    var young: bool;
    var local_31: vec3<f32>;
    var fv: f32;
    var cid_2: vec3<f32>;
    var f_9: vec2<f32>;
    var c_13: f32;
    var lit_4: vec3<f32>;
    var smooth1_: f32;
    var glint_1: f32;
    var fres: f32;

    p_33 = p_32;
    d_16 = d_15;
    n_29 = n_28;
    cover_17 = cover_16;
    let _e70 = cover_17;
    if (_e70 <= 0f) {
        let _e79 = vLook_1;
        let _e83 = p_33;
        let _e84 = d_16;
        let _e85 = n_29;
        let _e86 = cover_17;
        let _e87 = planetFinish(vec3(0f), vec3<f32>(0.62f, 0.78f, 1f), (_e79.w * 0.22f), _e83, _e84, _e85, _e86);
        return _e87;
    }
    let _e88 = vLook_1;
    rs_1 = _e88.y;
    let _e91 = vLook_1;
    gl = _e91.z;
    let _e94 = vLook_1;
    du = _e94.w;
    let _e97 = n_29;
    let _e99 = planetFrame(_e97, 0.02f);
    q_16 = _e99;
    let _e101 = vSeed_1;
    let _e104 = vSeed_1;
    let _e109 = vSeed_1;
    sd_5 = vec3<f32>((_e101 * 17f), ((_e104 * 31f) + 3f), ((_e109 * 7f) + 11f));
    let _e117 = vPx_1;
    let _e120 = n_29;
    px_3 = (1f / (max(_e117, 1f) * max(_e120.z, 0.2f)));
    let _e127 = q_16;
    let _e130 = sd_5;
    let _e133 = planetOctaves(2.2f);
    let _e136 = pfbm(((_e127 * 2.2f) + _e130), min(_e133, 5f));
    base = _e136;
    let _e138 = q_16;
    let _e141 = sd_5;
    let _e145 = noise3_(((_e138 * 1.1f) + (_e141 * 0.7f)));
    reg = _e145;
    let _e147 = vPal1_1;
    let _e148 = vPal1_1;
    let _e156 = reg;
    ice_1 = mix(_e147, (_e148 * vec3<f32>(0.9f, 0.8f, 0.68f)), vec3((smoothstep(0.4f, 0.75f, _e156) * 0.85f)));
    let _e163 = ice_1;
    let _e166 = base;
    ice_1 = (_e163 * (0.86f + (0.28f * _e166)));
    let _e170 = ice_1;
    let _e171 = vPal1_1;
    let _e172 = vPal2_1;
    let _e178 = base;
    ice_1 = mix(_e170, mix(_e171, _e172, vec3(0.45f)), vec3((smoothstep(0.52f, 0.75f, _e178) * 0.3f)));
    let _e190 = vSeed_1;
    brown = (vec3<f32>(0.5f, 0.29f, 0.16f) * (0.85f + (0.3f * _e190)));
    let _e195 = brown;
    let _e196 = vPal2_1;
    fresh = mix(_e195, (_e196 * 0.55f), vec3(0.75f));
    let _e203 = ice_1;
    col_11 = _e203;
    let _e207 = q_16;
    let _e210 = sd_5;
    let _e213 = noise3_(((_e207 * 2.7f) + _e210.yzx));
    let _e214 = q_16;
    let _e217 = sd_5;
    let _e223 = noise3_((((_e214 * 2.7f) + _e217.zxy) + vec3(4.1f)));
    let _e224 = q_16;
    let _e227 = sd_5;
    let _e232 = noise3_((((_e224 * 2.7f) + _e227) + vec3(8.3f)));
    wv_1 = (vec3<f32>(_e213, _e223, _e232) - vec3(0.5f));
    let _e238 = q_16;
    let _e239 = wv_1;
    qw_1 = normalize((_e238 + (_e239 * 0.1f)));
    let _e245 = q_16;
    let _e248 = sd_5;
    let _e255 = noise3_((((_e245 * 2.3f) + (_e248 * 1.3f)) + vec3(21f)));
    let _e258 = base;
    cn = ((_e255 * 0.75f) + (_e258 * 0.5f));
    let _e265 = rs_1;
    thr_2 = (0.81f - (0.08f * _e265));
    let _e269 = thr_2;
    let _e270 = thr_2;
    let _e273 = cn;
    let _e276 = rs_1;
    cm = (smoothstep(_e269, (_e270 + 0.06f), _e273) * step(0.02f, _e276));
    let _e280 = qw_1;
    qL = _e280;
    let _e282 = cm;
    if (_e282 > 0.001f) {
        {
            let _e286 = qw_1;
            let _e289 = sd_5;
            let _e293 = eis_vor(((_e286 * 13f) + _e289), (&cid_1));
            f_8 = _e293;
            let _e295 = cid_1;
            let _e296 = hash33_(_e295);
            h_9 = _e296;
            let _e298 = f_8;
            let _e300 = f_8;
            e_5 = (_e298.y - _e300.x);
            let _e306 = vPx_1;
            vis_3 = smoothstep(25f, 80f, _e306);
            let _e309 = qw_1;
            let _e312 = sd_5;
            let _e315 = noise3_(((_e309 * 40f) + _e312.yxz));
            let _e320 = vPx_1;
            lump = ((_e315 - 0.5f) * smoothstep(120f, 300f, _e320));
            let _e325 = px_3;
            let _e332 = e_5;
            let _e334 = cm;
            let _e337 = lump;
            let _e343 = h_9;
            plate = (smoothstep(0f, (((_e325 * 13f) * 2.5f) + 0.03f), ((_e332 - (0.3f * _e334)) + (_e337 * 0.14f))) * step(0.35f, _e343.y));
            let _e348 = qL;
            let _e349 = h_9;
            let _e355 = cm;
            let _e357 = vis_3;
            qL = (_e348 + ((((_e349 - vec3(0.5f)) * 0.05f) * _e355) * _e357));
            let _e360 = brown;
            let _e361 = ice_1;
            let _e364 = lump;
            let _e371 = base;
            matrixC = (mix(_e360, _e361, vec3((0.3f + (0.3f * _e364)))) * (0.8f + (0.35f * _e371)));
            let _e376 = ice_1;
            let _e377 = ice_1;
            let _e384 = h_9;
            let _e391 = h_9;
            plateC = (mix(_e376, (_e377 * vec3<f32>(0.93f, 0.85f, 0.76f)), vec3((0.5f * _e384.z))) * (0.88f + (0.22f * _e391.x)));
            let _e397 = matrixC;
            let _e398 = plateC;
            let _e400 = plate;
            let _e401 = vis_3;
            chaosC = mix(_e397, _e398, vec3(mix(0.55f, _e400, _e401)));
            let _e406 = col_11;
            let _e407 = chaosC;
            let _e408 = cm;
            col_11 = mix(_e406, _e407, vec3(_e408));
            let _e411 = rough_1;
            let _e412 = cm;
            let _e415 = plate;
            let _e419 = vis_3;
            rough_1 = max(_e411, (_e412 * mix(0.6f, (1f - (_e415 * 0.6f)), _e419)));
        }
    }
    loop {
        let _e425 = i_13;
        if !((_e425 < 5i)) {
            break;
        }
        {
            let _e432 = i_13;
            fi_1 = f32(_e432);
            let _e435 = fi_1;
            let _e438 = vSeed_1;
            let _e443 = hash33_(vec3<f32>((_e435 * 7.1f), (_e438 * 97f), 3.1f));
            ax = normalize((_e443 - vec3(0.5f)));
            let _e449 = ax;
            let _e450 = fi_1;
            let _e452 = vSeed_1;
            let _e456 = hash33_(vec3<f32>(_e450, 5f, (_e452 * 13f)));
            bx = normalize(cross(_e449, normalize((_e456 - vec3(0.5f)))));
            let _e467 = qL;
            let _e468 = bx;
            seg = smoothstep(-0.35f, 0.25f, dot(_e467, _e468));
            let _e475 = fi_1;
            let _e476 = vSeed_1;
            let _e480 = hash11_((_e475 + (_e476 * 9f)));
            w_14 = (0.0065f * (0.7f + (0.6f * _e480)));
            let _e485 = seg;
            let _e488 = rs_1;
            let _e490 = fi_1;
            let _e498 = cm;
            amt_2 = ((_e485 * smoothstep(0.1f, 0.4f, (_e488 + ((0.15f * _e490) / 5f)))) * (1f - (_e498 * 0.6f)));
            let _e504 = col_11;
            let _e505 = qL;
            let _e506 = ax;
            let _e508 = w_14;
            let _e509 = px_3;
            let _e510 = i_13;
            if (_e510 == 3i) {
                let _e513 = fresh;
                local_30 = _e513;
            } else {
                let _e514 = brown;
                local_30 = _e514;
            }
            let _e516 = local_30;
            let _e517 = amt_2;
            let _e520 = eis_ridge(_e504, dot(_e505, _e506), _e508, _e509, _e516, _e517, (&rough_1));
            col_11 = _e520;
        }
        continuing {
            let _e429 = i_13;
            i_13 = (_e429 + 1i);
        }
    }
    loop {
        let _e523 = i_14;
        if !((_e523 < 2i)) {
            break;
        }
        {
            let _e530 = i_14;
            fi_2 = (f32(_e530) + 10f);
            let _e535 = fi_2;
            let _e538 = vSeed_1;
            let _e543 = hash33_(vec3<f32>((_e535 * 3.3f), (_e538 * 51f), 8.7f));
            ax_1 = normalize((_e543 - vec3(0.5f)));
            let _e549 = ax_1;
            t1_ = normalize(cross(_e549, vec3<f32>(0.31f, 0.83f, 0.46f)));
            let _e557 = ax_1;
            let _e558 = t1_;
            t2_ = cross(_e557, _e558);
            let _e561 = qL;
            let _e562 = t2_;
            let _e564 = qL;
            let _e565 = t1_;
            phi_1 = atan2(dot(_e561, _e562), dot(_e564, _e565));
            let _e571 = fi_2;
            let _e572 = vSeed_1;
            let _e574 = hash11_((_e571 + _e572));
            c0_1 = (0.25f + (0.5f * _e574));
            let _e579 = fi_2;
            let _e582 = vSeed_1;
            let _e584 = hash11_(((_e579 * 2f) + _e582));
            k_5 = (9f + floor((_e584 * 6f)));
            let _e590 = qL;
            let _e591 = ax_1;
            let _e593 = c0_1;
            let _e597 = phi_1;
            let _e598 = k_5;
            x_14 = ((dot(_e590, _e591) - _e593) - (0.035f * (1f - abs(sin(((_e597 * _e598) * 0.5f))))));
            let _e610 = phi_1;
            let _e611 = fi_2;
            let _e612 = hash11_(_e611);
            seg_1 = smoothstep(0.2f, 0.6f, ((sin((_e610 + (_e612 * 6.28f))) * 0.5f) + 0.5f));
            let _e623 = col_11;
            let _e624 = x_14;
            let _e626 = px_3;
            let _e627 = brown;
            let _e628 = seg_1;
            let _e631 = rs_1;
            let _e636 = eis_ridge(_e623, _e624, 0.0035f, _e626, _e627, (_e628 * smoothstep(0.25f, 0.55f, _e631)), (&rough_1));
            col_11 = _e636;
        }
        continuing {
            let _e527 = i_14;
            i_14 = (_e527 + 1i);
        }
    }
    let _e637 = qL;
    r_9 = _e637;
    loop {
        let _e641 = j;
        if !((_e641 < 5i)) {
            break;
        }
        {
            let _e648 = j;
            fj = f32(_e648);
            let _e653 = fj;
            s_16 = (4f * pow(2.55f, _e653));
            let _e657 = r_9;
            r_9 = (ROT3_ * _e657);
            let _e661 = vPx_1;
            let _e662 = s_16;
            let _e666 = fj;
            let _e670 = fj;
            let _e673 = rs_1;
            vis_4 = (smoothstep(5f, 14f, (_e661 / _e662)) * smoothstep((0.05f * _e666), (0.2f + (0.15f * _e670)), _e673));
            let _e677 = vis_4;
            if (_e677 > 0f) {
                {
                    let _e680 = r_9;
                    let _e681 = s_16;
                    let _e684 = s_16;
                    let _e687 = s_16;
                    let _e690 = sd_5;
                    let _e692 = fj;
                    let _e697 = noise3_((((_e680 * vec3<f32>((_e681 * 0.08f), (_e684 * 0.35f), _e687)) + _e690) + vec3((_e692 * 7.3f))));
                    v_3 = _e697;
                    let _e701 = r_9;
                    let _e702 = s_16;
                    let _e706 = sd_5;
                    let _e709 = fj;
                    let _e714 = noise3_(((((_e701 * _e702) * 0.35f) + _e706.zxy) + vec3((_e709 * 3.1f))));
                    seg_2 = smoothstep(0.38f, 0.58f, _e714);
                    let _e717 = fj;
                    let _e720 = vSeed_1;
                    let _e724 = hash11_(((_e717 * 3.7f) + (_e720 * 5f)));
                    let _e727 = j;
                    young = ((_e724 > 0.55f) || (_e727 >= 3i));
                    let _e732 = col_11;
                    let _e733 = v_3;
                    let _e737 = px_3;
                    let _e738 = s_16;
                    let _e742 = young;
                    if _e742 {
                        let _e743 = fresh;
                        local_31 = _e743;
                    } else {
                        let _e744 = brown;
                        local_31 = _e744;
                    }
                    let _e746 = local_31;
                    let _e747 = vis_4;
                    let _e748 = seg_2;
                    let _e752 = fj;
                    let _e758 = eis_ridge(_e732, (_e733 - 0.5f), 0.016f, ((_e737 * _e738) * 0.6f), _e746, ((_e747 * _e748) * (0.9f - (0.08f * _e752))), (&rough_1));
                    col_11 = _e758;
                }
            }
        }
        continuing {
            let _e645 = j;
            j = (_e645 + 1i);
        }
    }
    let _e761 = vPx_1;
    let _e765 = rs_1;
    fv = (smoothstep(4f, 10f, (_e761 / 90f)) * _e765);
    let _e768 = fv;
    if (_e768 > 0f) {
        {
            let _e772 = qL;
            let _e775 = base;
            let _e780 = sd_5;
            let _e784 = eis_vor((((_e772 * 90f) + vec3((_e775 * 1.5f))) + _e780), (&cid_2));
            f_9 = _e784;
            let _e786 = f_9;
            let _e788 = f_9;
            let _e792 = px_3;
            let _e797 = eis_band((_e786.y - _e788.x), 0.06f, ((_e792 * 90f) * 1.5f));
            let _e798 = fv;
            let _e802 = cid_2;
            let _e804 = cid_2;
            let _e809 = cid_2;
            let _e814 = hash11_(((_e802.x + (_e804.y * 7f)) + (_e809.z * 13f)));
            c_13 = ((_e797 * _e798) * (0.4f + (0.6f * _e814)));
            let _e819 = col_11;
            let _e820 = fresh;
            let _e823 = c_13;
            col_11 = mix(_e819, (_e820 * 0.9f), vec3((_e823 * 0.7f)));
            let _e828 = rough_1;
            let _e829 = c_13;
            rough_1 = max(_e828, _e829);
        }
    }
    let _e831 = col_11;
    let _e832 = n_29;
    let _e834 = planetShade(_e831, _e832, 0.03f);
    lit_4 = _e834;
    let _e837 = rough_1;
    smooth1_ = (1f - clamp(_e837, 0f, 1f));
    let _e843 = n_29;
    let _e846 = gl;
    let _e848 = planetSpec(_e843, mix(60f, 700f, _e846));
    let _e849 = gl;
    let _e853 = smooth1_;
    let _e859 = base;
    let _e861 = gl;
    glint_1 = (((_e848 * _e849) * (0.2f + (0.8f * _e853))) * smoothstep(0.3f, 0.75f, (_e859 + (0.15f * _e861))));
    let _e868 = n_29;
    let _e876 = gl;
    let _e880 = n_29;
    let _e882 = planetDay(_e880, 0.05f);
    let _e884 = smooth1_;
    fres = ((((pow((1f - clamp(_e868.z, 0f, 1f)), 4f) * _e876) * 0.3f) * _e882) * _e884);
    let _e887 = lit_4;
    let _e892 = glint_1;
    let _e896 = vPal2_1;
    let _e902 = fres;
    lit_4 = (_e887 + (((vec3<f32>(1f, 0.97f, 0.92f) * _e892) * 1.2f) + (mix(_e896, vec3(1f), vec3(0.55f)) * _e902)));
    let _e906 = lit_4;
    let _e911 = du;
    let _e914 = p_33;
    let _e915 = d_16;
    let _e916 = n_29;
    let _e917 = cover_17;
    let _e918 = planetFinish(_e906, vec3<f32>(0.62f, 0.78f, 1f), (_e911 * 0.22f), _e914, _e915, _e916, _e917);
    return _e918;
}

fn lava_vor(x_15: vec3<f32>) -> vec3<f32> {
    var x_16: vec3<f32>;
    var i_15: vec3<f32>;
    var f_10: vec3<f32>;
    var f1_2: f32 = 8f;
    var f2_2: f32 = 8f;
    var id_1: f32 = 0f;
    var a_19: i32 = -1i;
    var b_6: i32;
    var c_14: i32;
    var g_1: vec3<f32>;
    var o_2: vec3<f32>;
    var r_10: vec3<f32>;
    var dd_1: f32;

    x_16 = x_15;
    let _e64 = x_16;
    i_15 = floor(_e64);
    let _e67 = x_16;
    f_10 = fract(_e67);
    loop {
        let _e79 = a_19;
        if !((_e79 <= 1i)) {
            break;
        }
        b_6 = -1i;
        loop {
            let _e89 = b_6;
            if !((_e89 <= 1i)) {
                break;
            }
            c_14 = -1i;
            loop {
                let _e99 = c_14;
                if !((_e99 <= 1i)) {
                    break;
                }
                {
                    let _e106 = a_19;
                    let _e108 = b_6;
                    let _e110 = c_14;
                    g_1 = vec3<f32>(f32(_e106), f32(_e108), f32(_e110));
                    let _e114 = i_15;
                    let _e115 = g_1;
                    let _e117 = hash33_((_e114 + _e115));
                    o_2 = _e117;
                    let _e119 = g_1;
                    let _e124 = o_2;
                    let _e127 = f_10;
                    r_10 = (((_e119 + vec3(0.05f)) + (0.9f * _e124)) - _e127);
                    let _e130 = r_10;
                    let _e131 = r_10;
                    dd_1 = dot(_e130, _e131);
                    let _e134 = dd_1;
                    let _e135 = f1_2;
                    if (_e134 < _e135) {
                        {
                            let _e137 = f1_2;
                            f2_2 = _e137;
                            let _e138 = dd_1;
                            f1_2 = _e138;
                            let _e139 = o_2;
                            id_1 = _e139.z;
                        }
                    } else {
                        let _e141 = dd_1;
                        let _e142 = f2_2;
                        if (_e141 < _e142) {
                            {
                                let _e144 = dd_1;
                                f2_2 = _e144;
                            }
                        }
                    }
                }
                continuing {
                    let _e103 = c_14;
                    c_14 = (_e103 + 1i);
                }
            }
            continuing {
                let _e93 = b_6;
                b_6 = (_e93 + 1i);
            }
        }
        continuing {
            let _e83 = a_19;
            a_19 = (_e83 + 1i);
        }
    }
    let _e145 = f1_2;
    f1_2 = sqrt(_e145);
    let _e147 = f2_2;
    f2_2 = sqrt(_e147);
    let _e149 = f1_2;
    let _e150 = f2_2;
    let _e151 = f1_2;
    let _e153 = id_1;
    return vec3<f32>(_e149, (_e150 - _e151), _e153);
}

fn lava_glow(t_10: f32) -> vec3<f32> {
    var t_11: f32;
    var deep_1: vec3<f32>;
    var hot: vec3<f32>;
    var c_15: vec3<f32>;

    t_11 = t_10;
    let _e64 = vPal2_1;
    let _e65 = vPal2_1;
    let _e67 = vPal2_1;
    deep_1 = ((((_e64 * _e65) * _e67) * 0.55f) + vec3<f32>(0.04f, 0f, 0f));
    let _e77 = vPal2_1;
    hot = mix(_e77, vec3<f32>(1f, 0.94f, 0.78f), vec3(0.8f));
    let _e86 = deep_1;
    let _e87 = vPal2_1;
    let _e90 = t_11;
    c_15 = mix(_e86, _e87, vec3(smoothstep(0f, 0.55f, _e90)));
    let _e95 = c_15;
    let _e96 = hot;
    let _e99 = t_11;
    c_15 = mix(_e95, _e96, vec3(smoothstep(0.6f, 1f, _e99)));
    let _e103 = c_15;
    let _e108 = t_11;
    return (_e103 * (0.2f + (0.8f * smoothstep(0f, 0.5f, _e108))));
}

fn lava_spots(q_17: vec3<f32>) -> vec3<f32> {
    var q_18: vec3<f32>;
    var g_2: vec3<f32>;
    var i_16: vec3<f32>;
    var core_2: f32 = 0f;
    var ring_1: f32 = 0f;
    var halo_2: f32 = 0f;
    var a_20: i32 = -1i;
    var b_7: i32;
    var c_16: i32;
    var cc_1: vec3<f32>;
    var h_10: vec3<f32>;
    var pt: vec3<f32>;
    var r_11: f32;
    var R_6: f32;
    var rr_1: f32;

    q_18 = q_17;
    let _e64 = q_18;
    g_2 = (_e64 * 2.3f);
    let _e68 = g_2;
    i_16 = floor(_e68);
    loop {
        let _e80 = a_20;
        if !((_e80 <= 1i)) {
            break;
        }
        b_7 = -1i;
        loop {
            let _e90 = b_7;
            if !((_e90 <= 1i)) {
                break;
            }
            c_16 = -1i;
            loop {
                let _e100 = c_16;
                if !((_e100 <= 1i)) {
                    break;
                }
                {
                    let _e107 = i_16;
                    let _e108 = a_20;
                    let _e110 = b_7;
                    let _e112 = c_16;
                    cc_1 = (_e107 + vec3<f32>(f32(_e108), f32(_e110), f32(_e112)));
                    let _e117 = cc_1;
                    let _e121 = vSeed_1;
                    let _e126 = hash33_(((_e117 + vec3(71.3f)) + vec3((_e121 * 13f))));
                    h_10 = _e126;
                    let _e128 = h_10;
                    let _e132 = cc_1;
                    if ((_e128.x > 0.16f) || (abs((length((_e132 + vec3(0.5f))) - 2.3f)) > 0.5f)) {
                        continue;
                    }
                    let _e143 = cc_1;
                    let _e148 = cc_1;
                    let _e152 = hash33_((_e148 + vec3(5.1f)));
                    pt = normalize(((_e143 + vec3(0.2f)) + (0.6f * _e152)));
                    let _e157 = q_18;
                    let _e158 = pt;
                    r_11 = length((_e157 - _e158));
                    let _e164 = h_10;
                    R_6 = (0.06f + (0.1f * _e164.y));
                    let _e169 = core_2;
                    let _e170 = r_11;
                    let _e172 = r_11;
                    let _e176 = h_10;
                    core_2 = max(_e169, exp(((-(_e170) * _e172) / (0.00025f + (0.0006f * _e176.z)))));
                    let _e183 = halo_2;
                    let _e185 = R_6;
                    let _e188 = R_6;
                    let _e191 = r_11;
                    let _e196 = h_10;
                    halo_2 = max(_e183, ((1f - smoothstep((_e185 * 0.15f), (_e188 * 0.6f), _e191)) * (0.6f + (0.4f * _e196.z))));
                    let _e202 = r_11;
                    let _e203 = R_6;
                    let _e205 = R_6;
                    let _e208 = h_10;
                    rr_1 = ((_e202 - _e203) / (_e205 * (0.22f + (0.6f * _e208.x))));
                    let _e215 = ring_1;
                    let _e216 = rr_1;
                    let _e218 = rr_1;
                    let _e223 = h_10;
                    let _e230 = R_6;
                    let _e231 = r_11;
                    ring_1 = max(_e215, ((exp((-(_e216) * _e218)) * (0.5f + (0.5f * _e223.y))) + ((1f - smoothstep(0f, _e230, _e231)) * 0.25f)));
                }
                continuing {
                    let _e104 = c_16;
                    c_16 = (_e104 + 1i);
                }
            }
            continuing {
                let _e94 = b_7;
                b_7 = (_e94 + 1i);
            }
        }
        continuing {
            let _e84 = a_20;
            a_20 = (_e84 + 1i);
        }
    }
    let _e238 = core_2;
    let _e239 = ring_1;
    let _e240 = halo_2;
    return vec3<f32>(_e238, _e239, _e240);
}

fn planet_lava(p_34: vec2<f32>, d_17: f32, n_30: vec3<f32>, cover_18: f32) -> vec4<f32> {
    var p_35: vec2<f32>;
    var d_18: f32;
    var n_31: vec3<f32>;
    var cover_19: f32;
    var glut: f32;
    var risse: f32;
    var asche: f32;
    var sd_6: vec3<f32>;
    var q_19: vec3<f32>;
    var px_4: f32;
    var wo_1: f32;
    var w_15: vec3<f32>;
    var sc: f32;
    var v_4: vec3<f32>;
    var aa_5: f32;
    var act: f32;
    var cw_1: f32;
    var ce: f32;
    var crack: f32;
    var tc_1: f32;
    var warm: f32;
    var ct_3: f32;
    var L: f32;
    var lt: f32;
    var lake: f32;
    var drift: f32;
    var molten: f32;
    var shore_1: f32;
    var fine_1: f32 = 0f;
    var kf: f32;
    var s2_1: f32;
    var v2_1: vec3<f32>;
    var a2_: f32;
    var c2_1: f32;
    var e2_3: f32;
    var sp: vec3<f32>;
    var pul: f32;
    var plateK: f32;
    var alb_6: vec3<f32>;
    var dust_1: f32;
    var sulphur: vec3<f32>;
    var col_12: vec3<f32>;
    var tg: f32;
    var em_1: vec3<f32>;
    var lk: vec3<f32>;
    var qa: vec3<f32>;
    var af: f32;
    var ash: f32;
    var ashLit: vec3<f32>;
    var under: vec3<f32>;
    var rim_3: f32;
    var air_5: vec3<f32>;

    p_35 = p_34;
    d_18 = d_17;
    n_31 = n_30;
    cover_19 = cover_18;
    let _e70 = cover_19;
    if (_e70 <= 0f) {
        let _e79 = vPal2_1;
        let _e86 = p_35;
        let _e87 = d_18;
        let _e88 = n_31;
        let _e89 = cover_19;
        let _e90 = planetFinish(vec3(0f), mix(vec3<f32>(0.42f, 0.13f, 0.06f), (_e79 * 0.45f), vec3(0.35f)), 0.32f, _e86, _e87, _e88, _e89);
        return _e90;
    }
    let _e91 = vLook_1;
    glut = _e91.y;
    let _e94 = vLook_1;
    risse = _e94.z;
    let _e97 = vLook_1;
    asche = _e97.w;
    let _e100 = vSeed_1;
    let _e103 = vSeed_1;
    let _e106 = vSeed_1;
    sd_6 = vec3<f32>((_e100 * 31.7f), (_e103 * 17.3f), (_e106 * 7.9f));
    let _e111 = n_31;
    let _e113 = planetFrame(_e111, 0.018f);
    q_19 = _e113;
    let _e115 = vPx_1;
    px_4 = max(_e115, 1f);
    let _e120 = planetOctaves(3f);
    wo_1 = min(_e120, 2f);
    let _e124 = q_19;
    let _e127 = sd_6;
    let _e129 = wo_1;
    let _e130 = pfbm(((_e124 * 3f) + _e127), _e129);
    let _e131 = q_19;
    let _e134 = sd_6;
    let _e139 = wo_1;
    let _e140 = pfbm((((_e131 * 3f) + _e134) + vec3(19.1f)), _e139);
    let _e141 = q_19;
    let _e144 = sd_6;
    let _e149 = wo_1;
    let _e150 = pfbm((((_e141 * 3f) + _e144) + vec3(37.7f)), _e149);
    w_15 = (vec3<f32>(_e130, _e140, _e150) - vec3(0.5f));
    let _e158 = vSeed_1;
    sc = mix(3.4f, 5.2f, _e158);
    let _e161 = q_19;
    let _e162 = sc;
    let _e164 = w_15;
    let _e168 = sd_6;
    let _e170 = lava_vor((((_e161 * _e162) + (_e164 * 1.3f)) + _e168));
    v_4 = _e170;
    let _e172 = sc;
    let _e173 = px_4;
    aa_5 = ((_e172 / _e173) * 1.6f);
    let _e181 = w_15;
    let _e183 = risse;
    act = smoothstep(-0.16f, 0.16f, (_e181.x + ((_e183 - 0.5f) * 0.25f)));
    let _e193 = risse;
    let _e195 = act;
    let _e201 = w_15;
    let _e203 = w_15;
    cw_1 = ((mix(0.02f, 0.11f, _e193) * _e195) * (0.4f + (1.2f * smoothstep(0f, 0.3f, (_e201.x + (_e203.z * 0.5f))))));
    let _e213 = cw_1;
    let _e214 = aa_5;
    ce = (max(_e213, _e214) + 0.0001f);
    let _e221 = ce;
    let _e222 = v_4;
    let _e226 = cw_1;
    let _e227 = ce;
    crack = ((1f - smoothstep(0f, _e221, _e222.y)) * (_e226 / _e227));
    let _e232 = v_4;
    let _e234 = ce;
    tc_1 = clamp((1f - (_e232.y / _e234)), 0f, 1f);
    let _e241 = tc_1;
    let _e246 = cw_1;
    tc_1 = (_e241 * (0.55f + (0.45f * smoothstep(0.05f, 0.14f, _e246))));
    let _e253 = ce;
    let _e258 = v_4;
    let _e263 = crack;
    let _e266 = act;
    warm = (((1f - smoothstep(0f, ((_e253 * 2.5f) + 0.04f), _e258.y)) * (1f - _e263)) * _e266);
    let _e269 = q_19;
    let _e270 = sc;
    let _e274 = w_15;
    let _e278 = sd_6;
    let _e280 = sc;
    let _e283 = planetOctaves((_e280 * 3f));
    let _e286 = pfbm(((((_e269 * _e270) * 3f) + (_e274 * 2f)) + _e278), min(_e283, 6f));
    ct_3 = _e286;
    let _e288 = q_19;
    let _e291 = sd_6;
    let _e295 = w_15;
    let _e300 = planetOctaves(1.7f);
    let _e303 = pfbm((((_e288 * 1.7f) + (_e291 * 0.7f)) + (_e295 * 0.7f)), min(_e300, 3f));
    L = _e303;
    let _e306 = risse;
    lt = (0.645f - (_e306 * 0.07f));
    let _e311 = lt;
    let _e314 = lt;
    let _e317 = L;
    lake = smoothstep((_e311 - 0.012f), (_e314 + 0.012f), _e317);
    let _e320 = q_19;
    let _e321 = sc;
    let _e325 = sd_6;
    let _e327 = params;
    let _e333 = params;
    let _e340 = noise3_(((((_e320 * _e321) * 2f) + _e325) + vec3<f32>((_e327.field_uTime.x * 0.012f), 0f, (_e333.field_uTime.x * 0.008f))));
    drift = _e340;
    let _e345 = ct_3;
    let _e346 = drift;
    molten = (1f - smoothstep(0.38f, 0.55f, (_e345 + ((_e346 - 0.5f) * 0.35f))));
    let _e355 = lt;
    let _e358 = lt;
    let _e359 = L;
    let _e362 = lt;
    let _e365 = lt;
    let _e368 = L;
    shore_1 = (smoothstep((_e355 - 0.03f), _e358, _e359) * (1f - smoothstep((_e362 + 0.005f), (_e365 + 0.035f), _e368)));
    let _e377 = px_4;
    kf = smoothstep(110f, 380f, _e377);
    let _e380 = kf;
    if (_e380 > 0f) {
        {
            let _e383 = sc;
            s2_1 = (_e383 * 4f);
            let _e387 = q_19;
            let _e388 = s2_1;
            let _e390 = w_15;
            let _e394 = sd_6;
            let _e398 = ct_3;
            let _e405 = lava_vor(((((_e387 * _e388) + (_e390 * 3f)) + (_e394 * 1.7f)) + vec3(((_e398 - 0.5f) * 0.6f))));
            v2_1 = _e405;
            let _e407 = s2_1;
            let _e408 = px_4;
            a2_ = ((_e407 / _e408) * 1.6f);
            let _e415 = risse;
            c2_1 = mix(0.03f, 0.08f, _e415);
            let _e418 = c2_1;
            let _e419 = a2_;
            e2_3 = max(_e418, _e419);
            let _e424 = e2_3;
            let _e425 = v2_1;
            let _e429 = c2_1;
            let _e430 = e2_3;
            let _e433 = kf;
            let _e437 = ct_3;
            let _e438 = w_15;
            fine_1 = ((((1f - smoothstep(0f, _e424, _e425.y)) * (_e429 / _e430)) * _e433) * smoothstep(0.42f, 0.6f, (_e437 + _e438.z)));
        }
    }
    let _e443 = q_19;
    let _e444 = lava_spots(_e443);
    sp = _e444;
    let _e448 = params;
    let _e453 = q_19;
    let _e456 = sd_6;
    let _e458 = noise3_(((_e453 * 2.2f) + _e456));
    pul = (0.86f + (0.14f * sin(((_e448.field_uTime.x * 0.3f) + (_e458 * 6.2832f)))));
    let _e468 = v_4;
    plateK = (0.82f + (0.36f * fract((_e468.z * 13.7f))));
    let _e476 = vPal1_1;
    let _e479 = ct_3;
    let _e483 = plateK;
    alb_6 = ((_e476 * (0.5f + (0.65f * _e479))) * _e483);
    let _e488 = ct_3;
    let _e489 = w_15;
    dust_1 = (smoothstep(0.45f, 0.75f, (_e488 + (_e489.y * 0.8f))) * 0.5f);
    let _e498 = vPal1_1;
    sulphur = mix((_e498 * 1.6f), vec3<f32>(0.46f, 0.41f, 0.24f), vec3(0.6f));
    let _e509 = alb_6;
    let _e510 = sulphur;
    let _e511 = dust_1;
    alb_6 = mix(_e509, _e510, vec3(_e511));
    let _e514 = alb_6;
    let _e519 = v_4;
    alb_6 = (_e514 * (0.55f + (0.45f * smoothstep(0f, 0.25f, _e519.y))));
    let _e525 = alb_6;
    let _e526 = vPal1_1;
    let _e529 = lake;
    alb_6 = mix(_e525, (_e526 * 0.45f), vec3(_e529));
    let _e532 = alb_6;
    let _e534 = sp;
    alb_6 = (_e532 * (1f - (_e534.z * 0.6f)));
    let _e540 = alb_6;
    let _e549 = v_4;
    let _e556 = sp;
    alb_6 = mix(_e540, mix(vec3<f32>(0.62f, 0.3f, 0.12f), vec3<f32>(0.8f, 0.72f, 0.42f), vec3(fract((_e549.z * 5.1f)))), vec3((_e556.y * 0.4f)));
    let _e562 = alb_6;
    let _e563 = n_31;
    let _e565 = planetShade(_e562, _e563, 0.06f);
    col_12 = _e565;
    let _e567 = glut;
    tg = ((_e567 - 0.5f) * 0.35f);
    let _e575 = tc_1;
    let _e578 = tg;
    let _e583 = lava_glow(clamp(((0.3f + (0.7f * _e575)) + _e578), 0f, 1f));
    let _e584 = crack;
    em_1 = (_e583 * _e584);
    let _e587 = em_1;
    let _e589 = tg;
    let _e594 = lava_glow(clamp((0.12f + _e589), 0f, 1f));
    let _e595 = warm;
    em_1 = (_e587 + ((_e594 * _e595) * 0.2f));
    let _e600 = em_1;
    let _e602 = tg;
    let _e607 = lava_glow(clamp((0.25f + _e602), 0f, 1f));
    let _e608 = fine_1;
    let _e613 = lake;
    em_1 = (_e600 + (((_e607 * _e608) * 0.8f) * (1f - _e613)));
    let _e619 = molten;
    let _e622 = tg;
    let _e627 = lava_glow(clamp(((0.45f + (0.45f * _e619)) + _e622), 0f, 1f));
    let _e630 = molten;
    lk = (_e627 * (0.25f + (0.75f * _e630)));
    let _e635 = em_1;
    let _e636 = lk;
    let _e637 = lake;
    let _e641 = tg;
    let _e646 = lava_glow(clamp((0.7f + _e641), 0f, 1f));
    let _e647 = shore_1;
    em_1 = (mix(_e635, _e636, vec3(_e637)) + ((_e646 * _e647) * 0.8f));
    let _e652 = em_1;
    let _e655 = sp;
    let _e659 = tg;
    let _e664 = lava_glow(clamp(((0.55f + (0.45f * _e655.x)) + _e659), 0f, 1f));
    let _e665 = sp;
    em_1 = (_e652 + ((_e664 * _e665.x) * 1.2f));
    let _e671 = em_1;
    let _e672 = pul;
    let _e675 = glut;
    em_1 = (_e671 * (_e672 * (0.45f + (1.1f * _e675))));
    let _e680 = asche;
    if (_e680 > 0.001f) {
        {
            let _e683 = n_31;
            let _e685 = planetFrame(_e683, 0.03f);
            qa = _e685;
            let _e687 = qa;
            let _e690 = sd_6;
            let _e695 = w_15;
            let _e700 = planetOctaves(4f);
            let _e703 = pfbm(((((_e687 * 4f) + _e690) + vec3(3.3f)) + (_e695 * 0.6f)), min(_e700, 5f));
            af = _e703;
            let _e707 = af;
            let _e708 = asche;
            let _e714 = sp;
            let _e722 = asche;
            let _e727 = asche;
            ash = ((smoothstep(0.44f, 0.74f, ((_e707 + ((_e708 - 0.5f) * 0.4f)) + (_e714.z * 0.15f))) * smoothstep(0f, 0.2f, _e722)) * (0.35f + (0.6f * _e727)));
            let _e736 = vPal1_1;
            let _e742 = n_31;
            let _e744 = planetShade(mix(vec3<f32>(0.27f, 0.25f, 0.23f), (_e736 * 1.5f), vec3(0.3f)), _e742, 0.15f);
            ashLit = _e744;
            let _e746 = em_1;
            let _e750 = tg;
            let _e755 = lava_glow(clamp((0.3f + _e750), 0f, 1f));
            let _e756 = lake;
            let _e764 = glut;
            under = ((_e746 * 0.18f) + ((_e755 * ((_e756 * 0.22f) + 0.05f)) * (0.45f + (1.1f * _e764))));
            let _e770 = col_12;
            let _e771 = ashLit;
            let _e772 = ash;
            col_12 = mix(_e770, _e771, vec3((_e772 * 0.75f)));
            let _e777 = em_1;
            let _e779 = ash;
            let _e784 = under;
            let _e785 = ash;
            em_1 = ((_e777 * (1f - (_e779 * 0.75f))) + ((_e784 * _e785) * 0.8f));
        }
    }
    let _e790 = col_12;
    let _e791 = em_1;
    col_12 = (_e790 + _e791);
    let _e794 = n_31;
    rim_3 = pow((1f - clamp(_e794.z, 0f, 1f)), 3f);
    let _e803 = col_12;
    let _e805 = lava_glow(0.3f);
    let _e806 = rim_3;
    let _e809 = n_31;
    let _e811 = planetDay(_e809, 0.3f);
    let _e818 = glut;
    col_12 = (_e803 + ((((_e805 * _e806) * (1f - _e811)) * 0.12f) * (0.45f + (1.1f * _e818))));
    let _e827 = vPal2_1;
    air_5 = mix(vec3<f32>(0.42f, 0.13f, 0.06f), (_e827 * 0.45f), vec3(0.35f));
    let _e834 = col_12;
    let _e835 = air_5;
    let _e837 = p_35;
    let _e838 = d_18;
    let _e839 = n_31;
    let _e840 = cover_19;
    let _e841 = planetFinish(_e834, _e835, 0.32f, _e837, _e838, _e839, _e840);
    return _e841;
}

fn dschungel_ridge(q_20: vec3<f32>, oct_4: f32) -> f32 {
    var q_21: vec3<f32>;
    var oct_5: f32;
    var a_21: f32 = 0.5f;
    var s_17: f32 = 0f;
    var i_17: i32 = 0i;
    var w_16: f32;
    var r_12: f32;

    q_21 = q_20;
    oct_5 = oct_4;
    loop {
        let _e72 = i_17;
        if !((_e72 < 3i)) {
            break;
        }
        {
            let _e79 = oct_5;
            let _e80 = i_17;
            w_16 = clamp((_e79 - f32(_e80)), 0f, 1f);
            let _e87 = w_16;
            if (_e87 <= 0f) {
                {
                    let _e90 = s_17;
                    let _e91 = a_21;
                    s_17 = (_e90 + (_e91 * 0.66f));
                    break;
                }
            }
            let _e97 = q_21;
            let _e98 = noise3_(_e97);
            r_12 = (1f - abs(((2f * _e98) - 1f)));
            let _e105 = s_17;
            let _e106 = a_21;
            let _e108 = r_12;
            let _e109 = r_12;
            let _e111 = w_16;
            s_17 = (_e105 + (_e106 * mix(0.33f, (_e108 * _e109), _e111)));
            let _e115 = q_21;
            q_21 = (((ROT3_ * _e115) * 2.07f) + vec3<f32>(5.3f, 1.7f, 9.1f));
            let _e124 = a_21;
            a_21 = (_e124 * 0.5f);
        }
        continuing {
            let _e76 = i_17;
            i_17 = (_e76 + 1i);
        }
    }
    let _e127 = s_17;
    return _e127;
}

fn dschungel_swirl(c_17: vec3<f32>, ax_2: vec3<f32>, amt_3: f32, sharp: f32) -> vec3<f32> {
    var c_18: vec3<f32>;
    var ax_3: vec3<f32>;
    var amt_4: f32;
    var sharp_1: f32;
    var k_6: f32;
    var t_12: f32;
    var ct_4: f32;
    var st_5: f32;

    c_18 = c_17;
    ax_3 = ax_2;
    amt_4 = amt_3;
    sharp_1 = sharp;
    let _e70 = c_18;
    let _e71 = ax_3;
    k_6 = dot(_e70, _e71);
    let _e74 = amt_4;
    let _e76 = k_6;
    let _e79 = sharp_1;
    t_12 = (_e74 * exp((-((1f - _e76)) * _e79)));
    let _e84 = t_12;
    ct_4 = cos(_e84);
    let _e87 = t_12;
    st_5 = sin(_e87);
    let _e90 = c_18;
    let _e91 = ct_4;
    let _e93 = ax_3;
    let _e94 = c_18;
    let _e96 = st_5;
    let _e99 = ax_3;
    let _e100 = k_6;
    let _e103 = ct_4;
    return (((_e90 * _e91) + (cross(_e93, _e94) * _e96)) + ((_e99 * _e100) * (1f - _e103)));
}

fn dschungel_cyc(i_18: f32) -> vec3<f32> {
    var i_19: f32;
    var a_22: f32;
    var local_32: f32;
    var y: f32;

    i_19 = i_18;
    let _e64 = vSeed_1;
    let _e67 = i_19;
    a_22 = ((_e64 * 37f) + (_e67 * 2.7f));
    let _e72 = i_19;
    if (_e72 < 0.5f) {
        local_32 = 1f;
    } else {
        local_32 = -1f;
    }
    let _e79 = local_32;
    let _e82 = vSeed_1;
    let _e85 = i_19;
    let _e89 = hash11_(((_e82 * 91f) + (_e85 * 7f)));
    y = (_e79 * (0.24f + (0.14f * _e89)));
    let _e94 = a_22;
    let _e96 = y;
    let _e97 = a_22;
    return normalize(vec3<f32>(cos(_e94), _e96, sin(_e97)));
}

fn dschungel_spiral(c_19: vec3<f32>, ax_4: vec3<f32>, dir_3: f32) -> f32 {
    var c_20: vec3<f32>;
    var ax_5: vec3<f32>;
    var dir_4: f32;
    var t1_1: vec3<f32>;
    var t2_1: vec3<f32>;
    var l_7: vec2<f32>;
    var r_13: f32;
    var arms: f32;
    var env: f32;
    var wall: f32;

    c_20 = c_19;
    ax_5 = ax_4;
    dir_4 = dir_3;
    let _e68 = ax_5;
    t1_1 = normalize(cross(_e68, vec3<f32>(0f, 1f, 0f)));
    let _e76 = ax_5;
    let _e77 = t1_1;
    t2_1 = cross(_e76, _e77);
    let _e80 = c_20;
    let _e81 = t1_1;
    let _e83 = c_20;
    let _e84 = t2_1;
    l_7 = vec2<f32>(dot(_e80, _e81), dot(_e83, _e84));
    let _e88 = l_7;
    r_13 = (length(_e88) + 0.0001f);
    let _e96 = l_7;
    let _e98 = l_7;
    let _e102 = dir_4;
    let _e103 = r_13;
    arms = (0.5f + (0.5f * sin(((2f * atan2(_e96.y, _e98.x)) + ((_e102 * log(_e103)) * 6f)))));
    let _e113 = r_13;
    let _e120 = r_13;
    let _e124 = c_20;
    let _e125 = ax_5;
    env = ((exp((-(_e113) / 0.11f)) * smoothstep(0.004f, 0.03f, _e120)) * step(0f, dot(_e124, _e125)));
    let _e132 = r_13;
    let _e134 = r_13;
    wall = (smoothstep(0.008f, 0.02f, _e132) * exp((-(_e134) / 0.03f)));
    let _e141 = arms;
    let _e142 = arms;
    let _e148 = env;
    let _e152 = wall;
    return ((((((_e141 * _e142) * 1.1f) - 0.25f) * _e148) * 0.5f) + (_e152 * 0.25f));
}

fn dschungel_cloud(c_21: vec3<f32>, oct_6: f32, thr_3: f32) -> f32 {
    var c_22: vec3<f32>;
    var oct_7: f32;
    var thr_4: f32;
    var on2_: f32;
    var a1_: vec3<f32>;
    var a2_1: vec3<f32>;
    var k1_1: f32;
    var k2_1: f32;
    var cy_1: f32;
    var lat_6: f32;
    var cw_2: vec3<f32>;
    var f_11: f32;
    var belt: f32;
    var eye: f32;
    var v_5: f32;

    c_22 = c_21;
    oct_7 = oct_6;
    thr_4 = thr_3;
    let _e69 = vSeed_1;
    let _e72 = hash11_((_e69 * 53f));
    on2_ = step(0.45f, _e72);
    let _e76 = dschungel_cyc(0f);
    a1_ = _e76;
    let _e79 = dschungel_cyc(1f);
    a2_1 = _e79;
    let _e82 = c_22;
    let _e83 = a1_;
    k1_1 = (1f - dot(_e82, _e83));
    let _e88 = c_22;
    let _e89 = a2_1;
    k2_1 = (1f - dot(_e88, _e89));
    let _e93 = c_22;
    let _e94 = a1_;
    let _e96 = dschungel_spiral(_e93, _e94, 1f);
    let _e97 = c_22;
    let _e98 = a2_1;
    let _e101 = dschungel_spiral(_e97, _e98, -1f);
    let _e102 = on2_;
    cy_1 = (_e96 + (_e101 * _e102));
    let _e106 = c_22;
    let _e107 = a1_;
    let _e110 = dschungel_swirl(_e106, _e107, 2.4f, 110f);
    c_22 = _e110;
    let _e111 = c_22;
    let _e112 = a2_1;
    let _e115 = on2_;
    let _e118 = dschungel_swirl(_e111, _e112, (-2.4f * _e115), 110f);
    c_22 = _e118;
    let _e119 = c_22;
    lat_6 = abs(_e119.y);
    let _e123 = c_22;
    let _e129 = vSeed_1;
    cw_2 = ((_e123 * vec3<f32>(2.4f, 3.8f, 2.4f)) + vec3((_e129 * 23f)));
    let _e135 = cw_2;
    let _e136 = c_22;
    let _e142 = noise3_(((_e136 * 1.7f) + vec3(4f)));
    cw_2 = (_e135 + ((_e142 - 0.5f) * vec3<f32>(0.9f, 0.3f, 0.9f)));
    let _e151 = cw_2;
    let _e152 = oct_7;
    let _e153 = pfbm(_e151, _e152);
    f_11 = _e153;
    let _e159 = lat_6;
    let _e166 = lat_6;
    let _e172 = lat_6;
    let _e180 = lat_6;
    belt = (((0.07f * (1f - smoothstep(0.04f, 0.2f, _e159))) - ((0.07f * smoothstep(0.24f, 0.36f, _e166)) * (1f - smoothstep(0.46f, 0.58f, _e172)))) + (0.05f * smoothstep(0.55f, 0.75f, _e180)));
    let _e186 = k1_1;
    let _e193 = k2_1;
    let _e197 = on2_;
    eye = ((1f - exp((-(_e186) * 12000f))) * (1f - exp(((-(_e193) * 12000f) * _e197))));
    let _e203 = thr_4;
    let _e204 = thr_4;
    let _e207 = f_11;
    let _e208 = belt;
    let _e210 = cy_1;
    v_5 = smoothstep(_e203, (_e204 + 0.26f), ((_e207 + _e208) + _e210));
    let _e214 = v_5;
    let _e215 = v_5;
    let _e219 = v_5;
    let _e223 = eye;
    return (((_e214 * _e215) * (3f - (2f * _e219))) * _e223);
}

fn planet_dschungel(p_36: vec2<f32>, d_19: f32, n_32: vec3<f32>, cover_20: f32) -> vec4<f32> {
    var p_37: vec2<f32>;
    var d_20: f32;
    var n_33: vec3<f32>;
    var cover_21: f32;
    var wald: f32;
    var wasser: f32;
    var wolken: f32;
    var sd_7: vec3<f32>;
    var tint_1: vec3<f32>;
    var l_8: f32;
    var q_22: vec3<f32>;
    var lat_7: f32;
    var qw_2: vec3<f32>;
    var h_11: f32;
    var sea_1: f32;
    var coast: f32;
    var aa_6: f32;
    var land_1: f32;
    var depth: f32;
    var deep_2: vec3<f32>;
    var mid_1: vec3<f32>;
    var shelf_1: vec3<f32>;
    var water_1: vec3<f32>;
    var ground_1: vec3<f32> = vec3(0f);
    var forest: f32 = 0f;
    var mtn: f32 = 0f;
    var tropic: f32;
    var river: f32 = 0f;
    var rNear: f32 = 0f;
    var m_2: f32;
    var rg: f32;
    var dry: f32;
    var wet: f32;
    var sav: f32;
    var jungle: vec3<f32>;
    var temperate: vec3<f32>;
    var grass: vec3<f32> = vec3<f32>(0.5f, 0.46f, 0.25f);
    var desert: vec3<f32> = vec3<f32>(0.76f, 0.63f, 0.44f);
    var rock: vec3<f32> = vec3<f32>(0.38f, 0.3f, 0.23f);
    var snow: f32;
    var rk: f32;
    var rv_1: f32;
    var rw: f32;
    var dv_3: f32;
    var polar: f32;
    var alb_7: vec3<f32>;
    var wm_1: f32;
    var thr_5: f32;
    var oC_1: f32;
    var cl_3: f32;
    var tw: f32 = 0f;
    var twK: f32;
    var sh_3: f32 = 0f;
    var gcol: vec3<f32>;
    var ccol: vec3<f32>;
    var col_13: vec3<f32>;
    var dusk_1: f32;
    var night_1: f32;
    var near_2: f32;
    var sites: f32;
    var spark: f32;
    var lt_1: f32;

    p_37 = p_36;
    d_20 = d_19;
    n_33 = n_32;
    cover_21 = cover_20;
    let _e70 = cover_21;
    if (_e70 <= 0f) {
        let _e80 = p_37;
        let _e81 = d_20;
        let _e82 = n_33;
        let _e83 = cover_21;
        let _e84 = planetFinish(vec3(0f), vec3<f32>(0.3f, 0.55f, 1f), 0.6f, _e80, _e81, _e82, _e83);
        return _e84;
    }
    let _e85 = vLook_1;
    wald = _e85.y;
    let _e88 = vLook_1;
    wasser = _e88.z;
    let _e91 = vLook_1;
    wolken = _e91.w;
    let _e98 = vSeed_1;
    sd_7 = (vec3<f32>(17f, 29f, 11f) * _e98);
    let _e102 = vSeed_1;
    let _e110 = vSeed_1;
    tint_1 = vec3<f32>((1f + ((_e102 - 0.5f) * 0.16f)), 1f, (1f - ((_e110 - 0.5f) * 0.16f)));
    let _e118 = n_33;
    let _e119 = vL_1;
    l_8 = dot(_e118, _e119);
    let _e122 = n_33;
    let _e124 = planetFrame(_e122, 0.02f);
    q_22 = _e124;
    let _e126 = q_22;
    lat_7 = abs(_e126.y);
    let _e130 = q_22;
    let _e131 = q_22;
    let _e134 = sd_7;
    let _e139 = noise3_((((_e131 * 1.1f) + _e134) + vec3(3f)));
    qw_2 = (_e130 + ((_e139 - 0.5f) * vec3<f32>(0.55f, -0.4f, 0.45f)));
    let _e150 = qw_2;
    let _e153 = sd_7;
    let _e156 = planetOctaves(1.4f);
    let _e159 = pfbm(((_e150 * 1.4f) + _e153), min(_e156, 6f));
    h_11 = _e159;
    let _e163 = wasser;
    sea_1 = mix(0.38f, 0.56f, _e163);
    let _e166 = h_11;
    let _e167 = sea_1;
    coast = (_e166 - _e167);
    let _e172 = vPx_1;
    aa_6 = max(0.003f, (0.6f / max(_e172, 1f)));
    let _e178 = aa_6;
    let _e180 = aa_6;
    let _e181 = coast;
    land_1 = smoothstep(-(_e178), _e180, _e181);
    let _e184 = coast;
    depth = -(_e184);
    let _e187 = vPal2_1;
    deep_2 = (_e187 * 0.26f);
    let _e191 = vPal2_1;
    mid_1 = (_e191 * 0.62f);
    let _e195 = vPal2_1;
    shelf_1 = (mix(_e195, vec3<f32>(0.12f, 0.66f, 0.66f), vec3(0.62f)) * 0.95f);
    let _e206 = mid_1;
    let _e207 = deep_2;
    let _e210 = depth;
    water_1 = mix(_e206, _e207, vec3(smoothstep(0f, 0.11f, _e210)));
    let _e215 = water_1;
    let _e216 = shelf_1;
    let _e220 = depth;
    water_1 = mix(_e215, _e216, vec3((1f - smoothstep(0f, 0.03f, _e220))));
    let _e235 = lat_7;
    tropic = (1f - smoothstep(0.16f, 0.42f, _e235));
    let _e243 = coast;
    let _e244 = aa_6;
    if (_e243 > -(_e244)) {
        {
            let _e247 = qw_2;
            let _e250 = sd_7;
            let _e258 = planetOctaves(2.6f);
            let _e261 = pfbm((((_e247 * 2.6f) + (_e250 * 1.3f)) + vec3(5f)), min(_e258, 3f));
            m_2 = _e261;
            let _e263 = qw_2;
            let _e266 = sd_7;
            let _e272 = planetOctaves(3.6f);
            let _e275 = dschungel_ridge((((_e263 * 3.6f) + _e266) + vec3(9f)), min(_e272, 3f));
            rg = _e275;
            let _e279 = rg;
            let _e280 = m_2;
            let _e289 = coast;
            mtn = (smoothstep(0.36f, 0.56f, (_e279 + ((_e280 - 0.5f) * 0.15f))) * smoothstep(0.02f, 0.12f, _e289));
            let _e294 = lat_7;
            let _e299 = lat_7;
            dry = (smoothstep(0.28f, 0.4f, _e294) * (1f - smoothstep(0.5f, 0.64f, _e299)));
            let _e304 = m_2;
            let _e305 = tropic;
            let _e309 = dry;
            let _e313 = wald;
            let _e319 = mtn;
            let _e326 = coast;
            wet = (((((_e304 + (_e305 * 0.16f)) - (_e309 * 0.18f)) + ((_e313 - 0.5f) * 0.45f)) - (_e319 * 0.15f)) + ((1f - smoothstep(0f, 0.06f, _e326)) * 0.05f));
            let _e335 = wet;
            forest = smoothstep(0.47f, 0.57f, _e335);
            let _e339 = wet;
            sav = smoothstep(0.3f, 0.44f, _e339);
            let _e342 = vPal1_1;
            let _e343 = tint_1;
            let _e347 = m_2;
            jungle = ((_e342 * _e343) * mix(0.42f, 0.68f, _e347));
            let _e351 = vPal1_1;
            let _e352 = tint_1;
            temperate = (mix((_e351 * _e352), vec3<f32>(0.3f, 0.36f, 0.2f), vec3(0.45f)) * 0.78f);
            let _e379 = desert;
            let _e380 = grass;
            let _e381 = sav;
            ground_1 = mix(_e379, _e380, vec3(_e381));
            let _e384 = ground_1;
            let _e385 = temperate;
            let _e386 = jungle;
            let _e387 = tropic;
            let _e390 = forest;
            ground_1 = mix(_e384, mix(_e385, _e386, vec3(_e387)), vec3(_e390));
            let _e393 = ground_1;
            let _e394 = rock;
            let _e397 = rg;
            let _e401 = mtn;
            ground_1 = mix(_e393, (_e394 * (0.75f + (0.5f * _e397))), vec3(_e401));
            let _e406 = rg;
            let _e407 = lat_7;
            let _e414 = mtn;
            snow = (smoothstep(0.66f, 0.74f, (_e406 + (_e407 * 0.35f))) * smoothstep(0.3f, 0.7f, _e414));
            let _e418 = ground_1;
            let _e423 = snow;
            ground_1 = mix(_e418, vec3<f32>(0.92f, 0.93f, 0.95f), vec3(_e423));
            let _e428 = vPx_1;
            let _e432 = wet;
            let _e436 = mtn;
            let _e441 = coast;
            rk = (((smoothstep(110f, 380f, _e428) * smoothstep(0.36f, 0.5f, _e432)) * (1f - _e436)) * smoothstep(0.004f, 0.02f, _e441));
            let _e445 = rk;
            if (_e445 > 0f) {
                {
                    let _e448 = qw_2;
                    let _e451 = sd_7;
                    let _e455 = noise3_(((_e448 * 7f) + (_e451 * 2f)));
                    let _e458 = qw_2;
                    let _e461 = sd_7;
                    let _e466 = noise3_((((_e458 * 17f) + _e461) + vec3(1.7f)));
                    rv_1 = ((_e455 * 0.7f) + (_e466 * 0.3f));
                    let _e476 = coast;
                    rw = mix(0.006f, 0.015f, (1f - smoothstep(0f, 0.12f, _e476)));
                    let _e481 = rv_1;
                    dv_3 = abs((_e481 - 0.5f));
                    let _e487 = rw;
                    let _e490 = rw;
                    let _e491 = dv_3;
                    let _e494 = rk;
                    river = ((1f - smoothstep((_e487 * 0.45f), _e490, _e491)) * _e494);
                    let _e497 = rw;
                    let _e498 = rw;
                    let _e501 = dv_3;
                    let _e504 = rk;
                    rNear = ((1f - smoothstep(_e497, (_e498 * 5f), _e501)) * _e504);
                    let _e506 = ground_1;
                    let _e507 = jungle;
                    let _e510 = rNear;
                    ground_1 = mix(_e506, (_e507 * 0.85f), vec3((_e510 * 0.45f)));
                    let _e515 = ground_1;
                    let _e516 = mid_1;
                    let _e519 = river;
                    ground_1 = mix(_e515, (_e516 * 1.1f), vec3(_e519));
                }
            }
        }
    }
    let _e524 = lat_7;
    let _e525 = h_11;
    polar = smoothstep(0.84f, 0.9f, (_e524 + ((_e525 - 0.5f) * 0.25f)));
    let _e533 = water_1;
    let _e534 = ground_1;
    let _e535 = land_1;
    alb_7 = mix(_e533, _e534, vec3(_e535));
    let _e539 = alb_7;
    let _e546 = land_1;
    let _e549 = polar;
    alb_7 = mix(_e539, mix(vec3<f32>(0.8f, 0.85f, 0.9f), vec3(0.95f), vec3(_e546)), vec3(_e549));
    let _e553 = land_1;
    let _e555 = river;
    let _e556 = land_1;
    let _e562 = polar;
    wm_1 = (((1f - _e553) + ((_e555 * _e556) * 0.7f)) * (1f - _e562));
    let _e568 = wolken;
    thr_5 = mix(0.6f, 0.36f, _e568);
    let _e572 = planetOctaves(2.6f);
    oC_1 = min(_e572, 5f);
    let _e576 = n_33;
    let _e578 = planetFrame(_e576, 0.028f);
    let _e579 = oC_1;
    let _e580 = thr_5;
    let _e581 = dschungel_cloud(_e578, _e579, _e580);
    cl_3 = _e581;
    let _e585 = land_1;
    let _e586 = tropic;
    let _e588 = forest;
    let _e592 = wolken;
    twK = (((_e585 * _e586) * _e588) * smoothstep(0f, 0.5f, (_e592 + 0.15f)));
    let _e598 = twK;
    if (_e598 > 0.02f) {
        let _e603 = q_22;
        let _e606 = sd_7;
        let _e610 = noise3_(((_e603 * 11f) + (_e606 * 3f)));
        let _e612 = twK;
        tw = (smoothstep(0.74f, 0.88f, _e610) * _e612);
    }
    let _e614 = cl_3;
    let _e615 = tw;
    cl_3 = max(_e614, _e615);
    let _e619 = l_8;
    if (_e619 > -0.12f) {
        let _e623 = n_33;
        let _e624 = vL_1;
        let _e630 = planetFrame(normalize((_e623 + (_e624 * 0.022f))), 0.028f);
        let _e631 = oC_1;
        let _e634 = thr_5;
        let _e635 = dschungel_cloud(_e630, min(_e631, 2f), _e634);
        sh_3 = _e635;
    }
    let _e636 = alb_7;
    let _e637 = n_33;
    let _e639 = planetShade(_e636, _e637, 0.1f);
    let _e641 = sh_3;
    let _e645 = cl_3;
    gcol = (_e639 * (1f - ((_e641 * 0.5f) * (1f - _e645))));
    let _e651 = gcol;
    let _e656 = n_33;
    let _e658 = planetSpec(_e656, 140f);
    let _e661 = n_33;
    let _e663 = planetSpec(_e661, 14f);
    let _e668 = wm_1;
    let _e671 = cl_3;
    gcol = (_e651 + (((vec3<f32>(1f, 0.95f, 0.85f) * ((_e658 * 0.45f) + (_e663 * 0.035f))) * _e668) * (1f - _e671)));
    let _e675 = gcol;
    let _e689 = l_8;
    gcol = (_e675 + (vec3<f32>(0.018000001f, 0.030600002f, 0.057600003f) * smoothstep(-0.1f, 0.4f, _e689)));
    let _e699 = cl_3;
    let _e703 = tw;
    let _e708 = n_33;
    let _e710 = planetShade(((vec3<f32>(0.93f, 0.95f, 0.98f) * (0.86f + (0.14f * _e699))) + vec3((_e703 * 0.1f))), _e708, 0.16f);
    ccol = _e710;
    let _e712 = gcol;
    let _e713 = ccol;
    let _e714 = cl_3;
    col_13 = mix(_e712, _e713, vec3(_e714));
    let _e718 = l_8;
    dusk_1 = exp(-(pow(((_e718 - 0.03f) / 0.1f), 2f)));
    let _e728 = col_13;
    let _e735 = dusk_1;
    col_13 = (_e728 * mix(vec3(1f), vec3<f32>(1.3f, 0.82f, 0.55f), vec3((_e735 * 0.6f))));
    let _e741 = col_13;
    let _e746 = dusk_1;
    let _e751 = cl_3;
    col_13 = (_e741 + (((vec3<f32>(1f, 0.45f, 0.18f) * _e746) * 0.035f) * (0.5f + _e751)));
    let _e758 = l_8;
    night_1 = smoothstep(0.04f, -0.14f, _e758);
    let _e761 = night_1;
    let _e764 = land_1;
    let _e768 = vPx_1;
    if (((_e761 > 0.01f) && (_e764 > 0f)) && (_e768 > 20f)) {
        {
            let _e775 = coast;
            let _e778 = rNear;
            near_2 = max((1f - smoothstep(0f, 0.03f, _e775)), _e778);
            let _e783 = q_22;
            let _e786 = sd_7;
            let _e790 = noise3_(((_e783 * 9f) + (_e786 * 4f)));
            sites = smoothstep(0.5f, 0.78f, _e790);
            let _e795 = q_22;
            let _e798 = sd_7;
            let _e803 = noise3_((((_e795 * 46f) + _e798) + vec3(8f)));
            spark = smoothstep(0.6f, 0.9f, _e803);
            let _e806 = sites;
            let _e808 = spark;
            let _e815 = vPx_1;
            let _e819 = near_2;
            let _e821 = land_1;
            let _e824 = mtn;
            let _e828 = polar;
            lt_1 = (((((_e806 * mix(0.25f, ((_e808 * 1.3f) + 0.08f), smoothstep(80f, 260f, _e815))) * _e819) * _e821) * (1f - _e824)) * (1f - _e828));
            let _e832 = col_13;
            let _e837 = lt_1;
            let _e839 = night_1;
            let _e842 = cl_3;
            let _e849 = vPx_1;
            col_13 = (_e832 + (((((vec3<f32>(1f, 0.68f, 0.32f) * _e837) * _e839) * (1f - (_e842 * 0.85f))) * smoothstep(20f, 70f, _e849)) * 1.3f));
        }
    }
    let _e855 = col_13;
    let _e861 = p_37;
    let _e862 = d_20;
    let _e863 = n_33;
    let _e864 = cover_21;
    let _e865 = planetFinish(_e855, vec3<f32>(0.3f, 0.55f, 1f), 0.6f, _e861, _e862, _e863, _e864);
    return _e865;
}

fn kristall_unframe(b_8: vec3<f32>) -> vec3<f32> {
    var b_9: vec3<f32>;
    var tilt_2: f32;
    var ct_5: f32;
    var st_6: f32;
    var a_23: f32;
    var c_23: f32;
    var s_18: f32;
    var w1_2: vec3<f32>;
    var w_17: vec3<f32>;

    b_9 = b_8;
    let _e65 = vSeed_1;
    tilt_2 = ((_e65 - 0.5f) * 0.8f);
    let _e71 = tilt_2;
    ct_5 = cos(_e71);
    let _e74 = tilt_2;
    st_6 = sin(_e74);
    let _e77 = params;
    let _e81 = vSeed_1;
    a_23 = ((_e77.field_uTime.x * kristall_SPEED) + (_e81 * 40f));
    let _e86 = a_23;
    c_23 = cos(_e86);
    let _e89 = a_23;
    s_18 = sin(_e89);
    let _e92 = b_9;
    let _e94 = c_23;
    let _e96 = b_9;
    let _e98 = s_18;
    let _e101 = b_9;
    let _e103 = b_9;
    let _e105 = s_18;
    let _e107 = b_9;
    let _e109 = c_23;
    w1_2 = vec3<f32>(((_e92.x * _e94) - (_e96.z * _e98)), _e101.y, ((_e103.x * _e105) + (_e107.z * _e109)));
    let _e114 = w1_2;
    let _e116 = w1_2;
    let _e118 = ct_5;
    let _e120 = w1_2;
    let _e122 = st_6;
    let _e125 = w1_2;
    let _e128 = st_6;
    let _e130 = w1_2;
    let _e132 = ct_5;
    w_17 = vec3<f32>(_e114.x, ((_e116.y * _e118) + (_e120.z * _e122)), ((-(_e125.y) * _e128) + (_e130.z * _e132)));
    let _e137 = params;
    let _e148 = w_17;
    return (mat3x3<f32>(_e137.field_viewMatrix[0].xyz, _e137.field_viewMatrix[1].xyz, _e137.field_viewMatrix[2].xyz) * _e148);
}

fn kristall_vor(x_17: vec3<f32>, id_2: ptr<function, vec3<f32>>, ctr: ptr<function, vec3<f32>>, edge_2: ptr<function, f32>, f1_3: ptr<function, f32>) {
    var x_18: vec3<f32>;
    var i_20: vec3<f32>;
    var f_12: vec3<f32>;
    var d1_: f32 = 8f;
    var d2_: f32 = 8f;
    var k_7: i32 = 0i;
    var g_3: vec3<f32>;
    var o_3: vec3<f32>;
    var dd_2: f32;

    x_18 = x_17;
    let _e69 = x_18;
    i_20 = floor(_e69);
    let _e72 = x_18;
    f_12 = fract(_e72);
    let _e79 = i_20;
    (*id_2) = _e79;
    let _e80 = x_18;
    (*ctr) = _e80;
    loop {
        let _e83 = k_7;
        if !((_e83 < 27i)) {
            break;
        }
        {
            let _e90 = k_7;
            let _e91 = k_7;
            let _e98 = k_7;
            let _e101 = k_7;
            let _e108 = k_7;
            g_3 = (vec3<f32>(f32((_e90 - ((_e91 / 3i) * 3i))), f32(((_e98 / 3i) - ((_e101 / 9i) * 3i))), f32((_e108 / 9i))) - vec3(1f));
            let _e117 = g_3;
            let _e122 = i_20;
            let _e123 = g_3;
            let _e125 = hash33_((_e122 + _e123));
            o_3 = ((_e117 + vec3(0.1f)) + (0.8f * _e125));
            let _e129 = o_3;
            let _e130 = f_12;
            let _e132 = o_3;
            let _e133 = f_12;
            dd_2 = dot((_e129 - _e130), (_e132 - _e133));
            let _e137 = dd_2;
            let _e138 = d1_;
            if (_e137 < _e138) {
                {
                    let _e140 = d1_;
                    d2_ = _e140;
                    let _e141 = dd_2;
                    d1_ = _e141;
                    let _e142 = i_20;
                    let _e143 = g_3;
                    (*id_2) = (_e142 + _e143);
                    let _e145 = i_20;
                    let _e146 = o_3;
                    (*ctr) = (_e145 + _e146);
                }
            } else {
                let _e148 = dd_2;
                let _e149 = d2_;
                if (_e148 < _e149) {
                    {
                        let _e151 = dd_2;
                        d2_ = _e151;
                    }
                }
            }
        }
        continuing {
            let _e87 = k_7;
            k_7 = (_e87 + 1i);
        }
    }
    let _e152 = d1_;
    (*f1_3) = sqrt(_e152);
    let _e154 = d2_;
    let _e156 = (*f1_3);
    (*edge_2) = ((sqrt(_e154) - _e156) * 0.5f);
    return;
}

fn kristall_rainbow(t_13: f32) -> vec3<f32> {
    var t_14: f32;

    t_14 = t_13;
    let _e68 = t_14;
    return (vec3(0.5f) + (0.5f * cos((6.2832f * (vec3(_e68) + vec3<f32>(0f, 0.33f, 0.67f))))));
}

fn planet_kristall(p_38: vec2<f32>, d_21: f32, n_34: vec3<f32>, cover_22: f32) -> vec4<f32> {
    var p_39: vec2<f32>;
    var d_22: f32;
    var n_35: vec3<f32>;
    var cover_23: f32;
    var kSize: f32;
    var kGlow: f32;
    var kRing: f32;
    var q_23: vec3<f32>;
    var sd_8: vec3<f32>;
    var view: vec3<f32> = vec3<f32>(0f, 0f, 1f);
    var hv: vec3<f32>;
    var day_2: f32;
    var S_1: f32;
    var px1_: f32;
    var k1_2: f32;
    var nf: vec3<f32>;
    var fb: vec3<f32>;
    var e1_2: f32 = 1f;
    var f1c: f32 = 0.5f;
    var e2_4: f32 = 1f;
    var h1_3: vec3<f32> = vec3(0.5f);
    var h2_3: vec3<f32> = vec3(0.5f);
    var k2_2: f32 = 0f;
    var id1_: vec3<f32>;
    var c1_2: vec3<f32>;
    var ed1_: f32;
    var ff1_: f32;
    var cdir: vec3<f32>;
    var S2_: f32;
    var id2_: vec3<f32>;
    var c2_2: vec3<f32>;
    var ed2_: f32;
    var ff2_: f32;
    var w1_3: f32;
    var edge1_: f32;
    var halo1_: f32;
    var w2_2: f32;
    var edge2_: f32;
    var off: vec3<f32>;
    var inner: f32;
    var cr: f32;
    var ridge: f32;
    var cw_3: f32;
    var crack_1: f32;
    var crackHalo: f32;
    var deep_3: vec3<f32>;
    var pale: vec3<f32>;
    var tone_3: f32;
    var alb_8: vec3<f32>;
    var lf: f32;
    var col_14: vec3<f32>;
    var glint_2: f32;
    var sheen: f32;
    var sunC: vec3<f32> = vec3<f32>(1f, 0.97f, 0.92f);
    var fres_1: f32;
    var bev: f32;
    var fringe: vec3<f32>;
    var glowC: vec3<f32>;
    var g_4: f32;
    var nightK: f32;
    var air_6: vec3<f32>;
    var c_24: vec4<f32>;
    var ra: f32;
    var rc_2: f32;
    var rs_2: f32;
    var u_5: vec2<f32>;
    var ci: f32;
    var si_1: f32;
    var uy: f32;
    var r_14: f32;
    var band_2: f32;
    var z_2: f32;
    var P_1: vec3<f32>;
    var sp_1: f32;
    var perp: f32;
    var lit_5: f32;
    var vis_5: f32;
    var front_1: f32;
    var gap: f32;
    var rad_2: f32;
    var dust_2: f32;
    var th_3: f32;
    var gq_1: vec2<f32>;
    var gi_1: vec2<f32>;
    var gf_1: vec2<f32>;
    var hh: vec3<f32>;
    var shard: f32;
    var pulse: f32;
    var dustC: vec3<f32>;
    var shardC: vec3<f32>;
    var rcol: vec3<f32>;
    var ringA: f32;

    p_39 = p_38;
    d_22 = d_21;
    n_35 = n_34;
    cover_23 = cover_22;
    let _e71 = vLook_1;
    kSize = _e71.y;
    let _e74 = vLook_1;
    kGlow = _e74.z;
    let _e77 = vLook_1;
    kRing = _e77.w;
    let _e80 = n_35;
    let _e81 = planetFrame(_e80, kristall_SPEED);
    q_23 = _e81;
    let _e83 = vSeed_1;
    let _e86 = vSeed_1;
    let _e89 = vSeed_1;
    sd_8 = vec3<f32>((_e83 * 37f), (_e86 * 11f), (_e89 * 23f));
    let _e99 = vL_1;
    let _e100 = view;
    hv = normalize((_e99 + _e100));
    let _e104 = n_35;
    let _e106 = planetDay(_e104, 0.05f);
    day_2 = _e106;
    let _e110 = kSize;
    S_1 = mix(9f, 3.2f, _e110);
    let _e113 = vPx_1;
    let _e114 = S_1;
    px1_ = (_e113 / _e114);
    let _e119 = px1_;
    k1_2 = smoothstep(2.5f, 7f, _e119);
    let _e122 = n_35;
    nf = _e122;
    let _e124 = q_23;
    fb = _e124;
    let _e140 = k1_2;
    if (_e140 > 0f) {
        {
            let _e147 = q_23;
            let _e148 = S_1;
            let _e150 = sd_8;
            kristall_vor(((_e147 * _e148) + _e150), (&id1_), (&c1_2), (&ed1_), (&ff1_));
            let _e160 = id1_;
            let _e164 = hash33_((_e160 + vec3(3.7f)));
            h1_3 = _e164;
            let _e165 = c1_2;
            let _e166 = sd_8;
            cdir = normalize((_e165 - _e166));
            let _e170 = cdir;
            let _e171 = h1_3;
            fb = normalize((_e170 + ((_e171 - vec3(0.5f)) * 0.8f)));
            let _e179 = ed1_;
            e1_2 = _e179;
            let _e180 = ff1_;
            f1c = _e180;
            let _e181 = S_1;
            S2_ = (_e181 * 3.4f);
            let _e187 = vPx_1;
            let _e188 = S2_;
            k2_2 = smoothstep(5f, 12f, (_e187 / _e188));
            let _e191 = k2_2;
            if (_e191 > 0f) {
                {
                    let _e198 = q_23;
                    let _e199 = S2_;
                    let _e201 = sd_8;
                    let _e204 = id1_;
                    kristall_vor((((_e198 * _e199) + _e201.zxy) + (_e204 * 0.37f)), (&id2_), (&c2_2), (&ed2_), (&ff2_));
                    let _e216 = id2_;
                    let _e220 = hash33_((_e216 + vec3(9.1f)));
                    h2_3 = _e220;
                    let _e221 = fb;
                    let _e222 = h2_3;
                    let _e228 = k2_2;
                    fb = normalize((_e221 + (((_e222 - vec3(0.5f)) * 0.32f) * _e228)));
                    let _e232 = ed2_;
                    e2_4 = _e232;
                }
            }
            let _e233 = n_35;
            let _e234 = fb;
            let _e235 = kristall_unframe(_e234);
            let _e236 = k1_2;
            nf = normalize(mix(_e233, _e235, vec3(_e236)));
            let _e240 = nf;
            let _e241 = view;
            if (dot(_e240, _e241) < 0.05f) {
                let _e245 = nf;
                let _e246 = view;
                let _e248 = nf;
                let _e249 = view;
                nf = normalize((_e245 + (_e246 * (0.05f - dot(_e248, _e249)))));
            }
        }
    }
    let _e255 = e1_2;
    let _e256 = fwidth(_e255);
    w1_3 = max((_e256 * 1.2f), 0.012f);
    let _e264 = w1_3;
    let _e267 = e1_2;
    let _e270 = k1_2;
    edge1_ = ((1f - smoothstep(0f, (_e264 + 0.018f), _e267)) * _e270);
    let _e273 = e1_2;
    let _e278 = k1_2;
    halo1_ = (exp((-(_e273) * 10f)) * _e278);
    let _e281 = e2_4;
    let _e282 = fwidth(_e281);
    w2_2 = max((_e282 * 1.2f), 0.01f);
    let _e290 = w2_2;
    let _e293 = e2_4;
    let _e296 = k2_2;
    edge2_ = ((1f - smoothstep(0f, (_e290 + 0.012f), _e293)) * _e296);
    let _e299 = fb;
    let _e300 = q_23;
    off = ((_e299 - _e300) * 0.9f);
    let _e305 = q_23;
    let _e308 = off;
    let _e310 = sd_8;
    let _e314 = planetOctaves(3.5f);
    let _e317 = pfbm((((_e305 * 3.5f) + _e308) + _e310.yzx), min(_e314, 4f));
    inner = _e317;
    let _e319 = q_23;
    let _e322 = sd_8;
    let _e325 = inner;
    let _e331 = planetOctaves(2.2f);
    let _e334 = pfbm((((_e319 * 2.2f) + _e322.zxy) + vec3((_e325 * 0.4f))), min(_e331, 4f));
    cr = _e334;
    let _e336 = cr;
    ridge = abs((_e336 - 0.5f));
    let _e341 = ridge;
    let _e342 = fwidth(_e341);
    cw_3 = max((_e342 * 1.3f), 0.004f);
    let _e351 = cw_3;
    let _e353 = ridge;
    let _e358 = vPx_1;
    crack_1 = ((1f - smoothstep(0.006f, (0.006f + _e351), _e353)) * smoothstep(4f, 20f, _e358));
    let _e362 = ridge;
    crackHalo = exp((-(_e362) * 55f));
    let _e368 = vPal1_1;
    deep_3 = (_e368 * vec3<f32>(0.45f, 0.32f, 0.75f));
    let _e375 = vPal1_1;
    pale = mix(_e375, vec3(1f), vec3(0.25f));
    let _e384 = h1_3;
    let _e389 = h2_3;
    let _e396 = inner;
    tone_3 = clamp((((0.35f + (0.5f * _e384.y)) + (0.25f * (_e389.x - 0.5f))) + (0.4f * (_e396 - 0.5f))), 0f, 1f);
    let _e405 = deep_3;
    let _e406 = pale;
    let _e407 = tone_3;
    let _e408 = tone_3;
    alb_8 = mix(_e405, _e406, vec3((_e407 * _e408)));
    let _e413 = alb_8;
    let _e414 = alb_8;
    let _e422 = h1_3;
    alb_8 = mix(_e413, (_e414 * vec3<f32>(1.08f, 0.9f, 1.1f)), vec3(smoothstep(0.4f, 0.9f, _e422.z)));
    let _e427 = alb_8;
    let _e432 = f1c;
    alb_8 = (_e427 * (0.75f + (0.45f * smoothstep(0f, 0.6f, _e432))));
    let _e437 = alb_8;
    let _e438 = alb_8;
    let _e439 = vPal2_1;
    let _e445 = inner;
    alb_8 = mix(_e437, mix(_e438, _e439, vec3(0.5f)), vec3((smoothstep(0.62f, 0.85f, _e445) * 0.35f)));
    let _e451 = nf;
    let _e452 = vL_1;
    lf = max(dot(_e451, _e452), 0f);
    let _e457 = alb_8;
    let _e460 = lf;
    let _e462 = day_2;
    col_14 = (_e457 * (0.025f + ((1.05f * _e460) * _e462)));
    let _e467 = nf;
    let _e468 = hv;
    let _e476 = lf;
    let _e479 = day_2;
    glint_2 = ((pow(max(dot(_e467, _e468), 0f), 420f) * smoothstep(0f, 0.08f, _e476)) * _e479);
    let _e482 = nf;
    let _e483 = hv;
    let _e489 = day_2;
    sheen = ((pow(max(dot(_e482, _e483), 0f), 30f) * _e489) * 0.08f);
    let _e499 = col_14;
    let _e500 = sunC;
    let _e501 = glint_2;
    let _e504 = k1_2;
    let _e506 = sheen;
    col_14 = (_e499 + (_e500 * (((_e501 * 2.2f) * _e504) + _e506)));
    let _e511 = nf;
    let _e512 = view;
    fres_1 = pow((1f - max(dot(_e511, _e512), 0f)), 4f);
    let _e520 = col_14;
    let _e521 = vPal1_1;
    let _e522 = sunC;
    let _e526 = fres_1;
    let _e528 = day_2;
    col_14 = (_e520 + (((mix(_e521, _e522, vec3(0.5f)) * _e526) * _e528) * 0.18f));
    let _e533 = n_35;
    let _e534 = hv;
    let _e540 = day_2;
    bev = (pow(max(dot(_e533, _e534), 0f), 6f) * _e540);
    let _e543 = e1_2;
    let _e546 = h1_3;
    let _e549 = kristall_rainbow(((_e543 * 9f) + _e546.x));
    fringe = _e549;
    let _e551 = col_14;
    let _e552 = sunC;
    let _e553 = fringe;
    let _e557 = edge1_;
    let _e561 = glint_2;
    let _e565 = bev;
    col_14 = (_e551 + (((mix(_e552, _e553, vec3(0.7f)) * _e557) * ((0.05f + (1.6f * _e561)) + (0.5f * _e565))) * 0.5f));
    let _e572 = col_14;
    let _e573 = e1_2;
    let _e578 = kristall_rainbow(((_e573 * 14f) + 0.3f));
    let _e579 = halo1_;
    let _e581 = glint_2;
    let _e585 = k1_2;
    col_14 = (_e572 + ((((_e578 * _e579) * _e581) * 0.9f) * _e585));
    let _e588 = col_14;
    let _e589 = sunC;
    let _e590 = edge2_;
    let _e592 = bev;
    col_14 = (_e588 + (((_e589 * _e590) * _e592) * 0.25f));
    let _e597 = vPal2_1;
    glowC = mix(_e597, vec3(1f), vec3(0.15f));
    let _e604 = edge1_;
    let _e607 = halo1_;
    let _e611 = edge2_;
    let _e615 = crack_1;
    let _e619 = crackHalo;
    let _e625 = inner;
    g_4 = ((((((_e604 * 0.25f) + (_e607 * 0.22f)) + (_e611 * 0.1f)) + (_e615 * 0.7f)) + (_e619 * 0.2f)) + (smoothstep(0.62f, 0.85f, _e625) * 0.1f));
    let _e634 = day_2;
    nightK = (0.4f + (0.4f * (1f - _e634)));
    let _e639 = col_14;
    let _e640 = glowC;
    let _e641 = g_4;
    let _e643 = kGlow;
    let _e645 = nightK;
    col_14 = (_e639 + ((((_e640 * _e641) * _e643) * _e645) * 0.7f));
    let _e650 = col_14;
    let _e651 = glowC;
    let _e653 = k1_2;
    let _e656 = kGlow;
    let _e661 = day_2;
    col_14 = (_e650 + ((((_e651 * (1f - _e653)) * _e656) * 0.05f) * (1f - (_e661 * 0.5f))));
    let _e667 = vPal2_1;
    let _e668 = vPal1_1;
    air_6 = mix(_e667, mix(_e668, vec3(1f), vec3(0.5f)), vec3(0.5f));
    let _e678 = col_14;
    let _e679 = air_6;
    let _e681 = p_39;
    let _e682 = d_22;
    let _e683 = n_35;
    let _e684 = cover_23;
    let _e685 = planetFinish(_e678, _e679, 0.1f, _e681, _e682, _e683, _e684);
    c_24 = _e685;
    let _e687 = kRing;
    if (_e687 > 0.01f) {
        {
            let _e690 = vSeed_1;
            ra = ((_e690 * 6.2832f) + 0.4f);
            let _e696 = ra;
            rc_2 = cos(_e696);
            let _e699 = ra;
            rs_2 = sin(_e699);
            let _e702 = p_39;
            let _e704 = rc_2;
            let _e706 = p_39;
            let _e708 = rs_2;
            let _e711 = p_39;
            let _e714 = rs_2;
            let _e716 = p_39;
            let _e718 = rc_2;
            u_5 = vec2<f32>(((_e702.x * _e704) + (_e706.y * _e708)), ((-(_e711.x) * _e714) + (_e716.y * _e718)));
            let _e725 = vSeed_1;
            let _e728 = hash11_((_e725 * 91f));
            ci = (0.2f + (0.18f * _e728));
            let _e733 = ci;
            let _e734 = ci;
            si_1 = sqrt((1f - (_e733 * _e734)));
            let _e739 = u_5;
            let _e741 = ci;
            uy = (_e739.y / _e741);
            let _e744 = u_5;
            let _e746 = uy;
            r_14 = length(vec2<f32>(_e744.x, _e746));
            let _e752 = r_14;
            let _e757 = r_14;
            band_2 = (smoothstep(1.45f, 1.55f, _e752) * (1f - smoothstep(2f, 2.15f, _e757)));
            let _e762 = band_2;
            if (_e762 > 0f) {
                {
                    let _e765 = uy;
                    let _e767 = si_1;
                    z_2 = (-(_e765) * _e767);
                    let _e770 = p_39;
                    let _e771 = z_2;
                    P_1 = vec3<f32>(_e770.x, _e770.y, _e771);
                    let _e776 = P_1;
                    let _e777 = vL_1;
                    sp_1 = dot(_e776, _e777);
                    let _e780 = P_1;
                    let _e781 = sp_1;
                    let _e782 = vL_1;
                    perp = length((_e780 - (_e781 * _e782)));
                    let _e791 = perp;
                    let _e794 = sp_1;
                    lit_5 = (1f - ((1f - smoothstep(0.92f, 1.04f, _e791)) * step(_e794, 0f)));
                    let _e801 = cover_23;
                    let _e802 = z_2;
                    vis_5 = (1f - (_e801 * step(_e802, 0f)));
                    let _e808 = cover_23;
                    let _e810 = z_2;
                    front_1 = (_e808 * step(0f, _e810));
                    let _e816 = r_14;
                    gap = (1f - (0.75f * exp(-(pow(((_e816 - 1.78f) * 40f), 2f)))));
                    let _e830 = r_14;
                    let _e833 = vSeed_1;
                    let _e837 = noise2_(vec2<f32>((_e830 * 26f), (_e833 * 50f)));
                    rad_2 = mix(0.55f, 1f, _e837);
                    let _e840 = band_2;
                    let _e841 = gap;
                    let _e843 = rad_2;
                    let _e845 = kRing;
                    dust_2 = ((((_e840 * _e841) * _e843) * _e845) * 0.32f);
                    let _e850 = uy;
                    let _e851 = u_5;
                    let _e854 = params;
                    th_3 = (atan2(_e850, _e851.x) + (_e854.field_uTime.x * 0.03f));
                    let _e861 = th_3;
                    let _e866 = r_14;
                    gq_1 = vec2<f32>(((_e861 / 6.2832f) * 240f), ((_e866 - 1.45f) * 40f));
                    let _e873 = gq_1;
                    gi_1 = floor(_e873);
                    let _e876 = gq_1;
                    gf_1 = (fract(_e876) - vec2(0.5f));
                    let _e882 = gi_1;
                    let _e883 = vSeed_1;
                    let _e889 = hash33_(vec3<f32>(_e882.x, _e882.y, (_e883 * 77f)));
                    hh = _e889;
                    let _e895 = hh;
                    let _e899 = gf_1;
                    let _e900 = hh;
                    let _e916 = kRing;
                    let _e920 = hh;
                    let _e924 = band_2;
                    let _e928 = vPx_1;
                    shard = ((((1f - smoothstep(0f, (0.16f * (0.5f + _e895.y)), length(((_e899 - ((_e900.yz - vec2(0.5f)) * 0.6f)) * vec2<f32>(1f, 0.6f))))) * step((1f - (_e916 * 0.6f)), _e920.x)) * _e924) * smoothstep(50f, 140f, _e928));
                    let _e934 = params;
                    let _e939 = hh;
                    pulse = pow((0.5f + (0.5f * sin(((_e934.field_uTime.x * 0.25f) + (_e939.z * 60f))))), 10f);
                    let _e950 = vPal1_1;
                    dustC = mix(_e950, vec3(1f), vec3(0.35f));
                    let _e957 = vPal2_1;
                    shardC = mix(_e957, vec3(1f), vec3(0.55f));
                    let _e964 = dustC;
                    let _e965 = dust_2;
                    let _e969 = lit_5;
                    let _e973 = shardC;
                    let _e974 = shard;
                    let _e978 = pulse;
                    let _e984 = lit_5;
                    let _e989 = vis_5;
                    rcol = ((((_e964 * _e965) * (0.25f + (0.75f * _e969))) + (((_e973 * _e974) * (0.35f + (1.6f * _e978))) * (0.2f + (0.8f * _e984)))) * _e989);
                    let _e992 = dust_2;
                    let _e995 = shard;
                    ringA = clamp(((_e992 * 1.3f) + (_e995 * 0.6f)), 0f, 0.85f);
                    let _e1003 = c_24;
                    let _e1005 = c_24;
                    let _e1008 = ringA;
                    let _e1009 = front_1;
                    let _e1013 = rcol;
                    let _e1017 = d_22;
                    let _e1021 = ((_e1005.xyz * (1f - (_e1008 * _e1009))) + (_e1013 * (1f - smoothstep(3.2f, 3.9f, _e1017))));
                    c_24.x = _e1021.x;
                    c_24.y = _e1021.y;
                    c_24.z = _e1021.z;
                }
            }
        }
    }
    let _e1028 = c_24;
    return _e1028;
}

fn stadt_line(dist_1: f32, hw_1: f32, px_5: f32, spacing: f32) -> f32 {
    var dist_2: f32;
    var hw_2: f32;
    var px_6: f32;
    var spacing_1: f32;
    var w_18: f32;
    var m_3: f32;
    var avg: f32;

    dist_2 = dist_1;
    hw_2 = hw_1;
    px_6 = px_5;
    spacing_1 = spacing;
    let _e72 = hw_2;
    let _e73 = px_6;
    w_18 = max(_e72, _e73);
    let _e77 = w_18;
    let _e78 = px_6;
    let _e82 = w_18;
    let _e83 = px_6;
    let _e87 = dist_2;
    let _e90 = hw_2;
    let _e91 = w_18;
    m_3 = ((1f - smoothstep((_e77 - (_e78 * 0.5f)), (_e82 + (_e83 * 0.5f)), _e87)) * (_e90 / _e91));
    let _e96 = hw_2;
    let _e98 = spacing_1;
    avg = clamp(((2f * _e96) / max(_e98, 0.00001f)), 0f, 1f);
    let _e106 = avg;
    let _e107 = m_3;
    let _e110 = spacing_1;
    let _e111 = px_6;
    return mix(_e106, _e107, smoothstep(2f, 5f, (_e110 / _e111)));
}

fn stadt_grid(uv_4: vec2<f32>, f_13: f32, hw_3: f32, keep: f32, px_7: f32, sd_9: f32, cell_1: ptr<function, vec2<f32>>, loc: ptr<function, vec2<f32>>) -> f32 {
    var uv_5: vec2<f32>;
    var f_14: f32;
    var hw_4: f32;
    var keep_1: f32;
    var px_8: f32;
    var sd_10: f32;
    var g_5: vec2<f32>;
    var ix: vec2<f32>;
    var dd_3: vec2<f32>;
    var sp_2: f32;
    var res: f32;
    var kx: f32;
    var ky: f32;
    var mx: f32;
    var my: f32;

    uv_5 = uv_4;
    f_14 = f_13;
    hw_4 = hw_3;
    keep_1 = keep;
    px_8 = px_7;
    sd_10 = sd_9;
    let _e78 = uv_5;
    let _e79 = f_14;
    g_5 = (_e78 * _e79);
    let _e82 = g_5;
    (*cell_1) = floor(_e82);
    let _e84 = g_5;
    (*loc) = fract(_e84);
    let _e86 = g_5;
    ix = floor((_e86 + vec2(0.5f)));
    let _e92 = g_5;
    let _e93 = ix;
    let _e96 = f_14;
    dd_3 = (abs((_e92 - _e93)) / vec2(_e96));
    let _e101 = f_14;
    sp_2 = (1f / _e101);
    let _e106 = sp_2;
    let _e107 = px_8;
    res = smoothstep(2f, 5f, (_e106 / _e107));
    let _e111 = keep_1;
    let _e113 = keep_1;
    let _e115 = ix;
    let _e117 = (*cell_1);
    let _e120 = sd_10;
    let _e123 = hash21_((vec2<f32>(_e115.x, _e117.y) + vec2(_e120)));
    let _e125 = res;
    kx = mix(_e111, step((1f - _e113), _e123), _e125);
    let _e128 = keep_1;
    let _e130 = keep_1;
    let _e132 = (*cell_1);
    let _e134 = ix;
    let _e137 = sd_10;
    let _e143 = hash21_(((vec2<f32>(_e132.x, _e134.y) + vec2(_e137)) + vec2(71.3f)));
    let _e145 = res;
    ky = mix(_e128, step((1f - _e130), _e143), _e145);
    let _e148 = dd_3;
    let _e150 = hw_4;
    let _e151 = px_8;
    let _e152 = sp_2;
    let _e153 = stadt_line(_e148.x, _e150, _e151, _e152);
    let _e154 = kx;
    mx = (_e153 * _e154);
    let _e157 = dd_3;
    let _e159 = hw_4;
    let _e160 = px_8;
    let _e161 = sp_2;
    let _e162 = stadt_line(_e157.y, _e159, _e160, _e161);
    let _e163 = ky;
    my = (_e162 * _e163);
    let _e168 = mx;
    let _e171 = my;
    return (1f - ((1f - _e168) * (1f - _e171)));
}

fn stadt_foot(loc_1: vec2<f32>, m_4: f32, s_19: f32) -> f32 {
    var loc_2: vec2<f32>;
    var m_5: f32;
    var s_20: f32;
    var a_24: vec2<f32>;

    loc_2 = loc_1;
    m_5 = m_4;
    s_20 = s_19;
    let _e70 = m_5;
    let _e71 = s_20;
    let _e74 = m_5;
    let _e76 = loc_2;
    let _e80 = m_5;
    let _e84 = m_5;
    let _e86 = s_20;
    let _e89 = loc_2;
    a_24 = (smoothstep(vec2((_e70 - _e71)), vec2(_e74), _e76) * (vec2(1f) - smoothstep(vec2((1f - _e80)), vec2(((1f - _e84) + _e86)), _e89)));
    let _e95 = a_24;
    let _e97 = a_24;
    return (_e95.x * _e97.y);
}

fn stadt_bands(p_40: vec2<f32>, d_23: f32, kV: f32, sd_11: f32) -> vec3<f32> {
    var p_41: vec2<f32>;
    var d_24: f32;
    var kV_1: f32;
    var sd_12: f32;
    var acc: vec3<f32> = vec3(0f);
    var px_9: f32;
    var i_21: i32 = 0i;
    var fi_3: f32;
    var on_1: f32;
    var h_12: vec3<f32>;
    var nw_1: vec3<f32>;
    var nv: vec3<f32>;
    var R_7: f32;
    var local_33: vec2<f32>;
    var u_6: vec2<f32>;
    var v2_2: vec2<f32>;
    var V3_: vec3<f32>;
    var B_1: f32;
    var local_34: f32;
    var pr: vec2<f32>;
    var e2_5: vec2<f32>;
    var e_6: f32;
    var gr: vec2<f32>;
    var dist_3: f32;
    var behind: f32;
    var t_15: f32;
    var N_5: f32;
    var local_35: f32;
    var dir_5: f32;
    var k_8: f32;
    var sp_3: f32;
    var kc: f32;
    var res_1: f32;
    var pres: f32;
    var lights: f32;
    var stream: f32;
    var core_3: f32;
    var lc_3: vec3<f32>;

    p_41 = p_40;
    d_24 = d_23;
    kV_1 = kV;
    sd_12 = sd_11;
    let _e76 = vPx_1;
    px_9 = (1f / max(_e76, 1f));
    loop {
        let _e83 = i_21;
        if !((_e83 < 4i)) {
            break;
        }
        {
            let _e90 = i_21;
            fi_3 = f32(_e90);
            let _e93 = fi_3;
            let _e96 = fi_3;
            let _e101 = kV_1;
            on_1 = smoothstep((_e93 * 0.22f), ((_e96 * 0.22f) + 0.14f), _e101);
            let _e104 = on_1;
            if (_e104 <= 0f) {
                continue;
            }
            let _e107 = fi_3;
            let _e112 = sd_12;
            let _e115 = hash33_(vec3<f32>(((_e107 * 3.7f) + 1f), _e112, 5f));
            h_12 = _e115;
            let _e117 = h_12;
            let _e124 = h_12;
            nw_1 = normalize(vec3<f32>(((_e117.x - 0.5f) * 1.1f), 1f, ((_e124.y - 0.5f) * 1.1f)));
            let _e133 = params;
            let _e144 = nw_1;
            nv = (mat3x3<f32>(_e133.field_viewMatrix[0].xyz, _e133.field_viewMatrix[1].xyz, _e133.field_viewMatrix[2].xyz) * _e144);
            let _e148 = fi_3;
            let _e152 = h_12;
            R_7 = ((1.2f + (_e148 * 0.19f)) + (_e152.z * 0.1f));
            let _e158 = nv;
            if (length(_e158.xy) > 0.001f) {
                let _e163 = nv;
                let _e166 = nv;
                local_33 = normalize(vec2<f32>(-(_e163.y), _e166.x));
            } else {
                local_33 = vec2<f32>(1f, 0f);
            }
            let _e174 = local_33;
            u_6 = _e174;
            let _e176 = u_6;
            let _e179 = u_6;
            v2_2 = vec2<f32>(-(_e176.y), _e179.x);
            let _e183 = nv;
            let _e184 = u_6;
            V3_ = cross(_e183, vec3<f32>(_e184.x, _e184.y, 0f));
            let _e191 = R_7;
            let _e192 = V3_;
            let _e194 = v2_2;
            B_1 = (_e191 * dot(_e192.xy, _e194));
            let _e198 = B_1;
            if (_e198 < 0f) {
                let _e201 = B_1;
                local_34 = min(_e201, -0.015f);
            } else {
                let _e205 = B_1;
                local_34 = max(_e205, 0.015f);
            }
            let _e209 = local_34;
            B_1 = _e209;
            let _e210 = p_41;
            let _e211 = u_6;
            let _e213 = p_41;
            let _e214 = v2_2;
            pr = vec2<f32>(dot(_e210, _e211), dot(_e213, _e214));
            let _e218 = pr;
            let _e219 = R_7;
            let _e220 = B_1;
            e2_5 = (_e218 / vec2<f32>(_e219, _e220));
            let _e224 = e2_5;
            e_6 = length(_e224);
            let _e227 = pr;
            let _e229 = R_7;
            let _e230 = R_7;
            let _e233 = pr;
            let _e235 = B_1;
            let _e236 = B_1;
            let _e240 = e_6;
            gr = (vec2<f32>((_e227.x / (_e229 * _e230)), (_e233.y / (_e235 * _e236))) / vec2(max(_e240, 0.0001f)));
            let _e246 = e_6;
            let _e250 = gr;
            dist_3 = (abs((_e246 - 1f)) / max(length(_e250), 0.0001f));
            let _e256 = dist_3;
            if (_e256 > 0.05f) {
                continue;
            }
            let _e259 = e2_5;
            let _e261 = V3_;
            let _e269 = d_24;
            behind = (step((_e259.y * _e261.z), 0f) * (1f - smoothstep(0.985f, 1.005f, _e269)));
            let _e274 = e2_5;
            let _e276 = e2_5;
            t_15 = atan2(_e274.y, _e276.x);
            let _e282 = h_12;
            N_5 = floor((110f + (80f * _e282.x)));
            let _e288 = h_12;
            if (_e288.y > 0.5f) {
                local_35 = 1f;
            } else {
                local_35 = -1f;
            }
            let _e296 = local_35;
            dir_5 = _e296;
            let _e298 = t_15;
            let _e300 = N_5;
            let _e302 = params;
            let _e307 = h_12;
            let _e312 = dir_5;
            k_8 = (((_e298 / stadt_PI2_) * _e300) - ((_e302.field_uTime.x * (0.35f + (0.4f * _e307.z))) * _e312));
            let _e316 = R_7;
            let _e317 = t_15;
            let _e320 = B_1;
            let _e321 = t_15;
            let _e327 = N_5;
            sp_3 = ((stadt_PI2_ * length(vec2<f32>((_e316 * sin(_e317)), (_e320 * cos(_e321))))) / _e327);
            let _e330 = k_8;
            kc = floor((_e330 + 0.5f));
            let _e337 = sp_3;
            let _e338 = px_9;
            res_1 = smoothstep(2f, 5f, (_e337 / _e338));
            let _e344 = kc;
            let _e345 = fi_3;
            let _e348 = sd_12;
            let _e351 = hash21_(vec2<f32>(_e344, ((_e345 * 17f) + _e348)));
            let _e353 = res_1;
            pres = mix(0.6f, step(0.4f, _e351), _e353);
            let _e356 = k_8;
            let _e357 = kc;
            let _e360 = sp_3;
            let _e363 = px_9;
            let _e364 = sp_3;
            let _e365 = stadt_line((abs((_e356 - _e357)) * _e360), 0.0035f, _e363, _e364);
            let _e366 = pres;
            lights = (_e365 * _e366);
            let _e369 = dist_3;
            let _e371 = px_9;
            let _e373 = stadt_line(_e369, 0.0015f, _e371, 1f);
            stream = _e373;
            let _e375 = dist_3;
            let _e377 = px_9;
            let _e379 = stadt_line(_e375, 0.0035f, _e377, 1f);
            core_3 = _e379;
            let _e385 = vPal2_1;
            let _e388 = h_12;
            lc_3 = mix(vec3<f32>(1f, 0.96f, 0.88f), _e385, vec3((0.35f + (0.5f * _e388.x))));
            let _e395 = acc;
            let _e396 = lc_3;
            let _e398 = stream;
            let _e401 = core_3;
            let _e403 = lights;
            let _e408 = behind;
            let _e411 = on_1;
            acc = (_e395 + (((_e396 * ((0.22f * _e398) + ((1.3f * _e401) * _e403))) * (1f - _e408)) * _e411));
        }
        continuing {
            let _e87 = i_21;
            i_21 = (_e87 + 1i);
        }
    }
    let _e414 = acc;
    let _e416 = params;
    let _e421 = params;
    let _e424 = d_24;
    return (_e414 * (1f - smoothstep((_e416.field_uGlow.x * 0.6f), _e421.field_uGlow.x, _e424)));
}

fn planet_stadt(p_42: vec2<f32>, d_25: f32, n_36: vec3<f32>, cover_24: f32) -> vec4<f32> {
    var p_43: vec2<f32>;
    var d_26: f32;
    var n_37: vec3<f32>;
    var cover_25: f32;
    var sd_13: f32;
    var kL: f32;
    var kA: f32;
    var kV_2: f32;
    var air_7: vec3<f32>;
    var col_15: vec3<f32> = vec3(0f);
    var spd: f32 = 0.02f;
    var q_24: vec3<f32>;
    var sb: vec3<f32>;
    var l_9: f32;
    var pxs: f32;
    var cen: f32 = 0f;
    var axes: f32 = 0f;
    var core_4: f32 = 0f;
    var i_22: i32 = 0i;
    var fi_4: f32;
    var h_13: vec3<f32>;
    var c_25: vec3<f32>;
    var local_36: f32;
    var big: f32;
    var g_6: f32;
    var R_8: f32;
    var local_37: vec3<f32>;
    var t1_2: vec3<f32>;
    var t2_2: vec3<f32>;
    var nr: f32;
    var u_7: f32;
    var dudg: f32;
    var ring_2: f32;
    var m_6: f32;
    var az_1: f32;
    var spR: f32;
    var daz: f32;
    var rad_3: f32;
    var a_25: vec3<f32>;
    var stv: vec3<f32>;
    var uv_6: vec2<f32>;
    var su_1: vec2<f32>;
    var fc: f32;
    var adom: f32;
    var pxu: f32;
    var fsd: f32;
    var nD: f32;
    var nU: f32;
    var f1_4: f32 = 2.5f;
    var c1_3: vec2<f32>;
    var l1_: vec2<f32>;
    var c2_3: vec2<f32>;
    var l2_: vec2<f32>;
    var c3_1: vec2<f32>;
    var l3_: vec2<f32>;
    var st1_: f32;
    var hr_1: f32;
    var ang_1: f32;
    var ca: f32;
    var sa: f32;
    var R2_1: mat2x2<f32>;
    var dc: vec2<f32>;
    var uvr: vec2<f32>;
    var sur: vec2<f32>;
    var st2_: f32;
    var st3_: f32;
    var fade1_: f32;
    var fade2_: f32;
    var fade3_: f32;
    var hb_1: f32;
    var kb_1: f32;
    var lbp: vec2<f32>;
    var cb: vec2<f32>;
    var lb: vec2<f32>;
    var hbld: f32;
    var mg: f32;
    var cellB: f32;
    var fadeB: f32;
    var soft_7: f32;
    var foot: f32;
    var lc_4: f32;
    var slope: f32;
    var slen: f32;
    var sdir: vec2<f32>;
    var shd: f32;
    var tint_2: vec3<f32>;
    var base_1: vec3<f32>;
    var roof: vec3<f32>;
    var ground_2: vec3<f32>;
    var asph: vec3<f32>;
    var street: f32;
    var alb_9: vec3<f32>;
    var roofK: f32;
    var q2_: vec3<f32>;
    var sm: f32;
    var smog: f32;
    var smogCol: vec3<f32>;
    var dens_4: f32;
    var lit_6: f32;
    var Lnet: f32;
    var Lwin: f32;
    var L_1: f32;
    var nk: f32;
    var lightCol: vec3<f32>;
    var r_15: vec4<f32>;

    p_43 = p_42;
    d_26 = d_25;
    n_37 = n_36;
    cover_25 = cover_24;
    let _e72 = vSeed_1;
    sd_13 = (_e72 * 91.7f);
    let _e76 = vLook_1;
    kL = _e76.y;
    let _e79 = vLook_1;
    kA = _e79.z;
    let _e82 = vLook_1;
    kV_2 = _e82.w;
    let _e89 = vPal2_1;
    air_7 = mix(vec3<f32>(0.8f, 0.72f, 0.62f), _e89, vec3(0.2f));
    let _e97 = cover_25;
    if (_e97 > 0f) {
        {
            let _e102 = n_37;
            let _e103 = spd;
            let _e104 = planetFrame(_e102, _e103);
            q_24 = _e104;
            let _e106 = vL_1;
            let _e107 = spd;
            let _e108 = planetFrame(_e106, _e107);
            sb = _e108;
            let _e110 = n_37;
            let _e111 = vL_1;
            l_9 = dot(_e110, _e111);
            let _e115 = vPx_1;
            let _e118 = n_37;
            pxs = (1f / (max(_e115, 1f) * max(_e118.z, 0.2f)));
            loop {
                let _e133 = i_22;
                if !((_e133 < 7i)) {
                    break;
                }
                {
                    let _e140 = i_22;
                    fi_4 = f32(_e140);
                    let _e143 = fi_4;
                    let _e148 = sd_13;
                    let _e149 = fi_4;
                    let _e153 = hash33_(vec3<f32>(((_e143 * 7.3f) + 0.5f), _e148, (_e149 + 3.1f)));
                    h_13 = _e153;
                    let _e155 = h_13;
                    c_25 = normalize((((_e155 * 2f) - vec3(1f)) + vec3(0.001f)));
                    let _e168 = h_13;
                    let _e172 = h_13;
                    let _e178 = i_22;
                    if (_e178 < 4i) {
                        local_36 = 1f;
                    } else {
                        local_36 = 0.55f;
                    }
                    let _e184 = local_36;
                    big = ((0.45f + (0.55f * fract(((_e168.x * 7.1f) + _e172.y)))) * _e184);
                    let _e187 = q_24;
                    let _e188 = c_25;
                    g_6 = acos(clamp(dot(_e187, _e188), -1f, 1f));
                    let _e198 = big;
                    R_8 = (0.4f + (0.4f * _e198));
                    let _e202 = cen;
                    let _e203 = g_6;
                    let _e205 = g_6;
                    let _e207 = R_8;
                    let _e208 = R_8;
                    let _e214 = big;
                    cen = (_e202 + (exp(((-(_e203) * _e205) / ((_e207 * _e208) * 0.3f))) * _e214));
                    let _e217 = core_4;
                    let _e218 = g_6;
                    let _e220 = g_6;
                    let _e224 = big;
                    let _e229 = big;
                    core_4 = (_e217 + (exp(((-(_e218) * _e220) / (0.003f + (0.008f * _e224)))) * _e229));
                    let _e232 = g_6;
                    let _e233 = R_8;
                    if (_e232 < (_e233 * 1.6f)) {
                        {
                            let _e237 = c_25;
                            let _e238 = c_25;
                            if (abs(_e238.y) < 0.9f) {
                                local_37 = vec3<f32>(0f, 1f, 0f);
                            } else {
                                local_37 = vec3<f32>(1f, 0f, 0f);
                            }
                            let _e252 = local_37;
                            t1_2 = normalize(cross(_e237, _e252));
                            let _e256 = c_25;
                            let _e257 = t1_2;
                            t2_2 = cross(_e256, _e257);
                            let _e262 = h_13;
                            nr = (4f + (3f * _e262.y));
                            let _e267 = g_6;
                            let _e268 = R_8;
                            let _e271 = nr;
                            u_7 = (sqrt((_e267 / _e268)) * _e271);
                            let _e274 = nr;
                            let _e276 = g_6;
                            let _e279 = R_8;
                            dudg = (_e274 / (2f * sqrt((max(_e276, 0.001f) * _e279))));
                            let _e285 = u_7;
                            let _e286 = u_7;
                            let _e292 = dudg;
                            let _e295 = pxs;
                            let _e297 = dudg;
                            let _e299 = stadt_line((abs((_e285 - floor((_e286 + 0.5f)))) / _e292), 0.0052f, _e295, (1f / _e297));
                            let _e300 = R_8;
                            let _e301 = R_8;
                            let _e304 = g_6;
                            ring_2 = (_e299 * smoothstep(_e300, (_e301 * 0.7f), _e304));
                            let _e310 = h_13;
                            m_6 = floor((6f + (7f * _e310.z)));
                            let _e316 = q_24;
                            let _e317 = t2_2;
                            let _e319 = q_24;
                            let _e320 = t1_2;
                            let _e324 = g_6;
                            let _e327 = fi_4;
                            az_1 = (atan2(dot(_e316, _e317), dot(_e319, _e320)) + (0.16f * sin(((_e324 * 9f) + (_e327 * 2f)))));
                            let _e335 = g_6;
                            let _e340 = m_6;
                            spR = ((max(sin(_e335), 0.0001f) * stadt_PI2_) / _e340);
                            let _e343 = az_1;
                            let _e344 = m_6;
                            let _e353 = spR;
                            daz = (abs((fract((((_e343 * _e344) / stadt_PI2_) + 0.5f)) - 0.5f)) * _e353);
                            let _e356 = daz;
                            let _e358 = pxs;
                            let _e359 = spR;
                            let _e360 = stadt_line(_e356, 0.0035f, _e358, _e359);
                            let _e361 = R_8;
                            let _e364 = R_8;
                            let _e367 = g_6;
                            rad_3 = (_e360 * smoothstep((_e361 * 1.6f), (_e364 * 0.8f), _e367));
                            let _e371 = axes;
                            let _e372 = ring_2;
                            let _e373 = rad_3;
                            let _e377 = big;
                            axes = max(_e371, (max(_e372, _e373) * (0.55f + (0.45f * _e377))));
                        }
                    }
                }
                continuing {
                    let _e137 = i_22;
                    i_22 = (_e137 + 1i);
                }
            }
            let _e382 = cen;
            cen = clamp(_e382, 0f, 1.5f);
            let _e386 = q_24;
            a_25 = abs(_e386);
            let _e389 = sb;
            let _e390 = q_24;
            let _e391 = sb;
            let _e392 = q_24;
            stv = (_e389 - (_e390 * dot(_e391, _e392)));
            let _e400 = a_25;
            let _e402 = a_25;
            let _e405 = a_25;
            let _e407 = a_25;
            if ((_e400.x >= _e402.y) && (_e405.x >= _e407.z)) {
                {
                    let _e411 = q_24;
                    let _e413 = a_25;
                    uv_6 = (_e411.yz / vec2(_e413.x));
                    let _e417 = stv;
                    su_1 = _e417.yz;
                    let _e420 = q_24;
                    fc = (1f + sign(_e420.x));
                }
            } else {
                let _e424 = a_25;
                let _e426 = a_25;
                if (_e424.y >= _e426.z) {
                    {
                        let _e429 = q_24;
                        let _e431 = a_25;
                        uv_6 = (_e429.xz / vec2(_e431.y));
                        let _e435 = stv;
                        su_1 = _e435.xz;
                        let _e438 = q_24;
                        fc = (4f + sign(_e438.y));
                    }
                } else {
                    {
                        let _e442 = q_24;
                        let _e444 = a_25;
                        uv_6 = (_e442.xy / vec2(_e444.z));
                        let _e448 = stv;
                        su_1 = _e448.xy;
                        let _e451 = q_24;
                        fc = (7f + sign(_e451.z));
                    }
                }
            }
            let _e455 = a_25;
            let _e457 = a_25;
            let _e459 = a_25;
            adom = max(_e455.x, max(_e457.y, _e459.z));
            let _e464 = pxs;
            let _e465 = adom;
            let _e466 = adom;
            pxu = (_e464 / (_e465 * _e466));
            let _e470 = sd_13;
            let _e471 = fc;
            fsd = (_e470 + (_e471 * 13.7f));
            let _e476 = q_24;
            let _e479 = sd_13;
            let _e483 = planetOctaves(3f);
            let _e486 = pfbm(((_e476 * 3f) + vec3(_e479)), min(_e483, 5f));
            nD = _e486;
            let _e488 = q_24;
            let _e491 = sd_13;
            let _e498 = planetOctaves(7f);
            let _e501 = pfbm((((_e488 * 7f) + vec3(_e491)) + vec3(40f)), min(_e498, 4f));
            nU = _e501;
            let _e503 = uv_6;
            let _e504 = nD;
            let _e505 = nU;
            uv_6 = (_e503 + ((vec2<f32>(_e504, _e505) - vec2(0.5f)) * 0.07f));
            let _e521 = uv_6;
            let _e522 = f1_4;
            let _e525 = pxu;
            let _e526 = fsd;
            let _e531 = stadt_grid(_e521, _e522, 0.009f, 0.8f, _e525, _e526, (&c1_3), (&l1_));
            st1_ = _e531;
            let _e533 = c1_3;
            let _e534 = fsd;
            let _e540 = hash21_(((_e533 + vec2(_e534)) + vec2(3f)));
            hr_1 = _e540;
            let _e542 = hr_1;
            let _e548 = hr_1;
            ang_1 = (((_e542 - 0.5f) * 1.5f) * step(0.4f, _e548));
            let _e552 = ang_1;
            ca = cos(_e552);
            let _e555 = ang_1;
            sa = sin(_e555);
            let _e558 = ca;
            let _e559 = sa;
            let _e560 = sa;
            let _e562 = ca;
            R2_1 = mat2x2<f32>(vec2<f32>(_e558, _e559), vec2<f32>(-(_e560), _e562));
            let _e567 = c1_3;
            let _e571 = f1_4;
            dc = ((_e567 + vec2(0.5f)) / vec2(_e571));
            let _e575 = R2_1;
            let _e576 = uv_6;
            let _e577 = dc;
            let _e580 = dc;
            uvr = ((_e575 * (_e576 - _e577)) + _e580);
            let _e583 = R2_1;
            let _e584 = su_1;
            sur = (_e583 * _e584);
            let _e587 = uvr;
            let _e588 = f1_4;
            let _e593 = pxu;
            let _e594 = fsd;
            let _e601 = stadt_grid(_e587, (_e588 * 4f), 0.0038f, 0.85f, _e593, (_e594 + 5f), (&c2_3), (&l2_));
            st2_ = _e601;
            let _e603 = uvr;
            let _e604 = f1_4;
            let _e609 = pxu;
            let _e610 = fsd;
            let _e617 = stadt_grid(_e603, (_e604 * 16f), 0.0014f, 0.75f, _e609, (_e610 + 9f), (&c3_1), (&l3_));
            st3_ = _e617;
            let _e622 = f1_4;
            let _e624 = pxu;
            fade1_ = smoothstep(1.5f, 4f, ((1f / _e622) / _e624));
            let _e631 = f1_4;
            let _e633 = pxu;
            fade2_ = smoothstep(1.5f, 4f, ((0.25f / _e631) / _e633));
            let _e640 = f1_4;
            let _e642 = pxu;
            fade3_ = smoothstep(2f, 6f, ((0.0625f / _e640) / _e642));
            let _e646 = c3_1;
            let _e647 = fsd;
            let _e653 = hash21_(((_e646 + vec2(_e647)) + vec2(1f)));
            hb_1 = _e653;
            let _e655 = hb_1;
            let _e658 = cen;
            hb_1 = pow(_e655, mix(3f, 0.8f, clamp(_e658, 0f, 1f)));
            let _e666 = c3_1;
            let _e667 = fsd;
            let _e673 = hash21_(((_e666 + vec2(_e667)) + vec2(2f)));
            kb_1 = floor((2f + (3f * _e673)));
            let _e678 = l3_;
            let _e679 = kb_1;
            lbp = (_e678 * _e679);
            let _e682 = lbp;
            cb = floor(_e682);
            let _e685 = lbp;
            lb = fract(_e685);
            let _e688 = cb;
            let _e689 = c3_1;
            let _e693 = fsd;
            let _e699 = hash21_((((_e688 + (_e689 * 7f)) + vec2(_e693)) + vec2(4f)));
            let _e702 = hb_1;
            hbld = (_e699 * (0.3f + (0.7f * _e702)));
            let _e709 = cb;
            let _e710 = c3_1;
            let _e714 = fsd;
            let _e720 = hash21_((((_e709 + (_e710 * 3f)) + vec2(_e714)) + vec2(6f)));
            mg = (0.08f + (0.12f * _e720));
            let _e725 = f1_4;
            let _e726 = kb_1;
            cellB = (0.0625f / (_e725 * _e726));
            let _e732 = cellB;
            let _e733 = pxu;
            fadeB = smoothstep(3f, 7f, (_e732 / _e733));
            let _e737 = pxu;
            let _e738 = cellB;
            soft_7 = clamp((_e737 / _e738), 0.03f, 0.5f);
            let _e744 = lb;
            let _e745 = mg;
            let _e746 = soft_7;
            let _e747 = stadt_foot(_e744, _e745, _e746);
            foot = _e747;
            let _e749 = l_9;
            lc_4 = max(_e749, 0f);
            let _e754 = lc_4;
            let _e755 = lc_4;
            let _e761 = lc_4;
            slope = clamp((sqrt(max((1f - (_e754 * _e755)), 0f)) / max(_e761, 0.06f)), 0f, 4f);
            let _e769 = hbld;
            let _e772 = slope;
            slen = ((_e769 * 0.4f) * _e772);
            let _e775 = sur;
            let _e776 = sur;
            sdir = (_e775 / vec2(max(length(_e776), 0.00001f)));
            let _e783 = lb;
            let _e784 = sdir;
            let _e785 = slen;
            let _e790 = mg;
            let _e791 = soft_7;
            let _e792 = stadt_foot((_e783 + ((_e784 * _e785) * 0.5f)), _e790, _e791);
            let _e793 = lb;
            let _e794 = sdir;
            let _e795 = slen;
            let _e798 = mg;
            let _e799 = soft_7;
            let _e800 = stadt_foot((_e793 + (_e794 * _e795)), _e798, _e799);
            let _e803 = foot;
            shd = (max(_e792, _e800) * (1f - _e803));
            let _e808 = sd_13;
            let _e812 = hash33_(vec3<f32>(_e808, 1f, 2f));
            tint_2 = (vec3(1f) + ((_e812 - vec3(0.5f)) * 0.12f));
            let _e821 = vPal1_1;
            let _e822 = tint_2;
            let _e826 = nD;
            let _e832 = cen;
            base_1 = (((_e821 * _e822) * (0.5f + (0.95f * _e826))) * (0.9f + (0.2f * min(_e832, 1f))));
            let _e839 = base_1;
            let _e843 = c1_3;
            let _e844 = fsd;
            let _e850 = hash21_(((_e843 + vec2(_e844)) + vec2(8f)));
            let _e853 = fade1_;
            base_1 = (_e839 * mix(1f, (0.92f + (0.16f * _e850)), _e853));
            let _e856 = base_1;
            let _e860 = c2_3;
            let _e861 = fsd;
            let _e867 = hash21_(((_e860 + vec2(_e861)) + vec2(12f)));
            let _e870 = fade2_;
            base_1 = (_e856 * mix(1f, (0.93f + (0.14f * _e867)), _e870));
            let _e873 = base_1;
            let _e877 = hb_1;
            let _e880 = fade3_;
            let _e886 = hbld;
            let _e889 = fadeB;
            roof = ((_e873 * mix(1f, (0.8f + (0.4f * _e877)), _e880)) * mix(1f, (0.72f + (0.55f * _e886)), _e889));
            let _e893 = base_1;
            ground_2 = (_e893 * 0.6f);
            let _e897 = base_1;
            asph = (_e897 * 0.62f);
            let _e903 = st1_;
            let _e908 = st2_;
            let _e914 = st3_;
            street = (1f - (((1f - (_e903 * 0.8f)) * (1f - (_e908 * 0.7f))) * (1f - (_e914 * 0.8f))));
            let _e921 = roof;
            let _e922 = ground_2;
            let _e924 = foot;
            let _e926 = fadeB;
            alb_9 = mix(_e921, _e922, vec3(((1f - _e924) * _e926)));
            let _e931 = alb_9;
            let _e932 = asph;
            let _e933 = street;
            alb_9 = mix(_e931, _e932, vec3(_e933));
            let _e936 = alb_9;
            let _e937 = asph;
            let _e940 = axes;
            let _e941 = kA;
            alb_9 = mix(_e936, (_e937 * 1.15f), vec3(((_e940 * _e941) * 0.8f)));
            let _e947 = alb_9;
            let _e950 = shd;
            let _e952 = fadeB;
            alb_9 = (_e947 * (1f - ((0.6f * _e950) * _e952)));
            let _e956 = alb_9;
            let _e959 = slope;
            let _e966 = hb_1;
            let _e970 = fadeB;
            alb_9 = (_e956 * mix((1f - ((0.1f * clamp((_e959 * 0.5f), 0f, 1f)) * _e966)), 1f, _e970));
            let _e974 = street;
            let _e977 = foot;
            let _e979 = hbld;
            let _e984 = fadeB;
            roofK = ((1f - _e974) * mix(1f, (_e977 * (0.4f + (_e979 * 1.4f))), _e984));
            let _e988 = alb_9;
            let _e989 = n_37;
            let _e991 = planetShade(_e988, _e989, 0.12f);
            col_15 = _e991;
            let _e992 = col_15;
            let _e993 = vPal1_1;
            let _e999 = n_37;
            let _e1001 = planetSpec(_e999, 40f);
            let _e1004 = roofK;
            let _e1006 = n_37;
            let _e1008 = planetSpec(_e1006, 6f);
            col_15 = (_e992 + (((_e993 * 0.5f) + vec3(0.5f)) * (((_e1001 * 0.3f) * _e1004) + (_e1008 * 0.05f))));
            let _e1014 = n_37;
            let _e1015 = spd;
            let _e1018 = planetFrame(_e1014, (_e1015 * 1.7f));
            q2_ = _e1018;
            let _e1020 = q2_;
            let _e1023 = sd_13;
            let _e1030 = planetOctaves(4f);
            let _e1033 = pfbm((((_e1020 * 4f) + vec3(_e1023)) + vec3(20f)), min(_e1030, 4f));
            sm = _e1033;
            let _e1037 = sm;
            smog = (smoothstep(0.48f, 0.78f, _e1037) * 0.4f);
            let _e1042 = vPal1_1;
            smogCol = mix(_e1042, vec3<f32>(0.78f, 0.7f, 0.6f), vec3(0.6f));
            let _e1051 = col_15;
            let _e1053 = smog;
            let _e1058 = smogCol;
            let _e1059 = n_37;
            let _e1061 = planetShade(_e1058, _e1059, 0.15f);
            let _e1062 = smog;
            col_15 = mix((_e1051 * (1f - (_e1053 * 0.3f))), _e1061, vec3(_e1062));
            let _e1066 = cen;
            let _e1072 = nU;
            let _e1073 = cen;
            dens_4 = ((0.12f + _e1066) * mix(0.3f, 1f, smoothstep(0.3f, 0.62f, (_e1072 + (_e1073 * 0.2f)))));
            let _e1081 = dens_4;
            let _e1085 = c2_3;
            let _e1086 = fsd;
            let _e1092 = hash21_(((_e1085 + vec2(_e1086)) + vec2(11f)));
            let _e1095 = fade2_;
            dens_4 = (_e1081 * mix(1f, (0.45f + (1.1f * _e1092)), _e1095));
            let _e1099 = cb;
            let _e1100 = c3_1;
            let _e1104 = fsd;
            let _e1110 = hash21_((((_e1099 + (_e1100 * 5f)) + vec2(_e1104)) + vec2(9f)));
            lit_6 = step(0.45f, _e1110);
            let _e1113 = st1_;
            let _e1116 = st2_;
            let _e1120 = st3_;
            let _e1124 = axes;
            let _e1125 = kA;
            Lnet = ((((_e1113 * 0.9f) + (_e1116 * 0.65f)) + (_e1120 * 0.45f)) + ((_e1124 * _e1125) * 1.8f));
            let _e1133 = lit_6;
            let _e1134 = foot;
            let _e1136 = fadeB;
            Lwin = (0.3f * mix(0.3f, (_e1133 * _e1134), _e1136));
            let _e1140 = dens_4;
            let _e1142 = Lnet;
            let _e1146 = Lwin;
            let _e1151 = core_4;
            let _e1155 = cen;
            let _e1156 = cen;
            L_1 = (((_e1140 * ((0.14f + (_e1142 * 0.8f)) + (_e1146 * 1.5f))) + (_e1151 * 1.4f)) + ((_e1155 * _e1156) * 0.22f));
            let _e1165 = l_9;
            nk = smoothstep(0.12f, -0.25f, _e1165);
            let _e1168 = vPal2_1;
            let _e1173 = core_4;
            let _e1174 = cen;
            lightCol = mix(_e1168, vec3<f32>(1f, 0.96f, 0.88f), vec3((clamp((_e1173 + (_e1174 * 0.25f)), 0f, 1f) * 0.6f)));
            let _e1186 = col_15;
            let _e1187 = lightCol;
            let _e1188 = L_1;
            let _e1190 = nk;
            let _e1192 = kL;
            let _e1197 = smog;
            col_15 = (_e1186 + (((((_e1187 * _e1188) * _e1190) * _e1192) * 1.5f) * (1f - (_e1197 * 0.45f))));
            let _e1203 = col_15;
            let _e1204 = lightCol;
            let _e1205 = smog;
            let _e1208 = cen;
            let _e1213 = nk;
            let _e1215 = kL;
            col_15 = (_e1203 + ((((_e1204 * _e1205) * (0.06f + (_e1208 * 0.12f))) * _e1213) * _e1215));
        }
    }
    let _e1218 = col_15;
    let _e1219 = air_7;
    let _e1221 = p_43;
    let _e1222 = d_26;
    let _e1223 = n_37;
    let _e1224 = cover_25;
    let _e1225 = planetFinish(_e1218, _e1219, 0.35f, _e1221, _e1222, _e1223, _e1224);
    r_15 = _e1225;
    let _e1227 = r_15;
    let _e1229 = r_15;
    let _e1231 = p_43;
    let _e1232 = d_26;
    let _e1233 = kV_2;
    let _e1234 = sd_13;
    let _e1235 = stadt_bands(_e1231, _e1232, _e1233, _e1234);
    let _e1236 = (_e1229.xyz + _e1235);
    r_15.x = _e1236.x;
    r_15.y = _e1236.y;
    r_15.z = _e1236.z;
    let _e1243 = r_15;
    return _e1243;
}

fn saturn_g(x_19: f32, c_26: f32, w_19: f32) -> f32 {
    var x_20: f32;
    var c_27: f32;
    var w_20: f32;
    var t_16: f32;

    x_20 = x_19;
    c_27 = c_26;
    w_20 = w_19;
    let _e71 = x_20;
    let _e72 = c_27;
    let _e74 = w_20;
    t_16 = ((_e71 - _e72) / _e74);
    let _e77 = t_16;
    let _e79 = t_16;
    return exp((-(_e77) * _e79));
}

fn saturn_n1_(x_21: f32) -> f32 {
    var x_22: f32;
    var i_23: f32;
    var f_15: f32;

    x_22 = x_21;
    let _e67 = x_22;
    i_23 = floor(_e67);
    let _e70 = x_22;
    f_15 = fract(_e70);
    let _e73 = f_15;
    let _e74 = f_15;
    let _e78 = f_15;
    f_15 = ((_e73 * _e74) * (3f - (2f * _e78)));
    let _e82 = i_23;
    let _e83 = hash11_(_e82);
    let _e84 = i_23;
    let _e87 = hash11_((_e84 + 1f));
    let _e88 = f_15;
    return mix(_e83, _e87, _e88);
}

fn saturn_band(a_26: f32, b_10: f32, x_23: f32, e_7: f32) -> f32 {
    var a_27: f32;
    var b_11: f32;
    var x_24: f32;
    var e_8: f32;

    a_27 = a_26;
    b_11 = b_10;
    x_24 = x_23;
    e_8 = e_7;
    let _e73 = a_27;
    let _e74 = e_8;
    let _e76 = a_27;
    let _e77 = e_8;
    let _e79 = x_24;
    let _e81 = b_11;
    let _e82 = e_8;
    let _e84 = b_11;
    let _e85 = e_8;
    let _e87 = x_24;
    return (smoothstep((_e73 - _e74), (_e76 + _e77), _e79) - smoothstep((_e81 - _e82), (_e84 + _e85), _e87));
}

fn saturn_gap(c_28: f32, w_21: f32, x_25: f32, e_9: f32) -> f32 {
    var c_29: f32;
    var w_22: f32;
    var x_26: f32;
    var e_10: f32;

    c_29 = c_28;
    w_22 = w_21;
    x_26 = x_25;
    e_10 = e_9;
    let _e73 = c_29;
    let _e74 = w_22;
    let _e78 = c_29;
    let _e79 = w_22;
    let _e83 = x_26;
    let _e84 = e_10;
    let _e85 = saturn_band((_e73 - (_e74 * 0.5f)), (_e78 + (_e79 * 0.5f)), _e83, _e84);
    let _e87 = w_22;
    let _e89 = e_10;
    let _e91 = w_22;
    return (_e85 * min(1f, (_e87 / max((2f * _e89), _e91))));
}

fn saturn_tau(r_16: f32, fw_3: f32, col_16: ptr<function, vec3<f32>>) -> f32 {
    var r_17: f32;
    var fw_4: f32;
    var e_11: f32;
    var D_2: f32;
    var plat: f32;
    var C_1: f32;
    var B_2: f32;
    var CD: f32;
    var A_4: f32;
    var wv_2: f32 = 0f;
    var i_24: i32 = 0i;
    var c0_2: f32;
    var x_27: f32;
    var gaps: f32;
    var Fr: f32;
    var rl: f32 = 0f;
    var tau: f32;

    r_17 = r_16;
    fw_4 = fw_3;
    let _e70 = fw_4;
    e_11 = max((_e70 * 0.7f), 0.0015f);
    let _e78 = r_17;
    let _e79 = e_11;
    let _e80 = saturn_band(1.11f, 1.236f, _e78, _e79);
    D_2 = (_e80 * 0.012f);
    let _e86 = r_17;
    let _e87 = e_11;
    let _e88 = saturn_gap(1.352f, 0.008f, _e86, _e87);
    let _e91 = r_17;
    let _e92 = e_11;
    let _e93 = saturn_gap(1.387f, 0.01f, _e91, _e92);
    let _e97 = r_17;
    let _e98 = e_11;
    let _e99 = saturn_gap(1.411f, 0.006f, _e97, _e98);
    let _e103 = r_17;
    let _e104 = e_11;
    let _e105 = saturn_gap(1.473f, 0.012f, _e103, _e104);
    let _e109 = r_17;
    let _e110 = e_11;
    let _e111 = saturn_gap(1.491f, 0.009f, _e109, _e110);
    let _e115 = r_17;
    let _e116 = e_11;
    let _e117 = saturn_gap(1.508f, 0.008f, _e115, _e116);
    plat = (((((_e88 + _e93) + _e99) + _e105) + _e111) + _e117);
    let _e122 = r_17;
    let _e123 = e_11;
    let _e124 = saturn_band(1.239f, 1.527f, _e122, _e123);
    let _e129 = r_17;
    let _e134 = plat;
    let _e141 = r_17;
    let _e142 = e_11;
    let _e143 = saturn_gap(1.2915f, 0.0025f, _e141, _e142);
    let _e147 = r_17;
    let _e148 = e_11;
    let _e149 = saturn_gap(1.4505f, 0.0045f, _e147, _e148);
    let _e154 = r_17;
    let _e155 = e_11;
    let _e156 = saturn_gap(1.2903f, 0.0006f, _e154, _e155);
    let _e162 = r_17;
    let _e163 = e_11;
    let _e164 = saturn_gap(1.4507f, 0.001f, _e162, _e163);
    C_1 = ((((_e124 * ((0.07f + (0.09f * smoothstep(1.43f, 1.5f, _e129))) + (0.3f * _e134))) * ((1f - _e143) - _e149)) + (_e156 * 2f)) + (_e164 * 1.5f));
    let _e171 = r_17;
    let _e172 = e_11;
    let _e173 = saturn_band(1.527f, 1.951f, _e171, _e172);
    let _e178 = r_17;
    let _e186 = r_17;
    B_2 = ((_e173 * mix(1.1f, 2.8f, smoothstep(1.53f, 1.74f, _e178))) * (1f - (0.25f * smoothstep(1.85f, 1.95f, _e186))));
    let _e192 = B_2;
    let _e197 = r_17;
    let _e198 = e_11;
    let _e199 = saturn_band(1.65f, 1.76f, _e197, _e198);
    let _e203 = r_17;
    let _e211 = fw_4;
    B_2 = (_e192 * ((1f + (0.7f * _e199)) + ((0.25f * sin((_e203 * 310f))) * (1f - smoothstep(0.15f, 0.45f, (_e211 * 50f))))));
    let _e221 = r_17;
    let _e222 = e_11;
    let _e223 = saturn_band(1.951f, 2.025f, _e221, _e222);
    let _e226 = r_17;
    let _e229 = saturn_g(_e226, 1.99f, 0.008f);
    let _e235 = r_17;
    let _e236 = e_11;
    let _e237 = saturn_gap(1.999f, 0.006f, _e235, _e236);
    let _e240 = r_17;
    let _e241 = e_11;
    let _e242 = saturn_gap(2.012f, 0.005f, _e240, _e241);
    let _e250 = r_17;
    let _e251 = e_11;
    let _e252 = saturn_gap(1.9555f, 0.005f, _e250, _e251);
    let _e257 = r_17;
    let _e258 = e_11;
    let _e259 = saturn_gap(1.954f, 0.001f, _e257, _e258);
    CD = (((_e223 * ((0.09f + (0.06f * _e229)) + (0.12f * (_e237 + _e242)))) * (1f - _e252)) + (_e259 * 1.2f));
    let _e266 = r_17;
    let _e267 = e_11;
    let _e268 = saturn_band(2.025f, 2.27f, _e266, _e267);
    let _e273 = r_17;
    A_4 = (_e268 * mix(0.62f, 0.45f, smoothstep(2.05f, 2.25f, _e273)));
    loop {
        let _e282 = i_24;
        if !((_e282 < 4i)) {
            break;
        }
        {
            let _e291 = i_24;
            let _e296 = i_24;
            let _e300 = hash11_((f32(_e296) + 3f));
            c0_2 = ((2.105f + (0.042f * f32(_e291))) + (0.006f * _e300));
            let _e304 = r_17;
            let _e305 = c0_2;
            x_27 = (_e304 - _e305);
            let _e308 = wv_2;
            let _e310 = x_27;
            let _e312 = x_27;
            let _e318 = x_27;
            let _e319 = x_27;
            let _e323 = x_27;
            let _e332 = fw_4;
            let _e334 = x_27;
            wv_2 = (_e308 + (((step(0f, _e310) * exp((-(_e312) * 90f))) * sin((((_e318 * _e319) * 260000f) + (_e323 * 900f)))) * (1f - smoothstep(0.1f, 0.4f, ((_e332 * (900f + (_e334 * 520000f))) / 6.2832f)))));
        }
        continuing {
            let _e286 = i_24;
            i_24 = (_e286 + 1i);
        }
    }
    let _e345 = A_4;
    let _e349 = wv_2;
    A_4 = (_e345 * max(0.3f, (1f + (0.35f * _e349))));
    let _e357 = r_17;
    let _e358 = e_11;
    let _e359 = saturn_band(2.2115f, 2.2165f, _e357, _e358);
    let _e363 = e_11;
    let _e373 = r_17;
    let _e374 = e_11;
    let _e375 = saturn_band(2.264f, 2.265f, _e373, _e374);
    let _e379 = e_11;
    gaps = ((1f - (_e359 * min(1f, (0.005f / max((2f * _e363), 0.005f))))) - (_e375 * min(1f, (0.001f / max((2f * _e379), 0.001f)))));
    let _e388 = r_17;
    let _e391 = e_11;
    let _e393 = saturn_g(_e388, 2.326f, max(0.0025f, _e391));
    let _e399 = e_11;
    Fr = (((_e393 * 0.35f) * 0.0025f) / max(0.0025f, _e399));
    let _e405 = rl;
    let _e406 = r_17;
    let _e411 = saturn_n1_(((_e406 * 70f) + 3.7f));
    let _e417 = fw_4;
    rl = (_e405 + ((_e411 - 0.5f) * (1f - smoothstep(0.15f, 0.45f, (_e417 * 70f)))));
    let _e424 = rl;
    let _e425 = r_17;
    let _e430 = saturn_n1_(((_e425 * 260f) + 11f));
    let _e438 = fw_4;
    rl = (_e424 + (((_e430 - 0.5f) * 0.8f) * (1f - smoothstep(0.15f, 0.45f, (_e438 * 260f)))));
    let _e445 = rl;
    let _e446 = r_17;
    let _e451 = saturn_n1_(((_e446 * 1100f) + 5f));
    let _e459 = fw_4;
    rl = (_e445 + (((_e451 - 0.5f) * 0.6f) * (1f - smoothstep(0.15f, 0.45f, (_e459 * 1100f)))));
    let _e466 = rl;
    let _e467 = r_17;
    let _e472 = saturn_n1_(((_e467 * 4200f) + 9f));
    let _e480 = fw_4;
    rl = (_e466 + (((_e472 - 0.5f) * 0.45f) * (1f - smoothstep(0.15f, 0.45f, (_e480 * 4200f)))));
    let _e487 = D_2;
    let _e488 = C_1;
    let _e491 = rl;
    let _e498 = B_2;
    let _e501 = rl;
    let _e508 = CD;
    let _e511 = rl;
    let _e518 = A_4;
    let _e519 = gaps;
    let _e523 = rl;
    let _e530 = Fr;
    tau = (((((_e487 + (_e488 * max(0.1f, (1f + (_e491 * 1.1f))))) + (_e498 * max(0.15f, (1f + (_e501 * 0.9f))))) + (_e508 * max(0.1f, (1f + (_e511 * 0.8f))))) + ((_e518 * _e519) * max(0.2f, (1f + (_e523 * 0.5f))))) + _e530);
    let _e543 = r_17;
    (*col_16) = mix(vec3<f32>(0.56f, 0.51f, 0.46f), vec3<f32>(0.86f, 0.78f, 0.64f), vec3(smoothstep(1.5f, 1.6f, _e543)));
    let _e547 = (*col_16);
    let _e554 = r_17;
    let _e555 = e_11;
    let _e556 = saturn_band(1.951f, 2.025f, _e554, _e555);
    (*col_16) = mix(_e547, vec3<f32>(0.6f, 0.57f, 0.53f), vec3(_e556));
    let _e559 = (*col_16);
    let _e566 = r_17;
    (*col_16) = mix(_e559, vec3<f32>(0.7f, 0.67f, 0.62f), vec3(smoothstep(2f, 2.06f, _e566)));
    let _e570 = (*col_16);
    let _e573 = rl;
    (*col_16) = (_e570 * (0.92f + (0.16f * clamp((_e573 + 0.5f), 0f, 1f))));
    let _e582 = tau;
    let _e585 = vLook_1;
    return ((max(_e582, 0f) * _e585.z) / 0.6f);
}

fn planet_saturn(p_44: vec2<f32>, d_27: f32, n0_: vec3<f32>, cover0_: f32) -> vec4<f32> {
    var p_45: vec2<f32>;
    var d_28: f32;
    var n0_1: vec3<f32>;
    var cover0_1: f32;
    var V: mat3x3<f32>;
    var L_2: vec3<f32>;
    var t_17: vec3<f32>;
    var local_38: vec3<f32>;
    var Lw: vec3<f32>;
    var hz_1: vec3<f32>;
    var local_39: vec3<f32>;
    var AXW: vec3<f32>;
    var BW: vec3<f32>;
    var CW: vec3<f32>;
    var A_5: vec3<f32>;
    var Bv: vec3<f32>;
    var Cv: vec3<f32>;
    var axy: f32;
    var local_40: vec2<f32>;
    var u_8: vec2<f32>;
    var bmin: f32;
    var el: f32;
    var aa_7: f32;
    var coverP: f32;
    var k_9: f32 = 0.22909915f;
    var s0_: f32;
    var qa_1: f32;
    var qb: f32;
    var qc_2: f32;
    var zP: f32;
    var q_25: vec3<f32>;
    var nrm: vec3<f32>;
    var fwr: f32 = 0f;
    var aR: f32 = 0f;
    var zR: f32 = -10000f;
    var ringC: vec3<f32> = vec3(0f);
    var R_9: vec3<f32>;
    var r_18: f32;
    var rc_3: vec3<f32>;
    var tau_1: f32;
    var mu: f32;
    var mu0_: f32;
    var I: f32;
    var local_41: f32;
    var along_1: f32;
    var miss: f32;
    var local_42: f32;
    var shadow: f32;
    var surf_1: vec3<f32> = vec3(0f);
    var sl_2: f32;
    var lat_8: f32;
    var cl_4: f32;
    var lon_3: f32;
    var sp_4: vec3<f32>;
    var pxDeg: f32;
    var oct_8: f32;
    var wob: f32;
    var la_2: f32;
    var ab: f32;
    var south: f32;
    var c1_4: f32;
    var belt_1: f32;
    var fine_2: f32;
    var contrast: f32;
    var alb_10: vec3<f32>;
    var st_7: f32;
    var co_1: f32;
    var ph_1: f32;
    var hx_1: f32;
    var inside: f32;
    var cw_4: f32 = 0.4488f;
    var ci_1: f32;
    var h_14: f32;
    var h2_4: f32;
    var sx: f32;
    var sy_1: f32;
    var spot: f32;
    var mu_1: f32;
    var wl: f32;
    var dl_2: f32;
    var lA: f32;
    var t_18: f32;
    var rc_4: vec3<f32>;
    var rr_2: f32;
    var ts: f32;
    var colP: vec3<f32>;

    p_45 = p_44;
    d_28 = d_27;
    n0_1 = n0_;
    cover0_1 = cover0_;
    let _e73 = params;
    V = mat3x3<f32>(_e73.field_viewMatrix[0].xyz, _e73.field_viewMatrix[1].xyz, _e73.field_viewMatrix[2].xyz);
    let _e85 = vL_1;
    L_2 = _e85;
    let _e87 = L_2;
    if (_e87.z < 0.574f) {
        {
            let _e91 = L_2;
            let _e94 = L_2;
            t_17 = (_e91 - vec3<f32>(0f, 0f, _e94.z));
            let _e99 = t_17;
            let _e100 = t_17;
            if (dot(_e99, _e100) > 0.000001f) {
                let _e104 = t_17;
                local_38 = normalize(_e104);
            } else {
                local_38 = vec3<f32>(0f, 1f, 0f);
            }
            let _e111 = local_38;
            t_17 = _e111;
            let _e116 = t_17;
            L_2 = (vec3<f32>(0f, 0f, 0.574f) + (_e116 * 0.819f));
        }
    }
    let _e120 = L_2;
    let _e121 = V;
    Lw = (_e120 * _e121);
    let _e124 = Lw;
    let _e127 = Lw;
    hz_1 = vec3<f32>(_e124.x, 0f, _e127.z);
    let _e131 = hz_1;
    let _e132 = hz_1;
    if (dot(_e131, _e132) > 0.000001f) {
        let _e136 = hz_1;
        local_39 = normalize(_e136);
    } else {
        local_39 = vec3<f32>(1f, 0f, 0f);
    }
    let _e143 = local_39;
    hz_1 = _e143;
    let _e148 = hz_1;
    AXW = (vec3<f32>(0f, 0.8934f, 0f) + (_e148 * 0.4493f));
    let _e153 = hz_1;
    let _e157 = hz_1;
    BW = vec3<f32>(-(_e153.z), 0f, _e157.x);
    let _e161 = AXW;
    let _e162 = BW;
    CW = cross(_e161, _e162);
    let _e165 = V;
    let _e166 = AXW;
    A_5 = normalize((_e165 * _e166));
    let _e170 = V;
    let _e171 = BW;
    Bv = (_e170 * _e171);
    let _e174 = V;
    let _e175 = CW;
    Cv = (_e174 * _e175);
    let _e178 = A_5;
    axy = length(_e178.xy);
    let _e182 = axy;
    if (_e182 > 0.0001f) {
        let _e185 = A_5;
        let _e187 = axy;
        local_40 = (_e185.xy / vec2(_e187));
    } else {
        local_40 = vec2<f32>(0f, 1f);
    }
    let _e194 = local_40;
    u_8 = _e194;
    let _e202 = axy;
    let _e204 = axy;
    bmin = sqrt((1f - ((0.186396f * _e202) * _e204)));
    let _e209 = p_45;
    let _e210 = u_8;
    let _e212 = bmin;
    let _e214 = p_45;
    let _e215 = u_8;
    let _e218 = u_8;
    el = length(vec2<f32>((dot(_e209, _e210) / _e212), dot(_e214, vec2<f32>(-(_e215.y), _e218.x))));
    let _e226 = vPx_1;
    aa_7 = clamp((1.5f / max(_e226, 0.5f)), 0.002f, 0.9f);
    let _e236 = aa_7;
    let _e239 = aa_7;
    let _e243 = el;
    coverP = (1f - smoothstep((1f - _e236), (1f + (_e239 * 0.2f)), _e243));
    let _e255 = p_45;
    let _e256 = A_5;
    s0_ = dot(_e255, _e256.xy);
    let _e261 = k_9;
    let _e262 = A_5;
    let _e265 = A_5;
    qa_1 = (1f + ((_e261 * _e262.z) * _e265.z));
    let _e271 = k_9;
    let _e273 = s0_;
    let _e275 = A_5;
    qb = (((2f * _e271) * _e273) * _e275.z);
    let _e279 = p_45;
    let _e280 = p_45;
    let _e282 = k_9;
    let _e283 = s0_;
    let _e285 = s0_;
    qc_2 = ((dot(_e279, _e280) + ((_e282 * _e283) * _e285)) - 1f);
    let _e291 = qb;
    let _e293 = qb;
    let _e294 = qb;
    let _e297 = qa_1;
    let _e299 = qc_2;
    let _e307 = qa_1;
    zP = ((-(_e291) + sqrt(max(((_e293 * _e294) - ((4f * _e297) * _e299)), 0f))) / (2f * _e307));
    let _e311 = p_45;
    let _e312 = zP;
    q_25 = vec3<f32>(_e311.x, _e311.y, _e312);
    let _e317 = q_25;
    let _e318 = k_9;
    let _e319 = q_25;
    let _e320 = A_5;
    let _e323 = A_5;
    nrm = normalize((_e317 + ((_e318 * dot(_e319, _e320)) * _e323)));
    let _e338 = A_5;
    let _e343 = vLook_1;
    if ((abs(_e338.z) > 0.001f) && (_e343.z > 0.001f)) {
        {
            let _e348 = s0_;
            let _e350 = A_5;
            zR = (-(_e348) / _e350.z);
            let _e353 = p_45;
            let _e354 = zR;
            R_9 = vec3<f32>(_e353.x, _e353.y, _e354);
            let _e359 = R_9;
            r_18 = length(_e359);
            let _e362 = r_18;
            let _e363 = fwidth(_e362);
            fwr = max(_e363, 0.0001f);
            let _e366 = r_18;
            let _e369 = r_18;
            if ((_e366 > 1.08f) && (_e369 < 2.36f)) {
                {
                    let _e374 = r_18;
                    let _e375 = fwr;
                    let _e378 = saturn_tau(_e374, _e375, (&rc_3));
                    tau_1 = _e378;
                    let _e380 = A_5;
                    mu = max(abs(_e380.z), 0.02f);
                    let _e386 = L_2;
                    let _e387 = A_5;
                    mu0_ = max(abs(dot(_e386, _e387)), 0.02f);
                    let _e394 = tau_1;
                    let _e396 = mu;
                    aR = (1f - exp((-(_e394) / _e396)));
                    let _e401 = L_2;
                    let _e402 = A_5;
                    let _e405 = A_5;
                    if (sign(dot(_e401, _e402)) == sign(_e405.z)) {
                        let _e409 = mu0_;
                        let _e410 = mu0_;
                        let _e411 = mu;
                        let _e415 = tau_1;
                        let _e418 = mu;
                        let _e421 = mu0_;
                        I = ((_e409 / (_e410 + _e411)) * (1f - exp((-(_e415) * ((1f / _e418) + (1f / _e421))))));
                    } else {
                        let _e428 = mu0_;
                        let _e429 = mu;
                        if (abs((_e428 - _e429)) < 0.01f) {
                            let _e434 = tau_1;
                            let _e435 = mu;
                            let _e437 = tau_1;
                            let _e439 = mu;
                            local_41 = ((_e434 / _e435) * exp((-(_e437) / _e439)));
                        } else {
                            let _e443 = mu0_;
                            let _e444 = mu0_;
                            let _e445 = mu;
                            let _e448 = tau_1;
                            let _e450 = mu0_;
                            let _e453 = tau_1;
                            let _e455 = mu;
                            local_41 = ((_e443 / (_e444 - _e445)) * (exp((-(_e448) / _e450)) - exp((-(_e453) / _e455))));
                        }
                        let _e461 = local_41;
                        I = _e461;
                    }
                    let _e462 = R_9;
                    let _e463 = L_2;
                    along_1 = dot(_e462, _e463);
                    let _e466 = R_9;
                    let _e467 = R_9;
                    let _e469 = along_1;
                    let _e470 = along_1;
                    miss = sqrt(max((dot(_e466, _e467) - (_e469 * _e470)), 0f));
                    let _e477 = along_1;
                    if (_e477 < 0f) {
                        let _e482 = miss;
                        local_42 = smoothstep(0.9f, 0.97f, _e482);
                    } else {
                        local_42 = 1f;
                    }
                    let _e486 = local_42;
                    shadow = _e486;
                    let _e488 = rc_3;
                    let _e489 = I;
                    let _e493 = shadow;
                    let _e495 = rc_3;
                    let _e496 = aR;
                    ringC = ((((_e488 * _e489) * 1.8f) * _e493) + ((_e495 * _e496) * 0.012f));
                }
            }
        }
    }
    let _e504 = coverP;
    if (_e504 > 0f) {
        {
            let _e507 = nrm;
            let _e508 = A_5;
            sl_2 = clamp(dot(_e507, _e508), -1f, 1f);
            let _e515 = sl_2;
            lat_8 = degrees(asin(_e515));
            let _e520 = sl_2;
            let _e521 = sl_2;
            cl_4 = sqrt((1f - (_e520 * _e521)));
            let _e526 = nrm;
            let _e527 = Cv;
            let _e529 = nrm;
            let _e530 = Bv;
            let _e533 = params;
            let _e539 = vSeed_1;
            lon_3 = ((atan2(dot(_e526, _e527), dot(_e529, _e530)) - (_e533.field_uTime.x * 0.015f)) - (_e539 * 30f));
            let _e544 = cl_4;
            let _e545 = lon_3;
            let _e548 = sl_2;
            let _e549 = cl_4;
            let _e550 = lon_3;
            sp_4 = vec3<f32>((_e544 * cos(_e545)), _e548, (_e549 * sin(_e550)));
            let _e556 = vPx_1;
            pxDeg = (57.3f / max(_e556, 1f));
            let _e562 = planetOctaves(6f);
            oct_8 = _e562;
            let _e564 = sp_4;
            let _e568 = sp_4;
            let _e572 = sp_4;
            let _e577 = vSeed_1;
            let _e582 = oct_8;
            let _e583 = pfbm((vec3<f32>((_e564.x * 4f), (_e568.y * 14f), (_e572.z * 4f)) + vec3((_e577 * 7f))), _e582);
            wob = ((_e583 - 0.5f) * 3f);
            let _e589 = lat_8;
            let _e590 = wob;
            la_2 = (_e589 + _e590);
            let _e593 = la_2;
            ab = abs(_e593);
            let _e596 = la_2;
            south = step(_e596, 0f);
            let _e602 = south;
            c1_4 = mix(1f, 1.03f, _e602);
            let _e606 = ab;
            let _e608 = c1_4;
            let _e611 = saturn_g(_e606, (21f * _e608), 4.5f);
            let _e614 = ab;
            let _e616 = c1_4;
            let _e619 = saturn_g(_e614, (29.5f * _e616), 2.2f);
            let _e623 = ab;
            let _e625 = c1_4;
            let _e628 = saturn_g(_e623, (36f * _e625), 2.5f);
            let _e632 = ab;
            let _e634 = c1_4;
            let _e637 = saturn_g(_e632, (43.5f * _e634), 2f);
            let _e641 = ab;
            let _e643 = c1_4;
            let _e646 = saturn_g(_e641, (50.5f * _e643), 2.3f);
            let _e650 = ab;
            let _e652 = c1_4;
            let _e655 = saturn_g(_e650, (57f * _e652), 2f);
            let _e659 = ab;
            let _e661 = c1_4;
            let _e664 = saturn_g(_e659, (63.5f * _e661), 2.4f);
            let _e668 = ab;
            let _e670 = c1_4;
            let _e673 = saturn_g(_e668, (70f * _e670), 1.8f);
            let _e677 = ab;
            let _e680 = saturn_g(_e677, 3f, 2f);
            belt_1 = (((((((((0.9f * _e611) + (0.45f * _e619)) + (0.55f * _e628)) + (0.4f * _e637)) + (0.5f * _e646)) + (0.35f * _e655)) + (0.45f * _e664)) + (0.3f * _e673)) + (0.22f * _e680));
            let _e684 = la_2;
            let _e687 = vSeed_1;
            let _e691 = saturn_n1_(((_e684 * 1.7f) + (_e687 * 50f)));
            let _e697 = pxDeg;
            let _e705 = la_2;
            let _e710 = saturn_n1_(((_e705 * 4.3f) + 17f));
            let _e718 = pxDeg;
            let _e727 = la_2;
            let _e732 = saturn_n1_(((_e727 * 11f) + 41f));
            let _e740 = pxDeg;
            fine_2 = ((((_e691 - 0.5f) * smoothstep(0.5f, 1f, (1f / ((_e697 * 1.7f) * 2f)))) + (((_e710 - 0.5f) * 0.7f) * smoothstep(0.5f, 1f, (1f / ((_e718 * 4.3f) * 2f))))) + (((_e732 - 0.5f) * 0.5f) * smoothstep(0.5f, 1f, (1f / ((_e740 * 11f) * 2f)))));
            let _e750 = vLook_1;
            let _e756 = south;
            contrast = ((_e750.y * 2f) * mix(1f, 0.7f, _e756));
            let _e760 = vPal1_1;
            let _e761 = vPal2_1;
            let _e762 = belt_1;
            let _e763 = contrast;
            let _e767 = fine_2;
            let _e770 = contrast;
            alb_10 = mix(_e760, _e761, vec3(clamp(((((_e762 * _e763) * 0.75f) + ((_e767 * 0.22f) * _e770)) + 0.04f), 0f, 1f)));
            let _e781 = alb_10;
            let _e782 = vPal1_1;
            let _e788 = lat_8;
            let _e791 = saturn_g(_e788, 0f, 9f);
            alb_10 = mix(_e781, (_e782 * vec3<f32>(1.05f, 1.03f, 0.96f)), vec3((_e791 * 0.45f)));
            let _e796 = sp_4;
            let _e800 = sp_4;
            let _e804 = sp_4;
            let _e809 = vSeed_1;
            let _e815 = planetOctaves(22f);
            let _e816 = pfbm((vec3<f32>((_e796.x * 5f), (_e800.y * 45f), (_e804.z * 5f)) + vec3((_e809 * 3f))), _e815);
            st_7 = _e816;
            let _e818 = alb_10;
            let _e821 = st_7;
            alb_10 = (_e818 * (0.93f + (0.14f * _e821)));
            let _e825 = lat_8;
            if (_e825 > 60f) {
                {
                    let _e829 = lat_8;
                    co_1 = (90f - _e829);
                    let _e832 = lon_3;
                    ph_1 = ((_e832 * 1f) + 0.3f);
                    let _e838 = co_1;
                    let _e839 = ph_1;
                    hx_1 = ((_e838 * cos(((_e839 - (floor((_e839 / 1.0472f)) * 1.0472f)) - 0.5236f))) / 11.691f);
                    let _e857 = hx_1;
                    inside = (1f - smoothstep(0.85f, 1.12f, _e857));
                    let _e861 = alb_10;
                    let _e862 = alb_10;
                    let _e868 = inside;
                    alb_10 = mix(_e861, (_e862 * vec3<f32>(0.86f, 0.92f, 0.98f)), vec3((_e868 * 0.4f)));
                    let _e873 = alb_10;
                    let _e876 = hx_1;
                    let _e879 = saturn_g(_e876, 1f, 0.07f);
                    alb_10 = (_e873 * (1f - (0.1f * _e879)));
                    let _e883 = alb_10;
                    let _e886 = co_1;
                    let _e889 = saturn_g(_e886, 0f, 1.3f);
                    let _e893 = co_1;
                    let _e896 = saturn_g(_e893, 2.6f, 0.9f);
                    alb_10 = (_e883 * ((1f - (0.18f * _e889)) + (0.08f * _e896)));
                }
            }
            let _e900 = alb_10;
            let _e909 = lat_8;
            alb_10 = mix(_e900, vec3<f32>(0.62f, 0.64f, 0.66f), vec3((smoothstep(-66f, -82f, _e909) * 0.4f)));
            let _e919 = lon_3;
            let _e920 = cw_4;
            ci_1 = floor((_e919 / _e920));
            let _e924 = ci_1;
            let _e927 = vSeed_1;
            let _e931 = hash11_(((_e924 * 7.3f) + (_e927 * 91f)));
            h_14 = _e931;
            let _e933 = ci_1;
            let _e938 = hash11_(((_e933 * 3.1f) + 5f));
            h2_4 = _e938;
            let _e940 = lon_3;
            let _e941 = cw_4;
            let _e946 = h_14;
            let _e952 = cw_4;
            let _e954 = cl_4;
            sx = (((((fract((_e940 / _e941)) - 0.5f) - ((_e946 - 0.5f) * 0.5f)) * _e952) * _e954) * 57.3f);
            let _e959 = lat_8;
            let _e961 = h2_4;
            sy_1 = (_e959 - (39f + ((_e961 - 0.5f) * 4f)));
            let _e969 = sx;
            let _e972 = sy_1;
            let _e976 = sx;
            let _e979 = sy_1;
            let _e987 = vLook_1;
            let _e990 = h_14;
            spot = (exp(-(dot(vec2<f32>((_e969 / 2.6f), (_e972 / 1.2f)), vec2<f32>((_e976 / 2.6f), (_e979 / 1.2f))))) * step((1f - _e987.w), _e990));
            let _e994 = alb_10;
            let _e999 = spot;
            alb_10 = mix(_e994, vec3<f32>(0.97f, 0.94f, 0.86f), vec3((_e999 * 0.8f)));
            let _e1004 = nrm;
            mu_1 = max(_e1004.z, 0f);
            let _e1009 = nrm;
            let _e1010 = L_2;
            wl = clamp(((dot(_e1009, _e1010) + 0.08f) / 1.08f), 0f, 1f);
            let _e1020 = alb_10;
            let _e1022 = wl;
            let _e1023 = wl;
            let _e1027 = wl;
            surf_1 = (_e1020 * (0.035f + (((_e1022 * _e1023) * (3f - (2f * _e1027))) * 1.05f)));
            let _e1035 = surf_1;
            let _e1038 = mu_1;
            surf_1 = (_e1035 * mix(0.68f, 1f, pow(_e1038, 0.35f)));
            let _e1043 = nrm;
            let _e1044 = L_2;
            dl_2 = dot(_e1043, _e1044);
            let _e1047 = L_2;
            let _e1048 = A_5;
            lA = dot(_e1047, _e1048);
            let _e1051 = lA;
            let _e1055 = vLook_1;
            if ((abs(_e1051) > 0.001f) && (_e1055.z > 0.001f)) {
                {
                    let _e1060 = q_25;
                    let _e1061 = A_5;
                    let _e1064 = lA;
                    t_18 = (-(dot(_e1060, _e1061)) / _e1064);
                    let _e1067 = t_18;
                    if (_e1067 > 0f) {
                        {
                            let _e1071 = q_25;
                            let _e1072 = t_18;
                            let _e1073 = L_2;
                            rr_2 = length((_e1071 + (_e1072 * _e1073)));
                            let _e1078 = rr_2;
                            let _e1082 = saturn_tau(_e1078, 0.004f, (&rc_4));
                            ts = _e1082;
                            let _e1084 = surf_1;
                            let _e1086 = ts;
                            let _e1088 = lA;
                            let _e1097 = dl_2;
                            surf_1 = (_e1084 * mix(1f, exp((-(_e1086) / max(abs(_e1088), 0.03f))), smoothstep(-0.05f, 0.1f, _e1097)));
                        }
                    }
                }
            }
            let _e1101 = surf_1;
            let _e1107 = mu_1;
            let _e1117 = dl_2;
            surf_1 = (_e1101 + (((vec3<f32>(0.88f, 0.88f, 0.84f) * pow((1f - _e1107), 5f)) * 0.1f) * smoothstep(-0.1f, 0.3f, _e1117)));
            let _e1121 = surf_1;
            let _e1122 = vPal1_1;
            let _e1129 = dl_2;
            surf_1 = (_e1121 + ((_e1122 * 0.018f) * (1f - smoothstep(-0.2f, 0.1f, _e1129))));
        }
    }
    let _e1134 = surf_1;
    let _e1135 = coverP;
    colP = (_e1134 * _e1135);
    let _e1138 = zR;
    let _e1139 = zP;
    let _e1141 = coverP;
    if ((_e1138 > _e1139) && (_e1141 > 0f)) {
        let _e1145 = ringC;
        let _e1146 = colP;
        let _e1148 = aR;
        let _e1151 = (_e1145 + (_e1146 * (1f - _e1148)));
        let _e1152 = aR;
        let _e1153 = coverP;
        let _e1155 = aR;
        return vec4<f32>(_e1151.x, _e1151.y, _e1151.z, (_e1152 + (_e1153 * (1f - _e1155))));
    }
    let _e1163 = colP;
    let _e1164 = ringC;
    let _e1166 = coverP;
    let _e1169 = (_e1163 + (_e1164 * (1f - _e1166)));
    let _e1170 = coverP;
    let _e1171 = aR;
    let _e1173 = coverP;
    return vec4<f32>(_e1169.x, _e1169.y, _e1169.z, (_e1170 + (_e1171 * (1f - _e1173))));
}

fn planetSurface(p_46: vec2<f32>, d_29: f32, n_38: vec3<f32>, cover_26: f32) -> vec4<f32> {
    var p_47: vec2<f32>;
    var d_30: f32;
    var n_39: vec3<f32>;
    var cover_27: f32;

    p_47 = p_46;
    d_30 = d_29;
    n_39 = n_38;
    cover_27 = cover_26;
    let _e73 = vLook_1;
    if (abs((_e73.x - 0f)) < 0.5f) {
        let _e80 = p_47;
        let _e81 = d_30;
        let _e82 = n_39;
        let _e83 = cover_27;
        let _e84 = planet_tech(_e80, _e81, _e82, _e83);
        return _e84;
    }
    let _e85 = vLook_1;
    if (abs((_e85.x - 1f)) < 0.5f) {
        let _e92 = p_47;
        let _e93 = d_30;
        let _e94 = n_39;
        let _e95 = cover_27;
        let _e96 = planet_venus(_e92, _e93, _e94, _e95);
        return _e96;
    }
    let _e97 = vLook_1;
    if (abs((_e97.x - 2f)) < 0.5f) {
        let _e104 = p_47;
        let _e105 = d_30;
        let _e106 = n_39;
        let _e107 = cover_27;
        let _e108 = planet_poesie(_e104, _e105, _e106, _e107);
        return _e108;
    }
    let _e109 = vLook_1;
    if (abs((_e109.x - 3f)) < 0.5f) {
        let _e116 = p_47;
        let _e117 = d_30;
        let _e118 = n_39;
        let _e119 = cover_27;
        let _e120 = planet_gasriese(_e116, _e117, _e118, _e119);
        return _e120;
    }
    let _e121 = vLook_1;
    if (abs((_e121.x - 4f)) < 0.5f) {
        let _e128 = p_47;
        let _e129 = d_30;
        let _e130 = n_39;
        let _e131 = cover_27;
        let _e132 = planet_ozean(_e128, _e129, _e130, _e131);
        return _e132;
    }
    let _e133 = vLook_1;
    if (abs((_e133.x - 5f)) < 0.5f) {
        let _e140 = p_47;
        let _e141 = d_30;
        let _e142 = n_39;
        let _e143 = cover_27;
        let _e144 = planet_wueste(_e140, _e141, _e142, _e143);
        return _e144;
    }
    let _e145 = vLook_1;
    if (abs((_e145.x - 6f)) < 0.5f) {
        let _e152 = p_47;
        let _e153 = d_30;
        let _e154 = n_39;
        let _e155 = cover_27;
        let _e156 = planet_eis(_e152, _e153, _e154, _e155);
        return _e156;
    }
    let _e157 = vLook_1;
    if (abs((_e157.x - 7f)) < 0.5f) {
        let _e164 = p_47;
        let _e165 = d_30;
        let _e166 = n_39;
        let _e167 = cover_27;
        let _e168 = planet_lava(_e164, _e165, _e166, _e167);
        return _e168;
    }
    let _e169 = vLook_1;
    if (abs((_e169.x - 8f)) < 0.5f) {
        let _e176 = p_47;
        let _e177 = d_30;
        let _e178 = n_39;
        let _e179 = cover_27;
        let _e180 = planet_dschungel(_e176, _e177, _e178, _e179);
        return _e180;
    }
    let _e181 = vLook_1;
    if (abs((_e181.x - 9f)) < 0.5f) {
        let _e188 = p_47;
        let _e189 = d_30;
        let _e190 = n_39;
        let _e191 = cover_27;
        let _e192 = planet_kristall(_e188, _e189, _e190, _e191);
        return _e192;
    }
    let _e193 = vLook_1;
    if (abs((_e193.x - 10f)) < 0.5f) {
        let _e200 = p_47;
        let _e201 = d_30;
        let _e202 = n_39;
        let _e203 = cover_27;
        let _e204 = planet_stadt(_e200, _e201, _e202, _e203);
        return _e204;
    }
    let _e205 = vLook_1;
    if (abs((_e205.x - 11f)) < 0.5f) {
        let _e212 = p_47;
        let _e213 = d_30;
        let _e214 = n_39;
        let _e215 = cover_27;
        let _e216 = planet_saturn(_e212, _e213, _e214, _e215);
        return _e216;
    }
    return vec4(-1f);
}

fn bhBand(x_28: f32, w_23: f32) -> f32 {
    var x_29: f32;
    var w_24: f32;
    var q_26: f32;

    x_29 = x_28;
    w_24 = w_23;
    let _e69 = x_29;
    let _e70 = w_24;
    q_26 = (_e69 / max(_e70, 0.001f));
    let _e75 = q_26;
    let _e77 = q_26;
    return exp((-(_e75) * _e77));
}

fn bhHeat(h_15: f32) -> vec3<f32> {
    var h_16: f32;

    h_16 = h_15;
    let _e75 = h_16;
    return mix(vec3<f32>(0.92f, 0.12f, 0.012f), vec3<f32>(1f, 0.88f, 0.62f), vec3(clamp(_e75, 0f, 1f)));
}

fn bhOmega(r_19: f32) -> f32 {
    var r_20: f32;

    r_20 = r_19;
    let _e68 = r_20;
    return pow((1.15f / max(_e68, 1.15f)), 1.5f);
}

fn bhFlowEpoch(r_21: f32, angle: f32, v_6: f32, age: f32, epoch: f32, speed_4: f32, seed_2: f32, frequency: f32) -> f32 {
    var r_22: f32;
    var angle_1: f32;
    var v_7: f32;
    var age_1: f32;
    var epoch_1: f32;
    var speed_5: f32;
    var seed_3: f32;
    var frequency_1: f32;
    var a_28: f32;
    var dir_6: vec2<f32>;
    var id_3: f32;
    var warp: f32;
    var breaks: f32;
    var q_27: vec3<f32>;
    var large: f32;
    var eddy: f32;
    var eddy2_: f32;
    var fold: f32;
    var thread: f32;
    var filament: f32;

    r_22 = r_21;
    angle_1 = angle;
    v_7 = v_6;
    age_1 = age;
    epoch_1 = epoch;
    speed_5 = speed_4;
    seed_3 = seed_2;
    frequency_1 = frequency;
    let _e81 = angle_1;
    let _e82 = r_22;
    let _e83 = bhOmega(_e82);
    let _e84 = speed_5;
    let _e86 = age_1;
    let _e92 = r_22;
    a_28 = ((_e81 - ((_e83 * _e84) * (_e86 + 1.6f))) + (0.48f * log(max(_e92, 1f))));
    let _e99 = a_28;
    let _e101 = a_28;
    dir_6 = vec2<f32>(cos(_e99), sin(_e101));
    let _e105 = seed_3;
    let _e106 = epoch_1;
    id_3 = (_e105 + ((_e106 - (floor((_e106 / 64f)) * 64f)) * 3.71f));
    let _e116 = dir_6;
    let _e118 = (_e116 * 3.1f);
    let _e119 = r_22;
    let _e125 = id_3;
    let _e132 = noise3_((vec3<f32>(_e118.x, _e118.y, (_e119 * 0.9f)) + vec3<f32>((_e125 * 0.7f), 2.1f, 5.3f)));
    warp = (_e132 - 0.5f);
    let _e136 = dir_6;
    let _e138 = (_e136 * 6.2f);
    let _e139 = r_22;
    let _e145 = id_3;
    let _e152 = noise3_((vec3<f32>(_e138.x, _e138.y, (_e139 * 1.35f)) + vec3<f32>((_e145 * 0.23f), 9.3f, 1.8f)));
    breaks = (_e152 - 0.5f);
    let _e156 = dir_6;
    let _e159 = r_22;
    let _e162 = (_e156 * (4.4f + (0.24f * _e159)));
    let _e163 = r_22;
    let _e164 = warp;
    let _e168 = breaks;
    let _e174 = frequency_1;
    let _e179 = id_3;
    let _e180 = id_3;
    let _e183 = id_3;
    q_27 = (vec3<f32>(_e162.x, _e162.y, ((((_e163 + (_e164 * 0.95f)) + (_e168 * 0.32f)) * 1.95f) * _e174)) + vec3<f32>(_e179, (_e180 * 0.43f), (_e183 * 0.81f)));
    let _e189 = q_27;
    let _e192 = noise3_((_e189 * 0.57f));
    large = _e192;
    let _e194 = q_27;
    let _e199 = v_7;
    let _e204 = noise3_(((_e194 * 0.91f) + vec3<f32>(5.2f, 1.9f, (_e199 * 0.31f))));
    eddy = _e204;
    let _e206 = q_27;
    let _e211 = v_7;
    let _e217 = noise3_(((_e206 * 0.83f) + vec3<f32>(1.8f, 9.3f, (-(_e211) * 0.24f))));
    eddy2_ = _e217;
    let _e219 = q_27;
    let _e221 = q_27;
    let _e223 = eddy;
    let _e226 = eddy2_;
    let _e232 = (_e221.xy + (vec2<f32>((_e223 - 0.5f), (_e226 - 0.5f)) * 0.63f));
    q_27.x = _e232.x;
    q_27.y = _e232.y;
    let _e238 = q_27;
    let _e240 = eddy;
    let _e245 = eddy2_;
    q_27.z = (_e238.z + (((_e240 - 0.5f) * 0.84f) + ((_e245 - 0.5f) * 0.42f)));
    let _e252 = q_27;
    let _e253 = v_7;
    let _e256 = v_7;
    let _e259 = v_7;
    let _e264 = noise3_((_e252 + vec3<f32>((_e253 * 0.13f), (_e256 * 0.16f), (_e259 * 0.78f))));
    fold = _e264;
    let _e266 = q_27;
    let _e269 = v_7;
    let _e272 = v_7;
    let _e275 = v_7;
    let _e280 = noise3_(((_e266 * 1.72f) + vec3<f32>((_e269 * 0.21f), (_e272 * 0.31f), (_e275 * 1.65f))));
    thread = _e280;
    let _e284 = thread;
    filament = pow(max(0f, (1f - (abs((_e284 - 0.54f)) * 2.1f))), 4f);
    let _e297 = large;
    let _e300 = fold;
    let _e304 = thread;
    let _e308 = filament;
    return smoothstep(0.25f, 0.75f, ((((_e297 * 0.24f) + (_e300 * 0.43f)) + (_e304 * 0.22f)) + (_e308 * 0.11f)));
}

fn bhFlow(r_23: f32, angle_2: f32, v_8: f32, t_19: f32, speed_6: f32, seed_4: f32, frequency_2: f32) -> f32 {
    var r_24: f32;
    var angle_3: f32;
    var v_9: f32;
    var t_20: f32;
    var speed_7: f32;
    var seed_5: f32;
    var frequency_3: f32;
    var cycle: f32;
    var epoch_2: f32;
    var f_16: f32;
    var w_25: f32;

    r_24 = r_23;
    angle_3 = angle_2;
    v_9 = v_8;
    t_20 = t_19;
    speed_7 = speed_6;
    seed_5 = seed_4;
    frequency_3 = frequency_2;
    let _e79 = t_20;
    let _e82 = seed_5;
    cycle = ((_e79 / 3.6f) + (_e82 * 0.037f));
    let _e87 = cycle;
    epoch_2 = floor(_e87);
    let _e90 = cycle;
    f_16 = fract(_e90);
    let _e95 = f_16;
    w_25 = smoothstep(0f, 1f, _e95);
    let _e98 = r_24;
    let _e99 = angle_3;
    let _e100 = v_9;
    let _e101 = f_16;
    let _e106 = epoch_2;
    let _e109 = speed_7;
    let _e110 = seed_5;
    let _e111 = frequency_3;
    let _e112 = bhFlowEpoch(_e98, _e99, _e100, ((_e101 + 1f) * 3.6f), (_e106 - 1f), _e109, _e110, _e111);
    let _e113 = r_24;
    let _e114 = angle_3;
    let _e115 = v_9;
    let _e116 = f_16;
    let _e119 = epoch_2;
    let _e120 = speed_7;
    let _e121 = seed_5;
    let _e122 = frequency_3;
    let _e123 = bhFlowEpoch(_e113, _e114, _e115, (_e116 * 3.6f), _e119, _e120, _e121, _e122);
    let _e124 = w_25;
    return mix(_e112, _e123, _e124);
}

fn bhGas(p_48: vec3<f32>, t_21: f32, detail: f32) -> vec4<f32> {
    var p_49: vec3<f32>;
    var t_22: f32;
    var detail_1: f32;
    var physicalR: f32;
    var r_25: f32;
    var h0_: f32;
    var a_29: f32;
    var inlet: f32;
    var warp_1: f32;
    var outlet: f32;
    var radial: f32;
    var h_17: f32;
    var y_1: f32;
    var v_10: f32;
    var envelope: f32;
    var fieldPhase: f32;
    var field: f32;
    var fieldBend: f32;
    var warm_1: f32;
    var bright_1: f32;
    var dark_2: f32;
    var coreHeat: f32;
    var base_2: f32;
    var hot_1: f32;
    var dust_3: f32;
    var rho: f32;
    var whiteHeat: f32;
    var heatContrast: f32;
    var shock: f32;
    var hotness: f32;
    var copper: vec3<f32> = vec3<f32>(0.92f, 0.43f, 0.17f);
    var amber: vec3<f32> = vec3<f32>(1f, 0.69f, 0.33f);
    var ivory: vec3<f32> = vec3<f32>(1f, 0.985f, 0.95f);
    var warmCol: vec3<f32>;
    var hotCol: vec3<f32>;
    var dustCol: vec3<f32>;
    var emiss: vec3<f32>;
    var luminous: f32;
    var epoch_3: f32;
    var ef: f32;
    var ca_1: f32;
    var grain: vec3<f32>;
    var oldA: f32;
    var oldGrain: vec3<f32>;
    var c0_3: f32;
    var c1_5: f32;
    var clump: f32;
    var raised: f32;
    var body: f32;
    var wake: f32;
    var rim_4: f32;
    var glow_1: f32;
    var compression: f32;

    p_49 = p_48;
    t_22 = t_21;
    detail_1 = detail;
    let _e71 = p_49;
    physicalR = length(_e71.xz);
    let _e76 = physicalR;
    r_25 = (1.02f + ((_e76 - 1.145f) * 1.13f));
    let _e83 = r_25;
    let _e86 = r_25;
    if ((_e83 <= 1.02f) || (_e86 >= 4.25f)) {
        return vec4(0f);
    }
    let _e95 = r_25;
    let _e106 = r_25;
    h0_ = ((0.075f + (0.04f * exp((-(max(0f, (_e95 - 1f))) * 1.1f)))) + (0.009f * _e106));
    let _e110 = p_49;
    let _e115 = h0_;
    if (abs(_e110.y) > (0.0375f + (2.6f * _e115))) {
        return vec4(0f);
    }
    let _e121 = p_49;
    let _e123 = p_49;
    a_29 = atan2(_e121.z, (_e123.x + 0.00001f));
    let _e131 = r_25;
    inlet = smoothstep(1.02f, 1.36f, _e131);
    let _e134 = p_49;
    let _e139 = p_49;
    let _e147 = noise3_((vec3<f32>((_e134.x * 0.45f), 0f, (_e139.z * 0.45f)) + vec3(7.1f)));
    warp_1 = (_e147 - 0.5f);
    let _e153 = warp_1;
    let _e158 = warp_1;
    let _e162 = r_25;
    outlet = (1f - smoothstep((3.12f + (_e153 * 0.3f)), (4.1f + (_e158 * 0.3f)), _e162));
    let _e166 = inlet;
    let _e167 = outlet;
    let _e170 = r_25;
    radial = ((_e166 * _e167) * pow(max(1f, (_e170 / 1.35f)), -0.48f));
    let _e179 = h0_;
    let _e182 = warp_1;
    h_17 = (_e179 * (0.9f + (0.2f * _e182)));
    let _e187 = p_49;
    let _e190 = warp_1;
    y_1 = (_e187.y - (0.022f * _e190));
    let _e194 = y_1;
    let _e195 = h_17;
    v_10 = (_e194 / _e195);
    let _e200 = v_10;
    let _e202 = v_10;
    envelope = exp(((-0.88f * _e200) * _e202));
    let _e206 = radial;
    let _e207 = envelope;
    if ((_e206 * _e207) < 0.003f) {
        return vec4(0f);
    }
    let _e213 = a_29;
    let _e214 = r_25;
    let _e215 = bhOmega(_e214);
    let _e216 = t_22;
    fieldPhase = (_e213 - (_e215 * _e216));
    let _e220 = fieldPhase;
    let _e224 = fieldPhase;
    let _e228 = r_25;
    let _e231 = t_22;
    let _e241 = noise3_((vec3<f32>((cos(_e220) * 2.2f), (sin(_e224) * 2.2f), ((_e228 * 0.78f) + (_e231 * 0.045f))) + vec3<f32>(3.1f, 9.7f, 1.6f)));
    field = _e241;
    let _e243 = field;
    fieldBend = ((_e243 - 0.5f) * 0.12f);
    let _e249 = r_25;
    let _e250 = fieldBend;
    let _e252 = a_29;
    let _e253 = fieldBend;
    let _e257 = v_10;
    let _e258 = t_22;
    let _e262 = bhFlow((_e249 + _e250), (_e252 + (_e253 * 0.16f)), _e257, _e258, 1f, 7.3f, 1.15f);
    warm_1 = _e262;
    let _e264 = r_25;
    let _e265 = fieldBend;
    let _e267 = a_29;
    let _e268 = fieldBend;
    let _e272 = v_10;
    let _e273 = t_22;
    let _e277 = bhFlow((_e264 + _e265), (_e267 + (_e268 * 0.16f)), _e272, _e273, 1.06f, 19.1f, 1.25f);
    bright_1 = _e277;
    let _e279 = r_25;
    let _e280 = fieldBend;
    let _e282 = a_29;
    let _e283 = fieldBend;
    let _e287 = v_10;
    let _e288 = t_22;
    let _e292 = bhFlow((_e279 + _e280), (_e282 + (_e283 * 0.16f)), _e287, _e288, 0.94f, 33.6f, 0.85f);
    dark_2 = _e292;
    let _e295 = r_25;
    coreHeat = exp((-(max(0f, (_e295 - 1.18f))) * 1.02f));
    let _e304 = radial;
    let _e305 = envelope;
    let _e309 = warm_1;
    let _e311 = warm_1;
    let _e317 = coreHeat;
    let _e323 = field;
    base_2 = ((((_e304 * _e305) * (0.055f + ((1.7f * _e309) * _e311))) * (1f + (1.7f * _e317))) * mix(0.6f, 1.4f, _e323));
    let _e327 = radial;
    let _e330 = v_10;
    let _e340 = bright_1;
    let _e346 = detail_1;
    hot_1 = (((_e327 * exp((-1.65f * pow((_e330 - 0.14f), 2f)))) * (0.018f + (1.48f * pow(_e340, 3f)))) * _e346);
    let _e349 = radial;
    let _e352 = v_10;
    let _e362 = dark_2;
    let _e364 = dark_2;
    let _e368 = detail_1;
    dust_3 = (((_e349 * exp((-0.77f * pow((_e352 + 0.22f), 2f)))) * (0.04f + ((0.83f * _e362) * _e364))) * _e368);
    let _e371 = base_2;
    let _e372 = hot_1;
    let _e374 = dust_3;
    rho = ((_e371 + _e372) + _e374);
    let _e380 = r_25;
    whiteHeat = (1f - smoothstep(1.7f, 4.15f, _e380));
    let _e385 = bright_1;
    let _e388 = warm_1;
    let _e392 = dark_2;
    let _e396 = field;
    heatContrast = clamp(((((0.52f * _e385) + (0.38f * _e388)) - (0.3f * _e392)) + (0.12f * _e396)), 0f, 1f);
    let _e405 = heatContrast;
    shock = smoothstep(0.4f, 0.76f, _e405);
    let _e410 = whiteHeat;
    let _e414 = shock;
    hotness = clamp(((0.12f + (0.42f * _e410)) + (0.64f * _e414)), 0f, 1f);
    let _e436 = copper;
    let _e437 = amber;
    let _e440 = hotness;
    let _e444 = ivory;
    let _e447 = hotness;
    warmCol = mix(mix(_e436, _e437, vec3(smoothstep(0.05f, 0.48f, _e440))), _e444, vec3(smoothstep(0.4f, 0.88f, _e447)));
    let _e456 = ivory;
    let _e459 = whiteHeat;
    let _e463 = shock;
    hotCol = mix(vec3<f32>(1f, 0.62f, 0.27f), _e456, vec3(clamp(((0.24f + (0.36f * _e459)) + (0.52f * _e463)), 0f, 1f)));
    let _e480 = whiteHeat;
    dustCol = mix(vec3<f32>(0.35f, 0.105f, 0.045f), vec3<f32>(0.66f, 0.37f, 0.18f), vec3(_e480));
    let _e484 = base_2;
    let _e485 = warmCol;
    let _e489 = warm_1;
    let _e493 = coreHeat;
    let _e497 = shock;
    let _e501 = hot_1;
    let _e502 = hotCol;
    let _e506 = coreHeat;
    let _e510 = shock;
    let _e515 = dust_3;
    let _e516 = dustCol;
    let _e520 = dark_2;
    emiss = ((((_e484 * _e485) * (((0.62f + (0.65f * _e489)) + (0.42f * _e493)) + (0.38f * _e497))) + ((_e501 * _e502) * ((0.95f + (0.85f * _e506)) + (0.62f * _e510)))) + ((_e515 * _e516) * (0.28f + (0.24f * _e520))));
    let _e526 = radial;
    let _e529 = v_10;
    let _e531 = v_10;
    let _e536 = coreHeat;
    let _e539 = whiteHeat;
    let _e545 = warm_1;
    let _e547 = warm_1;
    let _e551 = shock;
    let _e553 = shock;
    luminous = (((_e526 * exp(((-1.5f * _e529) * _e531))) * ((0.65f * _e536) + (0.35f * _e539))) * ((0.045f + ((0.32f * _e545) * _e547)) + ((1.25f * _e551) * _e553)));
    let _e558 = emiss;
    let _e559 = luminous;
    let _e560 = ivory;
    emiss = (_e558 + ((_e559 * _e560) * 1.25f));
    let _e565 = detail_1;
    if (_e565 > 0.15f) {
        {
            let _e568 = t_22;
            epoch_3 = floor((_e568 / 3.6f));
            let _e573 = t_22;
            ef = fract((_e573 / 3.6f));
            let _e578 = a_29;
            let _e579 = r_25;
            let _e580 = bhOmega(_e579);
            let _e581 = ef;
            ca_1 = (_e578 - ((_e580 * _e581) * 3.6f));
            let _e587 = ca_1;
            let _e591 = ca_1;
            let _e595 = r_25;
            grain = vec3<f32>((cos(_e587) * 7.5f), (sin(_e591) * 7.5f), (_e595 * 6.8f));
            let _e600 = ca_1;
            let _e601 = r_25;
            let _e602 = bhOmega(_e601);
            oldA = (_e600 - (_e602 * 3.6f));
            let _e607 = oldA;
            let _e611 = oldA;
            let _e615 = r_25;
            oldGrain = vec3<f32>((cos(_e607) * 7.5f), (sin(_e611) * 7.5f), (_e615 * 6.8f));
            let _e620 = oldGrain;
            let _e621 = epoch_3;
            let _e623 = (_e621 - 1f);
            let _e635 = noise3_((_e620 + vec3<f32>(((_e623 - (floor((_e623 / 64f)) * 64f)) * 2.13f), 5.1f, 9.3f)));
            c0_3 = _e635;
            let _e637 = grain;
            let _e638 = epoch_3;
            let _e650 = noise3_((_e637 + vec3<f32>(((_e638 - (floor((_e638 / 64f)) * 64f)) * 2.13f), 5.1f, 9.3f)));
            c1_5 = _e650;
            let _e654 = c0_3;
            let _e658 = c1_5;
            let _e662 = ef;
            clump = mix(smoothstep(0.57f, 0.79f, _e654), smoothstep(0.57f, 0.79f, _e658), smoothstep(0f, 1f, _e662));
            let _e666 = v_10;
            raised = exp(-(pow(((abs(_e666) - 0.74f) / 0.52f), 2f)));
            let _e677 = clump;
            let _e678 = raised;
            let _e680 = radial;
            let _e682 = detail_1;
            body = (((_e677 * _e678) * _e680) * _e682);
            let _e685 = grain;
            let _e686 = ca_1;
            let _e689 = ca_1;
            let _e701 = noise3_(((_e685 + (vec3<f32>(-(sin(_e686)), cos(_e689), 0f) * 0.68f)) + vec3<f32>(1.3f, 4.8f, 2.1f)));
            wake = _e701;
            let _e704 = clump;
            let _e707 = clump;
            rim_4 = ((4f * _e704) * (1f - _e707));
            let _e713 = wake;
            let _e717 = raised;
            let _e719 = radial;
            let _e721 = detail_1;
            let _e723 = rim_4;
            glow_1 = ((((pow(smoothstep(0.38f, 0.72f, _e713), 1.6f) * _e717) * _e719) * _e721) * _e723);
            let _e726 = rho;
            let _e727 = body;
            rho = (_e726 + (_e727 * 2.7f));
            let _e731 = emiss;
            let _e732 = body;
            let _e740 = whiteHeat;
            emiss = (_e731 + ((_e732 * vec3<f32>(0.48f, 0.22f, 0.085f)) * (0.24f + (0.34f * _e740))));
            let _e745 = emiss;
            let _e746 = glow_1;
            let _e756 = coreHeat;
            let _e766 = coreHeat;
            emiss = (_e745 + ((_e746 * mix(vec3<f32>(1f, 0.67f, 0.31f), vec3<f32>(1f, 0.985f, 0.95f), vec3(clamp((0.45f + _e756), 0f, 1f)))) * (0.78f + (1.45f * _e766))));
        }
    }
    let _e773 = coreHeat;
    compression = (1.45f + (1.25f * _e773));
    let _e777 = rho;
    let _e778 = compression;
    let _e780 = emiss;
    let _e781 = rho;
    let _e785 = (_e780 / vec3(max(_e781, 0.0001f)));
    return vec4<f32>((_e777 * _e778), _e785.x, _e785.y, _e785.z);
}

fn blackHole(p_50: vec2<f32>, d_31: f32) -> vec4<f32> {
    var p_51: vec2<f32>;
    var d_32: f32;
    var plane: vec3<f32>;
    var ray: vec3<f32>;
    var closest: vec3<f32>;
    var aa_8: f32;
    var shadow_1: f32;
    var inc: f32;
    var side_1: f32;
    var local_43: vec3<f32>;
    var rightAxis: vec3<f32>;
    var upAxis: vec3<f32>;
    var horizontalNear: vec3<f32>;
    var q_28: vec2<f32>;
    var angle_4: f32;
    var t_23: f32;
    var detail_2: f32;
    var ring_3: f32;
    var c_30: vec3<f32>;
    var r_26: f32;
    var a_30: f32;
    var zmax: f32;
    var nearZ: f32;
    var farZ: f32;
    var aZ: f32;
    var bZ: f32;
    var cloud_1: vec3<f32> = vec3(0f);
    var transmission: f32 = 1f;
    var jitter: f32;
    var pass_: i32 = 0i;
    var local_44: f32;
    var hi: f32;
    var local_45: f32;
    var lo_1: f32;
    var ds: f32;
    var i_25: i32;
    var z_3: f32;
    var gp: vec3<f32>;
    var gas: vec4<f32>;
    var opacity: f32;
    var boost_1: f32;
    var xLens: f32;
    var yLens: f32;
    var tiltFade: f32;
    var innerArg: f32;
    var innerY: f32;
    var outerY: f32;
    var ar: f32;
    var edgeFade: f32;
    var seam: f32;
    var profile: f32;
    var bend: f32;
    var folded: vec3<f32> = vec3(0f);
    var tr_1: f32 = 1f;
    var foldedDir: vec3<f32>;
    var worldAngle: f32;
    var r_27: f32;
    var j_1: i32 = 0i;
    var z_4: f32;
    var gas_1: vec4<f32>;
    var a_31: f32;
    var structure: f32;
    var lanes: f32;
    var hemisphere: f32;
    var alpha: f32;
    var fade_1: f32;
    var peak: f32;
    var local_46: f32;
    var mapped: f32;

    p_51 = p_50;
    d_32 = d_31;
    let _e69 = vPal1_1;
    let _e70 = p_51;
    let _e73 = vPal2_1;
    let _e74 = p_51;
    plane = ((_e69 * _e70.x) + (_e73 * _e74.y));
    let _e79 = vL_1;
    let _e80 = plane;
    ray = normalize((_e79 - _e80));
    let _e84 = plane;
    let _e85 = ray;
    let _e86 = plane;
    let _e87 = ray;
    closest = (_e84 - (_e85 * dot(_e86, _e87)));
    let _e92 = closest;
    d_32 = length(_e92);
    let _e95 = vPx_1;
    aa_8 = clamp((0.85f / max(_e95, 1f)), 0.002f, 0.28f);
    let _e105 = aa_8;
    let _e108 = aa_8;
    let _e110 = d_32;
    shadow_1 = (1f - smoothstep((1.105f - _e105), (1.12f + _e108), _e110));
    let _e114 = d_32;
    if (_e114 > 6.15f) {
        return vec4(0f);
    }
    let _e119 = ray;
    inc = abs(_e119.y);
    let _e123 = ray;
    side_1 = length(_e123.xz);
    let _e127 = side_1;
    if (_e127 > 0.0001f) {
        let _e130 = ray;
        let _e133 = ray;
        let _e137 = side_1;
        local_43 = (vec3<f32>(_e130.z, 0f, -(_e133.x)) / vec3(_e137));
    } else {
        let _e140 = vPal1_1;
        let _e143 = vPal1_1;
        local_43 = normalize(vec3<f32>(_e140.x, 0f, _e143.z));
    }
    let _e148 = local_43;
    rightAxis = _e148;
    let _e150 = ray;
    let _e151 = rightAxis;
    upAxis = cross(_e150, _e151);
    let _e154 = rightAxis;
    let _e158 = rightAxis;
    horizontalNear = vec3<f32>(-(_e154.z), 0f, _e158.x);
    let _e162 = closest;
    let _e163 = rightAxis;
    let _e165 = closest;
    let _e166 = upAxis;
    q_28 = vec2<f32>(dot(_e162, _e163), dot(_e165, _e166));
    let _e170 = q_28;
    let _e172 = q_28;
    angle_4 = atan2(_e170.y, (_e172.x + 0.00001f));
    let _e178 = params;
    t_23 = (_e178.field_uTime.x * 0.32f);
    let _e186 = vPx_1;
    detail_2 = smoothstep(7f, 30f, _e186);
    let _e189 = d_32;
    let _e193 = aa_8;
    let _e197 = bhBand((_e189 - 1.146f), max(0.012f, (_e193 * 0.55f)));
    ring_3 = _e197;
    let _e203 = ring_3;
    c_30 = ((vec3<f32>(1f, 0.97f, 0.9f) * _e203) * 0.7f);
    let _e208 = detail_2;
    if (_e208 < 0.001f) {
        {
            let _e211 = q_28;
            let _e213 = q_28;
            let _e215 = inc;
            r_26 = length(vec2<f32>(_e211.x, (_e213.y / max(_e215, 0.13f))));
            let _e224 = r_26;
            let _e229 = r_26;
            a_30 = ((smoothstep(1.18f, 1.52f, _e224) * (1f - smoothstep(2f, 4.3f, _e229))) * 0.6f);
            let _e236 = c_30;
            let _e238 = bhHeat(0.6f);
            let _e239 = a_30;
            let _e241 = (_e236 + (_e238 * _e239));
            let _e242 = shadow_1;
            let _e243 = a_30;
            return vec4<f32>(_e241.x, _e241.y, _e241.z, max(_e242, (_e243 * 0.5f)));
        }
    }
    let _e255 = d_32;
    let _e256 = d_32;
    zmax = sqrt(max(0f, (36f - (_e255 * _e256))));
    let _e262 = zmax;
    let _e263 = vL_1;
    let _e264 = closest;
    let _e266 = ray;
    nearZ = min(_e262, dot((_e263 - _e264), _e266));
    let _e270 = zmax;
    farZ = -(_e270);
    let _e273 = inc;
    if (_e273 > 0.00001f) {
        {
            let _e278 = closest;
            let _e281 = ray;
            aZ = ((-0.4f - _e278.y) / _e281.y);
            let _e286 = closest;
            let _e289 = ray;
            bZ = ((0.4f - _e286.y) / _e289.y);
            let _e293 = nearZ;
            let _e294 = aZ;
            let _e295 = bZ;
            nearZ = min(_e293, max(_e294, _e295));
            let _e298 = farZ;
            let _e299 = aZ;
            let _e300 = bZ;
            farZ = max(_e298, min(_e299, _e300));
        }
    } else {
        let _e303 = closest;
        if (abs(_e303.y) > 0.4f) {
            {
                let _e308 = farZ;
                nearZ = _e308;
            }
        }
    }
    let _e316 = q_28;
    let _e325 = noise2_(((_e316 * vec2<f32>(2.1f, 0.72f)) + vec2<f32>(13.1f, 6.2f)));
    jitter = (0.25f + (0.5f * _e325));
    loop {
        let _e331 = pass_;
        if !((_e331 < 2i)) {
            break;
        }
        {
            let _e338 = pass_;
            if (_e338 == 0i) {
                let _e341 = nearZ;
                local_44 = _e341;
            } else {
                let _e342 = nearZ;
                local_44 = min(_e342, 0f);
            }
            let _e346 = local_44;
            hi = _e346;
            let _e348 = pass_;
            if (_e348 == 0i) {
                let _e351 = farZ;
                local_45 = max(_e351, 0f);
            } else {
                let _e354 = farZ;
                local_45 = _e354;
            }
            let _e356 = local_45;
            lo_1 = _e356;
            let _e358 = hi;
            let _e359 = lo_1;
            if (_e358 <= _e359) {
                {
                    let _e361 = pass_;
                    if (_e361 == 0i) {
                        let _e364 = transmission;
                        let _e366 = shadow_1;
                        transmission = (_e364 * (1f - _e366));
                    }
                    continue;
                }
            }
            let _e369 = hi;
            let _e370 = lo_1;
            ds = ((_e369 - _e370) / 28f);
            i_25 = 0i;
            loop {
                let _e377 = i_25;
                if !((_e377 < 28i)) {
                    break;
                }
                {
                    let _e384 = hi;
                    let _e385 = i_25;
                    let _e387 = jitter;
                    let _e389 = ds;
                    z_3 = (_e384 - ((f32(_e385) + _e387) * _e389));
                    let _e393 = closest;
                    let _e394 = z_3;
                    let _e395 = ray;
                    gp = (_e393 + (_e394 * _e395));
                    let _e399 = gp;
                    let _e400 = t_23;
                    let _e401 = detail_2;
                    let _e402 = bhGas(_e399, _e400, _e401);
                    gas = _e402;
                    let _e405 = gas;
                    let _e408 = ds;
                    opacity = (1f - exp(((-(_e405.x) * _e408) * 1.95f)));
                    let _e417 = gp;
                    let _e418 = rightAxis;
                    let _e422 = gp;
                    let _e427 = side_1;
                    boost_1 = (0.82f + (((0.18f * dot(_e417, _e418)) / max(1f, length(_e422.xz))) * _e427));
                    let _e431 = cloud_1;
                    let _e432 = transmission;
                    let _e433 = opacity;
                    let _e435 = gas;
                    let _e438 = boost_1;
                    cloud_1 = (_e431 + (((_e432 * _e433) * _e435.yzw) * _e438));
                    let _e441 = transmission;
                    let _e443 = opacity;
                    transmission = (_e441 * (1f - _e443));
                    let _e446 = transmission;
                    if (_e446 < 0.015f) {
                        break;
                    }
                }
                continuing {
                    let _e381 = i_25;
                    i_25 = (_e381 + 1i);
                }
            }
            let _e449 = pass_;
            if (_e449 == 0i) {
                let _e452 = transmission;
                let _e454 = shadow_1;
                transmission = (_e452 * (1f - _e454));
            }
            let _e457 = transmission;
            if (_e457 < 0.015f) {
                break;
            }
        }
        continuing {
            let _e335 = pass_;
            pass_ = (_e335 + 1i);
        }
    }
    let _e460 = q_28;
    xLens = abs(_e460.x);
    let _e464 = q_28;
    yLens = abs(_e464.y);
    let _e471 = inc;
    tiltFade = (1f - smoothstep(0.43f, 0.94f, _e471));
    let _e478 = xLens;
    let _e479 = xLens;
    innerArg = (1.3225f - (_e478 * _e479));
    let _e484 = innerArg;
    let _e485 = innerArg;
    let _e486 = innerArg;
    innerY = sqrt((0.5f * (_e484 + sqrt(((_e485 * _e486) + 0.0025f)))));
    let _e497 = inc;
    let _e500 = xLens;
    outerY = ((1.74f - (0.18f * _e497)) * exp(-(pow((_e500 / 1.47f), 2.55f))));
    let _e509 = yLens;
    let _e510 = innerY;
    let _e512 = outerY;
    let _e513 = innerY;
    ar = ((_e509 - _e510) / max((_e512 - _e513), 0.085f));
    let _e522 = xLens;
    edgeFade = (1f - smoothstep(1.85f, 2.65f, _e522));
    let _e528 = yLens;
    seam = smoothstep(0.025f, 0.13f, _e528);
    let _e532 = aa_8;
    let _e535 = aa_8;
    let _e537 = d_32;
    let _e542 = ar;
    let _e548 = ar;
    let _e552 = edgeFade;
    let _e554 = seam;
    profile = ((((smoothstep((1.135f - _e532), (1.19f + _e535), _e537) * smoothstep(-0.15f, 0.035f, _e542)) * (1f - smoothstep(0.67f, 1.03f, _e548))) * _e552) * _e554);
    let _e557 = tiltFade;
    bend = _e557;
    let _e564 = profile;
    let _e567 = bend;
    if ((_e564 > 0.001f) && (_e567 > 0.001f)) {
        {
            let _e571 = rightAxis;
            let _e572 = angle_4;
            let _e575 = horizontalNear;
            let _e576 = angle_4;
            foldedDir = ((_e571 * cos(_e572)) - (_e575 * abs(sin(_e576))));
            let _e582 = foldedDir;
            let _e584 = foldedDir;
            worldAngle = atan2(_e582.z, (_e584.x + 0.00001f));
            let _e592 = ar;
            let _e600 = xLens;
            r_27 = ((1.36f + (max(0f, _e592) * 2.25f)) + (0.38f * smoothstep(0.9f, 2.4f, _e600)));
            let _e605 = r_27;
            let _e607 = foldedDir;
            let _e611 = ar;
            let _e614 = t_23;
            let _e619 = noise2_(((_e607.xz * 6f) + vec2<f32>((_e611 * 3f), (_e614 * 0.08f))));
            r_27 = (_e605 + (0.075f * _e619));
            loop {
                let _e624 = j_1;
                if !((_e624 < 5i)) {
                    break;
                }
                {
                    let _e631 = j_1;
                    z_4 = ((f32(_e631) - 2f) * 0.044f);
                    let _e638 = foldedDir;
                    let _e639 = r_27;
                    let _e642 = z_4;
                    let _e646 = t_23;
                    let _e647 = detail_2;
                    let _e648 = bhGas(((_e638 * _e639) + vec3<f32>(0f, _e642, 0f)), _e646, _e647);
                    gas_1 = _e648;
                    let _e651 = gas_1;
                    a_31 = (1f - exp((-(_e651.x) * 0.32f)));
                    let _e659 = folded;
                    let _e660 = tr_1;
                    let _e661 = a_31;
                    let _e663 = gas_1;
                    folded = (_e659 + ((_e660 * _e661) * _e663.yzw));
                    let _e667 = tr_1;
                    let _e669 = a_31;
                    tr_1 = (_e667 * (1f - _e669));
                }
                continuing {
                    let _e628 = j_1;
                    j_1 = (_e628 + 1i);
                }
            }
            let _e672 = worldAngle;
            let _e673 = t_23;
            let _e680 = worldAngle;
            let _e681 = t_23;
            let _e688 = ar;
            let _e691 = t_23;
            let _e696 = noise3_(vec3<f32>((cos((_e672 - (_e673 * 0.38f))) * 3.1f), (sin((_e680 - (_e681 * 0.38f))) * 3.1f), ((_e688 * 4.8f) + (_e691 * 0.048f))));
            structure = _e696;
            let _e702 = structure;
            lanes = mix(0.6f, 1.25f, smoothstep(0.24f, 0.76f, _e702));
            let _e708 = inc;
            let _e713 = q_28;
            hemisphere = (1f - ((0.12f * _e708) * smoothstep(-0.15f, 0.15f, -(_e713.y))));
            let _e720 = folded;
            let _e721 = profile;
            let _e722 = bend;
            let _e724 = hemisphere;
            let _e728 = lanes;
            folded = (_e720 * ((((_e721 * _e722) * _e724) * 0.92f) * _e728));
        }
    }
    let _e731 = cloud_1;
    let _e732 = transmission;
    let _e733 = c_30;
    let _e734 = folded;
    c_30 = (_e731 + (_e732 * (_e733 + _e734)));
    let _e738 = shadow_1;
    let _e740 = transmission;
    alpha = max(_e738, (1f - _e740));
    let _e744 = alpha;
    let _e746 = tr_1;
    let _e748 = profile;
    let _e750 = bend;
    alpha = max(_e744, ((((1f - _e746) * _e748) * _e750) * 0.54f));
    let _e758 = d_32;
    fade_1 = (1f - smoothstep(5.65f, 6.08f, _e758));
    let _e762 = c_30;
    let _e764 = c_30;
    let _e766 = c_30;
    peak = max(_e762.x, max(_e764.y, _e766.z));
    let _e771 = peak;
    if (_e771 <= 0.72f) {
        let _e774 = peak;
        local_46 = _e774;
    } else {
        let _e778 = peak;
        local_46 = (0.72f + (0.275f * (1f - exp((-((_e778 - 0.72f)) / 0.275f)))));
    }
    let _e789 = local_46;
    mapped = _e789;
    let _e791 = c_30;
    let _e792 = mapped;
    let _e793 = peak;
    c_30 = (_e791 * (_e792 / max(_e793, 0.00001f)));
    let _e798 = c_30;
    let _e804 = fade_1;
    let _e805 = (min(_e798, vec3<f32>(0.995f, 0.99f, 0.97f)) * _e804);
    let _e806 = alpha;
    return vec4<f32>(_e805.x, _e805.y, _e805.z, _e806);
}

fn spin(n_40: vec3<f32>, a_32: f32) -> vec3<f32> {
    var n_41: vec3<f32>;
    var a_33: f32;
    var c_31: f32;
    var s_21: f32;

    n_41 = n_40;
    a_33 = a_32;
    let _e69 = a_33;
    c_31 = cos(_e69);
    let _e72 = a_33;
    s_21 = sin(_e72);
    let _e75 = n_41;
    let _e77 = c_31;
    let _e79 = n_41;
    let _e81 = s_21;
    let _e84 = n_41;
    let _e86 = n_41;
    let _e88 = c_31;
    let _e90 = n_41;
    let _e92 = s_21;
    return vec3<f32>(((_e75.x * _e77) + (_e79.z * _e81)), _e84.y, ((_e86.z * _e88) - (_e90.x * _e92)));
}

fn photographicStar(p_52: vec2<f32>, d_33: f32) -> vec4<f32> {
    var p_53: vec2<f32>;
    var d_34: f32;
    var t_24: f32;
    var tint_3: vec3<f32>;
    var core_5: f32;
    var halo_3: f32;
    var ap: vec2<f32>;
    var spokes: f32;
    var edge_3: f32;
    var glow_2: f32;
    var q_29: vec2<f32>;
    var head: f32;
    var f_17: f32;
    var streak: f32;
    var h_18: f32;

    p_53 = p_52;
    d_34 = d_33;
    let _e71 = params;
    let _e75 = vSeed_1;
    let _e80 = vSeed_1;
    t_24 = (0.9f + (0.1f * sin(((_e71.field_uTime.x * (1.3f + (_e75 * 2f))) + (_e80 * 93f)))));
    let _e88 = vColor_1;
    tint_3 = mix(_e88, vec3(1f), vec3(0.38f));
    let _e95 = d_34;
    let _e97 = d_34;
    core_5 = exp(((-(_e95) * _e97) * 3.3f));
    let _e103 = d_34;
    let _e105 = d_34;
    halo_3 = (exp(((-(_e103) * _e105) * 0.7f)) * 0.1f);
    let _e113 = p_53;
    ap = abs(_e113);
    let _e116 = ap;
    let _e121 = ap;
    let _e127 = ap;
    let _e132 = ap;
    spokes = ((exp(((-(_e116.x) * 12f) - (_e121.y * 0.9f))) + exp(((-(_e127.y) * 12f) - (_e132.x * 0.9f)))) * 0.56f);
    let _e143 = params;
    let _e148 = params;
    let _e151 = d_34;
    edge_3 = (1f - smoothstep((_e143.field_uGlow.x * 0.68f), _e148.field_uGlow.x, _e151));
    let _e155 = core_5;
    let _e156 = halo_3;
    let _e158 = spokes;
    let _e160 = edge_3;
    glow_2 = (((_e155 + _e156) + _e158) * _e160);
    let _e163 = vStarTrail_1;
    if (_e163 > 0.001f) {
        {
            let _e166 = p_53;
            let _e167 = params;
            q_29 = (_e166 / vec2(_e167.field_uGlow.x));
            let _e173 = vStarTrail_1;
            head = _e173;
            let _e179 = q_29;
            let _e183 = head;
            let _e185 = q_29;
            f_17 = (smoothstep(-1f, -0.75f, _e179.x) * (1f - smoothstep(_e183, 1f, _e185.x)));
            let _e191 = q_29;
            let _e194 = q_29;
            let _e200 = f_17;
            let _e206 = head;
            let _e207 = q_29;
            streak = ((exp(((-(_e191.y) * _e194.y) * 48f)) * _e200) * mix(0.12f, 1f, smoothstep(-1f, _e206, _e207.x)));
            let _e213 = q_29;
            let _e215 = head;
            let _e218 = vStarTrail_1;
            let _e228 = q_29;
            let _e230 = q_29;
            h_18 = exp(((-(pow(((_e213.x - _e215) / max((1f - _e218), 0.06f)), 2f)) * 42f) - ((_e228.y * _e230.y) * 42f)));
            let _e238 = glow_2;
            let _e239 = h_18;
            let _e240 = streak;
            let _e244 = vStarTrail_1;
            glow_2 = mix(_e238, max(_e239, _e240), smoothstep(0f, 0.45f, _e244));
            core_5 = 0f;
        }
    }
    let _e248 = tint_3;
    let _e249 = glow_2;
    let _e251 = t_24;
    let _e252 = ((_e248 * _e249) * _e251);
    let _e253 = core_5;
    return vec4<f32>(_e252.x, _e252.y, _e252.z, (_e253 * 0.85f));
}

fn worldBody(p_54: vec2<f32>, d_35: f32, n_42: vec3<f32>, cover_28: f32) -> vec4<f32> {
    var p_55: vec2<f32>;
    var d_36: f32;
    var n_43: vec3<f32>;
    var cover_29: f32;
    var nearView: f32;
    var core_6: f32;
    var compact: vec4<f32>;
    var fullHole: vec4<f32>;
    var out1_1: f32;
    var edge_4: f32;
    var col_17: vec3<f32>;
    var a_34: f32;
    var pl: vec4<f32>;
    var t_25: f32;
    var g_7: f32;
    var hot_2: vec3<f32>;
    var rays: f32;
    var q_30: vec3<f32>;
    var lit_7: f32;
    var rr_3: f32;
    var local_47: f32;
    var bands_1: f32;
    var surf_2: vec3<f32>;
    var side_2: f32;
    var e_12: f32;
    var local_48: f32;
    var ringL: f32;

    p_55 = p_54;
    d_36 = d_35;
    n_43 = n_42;
    cover_29 = cover_28;
    let _e73 = vKind_1;
    let _e76 = vLook_1;
    if ((_e73 < 0.5f) && (_e76.x < -1.5f)) {
        {
            let _e84 = vLook_1;
            nearView = smoothstep(4f, 12f, _e84.z);
            let _e91 = d_36;
            core_6 = (1f - smoothstep(0.48f, 1.15f, _e91));
            let _e99 = core_6;
            let _e102 = ((vec3<f32>(0.78f, 0.66f, 0.48f) * _e99) * 0.52f);
            let _e103 = core_6;
            compact = vec4<f32>(_e102.x, _e102.y, _e102.z, (_e103 * 0.82f));
            let _e111 = nearView;
            if (_e111 <= 0.001f) {
                let _e114 = compact;
                return _e114;
            }
            let _e115 = p_55;
            let _e116 = d_36;
            let _e117 = blackHole(_e115, _e116);
            fullHole = _e117;
            let _e119 = compact;
            let _e120 = fullHole;
            let _e121 = nearView;
            return mix(_e119, _e120, vec4(_e121));
        }
    }
    let _e124 = d_36;
    out1_1 = max((_e124 - 1f), 0f);
    let _e131 = params;
    let _e136 = params;
    let _e139 = d_36;
    edge_4 = (1f - smoothstep((_e131.field_uGlow.x * 0.6f), _e136.field_uGlow.x, _e139));
    let _e144 = cover_29;
    a_34 = _e144;
    let _e146 = vKind_1;
    let _e149 = vKind_1;
    let _e153 = vLook_1;
    if (((_e146 > 0.5f) && (_e149 < 3.5f)) && (_e153.x > -0.5f)) {
        {
            let _e159 = p_55;
            let _e160 = d_36;
            let _e161 = n_43;
            let _e162 = cover_29;
            let _e163 = planetSurface(_e159, _e160, _e161, _e162);
            pl = _e163;
            let _e165 = pl;
            if (_e165.w > -0.5f) {
                let _e170 = pl;
                return _e170;
            }
        }
    }
    let _e171 = params;
    let _e176 = vKind_1;
    let _e179 = vKind_1;
    let _e183 = vKind_1;
    let _e186 = vLook_1;
    let _e192 = vPx_1;
    if ((_e171.field_uStarStyle.x > 0.5f) && (((_e176 > 4.5f) && (_e179 < 5.5f)) || (((_e183 < 1.5f) && (_e186.x < -0.5f)) && (_e192 < 14f)))) {
        let _e198 = p_55;
        let _e199 = d_36;
        let _e200 = photographicStar(_e198, _e199);
        return _e200;
    }
    let _e201 = vKind_1;
    if (_e201 < 1.5f) {
        {
            let _e204 = params;
            t_25 = (_e204.field_uTime.x * 0.12f);
            let _e210 = n_43;
            let _e213 = vSeed_1;
            let _e216 = t_25;
            let _e217 = t_25;
            let _e221 = fbm3_(((_e210 * 3f) + vec3<f32>((_e213 * 30f), _e216, -(_e217))));
            g_7 = _e221;
            let _e223 = vColor_1;
            hot_2 = mix(_e223, vec3<f32>(1f, 0.97f, 0.9f), vec3(0.55f));
            let _e232 = vColor_1;
            let _e235 = hot_2;
            let _e236 = g_7;
            let _e241 = n_43;
            let _e250 = hot_2;
            let _e251 = g_7;
            let _e258 = cover_29;
            col_17 = (((mix((_e232 * 0.75f), _e235, vec3(_e236)) * (0.55f + (0.75f * pow(max(_e241.z, 0f), 0.45f)))) + ((_e250 * pow(_e251, 4f)) * 0.6f)) * _e258);
            let _e262 = p_55;
            let _e269 = vSeed_1;
            let _e272 = params;
            let _e279 = noise2_(((normalize((_e262 + vec2(0.0001f))) * 3f) + vec2<f32>((_e269 * 9f), (_e272.field_uTime.x * 0.25f))));
            rays = (0.8f + (0.2f * _e279));
            let _e283 = col_17;
            let _e284 = vColor_1;
            let _e285 = out1_1;
            let _e292 = out1_1;
            let _e301 = rays;
            let _e304 = cover_29;
            let _e307 = edge_4;
            col_17 = (_e283 + ((((_e284 * ((exp((-(_e285) * 3.2f)) * 0.75f) + (exp((-(_e292) * 1.1f)) * 0.22f))) * _e301) * (1f - _e304)) * _e307));
        }
    } else {
        let _e310 = vKind_1;
        let _e313 = vKind_1;
        if ((_e310 > 4.5f) && (_e313 < 5.5f)) {
            {
                let _e317 = vColor_1;
                let _e325 = n_43;
                let _e330 = cover_29;
                col_17 = ((mix(_e317, vec3(1f), vec3(0.4f)) * (0.55f + (0.45f * _e325.z))) * _e330);
                let _e332 = col_17;
                let _e333 = vColor_1;
                let _e334 = out1_1;
                let _e343 = cover_29;
                let _e346 = edge_4;
                col_17 = (_e332 + ((((_e333 * exp((-(_e334) * 3.6f))) * 0.5f) * (1f - _e343)) * _e346));
            }
        } else {
            {
                let _e349 = n_43;
                let _e350 = params;
                let _e355 = vSeed_1;
                let _e359 = spin(_e349, ((_e350.field_uTime.x * 0.08f) + (_e355 * 6f)));
                q_30 = _e359;
                let _e363 = n_43;
                let _e364 = vL_1;
                lit_7 = (0.07f + (0.93f * pow(max(dot(_e363, _e364), 0f), 0.8f)));
                let _e373 = vKind_1;
                let _e376 = vKind_1;
                if ((_e373 > 3.5f) && (_e376 < 4.5f)) {
                    {
                        let _e382 = p_55;
                        let _e389 = vSeed_1;
                        let _e394 = noise2_(((normalize((_e382 + vec2(0.0001f))) * 1.6f) + vec2((_e389 * 40f))));
                        rr_3 = (1f - (0.25f * _e394));
                        let _e398 = cover_29;
                        let _e400 = rr_3;
                        let _e403 = rr_3;
                        let _e404 = d_36;
                        a_34 = (_e398 * (1f - smoothstep((_e400 - 0.12f), _e403, _e404)));
                        let _e412 = vColor_1;
                        let _e418 = q_30;
                        let _e421 = vSeed_1;
                        let _e426 = noise3_(((_e418 * 4f) + vec3((_e421 * 9f))));
                        let _e432 = lit_7;
                        let _e436 = a_34;
                        col_17 = (((mix(vec3<f32>(0.62f, 0.6f, 0.58f), _e412, vec3(0.45f)) * (0.6f + (0.7f * _e426))) * (0.12f + (0.88f * _e432))) * _e436);
                    }
                } else {
                    {
                        let _e438 = q_30;
                        let _e442 = q_30;
                        let _e445 = q_30;
                        let _e448 = vSeed_1;
                        let _e453 = fbm3_(((_e445 * 2f) + vec3((_e448 * 17f))));
                        let _e456 = vKind_1;
                        if (_e456 > 5.5f) {
                            local_47 = 2f;
                        } else {
                            local_47 = 5f;
                        }
                        let _e462 = local_47;
                        let _e464 = q_30;
                        let _e469 = vSeed_1;
                        let _e474 = fbm3_((vec3<f32>((_e438.x * 1.5f), ((_e442.y + (0.2f * _e453)) * _e462), (_e464.z * 1.5f)) + vec3((_e469 * 23f))));
                        bands_1 = _e474;
                        let _e476 = vColor_1;
                        let _e479 = vColor_1;
                        let _e485 = bands_1;
                        surf_2 = mix((_e476 * 0.5f), ((_e479 * 1.15f) + vec3(0.08f)), vec3(_e485));
                        let _e489 = vKind_1;
                        let _e492 = vKind_1;
                        if ((_e489 > 2.5f) && (_e492 < 3.5f)) {
                            let _e496 = surf_2;
                            let _e497 = surf_2;
                            surf_2 = mix(_e496, vec3(dot(_e497, vec3(0.33f))), vec3(0.45f));
                        }
                        let _e505 = surf_2;
                        let _e506 = lit_7;
                        let _e508 = vColor_1;
                        let _e510 = n_43;
                        let _e516 = lit_7;
                        let _e521 = cover_29;
                        col_17 = (((_e505 * _e506) + (((_e508 * pow((1f - _e510.z), 3f)) * _e516) * 0.7f)) * _e521);
                        let _e525 = p_55;
                        let _e530 = vL_1;
                        side_2 = (0.5f + (0.5f * dot(normalize((_e525 + vec2(0.0001f))), normalize((_e530.xy + vec2(0.0001f))))));
                        let _e540 = col_17;
                        let _e541 = vColor_1;
                        let _e542 = out1_1;
                        let _e550 = side_2;
                        let _e553 = cover_29;
                        let _e556 = edge_4;
                        col_17 = (_e540 + (((((_e541 * exp((-(_e542) * 9f))) * 0.4f) * _e550) * (1f - _e553)) * _e556));
                        let _e559 = vKind_1;
                        if (_e559 > 5.5f) {
                            {
                                let _e562 = p_55;
                                e_12 = length((_e562 * vec2<f32>(0.45454544f, 1.8181818f)));
                                let _e576 = e_12;
                                let _e582 = p_55;
                                let _e586 = d_36;
                                if ((_e582.y < 0f) || (_e586 > 1f)) {
                                    local_48 = 1f;
                                } else {
                                    local_48 = 0f;
                                }
                                let _e593 = local_48;
                                ringL = ((1f - smoothstep(0f, 0.07f, abs((_e576 - 1f)))) * _e593);
                                let _e596 = col_17;
                                let _e597 = vColor_1;
                                let _e598 = ringL;
                                col_17 = (_e596 + ((_e597 * _e598) * 0.8f));
                                let _e603 = a_34;
                                let _e604 = ringL;
                                a_34 = max(_e603, (_e604 * 0.6f));
                            }
                        }
                    }
                }
            }
        }
    }
    let _e608 = col_17;
    let _e609 = a_34;
    return vec4<f32>(_e608.x, _e608.y, _e608.z, _e609);
}

fn main_1() {
    var d_37: f32;
    var aa_9: f32;
    var cover_30: f32;
    var n_44: vec3<f32>;
    var c_32: vec4<f32>;
    var w_26: f32;
    var out1_2: f32;
    var edge_5: f32;
    var ringK: f32;
    var pulse_1: f32;
    var ang_2: f32;
    var ring_4: f32;
    var pixel: f32;
    var width_2: f32;
    var rim_5: f32;
    var glow_3: f32;
    var ang_3: f32;

    let _e65 = vP_1;
    d_37 = length(_e65);
    let _e69 = vPx_1;
    aa_9 = clamp((1.5f / max(_e69, 0.5f)), 0.002f, 0.9f);
    let _e79 = aa_9;
    let _e82 = aa_9;
    let _e86 = d_37;
    cover_30 = (1f - smoothstep((1f - _e79), (1f + (_e82 * 0.2f)), _e86));
    let _e90 = vP_1;
    let _e93 = d_37;
    let _e94 = d_37;
    n_44 = vec3<f32>(_e90.x, _e90.y, sqrt(max(0f, (1f - (_e93 * _e94)))));
    let _e103 = d_37;
    if (_e103 > 1f) {
        let _e106 = vP_1;
        let _e107 = d_37;
        let _e109 = (_e106 / vec2(_e107));
        n_44 = vec3<f32>(_e109.x, _e109.y, 0f);
    }
    let _e114 = vP_1;
    let _e115 = d_37;
    let _e116 = n_44;
    let _e117 = cover_30;
    let _e118 = worldBody(_e114, _e115, _e116, _e117);
    let _e119 = vFade_1;
    c_32 = (_e118 * _e119);
    let _e122 = vKind_1;
    let _e125 = vLook_1;
    if ((_e122 < 0.5f) && (_e125.x < -1.5f)) {
        {
            let _e131 = c_32;
            result = _e131;
            return;
        }
    }
    let _e133 = vPx_1;
    w_26 = max((1.3f / max(_e133, 0.5f)), 0.045f);
    let _e140 = d_37;
    out1_2 = max((_e140 - 1f), 0f);
    let _e147 = params;
    let _e152 = params;
    let _e155 = d_37;
    edge_5 = (1f - smoothstep((_e147.field_uGlow.x * 0.7f), _e152.field_uGlow.x, _e155));
    let _e162 = vPx_1;
    let _e166 = params;
    ringK = mix(1f, (smoothstep(9f, 26f, _e162) * 0.55f), _e166.field_uNear.x);
    let _e171 = vBlock_1;
    let _e174 = ringK;
    if ((_e171 > 0.5f) && (_e174 > 0f)) {
        {
            let _e180 = params;
            let _e185 = vSeed_1;
            pulse_1 = (0.55f + (0.45f * sin(((_e180.field_uTime.x * 3.2f) + (_e185 * 20f)))));
            let _e193 = c_32;
            let _e195 = c_32;
            let _e197 = params;
            let _e201 = c_32;
            let _e210 = c_32;
            let _e215 = mix(_e195.xyz, ((_e197.field_uBlocker.xyz * (0.45f + dot(_e201.xyz, vec3<f32>(0.3f, 0.5f, 0.2f)))) * _e210.w), vec3(0.7f));
            c_32.x = _e215.x;
            c_32.y = _e215.y;
            c_32.z = _e215.z;
            let _e222 = c_32;
            let _e224 = c_32;
            let _e226 = params;
            let _e229 = out1_2;
            let _e236 = pulse_1;
            let _e239 = cover_30;
            let _e243 = params;
            let _e250 = w_26;
            let _e251 = d_37;
            let _e261 = edge_5;
            let _e263 = ringK;
            let _e265 = (_e224.xyz + (((_e226.field_uBlocker.xyz * (((((exp((-(_e229) * 1.8f)) * 0.55f) * _e236) * (1f - _e239)) * (1f - _e243.field_uNear.x)) + ((1f - smoothstep(0f, _e250, abs((_e251 - 1.6f)))) * 0.9f))) * _e261) * _e263));
            c_32.x = _e265.x;
            c_32.y = _e265.y;
            c_32.z = _e265.z;
        }
    }
    let _e272 = vRun_1;
    let _e275 = ringK;
    if ((_e272 > 0.5f) && (_e275 > 0f)) {
        {
            let _e279 = vP_1;
            let _e281 = vP_1;
            let _e284 = params;
            ang_2 = (atan2(_e279.y, _e281.x) - (_e284.field_uTime.x * 2.4f));
            let _e293 = w_26;
            let _e296 = d_37;
            ring_4 = (1f - smoothstep(0f, (_e293 * 1.3f), abs((_e296 - 1.32f))));
            let _e303 = c_32;
            let _e305 = c_32;
            let _e307 = params;
            let _e310 = ring_4;
            let _e314 = ang_2;
            let _e322 = out1_2;
            let _e330 = cover_30;
            let _e335 = params;
            let _e345 = params;
            let _e352 = edge_5;
            let _e354 = ringK;
            let _e356 = (_e305.xyz + (((_e307.field_uActive.xyz * (((_e310 * smoothstep(-0.2f, 0.6f, sin((_e314 * 2f)))) * 1.2f) + ((((exp((-(_e322) * 2.5f)) * 0.3f) * (1f - _e330)) * (0.6f + (0.4f * sin((_e335.field_uTime.x * 5f))))) * (1f - _e345.field_uNear.x)))) * _e352) * _e354));
            c_32.x = _e356.x;
            c_32.y = _e356.y;
            c_32.z = _e356.z;
        }
    }
    let _e363 = vSel_1;
    let _e366 = params;
    if ((_e363 > 0.5f) && (_e366.field_uVoiceRim.x > 0f)) {
        {
            let _e373 = vPx_1;
            pixel = (1f / max(_e373, 1f));
            let _e378 = pixel;
            let _e381 = params;
            width_2 = max((_e378 * (1.1f + (1.5f * _e381.field_uVoiceRim.x))), 0.012f);
            let _e392 = width_2;
            let _e393 = d_37;
            rim_5 = (1f - smoothstep(0f, _e392, abs((_e393 - 1f))));
            let _e400 = d_37;
            let _e405 = width_2;
            glow_3 = exp((-(abs((_e400 - 1f))) / (_e405 * 2.2f)));
            let _e411 = c_32;
            let _e413 = c_32;
            let _e415 = vColor_1;
            let _e423 = params;
            let _e427 = rim_5;
            let _e429 = glow_3;
            let _e433 = (_e413.xyz + ((mix(_e415, vec3<f32>(0.86f, 0.94f, 1f), vec3(0.78f)) * _e423.field_uVoiceRim.x) * (_e427 + (0.38f * _e429))));
            c_32.x = _e433.x;
            c_32.y = _e433.y;
            c_32.z = _e433.z;
        }
    } else {
        let _e440 = vSel_1;
        let _e443 = vKind_1;
        let _e446 = vLook_1;
        if ((_e440 > 0.5f) && !(((_e443 < 0.5f) && (_e446.x < -1.5f)))) {
            {
                let _e454 = vP_1;
                let _e456 = vP_1;
                let _e459 = params;
                ang_3 = (atan2(_e454.y, _e456.x) + (_e459.field_uTime.x * 0.4f));
                let _e466 = c_32;
                let _e468 = c_32;
                let _e470 = params;
                let _e475 = w_26;
                let _e476 = d_37;
                let _e485 = ang_3;
                let _e494 = (_e468.xyz + (((_e470.field_uSelect.xyz * (1f - smoothstep(0f, _e475, abs((_e476 - 2.05f))))) * (0.55f + (0.45f * sin((_e485 * 8f))))) * 0.9f));
                c_32.x = _e494.x;
                c_32.y = _e494.y;
                c_32.z = _e494.z;
            }
        }
    }
    let _e501 = vHover_1;
    let _e504 = vKind_1;
    let _e507 = vLook_1;
    if ((_e501 > 0.5f) && !(((_e504 < 0.5f) && (_e507.x < -1.5f)))) {
        let _e515 = c_32;
        let _e517 = c_32;
        let _e519 = params;
        let _e524 = w_26;
        let _e525 = d_37;
        let _e534 = (_e517.xyz + ((_e519.field_uSelect.xyz * (1f - smoothstep(0f, _e524, abs((_e525 - 1.85f))))) * 0.45f));
        c_32.x = _e534.x;
        c_32.y = _e534.y;
        c_32.z = _e534.z;
    }
    let _e541 = c_32;
    result = _e541;
    return;
}

@fragment 
fn main(@location(0) vStarTrail: f32, @location(1) vP: vec2<f32>, @location(2) vDir: vec2<f32>, @location(3) vColor: vec3<f32>, @location(4) vL: vec3<f32>, @location(5) vPal1_: vec3<f32>, @location(6) vPal2_: vec3<f32>, @location(7) vLook: vec4<f32>, @location(8) vKind: f32, @location(9) vSeed: f32, @location(10) vPx: f32, @location(11) vFade: f32, @location(12) vBlock: f32, @location(13) vRun: f32, @location(14) vSel: f32, @location(15) vHover: f32, @location(16) vFore: f32, @location(17) vDist: f32) -> FragmentOutput {
    vStarTrail_1 = vStarTrail;
    vP_1 = vP;
    vDir_1 = vDir;
    vColor_1 = vColor;
    vL_1 = vL;
    vPal1_1 = vPal1_;
    vPal2_1 = vPal2_;
    vLook_1 = vLook;
    vKind_1 = vKind;
    vSeed_1 = vSeed;
    vPx_1 = vPx;
    vFade_1 = vFade;
    vBlock_1 = vBlock;
    vRun_1 = vRun;
    vSel_1 = vSel;
    vHover_1 = vHover;
    vFore_1 = vFore;
    vDist_1 = vDist;
    main_1();
    let _e130 = result;
    return FragmentOutput(_e130);
}
`,Y=`struct Params {
    field_uRes: vec4<f32>,
    field_uGlow: vec4<f32>,
    field_uMinPx: vec4<f32>,
    field_uNear: vec4<f32>,
    field_uStarStyle: vec4<f32>,
    field_uWarp: vec4<f32>,
    field_uMotionScale: vec4<f32>,
    field_uPrevVP: mat4x4<f32>,
    field_uTime: vec4<f32>,
    field_uVoiceRim: vec4<f32>,
    field_uBlocker: vec4<f32>,
    field_uActive: vec4<f32>,
    field_uSelect: vec4<f32>,
    field_uBgA: vec4<f32>,
    field_uBgB: vec4<f32>,
    field_uBgC: vec4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vStarTrail: f32,
    @location(1) vP: vec2<f32>,
    @location(2) vDir: vec2<f32>,
    @location(3) vColor: vec3<f32>,
    @location(4) vL: vec3<f32>,
    @location(5) vPal1_: vec3<f32>,
    @location(6) vPal2_: vec3<f32>,
    @location(7) vLook: vec4<f32>,
    @location(8) vKind: f32,
    @location(9) vSeed: f32,
    @location(10) vPx: f32,
    @location(11) vFade: f32,
    @location(12) vBlock: f32,
    @location(13) vRun: f32,
    @location(14) vSel: f32,
    @location(15) vHover: f32,
    @location(16) vFore: f32,
    @location(17) vDist: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
var<private> position_1: vec3<f32>;
var<private> iPos_1: vec3<f32>;
var<private> iVel_1: vec3<f32>;
var<private> iA_1: vec4<f32>;
var<private> iColor_1: vec3<f32>;
var<private> iState_1: vec4<f32>;
var<private> iLook_1: vec4<f32>;
var<private> iPal1_1: vec3<f32>;
var<private> iPal2_1: vec3<f32>;
var<private> vStarTrail: f32;
var<private> vP: vec2<f32>;
var<private> vDir: vec2<f32>;
var<private> vColor: vec3<f32>;
var<private> vL: vec3<f32>;
var<private> vPal1_: vec3<f32>;
var<private> vPal2_: vec3<f32>;
var<private> vLook: vec4<f32>;
var<private> vKind: f32;
var<private> vSeed: f32;
var<private> vPx: f32;
var<private> vFade: f32;
var<private> vBlock: f32;
var<private> vRun: f32;
var<private> vSel: f32;
var<private> vHover: f32;
var<private> vFore: f32;
var<private> vDist: f32;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    var mv: vec4<f32>;
    var vel: vec3<f32>;
    var across: f32;
    var sp: f32;
    var local: vec2<f32>;
    var local_1: f32;
    var z: f32;
    var local_2: f32;
    var extentScale: f32;
    var centre: vec3<f32>;
    var pr: f32;
    var mark: f32;
    var minPx: f32;
    var k: f32;
    var back: vec3<f32>;
    var local_3: f32;
    var star: bool;
    var clip: vec4<f32>;
    var prev: vec4<f32>;
    var local_4: vec2<f32>;
    var delta: vec2<f32>;
    var speed: f32;
    var extent: f32;
    var local_5: vec2<f32>;
    var dir: vec2<f32>;
    var trail: f32;
    var offset: vec2<f32>;

    let _e64 = iLook_1;
    vLook = _e64;
    let _e65 = iPal1_1;
    vPal1_ = _e65;
    let _e66 = iPal2_1;
    vPal2_ = _e66;
    vStarTrail = 0f;
    let _e68 = params;
    let _e70 = iPos_1;
    mv = (_e68.field_viewMatrix * vec4<f32>(_e70.x, _e70.y, _e70.z, 1f));
    let _e78 = params;
    let _e80 = iVel_1;
    vel = (_e78.field_viewMatrix * vec4<f32>(_e80.x, _e80.y, _e80.z, 0f)).xyz;
    let _e89 = vel;
    across = length(_e89.xy);
    let _e93 = vel;
    sp = length(_e93);
    let _e96 = across;
    if (_e96 > 0.00001f) {
        let _e99 = vel;
        let _e101 = across;
        local = (_e99.xy / vec2(_e101));
    } else {
        local = vec2<f32>(1f, 0f);
    }
    let _e108 = local;
    vDir = _e108;
    let _e109 = sp;
    if (_e109 > 0.00001f) {
        let _e112 = across;
        let _e113 = sp;
        local_1 = (_e112 / _e113);
    } else {
        local_1 = 1f;
    }
    let _e117 = local_1;
    vFore = _e117;
    let _e118 = mv;
    vDist = length(_e118.xyz);
    let _e121 = mv;
    z = -(_e121.z);
    let _e125 = iA_1;
    let _e129 = iLook_1;
    if ((_e125.y < 0.5f) && (_e129.x < -1.5f)) {
        local_2 = 2f;
    } else {
        local_2 = 1f;
    }
    let _e138 = local_2;
    extentScale = _e138;
    let _e140 = position_1;
    let _e142 = params;
    let _e146 = extentScale;
    vP = ((_e140.xy * _e142.field_uGlow.x) * _e146);
    let _e148 = iColor_1;
    vColor = _e148;
    let _e149 = iA_1;
    vKind = _e149.y;
    let _e151 = iA_1;
    vSeed = _e151.z;
    let _e153 = iState_1;
    vBlock = _e153.x;
    let _e155 = iState_1;
    vRun = _e155.y;
    let _e157 = iState_1;
    vSel = _e157.z;
    let _e159 = iState_1;
    vHover = _e159.w;
    let _e161 = params;
    centre = (_e161.field_viewMatrix * vec4<f32>(0f, 0f, 0f, 1f)).xyz;
    let _e171 = centre;
    let _e172 = mv;
    vL = normalize(((_e171 - _e172.xyz) + vec3<f32>(0f, 0f, 0.0001f)));
    let _e181 = z;
    if (_e181 < 0.02f) {
        {
            vPx = 1f;
            vFade = 0f;
            gl_Position = vec4<f32>(2f, 2f, 2f, 1f);
            return;
        }
    }
    let _e192 = iA_1;
    let _e199 = params.field_projectionMatrix[1][1];
    let _e201 = params;
    let _e208 = z;
    pr = ((((_e192.x * _e199) * _e201.field_uRes.y) * 0.5f) / _e208);
    let _e211 = iState_1;
    let _e213 = iState_1;
    let _e216 = iState_1;
    let _e218 = iState_1;
    mark = max(max(_e211.x, _e213.y), max(_e216.z, _e218.w));
    let _e223 = params;
    let _e228 = mark;
    let _e231 = params;
    minPx = (_e223.field_uMinPx.x * (1f + ((1.8f * _e228) * (1f - _e231.field_uNear.x))));
    let _e239 = iA_1;
    let _e243 = iLook_1;
    if ((_e239.y < 0.5f) && (_e243.x < -1.5f)) {
        let _e249 = params;
        minPx = _e249.field_uMinPx.x;
    }
    let _e253 = minPx;
    let _e254 = pr;
    k = max(1f, (_e253 / _e254));
    let _e258 = pr;
    let _e259 = k;
    vPx = (_e258 * _e259);
    let _e261 = iA_1;
    let _e265 = iLook_1;
    if ((_e261.y < 0.5f) && (_e265.x < -1.5f)) {
        {
            let _e272 = pr;
            vLook.z = _e272;
            let _e276 = params.field_viewMatrix[0];
            let _e281 = params.field_viewMatrix[1];
            let _e286 = params.field_viewMatrix[2];
            vPal1_ = vec3<f32>(_e276.x, _e281.x, _e286.x);
            let _e292 = params.field_viewMatrix[0];
            let _e297 = params.field_viewMatrix[1];
            let _e302 = params.field_viewMatrix[2];
            vPal2_ = vec3<f32>(_e292.y, _e297.y, _e302.y);
            let _e308 = params.field_viewMatrix[0];
            let _e313 = params.field_viewMatrix[1];
            let _e318 = params.field_viewMatrix[2];
            back = vec3<f32>(_e308.z, _e313.z, _e318.z);
            let _e322 = mv;
            let _e324 = vPal1_;
            let _e326 = mv;
            let _e328 = vPal2_;
            let _e331 = mv;
            let _e333 = back;
            let _e337 = iA_1;
            let _e339 = k;
            vL = (-((((_e322.x * _e324) + (_e326.y * _e328)) + (_e331.z * _e333))) / vec3(max((_e337.x * _e339), 0.00001f)));
        }
    }
    let _e345 = mark;
    if (_e345 > 0.5f) {
        local_3 = 1f;
    } else {
        let _e351 = pr;
        let _e353 = minPx;
        local_3 = clamp((0.3f + ((0.7f * _e351) / _e353)), 0.3f, 1f);
    }
    let _e360 = local_3;
    vFade = _e360;
    let _e361 = iA_1;
    let _e365 = iA_1;
    let _e370 = iA_1;
    let _e374 = iLook_1;
    let _e380 = vPx;
    star = (((_e361.y > 4.5f) && (_e365.y < 5.5f)) || (((_e370.y < 1.5f) && (_e374.x < -0.5f)) && (_e380 < 14f)));
    let _e386 = params;
    let _e391 = star;
    let _e393 = mark;
    let _e397 = params;
    if ((((_e386.field_uStarStyle.x > 0.5f) && _e391) && (_e393 < 0.5f)) && (_e397.field_uWarp.x > 0.001f)) {
        {
            let _e403 = params;
            let _e405 = mv;
            clip = (_e403.field_projectionMatrix * _e405);
            let _e408 = params;
            let _e410 = iPos_1;
            prev = (_e408.field_uPrevVP * vec4<f32>(_e410.x, _e410.y, _e410.z, 1f));
            let _e418 = prev;
            if (_e418.w > 0.05f) {
                let _e422 = clip;
                let _e424 = clip;
                let _e428 = prev;
                let _e430 = prev;
                let _e435 = params;
                local_4 = ((((_e422.xy / vec2(_e424.w)) - (_e428.xy / vec2(_e430.w))) * _e435.field_uRes.xy) * 0.5f);
            } else {
                let _e441 = clip;
                let _e443 = clip;
                let _e447 = params;
                local_4 = (((_e441.xy / vec2(_e443.w)) * _e447.field_uRes.xy) * 0.03f);
            }
            let _e454 = local_4;
            delta = _e454;
            let _e456 = delta;
            speed = length(_e456);
            let _e459 = vPx;
            let _e460 = params;
            extent = (_e459 * _e460.field_uGlow.x);
            let _e465 = speed;
            if (_e465 > 0.05f) {
                let _e468 = delta;
                let _e469 = speed;
                local_5 = (_e468 / vec2(_e469));
            } else {
                local_5 = vec2<f32>(1f, 0f);
            }
            let _e476 = local_5;
            dir = _e476;
            let _e479 = speed;
            let _e482 = params;
            let _e487 = params;
            trail = (min(95f, ((_e479 * 3.2f) * _e482.field_uMotionScale.x)) * _e487.field_uWarp.x);
            let _e492 = trail;
            let _e493 = trail;
            let _e494 = extent;
            vStarTrail = (_e492 / (_e493 + (_e494 * 2f)));
            let _e499 = dir;
            let _e500 = position_1;
            let _e502 = extent;
            let _e503 = trail;
            let _e508 = trail;
            let _e513 = dir;
            let _e516 = dir;
            let _e519 = position_1;
            let _e522 = extent;
            offset = ((_e499 * ((_e500.x * (_e502 + (_e503 * 0.5f))) - (_e508 * 0.5f))) + ((vec2<f32>(-(_e513.y), _e516.x) * _e519.y) * _e522));
            let _e526 = clip;
            let _e528 = clip;
            let _e530 = offset;
            let _e533 = params;
            let _e537 = clip;
            let _e540 = (_e528.xy + (((_e530 * 2f) / _e533.field_uRes.xy) * _e537.w));
            clip.x = _e540.x;
            clip.y = _e540.y;
            let _e545 = clip;
            gl_Position = _e545;
            return;
        }
    }
    let _e546 = mv;
    let _e548 = mv;
    let _e550 = position_1;
    let _e552 = iA_1;
    let _e555 = k;
    let _e557 = params;
    let _e561 = extentScale;
    let _e563 = (_e548.xy + ((((_e550.xy * _e552.x) * _e555) * _e557.field_uGlow.x) * _e561));
    mv.x = _e563.x;
    mv.y = _e563.y;
    let _e568 = params;
    let _e570 = mv;
    gl_Position = (_e568.field_projectionMatrix * _e570);
    return;
}

fn main_1() {
    drawVertex();
    let _e66 = gl_Position;
    let _e68 = gl_Position;
    gl_Position.z = ((_e66.z + _e68.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) iPos: vec3<f32>, @location(2) iVel: vec3<f32>, @location(3) iA: vec4<f32>, @location(4) iColor: vec3<f32>, @location(5) iState: vec4<f32>, @location(6) iLook: vec4<f32>, @location(7) iPal1_: vec3<f32>, @location(8) iPal2_: vec3<f32>) -> VertexOutput {
    position_1 = position;
    iPos_1 = iPos;
    iVel_1 = iVel;
    iA_1 = iA;
    iColor_1 = iColor;
    iState_1 = iState;
    iLook_1 = iLook;
    iPal1_1 = iPal1_;
    iPal2_1 = iPal2_;
    main_1();
    let _e110 = vStarTrail;
    let _e112 = vP;
    let _e114 = vDir;
    let _e116 = vColor;
    let _e118 = vL;
    let _e120 = vPal1_;
    let _e122 = vPal2_;
    let _e124 = vLook;
    let _e126 = vKind;
    let _e128 = vSeed;
    let _e130 = vPx;
    let _e132 = vFade;
    let _e134 = vBlock;
    let _e136 = vRun;
    let _e138 = vSel;
    let _e140 = vHover;
    let _e142 = vFore;
    let _e144 = vDist;
    let _e146 = gl_Position;
    return VertexOutput(_e110, _e112, _e114, _e116, _e118, _e120, _e122, _e124, _e126, _e128, _e130, _e132, _e134, _e136, _e138, _e140, _e142, _e144, _e146);
}
`,X=`struct Params {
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
`,J=`struct Params {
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
`,Q=`struct Params {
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
`,$=`struct Params {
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

struct VertexOutput {
    @location(0) vP: vec2<f32>,
    @location(1) vCol: vec3<f32>,
    @location(2) vTrail: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
@group(0) @binding(1) 
var tex_uMap: texture_2d<f32>;
@group(0) @binding(2) 
var smp_uMap: sampler;
var<private> position_1: vec3<f32>;
var<private> iStar_1: vec4<f32>;
var<private> iRank_1: f32;
var<private> vP: vec2<f32>;
var<private> vCol: vec3<f32>;
var<private> vTrail: f32;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    var wp: vec4<f32>;
    var mv: vec4<f32>;
    var clip: vec4<f32>;
    var seed: f32;
    var b: f32;
    var lodFade: f32;
    var intensity: f32;
    var hue: vec3<f32> = vec3<f32>(0.68f, 0.8f, 1f);
    var c: vec3<f32>;
    var gold: f32;
    var lensRadial: vec2<f32> = vec2<f32>(1f, 0f);
    var lensStretch: f32 = 1f;
    var hc: vec4<f32>;
    var hz: f32;
    var hclip: vec4<f32>;
    var rel: vec2<f32>;
    var hr: f32;
    var rr: f32;
    var lensWeight: f32;
    var beta: f32;
    var theta: f32;
    var shift: vec2<f32>;
    var extent: f32;
    var curr: vec2<f32>;
    var dir: vec2<f32> = vec2<f32>(1f, 0f);
    var trail: f32 = 0f;
    var prev: vec4<f32>;
    var local: vec2<f32>;
    var delta: vec2<f32>;
    var speed: f32;
    var off: vec2<f32>;
    var tangent: vec2<f32>;

    let _e41 = params;
    let _e43 = iStar_1;
    let _e44 = _e43.xyz;
    wp = (_e41.field_modelMatrix * vec4<f32>(_e44.x, _e44.y, _e44.z, 1f));
    let _e52 = params;
    let _e54 = wp;
    mv = (_e52.field_viewMatrix * _e54);
    let _e57 = params;
    let _e59 = mv;
    clip = (_e57.field_projectionMatrix * _e59);
    let _e62 = position_1;
    vP = _e62.xy;
    vTrail = 0f;
    let _e65 = iStar_1;
    seed = _e65.w;
    let _e68 = seed;
    let _e69 = seed;
    b = (_e68 * _e69);
    let _e74 = params;
    let _e80 = params;
    let _e83 = iRank_1;
    lodFade = (1f - smoothstep(max(0f, (_e74.field_uDenseCutoff.x - 0.045f)), _e80.field_uDenseCutoff.x, _e83));
    let _e89 = b;
    let _e91 = b;
    let _e96 = params;
    let _e101 = params;
    let _e105 = lodFade;
    intensity = ((((0.1f + ((0.58f * _e89) * _e91)) * mix(0.3f, 1f, _e96.field_uStarNear.x)) * _e101.field_uDenseLight.x) * _e105);
    let _e116 = seed;
    let _e122 = intensity;
    vCol = (mix(vec3<f32>(0.7f, 0.82f, 1f), vec3<f32>(1f, 0.84f, 0.65f), vec3(fract((_e116 * 17.31f)))) * _e122);
    let _e124 = params;
    if (_e124.field_uArtGrade.x > 0.5f) {
        {
            let _e134 = params;
            if (_e134.field_uDenseLocal.x < 0.5f) {
                {
                    let _e139 = iStar_1;
                    let _e142 = params;
                    let _e147 = params;
                    let _e153 = iStar_1;
                    let _e156 = params;
                    let _e161 = params;
                    let _e169 = textureSampleLevel(tex_uMap, smp_uMap, vec2<f32>(((_e139.x / (2f * _e142.field_uHalf.x)) + _e147.field_uCentre.x), (1f - ((_e153.z / (2f * _e156.field_uHalf.x)) + _e161.field_uCentre.y))), 0f);
                    c = max((_e169.xyz - vec3(0.025f)), vec3(0f));
                    let _e178 = c;
                    let _e180 = c;
                    let _e182 = c;
                    let _e184 = c;
                    hue = (_e178 / vec3(max(0.08f, max(_e180.x, max(_e182.y, _e184.z)))));
                    let _e194 = iStar_1;
                    let _e197 = params;
                    gold = (1f - smoothstep(0.07f, 0.24f, (length(_e194.xz) / _e197.field_uHalf.x)));
                    let _e204 = hue;
                    let _e209 = gold;
                    hue = mix(_e204, vec3<f32>(1f, 0.6f, 0.23f), vec3((_e209 * 0.85f)));
                }
            }
            let _e214 = hue;
            let _e221 = b;
            let _e226 = intensity;
            vCol = (mix(_e214, vec3<f32>(0.82f, 0.86f, 1f), vec3((0.12f + (0.16f * _e221)))) * _e226);
        }
    }
    let _e228 = clip;
    if (_e228.w < 0.05f) {
        {
            gl_Position = vec4<f32>(2f, 2f, 2f, 1f);
            return;
        }
    }
    let _e238 = params;
    if (_e238.field_uNucleus.x > 0.5f) {
        let _e251 = seed;
        let _e257 = intensity;
        vCol = ((mix(vec3<f32>(0.82f, 0.88f, 1f), vec3<f32>(1f, 0.94f, 0.82f), vec3(fract((_e251 * 11.7f)))) * _e257) * 1.6f);
    }
    let _e267 = params;
    if (_e267.field_uCentreHole.y > 0.001f) {
        {
            let _e273 = params;
            hc = (_e273.field_viewMatrix * vec4<f32>(0f, 0f, 0f, 1f));
            let _e282 = hc;
            hz = -(_e282.z);
            let _e286 = hz;
            let _e287 = params;
            let _e294 = mv;
            let _e297 = hz;
            let _e298 = params;
            if ((_e286 > (_e287.field_uCentreHole.x * 2f)) && (-(_e294.z) > (_e297 + _e298.field_uCentreHole.x))) {
                {
                    let _e305 = params;
                    let _e307 = hc;
                    hclip = (_e305.field_projectionMatrix * _e307);
                    let _e310 = clip;
                    let _e312 = clip;
                    let _e316 = hclip;
                    let _e318 = hclip;
                    let _e323 = params;
                    let _e327 = params;
                    rel = (((_e310.xy / vec2(_e312.w)) - (_e316.xy / vec2(_e318.w))) * vec2<f32>((_e323.field_uRes.x / _e327.field_uRes.y), 1f));
                    let _e336 = params;
                    let _e345 = params.field_projectionMatrix[1][1];
                    let _e347 = hz;
                    hr = ((_e336.field_uCentreHole.x * _e345) / _e347);
                    let _e350 = rel;
                    let _e352 = hr;
                    rr = (length(_e350) / max(_e352, 0.0001f));
                    let _e357 = rr;
                    if (_e357 < 8.5f) {
                        {
                            let _e360 = params;
                            let _e367 = rr;
                            lensWeight = (_e360.field_uCentreHole.y * (1f - smoothstep(5f, 8.5f, _e367)));
                            let _e372 = rr;
                            beta = _e372;
                            let _e375 = beta;
                            let _e376 = beta;
                            let _e377 = beta;
                            theta = (0.5f * (_e375 + sqrt(((_e376 * _e377) + 5f))));
                            let _e385 = rel;
                            lensRadial = normalize((_e385 + vec2<f32>(0.000001f, 0f)));
                            let _e392 = theta;
                            let _e393 = beta;
                            let _e400 = lensWeight;
                            lensStretch = mix(1f, clamp((_e392 / max(_e393, 0.12f)), 1f, 5.5f), _e400);
                            let _e402 = vCol;
                            let _e404 = lensStretch;
                            vCol = (_e402 * mix(1f, sqrt(_e404), 0.42f));
                            let _e409 = rel;
                            let _e415 = hr;
                            let _e417 = theta;
                            let _e418 = beta;
                            let _e421 = lensWeight;
                            shift = (((normalize((_e409 + vec2<f32>(0.000001f, 0f))) * _e415) * (_e417 - _e418)) * _e421);
                            let _e424 = clip;
                            let _e426 = clip;
                            let _e428 = shift;
                            let _e429 = params;
                            let _e433 = params;
                            let _e441 = clip;
                            let _e444 = (_e426.xy + ((_e428 / vec2<f32>((_e429.field_uRes.x / _e433.field_uRes.y), 1f)) * _e441.w));
                            clip.x = _e444.x;
                            clip.y = _e444.y;
                        }
                    }
                }
            }
        }
    }
    let _e451 = b;
    let _e456 = b;
    let _e459 = params;
    let _e463 = params;
    extent = (mix((0.95f + (1.15f * _e451)), (0.84f + (0.92f * _e456)), _e459.field_uArtGrade.x) * clamp((_e463.field_uRes.y / 1600f), 0.8f, 1.3f));
    let _e474 = clip;
    let _e476 = clip;
    curr = (_e474.xy / vec2(_e476.w));
    let _e487 = params;
    if (_e487.field_uWarp.x > 0.001f) {
        {
            let _e492 = params;
            let _e494 = wp;
            prev = (_e492.field_uPrevVP * _e494);
            let _e497 = prev;
            if (_e497.w > 0.05f) {
                let _e501 = curr;
                let _e502 = prev;
                let _e504 = prev;
                let _e509 = params;
                local = (((_e501 - (_e502.xy / vec2(_e504.w))) * _e509.field_uRes.xy) * 0.5f);
            } else {
                let _e515 = curr;
                let _e516 = params;
                local = ((_e515 * _e516.field_uRes.xy) * 0.03f);
            }
            let _e523 = local;
            delta = _e523;
            let _e525 = delta;
            speed = length(_e525);
            let _e528 = speed;
            if (_e528 > 0.05f) {
                let _e531 = delta;
                let _e532 = speed;
                dir = (_e531 / vec2(_e532));
            }
            let _e536 = speed;
            let _e539 = params;
            let _e544 = params;
            trail = (min(75f, ((_e536 * 3.2f) * _e539.field_uMotionScale.x)) * _e544.field_uWarp.x);
        }
    }
    let _e548 = trail;
    let _e549 = trail;
    let _e550 = extent;
    vTrail = (_e548 / (_e549 + (_e550 * 2f)));
    let _e555 = dir;
    let _e556 = position_1;
    let _e558 = extent;
    let _e559 = trail;
    let _e564 = trail;
    let _e569 = dir;
    let _e572 = dir;
    let _e575 = position_1;
    let _e578 = extent;
    off = ((_e555 * ((_e556.x * (_e558 + (_e559 * 0.5f))) - (_e564 * 0.5f))) + ((vec2<f32>(-(_e569.y), _e572.x) * _e575.y) * _e578));
    let _e582 = lensRadial;
    let _e585 = lensRadial;
    tangent = vec2<f32>(-(_e582.y), _e585.x);
    let _e589 = off;
    let _e590 = tangent;
    let _e591 = off;
    let _e592 = tangent;
    let _e595 = lensStretch;
    off = (_e589 + ((_e590 * dot(_e591, _e592)) * (_e595 - 1f)));
    let _e600 = clip;
    let _e602 = clip;
    let _e604 = off;
    let _e607 = params;
    let _e611 = clip;
    let _e614 = (_e602.xy + (((_e604 * 2f) / _e607.field_uRes.xy) * _e611.w));
    clip.x = _e614.x;
    clip.y = _e614.y;
    let _e619 = clip;
    gl_Position = _e619;
    return;
}

fn main_1() {
    drawVertex();
    let _e43 = gl_Position;
    let _e45 = gl_Position;
    gl_Position.z = ((_e43.z + _e45.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) iStar: vec4<f32>, @location(2) iRank: f32) -> VertexOutput {
    position_1 = position;
    iStar_1 = iStar;
    iRank_1 = iRank;
    main_1();
    let _e56 = vP;
    let _e58 = vCol;
    let _e60 = vTrail;
    let _e62 = gl_Position;
    return VertexOutput(_e56, _e58, _e60, _e62);
}
`,ee=`struct Params {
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
`,_e=`struct Params {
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
`,ne=`struct Params {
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
`,te=`struct Params {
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
`,le=`struct Params {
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
`,fe=`struct Params {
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
`,ae=`struct Params {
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

struct FragmentOutput {
    @location(0) result: vec4<f32>,
}

const ROT2_: mat2x2<f32> = mat2x2<f32>(vec2<f32>(0.8f, 0.6f), vec2<f32>(-0.6f, 0.8f));
const ROT3_: mat3x3<f32> = mat3x3<f32>(vec3<f32>(0f, 0.8f, 0.6f), vec3<f32>(-0.8f, 0.36f, -0.48f), vec3<f32>(-0.6f, -0.48f, 0.64f));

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
var<private> vUv_1: vec2<f32>;
var<private> result: vec4<f32>;
var<private> gl_FragCoord_1: vec4<f32>;

fn hash11_(p: f32) -> f32 {
    var p_1: f32;

    p_1 = p;
    let _e89 = p_1;
    p_1 = fract((_e89 * 0.1031f));
    let _e93 = p_1;
    let _e94 = p_1;
    p_1 = (_e93 * (_e94 + 33.33f));
    let _e98 = p_1;
    let _e99 = p_1;
    let _e100 = p_1;
    p_1 = (_e98 * (_e99 + _e100));
    let _e103 = p_1;
    return fract(_e103);
}

fn hash21_(p_2: vec2<f32>) -> f32 {
    var p_3: vec2<f32>;
    var p3_: vec3<f32>;

    p_3 = p_2;
    let _e89 = p_3;
    p3_ = fract((vec3<f32>(_e89.xyx) * 0.1031f));
    let _e96 = p3_;
    let _e97 = p3_;
    let _e98 = p3_;
    p3_ = (_e96 + vec3(dot(_e97, (_e98.yzx + vec3(33.33f)))));
    let _e106 = p3_;
    let _e108 = p3_;
    let _e111 = p3_;
    return fract(((_e106.x + _e108.y) * _e111.z));
}

fn hash31_(p3_1: vec3<f32>) -> f32 {
    var p3_2: vec3<f32>;

    p3_2 = p3_1;
    let _e89 = p3_2;
    p3_2 = fract((_e89 * 0.1031f));
    let _e93 = p3_2;
    let _e94 = p3_2;
    let _e95 = p3_2;
    p3_2 = (_e93 + vec3(dot(_e94, (_e95.zyx + vec3(31.32f)))));
    let _e103 = p3_2;
    let _e105 = p3_2;
    let _e108 = p3_2;
    return fract(((_e103.x + _e105.y) * _e108.z));
}

fn hash33_(p3_3: vec3<f32>) -> vec3<f32> {
    var p3_4: vec3<f32>;

    p3_4 = p3_3;
    let _e89 = p3_4;
    p3_4 = fract((_e89 * vec3<f32>(0.1031f, 0.103f, 0.0973f)));
    let _e96 = p3_4;
    let _e97 = p3_4;
    let _e98 = p3_4;
    p3_4 = (_e96 + vec3(dot(_e97, (_e98.yxz + vec3(33.33f)))));
    let _e106 = p3_4;
    let _e108 = p3_4;
    let _e111 = p3_4;
    return fract(((_e106.xxy + _e108.yxx) * _e111.zyx));
}

fn noise2_(p_4: vec2<f32>) -> f32 {
    var p_5: vec2<f32>;
    var i: vec2<f32>;
    var f: vec2<f32>;

    p_5 = p_4;
    let _e89 = p_5;
    i = floor(_e89);
    let _e92 = p_5;
    f = fract(_e92);
    let _e95 = f;
    let _e96 = f;
    let _e100 = f;
    f = ((_e95 * _e96) * (vec2(3f) - (2f * _e100)));
    let _e105 = i;
    let _e106 = hash21_(_e105);
    let _e107 = i;
    let _e112 = hash21_((_e107 + vec2<f32>(1f, 0f)));
    let _e113 = f;
    let _e116 = i;
    let _e121 = hash21_((_e116 + vec2<f32>(0f, 1f)));
    let _e122 = i;
    let _e127 = hash21_((_e122 + vec2<f32>(1f, 1f)));
    let _e128 = f;
    let _e131 = f;
    return mix(mix(_e106, _e112, _e113.x), mix(_e121, _e127, _e128.x), _e131.y);
}

fn noise3_(p_6: vec3<f32>) -> f32 {
    var p_7: vec3<f32>;
    var i_1: vec3<f32>;
    var f_1: vec3<f32>;

    p_7 = p_6;
    let _e89 = p_7;
    i_1 = floor(_e89);
    let _e92 = p_7;
    f_1 = fract(_e92);
    let _e95 = f_1;
    let _e96 = f_1;
    let _e100 = f_1;
    f_1 = ((_e95 * _e96) * (vec3(3f) - (2f * _e100)));
    let _e105 = i_1;
    let _e106 = hash31_(_e105);
    let _e107 = i_1;
    let _e113 = hash31_((_e107 + vec3<f32>(1f, 0f, 0f)));
    let _e114 = f_1;
    let _e117 = i_1;
    let _e123 = hash31_((_e117 + vec3<f32>(0f, 1f, 0f)));
    let _e124 = i_1;
    let _e130 = hash31_((_e124 + vec3<f32>(1f, 1f, 0f)));
    let _e131 = f_1;
    let _e134 = f_1;
    let _e137 = i_1;
    let _e143 = hash31_((_e137 + vec3<f32>(0f, 0f, 1f)));
    let _e144 = i_1;
    let _e150 = hash31_((_e144 + vec3<f32>(1f, 0f, 1f)));
    let _e151 = f_1;
    let _e154 = i_1;
    let _e160 = hash31_((_e154 + vec3<f32>(0f, 1f, 1f)));
    let _e161 = i_1;
    let _e167 = hash31_((_e161 + vec3<f32>(1f, 1f, 1f)));
    let _e168 = f_1;
    let _e171 = f_1;
    let _e174 = f_1;
    return mix(mix(mix(_e106, _e113, _e114.x), mix(_e123, _e130, _e131.x), _e134.y), mix(mix(_e143, _e150, _e151.x), mix(_e160, _e167, _e168.x), _e171.y), _e174.z);
}

fn fbm2_(p_8: vec2<f32>) -> f32 {
    var p_9: vec2<f32>;
    var a: f32 = 0.5f;
    var s: f32 = 0f;
    var i_2: i32 = 0i;

    p_9 = p_8;
    loop {
        let _e97 = i_2;
        if !((_e97 < 4i)) {
            break;
        }
        {
            let _e104 = s;
            let _e105 = a;
            let _e106 = p_9;
            let _e107 = noise2_(_e106);
            s = (_e104 + (_e105 * _e107));
            let _e110 = p_9;
            p_9 = (((ROT2_ * _e110) * 2.03f) + vec2<f32>(13.1f, 7.7f));
            let _e118 = a;
            a = (_e118 * 0.5f);
        }
        continuing {
            let _e101 = i_2;
            i_2 = (_e101 + 1i);
        }
    }
    let _e121 = s;
    return _e121;
}

fn fbm3_(p_10: vec3<f32>) -> f32 {
    var p_11: vec3<f32>;
    var a_1: f32 = 0.5f;
    var s_1: f32 = 0f;
    var i_3: i32 = 0i;

    p_11 = p_10;
    loop {
        let _e97 = i_3;
        if !((_e97 < 5i)) {
            break;
        }
        {
            let _e104 = s_1;
            let _e105 = a_1;
            let _e106 = p_11;
            let _e107 = noise3_(_e106);
            s_1 = (_e104 + (_e105 * _e107));
            let _e110 = p_11;
            p_11 = (((ROT3_ * _e110) * 2.02f) + vec3<f32>(13.1f, 7.7f, 3.3f));
            let _e119 = a_1;
            a_1 = (_e119 * 0.5f);
        }
        continuing {
            let _e101 = i_3;
            i_3 = (_e101 + 1i);
        }
    }
    let _e122 = s_1;
    return _e122;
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
    let _e95 = rd_1;
    let _e97 = scale_1;
    let _e99 = scale_1;
    q = (((ROT3_ * _e95) * _e97) + vec3((_e99 * 0.37f)));
    let _e105 = q;
    id = floor(_e105);
    let _e108 = q;
    f_2 = (fract(_e108) - vec3(0.5f));
    let _e114 = id;
    let _e115 = hash33_(_e114);
    h = _e115;
    let _e117 = f_2;
    let _e118 = id;
    let _e122 = hash33_((_e118 + vec3(17f)));
    d = length((_e117 - ((_e122 - vec3(0.5f)) * 0.8f)));
    let _e135 = h;
    let _e139 = d;
    let _e143 = density_1;
    let _e145 = h;
    return ((1f - smoothstep(0f, (0.09f * (0.4f + _e135.y)), _e139)) * step((1f - _e143), _e145.x));
}

fn starLayer(rd_2: vec3<f32>, scale_2: f32, density_2: f32) -> f32 {
    var rd_3: vec3<f32>;
    var scale_3: f32;
    var density_3: f32;
    var b: f32;

    rd_3 = rd_2;
    scale_3 = scale_2;
    density_3 = density_2;
    let _e95 = rd_3;
    let _e97 = scale_3;
    let _e99 = scale_3;
    let _e108 = hash31_((floor((((ROT3_ * _e95) * _e97) + vec3((_e99 * 0.37f)))) + vec3(3f)));
    b = _e108;
    let _e110 = rd_3;
    let _e111 = scale_3;
    let _e112 = density_3;
    let _e113 = specks(_e110, _e111, _e112);
    let _e115 = b;
    let _e116 = b;
    let _e124 = params;
    let _e128 = b;
    let _e133 = b;
    return ((_e113 * (0.3f + ((_e115 * _e116) * 1.5f))) * (0.75f + (0.25f * sin(((_e124.field_uTime.x * (1f + (_e128 * 3f))) + (_e133 * 40f))))));
}

fn galaxyAir(rd_4: vec3<f32>) -> vec3<f32> {
    var rd_5: vec3<f32>;
    var h_1: f32;
    var a_2: f32;
    var cs: f32;
    var sn: f32;
    var ro: vec3<f32>;
    var ray: vec3<f32>;
    var t0_: f32 = 0f;
    var t1_: f32 = 2.2f;
    var lo: f32;
    var hi: f32;
    var light: vec3<f32> = vec3(0f);
    var i_4: i32 = 0i;
    var p_12: vec3<f32>;
    var st: vec2<f32>;
    var c: vec3<f32>;
    var gold: f32;

    rd_5 = rd_4;
    let _e92 = params;
    h_1 = max(1f, _e92.field_uArtHalf.x);
    let _e97 = params;
    a_2 = _e97.field_uArtAngle.x;
    let _e101 = a_2;
    cs = cos(_e101);
    let _e104 = a_2;
    sn = sin(_e104);
    let _e107 = params;
    let _e110 = h_1;
    ro = (_e107.field_uCam.xyz / vec3(_e110));
    let _e114 = ro;
    let _e116 = cs;
    let _e117 = sn;
    let _e119 = sn;
    let _e120 = cs;
    let _e124 = ro;
    let _e126 = (mat2x2<f32>(vec2<f32>(_e116, -(_e117)), vec2<f32>(_e119, _e120)) * _e124.xz);
    ro.x = _e126.x;
    ro.z = _e126.y;
    let _e131 = rd_5;
    ray = _e131;
    let _e133 = ray;
    let _e135 = cs;
    let _e136 = sn;
    let _e138 = sn;
    let _e139 = cs;
    let _e143 = ray;
    let _e145 = (mat2x2<f32>(vec2<f32>(_e135, -(_e136)), vec2<f32>(_e138, _e139)) * _e143.xz);
    ray.x = _e145.x;
    ray.z = _e145.y;
    let _e154 = ray;
    if (abs(_e154.y) > 0.0001f) {
        {
            let _e161 = ro;
            let _e164 = ray;
            lo = ((-0.11f - _e161.y) / _e164.y);
            let _e169 = ro;
            let _e172 = ray;
            hi = ((0.11f - _e169.y) / _e172.y);
            let _e177 = lo;
            let _e178 = hi;
            t0_ = max(0f, min(_e177, _e178));
            let _e182 = lo;
            let _e183 = hi;
            t1_ = min(2.2f, max(_e182, _e183));
        }
    } else {
        let _e186 = ro;
        if (abs(_e186.y) > 0.11f) {
            return vec3(0f);
        }
    }
    let _e193 = t1_;
    let _e194 = t0_;
    if (_e193 <= _e194) {
        return vec3(0f);
    }
    loop {
        let _e203 = i_4;
        if !((_e203 < 4i)) {
            break;
        }
        {
            let _e210 = ro;
            let _e211 = ray;
            let _e212 = t0_;
            let _e213 = t1_;
            let _e214 = i_4;
            p_12 = (_e210 + (_e211 * mix(_e212, _e213, ((f32(_e214) + 0.5f) / 4f))));
            let _e224 = p_12;
            let _e228 = params;
            let _e234 = p_12;
            let _e238 = params;
            st = vec2<f32>(((_e224.x * 0.5f) + _e228.field_uArtCentre.x), (1f - ((_e234.z * 0.5f) + _e238.field_uArtCentre.y)));
            let _e246 = p_12;
            let _e251 = st;
            let _e253 = st;
            let _e257 = st;
            let _e261 = st;
            if ((length(_e246.xz) < 0.98f) && (min(min(_e251.x, _e253.y), min((1f - _e257.x), (1f - _e261.y))) > 0f)) {
                {
                    let _e269 = st;
                    let _e271 = textureSampleLevel(tex_uArtMap, smp_uArtMap, _e269, 5f);
                    c = max((_e271.xyz - vec3(0.075f)), vec3(0f));
                    let _e283 = p_12;
                    gold = (1f - smoothstep(0.07f, 0.32f, length(_e283.xz)));
                    let _e289 = c;
                    let _e295 = c;
                    let _e302 = gold;
                    c = mix((_e289 * vec3<f32>(0.66f, 0.57f, 0.9f)), (_e295.x * vec3<f32>(1f, 0.51f, 0.15f)), vec3((_e302 * 0.7f)));
                    let _e307 = light;
                    let _e308 = c;
                    let _e311 = p_12;
                    light = (_e307 + (_e308 * max(0f, (1f - (abs(_e311.y) / 0.11f)))));
                }
            }
        }
        continuing {
            let _e207 = i_4;
            i_4 = (_e207 + 1i);
        }
    }
    let _e320 = light;
    let _e322 = t1_;
    let _e323 = t0_;
    return (_e320 * min(0.12f, ((_e322 - _e323) * 0.2f)));
}

fn worldBackground(rd_6: vec3<f32>, uv: vec2<f32>, warp: f32) -> vec3<f32> {
    var rd_7: vec3<f32>;
    var uv_1: vec2<f32>;
    var warp_1: f32;
    var col: vec3<f32>;
    var n: f32;
    var n2_: f32;
    var band: f32;
    var st_1: f32;
    var tint: vec3<f32>;
    var a_3: f32;
    var r: f32;
    var N: f32 = 240f;
    var ai: f32;
    var h_2: f32;
    var h2_: f32;
    var ang: f32;
    var seg: f32;
    var len: f32;
    var streak: f32;

    rd_7 = rd_6;
    uv_1 = uv;
    warp_1 = warp;
    let _e95 = params;
    col = _e95.field_uBgA.xyz;
    let _e99 = rd_7;
    let _e103 = params;
    let _e111 = fbm3_(((_e99 * 1.7f) + vec3<f32>(0f, (_e103.field_uTime.x * 0.004f), 0f)));
    n = _e111;
    let _e113 = rd_7;
    let _e119 = fbm3_(((_e113 * 3.1f) + vec3(11f)));
    n2_ = _e119;
    let _e121 = rd_7;
    band = exp(-(pow((dot(_e121, vec3<f32>(0.24000767f, 0.9600307f, 0.14400461f)) * 2.6f), 2f)));
    let _e139 = col;
    let _e140 = params;
    let _e143 = n;
    let _e151 = band;
    col = (_e139 + (((_e140.field_uBgB.xyz * pow(_e143, 2.6f)) * 0.35f) * (0.5f + (0.3f * _e151))));
    let _e156 = col;
    let _e157 = params;
    let _e160 = n2_;
    let _e168 = band;
    col = (_e156 + (((_e157.field_uBgC.xyz * pow(_e160, 3f)) * 0.25f) * (0.4f + (0.3f * _e168))));
    let _e173 = rd_7;
    let _e176 = starLayer(_e173, 70f, 0.22f);
    let _e177 = rd_7;
    let _e180 = starLayer(_e177, 140f, 0.2f);
    let _e184 = rd_7;
    let _e187 = starLayer(_e184, 260f, 0.25f);
    st_1 = ((_e176 + (_e180 * 0.7f)) + (_e187 * 0.45f));
    let _e200 = rd_7;
    let _e204 = hash31_(floor((_e200 * 70f)));
    tint = mix(vec3<f32>(0.75f, 0.85f, 1f), vec3<f32>(1f, 0.88f, 0.72f), vec3(_e204));
    let _e208 = col;
    let _e209 = st_1;
    let _e210 = tint;
    let _e213 = warp_1;
    let _e216 = params;
    col = (_e208 + ((_e209 * _e210) * (1f - (_e213 * mix(0.75f, 0.25f, _e216.field_uStarStyle.x)))));
    let _e224 = warp_1;
    if (_e224 > 0.001f) {
        {
            let _e227 = uv_1;
            let _e229 = uv_1;
            a_3 = ((atan2(_e227.y, _e229.x) / 6.28318f) + 0.5f);
            let _e237 = uv_1;
            r = length(_e237);
            let _e242 = a_3;
            let _e243 = N;
            ai = floor((_e242 * _e243));
            let _e247 = ai;
            let _e250 = hash11_((_e247 + 3f));
            h_2 = _e250;
            let _e252 = ai;
            let _e257 = hash11_(((_e252 * 1.7f) + 9f));
            h2_ = _e257;
            let _e259 = a_3;
            let _e260 = N;
            ang = (abs((fract((_e259 * _e260)) - 0.5f)) * 2f);
            let _e269 = r;
            let _e274 = h2_;
            let _e277 = params;
            let _e281 = h_2;
            let _e287 = h_2;
            seg = fract((((log((_e269 + 0.02f)) * (0.8f + _e274)) - (_e277.field_uTime.x * (1.4f + (_e281 * 1.6f)))) + (_e287 * 9f)));
            let _e295 = warp_1;
            len = mix(0.04f, 0.6f, _e295);
            let _e300 = seg;
            let _e304 = len;
            let _e305 = seg;
            let _e312 = ang;
            let _e317 = h2_;
            let _e318 = warp_1;
            streak = (((smoothstep(0f, 0.02f, _e300) * (1f - smoothstep(0f, _e304, _e305))) * (1f - smoothstep(0.2f, 1f, _e312))) * step(0.45f, (_e317 + (_e318 * 0.3f))));
            let _e325 = col;
            let _e326 = streak;
            let _e327 = warp_1;
            let _e331 = r;
            let _e340 = h_2;
            let _e346 = params;
            col = (_e325 + ((((_e326 * _e327) * smoothstep(0.03f, 0.4f, _e331)) * mix(vec3<f32>(0.6f, 0.75f, 1f), vec3(1f), vec3(_e340))) * mix(1.7f, 0.28f, _e346.field_uStarStyle.x)));
            let _e352 = col;
            let _e353 = params;
            let _e356 = warp_1;
            let _e360 = r;
            col = (_e352 + (((_e353.field_uBgC.xyz * _e356) * 0.3f) * exp((-(_e360) * 2.5f))));
        }
    }
    let _e367 = params;
    let _e372 = params;
    if ((_e367.field_uArtGrade.x > 0.5f) && (_e372.field_uArtGas.x > 0.001f)) {
        let _e378 = col;
        let _e379 = rd_7;
        let _e380 = galaxyAir(_e379);
        let _e381 = params;
        col = (_e378 + (_e380 * _e381.field_uArtGas.x));
    }
    let _e386 = col;
    return _e386;
}

fn gasUV(p_13: vec3<f32>) -> vec2<f32> {
    var p_14: vec3<f32>;
    var n_1: vec3<f32>;
    var az: f32;
    var el: f32;

    p_14 = p_13;
    let _e91 = p_14;
    let _e92 = params;
    n_1 = normalize((_e91 - _e92.field_uVolC.xyz));
    let _e98 = n_1;
    let _e100 = n_1;
    az = ((atan2(_e98.z, _e100.x) / 6.28318f) + 0.5f);
    let _e108 = n_1;
    el = (asin(clamp(_e108.y, -1f, 1f)) / 3.14159f);
    let _e119 = az;
    let _e122 = params;
    let _e129 = el;
    let _e132 = params;
    return vec2<f32>((0.5f + ((_e119 - 0.5f) / _e122.field_uNebSpan.x)), (0.5f - ((_e129 * 1.03f) / _e132.field_uNebSpan.y)));
}

fn gasAt(p_15: vec3<f32>) -> vec4<f32> {
    var p_16: vec3<f32>;
    var q_1: vec3<f32>;
    var d_1: f32;
    var w: f32;
    var n_2: vec3<f32>;
    var az_1: f32;
    var el_1: f32;
    var pu: vec2<f32>;
    var e2_: vec2<f32>;
    var edge: f32;
    var S: f32;
    var f_3: f32;
    var k0_: f32;
    var k1_: f32;
    var fk: f32;
    var inTile: vec2<f32>;
    var t0_1: vec2<f32>;
    var t1_1: vec2<f32>;
    var sz: vec2<f32>;
    var a0_: vec2<f32>;
    var a1_: vec2<f32>;
    var dy: vec2<f32>;
    var glow: vec3<f32>;
    var dust: f32;

    p_16 = p_15;
    let _e91 = p_16;
    let _e92 = params;
    q_1 = (_e91 - _e92.field_uVolC.xyz);
    let _e97 = q_1;
    d_1 = length(_e97);
    let _e100 = d_1;
    let _e101 = params;
    let _e106 = params;
    let _e110 = params;
    w = ((_e100 - _e101.field_uVolR.x) / (_e106.field_uVolR.y - _e110.field_uVolR.x));
    let _e117 = w;
    let _e120 = w;
    if ((_e117 <= 0f) || (_e120 >= 1f)) {
        return vec4(0f);
    }
    let _e126 = q_1;
    let _e127 = d_1;
    n_2 = (_e126 / vec3(_e127));
    let _e131 = n_2;
    let _e133 = n_2;
    az_1 = ((atan2(_e131.z, _e133.x) / 6.28318f) + 0.5f);
    let _e141 = n_2;
    el_1 = (asin(clamp(_e141.y, -1f, 1f)) / 3.14159f);
    let _e152 = az_1;
    let _e155 = params;
    let _e162 = el_1;
    let _e165 = params;
    pu = vec2<f32>((0.5f + ((_e152 - 0.5f) / _e155.field_uNebSpan.x)), (0.5f - ((_e162 * 1.03f) / _e165.field_uNebSpan.y)));
    let _e173 = pu;
    let _e175 = pu;
    e2_ = min(_e173, (vec2(1f) - _e175));
    let _e180 = e2_;
    let _e182 = e2_;
    let _e187 = az_1;
    if ((min(_e180.x, _e182.y) <= 0f) || (abs((_e187 - 0.5f)) > 0.25f)) {
        return vec4(0f);
    }
    let _e198 = e2_;
    let _e200 = e2_;
    let _e206 = w;
    let _e208 = w;
    edge = (smoothstep(0f, 0.08f, min(_e198.x, _e200.y)) * smoothstep(0f, 0.12f, min(_e206, (1f - _e208))));
    let _e214 = params;
    let _e218 = params;
    S = (_e214.field_uVolP.x * _e218.field_uVolP.y);
    let _e224 = w;
    let _e225 = S;
    let _e230 = S;
    f_3 = clamp(((_e224 * _e225) - 0.5f), 0f, (_e230 - 1f));
    let _e235 = f_3;
    k0_ = floor(_e235);
    let _e238 = k0_;
    let _e241 = S;
    k1_ = min((_e238 + 1f), (_e241 - 1f));
    let _e246 = f_3;
    let _e247 = k0_;
    fk = (_e246 - _e247);
    let _e250 = pu;
    let _e251 = params;
    let _e258 = params;
    let _e266 = params;
    inTile = (clamp((_e250 * _e251.field_uVolP.z), vec2(0.5f), vec2((_e258.field_uVolP.z - 0.5f))) / vec2(_e266.field_uVolP.z));
    let _e273 = k0_;
    let _e274 = params;
    let _e282 = k0_;
    let _e283 = params;
    t0_1 = vec2<f32>((_e273 - (floor((_e273 / _e274.field_uVolP.x)) * _e274.field_uVolP.x)), floor((_e282 / _e283.field_uVolP.x)));
    let _e291 = k1_;
    let _e292 = params;
    let _e300 = k1_;
    let _e301 = params;
    t1_1 = vec2<f32>((_e291 - (floor((_e291 / _e292.field_uVolP.x)) * _e292.field_uVolP.x)), floor((_e300 / _e301.field_uVolP.x)));
    let _e309 = params;
    let _e313 = params;
    sz = vec2<f32>(_e309.field_uVolP.x, ((_e313.field_uVolP.y * 2f) + 1f));
    let _e323 = t0_1;
    let _e324 = inTile;
    let _e326 = sz;
    a0_ = ((_e323 + _e324) / _e326);
    let _e329 = t1_1;
    let _e330 = inTile;
    let _e332 = sz;
    a1_ = ((_e329 + _e330) / _e332);
    let _e336 = params;
    let _e340 = sz;
    dy = vec2<f32>(0f, (_e336.field_uVolP.y / _e340.y));
    let _e345 = a0_;
    let _e348 = a0_;
    let _e353 = textureSampleLevel(tex_uVol, smp_uVol, vec2<f32>(_e345.x, (1f - _e348.y)), 0f);
    let _e355 = a1_;
    let _e358 = a1_;
    let _e363 = textureSampleLevel(tex_uVol, smp_uVol, vec2<f32>(_e355.x, (1f - _e358.y)), 0f);
    let _e365 = fk;
    glow = mix(_e353.xyz, _e363.xyz, vec3(_e365));
    let _e369 = a0_;
    let _e372 = a0_;
    let _e375 = dy;
    let _e380 = textureSampleLevel(tex_uVol, smp_uVol, vec2<f32>(_e369.x, ((1f - _e372.y) - _e375.y)), 0f);
    let _e382 = a1_;
    let _e385 = a1_;
    let _e388 = dy;
    let _e393 = textureSampleLevel(tex_uVol, smp_uVol, vec2<f32>(_e382.x, ((1f - _e385.y) - _e388.y)), 0f);
    let _e395 = fk;
    dust = mix(_e380.x, _e393.x, _e395);
    let _e398 = glow;
    let _e399 = params;
    let _e403 = (_e398 * _e399.field_uVolS.y);
    let _e404 = dust;
    let _e405 = dust;
    let _e407 = params;
    let _e416 = edge;
    return (vec4<f32>(_e403.x, _e403.y, _e403.z, ((_e404 * _e405) * _e407.field_uVolS.x)) * _e416);
}

fn farUV(rd_8: vec3<f32>, dir: vec3<f32>, size: vec2<f32>) -> vec3<f32> {
    var rd_9: vec3<f32>;
    var dir_1: vec3<f32>;
    var size_1: vec2<f32>;
    var fd: f32;
    var local: vec3<f32>;
    var fr: vec3<f32>;
    var fu: vec3<f32>;
    var fp: vec2<f32>;
    var fe: vec2<f32>;
    var local_1: f32;

    rd_9 = rd_8;
    dir_1 = dir;
    size_1 = size;
    let _e95 = rd_9;
    let _e96 = dir_1;
    fd = dot(_e95, _e96);
    let _e99 = fd;
    if (_e99 <= 0f) {
        return vec3(0f);
    }
    let _e104 = dir_1;
    let _e105 = dir_1;
    if (abs(_e105.y) > 0.99f) {
        local = vec3<f32>(1f, 0f, 0f);
    } else {
        local = vec3<f32>(0f, 1f, 0f);
    }
    let _e119 = local;
    fr = normalize(cross(_e104, _e119));
    let _e123 = fr;
    let _e124 = dir_1;
    fu = cross(_e123, _e124);
    let _e127 = rd_9;
    let _e128 = fr;
    let _e130 = rd_9;
    let _e131 = fu;
    let _e134 = fd;
    let _e137 = size_1;
    fp = (((vec2<f32>(dot(_e127, _e128), dot(_e130, _e131)) / vec2(_e134)) / _e137) + vec2(0.5f));
    let _e143 = fp;
    let _e145 = fp;
    fe = min(_e143, (vec2(1f) - _e145));
    let _e150 = fp;
    let _e151 = fe;
    let _e153 = fe;
    if (min(_e151.x, _e153.y) > 0f) {
        let _e160 = fe;
        let _e162 = fe;
        local_1 = smoothstep(0f, 0.25f, min(_e160.x, _e162.y));
    } else {
        local_1 = 0f;
    }
    let _e168 = local_1;
    return vec3<f32>(_e150.x, _e150.y, _e168);
}

fn main_1() {
    var uv_2: vec2<f32>;
    var rd_10: vec3<f32>;
    var toCentre: vec3<f32>;
    var tC: f32;
    var off: vec3<f32>;
    var r_1: f32;
    var bend: f32;
    var hb: f32 = 99f;
    var tHole: f32 = 1000000000f;
    var hp: vec2<f32> = vec2(0f);
    var rd0_: vec3<f32>;
    var toH: vec3<f32>;
    var tH: f32;
    var dv: vec3<f32>;
    var dl: f32;
    var local_2: f32;
    var bend_1: f32;
    var c_1: vec3<f32>;
    var sky: vec3<f32>;
    var az_2: f32;
    var el_2: f32;
    var full: bool;
    var nuv: vec2<f32>;
    var local_3: f32;
    var u1_: f32;
    var local_4: f32;
    var seam: f32;
    var v1_: f32;
    var neb: vec3<f32>;
    var local_5: f32;
    var local_6: f32;
    var vuv: vec2<f32>;
    var local_7: f32;
    var u2_: f32;
    var local_8: f32;
    var seam2_: f32;
    var v2_: f32;
    var veil: vec3<f32>;
    var inside: f32 = 1f;
    var e: vec2<f32>;
    var ro_1: vec3<f32>;
    var b_1: f32;
    var cc: f32;
    var h_3: f32;
    var col_1: vec3<f32> = vec3(0f);
    var T: f32 = 1f;
    var tW: f32 = 0f;
    var sW: f32 = 0f;
    var t0_2: f32;
    var t1_2: f32;
    var hi_1: f32;
    var pe: vec2<f32>;
    var pn: vec2<f32>;
    var lo_1: vec2<f32>;
    var hi2_: vec2<f32>;
    var hits: bool;
    var N_1: i32 = 48i;
    var dt: f32;
    var dw: f32;
    var j: f32 = 0.5f;
    var i_5: i32 = 0i;
    var t: f32;
    var g: vec4<f32>;
    var a_4: f32;
    var wt: f32;
    var tm: f32;
    var pm: vec3<f32>;
    var pu_1: vec2<f32>;
    var duv: vec2<f32>;
    var bt: vec2<f32>;
    var base: vec3<f32>;
    var lod0_: f32;
    var mag: f32;
    var ratio: vec3<f32>;
    var fa: vec3<f32>;
    var fb: vec3<f32>;
    var z: f32;
    var sw: f32;
    var cs_1: f32;
    var sn_1: f32;
    var q_2: vec2<f32>;
    var fuv: vec2<f32>;
    var fe_1: vec2<f32>;
    var other: vec3<f32>;
    var sp: vec2<f32>;
    var arm: f32;
    var edge_1: f32;
    var R: f32;
    var Rm: f32;
    var ax: vec3<f32>;
    var local_9: vec3<f32>;
    var e1_: vec3<f32>;
    var e2_1: vec3<f32>;
    var oc: vec3<f32>;
    var o: vec3<f32>;
    var rdA: vec3<f32>;
    var bq: f32;
    var dq: f32;
    var t0_3: f32;
    var t1_3: f32;
    var dt_1: f32;
    var fp_1: f32 = 0f;
    var tp: f32;
    var grid: vec3<f32> = vec3(0f);
    var i_6: i32 = 0i;
    var t_1: f32;
    var p_17: vec3<f32>;
    var rho: f32;
    var f_4: f32;
    var th: f32;
    var h_4: vec3<f32>;
    var hr: f32;
    var px: f32;
    var local_10: f32;
    var rr: f32;
    var local_11: f32;
    var ring: f32;
    var spoke: f32;
    var line: f32;
    var local_12: f32;
    var fade: f32;

    let _e89 = vUv_1;
    let _e90 = params;
    let _e94 = params;
    uv_2 = (_e89 * vec2<f32>((_e90.field_uRes.x / _e94.field_uRes.y), 1f));
    let _e103 = params;
    let _e106 = params;
    let _e109 = uv_2;
    let _e112 = params;
    let _e115 = uv_2;
    let _e119 = params;
    rd_10 = normalize((_e103.field_uFwd.xyz + (((_e106.field_uRight.xyz * _e109.x) + (_e112.field_uUp.xyz * _e115.y)) * _e119.field_uTan.x)));
    let _e126 = params;
    if (_e126.field_uCentreHole.y > 0.001f) {
        {
            let _e132 = params;
            toCentre = -(_e132.field_uCam.xyz);
            let _e137 = toCentre;
            let _e138 = rd_10;
            tC = dot(_e137, _e138);
            let _e141 = tC;
            let _e142 = params;
            if (_e141 > (_e142.field_uCentreHole.x * 2f)) {
                {
                    let _e149 = rd_10;
                    let _e150 = tC;
                    let _e152 = toCentre;
                    off = ((_e149 * _e150) - _e152);
                    let _e155 = off;
                    let _e157 = params;
                    r_1 = (length(_e155) / _e157.field_uCentreHole.x);
                    let _e163 = r_1;
                    let _e166 = r_1;
                    if ((_e163 > 0.85f) && (_e166 < 8.5f)) {
                        {
                            let _e170 = params;
                            let _e176 = r_1;
                            let _e183 = r_1;
                            bend = (((_e170.field_uCentreHole.y * 1.8f) / max(_e176, 0.85f)) * (1f - smoothstep(4.5f, 8.5f, _e183)));
                            let _e188 = rd_10;
                            let _e189 = off;
                            let _e190 = off;
                            let _e196 = bend;
                            let _e198 = params;
                            let _e203 = tC;
                            rd_10 = normalize((_e188 - ((((_e189 / vec3(max(length(_e190), 0.0001f))) * _e196) * _e198.field_uCentreHole.x) / vec3(_e203))));
                        }
                    }
                }
            }
        }
    }
    let _e215 = rd_10;
    rd0_ = _e215;
    let _e217 = params;
    if (_e217.field_uHoleR.y > 0.002f) {
        {
            let _e223 = params;
            let _e226 = params;
            toH = (_e223.field_uHole.xyz - _e226.field_uCam.xyz);
            let _e231 = toH;
            let _e232 = rd_10;
            tH = dot(_e231, _e232);
            let _e235 = tH;
            let _e236 = params;
            if (_e235 > (_e236.field_uHoleR.x * 0.5f)) {
                {
                    let _e243 = tH;
                    tHole = _e243;
                    let _e244 = rd_10;
                    let _e245 = tH;
                    let _e247 = toH;
                    dv = ((_e244 * _e245) - _e247);
                    let _e250 = dv;
                    dl = max(length(_e250), 0.0001f);
                    let _e255 = dl;
                    let _e256 = params;
                    hb = (_e255 / _e256.field_uHoleR.x);
                    let _e261 = dv;
                    let _e262 = params;
                    let _e266 = dv;
                    let _e267 = params;
                    let _e272 = params;
                    hp = (vec2<f32>(dot(_e261, _e262.field_uRight.xyz), dot(_e266, _e267.field_uUp.xyz)) / vec2(_e272.field_uHoleR.x));
                    let _e278 = hb;
                    if (_e278 > 1f) {
                        let _e282 = hb;
                        local_2 = (1.6f / _e282);
                    } else {
                        let _e286 = hb;
                        local_2 = ((3.2f * (1f - _e286)) + 1.6f);
                    }
                    let _e292 = local_2;
                    bend_1 = _e292;
                    let _e294 = rd_10;
                    let _e295 = dv;
                    let _e296 = dl;
                    let _e299 = params;
                    let _e304 = bend_1;
                    let _e306 = params;
                    let _e311 = tH;
                    rd_10 = normalize((_e294 - (((((_e295 / vec3(_e296)) * _e299.field_uHoleR.y) * _e304) * _e306.field_uHoleR.x) / vec3(_e311))));
                }
            }
        }
    }
    let _e316 = rd_10;
    let _e317 = uv_2;
    let _e318 = params;
    let _e321 = worldBackground(_e316, _e317, _e318.field_uWarp.x);
    c_1 = _e321;
    let _e323 = c_1;
    sky = _e323;
    let _e325 = params;
    if (_e325.field_uNebK.x > 0.002f) {
        {
            let _e330 = rd_10;
            let _e332 = rd_10;
            az_2 = ((atan2(_e330.z, _e332.x) / 6.28318f) + 0.5f);
            let _e340 = rd_10;
            el_2 = (asin(clamp(_e340.y, -1f, 1f)) / 3.14159f);
            let _e350 = params;
            full = (_e350.field_uNebSpan.x > 0.999f);
            let _e358 = az_2;
            let _e361 = params;
            let _e368 = el_2;
            let _e371 = params;
            let _e378 = params;
            nuv = (vec2<f32>((0.5f + ((_e358 - 0.5f) / _e361.field_uNebSpan.x)), (0.5f + ((_e368 * 1.03f) / _e371.field_uNebSpan.y))) + _e378.field_uNebOff.xy);
            let _e383 = full;
            if _e383 {
                let _e384 = nuv;
                local_3 = fract(_e384.x);
            } else {
                let _e387 = nuv;
                local_3 = _e387.x;
            }
            let _e390 = local_3;
            u1_ = _e390;
            let _e392 = full;
            if _e392 {
                let _e395 = u1_;
                local_4 = smoothstep(0.9f, 1f, _e395);
            } else {
                local_4 = 0f;
            }
            let _e399 = local_4;
            seam = _e399;
            let _e401 = nuv;
            v1_ = clamp(_e401.y, 0.002f, 0.998f);
            let _e407 = u1_;
            let _e411 = v1_;
            let _e413 = textureSample(tex_uNeb, smp_uNeb, vec2<f32>(clamp(_e407, 0f, 1f), _e411));
            let _e416 = u1_;
            let _e418 = v1_;
            let _e420 = textureSample(tex_uNeb, smp_uNeb, vec2<f32>((1f - _e416), _e418));
            let _e422 = seam;
            neb = mix(_e413.xyz, _e420.xyz, vec3(_e422));
            let _e427 = az_2;
            let _e430 = params;
            let _e435 = full;
            if _e435 {
                local_5 = 1f;
            } else {
                local_5 = 0.85f;
            }
            let _e439 = local_5;
            let _e442 = full;
            if _e442 {
                local_6 = 0.31f;
            } else {
                local_6 = 0f;
            }
            let _e446 = local_6;
            let _e449 = el_2;
            let _e452 = params;
            let _e459 = params;
            vuv = (vec2<f32>(((0.5f + (((_e427 - 0.5f) / _e430.field_uNebSpan.x) * _e439)) + _e446), (0.5f + ((_e449 * 0.8f) / _e452.field_uNebSpan.y))) + (_e459.field_uNebOff.xy * 3.5f));
            let _e466 = full;
            if _e466 {
                let _e467 = vuv;
                local_7 = fract(_e467.x);
            } else {
                let _e470 = vuv;
                local_7 = _e470.x;
            }
            let _e473 = local_7;
            u2_ = _e473;
            let _e475 = full;
            if _e475 {
                let _e478 = u2_;
                local_8 = smoothstep(0.9f, 1f, _e478);
            } else {
                local_8 = 0f;
            }
            let _e482 = local_8;
            seam2_ = _e482;
            let _e484 = vuv;
            v2_ = clamp(_e484.y, 0.002f, 0.998f);
            let _e490 = u2_;
            let _e494 = v2_;
            let _e497 = textureSampleBias(tex_uNeb, smp_uNeb, vec2<f32>(clamp(_e490, 0f, 1f), _e494), 2.5f);
            let _e500 = u2_;
            let _e502 = v2_;
            let _e505 = textureSampleBias(tex_uNeb, smp_uNeb, vec2<f32>((1f - _e500), _e502), 2.5f);
            let _e507 = seam2_;
            veil = mix(_e497.xyz, _e505.xyz, vec3(_e507));
            let _e511 = neb;
            let _e512 = veil;
            let _e515 = veil;
            neb = (_e511 + ((_e512 * smoothstep(0.35f, 0.8f, dot(_e515, vec3(0.33f)))) * 0.22f));
            let _e526 = full;
            if _e526 {
                let _e527 = neb;
                let _e532 = el_2;
                neb = (_e527 * (1f - (0.75f * smoothstep(0.38f, 0.5f, abs(_e532)))));
            } else {
                {
                    let _e538 = nuv;
                    let _e540 = nuv;
                    e = min(_e538, (vec2(1f) - _e540));
                    let _e547 = e;
                    let _e549 = e;
                    let _e554 = az_2;
                    inside = (smoothstep(0f, 0.07f, min(_e547.x, _e549.y)) * step(0f, cos(((_e554 - 0.5f) * 6.28318f))));
                }
            }
            let _e562 = c_1;
            let _e563 = neb;
            let _e564 = c_1;
            let _e568 = params;
            let _e571 = inside;
            let _e574 = params;
            c_1 = mix(_e562, (_e563 + (_e564 * 0.25f)), vec3(((_e568.field_uNebK.x * _e571) * (1f - (_e574.field_uWarp.x * 0.6f)))));
            let _e583 = params;
            if (_e583.field_uVolK.x > 0.002f) {
                {
                    let _e588 = params;
                    let _e591 = params;
                    ro_1 = (_e588.field_uCam.xyz - _e591.field_uVolC.xyz);
                    let _e596 = ro_1;
                    let _e597 = rd_10;
                    b_1 = dot(_e596, _e597);
                    let _e600 = ro_1;
                    let _e601 = ro_1;
                    let _e603 = params;
                    let _e607 = params;
                    cc = (dot(_e600, _e601) - (_e603.field_uVolR.y * _e607.field_uVolR.y));
                    let _e614 = b_1;
                    let _e615 = b_1;
                    let _e617 = cc;
                    h_3 = ((_e614 * _e615) - _e617);
                    let _e629 = h_3;
                    if (_e629 > 0f) {
                        {
                            let _e633 = b_1;
                            let _e635 = h_3;
                            t0_2 = max(0f, (-(_e633) - sqrt(_e635)));
                            let _e640 = b_1;
                            let _e642 = h_3;
                            t1_2 = (-(_e640) + sqrt(_e642));
                            let _e646 = b_1;
                            let _e647 = b_1;
                            let _e649 = ro_1;
                            let _e650 = ro_1;
                            let _e653 = params;
                            let _e657 = params;
                            hi_1 = (((_e646 * _e647) - dot(_e649, _e650)) + (_e653.field_uVolR.x * _e657.field_uVolR.x));
                            let _e664 = hi_1;
                            let _e667 = b_1;
                            let _e669 = hi_1;
                            let _e672 = t0_2;
                            let _e675 = b_1;
                            let _e677 = hi_1;
                            if (((_e664 > 0f) && ((-(_e667) + sqrt(_e669)) > _e672)) && ((-(_e675) - sqrt(_e677)) < 0f)) {
                                let _e683 = b_1;
                                let _e685 = hi_1;
                                t0_2 = (-(_e683) + sqrt(_e685));
                            }
                            let _e688 = params;
                            let _e691 = rd_10;
                            let _e692 = t1_2;
                            let _e695 = gasUV((_e688.field_uCam.xyz + (_e691 * _e692)));
                            pe = _e695;
                            let _e697 = params;
                            let _e700 = rd_10;
                            let _e701 = t0_2;
                            let _e704 = gasUV((_e697.field_uCam.xyz + (_e700 * _e701)));
                            pn = _e704;
                            let _e706 = pe;
                            let _e707 = pn;
                            lo_1 = min(_e706, _e707);
                            let _e710 = pe;
                            let _e711 = pn;
                            hi2_ = max(_e710, _e711);
                            let _e714 = lo_1;
                            let _e718 = lo_1;
                            let _e723 = hi2_;
                            let _e729 = hi2_;
                            let _e735 = params;
                            let _e738 = rd_10;
                            let _e739 = t1_2;
                            let _e742 = params;
                            hits = (((((_e714.x < 1.1f) && (_e718.y < 1.1f)) && (_e723.x > -0.1f)) && (_e729.y > -0.1f)) && (dot(normalize(((_e735.field_uCam.xyz + (_e738 * _e739)) - _e742.field_uVolC.xyz)).xz, vec2<f32>(1f, 0f)) > 0f));
                            let _e756 = t1_2;
                            let _e757 = t0_2;
                            let _e759 = hits;
                            if ((_e756 > _e757) && _e759) {
                                {
                                    let _e763 = t1_2;
                                    let _e764 = t0_2;
                                    let _e766 = N_1;
                                    dt = ((_e763 - _e764) / f32(_e766));
                                    let _e770 = dt;
                                    let _e771 = params;
                                    let _e775 = params;
                                    dw = (_e770 / (_e771.field_uVolR.y - _e775.field_uVolR.x));
                                    loop {
                                        let _e786 = i_5;
                                        let _e787 = N_1;
                                        if !((_e786 < _e787)) {
                                            break;
                                        }
                                        {
                                            let _e793 = t0_2;
                                            let _e794 = i_5;
                                            let _e796 = j;
                                            let _e798 = dt;
                                            t = (_e793 + ((f32(_e794) + _e796) * _e798));
                                            let _e802 = params;
                                            let _e805 = rd_10;
                                            let _e806 = t;
                                            let _e809 = gasAt((_e802.field_uCam.xyz + (_e805 * _e806)));
                                            g = _e809;
                                            let _e812 = g;
                                            let _e815 = dw;
                                            a_4 = (1f - exp((-(_e812.w) * _e815)));
                                            let _e820 = T;
                                            let _e821 = g;
                                            let _e826 = dw;
                                            let _e828 = a_4;
                                            wt = (_e820 * ((dot(_e821.xyz, vec3(0.33f)) * _e826) + _e828));
                                            let _e832 = col_1;
                                            let _e833 = T;
                                            let _e834 = g;
                                            let _e837 = dw;
                                            col_1 = (_e832 + ((_e833 * _e834.xyz) * _e837));
                                            let _e840 = T;
                                            let _e842 = a_4;
                                            T = (_e840 * (1f - _e842));
                                            let _e845 = tW;
                                            let _e846 = t;
                                            let _e847 = wt;
                                            tW = (_e845 + (_e846 * _e847));
                                            let _e850 = sW;
                                            let _e851 = wt;
                                            sW = (_e850 + _e851);
                                            let _e853 = T;
                                            if (_e853 < 0.01f) {
                                                break;
                                            }
                                        }
                                        continuing {
                                            let _e790 = i_5;
                                            i_5 = (_e790 + 1i);
                                        }
                                    }
                                }
                            }
                        }
                    }
                    let _e856 = sW;
                    if (_e856 > 0.0001f) {
                        {
                            let _e859 = tW;
                            let _e860 = sW;
                            tm = (_e859 / _e860);
                            let _e863 = params;
                            let _e866 = rd_10;
                            let _e867 = tm;
                            pm = (_e863.field_uCam.xyz + (_e866 * _e867));
                            let _e871 = pm;
                            let _e872 = gasUV(_e871);
                            pu_1 = _e872;
                            let _e874 = pu_1;
                            let _e880 = pu_1;
                            duv = vec2<f32>(clamp(_e874.x, 0f, 1f), clamp((1f - _e880.y), 0.002f, 0.998f));
                            let _e888 = pu_1;
                            let _e890 = params;
                            let _e896 = params;
                            let _e903 = params;
                            let _e908 = params;
                            let _e913 = pu_1;
                            let _e915 = params;
                            let _e921 = params;
                            let _e928 = params;
                            let _e933 = params;
                            let _e940 = params;
                            bt = vec2<f32>(((clamp((_e888.x * _e890.field_uVolP.z), 0.5f, (_e896.field_uVolP.z - 0.5f)) / _e903.field_uVolP.z) / _e908.field_uVolP.x), (((clamp((_e913.y * _e915.field_uVolP.z), 0.5f, (_e921.field_uVolP.z - 0.5f)) / _e928.field_uVolP.z) + (_e933.field_uVolP.y * 2f)) / ((_e940.field_uVolP.y * 2f) + 1f)));
                            let _e951 = bt;
                            let _e954 = bt;
                            let _e959 = textureSampleLevel(tex_uVol, smp_uVol, vec2<f32>(_e951.x, (1f - _e954.y)), 0f);
                            base = _e959.xyz;
                            let _e963 = params;
                            let _e972 = params;
                            let _e976 = params;
                            lod0_ = log2(((((4000f / (_e963.field_uNebSpan.x * 6.28318f)) * 2f) * _e972.field_uTan.x) / _e976.field_uRes.y));
                            let _e983 = pm;
                            let _e984 = params;
                            let _e989 = tm;
                            mag = (length((_e983 - _e984.field_uVolC.xyz)) / max(_e989, 0.001f));
                            let _e994 = duv;
                            let _e996 = lod0_;
                            let _e997 = mag;
                            let _e1006 = textureSampleLevel(tex_uNeb, smp_uNeb, _e994, max(0f, ((_e996 + (abs(log2(_e997)) * 1.2f)) + 0.3f)));
                            let _e1011 = base;
                            ratio = clamp(((_e1006.xyz + vec3(0.04f)) / (_e1011 + vec3(0.04f))), vec3(0.2f), vec3(3f));
                            let _e1022 = col_1;
                            let _e1025 = ratio;
                            let _e1028 = base;
                            col_1 = (_e1022 * mix(vec3(1f), _e1025, vec3(smoothstep(0.02f, 0.1f, dot(_e1028, vec3(0.33f))))));
                        }
                    }
                    let _e1036 = c_1;
                    let _e1037 = col_1;
                    let _e1038 = T;
                    let _e1039 = sky;
                    let _e1044 = params;
                    let _e1048 = params;
                    c_1 = mix(_e1036, (_e1037 + ((_e1038 * _e1039) * 0.25f)), vec3((_e1044.field_uVolK.x * (1f - (_e1048.field_uWarp.x * 0.6f)))));
                }
            }
        }
    }
    let _e1057 = rd_10;
    let _e1058 = params;
    let _e1061 = params;
    let _e1064 = farUV(_e1057, _e1058.field_uFarDir.xyz, _e1061.field_uFarSize.xy);
    fa = _e1064;
    let _e1066 = rd_10;
    let _e1067 = params;
    let _e1070 = params;
    let _e1073 = farUV(_e1066, _e1067.field_uFarDir2_.xyz, _e1070.field_uFarSize2_.xy);
    fb = _e1073;
    let _e1075 = fa;
    let _e1077 = params;
    if ((_e1075.z * _e1077.field_uFarK.x) > 0.002f) {
        let _e1083 = c_1;
        let _e1084 = fa;
        let _e1086 = textureSample(tex_uFar, smp_uFar, _e1084.xy);
        let _e1096 = fa;
        let _e1099 = params;
        let _e1104 = params;
        c_1 = (_e1083 + ((((max((_e1086.xyz - vec3(0.05f)), vec3(0f)) * 1.05f) * _e1096.z) * _e1099.field_uFarK.x) * (1f - (_e1104.field_uWarp.x * 0.6f))));
    }
    let _e1112 = fb;
    let _e1114 = params;
    if ((_e1112.z * _e1114.field_uFarK2_.x) > 0.002f) {
        let _e1120 = c_1;
        let _e1121 = fb;
        let _e1123 = textureSample(tex_uFar2_, smp_uFar2_, _e1121.xy);
        let _e1133 = fb;
        let _e1136 = params;
        let _e1141 = params;
        c_1 = (_e1120 + ((((max((_e1123.xyz - vec3(0.05f)), vec3(0f)) * 1.05f) * _e1133.z) * _e1136.field_uFarK2_.x) * (1f - (_e1141.field_uWarp.x * 0.6f))));
    }
    let _e1149 = hb;
    if (_e1149 < 1f) {
        {
            let _e1154 = hb;
            let _e1155 = hb;
            z = sqrt(max(0f, (1f - (_e1154 * _e1155))));
            let _e1162 = hb;
            let _e1164 = hb;
            let _e1166 = hb;
            let _e1168 = params;
            sw = ((((2.4f * _e1162) * _e1164) * _e1166) + (_e1168.field_uTime.x * 0.05f));
            let _e1175 = sw;
            cs_1 = cos(_e1175);
            let _e1178 = sw;
            sn_1 = sin(_e1178);
            let _e1181 = cs_1;
            let _e1182 = sn_1;
            let _e1183 = sn_1;
            let _e1185 = cs_1;
            let _e1189 = hp;
            let _e1194 = z;
            let _e1197 = z;
            q_2 = ((mat2x2<f32>(vec2<f32>(_e1181, _e1182), vec2<f32>(-(_e1183), _e1185)) * _e1189) * (0.95f + ((1.8f * (1f - _e1194)) / (_e1197 + 0.2f))));
            let _e1205 = q_2;
            let _e1207 = q_2;
            let _e1209 = params;
            let _e1214 = params;
            fuv = (vec2(0.5f) + (vec2<f32>(_e1205.x, ((_e1207.y * _e1209.field_uHoleSize.x) / max(_e1214.field_uHoleSize.y, 0.0001f))) * 0.5f));
            let _e1227 = fuv;
            let _e1229 = fuv;
            fe_1 = min(_e1227, (vec2(1f) - _e1229));
            let _e1234 = fuv;
            let _e1240 = textureSample(tex_uHoleTex, smp_uHoleTex, clamp(_e1234, vec2(0f), vec2(1f)));
            let _e1244 = fe_1;
            let _e1246 = fe_1;
            other = (_e1240.xyz * smoothstep(0f, 0.12f, min(_e1244.x, _e1246.y)));
            let _e1252 = q_2;
            sp = floor((_e1252 * 140f));
            let _e1257 = other;
            let _e1263 = sp;
            let _e1264 = hash21_(_e1263);
            let _e1268 = sp;
            let _e1272 = hash21_((_e1268 + vec2(7.1f)));
            let _e1278 = fe_1;
            let _e1280 = fe_1;
            other = (_e1257 + ((((vec3<f32>(0.75f, 0.82f, 1f) * step(0.975f, _e1264)) * (0.3f + _e1272)) * (1f - smoothstep(0f, 0.12f, min(_e1278.x, _e1280.y)))) + vec3<f32>(0.006f, 0.008f, 0.02f)));
            let _e1292 = other;
            let _e1299 = hb;
            other = (_e1292 * mix(vec3(1f), vec3<f32>(0.65f, 0.8f, 1.25f), vec3(pow(_e1299, 6f))));
            let _e1305 = hp;
            let _e1307 = hp;
            let _e1313 = hb;
            let _e1321 = params;
            arm = sin((((atan2(_e1305.y, _e1307.x) * 3f) + (log(max((1f - _e1313), 0.001f)) * 5f)) + (_e1321.field_uTime.x * 1.4f)));
            let _e1329 = other;
            let _e1336 = arm;
            let _e1341 = hb;
            other = (_e1329 + (((vec3<f32>(0.5f, 0.68f, 1f) * smoothstep(0.55f, 1f, _e1336)) * smoothstep(0.25f, 0.8f, _e1341)) * 0.22f));
            let _e1347 = other;
            let _e1352 = hb;
            other = (_e1347 * (0.55f + (0.45f * smoothstep(0.85f, 0.35f, _e1352))));
            let _e1359 = hb;
            edge_1 = smoothstep(0.86f, 0.97f, _e1359);
            let _e1362 = c_1;
            let _e1363 = other;
            let _e1366 = params;
            let _e1371 = edge_1;
            c_1 = mix(_e1362, (_e1363 * 1.2f), vec3((_e1366.field_uHoleR.y * (1f - _e1371))));
            let _e1376 = c_1;
            let _e1379 = params;
            let _e1384 = hb;
            c_1 = (_e1376 * (1f - ((0.55f * _e1379.field_uHoleR.y) * exp(-(pow(((_e1384 - 0.86f) / 0.025f), 2f))))));
        }
    }
    let _e1396 = params;
    if (_e1396.field_uHoleR.y > 0.002f) {
        {
            let _e1402 = params;
            R = _e1402.field_uHoleR.x;
            let _e1407 = R;
            Rm = (_e1407 * 7f);
            let _e1411 = params;
            ax = -(_e1411.field_uHoleAxis.xyz);
            let _e1416 = ax;
            let _e1417 = ax;
            if (abs(_e1417.y) > 0.9f) {
                local_9 = vec3<f32>(1f, 0f, 0f);
            } else {
                local_9 = vec3<f32>(0f, 1f, 0f);
            }
            let _e1431 = local_9;
            e1_ = normalize(cross(_e1416, _e1431));
            let _e1435 = ax;
            let _e1436 = e1_;
            e2_1 = cross(_e1435, _e1436);
            let _e1439 = params;
            let _e1442 = params;
            oc = (_e1439.field_uCam.xyz - _e1442.field_uHole.xyz);
            let _e1447 = oc;
            let _e1448 = e1_;
            let _e1450 = oc;
            let _e1451 = ax;
            let _e1453 = oc;
            let _e1454 = e2_1;
            o = vec3<f32>(dot(_e1447, _e1448), dot(_e1450, _e1451), dot(_e1453, _e1454));
            let _e1458 = rd0_;
            let _e1459 = e1_;
            let _e1461 = rd0_;
            let _e1462 = ax;
            let _e1464 = rd0_;
            let _e1465 = e2_1;
            rdA = vec3<f32>(dot(_e1458, _e1459), dot(_e1461, _e1462), dot(_e1464, _e1465));
            let _e1469 = o;
            let _e1470 = rdA;
            bq = dot(_e1469, _e1470);
            let _e1473 = bq;
            let _e1474 = bq;
            let _e1476 = o;
            let _e1477 = o;
            let _e1480 = Rm;
            let _e1481 = Rm;
            dq = (((_e1473 * _e1474) - dot(_e1476, _e1477)) + ((_e1480 * _e1481) * 1.4f));
            let _e1487 = dq;
            if (_e1487 > 0f) {
                {
                    let _e1490 = bq;
                    let _e1492 = dq;
                    t0_3 = max((-(_e1490) - sqrt(_e1492)), 0f);
                    let _e1498 = bq;
                    let _e1500 = dq;
                    t1_3 = (-(_e1498) + sqrt(_e1500));
                    let _e1504 = t1_3;
                    let _e1505 = t0_3;
                    dt_1 = ((_e1504 - _e1505) / 40f);
                    let _e1512 = t0_3;
                    tp = _e1512;
                    loop {
                        let _e1519 = i_6;
                        if !((_e1519 <= 40i)) {
                            break;
                        }
                        {
                            let _e1526 = t0_3;
                            let _e1527 = dt_1;
                            let _e1528 = i_6;
                            t_1 = (_e1526 + (_e1527 * f32(_e1528)));
                            let _e1533 = o;
                            let _e1534 = rdA;
                            let _e1535 = t_1;
                            p_17 = (_e1533 + (_e1534 * _e1535));
                            let _e1539 = p_17;
                            rho = length(_e1539.xz);
                            let _e1543 = p_17;
                            let _e1546 = R;
                            let _e1549 = R;
                            let _e1550 = rho;
                            let _e1551 = R;
                            f_4 = (_e1543.y - ((1.3f * _e1546) * (1f - (_e1549 / max(_e1550, (_e1551 * 0.04f))))));
                            let _e1560 = i_6;
                            let _e1563 = f_4;
                            let _e1564 = fp_1;
                            let _e1569 = rho;
                            let _e1570 = R;
                            let _e1575 = rho;
                            let _e1576 = Rm;
                            if ((((_e1560 > 0i) && ((_e1563 * _e1564) < 0f)) && (_e1569 > (_e1570 * 0.06f))) && (_e1575 < _e1576)) {
                                {
                                    let _e1579 = tp;
                                    let _e1580 = dt_1;
                                    let _e1581 = fp_1;
                                    let _e1583 = fp_1;
                                    let _e1584 = f_4;
                                    th = (_e1579 + ((_e1580 * _e1581) / (_e1583 - _e1584)));
                                    let _e1589 = o;
                                    let _e1590 = rdA;
                                    let _e1591 = th;
                                    h_4 = (_e1589 + (_e1590 * _e1591));
                                    let _e1595 = h_4;
                                    hr = length(_e1595.xz);
                                    let _e1600 = th;
                                    let _e1602 = params;
                                    let _e1606 = params;
                                    px = ((((2f * _e1600) * _e1602.field_uTan.x) / _e1606.field_uRes.y) * 1.3f);
                                    let _e1614 = hr;
                                    let _e1615 = R;
                                    if (_e1614 > _e1615) {
                                        let _e1617 = hr;
                                        let _e1618 = R;
                                        let _e1620 = R;
                                        local_10 = ((_e1617 - _e1618) / (_e1620 * 0.55f));
                                    } else {
                                        let _e1624 = h_4;
                                        let _e1627 = R;
                                        local_10 = (-(_e1624.y) / (_e1627 * 0.55f));
                                    }
                                    let _e1632 = local_10;
                                    rr = _e1632;
                                    let _e1634 = rr;
                                    let _e1641 = R;
                                    let _e1645 = hr;
                                    let _e1646 = R;
                                    if (_e1645 > _e1646) {
                                        local_11 = 1f;
                                    } else {
                                        let _e1649 = hr;
                                        let _e1650 = R;
                                        local_11 = (_e1649 / _e1650);
                                    }
                                    let _e1653 = local_11;
                                    ring = (((abs((fract((_e1634 + 0.5f)) - 0.5f)) * _e1641) * 0.55f) * _e1653);
                                    let _e1656 = h_4;
                                    let _e1658 = h_4;
                                    let _e1675 = hr;
                                    spoke = (((abs((fract((((atan2(_e1656.z, _e1658.x) * 24f) / 6.28318f) + 0.5f)) - 0.5f)) * 6.28318f) / 24f) * _e1675);
                                    let _e1678 = px;
                                    let _e1682 = ring;
                                    let _e1684 = px;
                                    let _e1688 = spoke;
                                    line = max(smoothstep((_e1678 * 1.8f), 0f, _e1682), (smoothstep((_e1684 * 1.8f), 0f, _e1688) * 0.8f));
                                    let _e1694 = Rm;
                                    let _e1695 = Rm;
                                    let _e1698 = hr;
                                    let _e1700 = Rm;
                                    let _e1704 = R;
                                    let _e1706 = h_4;
                                    let _e1710 = hb;
                                    let _e1713 = th;
                                    let _e1714 = tHole;
                                    if ((_e1710 < 1f) && (_e1713 > _e1714)) {
                                        local_12 = 0f;
                                    } else {
                                        local_12 = 1f;
                                    }
                                    let _e1720 = local_12;
                                    fade = ((smoothstep(_e1694, (_e1695 * 0.55f), _e1698) * smoothstep((-(_e1700) * 0.9f), -(_e1704), _e1706.y)) * _e1720);
                                    let _e1723 = grid;
                                    let _e1728 = line;
                                    let _e1730 = fade;
                                    grid = (_e1723 + ((vec3<f32>(0.42f, 0.62f, 1f) * _e1728) * _e1730));
                                }
                            }
                            let _e1733 = f_4;
                            fp_1 = _e1733;
                            let _e1734 = t_1;
                            tp = _e1734;
                        }
                        continuing {
                            let _e1523 = i_6;
                            i_6 = (_e1523 + 1i);
                        }
                    }
                    let _e1735 = c_1;
                    let _e1736 = grid;
                    let _e1742 = params;
                    let _e1748 = params;
                    c_1 = (_e1735 + (((min(_e1736, vec3(1.2f)) * 0.45f) * _e1742.field_uHoleR.y) * (1f - (_e1748.field_uWarp.x * 0.7f))));
                }
            }
        }
    }
    let _e1756 = hb;
    if (_e1756 < 1.4f) {
        let _e1759 = c_1;
        let _e1764 = hb;
        let _e1775 = hb;
        let _e1788 = params;
        c_1 = (_e1759 + ((vec3<f32>(0.62f, 0.78f, 1f) * ((exp(-(pow(((_e1764 - 1f) / 0.03f), 2f))) * 0.8f) + (exp(-(pow(((_e1775 - 1f) / 0.14f), 2f))) * 0.15f))) * _e1788.field_uHoleR.y));
    }
    let _e1795 = c_1;
    let _e1796 = gl_FragCoord_1;
    let _e1798 = params;
    let _e1804 = hash21_((_e1796.xy + vec2(fract(_e1798.field_uTime.x))));
    c_1 = (_e1795 + vec3(((_e1804 - 0.5f) / 255f)));
    let _e1811 = c_1;
    let _e1814 = max(_e1811, vec3(0f));
    result = vec4<f32>(_e1814.x, _e1814.y, _e1814.z, 1f);
    return;
}

@fragment 
fn main(@location(0) vUv: vec2<f32>, @builtin(position) gl_FragCoord: vec4<f32>) -> FragmentOutput {
    vUv_1 = vUv;
    gl_FragCoord_1 = gl_FragCoord;
    main_1();
    let _e110 = result;
    return FragmentOutput(_e110);
}
`,re=`struct Params {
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
`,ve=`struct Params {
    field_uRes: vec4<f32>,
    field_uCentre: vec4<f32>,
    field_uCentreHole: vec4<f32>,
    field_uHalf: vec4<f32>,
    field_uFade: vec4<f32>,
    field_uTime: vec4<f32>,
    field_uWarp: vec4<f32>,
    field_uStarStyle: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_uMotionScale: vec4<f32>,
    field_uArtGrade: vec4<f32>,
    field_uSoftGas: vec4<f32>,
    field_uCloudOrganic: vec4<f32>,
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
var<private> vBright_1: f32;
var<private> vTrail_1: f32;
var<private> result: vec4<f32>;

fn main_1() {
    var q: f32;
    var p: vec2<f32>;
    var seed: f32;
    var wave: f32;
    var edge: f32;
    var a: f32;
    var b: f32;
    var d: f32;
    var p_1: vec2<f32>;
    var bright: f32;
    var r2_: f32;
    var core: f32;
    var halo: f32;
    var ap: vec2<f32>;
    var spikes: f32 = 0f;
    var shape: f32;
    var head: f32;
    var endFade: f32;
    var streak: f32;
    var headCore: f32;

    let _e42 = params;
    if (_e42.field_uSoftGas.x > 0f) {
        {
            let _e49 = vP_1;
            let _e50 = vP_1;
            q = max(0f, (1f - dot(_e49, _e50)));
            let _e55 = params;
            if (_e55.field_uCloudOrganic.x > 0.5f) {
                {
                    let _e60 = vP_1;
                    p = _e60;
                    let _e62 = vBright_1;
                    seed = (_e62 * 43.7f);
                    let _e66 = p;
                    let _e70 = p;
                    let _e75 = seed;
                    let _e78 = p;
                    let _e82 = p;
                    let _e87 = seed;
                    wave = (sin((((_e66.x * 7f) + (_e70.y * 4f)) + _e75)) * sin((((_e78.y * 6f) - (_e82.x * 3f)) + (_e87 * 1.7f))));
                    let _e97 = p;
                    edge = (1f - smoothstep(0.63f, 1f, length(_e97)));
                    let _e104 = p;
                    let _e114 = p;
                    a = max(0f, (1f - dot(((_e104 - vec2<f32>(-0.25f, 0.12f)) * vec2<f32>(1.1f, 1.8f)), ((_e114 - vec2<f32>(-0.25f, 0.12f)) * vec2<f32>(1.1f, 1.8f)))));
                    let _e130 = p;
                    let _e140 = p;
                    b = max(0f, (1f - dot(((_e130 - vec2<f32>(0.31f, -0.16f)) * vec2<f32>(1.7f, 1.4f)), ((_e140 - vec2<f32>(0.31f, -0.16f)) * vec2<f32>(1.7f, 1.4f)))));
                    let _e154 = edge;
                    let _e156 = a;
                    let _e158 = a;
                    let _e161 = b;
                    let _e163 = b;
                    let _e167 = q;
                    let _e169 = q;
                    let _e175 = wave;
                    q = ((_e154 * ((((0.62f * _e156) * _e158) + ((0.38f * _e161) * _e163)) + ((0.12f * _e167) * _e169))) * (0.72f + (0.28f * _e175)));
                }
            } else {
                let _e179 = q;
                let _e180 = q;
                let _e182 = q;
                q = ((_e179 * _e180) * _e182);
            }
            let _e184 = vCol_1;
            let _e185 = q;
            let _e186 = (_e184 * _e185);
            result = vec4<f32>(_e186.x, _e186.y, _e186.z, 0f);
            return;
        }
    }
    let _e192 = params;
    if (_e192.field_uStarStyle.x < 0.5f) {
        {
            let _e197 = vP_1;
            let _e198 = vP_1;
            d = dot(_e197, _e198);
            let _e201 = vCol_1;
            let _e202 = d;
            let _e207 = (_e201 * exp((-(_e202) * 4.5f)));
            result = vec4<f32>(_e207.x, _e207.y, _e207.z, 0f);
            return;
        }
    }
    let _e213 = vP_1;
    p_1 = _e213;
    let _e215 = vBright_1;
    bright = pow(_e215, 4f);
    let _e219 = p_1;
    let _e220 = p_1;
    r2_ = dot(_e219, _e220);
    let _e225 = r2_;
    core = max(0f, (1f - (_e225 * 5f)));
    let _e231 = core;
    let _e232 = core;
    let _e233 = core;
    core = (_e231 * (_e232 * _e233));
    let _e238 = r2_;
    halo = max(0f, (1f - (_e238 * 1.6f)));
    let _e244 = halo;
    let _e245 = halo;
    halo = (_e244 * (_e245 * 0.1f));
    let _e249 = p_1;
    ap = abs(_e249);
    let _e254 = vBright_1;
    if (_e254 > 0.65f) {
        let _e257 = ap;
        let _e262 = ap;
        let _e268 = ap;
        let _e273 = ap;
        let _e280 = bright;
        spikes = (((exp(((-(_e257.x) * 23f) - (_e262.y * 2.4f))) + exp(((-(_e268.y) * 23f) - (_e273.x * 2.4f)))) * _e280) * 1.05f);
    }
    let _e284 = core;
    let _e285 = halo;
    let _e287 = spikes;
    let _e292 = ap;
    let _e294 = ap;
    shape = (((_e284 + _e285) + _e287) * (1f - smoothstep(0.78f, 1f, max(_e292.x, _e294.y))));
    let _e301 = vTrail_1;
    if (_e301 > 0.001f) {
        {
            let _e304 = vTrail_1;
            head = _e304;
            let _e310 = p_1;
            let _e314 = head;
            let _e316 = p_1;
            endFade = (smoothstep(-1f, -0.75f, _e310.x) * (1f - smoothstep(_e314, 1f, _e316.x)));
            let _e322 = p_1;
            let _e325 = p_1;
            let _e331 = endFade;
            let _e337 = head;
            let _e338 = p_1;
            streak = ((exp(((-(_e322.y) * _e325.y) * 21f)) * _e331) * mix(0.18f, 1f, smoothstep(-1f, _e337, _e338.x)));
            let _e344 = p_1;
            let _e346 = head;
            let _e349 = vTrail_1;
            let _e359 = p_1;
            let _e361 = p_1;
            headCore = exp(((-(pow(((_e344.x - _e346) / max((1f - _e349), 0.06f)), 2f)) * 24f) - ((_e359.y * _e361.y) * 24f)));
            let _e369 = shape;
            let _e370 = streak;
            let _e371 = headCore;
            let _e375 = vTrail_1;
            shape = mix(_e369, max(_e370, _e371), smoothstep(0f, 0.45f, _e375));
        }
    }
    let _e378 = vCol_1;
    let _e379 = shape;
    let _e380 = (_e378 * _e379);
    result = vec4<f32>(_e380.x, _e380.y, _e380.z, 0f);
    return;
}

@fragment 
fn main(@location(0) vP: vec2<f32>, @location(1) vCol: vec3<f32>, @location(2) vBright: f32, @location(3) vTrail: f32) -> FragmentOutput {
    vP_1 = vP;
    vCol_1 = vCol;
    vBright_1 = vBright;
    vTrail_1 = vTrail;
    main_1();
    let _e58 = result;
    return FragmentOutput(_e58);
}
`,ce=`struct Params {
    field_uRes: vec4<f32>,
    field_uCentre: vec4<f32>,
    field_uCentreHole: vec4<f32>,
    field_uHalf: vec4<f32>,
    field_uFade: vec4<f32>,
    field_uTime: vec4<f32>,
    field_uWarp: vec4<f32>,
    field_uStarStyle: vec4<f32>,
    field_uStarNear: vec4<f32>,
    field_uMotionScale: vec4<f32>,
    field_uArtGrade: vec4<f32>,
    field_uSoftGas: vec4<f32>,
    field_uCloudOrganic: vec4<f32>,
    field_uPrevVP: mat4x4<f32>,
    field_modelMatrix: mat4x4<f32>,
    field_viewMatrix: mat4x4<f32>,
    field_projectionMatrix: mat4x4<f32>,
}

struct VertexOutput {
    @location(0) vP: vec2<f32>,
    @location(1) vCol: vec3<f32>,
    @location(2) vBright: f32,
    @location(3) vTrail: f32,
    @builtin(position) gl_Position: vec4<f32>,
}

@group(0) @binding(0) 
var<uniform> params: Params;
@group(0) @binding(1) 
var tex_uMap: texture_2d<f32>;
@group(0) @binding(2) 
var smp_uMap: sampler;
var<private> position_1: vec3<f32>;
var<private> iStar_1: vec4<f32>;
var<private> vP: vec2<f32>;
var<private> vCol: vec3<f32>;
var<private> vBright: f32;
var<private> vTrail: f32;
var<private> gl_Position: vec4<f32>;

fn drawVertex() {
    var wp: vec4<f32>;
    var mv: vec4<f32>;
    var z: f32;
    var c: vec3<f32>;
    var r: f32;
    var gold: f32;
    var hue: vec3<f32>;
    var size: f32;
    var px: f32;
    var clip: vec4<f32>;
    var off: vec2<f32>;
    var a: f32;
    var c_1: f32;
    var s: f32;
    var size_1: f32;
    var px_1: f32;
    var local: f32;
    var k: f32;
    var bright: f32;
    var extent: f32;
    var twinkle: f32;
    var temperature: vec3<f32>;
    var hue_1: vec3<f32>;
    var gold_1: f32;
    var clip_1: vec4<f32>;
    var lensRadial: vec2<f32> = vec2<f32>(1f, 0f);
    var lensStretch: f32 = 1f;
    var hc: vec4<f32>;
    var hz: f32;
    var hclip: vec4<f32>;
    var rel: vec2<f32>;
    var hr: f32;
    var rr: f32;
    var lensWeight: f32;
    var beta: f32;
    var theta: f32;
    var shift: vec2<f32>;
    var curr: vec2<f32>;
    var direction: vec2<f32> = vec2<f32>(1f, 0f);
    var trail: f32 = 0f;
    var prev: vec4<f32>;
    var local_1: vec2<f32>;
    var delta: vec2<f32>;
    var speed: f32;
    var perp: vec2<f32>;
    var offset: vec2<f32>;
    var tangent: vec2<f32>;

    let _e43 = params;
    let _e45 = iStar_1;
    let _e46 = _e45.xyz;
    wp = (_e43.field_modelMatrix * vec4<f32>(_e46.x, _e46.y, _e46.z, 1f));
    let _e54 = params;
    let _e56 = wp;
    mv = (_e54.field_viewMatrix * _e56);
    let _e59 = iStar_1;
    vBright = _e59.w;
    vTrail = 0f;
    let _e62 = mv;
    z = -(_e62.z);
    let _e66 = position_1;
    vP = _e66.xy;
    let _e68 = z;
    if (_e68 < 0.05f) {
        {
            vCol = vec3(0f);
            gl_Position = vec4<f32>(2f, 2f, 2f, 1f);
            return;
        }
    }
    let _e79 = iStar_1;
    let _e82 = params;
    let _e87 = params;
    let _e93 = iStar_1;
    let _e96 = params;
    let _e101 = params;
    let _e109 = textureSampleLevel(tex_uMap, smp_uMap, vec2<f32>(((_e79.x / (2f * _e82.field_uHalf.x)) + _e87.field_uCentre.x), (1f - ((_e93.z / (2f * _e96.field_uHalf.x)) + _e101.field_uCentre.y))), 0f);
    c = _e109.xyz;
    let _e112 = params;
    if (_e112.field_uSoftGas.x > 0f) {
        {
            let _e117 = iStar_1;
            let _e120 = params;
            r = (length(_e117.xz) / _e120.field_uHalf.x);
            let _e128 = r;
            gold = (1f - smoothstep(0.06f, 0.3f, _e128));
            let _e132 = c;
            hue = max((_e132 - vec3(0.025f)), vec3(0f));
            let _e140 = hue;
            let _e142 = hue;
            let _e144 = hue;
            let _e146 = hue;
            hue = (_e140 / vec3(max(0.08f, max(_e142.x, max(_e144.y, _e146.z)))));
            let _e153 = hue;
            let _e163 = gold;
            hue = mix((_e153 * vec3<f32>(0.8f, 0.68f, 1f)), vec3<f32>(1f, 0.48f, 0.13f), vec3((_e163 * 0.68f)));
            let _e168 = params;
            let _e173 = iStar_1;
            size = (_e168.field_uHalf.x * (0.003f + (0.009f * _e173.w)));
            let _e179 = size;
            let _e185 = params.field_projectionMatrix[1][1];
            let _e187 = params;
            let _e194 = z;
            px = clamp(((((_e179 * _e185) * _e187.field_uRes.y) * 0.5f) / _e194), 4f, 36f);
            let _e200 = hue;
            let _e203 = iStar_1;
            let _e208 = params;
            vCol = ((_e200 * (0.025f + (0.055f * _e203.w))) * _e208.field_uSoftGas.x);
            let _e212 = params;
            let _e214 = mv;
            clip = (_e212.field_projectionMatrix * _e214);
            let _e217 = position_1;
            off = _e217.xy;
            let _e220 = params;
            if (_e220.field_uCloudOrganic.x > 0.5f) {
                {
                    let _e225 = iStar_1;
                    let _e227 = iStar_1;
                    let _e232 = iStar_1;
                    a = ((atan2(_e225.z, _e227.x) + 0.8f) + (_e232.w * 1.6f));
                    let _e238 = a;
                    c_1 = cos(_e238);
                    let _e241 = a;
                    s = sin(_e241);
                    let _e244 = c_1;
                    let _e245 = s;
                    let _e246 = s;
                    let _e248 = c_1;
                    let _e252 = off;
                    let _e256 = iStar_1;
                    off = (mat2x2<f32>(vec2<f32>(_e244, _e245), vec2<f32>(-(_e246), _e248)) * (_e252 * vec2<f32>(1f, (0.42f + (0.38f * _e256.w)))));
                    let _e263 = vCol;
                    vCol = (_e263 * 0.86f);
                }
            }
            let _e266 = clip;
            let _e268 = clip;
            let _e270 = off;
            let _e271 = px;
            let _e275 = params;
            let _e279 = clip;
            let _e282 = (_e268.xy + ((((_e270 * _e271) * 2f) / _e275.field_uRes.xy) * _e279.w));
            clip.x = _e282.x;
            clip.y = _e282.y;
            let _e287 = clip;
            gl_Position = _e287;
            return;
        }
    }
    let _e288 = params;
    let _e295 = iStar_1;
    let _e298 = iStar_1;
    size_1 = ((_e288.field_uHalf.x * 0.0017f) * (0.4f + ((1.8f * _e295.w) * _e298.w)));
    let _e304 = size_1;
    let _e310 = params.field_projectionMatrix[1][1];
    let _e312 = params;
    let _e319 = z;
    px_1 = ((((_e304 * _e310) * _e312.field_uRes.y) * 0.5f) / _e319);
    let _e322 = px_1;
    if (_e322 < 1.4f) {
        let _e326 = px_1;
        local = (1.4f / _e326);
    } else {
        let _e330 = px_1;
        local = min(1f, (7f / _e330));
    }
    let _e334 = local;
    k = _e334;
    let _e336 = c;
    let _e344 = iStar_1;
    let _e347 = iStar_1;
    let _e352 = params;
    let _e356 = px_1;
    vCol = (((mix(_e336, vec3(1f), vec3(0.2f)) * (0.2f + ((0.6f * _e344.w) * _e347.w))) * _e352.field_uFade.x) * clamp((_e356 / 1.4f), 0.25f, 1f));
    let _e363 = params;
    if (_e363.field_uStarStyle.x < 0.5f) {
        {
            let _e368 = mv;
            let _e370 = mv;
            let _e372 = position_1;
            let _e374 = size_1;
            let _e376 = k;
            let _e378 = (_e370.xy + ((_e372.xy * _e374) * _e376));
            mv.x = _e378.x;
            mv.y = _e378.y;
            let _e383 = params;
            let _e385 = mv;
            gl_Position = (_e383.field_projectionMatrix * _e385);
            return;
        }
    }
    let _e387 = iStar_1;
    bright = pow(_e387.w, 4f);
    let _e394 = bright;
    let _e396 = params;
    extent = (mix(1.7f, 5.2f, _e394) * clamp((_e396.field_uRes.y / 1600f), 0.75f, 1.3f));
    let _e409 = params;
    let _e414 = iStar_1;
    let _e419 = iStar_1;
    twinkle = (0.88f + (0.12f * sin(((_e409.field_uTime.x * (1.1f + (2.4f * _e414.w))) + (_e419.w * 173f)))));
    let _e436 = iStar_1;
    temperature = mix(vec3<f32>(0.72f, 0.83f, 1f), vec3<f32>(1f, 0.78f, 0.56f), vec3(fract((_e436.w * 47.31f))));
    let _e444 = temperature;
    let _e445 = c;
    let _e454 = bright;
    let _e457 = twinkle;
    let _e459 = params;
    let _e463 = params;
    vCol = (((mix(_e444, max(_e445, vec3(0.12f)), vec3(0.32f)) * mix(0.24f, 1.18f, _e454)) * _e457) * mix(_e459.field_uFade.x, 0.95f, _e463.field_uStarNear.x));
    let _e468 = params;
    if (_e468.field_uArtGrade.x > 0.5f) {
        {
            let _e473 = c;
            hue_1 = max((_e473 - vec3(0.025f)), vec3(0f));
            let _e481 = hue_1;
            let _e483 = hue_1;
            let _e485 = hue_1;
            let _e487 = hue_1;
            hue_1 = (_e481 / vec3(max(0.08f, max(_e483.x, max(_e485.y, _e487.z)))));
            let _e497 = iStar_1;
            let _e500 = params;
            gold_1 = (1f - smoothstep(0.08f, 0.27f, (length(_e497.xz) / _e500.field_uHalf.x)));
            let _e507 = vCol;
            let _e508 = temperature;
            let _e509 = hue_1;
            let _e517 = gold_1;
            let _e524 = bright;
            let _e527 = twinkle;
            let _e529 = params;
            let _e533 = params;
            vCol = mix(_e507, (((mix(mix(_e508, _e509, vec3(0.78f)), vec3<f32>(1f, 0.64f, 0.26f), vec3((_e517 * 0.85f))) * mix(0.12f, 0.8f, _e524)) * _e527) * mix(_e529.field_uFade.x, 0.95f, _e533.field_uStarNear.x)), vec3(0.9f));
        }
    }
    let _e541 = params;
    let _e543 = mv;
    clip_1 = (_e541.field_projectionMatrix * _e543);
    let _e552 = params;
    if (_e552.field_uCentreHole.y > 0.001f) {
        {
            let _e558 = params;
            hc = (_e558.field_viewMatrix * vec4<f32>(0f, 0f, 0f, 1f));
            let _e567 = hc;
            hz = -(_e567.z);
            let _e571 = hz;
            let _e572 = params;
            let _e579 = mv;
            let _e582 = hz;
            let _e583 = params;
            if ((_e571 > (_e572.field_uCentreHole.x * 2f)) && (-(_e579.z) > (_e582 + _e583.field_uCentreHole.x))) {
                {
                    let _e590 = params;
                    let _e592 = hc;
                    hclip = (_e590.field_projectionMatrix * _e592);
                    let _e595 = clip_1;
                    let _e597 = clip_1;
                    let _e601 = hclip;
                    let _e603 = hclip;
                    let _e608 = params;
                    let _e612 = params;
                    rel = (((_e595.xy / vec2(_e597.w)) - (_e601.xy / vec2(_e603.w))) * vec2<f32>((_e608.field_uRes.x / _e612.field_uRes.y), 1f));
                    let _e621 = params;
                    let _e630 = params.field_projectionMatrix[1][1];
                    let _e632 = hz;
                    hr = ((_e621.field_uCentreHole.x * _e630) / _e632);
                    let _e635 = rel;
                    let _e637 = hr;
                    rr = (length(_e635) / max(_e637, 0.0001f));
                    let _e642 = rr;
                    if (_e642 < 8.5f) {
                        {
                            let _e645 = params;
                            let _e652 = rr;
                            lensWeight = (_e645.field_uCentreHole.y * (1f - smoothstep(5f, 8.5f, _e652)));
                            let _e657 = rr;
                            beta = _e657;
                            let _e660 = beta;
                            let _e661 = beta;
                            let _e662 = beta;
                            theta = (0.5f * (_e660 + sqrt(((_e661 * _e662) + 5f))));
                            let _e670 = rel;
                            lensRadial = normalize((_e670 + vec2<f32>(0.000001f, 0f)));
                            let _e677 = theta;
                            let _e678 = beta;
                            let _e685 = lensWeight;
                            lensStretch = mix(1f, clamp((_e677 / max(_e678, 0.12f)), 1f, 5.5f), _e685);
                            let _e687 = vCol;
                            let _e689 = lensStretch;
                            vCol = (_e687 * mix(1f, sqrt(_e689), 0.42f));
                            let _e694 = rel;
                            let _e700 = hr;
                            let _e702 = theta;
                            let _e703 = beta;
                            let _e706 = lensWeight;
                            shift = (((normalize((_e694 + vec2<f32>(0.000001f, 0f))) * _e700) * (_e702 - _e703)) * _e706);
                            let _e709 = clip_1;
                            let _e711 = clip_1;
                            let _e713 = shift;
                            let _e714 = params;
                            let _e718 = params;
                            let _e726 = clip_1;
                            let _e729 = (_e711.xy + ((_e713 / vec2<f32>((_e714.field_uRes.x / _e718.field_uRes.y), 1f)) * _e726.w));
                            clip_1.x = _e729.x;
                            clip_1.y = _e729.y;
                        }
                    }
                }
            }
        }
    }
    let _e734 = clip_1;
    let _e736 = clip_1;
    curr = (_e734.xy / vec2(_e736.w));
    let _e747 = params;
    if (_e747.field_uWarp.x > 0.001f) {
        {
            let _e752 = params;
            let _e754 = wp;
            prev = (_e752.field_uPrevVP * _e754);
            let _e757 = prev;
            if (_e757.w > 0.05f) {
                let _e761 = curr;
                let _e762 = prev;
                let _e764 = prev;
                let _e769 = params;
                local_1 = (((_e761 - (_e762.xy / vec2(_e764.w))) * _e769.field_uRes.xy) * 0.5f);
            } else {
                let _e775 = curr;
                let _e776 = params;
                local_1 = ((_e775 * _e776.field_uRes.xy) * 0.03f);
            }
            let _e783 = local_1;
            delta = _e783;
            let _e785 = delta;
            speed = length(_e785);
            let _e788 = speed;
            if (_e788 > 0.05f) {
                let _e791 = delta;
                let _e792 = speed;
                direction = (_e791 / vec2(_e792));
            }
            let _e796 = speed;
            let _e799 = params;
            let _e804 = params;
            trail = (min(95f, ((_e796 * 3.2f) * _e799.field_uMotionScale.x)) * _e804.field_uWarp.x);
        }
    }
    let _e808 = trail;
    let _e809 = trail;
    let _e810 = extent;
    vTrail = (_e808 / (_e809 + (_e810 * 2f)));
    let _e815 = direction;
    let _e818 = direction;
    perp = vec2<f32>(-(_e815.y), _e818.x);
    let _e822 = direction;
    let _e823 = position_1;
    let _e825 = extent;
    let _e826 = trail;
    let _e831 = trail;
    let _e836 = perp;
    let _e837 = position_1;
    let _e840 = extent;
    offset = ((_e822 * ((_e823.x * (_e825 + (_e826 * 0.5f))) - (_e831 * 0.5f))) + ((_e836 * _e837.y) * _e840));
    let _e844 = lensRadial;
    let _e847 = lensRadial;
    tangent = vec2<f32>(-(_e844.y), _e847.x);
    let _e851 = offset;
    let _e852 = tangent;
    let _e853 = offset;
    let _e854 = tangent;
    let _e857 = lensStretch;
    offset = (_e851 + ((_e852 * dot(_e853, _e854)) * (_e857 - 1f)));
    let _e862 = clip_1;
    let _e864 = clip_1;
    let _e866 = offset;
    let _e869 = params;
    let _e873 = clip_1;
    let _e876 = (_e864.xy + (((_e866 * 2f) / _e869.field_uRes.xy) * _e873.w));
    clip_1.x = _e876.x;
    clip_1.y = _e876.y;
    let _e881 = clip_1;
    gl_Position = _e881;
    return;
}

fn main_1() {
    drawVertex();
    let _e45 = gl_Position;
    let _e47 = gl_Position;
    gl_Position.z = ((_e45.z + _e47.w) * 0.5f);
    return;
}

@vertex 
fn main(@location(0) position: vec3<f32>, @location(1) iStar: vec4<f32>) -> VertexOutput {
    position_1 = position;
    iStar_1 = iStar;
    main_1();
    let _e56 = vP;
    let _e58 = vCol;
    let _e60 = vBright;
    let _e62 = vTrail;
    let _e64 = gl_Position;
    return VertexOutput(_e56, _e58, _e60, _e62, _e64);
}
`,ie={attrs:[{name:"position",size:3}],uniforms:[["uRes","vec2"],["uTime","float"],["uWarp","float"],["uTan","float"],["uNebK","float"],["uStarStyle","float"],["uArtGrade","float"],["uArtGas","float"],["uArtHalf","float"],["uArtAngle","float"],["uArtCentre","vec2"],["uRight","vec3"],["uUp","vec3"],["uFwd","vec3"],["uCam","vec3"],["uBgA","vec3"],["uBgB","vec3"],["uBgC","vec3"],["uNebOff","vec2"],["uNebSpan","vec2"],["uFarSize","vec2"],["uFarSize2","vec2"],["uHoleSize","vec2"],["uFarK","float"],["uFarK2","float"],["uFarDir","vec3"],["uFarDir2","vec3"],["uVolK","float"],["uVolC","vec3"],["uVolR","vec2"],["uVolS","vec2"],["uVolP","vec3"],["uHole","vec3"],["uHoleAxis","vec3"],["uHoleR","vec2"],["uCentreHole","vec2"]],textures:["uArtMap","uNeb","uFar","uFar2","uHoleTex","uVol"]},oe={attrs:[{name:"position",size:3},{name:"iPos",size:3},{name:"iVel",size:3},{name:"iA",size:4},{name:"iColor",size:3},{name:"iState",size:4},{name:"iLook",size:4},{name:"iPal1",size:3},{name:"iPal2",size:3}],uniforms:[["uRes","vec2"],["uGlow","float"],["uMinPx","float"],["uNear","float"],["uStarStyle","float"],["uWarp","float"],["uMotionScale","float"],["uPrevVP","mat4"],["uTime","float"],["uVoiceRim","float"],["uBlocker","vec3"],["uActive","vec3"],["uSelect","vec3"],["uBgA","vec3"],["uBgB","vec3"],["uBgC","vec3"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:[]},se={attrs:[{name:"position",size:3},{name:"iPos",size:3},{name:"iRS",size:2},{name:"iColor",size:3}],uniforms:[["uTime","float"],["uStarNear","float"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:[]},pe={attrs:[{name:"position",size:3},{name:"iC",size:3},{name:"iAx",size:3},{name:"iAz",size:3},{name:"iRA",size:2}],uniforms:[["uRes","vec2"],["uColor","vec3"],["uDash","float"],["uWidth","float"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:[]},de={attrs:[{name:"position",size:3},{name:"uv",size:2}],uniforms:[["uFade","float"],["uStarNear","float"],["uCentre","vec2"],["modelMatrix","mat4"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:["uMap"]},me={attrs:[{name:"position",size:3},{name:"iStar",size:4}],uniforms:[["uRes","vec2"],["uCentre","vec2"],["uCentreHole","vec2"],["uHalf","float"],["uFade","float"],["uTime","float"],["uWarp","float"],["uStarStyle","float"],["uStarNear","float"],["uMotionScale","float"],["uArtGrade","float"],["uSoftGas","float"],["uCloudOrganic","float"],["uPrevVP","mat4"],["modelMatrix","mat4"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:["uMap"]},xe={attrs:[{name:"position",size:3},{name:"iStar",size:4},{name:"iRank",size:1}],uniforms:[["uRes","vec2"],["uCentre","vec2"],["uCentreHole","vec2"],["uWarp","float"],["uMotionScale","float"],["uStarNear","float"],["uDenseLight","float"],["uDenseCutoff","float"],["uArtGrade","float"],["uDenseLocal","float"],["uHalf","float"],["uNucleus","float"],["uPrevVP","mat4"],["modelMatrix","mat4"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:["uMap"]},ue={attrs:[{name:"position",size:3},{name:"aAlpha",size:1}],uniforms:[["uColor","vec3"],["viewMatrix","mat4"],["projectionMatrix","mat4"]],textures:[]},he={sky:ie,bodies:oe,clouds:se,orbits:pe,disc:de,sparks:me,dense:xe,links:ue},ge=Object.assign({"./compiled/bodies.frag.wgsl":Z,"./compiled/bodies.vert.wgsl":Y,"./compiled/clouds.frag.wgsl":X,"./compiled/clouds.vert.wgsl":J,"./compiled/dense.frag.wgsl":Q,"./compiled/dense.vert.wgsl":$,"./compiled/disc.frag.wgsl":ee,"./compiled/disc.vert.wgsl":_e,"./compiled/links.frag.wgsl":ne,"./compiled/links.vert.wgsl":te,"./compiled/orbits.frag.wgsl":le,"./compiled/orbits.vert.wgsl":fe,"./compiled/sky.frag.wgsl":ae,"./compiled/sky.vert.wgsl":re,"./compiled/sparks.frag.wgsl":ve,"./compiled/sparks.vert.wgsl":ce}),we=new Map([[D,"sky"],[W,"bodies"],[K,"clouds"],[G,"disc"],[j,"sparks"],[U,"dense"],[E,"orbits"],[I,"links"]]);async function ye(m){const w=await navigator.gpu?.requestAdapter({powerPreference:"high-performance"});if(!w)throw new Error("Kein WebGPU-Adapter");const f=await w.requestDevice({requiredLimits:{maxInterStageShaderVariables:w.limits.maxInterStageShaderVariables,maxTextureDimension2D:w.limits.maxTextureDimension2D}}),R=m.getContext("webgpu"),y=navigator.gpu.getPreferredCanvasFormat(),A=_=>{console.error("Weltall WebGPU:",_);const l=new URL(location.href);l.searchParams.set("renderer","webgl"),location.replace(l)},L=new Map;await Promise.all(Object.entries(he).map(async([_,l])=>{const o=[!1,!0].map(c=>l.attrs.map((i,x)=>({...i,loc:x})).filter(i=>i.name.startsWith("i")===c)).filter(c=>c.length),t=o.map(c=>{let i=0;const x=c.map(d=>{const p={shaderLocation:d.loc,offset:i,format:d.size===1?"float32":"float32x"+d.size};return i+=d.size*4,p});return{stepMode:c[0].name.startsWith("i")?"instance":"vertex",arrayStride:i,attributes:x}}),a=c=>f.createShaderModule({label:_+"."+c,code:`diagnostic(off, derivative_uniformity);
`+ge["./compiled/"+_+"."+c+".wgsl"]}),e={operation:"add",srcFactor:"one",dstFactor:_==="bodies"?"one-minus-src-alpha":"one"},n=await f.createRenderPipelineAsync({label:_,layout:"auto",vertex:{module:a("vert"),buffers:t},fragment:{module:a("frag"),targets:[{format:y,blend:_==="sky"?void 0:{color:e,alpha:e}}]},primitive:{topology:_==="links"?"line-list":"triangle-list"},multisample:{count:4}}),r=new Float32Array(l.uniforms.reduce((c,[,i])=>c+(i==="mat4"?16:4),0)),v=f.createBuffer({size:r.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});L.set(_,{pipeline:n,spec:l,groups:o,uniform:v,values:r,images:[]})})),R.configure({device:f,format:y,alphaMode:"opaque"}),f.lost.then(_=>A(_.message)),f.addEventListener("uncapturederror",_=>A(_.error.message));const T=f.createSampler({addressModeU:"repeat",minFilter:"linear",magFilter:"linear",mipmapFilter:"linear",maxAnisotropy:8}),z=new WeakMap,k=new WeakMap,V=f.createTexture({size:[1,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING}).createView();function N(_){const l=_.image;if(!l?.naturalWidth)return V;if(z.has(l))return z.get(l);const o=Math.floor(Math.log2(Math.max(l.width,l.height)))+1,t=f.createTexture({size:[l.width,l.height],format:"rgba8unorm",mipLevelCount:o,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});let a=l;for(let n=0;n<o;n++){const r=Math.max(1,l.width>>n),v=Math.max(1,l.height>>n);if(n){const c=new OffscreenCanvas(r,v);c.getContext("2d").drawImage(a,0,0,r,v),a=c}f.queue.copyExternalImageToTexture({source:a,flipY:!0},{texture:t,mipLevel:n},[r,v])}const e=t.createView();return z.set(l,e),e}function B(_,l){let o=k.get(_);if(!o){const t=l.map(e=>{const n=e.map(i=>_.getAttribute(i.name)),r=n.reduce((i,x)=>i+x.itemSize,0),v=new Float32Array(n[0].count*r),c=f.createBuffer({size:Math.max(4,v.byteLength),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return{attrs:n,data:v,stride:r,buffer:c,versions:n.map(()=>-1)}});let a;if(_.index){const e=_.index.array;a=f.createBuffer({size:e.byteLength+3&-4,usage:GPUBufferUsage.INDEX,mappedAtCreation:!0}),new Uint8Array(a.getMappedRange()).set(new Uint8Array(e.buffer,e.byteOffset,e.byteLength)),a.unmap()}o={buffers:t,index:a},k.set(_,o),_.addEventListener("dispose",()=>{t.forEach(e=>e.buffer.destroy()),a?.destroy(),k.delete(_)})}for(const t of o.buffers){if(t.attrs.every((e,n)=>e.version===t.versions[n]))continue;let a=0;for(const[e,n]of t.attrs.entries()){if(n.version!==t.versions[e]){if(n.itemSize===t.stride)t.data.set(n.array);else for(let r=0;r<n.count;r++)for(let v=0;v<n.itemSize;v++)t.data[r*t.stride+a+v]=n.array[r*n.itemSize+v];t.versions[e]=n.version}a+=n.itemSize}f.queue.writeBuffer(t.buffer,0,t.data)}return o}let b=1,P;const g={triangles:0,calls:0};return{capabilities:{maxTextureSize:f.limits.maxTextureDimension2D,getMaxAnisotropy:()=>8},info:{render:g},setPixelRatio:_=>{b=_},getPixelRatio:()=>b,setSize(_,l){m.width=Math.floor(_*b),m.height=Math.floor(l*b),P?.destroy(),P=f.createTexture({size:[m.width,m.height],sampleCount:4,format:y,usage:GPUTextureUsage.RENDER_ATTACHMENT})},getDrawingBufferSize:_=>_.set(m.width,m.height),render(_,l){_.updateMatrixWorld(),l.updateMatrixWorld();const o=f.createCommandEncoder(),t=o.beginRenderPass({colorAttachments:[{view:P.createView(),resolveTarget:R.getCurrentTexture().createView(),clearValue:[0,0,0,1],loadOp:"clear",storeOp:"discard"}]});g.calls=g.triangles=0;for(const a of _.children.filter(e=>e.visible).sort((e,n)=>e.renderOrder-n.renderOrder)){const e=a.geometry,n=a.material,r=e.instanceCount??1;if(!r)continue;const v=L.get(we.get(n.vertexShader)),{pipeline:c,spec:i,groups:x,values:d}=v;v.draws??=new WeakMap;let p=v.draws.get(e);if(!p){const s=f.createBuffer({size:d.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});p={uniform:s,images:[]},v.draws.set(e,p),e.addEventListener("dispose",()=>{s.destroy(),v.draws.delete(e)})}const{uniform:M}=p,O={viewMatrix:l.matrixWorldInverse,projectionMatrix:l.projectionMatrix,modelMatrix:a.matrixWorld};let q=0;for(const[s,u]of i.uniforms){const h=n.uniforms[s]?.value??O[s];typeof h=="number"?d[q]=h:h.toArray(d,q),q+=u==="mat4"?16:4}f.queue.writeBuffer(M,0,d);const S=i.textures.map(s=>N(n.uniforms[s].value));if(!p.bind||S.some((s,u)=>s!==p.images[u])){const s=[{binding:0,resource:{buffer:M}}];S.forEach((u,h)=>s.push({binding:1+h*2,resource:u},{binding:2+h*2,resource:T})),p.bind=f.createBindGroup({layout:c.getBindGroupLayout(0),entries:s}),p.images=S}t.setPipeline(c),t.setBindGroup(0,p.bind);const{buffers:H,index:F}=B(e,x);H.forEach((s,u)=>t.setVertexBuffer(u,s.buffer));const C=e.index?.count??e.attributes.position.count;F?(t.setIndexBuffer(F,e.index.array.BYTES_PER_ELEMENT===4?"uint32":"uint16"),t.drawIndexed(C,r)):t.draw(C,r),g.calls++,a.isLineSegments||(g.triangles+=C*r/3)}t.end(),f.queue.submit([o.finish()])}}}export{ye as createSpaceRenderer};
