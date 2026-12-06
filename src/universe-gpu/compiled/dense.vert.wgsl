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
