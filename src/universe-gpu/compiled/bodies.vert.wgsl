struct Params {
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
    let _e240 = minPx;
    let _e241 = pr;
    k = max(1f, (_e240 / _e241));
    let _e245 = pr;
    let _e246 = k;
    vPx = (_e245 * _e246);
    let _e248 = mark;
    if (_e248 > 0.5f) {
        local_3 = 1f;
    } else {
        let _e254 = pr;
        let _e256 = minPx;
        local_3 = clamp((0.3f + ((0.7f * _e254) / _e256)), 0.3f, 1f);
    }
    let _e263 = local_3;
    vFade = _e263;
    let _e264 = iA_1;
    let _e268 = iA_1;
    let _e273 = iA_1;
    let _e277 = iLook_1;
    let _e283 = vPx;
    star = (((_e264.y > 4.5f) && (_e268.y < 5.5f)) || (((_e273.y < 1.5f) && (_e277.x < -0.5f)) && (_e283 < 14f)));
    let _e289 = params;
    let _e294 = star;
    let _e296 = mark;
    let _e300 = params;
    if ((((_e289.field_uStarStyle.x > 0.5f) && _e294) && (_e296 < 0.5f)) && (_e300.field_uWarp.x > 0.001f)) {
        {
            let _e306 = params;
            let _e308 = mv;
            clip = (_e306.field_projectionMatrix * _e308);
            let _e311 = params;
            let _e313 = iPos_1;
            prev = (_e311.field_uPrevVP * vec4<f32>(_e313.x, _e313.y, _e313.z, 1f));
            let _e321 = prev;
            if (_e321.w > 0.05f) {
                let _e325 = clip;
                let _e327 = clip;
                let _e331 = prev;
                let _e333 = prev;
                let _e338 = params;
                local_4 = ((((_e325.xy / vec2(_e327.w)) - (_e331.xy / vec2(_e333.w))) * _e338.field_uRes.xy) * 0.5f);
            } else {
                let _e344 = clip;
                let _e346 = clip;
                let _e350 = params;
                local_4 = (((_e344.xy / vec2(_e346.w)) * _e350.field_uRes.xy) * 0.03f);
            }
            let _e357 = local_4;
            delta = _e357;
            let _e359 = delta;
            speed = length(_e359);
            let _e362 = vPx;
            let _e363 = params;
            extent = (_e362 * _e363.field_uGlow.x);
            let _e368 = speed;
            if (_e368 > 0.05f) {
                let _e371 = delta;
                let _e372 = speed;
                local_5 = (_e371 / vec2(_e372));
            } else {
                local_5 = vec2<f32>(1f, 0f);
            }
            let _e379 = local_5;
            dir = _e379;
            let _e382 = speed;
            let _e385 = params;
            let _e390 = params;
            trail = (min(95f, ((_e382 * 3.2f) * _e385.field_uMotionScale.x)) * _e390.field_uWarp.x);
            let _e395 = trail;
            let _e396 = trail;
            let _e397 = extent;
            vStarTrail = (_e395 / (_e396 + (_e397 * 2f)));
            let _e402 = dir;
            let _e403 = position_1;
            let _e405 = extent;
            let _e406 = trail;
            let _e411 = trail;
            let _e416 = dir;
            let _e419 = dir;
            let _e422 = position_1;
            let _e425 = extent;
            offset = ((_e402 * ((_e403.x * (_e405 + (_e406 * 0.5f))) - (_e411 * 0.5f))) + ((vec2<f32>(-(_e416.y), _e419.x) * _e422.y) * _e425));
            let _e429 = clip;
            let _e431 = clip;
            let _e433 = offset;
            let _e436 = params;
            let _e440 = clip;
            let _e443 = (_e431.xy + (((_e433 * 2f) / _e436.field_uRes.xy) * _e440.w));
            clip.x = _e443.x;
            clip.y = _e443.y;
            let _e448 = clip;
            gl_Position = _e448;
            return;
        }
    }
    let _e449 = mv;
    let _e451 = mv;
    let _e453 = position_1;
    let _e455 = iA_1;
    let _e458 = k;
    let _e460 = params;
    let _e464 = extentScale;
    let _e466 = (_e451.xy + ((((_e453.xy * _e455.x) * _e458) * _e460.field_uGlow.x) * _e464));
    mv.x = _e466.x;
    mv.y = _e466.y;
    let _e471 = params;
    let _e473 = mv;
    gl_Position = (_e471.field_projectionMatrix * _e473);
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
