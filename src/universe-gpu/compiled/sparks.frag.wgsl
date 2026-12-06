struct Params {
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
