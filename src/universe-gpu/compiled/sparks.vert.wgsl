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
