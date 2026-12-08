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
