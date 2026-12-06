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
