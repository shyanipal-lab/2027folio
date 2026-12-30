import{r as G,j as se}from"./index-BjFugg0o.js";function qt(e){let t=e.replace("#","");(t.length===3||t.length===4)&&(t=t.split("").map(r=>r+r).join(""));const a=t.length>=8?parseInt(t.slice(6,8),16)/255:1;return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255,a]}function Bo(e,t,a){e/=255,t/=255,a/=255;const r=Math.max(e,t,a),o=Math.min(e,t,a),i=r-o;let n=0;const l=r===0?0:i/r;return i!==0&&(r===e?n=((t-a)/i+6)%6:r===t?n=(a-e)/i+2:n=(e-t)/i+4,n/=6),[n,l,r]}function Eo(e,t,a){const r=Math.floor(e*6),o=e*6-r,i=a*(1-t),n=a*(1-o*t),l=a*(1-(1-o)*t);let s=0,c=0,u=0;switch(r%6){case 0:s=a,c=l,u=i;break;case 1:s=n,c=a,u=i;break;case 2:s=i,c=a,u=l;break;case 3:s=i,c=n,u=a;break;case 4:s=l,c=i,u=a;break;case 5:s=a,c=i,u=n;break}return[Math.round(s*255),Math.round(c*255),Math.round(u*255)]}const fa=66,ma=66,pa=1500,ga=1,Qt=16,xa=96,va=2,wa=0,ba=1,Ve={colorBack:"#00000000",speed:1,repetition:1.5,softness:.05,shiftRed:.3,shiftBlue:.3,distortion:.1,contour:.4,angle:90,shape:wa,scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0,fit:ba},ya={name:"chromatic",modes:{dark:{...Ve,colorTint:"#88ccff2e",shiftRed:.75,shiftBlue:.75,repetition:2,softness:.09,shaderOpacity:1},light:{...Ve,colorTint:"#66b0ff99",shiftRed:.6,shiftBlue:.6,shaderOpacity:1}}},Ma={name:"silver",modes:{dark:{...Ve,colorTint:"#ffffff66",shaderOpacity:.88},light:{...Ve,colorTint:"#ffffff40",shaderOpacity:1}}},_a={name:"gold",modes:{dark:{...Ve,colorTint:"#ffcc55cc",speed:.85,shaderOpacity:.92},light:{...Ve,colorTint:"#f7d488aa",shaderOpacity:1}}},Oo={chromatic:ya,silver:Ma,gold:_a},Ra=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,Ca=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,ka=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,Sa=`
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
    -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0))
    + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy),
      dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`,Ta=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec2 u_resolution;
uniform float u_time;

uniform vec4 u_colorBack;
uniform vec4 u_colorTint;

uniform float u_softness;
uniform float u_repetition;
uniform float u_shiftRed;
uniform float u_shiftBlue;
uniform float u_distortion;
uniform float u_contour;
uniform float u_angle;

uniform float u_shape;
uniform bool u_isImage;

in vec2 v_objectUV;
in vec2 v_responsiveUV;
in vec2 v_responsiveBoxGivenSize;
in vec2 v_imageUV;

out vec4 fragColor;

${Ra}
${Ca}
${Sa}

float getColorChanges(float c1, float c2, float stripe_p, vec3 w, float blur, float bump, float tint) {

  float ch = mix(c2, c1, smoothstep(.0, 2. * blur, stripe_p));

  float border = w[0];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  if (u_isImage == true) {
    bump = smoothstep(.2, .8, bump);
  }
  border = w[0] + .4 * (1. - bump) * w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + .5 * (1. - bump) * w[1];
  ch = mix(ch, c2, smoothstep(border, border + 2. * blur, stripe_p));

  border = w[0] + w[1];
  ch = mix(ch, c1, smoothstep(border, border + 2. * blur, stripe_p));

  float gradient_t = (stripe_p - w[0] - w[1]) / w[2];
  float gradient = mix(c1, c2, smoothstep(0., 1., gradient_t));
  ch = mix(ch, gradient, smoothstep(border, border + .5 * blur, stripe_p));

  // Tint color is applied with color burn blending
  ch = mix(ch, 1. - min(1., (1. - ch) / max(tint, 0.0001)), u_colorTint.a);
  return ch;
}

float getImgFrame(vec2 uv, float th) {
  float frame = 1.;
  frame *= smoothstep(0., th, uv.y);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.y);
  frame *= smoothstep(0., th, uv.x);
  frame *= 1.0 - smoothstep(1. - th, 1., uv.x);
  return frame;
}

float blurEdge3x3(sampler2D tex, vec2 uv, vec2 dudx, vec2 dudy, float radius, float centerSample) {
  vec2 texel = 1.0 / vec2(textureSize(tex, 0));
  vec2 r = radius * texel;

  float w1 = 1.0, w2 = 2.0, w4 = 4.0;
  float norm = 16.0;
  float sum = w4 * centerSample;

  sum += w2 * textureGrad(tex, uv + vec2(0.0, -r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(0.0, r.y), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(-r.x, 0.0), dudx, dudy).r;
  sum += w2 * textureGrad(tex, uv + vec2(r.x, 0.0), dudx, dudy).r;

  sum += w1 * textureGrad(tex, uv + vec2(-r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, -r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(-r.x, r.y), dudx, dudy).r;
  sum += w1 * textureGrad(tex, uv + vec2(r.x, r.y), dudx, dudy).r;

  return sum / norm;
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

void main() {

  const float firstFrameOffset = 2.8;
  float t = .3 * (u_time + firstFrameOffset);

  vec2 uv = v_imageUV;
  vec2 dudx = dFdx(v_imageUV);
  vec2 dudy = dFdy(v_imageUV);
  vec4 img = textureGrad(u_image, uv, dudx, dudy);

  if (u_isImage == false) {
    uv = v_objectUV + .5;
    uv.y = 1. - uv.y;
  }

  float cycleWidth = u_repetition;
  float edge = 0.;
  float contOffset = 1.;

  vec2 rotatedUV = uv - vec2(.5);
  float angle = (-u_angle + 70.) * PI / 180.;
  float cosA = cos(angle);
  float sinA = sin(angle);
  rotatedUV = vec2(
  rotatedUV.x * cosA - rotatedUV.y * sinA,
  rotatedUV.x * sinA + rotatedUV.y * cosA
  ) + vec2(.5);

  if (u_isImage == true) {
    float edgeRaw = img.r;
    edge = blurEdge3x3(u_image, uv, dudx, dudy, 6., edgeRaw);
    edge = pow(edge, 1.6);
    edge *= mix(0.0, 1.0, smoothstep(0.0, 0.4, u_contour));
  } else {
    if (u_shape < 1.) {
      // full-fill on canvas
      vec2 borderUV = v_responsiveUV + .5;
      float ratio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
      vec2 mask = min(borderUV, 1. - borderUV);
      vec2 pixel_thickness = min(250. / v_responsiveBoxGivenSize, vec2(.5));
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);

      uv = v_responsiveUV;
      if (ratio > 1.) {
        uv.y /= ratio;
      } else {
        uv.x *= ratio;
      }
      uv += .5;
      uv.y = 1. - uv.y;

      cycleWidth *= 2.;
      contOffset = 1.5;

    } else if (u_shape < 2.) {
      // circle
      vec2 shapeUV = uv - .5;
      shapeUV *= .67;
      edge = pow(clamp(3. * length(shapeUV), 0., 1.), 18.);
    } else if (u_shape < 3.) {
      // daisy
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.68;

      float r = length(shapeUV) * 2.;
      float a = atan(shapeUV.y, shapeUV.x) + .2;
      r *= (1. + .05 * sin(3. * a + 2. * t));
      float f = abs(cos(a * 3.));
      edge = smoothstep(f, f + .7, r);
      edge *= edge;

      uv *= .8;
      cycleWidth *= 1.6;

    } else if (u_shape < 4.) {
      // diamond
      vec2 shapeUV = uv - .5;
      shapeUV = rotate(shapeUV, .25 * PI);
      shapeUV *= 1.42;
      shapeUV += .5;
      vec2 mask = min(shapeUV, 1. - shapeUV);
      vec2 pixel_thickness = vec2(.15);
      float maskX = smoothstep(0.0, pixel_thickness.x, mask.x);
      float maskY = smoothstep(0.0, pixel_thickness.y, mask.y);
      maskX = pow(maskX, .25);
      maskY = pow(maskY, .25);
      edge = clamp(1. - maskX * maskY, 0., 1.);
    } else if (u_shape < 5.) {
      // metaballs
      vec2 shapeUV = uv - .5;
      shapeUV *= 1.3;
      edge = 0.;
      for (int i = 0; i < 5; i++) {
        float fi = float(i);
        float speed = 1.5 + 2./3. * sin(fi * 12.345);
        float angle = -fi * 1.5;
        vec2 dir1 = vec2(cos(angle), sin(angle));
        vec2 dir2 = vec2(cos(angle + 1.57), sin(angle + 1.));
        vec2 traj = .4 * (dir1 * sin(t * speed + fi * 1.23) + dir2 * cos(t * (speed * 0.7) + fi * 2.17));
        float d = length(shapeUV + traj);
        edge += pow(1.0 - clamp(d, 0.0, 1.0), 4.0);
      }
      edge = 1. - smoothstep(.65, .9, edge);
      edge = pow(edge, 4.);
    }

    edge = mix(smoothstep(.9 - 2. * fwidth(edge), .9, edge), edge, smoothstep(0.0, 0.4, u_contour));

  }

  float opacity = 0.;
  if (u_isImage == true) {
    opacity = img.g;
    float frame = getImgFrame(v_imageUV, 0.);
    opacity *= frame;
  } else {
    opacity = 1. - smoothstep(.9 - 2. * fwidth(edge), .9, edge);
    if (u_shape < 2.) {
      edge = 1.2 * edge;
    } else if (u_shape < 5.) {
      edge = 1.8 * pow(edge, 1.5);
    }
  }

  float diagBLtoTR = rotatedUV.x - rotatedUV.y;
  float diagTLtoBR = rotatedUV.x + rotatedUV.y;

  vec3 color = vec3(0.);
  vec3 color1 = vec3(.98, 0.98, 1.);
  vec3 color2 = vec3(.1, .1, .1 + .1 * smoothstep(.7, 1.3, diagTLtoBR));

  vec2 grad_uv = uv - .5;

  float dist = length(grad_uv + vec2(0., .2 * diagBLtoTR));
  grad_uv = rotate(grad_uv, (.25 - .2 * diagBLtoTR) * PI);
  float direction = grad_uv.x;

  float bump = pow(1.8 * dist, 1.2);
  bump = 1. - bump;
  bump *= pow(uv.y, .3);


  float thin_strip_1_ratio = .12 / cycleWidth * (1. - .4 * bump);
  float thin_strip_2_ratio = .07 / cycleWidth * (1. + .4 * bump);
  float wide_strip_ratio = (1. - thin_strip_1_ratio - thin_strip_2_ratio);

  float thin_strip_1_width = cycleWidth * thin_strip_1_ratio;
  float thin_strip_2_width = cycleWidth * thin_strip_2_ratio;

  float noise = snoise(uv - t);

  edge += (1. - edge) * u_distortion * noise;

  direction += diagBLtoTR;
  float contour = 0.;
  direction -= 2. * noise * diagBLtoTR * (smoothstep(0., 1., edge) * (1.0 - smoothstep(0., 1., edge)));
  direction *= mix(1., 1. - edge, smoothstep(.5, 1., u_contour));
  direction -= 1.7 * edge * smoothstep(.5, 1., u_contour);
  direction += .2 * pow(u_contour, 4.) * (1.0 - smoothstep(0., 1., edge));

  bump *= clamp(pow(uv.y, .1), .3, 1.);
  direction *= (.1 + (1.1 - edge) * bump);

  direction *= (.4 + .6 * (1.0 - smoothstep(.5, 1., edge)));
  direction += .18 * (smoothstep(.1, .2, uv.y) * (1.0 - smoothstep(.2, .4, uv.y)));
  direction += .03 * (smoothstep(.1, .2, 1. - uv.y) * (1.0 - smoothstep(.2, .4, 1. - uv.y)));

  direction *= (.5 + .5 * pow(uv.y, 2.));
  direction *= cycleWidth;
  direction -= t;


  float colorDispersion = (1. - bump);
  colorDispersion = clamp(colorDispersion, 0., 1.);
  float dispersionRed = colorDispersion;
  dispersionRed += .03 * bump * noise;
  dispersionRed += 5. * (smoothstep(-.1, .2, uv.y) * (1.0 - smoothstep(.1, .5, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, 1., bump)));
  dispersionRed -= diagBLtoTR;

  float dispersionBlue = colorDispersion;
  dispersionBlue *= 1.3;
  dispersionBlue += (smoothstep(0., .4, uv.y) * (1.0 - smoothstep(.1, .8, uv.y))) * (smoothstep(.4, .6, bump) * (1.0 - smoothstep(.4, .8, bump)));
  dispersionBlue -= .2 * edge;

  dispersionRed *= (u_shiftRed / 20.);
  dispersionBlue *= (u_shiftBlue / 20.);

  float blur = 0.;
  float rExtraBlur = 0.;
  float gExtraBlur = 0.;
  if (u_isImage == true) {
    float softness = 0.05 * u_softness;
    blur = softness + .5 * smoothstep(1., 10., u_repetition) * smoothstep(.0, 1., edge);
    float smallCanvasT = 1.0 - smoothstep(100., 500., min(u_resolution.x, u_resolution.y));
    blur += smallCanvasT * smoothstep(.0, 1., edge);
    rExtraBlur = softness * (0.05 + .1 * (u_shiftRed / 20.) * bump);
    gExtraBlur = softness * 0.05 / max(0.001, abs(1. - diagBLtoTR));
  } else {
    blur = u_softness / 15. + .3 * contour;
  }

  vec3 w = vec3(thin_strip_1_width, thin_strip_2_width, wide_strip_ratio);
  w[1] -= .02 * smoothstep(.0, 1., edge + bump);
  float stripe_r = fract(direction + dispersionRed);
  float r = getColorChanges(color1.r, color2.r, stripe_r, w, blur + fwidth(stripe_r) + rExtraBlur, bump, u_colorTint.r);
  float stripe_g = fract(direction);
  float g = getColorChanges(color1.g, color2.g, stripe_g, w, blur + fwidth(stripe_g) + gExtraBlur, bump, u_colorTint.g);
  float stripe_b = fract(direction - dispersionBlue);
  float b = getColorChanges(color1.b, color2.b, stripe_b, w, blur + fwidth(stripe_b), bump, u_colorTint.b);

  color = vec3(r, g, b);
  color *= opacity;

  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  color = color + bgColor * (1. - opacity);
  opacity = opacity + u_colorBack.a * (1. - opacity);

  ${ka}

  fragColor = vec4(color, opacity);
}
`,Ba=`#version 300 es
precision mediump float;

layout(location = 0) in vec4 a_position;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_imageAspectRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

out vec2 v_objectUV;
out vec2 v_objectBoxSize;
out vec2 v_responsiveUV;
out vec2 v_responsiveBoxGivenSize;
out vec2 v_patternUV;
out vec2 v_patternBoxSize;
out vec2 v_imageUV;

vec3 getBoxSize(float boxRatio, vec2 givenBoxSize) {
  vec2 box = vec2(0.);
  // fit = none
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) { // fit = contain
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) { // fit = cover
    box.x = boxRatio * max(u_resolution.x / boxRatio, u_resolution.y);
  }
  box.y = box.x / boxRatio;
  return vec3(box, noFitBoxWidth);
}

void main() {
  gl_Position = a_position;

  vec2 uv = gl_Position.xy * .5;
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * 3.14159265358979323846 / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);


  // ===================================================

  float fixedRatio = 1.;
  vec2 fixedRatioBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  v_objectBoxSize = getBoxSize(fixedRatio, fixedRatioBoxGivenSize).xy;
  vec2 objectWorldScale = u_resolution.xy / v_objectBoxSize;

  v_objectUV = uv;
  v_objectUV *= objectWorldScale;
  v_objectUV += boxOrigin * (objectWorldScale - 1.);
  v_objectUV += graphicOffset;
  v_objectUV /= u_scale;
  v_objectUV = graphicRotation * v_objectUV;

  // ===================================================

  v_responsiveBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float responsiveRatio = v_responsiveBoxGivenSize.x / v_responsiveBoxGivenSize.y;
  vec2 responsiveBoxSize = getBoxSize(responsiveRatio, v_responsiveBoxGivenSize).xy;
  vec2 responsiveBoxScale = u_resolution.xy / responsiveBoxSize;

  v_responsiveUV = uv;
  v_responsiveUV *= responsiveBoxScale;
  v_responsiveUV += boxOrigin * (responsiveBoxScale - 1.);
  v_responsiveUV += graphicOffset;
  v_responsiveUV /= u_scale;
  v_responsiveUV.x *= responsiveRatio;
  v_responsiveUV = graphicRotation * v_responsiveUV;
  v_responsiveUV.x /= responsiveRatio;

  // ===================================================

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 patternBoxGivenSize = vec2(
  (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
  (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

  vec3 boxSizeData = getBoxSize(patternBoxRatio, patternBoxGivenSize);
  v_patternBoxSize = boxSizeData.xy;
  float patternBoxNoFitBoxWidth = boxSizeData.z;
  vec2 patternBoxScale = u_resolution.xy / v_patternBoxSize;

  v_patternUV = uv;
  v_patternUV += graphicOffset / patternBoxScale;
  v_patternUV += boxOrigin;
  v_patternUV -= boxOrigin / patternBoxScale;
  v_patternUV *= u_resolution.xy;
  v_patternUV /= u_pixelRatio;
  if (u_fit > 0.) {
    v_patternUV *= (patternBoxNoFitBoxWidth / v_patternBoxSize.x);
  }
  v_patternUV /= u_scale;
  v_patternUV = graphicRotation * v_patternUV;
  v_patternUV += boxOrigin / patternBoxScale;
  v_patternUV -= boxOrigin;
  // x100 is a default multiplier between vertex and fragmant shaders
  // we use it to avoid UV presision issues
  v_patternUV *= .01;

  // ===================================================

  vec2 imageBoxSize;
  if (u_fit == 1.) { // contain
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) { // cover
    imageBoxSize.x = max(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else {
    imageBoxSize.x = min(10.0, 10.0 / u_imageAspectRatio * u_imageAspectRatio);
  }
  imageBoxSize.y = imageBoxSize.x / u_imageAspectRatio;
  vec2 imageBoxScale = u_resolution.xy / imageBoxSize;

  v_imageUV = uv;
  v_imageUV *= imageBoxScale;
  v_imageUV += boxOrigin * (imageBoxScale - 1.);
  v_imageUV += graphicOffset;
  v_imageUV /= u_scale;
  v_imageUV.x *= u_imageAspectRatio;
  v_imageUV = graphicRotation * v_imageUV;
  v_imageUV.x /= u_imageAspectRatio;

  v_imageUV += .5;
  v_imageUV.y = 1. - v_imageUV.y;
}`,Ea=Ta;function Jt(e,t,a){const r=e.createShader(t);if(!r)throw new Error("metal-fx: gl.createShader returned null");if(e.shaderSource(r,a),e.compileShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS)){const o=e.getShaderInfoLog(r);throw e.deleteShader(r),new Error(`metal-fx: shader compile failed: ${o??"(no info log)"}`)}return r}function Oa(e,t,a){const r=e.createProgram();if(!r)throw new Error("metal-fx: gl.createProgram returned null");if(e.attachShader(r,t),e.attachShader(r,a),e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS)){const o=e.getProgramInfoLog(r);throw e.deleteProgram(r),new Error(`metal-fx: program link failed: ${o??"(no info log)"}`)}return r}const Ao=140,Io=40,Po=1.6,Fo=1.3;let x=null,Oe=null;function Uo(){var e;if(Oe!==null)return Oe;if(typeof document>"u")return Oe=!1;try{const t=document.createElement("canvas").getContext("webgl2");Oe=!!t,(e=t==null?void 0:t.getExtension("WEBGL_lose_context"))==null||e.loseContext()}catch{Oe=!1}return Oe}let kt=null;function Aa(e){kt=e}const Ia=["u_resolution","u_time","u_pixelRatio","u_colorBack","u_colorTint","u_repetition","u_softness","u_shiftRed","u_shiftBlue","u_distortion","u_contour","u_angle","u_shape","u_isImage","u_image","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_imageAspectRatio"];function Kt(e){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);const t=Jt(e,e.VERTEX_SHADER,Ba),a=Jt(e,e.FRAGMENT_SHADER,Ea),r=Oa(e,t,a);e.useProgram(r);const o=e.createBuffer();if(!o)throw new Error("metal-fx: gl.createBuffer returned null");e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);const i=e.getAttribLocation(r,"a_position");e.enableVertexAttribArray(i),e.vertexAttribPointer(i,2,e.FLOAT,!1,0,0);const n={};for(const s of Ia)n[s]=e.getUniformLocation(r,s);const l=e.createTexture();return l&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,l),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),n.u_image&&e.uniform1i(n.u_image,0)),{program:r,buffer:o,uniforms:n,dummyTexture:l}}function Lo(){if(x)return x;const e=Math.min(va,typeof window<"u"&&window.devicePixelRatio||1),t=Math.round(xa*e),a=typeof OffscreenCanvas<"u";let r,o;if(a)r=new OffscreenCanvas(t,t),o=r.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});else{const d=document.createElement("canvas");d.width=t,d.height=t,o=d.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!0}),r=d}if(!o)throw new Error("metal-fx: WebGL2 not supported");const{program:i,buffer:n,uniforms:l,dummyTexture:s}=Kt(o),c=d=>{d.preventDefault(),x&&(x.contextLost=!0)},u=()=>{if(!x)return;const d=Kt(x.gl);x.program=d.program,x.buffer=d.buffer,x.uniforms=d.uniforms,x.dummyTexture=d.dummyTexture,x.presetDirty=!0,x.contextLost=!1,kt==null||kt()};return r.addEventListener("webglcontextlost",c,!1),r.addEventListener("webglcontextrestored",u,!1),x={glCanvas:r,gl:o,program:i,buffer:n,uniforms:l,dummyTexture:s,preset:Oo.chromatic.modes.dark,presetDirty:!0,contextLost:!1,useOffscreen:a,frameBitmap:null,startMs:performance.now(),pausedMs:0,pausedAtMs:null,rafId:0,dpr:e,instances:new Set,frameCount:0,glowQueue:[],glowIdx:0,glowSkip:0,glowPixels:new Uint8Array(t*t*4),glowPixelsW:t,glowPixelsH:t},x}function Pa(){var e;if(!x)return;const{gl:t,program:a,buffer:r,frameBitmap:o,dummyTexture:i}=x;try{o==null||o.close(),t.deleteBuffer(r),t.deleteProgram(a),i&&t.deleteTexture(i),(e=t.getExtension("WEBGL_lose_context"))==null||e.loseContext()}catch{}x=null}let Zt=0;function Fa(){if(!x)return;const e=performance.now();if(e-Zt<pa)return;Zt=e;const{gl:t,glCanvas:a}=x,r=a.width,o=a.height;(x.glowPixelsW!==r||x.glowPixelsH!==o)&&(x.glowPixelsW=r,x.glowPixelsH=o,x.glowPixels=new Uint8Array(r*o*4)),t.readPixels(0,0,r,o,t.RGBA,t.UNSIGNED_BYTE,x.glowPixels)}const Ae={bx:0,by:0};function Gt(e,t,a){if(!x)return Ae.bx=0,Ae.by=0,Ae;const{glCanvas:r}=x,o=r.width,i=r.height,n=e.dpr,l=e.cssWidth*n,s=e.cssHeight*n,c=Ao*n,u=Io*n;let d=l*(o/c)/e.shaderScale,f=s*(i/u)/e.shaderScale;d>o&&(d=o),f>i&&(f=i);const m=(o-d)/2,g=(i-f)/2,p=m+t/e.cssWidth*d,M=g+a/e.cssHeight*f;return Ae.bx=Math.round(p),Ae.by=Math.round(i-1-M),Ae}const ce={r:0,g:0,b:0,lum:0,count:0};function zo(e,t,a,r,o,i){const n=Math.max(1,i|0),l=Math.max(0,r-n),s=Math.min(t,r+n+1),c=Math.max(0,o-n),u=Math.min(a,o+n+1);ce.r=0,ce.g=0,ce.b=0,ce.lum=0,ce.count=0;for(let d=c;d<u;d++){const f=d*t;for(let m=l;m<s;m++){const g=(f+m)*4;ce.r+=e[g],ce.g+=e[g+1],ce.b+=e[g+2],ce.lum+=(.2126*e[g]+.7152*e[g+1]+.0722*e[g+2])/255,ce.count++}}return ce}const J={r:255,g:255,b:255};function St(e,t,a,r){if(!x)return 0;const o=Gt(e,t,a),i=zo(x.glowPixels,x.glowPixelsW,x.glowPixelsH,o.bx,o.by,r);return i.count>0?i.lum/i.count:0}function No(e,t,a,r){if(!x)return J.r=255,J.g=255,J.b=255,J;const o=Gt(e,t,a),i=zo(x.glowPixels,x.glowPixelsW,x.glowPixelsH,o.bx,o.by,r);return i.count===0?(J.r=255,J.g=255,J.b=255,J):(J.r=i.r/i.count,J.g=i.g/i.count,J.b=i.b/i.count,J)}function Ua(e,t,a,r){if(!x)return J.r=255,J.g=255,J.b=255,J;const o=Gt(e,t,a),{glowPixels:i,glowPixelsW:n,glowPixelsH:l}=x,s=Math.max(1,r|0),c=Math.max(0,o.bx-s),u=Math.min(n,o.bx+s+1),d=Math.max(0,o.by-s),f=Math.min(l,o.by+s+1);let m=-1;J.r=255,J.g=255,J.b=255;for(let g=d;g<f;g++){const p=g*n;for(let M=c;M<u;M++){const b=(p+M)*4,v=i[b],h=i[b+1],y=i[b+2],w=Math.max(v,h,y),B=Math.min(v,h,y),A=(w>0?(w-B)/w:0)*(.35+.65*(w/255));A>m&&(m=A,J.r=v,J.g=h,J.b=y)}}return J}const mt=14,eo=1.5,pt={x:0,y:0};function We(e=512){return{xy:new Float32Array(e*2),n:0}}function De(e,t,a,r,o,i,n=We()){o=Math.max(0,Math.min(o,Math.min(a,r)/2));const l=4*(mt+1)+Math.ceil(2*(a+r)/eo)+8;n.xy.length<l*2&&(n.xy=new Float32Array(l*2));const s=n.xy;let c=0;const u=(m,g)=>{i?(i(m,g,pt),s[c*2]=pt.x,s[c*2+1]=pt.y):(s[c*2]=m,s[c*2+1]=g),c++},d=(m,g,p,M)=>{const b=Math.hypot(p-m,M-g),v=Math.max(1,Math.ceil(b/eo));for(let h=0;h<v;h++){const y=h/v;u(m+(p-m)*y,g+(M-g)*y)}},f=(m,g,p,M)=>{for(let b=0;b<=mt;b++){const v=p+(M-p)*(b/mt);u(m+o*Math.cos(v),g+o*Math.sin(v))}};return d(e+o,t,e+a-o,t),f(e+a-o,t+o,-Math.PI/2,0),d(e+a,t+o,e+a,t+r-o),f(e+a-o,t+r-o,0,Math.PI/2),d(e+a-o,t+r,e+o,t+r),f(e+o,t+r-o,Math.PI/2,Math.PI),d(e,t+r-o,e,t+o),f(e+o,t+o,Math.PI,1.5*Math.PI),n.n=c,n}Aa(()=>{x&&x.instances.size>0&&x.pausedAtMs===null&&Ze()});typeof document<"u"&&document.addEventListener("visibilitychange",()=>{!x||x.pausedAtMs!==null||x.contextLost||(document.hidden?Go():x.instances.size>0&&Ze())});function La(e){const t=Lo(),a=e.hostCanvas.getContext("2d",{alpha:!0});if(!a)throw new Error("metal-fx: canvas 2D context unavailable");const r=e.scale??1,o={canvas:e.hostCanvas,ctx:a,cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius,kind:e.kind,ringCssPx:e.ringCssPx??(e.kind==="circle"?2:1)*r,shaderScale:e.shaderScale??(e.kind==="circle"?Fo:Po)*r,opacityMul:e.opacityMul??1,glowGain:e.glowGain??1,visible:!0,paused:e.paused??!1,everCopied:!1,frozen:null,dpr:typeof window<"u"&&window.devicePixelRatio||1,scale:r,onAfterFrame:e.onAfterFrame,onComposite:e.onComposite,onFirstCopy:e.onFirstCopy,mask:e.mask??null,deform:null,deformLayers:null,overscan:0,cursorLight:null,glowFast:!1,rawCanvas:null,wantRaw:!1,ringCanvas:null,wantRing:!1};return Ht(o),t.instances.add(o),t.rafId===0&&t.pausedAtMs===null&&Ze(),o}function za(e){if(!x)return;x.instances.delete(e);const t=x.glowQueue.indexOf(e);t!==-1&&x.glowQueue.splice(t,1),x.instances.size===0&&(Go(),Pa())}function Na(e){x&&(x.glowQueue.includes(e)||x.glowQueue.push(e))}function Va(e){if(!x)return;const t=x.glowQueue.indexOf(e);t!==-1&&x.glowQueue.splice(t,1)}function Ie(e,t){let a=!1;t.mask!==void 0&&(e.mask=t.mask),t.cssWidth!==void 0&&t.cssWidth!==e.cssWidth&&(e.cssWidth=t.cssWidth,a=!0),t.cssHeight!==void 0&&t.cssHeight!==e.cssHeight&&(e.cssHeight=t.cssHeight,a=!0),t.cornerRadius!==void 0&&(e.cornerRadius=t.cornerRadius),t.scale!==void 0&&(e.scale=t.scale),t.kind!==void 0&&t.kind!==e.kind&&(e.kind=t.kind,t.shaderScale===void 0&&(e.shaderScale=(t.kind==="circle"?Fo:Po)*e.scale),t.ringCssPx===void 0&&(e.ringCssPx=(t.kind==="circle"?2:1)*e.scale)),t.shaderScale!==void 0&&(e.shaderScale=t.shaderScale),t.ringCssPx!==void 0&&(e.ringCssPx=t.ringCssPx),t.opacityMul!==void 0&&(e.opacityMul=t.opacityMul),t.glowGain!==void 0&&(e.glowGain=t.glowGain),t.paused!==void 0&&t.paused!==e.paused&&(e.paused=t.paused,t.paused?Vo(e):e.frozen=null,!t.paused&&x&&x.rafId===0&&x.pausedAtMs===null&&!x.contextLost&&Ze()),a&&Ht(e)}function Wa(e,t){e.visible=t,t&&x&&x.rafId===0&&x.pausedAtMs===null&&!x.contextLost&&Ze()}function Da(e){return(typeof window<"u"&&window.devicePixelRatio||1)===e.dpr?!1:(Ht(e),Wo(e),!0)}function Ga(e,t){const a=Lo();a.preset=Oo[e].modes[t],a.presetDirty=!0}let ke=null;function Ha(e){ke=e}function gt(e,t){!ke||!x||!e.visible||e.paused||x.glowQueue.includes(e)&&(e.glowFast=!!ke(e,t))}function Ht(e){e.dpr=typeof window<"u"&&window.devicePixelRatio||1;const t=e.overscan,a=Math.max(1,Math.round((e.cssWidth+2*t)*e.dpr)),r=Math.max(1,Math.round((e.cssHeight+2*t)*e.dpr));e.canvas.width!==a&&(e.canvas.width=a),e.canvas.height!==r&&(e.canvas.height=r);const o=e.canvas.style;t>0?(o.left=`${-t}px`,o.top=`${-t}px`,o.width=`calc(100% + ${2*t}px)`,o.height=`calc(100% + ${2*t}px)`,o.borderRadius="0"):o.left!==""&&(o.left="",o.top="",o.width="100%",o.height="100%",o.borderRadius="")}function $a(e){const{ctx:t,dpr:a,canvas:r}=e,o=e.ringCssPx*a,i=r.width,n=r.height,l=Math.max(0,(e.cornerRadius-e.ringCssPx)*a);t.save(),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.beginPath(),t.roundRect(o,o,i-2*o,n-2*o,l),t.fill(),t.restore()}const Xa=We();function Re(e,t,a,r,o,i,n,l){const{xy:s,n:c}=De(t,a,r,o,i,n,Xa);e.beginPath();for(let u=0;u<c;u++)u===0?e.moveTo(s[0]*l,s[1]*l):e.lineTo(s[u*2]*l,s[u*2+1]*l);e.closePath()}function Vo(e){if(!x)return null;const t=x.frameBitmap??x.glCanvas,a=x.glCanvas.width,r=x.glCanvas.height;if(a<1||r<1)return null;let o=e.frozen;o||(o=document.createElement("canvas"),e.frozen=o),(o.width!==a||o.height!==r)&&(o.width=a,o.height=r);const i=o.getContext("2d");return i?(i.clearRect(0,0,a,r),i.drawImage(t,0,0),o):(e.frozen=null,null)}function Wo(e){var t,a;if(!x)return;const r=(e.paused?e.frozen??Vo(e):null)??x.frameBitmap??x.glCanvas,o=e.dpr,i=e.canvas.width,n=e.canvas.height;if(i<1||n<1)return;const l=Math.max(1,Math.round(e.cssWidth*o)),s=Math.max(1,Math.round(e.cssHeight*o)),c=e.overscan*o,u=r.width,d=r.height,f=Ao*o,m=Io*o;let g=l*(u/f)/e.shaderScale,p=s*(d/m)/e.shaderScale;g>u&&(g=u),p>d&&(p=d);const M=Math.max(0,(u-g)/2),b=Math.max(0,(d-p)/2),v=e.opacityMul*x.preset.shaderOpacity,h=e.ctx;h.clearRect(0,0,i,n);const y=e.deform;if(e.mask){if(v<1&&(h.globalAlpha=v),h.drawImage(r,M,b,g,p,0,0,i,n),v<1&&(h.globalAlpha=1),e.wantRaw){let w=e.rawCanvas;w||(w=document.createElement("canvas"),e.rawCanvas=w),(w.width!==i||w.height!==n)&&(w.width=i,w.height=n);const B=w.getContext("2d");B&&(B.clearRect(0,0,i,n),B.drawImage(e.canvas,0,0))}h.save(),h.globalCompositeOperation="destination-in",h.fillStyle="#000",e.mask(h,i,n,o),h.restore(),h.globalCompositeOperation="source-over"}else if(!y)v<1&&(h.globalAlpha=v),h.drawImage(r,M,b,g,p,0,0,i,n),v<1&&(h.globalAlpha=1),$a(e);else{const w=e.cssWidth,B=e.cssHeight,A=e.cornerRadius,F=e.ringCssPx,E=e.deformLayers;h.save(),h.translate(c,c);const X=l/g,U=s/p,z=Math.min(u,g*(l+2*c)/l),C=Math.min(d,p*(s+2*c)/s),D=Math.max(0,(u-z)/2),Y=Math.max(0,(d-C)/2),H=z*X,k=C*U;if(v<1&&(h.globalAlpha=v),h.drawImage(r,D,Y,z,C,l/2-H/2,s/2-k/2,H,k),v<1&&(h.globalAlpha=1),h.globalCompositeOperation="destination-in",Re(h,0,0,w,B,A,y,o),h.fillStyle="#000",h.fill(),h.globalCompositeOperation="destination-out",Re(h,F,F,w-2*F,B-2*F,Math.max(0,A-F),y,o),h.fill(),e.wantRing){let _=e.ringCanvas;_||(_=document.createElement("canvas"),e.ringCanvas=_),(_.width!==i||_.height!==n)&&(_.width=i,_.height=n);const S=_.getContext("2d");S&&(S.setTransform(1,0,0,1,0,0),S.globalCompositeOperation="source-over",S.clearRect(0,0,i,n),S.translate(c,c),v<1&&(S.globalAlpha=v),S.drawImage(r,D,Y,z,C,l/2-H/2,s/2-k/2,H,k),S.globalAlpha=1,S.globalCompositeOperation="destination-out",Re(S,F,F,w-2*F,B-2*F,Math.max(0,A-F),y,o),S.fillStyle="#000",S.fill(),S.globalCompositeOperation="source-over",S.setTransform(1,0,0,1,0,0))}if(E!=null&&E.hairline){const _=E.hairline;h.globalCompositeOperation="destination-over",Re(h,_.inset,_.inset,w-2*_.inset,B-2*_.inset,Math.max(0,A-_.inset),y,o),h.lineWidth=_.width*o,h.strokeStyle=_.color,h.stroke()}if(E!=null&&E.fill&&(h.globalCompositeOperation="destination-over",Re(h,0,0,w,B,A,y,o),h.fillStyle=E.fill,h.fill()),E!=null&&E.rim){const _=E.rim;h.globalCompositeOperation="source-over",h.save(),Re(h,0,0,w,B,A,y,o),h.clip();const S=_.inset+_.width/2;Re(h,S,S,w-2*S,B-2*S,Math.max(0,A-S),y,o),h.lineWidth=_.width*o,h.strokeStyle=_.color,h.stroke(),h.restore()}h.restore(),h.globalCompositeOperation="source-over"}if((t=e.onComposite)==null||t.call(e),e.onFirstCopy){const w=e.onFirstCopy;e.onFirstCopy=void 0,w()}(a=e.onAfterFrame)==null||a.call(e)}function Ya(){if(!x)return;const{gl:e,uniforms:t,preset:a,glCanvas:r,dpr:o}=x;t.u_resolution&&e.uniform2f(t.u_resolution,r.width,r.height),t.u_pixelRatio&&e.uniform1f(t.u_pixelRatio,o),t.u_colorBack&&e.uniform4fv(t.u_colorBack,qt(a.colorBack)),t.u_colorTint&&e.uniform4fv(t.u_colorTint,qt(a.colorTint)),t.u_repetition&&e.uniform1f(t.u_repetition,a.repetition),t.u_softness&&e.uniform1f(t.u_softness,a.softness),t.u_shiftRed&&e.uniform1f(t.u_shiftRed,a.shiftRed),t.u_shiftBlue&&e.uniform1f(t.u_shiftBlue,a.shiftBlue),t.u_distortion&&e.uniform1f(t.u_distortion,a.distortion),t.u_contour&&e.uniform1f(t.u_contour,a.contour),t.u_angle&&e.uniform1f(t.u_angle,a.angle),t.u_shape&&e.uniform1f(t.u_shape,a.shape),t.u_isImage&&e.uniform1i(t.u_isImage,0),t.u_imageAspectRatio&&e.uniform1f(t.u_imageAspectRatio,1),t.u_originX&&e.uniform1f(t.u_originX,a.originX),t.u_originY&&e.uniform1f(t.u_originY,a.originY),t.u_worldWidth&&e.uniform1f(t.u_worldWidth,a.worldWidth),t.u_worldHeight&&e.uniform1f(t.u_worldHeight,a.worldHeight),t.u_fit&&e.uniform1f(t.u_fit,a.fit),t.u_scale&&e.uniform1f(t.u_scale,a.scale),t.u_rotation&&e.uniform1f(t.u_rotation,a.rotation),t.u_offsetX&&e.uniform1f(t.u_offsetX,a.offsetX),t.u_offsetY&&e.uniform1f(t.u_offsetY,a.offsetY),x.presetDirty=!1}function ja(e){if(!x)return;const{gl:t,uniforms:a,preset:r,glCanvas:o}=x,i=(e-x.startMs-x.pausedMs)/1e3*r.speed;t.viewport(0,0,o.width,o.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),x.presetDirty&&Ya(),a.u_time&&t.uniform1f(a.u_time,i),t.drawArrays(t.TRIANGLES,0,6),x.frameCount++}let to=0;function Do(e){var t;if(!x)return;if(x.contextLost){x.rafId=0;return}let a=!1;for(const r of x.instances)if(r.visible&&(!r.paused||!r.everCopied)){a=!0;break}if(!a){x.rafId=0;return}if(x.rafId=requestAnimationFrame(Do),e-to<fa){if(ke)for(const r of x.glowQueue)r.glowFast&&r.visible&&!r.paused&&(r.glowFast=!!ke(r,e));return}to=e,ja(e),Fa(),x.useOffscreen&&((t=x.frameBitmap)==null||t.close(),x.frameBitmap=x.glCanvas.transferToImageBitmap());for(const r of x.instances)r.visible&&(r.paused&&r.everCopied||(Wo(r),r.everCopied=!0));if(ke&&x.glowQueue.length>0&&++x.glowSkip%ga===0)for(const r of x.glowQueue)r.visible&&!r.paused&&(r.glowFast=!!ke(r,e))}function Ze(){!x||x.rafId!==0||(x.rafId=requestAnimationFrame(Do))}function Go(){x&&(x.rafId!==0&&cancelAnimationFrame(x.rafId),x.rafId=0)}const Tt={linear:e=>e,smoothstep:e=>e*e*(3-2*e)};function $e(e,t,a,r=Tt.linear){return{from:e,to:t,dur:a,ease:r,startMs:-1,val:e,done:!1}}function Xe(e,t){e.startMs=t,e.val=e.from,e.done=!1}function oo(e,t){if(e.done||e.startMs<0)return e.val;const a=Math.min(1,(t-e.startMs)/e.dur);return e.val=e.from+(e.to-e.from)*e.ease(a),a>=1&&(e.done=!0),e.val}const qa=Object.freeze({haloOpMul:2,extraIntensity:3.51,peakOp:.85,baseOp:.34,inset:1.5,extraOutward:1,wanderRange:15,wanderLerp:.0075,fadeRate:.00875,lumLo:.08,lumHi:.32,minDwellMs:1500,relocFadeMs:300,relocFadeOutMs:450,pointGain:2.5,haloHalfLen:7.8,extraHalfLen:9.13952/3,haloStrokeXl:26.4,haloStrokeLg:15.6,haloStrokeMd:7.2,haloStrokeSm:3,haloBlurXl:8.4,haloBlurLg:4.8,haloBlurMd:2.1,haloBlurSm:.9,haloOpXl:.385,haloOpLg:.595,haloOpMd:.7,haloOpSm:.7,extraStrokeOuter:4/3,extraStrokeCore:2/3,extraBlurOuter:2/3,extraBlurCore:1.35/3,extraFadeR:13/3,extraOpOuter:.85}),R={...qa},ao=new Set;function Qa(e){return ao.add(e),()=>{ao.delete(e)}}const Ja=Object.freeze({enabled:!0,reach:56,fadeMs:200,cursor:!0,cursorDistance:186,cursorStrength:3.35,cursorDiffuse:1.4,cursorFalloff:37,cursorDepth:.4,cursorEdge:0,cursorReach:11.5,cursorBlur:.5,cursorZoom:3,spill:!1,spillRadius:48,spillStrength:.55,spillOffset:.35,spillLumGain:.7,spillSaturation:1.3,spillInside:.5,spillBlur:0,catchLight:!1,catchFollow:.25,catchGain:1}),Ye={...Ja};let Ho=!1,$o=0,nt=0,je=0,Ge=!1,Te=0,Bt=0,pe=Number.NaN,Se=Number.NaN,Et=0,Ot=0,Ce=0,Fe=0,Q=null;const K={d:0,nx:0,ny:0,k:1,left:0,top:0},xt={x:0,y:0},fe={r:255,g:255,b:255};let xe=null,At="",It=-1,Pt=-1,Je=!1;function Ka(){je++,tr()}function Za(){je=Math.max(0,je-1),je===0&&or()}const er=e=>typeof window.matchMedia=="function"&&window.matchMedia(e).matches;function ro(){return Ho||performance.now()<$o,!1}function tr(){Ge||je===0||typeof document>"u"||er("(pointer: fine)")&&(Ge=!0,document.addEventListener("pointermove",Xo,{passive:!0}),document.addEventListener("pointerleave",ye),document.addEventListener("pointercancel",ye),document.addEventListener("keydown",Yo,{passive:!0}),document.addEventListener("visibilitychange",ye),window.addEventListener("blur",ye))}function or(){Ge&&(Ge=!1,document.removeEventListener("pointermove",Xo),document.removeEventListener("pointerleave",ye),document.removeEventListener("pointercancel",ye),document.removeEventListener("keydown",Yo),document.removeEventListener("visibilitychange",ye),window.removeEventListener("blur",ye),Te!==0&&(cancelAnimationFrame(Te),Te=0),Q&&(Q.cursorLight=null,Q=null),Ce=0,Fe=0,xe&&(xe.remove(),xe=null,At="",It=-1,Pt=-1,Je=!1),Ee(),Me&&(Me.remove(),Me=null))}let Ft=!0,$t=!1;function Xo(e){Ft=e.pointerType==="mouse"||e.pointerType==="",$t=!1,pe=Et=e.clientX,Se=Ot=e.clientY,Ut&&Me&&(Ft&&qo(pe,Se)?void 0:Ee()),jo()}function Yo(){$t=!0,Ee()}function ye(){pe=Se=Number.NaN,jo()}function jo(){!Ge||Te!==0||(Bt=performance.now(),Te=requestAnimationFrame(Qo))}function ar(e,t,a,r,o,i,n){const l=i==="circle"?Math.min(a,r)/2:Math.max(0,Math.min(o,Math.min(a,r)/2)),s=a/2,c=r/2,u=Math.max(0,a/2-l),d=Math.max(0,r/2-l),f=Math.max(-u,Math.min(u,e-s)),m=Math.max(-d,Math.min(d,t-c)),g=e-s-f,p=t-c-m,M=Math.hypot(g,p);if(M>1e-6)return n.x=s+f+g/M*l,n.y=c+m+p/M*l,M-l;const b=e,v=a-e,h=t,y=r-t,w=Math.min(b,v,h,y);return w===b?(n.x=0,n.y=t):w===v?(n.x=a,n.y=t):w===h?(n.x=e,n.y=0):(n.x=e,n.y=r),-w}let Me=null,Ut=!1,Ne=!1,Lt="",ge=null,qe="";const rr=/^(INPUT|TEXTAREA|SELECT)$/;let zt=new WeakMap,no=0,Nt=null;function nr(e){let t=e;for(;t&&t!==document.body;){if(rr.test(t.tagName)||t.isContentEditable)return!0;t=t.parentElement}return!1}function ir(){if(Me)return!0;const e=document.createElement("div");e.className="metal-fx-cursor",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483001;will-change:transform;transform-origin:0 0;display:none";const t=document.createElement("canvas");t.style.display="block",e.appendChild(t),document.body.appendChild(e);const a=t.getContext("2d"),r=document.createElement("canvas"),o=r.getContext("2d");return!a||!o?(e.remove(),!1):(Me=e,!0)}function qo(e,t,a=!1){const r=performance.now();if(!a&&Ne&&r-no<12)return!0;no=r;const o=document.elementFromPoint(e,t);if(!o)return Vt(),!1;if(o===Nt&&Ne)return!0;Nt=o;let i=zt.get(o);if(i===void 0){if(i=!nr(o),i){const n=getComputedStyle(o).cursor;i=n==="auto"||n==="default"||n==="none"}zt.set(o,i)}if(!i)return Vt(),!1;if(!Ne){const n=document.documentElement;Lt=n.style.cursor,n.style.cursor="none",Ne=!0}return o!==ge&&(ge&&(ge.style.cursor=qe,ge=null,qe=""),getComputedStyle(o).cursor!=="none"&&(ge=o,qe=o.style.cursor,o.style.cursor="none")),!0}function Vt(){ge&&(ge.isConnected&&(ge.style.cursor=qe),ge=null,qe=""),Ne&&(document.documentElement.style.cursor=Lt,Ne=!1,Lt=""),Nt=null,zt=new WeakMap}function Ee(){Vt(),Me&&Ut&&(Me.style.display="none",Ut=!1)}function sr(){if(xe)return xe;const e=document.createElement("div");return e.className="metal-fx-cursor-spill",e.setAttribute("aria-hidden","true"),e.style.cssText="position:fixed;left:0;top:0;pointer-events:none;z-index:2147483000;border-radius:50%;mix-blend-mode:plus-lighter;will-change:transform,opacity;opacity:0;display:none",document.body.appendChild(e),xe=e,e}function Wt(){!xe||!Je||(xe.style.display="none",xe.style.opacity="0",Je=!1)}function Qo(e){if(Te=0,!Ge)return;const t=performance.now();try{lr(e)}catch(a){Ho=!0,Ee(),Wt(),Q&&(Q.cursorLight=null,Q=null),typeof console<"u"&&console.warn("metal-fx: cursor light disabled after error",a);return}performance.now()-t>6?++nt>=20&&(nt=0,$o=performance.now()+5e3,Ee()):nt>0&&nt--}function lr(e){const t=Ye,a=Math.min(.05,Math.max(.001,(e-Bt)/1e3));Bt=e;let r=null,o=0,i=0;if(t.enabled&&x&&!Number.isNaN(pe)){let l=Number.POSITIVE_INFINITY;const s=Math.max(1,t.reach),c=t.cursor&&ro()?Math.max(1,t.cursorDistance):0,u=Math.max(s,c);for(const d of x.instances){if(!d.visible||!d.canvas.isConnected)continue;const f=d.canvas.getBoundingClientRect();if(f.width<=0)continue;const m=d.overscan,g=f.width/(d.cssWidth+2*m),p=f.left+m*g,M=f.top+m*g,b=u*g;if(pe<p-b||pe>p+d.cssWidth*g+b||Se<M-b||Se>M+d.cssHeight*g+b)continue;const v=(pe-p)/g,h=(Se-M)/g,y=ar(v,h,d.cssWidth,d.cssHeight,d.cornerRadius,d.kind,xt),w=Math.abs(y);w<=u&&w<l&&(l=w,r=d,K.d=y,K.nx=xt.x,K.ny=xt.y,K.k=g,K.left=p,K.top=M)}if(r){if(l<=s){const d=1-l/s;o=d*d*(3-2*d)}l<=c&&(i=Math.min(1,(1-l/c)*3)),r.mask&&(K.nx=r.cssWidth/2,K.ny=r.cssHeight/2,r.wantRaw=!0)}}const n=1-Math.exp(-(a*1e3)/(Math.max(1,t.fadeMs)/3));if(Ce+=(o-Ce)*n,Fe+=(i-Fe)*n,r&&r!==Q&&(Q&&(Q.cursorLight=null,gt(Q,e)),Q=r),!r&&Ce<.002&&Fe<.002){Ce=0,Fe=0,Q&&(Q.cursorLight=null,gt(Q,e),Q=null),Wt(),Ee();return}if(Q){if(t.catchLight){const l=Q.cursorLight??(Q.cursorLight={x:0,y:0,w:0});l.x=K.nx,l.y=K.ny,l.w=Ce}else Q.cursorLight&&(Q.cursorLight=null);if(gt(Q,e),t.cursor&&Fe>.002&&Ft&&!$t&&!Number.isNaN(pe)&&ro()&&ir()&&qo(pe,Se)?void 0:Ee(),t.spill){const l=sr(),s=No(Q,K.nx,K.ny,2),c=St(Q,K.nx,K.ny,3),u=Math.max(s.r,s.g,s.b)||1,d=Bo(s.r*255/u,s.g*255/u,s.b*255/u),[f,m,g]=Eo(d[0],Math.min(1,d[1]*t.spillSaturation),1);fe.r+=(f-fe.r)*.15,fe.g+=(m-fe.g)*.15,fe.b+=(g-fe.b)*.15;const p=Math.round(fe.r/6)*6,M=Math.round(fe.g/6)*6,b=Math.round(fe.b/6)*6,v=`radial-gradient(closest-side, rgba(${p},${M},${b},1) 0%, rgba(${p},${M},${b},0.35) 45%, rgba(${p},${M},${b},0) 100%)`;v!==At&&(At=v,l.style.background=v);const h=Math.max(1,t.spillRadius*K.k);h!==It&&(It=h,l.style.width=`${(2*h).toFixed(1)}px`,l.style.height=`${(2*h).toFixed(1)}px`),t.spillBlur!==Pt&&(Pt=t.spillBlur,l.style.filter=t.spillBlur>0?`blur(${t.spillBlur}px)`:"");const y=K.left+K.nx*K.k,w=K.top+K.ny*K.k,B=Et+(y-Et)*t.spillOffset,A=Ot+(w-Ot)*t.spillOffset;l.style.transform=`translate3d(${(B-h).toFixed(2)}px,${(A-h).toFixed(2)}px,0)`;const F=Math.min(1,Math.max(0,c/.3)),E=1-t.spillLumGain+t.spillLumGain*F,X=K.d<0?t.spillInside:1,U=Math.max(0,Math.min(1,t.spillStrength*Ce*E*X));Je||(l.style.display="",Je=!0),l.style.opacity=U.toFixed(3)}else Wt();Te=requestAnimationFrame(Qo)}}const ct=new Map;function cr(e,t){const a=Math.sqrt(12*e*e/t+1);let r=Math.floor(a);r%2===0&&r--;const o=r+2,i=(12*e*e-t*r*r-4*t*r-3*t)/(-4*r-4),n=Math.round(i),l=[];for(let s=0;s<t;s++)l.push(s<n?r:o);return l}function ur(e,t,a,r,o){const i=1/(o+o+1);for(let n=0;n<r;n++){const l=n*a;let s=0;for(let c=-o;c<=o;c++)s+=e[l+Math.min(a-1,Math.max(0,c))];for(let c=0;c<a;c++){t[l+c]=s*i;const u=l+Math.max(0,c-o),d=l+Math.min(a-1,c+o+1);s+=e[d]-e[u]}}}function dr(e,t,a,r,o){const i=1/(o+o+1);for(let n=0;n<a;n++){let l=0;for(let s=-o;s<=o;s++)l+=e[Math.min(r-1,Math.max(0,s))*a+n];for(let s=0;s<r;s++){t[s*a+n]=l*i;const c=Math.max(0,s-o)*a+n,u=Math.min(r-1,s+o+1)*a+n;l+=e[u]-e[c]}}}function ht(e,t,a,r){if(r<=.05)return e;const o=new Float32Array(e.length);let i=e;for(const n of cr(r,3)){const l=(n-1)/2;ur(i,o,t,a,l),dr(o,i,t,a,l)}return i}function hr(e,t,a,r,o,i,n){const l=document.createElement("canvas");l.width=a,l.height=r;const s=l.getContext("2d",{willReadFrequently:!0}),c=new Float32Array(a*r);if(!s)return c;s.scale(o,o),s.strokeStyle="#fff",s.lineCap="round",s.lineJoin="round",s.lineWidth=t,s.beginPath(),s.moveTo(i-e,n),s.lineTo(i+e,n),s.stroke();const u=s.getImageData(0,0,a,r).data;for(let d=0,f=3;d<c.length;d++,f+=4)c[d]=u[f]/255;return c}function Jo(e,t,a,r,o){let i=0;for(const p of e)i=Math.max(i,(p.stroke/2+3*p.blur)*a);const n=Math.ceil(i)+1,l=2*t+2*n,s=2*n,c=Math.ceil(l*r),u=Math.ceil(s*r),d=new Float32Array(c*u);for(const p of e){let M=hr(t,p.stroke*a,c,u,r,n,n);M=ht(M,c,u,p.blur*a*r);const b=p.opacity;for(let v=0;v<d.length;v++){const h=M[v]*b;d[v]=d[v]+h*(1-d[v])}}if(o>0){const p=n*r,M=n*r,b=o*a*r;for(let v=0;v<u;v++)for(let h=0;h<c;h++){const y=Math.hypot(h+.5-p,v+.5-M)/b;let w;y<=.3?w=1:y<=.65?w=1-(y-.3)/.35*.75:y<1?w=.25*(1-(y-.65)/.35):w=0,d[v*c+h]*=w}}const f=document.createElement("canvas");f.width=c,f.height=u;const m=f.getContext("2d"),g=new Uint8ClampedArray(c*u);for(let p=0;p<d.length;p++)g[p]=Math.round(Math.min(1,d[p])*255);if(m){const p=m.createImageData(c,u),M=p.data;for(let b=0,v=0;b<d.length;b++,v+=4)M[v]=255,M[v+1]=255,M[v+2]=255,M[v+3]=g[b];m.putImageData(p,0,0)}return{canvas:f,alpha:g,w:l,h:s,ax:n,ay:n}}function Ko(){return[R.haloStrokeXl,R.haloStrokeLg,R.haloStrokeMd,R.haloStrokeSm,R.haloBlurXl,R.haloBlurLg,R.haloBlurMd,R.haloBlurSm,R.haloOpXl,R.haloOpLg,R.haloOpMd,R.haloOpSm,R.extraStrokeOuter,R.extraStrokeCore,R.extraBlurOuter,R.extraBlurCore,R.extraFadeR,R.extraOpOuter].join(",")}function fr(e,t,a){const r=`h|${e.toFixed(2)}|${t}|${a}|${Ko()}`;let o=ct.get(r);return o||(o=Jo([{stroke:R.haloStrokeXl,blur:R.haloBlurXl,opacity:R.haloOpXl},{stroke:R.haloStrokeLg,blur:R.haloBlurLg,opacity:R.haloOpLg},{stroke:R.haloStrokeMd,blur:R.haloBlurMd,opacity:R.haloOpMd},{stroke:R.haloStrokeSm,blur:R.haloBlurSm,opacity:R.haloOpSm}],e,t,a,0),ct.set(r,o)),o}function mr(e,t,a){const r=`e|${e.toFixed(2)}|${t}|${a}|${Ko()}`;let o=ct.get(r);return o||(o=Jo([{stroke:R.extraStrokeOuter,blur:R.extraBlurOuter,opacity:R.extraOpOuter},{stroke:R.extraStrokeCore,blur:R.extraBlurCore,opacity:1}],e,t,a,R.extraFadeR),ct.set(r,o)),o}function io(e,t,a,r,o){var i;const n=t<<16|a<<8|r;if(o.canvas&&o.tint===n&&o.src===e)return o.canvas;let l=o.canvas,s=o.img;(!l||!s||o.src!==e)&&(l=document.createElement("canvas"),l.width=e.canvas.width,l.height=e.canvas.height,s=((i=l.getContext("2d"))==null?void 0:i.createImageData(l.width,l.height))??null);const c=l.getContext("2d");if(c&&s){const u=s.data,d=e.alpha;for(let f=0,m=0;f<d.length;f++,m+=4)u[m]=t,u[m+1]=a,u[m+2]=r,u[m+3]=d[f];c.putImageData(s,0,0)}return o.canvas=l,o.img=s,o.tint=n,o.src=e,l}function Xt(e,t,a){const r=Math.max(0,Math.min(a,Math.min(e,t)/2));return 2*Math.max(0,e-2*r)+2*Math.max(0,t-2*r)+2*Math.PI*r}function ut(e,t,a,r){return r==="circle"?2*Math.PI*Math.max(0,Math.min(a,Math.min(e,t)/2)):Xt(e,t,a)}function Ke(e,t,a,r,o,i,n,l){const s=l||{x:0,y:0},c=Math.max(0,Math.min(r,Math.min(t,a)/2));if(n==="circle"){const b=2*Math.PI*c;if(b<=1e-4)return s.x=t*.5,s.y=a*.5,s;e=(e%b+b)%b;const v=-Math.PI/2+e/b*Math.PI*2,h=Math.max(0,c-o+i);return s.x=t*.5+h*Math.cos(v),s.y=a*.5+h*Math.sin(v),s}const u=Math.max(0,t-2*c),d=Math.max(0,a-2*c),f=Math.PI*c/2,m=2*(u+d)+4*f;e=(e%m+m)%m;const g=Math.max(0,c-o+i);let p=e;if(p<u)return s.x=c+p,s.y=o-i,s;if(p-=u,p<f){const b=-Math.PI/2+(f>0?p/f:0)*(Math.PI/2);return s.x=t-c+g*Math.cos(b),s.y=c+g*Math.sin(b),s}if(p-=f,p<d)return s.x=t-o+i,s.y=c+p,s;if(p-=d,p<f){const b=(f>0?p/f:0)*(Math.PI/2);return s.x=t-c+g*Math.cos(b),s.y=a-c+g*Math.sin(b),s}if(p-=f,p<u)return s.x=t-c-p,s.y=a-o+i,s;if(p-=u,p<f){const b=Math.PI/2+(f>0?p/f:0)*(Math.PI/2);return s.x=c+g*Math.cos(b),s.y=a-c+g*Math.sin(b),s}if(p-=f,p<d)return s.x=o-i,s.y=a-c-p,s;p-=d;const M=Math.PI+(f>0?p/f:0)*(Math.PI/2);return s.x=c+g*Math.cos(M),s.y=c+g*Math.sin(M),s}function pr(e,t,a,r,o,i){const n=Math.max(0,Math.min(o,Math.min(a,r)/2));if(i==="circle"){const w=2*Math.PI*n;return w<=1e-4?0:((Math.atan2(t-r/2,e-a/2)+Math.PI/2)/(2*Math.PI)*w%w+w)%w}const l=Math.max(0,a-2*n),s=Math.max(0,r-2*n),c=Math.PI*n/2,u=Math.PI/2,d=l,f=d+c,m=f+s,g=m+c,p=g+l,M=p+c,b=M+s,v=e>=n&&e<=a-n,h=t>=n&&t<=r-n;if(v&&h){const w=e,B=a-e,A=t,F=r-t,E=Math.min(w,B,A,F);return E===A?e-n:E===B?f+(t-n):E===F?g+(a-n-e):M+(r-n-t)}if(v)return t<r/2?e-n:g+(a-n-e);if(h)return e>a/2?f+(t-n):M+(r-n-t);if(e>a/2&&t<r/2){const w=Math.atan2(t-n,e-(a-n));return d+(w+u)/u*c}if(e>a/2){const w=Math.atan2(t-(r-n),e-(a-n));return m+w/u*c}if(t>r/2){const w=Math.atan2(t-(r-n),e-n);return p+(w-u)/u*c}const y=Math.atan2(t-n,e-n);return b+(y+Math.PI)/u*c}const vt={x:0,y:0},wt={x:0,y:0};function gr(e,t,a,r,o,i){return Ke(e-.1,t,a,r,o,0,i,vt),Ke(e+.1,t,a,r,o,0,i,wt),Math.atan2(wt.y-vt.y,wt.x-vt.x)}function so(e,t,a){if(e===t)return a<e?0:1;const r=Math.max(0,Math.min(1,(a-e)/(t-e)));return r*r*(3-2*r)}function xr(e){if(e.samplePoints&&e.samplePoints.length>0)return e.samplePoints.map((o,i)=>({x:o.x,y:o.y,arc:i}));const t=ut(e.width,e.height,e.cornerRadius,e.kind),a=R.inset*(e.scale??1),r=[];for(let o=0;o<Qt;o++){const i=o/Qt*t,n=Ke(i,e.width,e.height,e.cornerRadius,a,0,e.kind);r.push({x:n.x,y:n.y,arc:i})}return r}const vr=.05,wr=120*(1e3/15),lo=1e3/15,co=2e3,bt=400,br=2.625,yr=1.008,Mr=.31,Zo=140,ea=40,ta=20,_r=34,it=.25,Rr=.01,uo=.004,Cr=.5,kr=3.5,ie={x:0,y:0};function ho(e,t){const{width:a,height:r}=t,o=t.scale??1,i=Math.min(3,typeof window<"u"&&window.devicePixelRatio||1),n=ut(a,r,t.cornerRadius,t.kind)/Xt(Zo,ea,ta),l=Math.max(1,R.haloHalfLen*n),s=Math.max(.6,R.extraHalfLen*n),c=fr(l,o,i),u=mr(s,o,i),d=Math.ceil(Math.max(c.ay,u.ay)+R.extraOutward*n*o+2),f=document.createElement("div");f.className="metal-fx-glow-svg",f.setAttribute("aria-hidden","true");const m=document.createElement("div");m.className="metal-fx-glow-env",m.style.cssText="position:absolute;inset:0;pointer-events:none;opacity:0";const g=document.createElement("canvas");g.className="metal-fx-glow-canvas";const p=a+2*d,M=r+2*d;g.width=Math.ceil(p*i),g.height=Math.ceil(M*i),g.style.cssText=`position:absolute;left:${-d}px;top:${-d}px;width:${p}px;height:${M}px;pointer-events:none`,m.appendChild(g),f.appendChild(m),e.appendChild(f);const b=g.getContext("2d",{willReadFrequently:!!t.maskDataUrl});if(!b)throw new Error("metal-fx: glow canvas 2D context unavailable");const v={wrap:f,env:m,canvas:g,ctx:b,surroundPath:null,bandPath:null,maskAlpha:null,maskReady:!1,margin:d,dpr:i,halo:c,extra:u,haloTint:{canvas:null,img:null,tint:-1,src:null},extraTint:{canvas:null,img:null,tint:-1,src:null},mO:We(),mI:We(),maskSum:Number.NaN,maskDeformed:!1,deform:null,width:a,height:r,cornerRadius:t.cornerRadius,kind:t.kind,scale:o,perim:xr(t),pointMode:!!(t.samplePoints&&t.samplePoints.length>0),currentIdx:0,appearedAt:0,glowOpacity:0,relocTween:null,relocNextIdx:-1,relocMul:0,envClock:0,cursorMode:!1,cursorArc:0,cursorTargetArc:0,lastTickMs:0,wanderS:0,wanderTargetS:0,wanderFrames:0,tintFrom:{r:255,g:255,b:255},tintTarget:{r:255,g:255,b:255},tintTween:null,tintHoldUntil:0,dX:Number.NaN,dY:Number.NaN,dAng:Number.NaN,dEX:Number.NaN,dEY:Number.NaN,dHOp:Number.NaN,dEOp:Number.NaN,dHaloTint:"",dExtraTint:"",dirty:!0,dEnv:-1};if(t.maskDataUrl){const h=new Image;h.onload=()=>{const y=document.createElement("canvas");y.width=g.width,y.height=g.height;const w=y.getContext("2d",{willReadFrequently:!0});if(!w)return;w.scale(i,i),w.drawImage(h,d,d,a,r);const B=w.getImageData(0,0,y.width,y.height).data,A=y.width*y.height,F=new Float32Array(A);for(let C=0,D=3;C<A;C++,D+=4)F[C]=B[D]/255;const E=ht(Float32Array.from(F),y.width,y.height,kr*i);let X=0;for(let C=0;C<A;C++)E[C]>X&&(X=E[C]);const U=X>0?Cr/X:0,z=new Uint8ClampedArray(A);for(let C=0;C<A;C++)z[C]=Math.round(Math.max(F[C],E[C]*U)*255);v.maskAlpha=z,v.maskReady=!0,v.dirty=!0},h.src=t.maskDataUrl}else Dt(v,null);return v}function Dt(e,t){if(e.pointMode)return;const{margin:a,width:r,height:o,cornerRadius:i}=e,n=e.kind==="circle"?2:1;De(0,0,r,o,i,t,e.mO),De(n,n,r-2*n,o-2*n,Math.max(0,i-n),t,e.mI);const l=new Path2D;yt(l,e.mO,a);const s=new Path2D;yt(s,e.mO,a),yt(s,e.mI,a);const c=new Path2D;c.rect(0,0,r+2*a,o+2*a),c.addPath(l),e.surroundPath=c,e.bandPath=s,e.maskReady=!0}function yt(e,t,a){const r=t.xy;for(let o=0;o<t.n;o++){const i=r[o*2]+a,n=r[o*2+1]+a;o===0?e.moveTo(i,n):e.lineTo(i,n)}e.closePath()}function Sr(e,t){if(!e)return 0;De(0,0,t.width,t.height,t.cornerRadius,e,t.mO);let a=0;const r=t.mO.xy;for(let o=0;o<t.mO.n;o+=4)a+=r[o*2]*1.37+r[o*2+1];return a}function Tr(e,t){if(e.deform=t,!e.pointMode)if(t){const a=Sr(t,e);a!==e.maskSum&&(e.maskSum=a,Dt(e,t),e.maskDeformed=!0,e.dirty=!0)}else e.maskDeformed&&(e.maskSum=Number.NaN,Dt(e,null),e.maskDeformed=!1,e.dirty=!0)}function Br(e,t,a,r,o="dark"){var i;const{width:n,height:l,cornerRadius:s,perim:c}=e;if(c.length===0)return!1;const u=2;let d=-1,f=e.currentIdx,m=0;for(let P=0;P<c.length;P++){const q=c[P],$=St(t,q.x,q.y,u);$>d&&(d=$,f=P),P===e.currentIdx&&(m=$)}const g=e.appearedAt>0&&a-e.appearedAt<R.minDwellMs,p=R.baseOp+(R.peakOp-R.baseOp)*so(R.lumLo,R.lumHi,m),M=!g&&d-m>vr,b=t.cursorLight,v=Ye.enabled&&Ye.catchLight&&!e.pointMode&&!!b&&b.w>.02,h=ut(n,l,s,e.kind);v&&(e.cursorTargetArc=pr(b.x,b.y,n,l,s,e.kind));const y=v?Math.min(1,R.peakOp*Ye.catchGain*b.w):0,w=e.lastTickMs>0?Math.min(200,Math.max(.5,a-e.lastTickMs)):lo;e.lastTickMs=a,e.envClock+=Math.min(w,_r);const B=P=>1-Math.pow(1-P,w/lo),A=Math.max(1,R.relocFadeMs),F=Math.max(1,R.relocFadeOutMs),E=-2,X=-3,U=()=>{e.appearedAt=a,e.wanderS=0,e.wanderTargetS=0,e.wanderFrames=0,e.relocTween=$e(0,1,A,Tt.smoothstep),Xe(e.relocTween,e.envClock)},z=P=>{e.relocNextIdx=P,e.relocTween=$e(1,0,F,Tt.smoothstep),Xe(e.relocTween,e.envClock)};if((i=e.relocTween)!=null&&i.done&&e.relocTween.to===0){let P=e.relocNextIdx;if(P===E&&!v&&(P=X),P===X)e.cursorMode=!1,e.appearedAt=0,e.relocTween=null;else if(P===E)e.cursorMode=!0,e.cursorArc=e.cursorTargetArc,e.glowOpacity=y,U();else{e.currentIdx=P;const q=c[e.currentIdx],$=St(t,q.x,q.y,u);e.glowOpacity=R.baseOp+(R.peakOp-R.baseOp)*so(R.lumLo,R.lumHi,$),U()}}if((!e.relocTween||e.relocTween.done)&&(e.appearedAt===0?(v?(e.cursorMode=!0,e.cursorArc=e.cursorTargetArc,e.glowOpacity=y):(e.cursorMode=!1,e.currentIdx=f,e.glowOpacity=p),U()):v!==e.cursorMode?z(v?E:X):!e.cursorMode&&M&&z(f)),e.cursorMode){v&&(e.glowOpacity=y);const P=Math.max(.01,Math.min(1,Ye.catchFollow)),q=1-Math.pow(1-P,w/(1e3/60));let $=e.cursorTargetArc-e.cursorArc;$=($%h+h*1.5)%h-h/2,e.cursorArc+=$*q}else e.glowOpacity+=(p-e.glowOpacity)*B(R.fadeRate);e.glowOpacity=Math.max(0,Math.min(1,e.glowOpacity)),e.relocMul=e.relocTween?oo(e.relocTween,e.envClock):1;const C=ut(n,l,s,e.kind)/Xt(Zo,ea,ta),D=R.wanderRange*C;e.wanderFrames+=w,e.wanderFrames>=wr&&(e.wanderTargetS=(Math.random()*2-1)*D,e.wanderFrames=0),e.wanderS+=(e.wanderTargetS-e.wanderS)*B(R.wanderLerp);let Y,H,k,_,S;if(e.pointMode){const P=c[e.currentIdx];Y=P.x+e.wanderS,H=P.y,k=0,_=Y,S=H}else{const P=e.cursorMode?e.cursorArc:c[e.currentIdx].arc+e.wanderS,q=R.inset*e.scale;Ke(P,n,l,s,q,0,e.kind,ie),Y=ie.x,H=ie.y,k=gr(P,n,l,s,q,e.kind);const $=R.extraOutward*C*e.scale;Ke(P,n,l,s,q,$,e.kind,ie),_=ie.x,S=ie.y}e.deform&&(e.deform(Y,H,ie),Y=ie.x,H=ie.y,e.deform(_,S,ie),_=ie.x,S=ie.y);const Z=o==="light",ee=Z?Ua(t,Y,H,u):No(t,Y,H,u);e.tintTween?e.tintTween.done&&(Z?(e.tintFrom={r:e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*e.tintTween.val,g:e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*e.tintTween.val,b:e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*e.tintTween.val},e.tintTarget={...ee},e.tintTween=$e(0,1,bt),Xe(e.tintTween,a)):a>=e.tintHoldUntil&&(e.tintFrom={...e.tintTarget},e.tintTarget={...ee},e.tintTween=$e(0,1,bt),Xe(e.tintTween,a),e.tintHoldUntil=a+co)):(e.tintFrom={...ee},e.tintTarget={...ee},e.tintTween=$e(0,1,bt),Xe(e.tintTween,a),e.tintHoldUntil=Z?0:a+co),oo(e.tintTween,a);const te=e.tintTween.val;let I,O,V;if(Z)I=Math.round(e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*te),O=Math.round(e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*te),V=Math.round(e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*te);else{const P=e.tintFrom.r+(e.tintTarget.r-e.tintFrom.r)*te,q=e.tintFrom.g+(e.tintTarget.g-e.tintFrom.g)*te,$=e.tintFrom.b+(e.tintTarget.b-e.tintFrom.b)*te,ne=Math.max(P,q,$)||1;I=Math.round(255*(P/ne)),O=Math.round(255*(q/ne)),V=Math.round(255*($/ne))}const N=`rgb(${I},${O},${V})`;let L="#ffffff";if(Z){const P=Bo(I,O,V),[q,$,ne]=Eo(P[0],Math.min(1,P[1]*br),Math.max(Mr,P[2]*yr));L=`rgb(${q},${$},${ne})`}const oe=Math.max(0,Math.min(1,r))*(e.pointMode?R.pointGain:1),re=Math.min(1,e.glowOpacity*R.haloOpMul*oe),ue=Math.min(1,e.glowOpacity*R.extraIntensity*oe);if(Math.abs(e.relocMul-e.dEnv)>.002){const P=e.relocMul>=.998&&e.dEnv<.998;e.dEnv=e.relocMul,e.env.style.opacity=e.relocMul.toFixed(3),P&&(e.dirty=!0)}const le=!!(e.relocTween&&!e.relocTween.done)||e.cursorMode,de=!(Math.abs(Y-e.dX)<it&&Math.abs(H-e.dY)<it&&Math.abs(k-e.dAng)<Rr&&Math.abs(_-e.dEX)<it&&Math.abs(S-e.dEY)<it),he=!(Math.abs(re-e.dHOp)<uo&&Math.abs(ue-e.dEOp)<uo),ve=N!==e.dHaloTint||L!==e.dExtraTint;return(e.dirty||de||he||ve)&&(e.dX=Y,e.dY=H,e.dAng=k,e.dEX=_,e.dEY=S,e.dHOp=re,e.dEOp=ue,e.dHaloTint=N,e.dExtraTint=L,e.dirty=!1,Er(e,Y,H,k,_,S,re,ue,N,L)),le}function Er(e,t,a,r,o,i,n,l,s,c){const{ctx:u,canvas:d,dpr:f,margin:m}=e;if(u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="source-over",u.globalAlpha=1,u.clearRect(0,0,d.width,d.height),n<=.002&&l<=.002||!e.maskReady)return;const g=n>.002?io(e.halo,...fo(s),e.haloTint):null,p=l>.002?c==="#ffffff"?e.extra.canvas:io(e.extra,...fo(c),e.extraTint):null,M=y=>{g&&(u.save(),u.translate(t+m,a+m),u.rotate(r),u.globalAlpha=n*y,u.drawImage(g,-e.halo.ax,-e.halo.ay,e.halo.w,e.halo.h),u.restore()),p&&(u.save(),u.translate(o+m,i+m),u.rotate(r),u.globalAlpha=l*y,u.drawImage(p,-e.extra.ax,-e.extra.ay,e.extra.w,e.extra.h),u.restore())};if(!e.pointMode&&e.surroundPath&&e.bandPath){u.save(),u.scale(f,f),u.clip(e.surroundPath,"evenodd"),M(.5),u.restore(),u.save(),u.scale(f,f),u.clip(e.bandPath,"evenodd"),M(1),u.restore();return}u.save(),u.scale(f,f),M(1),u.restore();const b=e.maskAlpha;if(!b)return;const v=u.getImageData(0,0,d.width,d.height),h=v.data;for(let y=0,w=3;y<b.length;y++,w+=4){const B=b[y];if(B!==255){if(B===0){h[w]=0;continue}h[w]=(h[w]*B+127)/255}}u.putImageData(v,0,0)}const Pe=[255,255,255];function fo(e){if(e[0]==="#")return Pe[0]=parseInt(e.slice(1,3),16),Pe[1]=parseInt(e.slice(3,5),16),Pe[2]=parseInt(e.slice(5,7),16),Pe;let t=4,a=0,r=0;for(;t<e.length&&r<3;){const o=e.charCodeAt(t++);o>=48&&o<=57?a=a*10+(o-48):(o===44||o===41)&&(Pe[r++]=a,a=0)}return Pe}function Or(e,t){e.pointMode===t.pointMode&&(t.currentIdx=Math.min(e.currentIdx,Math.max(0,t.perim.length-1)),t.appearedAt=e.appearedAt,t.glowOpacity=e.glowOpacity,t.relocTween=e.relocTween,t.relocNextIdx=e.relocNextIdx,t.relocMul=e.relocMul,t.envClock=e.envClock,t.cursorMode=e.cursorMode,t.cursorArc=e.cursorArc,t.cursorTargetArc=e.cursorTargetArc,t.lastTickMs=e.lastTickMs,t.wanderS=e.wanderS,t.wanderTargetS=e.wanderTargetS,t.wanderFrames=e.wanderFrames,t.tintFrom=e.tintFrom,t.tintTarget=e.tintTarget,t.tintTween=e.tintTween,t.tintHoldUntil=e.tintHoldUntil,t.dEnv=e.relocMul,t.env.style.opacity=e.relocMul.toFixed(3))}const mo=Object.freeze({offsetY:1,blur:.5,alpha:.9,color:"#ffffff"});function Ar(e,t,a){const r=Math.min(3,typeof window<"u"&&window.devicePixelRatio||1),o=Math.ceil(3*a.blur+Math.abs(a.offsetY)+1),i=t.width+2*o,n=t.height+2*o,l=document.createElement("canvas");l.className="metal-fx-rim-canvas",l.setAttribute("aria-hidden","true"),l.width=Math.ceil(i*r),l.height=Math.ceil(n*r),l.style.cssText=`position:absolute;left:${-o}px;top:${-o}px;width:${i}px;height:${n}px;pointer-events:none`;const s=l.getContext("2d"),c=document.createElement("canvas");c.width=l.width,c.height=l.height;const u=c.getContext("2d",{willReadFrequently:!0});if(!s||!u)return null;e.appendChild(l);const d={canvas:l,ctx:s,scratch:c,sctx:u,width:t.width,height:t.height,cornerRadius:t.cornerRadius,kind:t.kind,ring:t.ring,margin:o,dpr:r,opts:a,mO:We(),mI:We(),sum:Number.NaN};return oa(d,null,!0),d}function po(e,t,a){const r=t.xy;for(let o=0;o<t.n;o++){const i=r[o*2]+a,n=r[o*2+1]+a;o===0?e.moveTo(i,n):e.lineTo(i,n)}e.closePath()}function oa(e,t,a=!1){const{width:r,height:o,cornerRadius:i,ring:n,margin:l,dpr:s}=e;De(0,0,r,o,i,t,e.mO),De(n,n,r-2*n,o-2*n,Math.max(0,i-n),t,e.mI);let c=0;const u=e.mO.xy;for(let C=0;C<e.mO.n;C+=4)c+=u[C*2]*1.37+u[C*2+1];if(!a&&c===e.sum)return;e.sum=c;const{sctx:d,scratch:f,ctx:m,canvas:g,opts:p}=e,M=f.width,b=f.height;d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,M,b),d.scale(s,s),d.fillStyle="#fff",d.beginPath(),po(d,e.mO,l),po(d,e.mI,l),d.fill("evenodd");const v=d.getImageData(0,0,M,b).data,h=M*b,y=new Float32Array(h);for(let C=0,D=3;C<h;C++,D+=4)y[C]=v[D]/255;const w=Math.round(p.offsetY*s)*M,B=new Float32Array(h);if(w>=0)for(let C=0;C<h;C++)B[C]=Math.max(0,y[C]-(C>=w?y[C-w]:0));else for(let C=0;C<h;C++)B[C]=Math.max(0,y[C]-(C-w<h?y[C-w]:0));const A=ht(B,M,b,p.blur*s),F=parseInt(p.color.slice(1,3),16),E=parseInt(p.color.slice(3,5),16),X=parseInt(p.color.slice(5,7),16),U=m.createImageData(M,b),z=U.data;for(let C=0,D=0;C<h;C++,D+=4)z[D]=F,z[D+1]=E,z[D+2]=X,z[D+3]=Math.round(Math.min(1,A[C]*y[C]*p.alpha)*255);m.setTransform(1,0,0,1,0,0),m.putImageData(U,0,0)}function go(e){e&&e.canvas.remove()}const lt=12,xo=32,vo=1,wo=.55,Ir=1,Pr=1,Fr=.85,Ur=0,Lr=1.3,bo=3.6,zr=.7,Nr=1,Vr=.52,Wr=1,Dr=.044,Gr=235,Hr=2.535,yo=.7,$r=.5,Xr=new Set(["INPUT","TEXTAREA","SELECT","OPTION"]);function Yr(e,t){const a=Math.max(e.left-t.right,t.left-e.right,0),r=Math.max(e.top-t.bottom,t.top-e.bottom,0);return Math.sqrt(a*a+r*r)}function jr(e,t,a,r){return!(Math.min(e.bottom,t.bottom)-Math.max(e.top,t.top)<a||Math.max(e.left-t.right,t.left-e.right,0)>r)}function qr(e,t,a,r){return Math.min(e.right,t.right)-Math.max(e.left,t.left)<a?!1:Math.max(e.top-t.bottom,t.top-e.bottom,0)<=r}function Be(e,t,a,r,o,i){const n=Math.max(0,Math.min(i,r*.5,o*.5)),l=e.roundRect;if(typeof l=="function"){l.call(e,t,a,r,o,n);return}e.moveTo(t+n,a),e.lineTo(t+r-n,a),e.quadraticCurveTo(t+r,a,t+r,a+n),e.lineTo(t+r,a+o-n),e.quadraticCurveTo(t+r,a+o,t+r-n,a+o),e.lineTo(t+n,a+o),e.quadraticCurveTo(t,a+o,t,a+o-n),e.lineTo(t,a+n),e.quadraticCurveTo(t,a,t+n,a)}function aa(e,t,a,r,o){if(!o.flipX&&!o.flipY){e.drawImage(t,o.sx??0,o.sy??0,a,r,o.x,o.y,o.w,o.h);return}e.save(),o.flipX&&(e.translate(o.x+o.w,0),e.scale(-1,1)),o.flipY&&(e.translate(0,o.y+o.h),e.scale(1,-1)),e.drawImage(t,o.sx??0,o.sy??0,a,r,o.flipX?0:o.x,o.flipY?0:o.y,o.w,o.h),e.restore()}const Qr=4;function Jr(e,t,a,r,o,i,n){if(r<=2*n||o<=2*n){e.beginPath(),Be(e,t,a,r,o,i),e.clip();return}e.beginPath(),Be(e,t,a,r,o,i),Be(e,t+n,a+n,r-2*n,o-2*n,Math.max(0,i-n)),e.clip("evenodd")}function Kr(e,t,a,r,o,i,n,l,s,c,u,d){const f=d??Math.max(1,Math.round((lt+Qr*3)*u));let m=Math.max(0,n),g=!0;for(let p=0;p<3&&m>1e-4;p++){const M=Math.min(1,m);e.save(),Jr(e,c.x,c.y,c.w,c.h,c.r,f),e.globalCompositeOperation=g?"source-over":"lighter",g=!1,e.globalAlpha=M,aa(e,t,a,r,s),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=l,e.fillRect(0,0,o,i),e.restore(),m-=M}}function ra(e,t,a,r,o,i,n){const l=n|0;if(l<1||r<=2*l||o<=2*l){e.beginPath(),Be(e,t,a,r,o,i),e.clip();return}e.beginPath(),Be(e,t,a,r,o,i),Be(e,t+l,a+l,r-2*l,o-2*l,Math.max(0,i-l)),e.clip("evenodd")}function Zr(e,t,a,r,o,i,n,l,s,c,u,d){let f=l*u,m=!0;for(let g=0;g<3&&f>1e-4;g++){const p=Math.min(1,f);e.save(),ra(e,n.x,n.y,n.w,n.h,n.r,s),e.globalCompositeOperation=m?"source-over":"lighter",m=!1,e.globalAlpha=p,aa(e,t,a,r,d),e.globalAlpha=1,e.globalCompositeOperation="destination-in",e.fillStyle=c,e.fillRect(0,0,o,i),e.restore(),f-=p}}function en(e,t,a,r,o,i,n,l){const s=e.createLinearGradient(r,o,i,n);s.addColorStop(0,`rgba(255,255,255,${l.toFixed(3)})`),s.addColorStop(.5,`rgba(255,255,255,${(l*.45).toFixed(3)})`),s.addColorStop(1,"rgba(255,255,255,0)"),e.save(),ra(e,t.x,t.y,t.w,t.h,t.r,a),e.globalCompositeOperation="lighter",e.lineWidth=a*2,e.strokeStyle=s,e.beginPath(),Be(e,t.x,t.y,t.w,t.h,t.r),e.stroke(),e.restore()}function na(e){const t=getComputedStyle(e),a=[parseFloat(t.borderTopLeftRadius)||0,parseFloat(t.borderTopRightRadius)||0,parseFloat(t.borderBottomRightRadius)||0,parseFloat(t.borderBottomLeftRadius)||0].filter(r=>r>0);return a.length?Math.min.apply(null,a):0}function ia(e){const t=getComputedStyle(e),a=Math.max(parseFloat(t.borderTopWidth)||0,parseFloat(t.borderRightWidth)||0,parseFloat(t.borderBottomWidth)||0,parseFloat(t.borderLeftWidth)||0);let r=0,o=0;const i=t.boxShadow;if(i&&i!=="none"){const l=i.replace(/rgba?\([^)]*\)/g,u=>u.replace(/,/g,"\0")).split(/,\s*/);let s=1/0,c=1/0;for(const u of l){const d=u.match(/-?\d+(?:\.\d+)?px/g);if(!d||d.length<4)continue;const f=parseFloat(d[3]);f>0&&(/\binset\b/.test(u)?f<s&&(s=f):f<c&&(c=f))}Number.isFinite(s)&&(r=s),Number.isFinite(c)&&(o=c)}const n=Math.max(a,o);return{width:Math.max(a,r,o)||1,outerCssPx:n}}function Mo(e){e.cornerRadius=na(e.el);const t=ia(e.el);e.hairlineWidth=t.width,e.hairlineOuterCssPx=t.outerCssPx}function tn(e){typeof ResizeObserver<"u"&&(e.resizeObserver=new ResizeObserver(()=>Mo(e)),e.resizeObserver.observe(e.el)),typeof MutationObserver<"u"&&(e.mutationObserver=new MutationObserver(()=>Mo(e)),e.mutationObserver.observe(e.el,{attributes:!0,attributeFilter:["style","class"]}))}function on(e){var t,a;(t=e.resizeObserver)==null||t.disconnect(),e.resizeObserver=null,(a=e.mutationObserver)==null||a.disconnect(),e.mutationObserver=null}const _e=new Set,an=Object.freeze({enabled:!0,radius:11.5,strength:.57,penumbra:.55,falloff:.21,edgeFade:.7,softness:.24,repaintMs:36}),ft={...an};let be=null,Mt=0,_o=0,Ro=!1;function Yt(){Mt!==0||typeof requestAnimationFrame>"u"||(Mt=requestAnimationFrame(e=>{if(Mt=0,e-_o<ft.repaintMs){Yt();return}_o=e,la()}))}let dt=!1;function rn(e,t){const a=ft.radius;for(const r of _e){const o=r.anchorEl.getBoundingClientRect(),i=r.el.getBoundingClientRect(),n=Math.min(o.left,i.left)-a,l=Math.max(o.right,i.right)+a,s=Math.min(o.top,i.top)-a,c=Math.max(o.bottom,i.bottom)+a;if(e>=n&&e<=l&&t>=s&&t<=c)return!0}return!1}function Co(e){if(be={x:e.clientX,y:e.clientY},!ft.enabled)return;const t=rn(e.clientX,e.clientY);(t||dt)&&Yt(),dt=t}function st(){be=null,dt&&Yt(),dt=!1}function sa(e){typeof document>"u"||e===Ro||(Ro=e,e?(document.addEventListener("pointermove",Co,{passive:!0}),document.addEventListener("pointerleave",st),window.addEventListener("blur",st)):(document.removeEventListener("pointermove",Co),document.removeEventListener("pointerleave",st),window.removeEventListener("blur",st),be=null))}function nn(e,t,a,r,o,i,n,l,s){if(!be)return;const c=ft;if(!c.enabled||c.strength<=0)return;const u=c.radius;let d,f,m,g,p,M;if(o){const k=a.left>=r.right;d=k?r.right:a.right,f=k?a.left:r.left,m=be.x,g=be.y,p=Math.max(a.top,r.top),M=Math.min(a.bottom,r.bottom)}else{const k=a.top>=r.bottom;d=k?r.bottom:a.bottom,f=k?a.top:r.top,m=be.y,g=be.x,p=Math.max(a.left,r.left),M=Math.min(a.right,r.right)}const b=Math.min(d,f),v=Math.max(d,f),h=Math.max(1,v-b);if(m<b-u||m>v+u||g<p-u||g>M+u)return;const y=Math.max(0,Math.min(1,Math.abs(m-d)/h)),w=Math.max(.5,u*c.edgeFade),B=Math.min(1,Math.min(m-(b-u),v+u-m)/w),A=Math.min(1,Math.min(g-(p-u),M+u-g)/w),F=c.strength*(1-c.falloff*y)*B*A;if(F<=.001)return;const E=u*s*(1+c.penumbra*y),X=o?(g-r.top+l)*s:(g-r.left+l)*s,U=Math.max(0,Math.min(.5,(1-c.softness)*.5)),z=Math.max(.001,.5-U),C=o?n:i,D=Math.max(0,Math.floor(X-E)),Y=Math.min(C,Math.ceil(X+E));if(Y<=D)return;const H=new Float32Array(Y-D);for(let k=D;k<Y;k++){const _=(k+.5-(X-E))/(2*E),S=_<z?_/z:_>1-z?(1-_)/z:1;H[k-D]=1-F*Math.max(0,Math.min(1,S))}for(const k of[e,t]){const _=o?0:D,S=o?D:0,Z=o?i:Y-D,ee=o?Y-D:n,te=k.getImageData(_,S,Z,ee),I=te.data;if(o)for(let O=0;O<ee;O++){const V=H[O];if(!(V>=.999))for(let N=O*Z*4+3,L=(O+1)*Z*4;N<L;N+=4)I[N]=I[N]*V}else for(let O=0;O<ee;O++)for(let V=0;V<Z;V++){const N=H[V];if(N>=.999)continue;const L=(O*Z+V)*4+3;I[L]=I[L]*N}k.putImageData(te,_,S)}}let me=null,Ue=null,Le=null,ze=null;function sn(e,t){return me||(me=document.createElement("canvas"),Ue=document.createElement("canvas"),Le=me.getContext("2d",{alpha:!0}),ze=Ue.getContext("2d",{alpha:!0})),!Le||!ze||!me||!Ue?!1:(me.width!==e&&(me.width=e,Ue.width=e),me.height!==t&&(me.height=t,Ue.height=t),Le.setTransform(1,0,0,1,0,0),ze.setTransform(1,0,0,1,0,0),Le.globalCompositeOperation="source-over",ze.globalCompositeOperation="source-over",Le.clearRect(0,0,e,t),ze.clearRect(0,0,e,t),!0)}function ln(e,t,a,r=1){if(typeof document>"u"||Xr.has(e.tagName))return null;for(const g of _e)if(g.el===e)return g.strength=r,g;const o=document.createElement("div");o.setAttribute("data-metal-fx-reflection",""),o.setAttribute("aria-hidden","true");const i=document.createElement("canvas");i.className="metal-fx-reflection-canvas";const n=i.getContext("2d",{alpha:!0,willReadFrequently:!0});if(!n)return null;const l=document.createElement("canvas");l.className="metal-fx-reflection-stroke-canvas";const s=l.getContext("2d",{alpha:!0,willReadFrequently:!0});if(!s)return null;o.appendChild(i),o.appendChild(l);const c=getComputedStyle(e);let u=!1;c.position==="static"&&(e.style.position="relative",u=!0);let d=!1;c.isolation!=="isolate"&&(e.style.isolation="isolate",d=!0),e.setAttribute("data-metal-fx-reflect-host",""),e.insertBefore(o,e.firstChild);const f=ia(e),m={el:e,anchor:t,anchorEl:a,strength:r,wrap:o,canvas:i,ctx:n,strokeCanvas:l,strokeCtx:s,cornerRadius:na(e),hairlineWidth:f.width,hairlineOuterCssPx:f.outerCssPx,appliedPositionRelative:u,appliedIsolation:d,resizeObserver:null,mutationObserver:null};return tn(m),_e.add(m),sa(!0),m}function cn(e){for(const t of _e)if(t.el===e){on(t),t.canvas.width=0,t.canvas.height=0,t.strokeCanvas.width=0,t.strokeCanvas.height=0,t.wrap.parentNode===t.el&&t.el.removeChild(t.wrap),t.el.removeAttribute("data-metal-fx-reflect-host"),t.appliedPositionRelative&&(t.el.style.position=""),t.appliedIsolation&&(t.el.style.isolation=""),_e.delete(t),_e.size===0&&sa(!1);return}}function un(e,t,a,r,o){if(r<1||o<1)return null;const i=e.getContext("2d");if(!i)return null;const n=i.getImageData(t,a,r,o).data;let l=r,s=o,c=-1,u=-1;for(let d=0;d<o;d++){const f=d*r;for(let m=0;m<r;m++)n[(f+m)*4+3]>8&&(m<l&&(l=m),m>c&&(c=m),d<s&&(s=d),d>u&&(u=d))}return c<0?null:{x:t+l,y:a+s,w:c-l+1,h:u-s+1}}function la(){if(_e.size===0)return;const e=typeof window<"u"&&window.devicePixelRatio||1,t=new Map;for(const a of _e){const r=a.el.getBoundingClientRect();let o=t.get(a.anchorEl);if(o||(o=a.anchorEl.getBoundingClientRect(),t.set(a.anchorEl,o)),r.width<1||r.height<1||o.width<1||o.height<1)continue;const i=a.el.hasAttribute("data-metal-fx-text");if(i&&!a.glyphStyled&&(a.canvas.style.filter="blur(0.4px) saturate(1.35) brightness(1.2)",a.glyphStyled=!0),!jr(o,r,vo,xo)&&!qr(o,r,vo,xo)){a.canvas.width!==1&&(a.canvas.width=1,a.canvas.height=1),a.strokeCanvas.width!==1&&(a.strokeCanvas.width=1,a.strokeCanvas.height=1);continue}const n=i&&!!a.anchor.mask;n&&!a.anchor.wantRaw&&(a.anchor.wantRaw=!0),a.anchor.wantRing||(a.anchor.wantRing=!0);const l=!!a.anchor.deform&&!!a.anchor.ringCanvas,s=n&&a.anchor.rawCanvas?a.anchor.rawCanvas:l?a.anchor.ringCanvas:a.anchor.canvas,c=Math.round(a.anchor.overscan*e);let u=c,d=c,f=(s.width|0)-2*c,m=(s.height|0)-2*c;if(a.anchor.mask&&!n){const ee=un(s,u,d,f,m);ee&&(u=ee.x,d=ee.y,f=ee.w,m=ee.h)}if(f<4||m<4)continue;const g=(o.left+o.right)*.5,p=(o.top+o.bottom)*.5,M=(r.left+r.right)*.5,b=(r.top+r.bottom)*.5,v=g-M,h=p-b,y=Math.max(o.left-r.right,r.left-o.right,0),w=Math.max(o.top-r.bottom,r.top-o.bottom,0),B=y>=w,A=Yr(o,r);let F=1-Math.min(1,A/lt);F=F*F*(3-2*F);const E=wo+(Ir-wo)*F,X=Math.min(bo,E*Lr*zr)*a.strength,U=o.left>=r.left&&o.right<=r.right&&o.top>=r.top&&o.bottom<=r.bottom?[!0,!1]:[B],z=a.anchor.scale??1,C=Math.max(Nr*z,a.hairlineWidth),D=Math.max(1,Math.round(C*e)),Y=Math.max(1,Math.round(Math.max(Wr*z,a.hairlineWidth)*e)),H=a.hairlineOuterCssPx;a.wrap.style.inset=`${-H}px`,a.wrap.style.borderRadius=`${Math.max(0,a.cornerRadius)}px`;const k=Math.max(1,Math.round((r.width+H*2)*e)),_=Math.max(1,Math.round((r.height+H*2)*e));a.canvas.width!==k&&(a.canvas.width=k),a.canvas.height!==_&&(a.canvas.height=_),a.strokeCanvas.width!==k&&(a.strokeCanvas.width=k),a.strokeCanvas.height!==_&&(a.strokeCanvas.height=_);const S=a.ctx;S.setTransform(1,0,0,1,0,0),S.clearRect(0,0,k,_);const Z=a.strokeCtx;Z.setTransform(1,0,0,1,0,0),Z.clearRect(0,0,k,_);for(const[ee,te]of U.entries()){const I=ee>0&&sn(k,_),O=I?Le:S,V=I?ze:Z,N=Math.min((i?lt*1.5:lt)*e,Math.max(k,_));let L,oe,re,ue;te?(L=v>0?k:0,re=v>0?k-N:N,oe=_*.5,ue=_*.5):(oe=h>0?_:0,ue=h>0?_-N:N,L=k*.5,re=k*.5);const le=S.createLinearGradient(L,oe,re,ue);le.addColorStop(0,`rgba(0,0,0,${Pr})`),le.addColorStop(.5,`rgba(0,0,0,${Fr})`),le.addColorStop(1,`rgba(0,0,0,${Ur})`);const de=f/e,he=i?Math.max(1,Math.min(te?k:_,Math.round(te?f:m))):Math.max(1,Math.round(Gr*Math.max(.1,de/140)*e));let ve,P,q,$,ne=!1,He=!1;if(te){const W=Math.max(o.top,r.top),j=Math.min(o.bottom,r.bottom);ne=!0,ve=v>0?k-he:0,P=Math.round((W-r.top+H)*e),q=he,$=Math.max(1,Math.round((j-W)*e))}else{const W=Math.max(o.left,r.left),j=Math.min(o.right,r.right);He=!0,ve=Math.round((W-r.left+H)*e),P=h>0?_-he:0,q=Math.max(1,Math.round((j-W)*e)),$=he}const et={x:ve,y:P,w:q,h:$,flipX:ne,flipY:He,sx:u,sy:d},we={x:0,y:0,w:k,h:_,r:Math.max(0,a.cornerRadius*e)},T=i?Math.min(1,X*yo):Math.min(bo,X*Hr*yo*$r);Kr(O,s,f,m,k,_,T,le,et,we,e,i?Math.max(k,_):void 0),i||(Zr(V,s,f,m,k,_,we,X,D,le,Vr,et),en(V,we,Y,L,oe,re,ue,Math.min(.85,Dr*X))),I&&(S.globalCompositeOperation="lighter",S.drawImage(me,0,0),Z.globalCompositeOperation="lighter",Z.drawImage(Ue,0,0))}for(const ee of U)nn(S,Z,o,r,ee,k,_,H,e);S.globalCompositeOperation="source-over",Z.globalCompositeOperation="source-over"}}let _t=!1,ko=0;function dn(){_t||(_t=!0,!(typeof requestAnimationFrame>"u")&&requestAnimationFrame(e=>{_t=!1,!(e-ko<ma)&&(ko=e,la())}))}const So="metal-fx-styles",hn=`
.metal-fx-root {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  isolation: isolate;
  overflow: visible;
  background: #272727;
  color: #f8f8f8;
}
.metal-fx-root[data-theme='light'] {
  background: #ffffff;
  color: #1d1d1d;
}

.metal-fx-root::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 2;
  box-shadow: inset 0 0 50px 0 rgba(255, 255, 255, 0.02);
}
.metal-fx-root[data-theme='light']::before {
  box-shadow: inset 0 0 50px 0 rgba(0, 0, 0, 0.02);
}

.metal-fx-root::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light']::after {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06);
}
/* Circle variant gets a thicker outer rim than the button variant. */
.metal-fx-root[data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.1);
}
.metal-fx-root[data-theme='light'][data-variant='circle']::after {
  box-shadow: inset 0 0 0 2px rgba(0, 0, 0, 0.06);
}

.metal-fx-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  z-index: 0;
  pointer-events: none;
  border-radius: inherit;
}

/* The inner spacer — defines the inset geometry where the metal ring meets
   the interior (3 px for Button, 1-2 px for Circle) and carries the Circle dark
   hairline ('box-shadow: inset' rules below). Intentionally transparent so
   the wrapper's background propagates through to the punched shader centre,
   giving consumers a single surface tone to override. See "Single-surface
   background" in the file header for the rationale. */
.metal-fx-inner {
  position: absolute;
  inset: 3px;
  border-radius: inherit;
  z-index: 1;
  pointer-events: none;
}

.metal-fx-root[data-variant='button'][data-shape='pill'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 20px) - 3px);
}
.metal-fx-root[data-variant='button'][data-shape='circle'] .metal-fx-inner {
  border-radius: calc(var(--mfx-radius, 16px) - 3px);
}
.metal-fx-root[data-variant='circle'][data-shape='pill'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 20px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
.metal-fx-root[data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  inset: 0;
  border-radius: var(--mfx-radius, 16px);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.45);
}
/* Circle-variant hairline alpha — light mode.
   Source-of-truth: index.html L2261-2267. The 0.45-alpha black inset that
   reads as a single-pixel frame against the dark interior is too heavy
   on a #ffffff inner: it ends up looking like a hard 2-px black ring
   against the iridescent shader. Suppressed entirely (alpha 0) — the
   shader's own iridescent rim already defines the silhouette in light
   mode, so an extra dark hairline only competes with it. The rule is
   kept (rather than deleted) as a tunable hook in case a future variant
   wants to re-introduce a soft edge. NOTE: we keep the dark-mode inset
   and border-radius values because — unlike index.html — our renderer
   does NOT overscan the canvas in light mode, so there is no 1-px gap
   between inner element and shader to compensate for. */
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='pill'] .metal-fx-inner,
.metal-fx-root[data-theme='light'][data-variant='circle'][data-shape='circle'] .metal-fx-inner {
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0);
}

/* ─── Combined glow SVG (z=3) ──────────────────────────────────────────────
   Single SVG per instance that holds BOTH the wide-halo group
   (#mfx_haloTravel) and the catch-light group (#mfx_extraTravel), exactly
   mirroring canonical's _buildGlowSvgInner (index.html L8078). One
   mix-blend-mode: screen lifts the combined composite onto the shader
   ring; per-frame opacity attributes on each inner group still drive the
   independent fade-in / fade-out cycles for the halo and the catch-light.

   Why a single SVG: the circle variant anchors halo + catch-light at the same
   perimeter point, so they overlap in the bright zone. Two separately-
   screened SVGs would double-screen the overlap (A + B + C - AB - AC -
   BC + ABC instead of A + B + C - AB - AC once both groups composite
   in source-over inside one SVG and then screen against the host once).
   That overlap looked muted versus canonical specifically on the circle
   variant where both layers travel together.

   Source-of-truth opacity: #btnGlowSvg drops to 0.7 in dark and 0.2746 in
   light (index.html L632/L643). */
.metal-fx-glow-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 3;
  pointer-events: none;
  opacity: 0.7;
}
.metal-fx-root[data-theme='light'] .metal-fx-glow-svg {
  /* Light-mode 1-px overscan mirrors .btn-glow-svg in metal.html so the
     halo stays glued to the visible silhouette (the shader ring there sits
     1 px outside the host's padding box). */
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  mix-blend-mode: multiply;
  /* Source-of-truth: html[data-theme="light"] #btnGlowSvg { opacity: 0.2746 }
     → −35 % from 0.4225 from the original 0.7 dark-mode opacity. */
  opacity: 0.2746;
  filter: saturate(5.355) brightness(0.78);
}
/* Circle light-mode small variants (e.g. 36×36 send button): the geometrically
   shrunk halo loses density when multiplied against #ffffff. Mirror the
   canonical override at index.html L2316 — bump saturation + drop brightness
   so the small glow holds together visually. */
.metal-fx-root[data-variant='circle'][data-shape='circle'][data-theme='light'] .metal-fx-glow-svg {
  filter: saturate(7.5) brightness(0.6);
}

/* The wrapped child — hoisted into z=5 so it sits above every overlay, with
   normalized chrome so consumer button styles don't fight the metal frame. */
.metal-fx-content {
  position: relative;
  z-index: 5;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  pointer-events: none;
}
.metal-fx-content > * {
  pointer-events: auto;
}
.metal-fx-root[data-normalize='true'] .metal-fx-content > * {
  background: transparent !important;
  border: 0 !important;
  outline: 0 !important;
  box-shadow: none !important;
  /* Sizing: we deliberately DO NOT force \`width: 100%; height: 100%\` on the
     child here. That used to be the contract ("the wrapper is the visible
     button surface; the child stretches to fill it"), but it created a cyclic
     percentage dependency: the wrapper is \`inline-flex\` with no intrinsic
     size, .metal-fx-content is \`width/height: 100%\` of the wrapper, and the
     child was \`100%\` of .metal-fx-content. With nothing breaking the cycle,
     icon-only / class-sized children collapsed.

     The new contract: the child sizes itself (intrinsic content, CSS class,
     or inline style — all work), and the wrapper's \`inline-flex\` wraps it
     tightly. Consumers who want a metal frame BIGGER than the child (e.g.
     padding around an icon) size <MetalFx style={{ width, height }}> AND
     explicitly set width/height on the child to fill (or accept that the
     child renders at its intrinsic size, centered).

     Typography is intentionally NOT touched. We used to apply
     \`color: inherit; font: inherit;\` here to "match" the wrapper, but
     \`font: inherit\` is a shorthand that overrides font-family, font-size,
     font-weight, AND line-height on the child — which (a) shrank the
     button height (line-height changes propagate through the flex
     content box) and (b) scaled em-based icons / font-icons inside the
     child to whatever the wrapper inherited. The wrapper now stays out
     of the child's typography entirely; consumers who want typographic
     normalization can apply it themselves on the child element. */
}

[data-metal-fx-reflection] {
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-radius: inherit;
  overflow: hidden;
  z-index: 0;
  isolation: isolate;
}
.metal-fx-reflection-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: blur(4px) saturate(1.2) brightness(1.58);
}
.metal-fx-reflection-stroke-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  filter: saturate(1.35) brightness(1.75);
}
/* Hosts that participate as reflection targets need positioning + isolation
   so the wrap composites only against the host (not the parent stack). The
   wrap injects these inline as well, but stating them here keeps reflections
   working on hosts that already have other inline styles applied. */
[data-metal-fx-reflect-host] {
  isolation: isolate;
}
`;let Rt=!1;function fn(){if(Rt||typeof document>"u")return;if(document.getElementById(So)){Rt=!0;return}const e=document.createElement("style");e.id=So,e.textContent=hn,document.head.appendChild(e),Rt=!0}fn();const mn={position:"absolute",inset:0,width:"100%",height:"100%"},pn={position:"absolute",inset:3},gn={position:"absolute",inset:0,pointerEvents:"none",zIndex:3,borderRadius:"inherit"},xn={position:"absolute",inset:0,pointerEvents:"none",zIndex:4},Qe=new Map;function vn(){const e=globalThis;e.__MFX_DEBUG__&&(e.__mfxGlow=Qe)}Ha((e,t)=>{const a=Qe.get(e);return a?Br(a.handles,e,t,e.opacityMul*e.glowGain,a.themeRef.current):!1});function wn(e){const[t,a]=G.useState(()=>e!=="auto"?e:typeof window>"u"||!window.matchMedia||window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return G.useEffect(()=>{if(e!=="auto"){a(e);return}if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia("(prefers-color-scheme: dark)"),o=()=>a(r.matches?"dark":"light");return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[e]),t}const ca=G.forwardRef(function({children:e,variant:t="button",preset:a="chromatic",theme:r="auto",strength:o=1,glowGain:i=1,paused:n=!1,borderRadius:l,normalizeHostStyles:s=!0,reflectionTargets:c,disableGlow:u=!1,innerShadow:d,shaderScale:f,ringCssPx:m,scale:g=1,mask:p,glowMode:M="mask",className:b,style:v,...h},y){const w=G.useRef(null),B=G.useRef(null),A=G.useRef(null),F=G.useRef(null),E=G.useRef(null),X=G.useRef(null),U=G.useRef(null),z=G.useRef(null),C=G.useRef("dark"),D=G.useRef(0),[Y,H]=G.useState(!1),k=wn(r),_=G.useMemo(()=>Uo(),[]);C.current=k;const S=t==="circle"?"circle":"pill",Z=!u;G.useImperativeHandle(y,()=>w.current,[]);const ee=(I,O)=>{if(S==="circle")return Math.min(I,O)/2;const V=typeof l=="number"?l:(()=>{var N;const L=(N=X.current)==null?void 0:N.firstElementChild;if(L){const oe=parseFloat(getComputedStyle(L).borderTopLeftRadius);if(Number.isFinite(oe)&&oe>0)return oe}return D.current})();return Math.min(V,Math.min(I,O)/2)};G.useEffect(()=>{_&&Ga(a,k)},[a,k,_]),G.useEffect(()=>{const I=U.current;I&&Ie(I,{mask:p??null})},[p]),G.useEffect(()=>{const I=U.current;I&&Ie(I,{paused:n})},[n]),G.useEffect(()=>{const I=U.current;if(!I)return;const O={};f!==void 0&&(O.shaderScale=f),m!==void 0&&(O.ringCssPx=m),g!==void 0&&(O.scale=g),Object.keys(O).length>0&&Ie(I,O)},[f,m,g]),G.useLayoutEffect(()=>{const I=B.current,O=w.current,V=A.current;if(!I||!O||!_)return;{const T=getComputedStyle(O),W=parseFloat(T.borderTopLeftRadius);D.current=Number.isFinite(W)?W:0}const N=()=>{const T=O.getBoundingClientRect(),W=Math.max(1,Math.round(T.width)),j=Math.max(1,Math.round(T.height));return{cssWidth:W,cssHeight:j,cornerRadius:ee(W,j)}},L=N();U.current=La({onComposite:()=>{const T=U.current,W=z.current;T&&W&&Tr(W,T.deform);const j=E.current;T&&j&&oa(j,T.deform)},hostCanvas:I,cssWidth:L.cssWidth,cssHeight:L.cssHeight,cornerRadius:L.cornerRadius,kind:S,paused:n,shaderScale:f,ringCssPx:m,scale:g,mask:p??null,onFirstCopy:()=>H(!0)}),O.style.setProperty("--mfx-radius",`${L.cornerRadius}px`),O.style.borderRadius=`${L.cornerRadius}px`;const oe=(T,W)=>{if(!p||M==="ring")return{};const j=window.devicePixelRatio||1,ae=document.createElement("canvas");ae.width=Math.max(1,Math.round(T*j)),ae.height=Math.max(1,Math.round(W*j));const tt=ae.getContext("2d");if(!tt)return{};tt.fillStyle="#fff",p(tt,ae.width,ae.height,j);const ha=tt.getImageData(0,0,ae.width,ae.height).data,jt=[],ot=Math.max(1,Math.round(2*j));for(let at=ot>>1;at<ae.height;at+=ot)for(let rt=ot>>1;rt<ae.width;rt+=ot)ha[(at*ae.width+rt)*4+3]>128&&jt.push({x:rt/j,y:at/j});return{samplePoints:jt,maskDataUrl:ae.toDataURL("image/png")}};V&&(z.current=ho(V,{width:L.cssWidth,height:L.cssHeight,cornerRadius:L.cornerRadius,kind:S,scale:g,...oe(L.cssWidth,L.cssHeight)}));const re=T=>{if(!V)return;const W=z.current;V.innerHTML="",z.current=ho(V,{width:T.cssWidth,height:T.cssHeight,cornerRadius:T.cornerRadius,kind:S,scale:g,...oe(T.cssWidth,T.cssHeight)}),W&&Or(W,z.current);const j=U.current;j&&z.current&&Qe.set(j,{handles:z.current,themeRef:C})},ue=()=>d?d===!0?mo:{...mo,...d}:null,le=T=>{const W=F.current,j=U.current;go(E.current),E.current=null;const ae=ue();!W||!j||!ae||(E.current=Ar(W,{width:T.cssWidth,height:T.cssHeight,cornerRadius:T.cornerRadius,kind:S,ring:j.ringCssPx},ae))};le(L);let de=0,he=L.cssWidth,ve=L.cssHeight,P=L.cornerRadius;const q=new ResizeObserver(()=>{de===0&&(de=requestAnimationFrame(()=>{de=0;const T=N(),W=U.current;!W||Math.abs(T.cssWidth-he)<.5&&Math.abs(T.cssHeight-ve)<.5&&Math.abs(T.cornerRadius-P)<.5||(he=T.cssWidth,ve=T.cssHeight,P=T.cornerRadius,Ie(W,{cssWidth:T.cssWidth,cssHeight:T.cssHeight,cornerRadius:T.cornerRadius}),O.style.setProperty("--mfx-radius",`${T.cornerRadius}px`),O.style.borderRadius=`${T.cornerRadius}px`,re(T),le(T))}))});q.observe(O);let $=null;const ne=()=>{const T=U.current;if(T&&Da(T)){const W=N();re(W),le(W)}He()},He=()=>{$==null||$.removeEventListener("change",ne),$=typeof window.matchMedia=="function"?window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`):null,$==null||$.addEventListener("change",ne)};He();const et=Qa(T=>{T&&U.current&&re(N())});let we=null;return typeof IntersectionObserver<"u"&&(we=new IntersectionObserver(T=>{const W=U.current;if(W)for(const j of T)Wa(W,j.isIntersecting)},{rootMargin:"64px"}),we.observe(O)),U.current&&z.current&&(Qe.set(U.current,{handles:z.current,themeRef:C}),Na(U.current)),Ka(),vn(),()=>{Za(),go(E.current),E.current=null,q.disconnect(),$==null||$.removeEventListener("change",ne),we==null||we.disconnect(),et(),de!==0&&cancelAnimationFrame(de);const T=U.current;T&&(Qe.delete(T),Va(T),za(T)),U.current=null,z.current=null,V&&(V.innerHTML="")}},[S]),G.useEffect(()=>{const I=U.current;I&&Ie(I,{opacityMul:Math.max(0,Math.min(1,o)),glowGain:Math.max(0,i)})},[o,i,t]),G.useEffect(()=>{const I=U.current,O=w.current;if(!I||!O||!c||k!=="dark")return;I.onAfterFrame=dn;const V=c.flatMap(N=>{const L="current"in N?N:N.ref,oe="current"in N?1:N.strength??1;return L.current?[{el:L.current,strength:oe}]:[]});for(const{el:N,strength:L}of V)ln(N,I,O,L);return()=>{I.onAfterFrame=void 0;for(const{el:N}of V)cn(N)}},[c,k]),G.useEffect(()=>{const I=w.current,O=U.current;if(!I||!O)return;const V=ee(O.cssWidth,O.cssHeight);Ie(O,{cornerRadius:V}),I.style.setProperty("--mfx-radius",`${V}px`),I.style.borderRadius=`${V}px`},[l,k,t,S]);const te=G.useMemo(()=>({...v,"--mfx-strength":String(Math.min(1,Math.max(0,o))),opacity:Y?1:0,visibility:Y?"visible":"hidden",transition:Y?"opacity 0.15s ease-out":"none"}),[v,o,Y]);return _?se.jsxs("div",{...h,ref:w,className:b?`metal-fx-root ${b}`:"metal-fx-root","data-variant":t,"data-shape":S,"data-theme":k,"data-paused":n?"true":void 0,"data-normalize":s?"true":"false",style:te,children:[se.jsx("canvas",{ref:B,className:"metal-fx-canvas",style:mn}),se.jsx("div",{className:"metal-fx-inner","aria-hidden":"true",style:pn}),se.jsx("div",{ref:A,"aria-hidden":"true",style:{...gn,display:Z?void 0:"none"}}),d?se.jsx("div",{ref:F,"aria-hidden":"true",style:xn}):null,se.jsx("div",{ref:X,className:"metal-fx-content",children:e})]}):se.jsx("div",{...h,ref:w,className:b?`metal-fx-fallback ${b}`:"metal-fx-fallback","data-metal-fx-unsupported":"",style:{display:"inline-flex",...v},children:e})});ca.displayName="MetalFx";function ua(e,t,a,r){const o=getComputedStyle(a),i=t.getBoundingClientRect(),n=document.createRange();n.selectNodeContents(a);const l=n.getBoundingClientRect();n.detach(),e.save(),e.scale(r,r),e.font=`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,e.textAlign="left",e.textBaseline="alphabetic";const s=a.textContent??"",c=e.measureText(s),u=c.fontBoundingBoxAscent??parseFloat(o.fontSize)*.9,d=c.fontBoundingBoxDescent??parseFloat(o.fontSize)*.2,f=l.left-i.left,m=l.top-i.top+(l.height-(u+d))/2+u;e.fillText(s,f,m),e.restore()}const da={offsetY:1,blur:.5,alpha:.9},Ct=Object.freeze({metalOpacity:.62,shaderScale:2.8,glowGain:2.5,innerShadow:da});function bn(e,t,a,r){const o=window.devicePixelRatio||1,i=t.getBoundingClientRect(),n=Math.max(1,Math.round(i.width*o)),l=Math.max(1,Math.round(i.height*o)),s=document.createElement("canvas");s.width=n,s.height=l;const c=s.getContext("2d",{willReadFrequently:!0}),u=e.getContext("2d");if(!c||!u)return;c.fillStyle="#fff",ua(c,t,a,o);const d=c.getImageData(0,0,n,l).data,f=n*l,m=new Float32Array(f);for(let h=0,y=3;h<f;h++,y+=4)m[h]=d[y]/255;const g=Math.max(1,Math.round(r.offsetY*o))*n,p=new Float32Array(f);for(let h=0;h<f;h++){const y=h>=g?m[h-g]:0;p[h]=Math.max(0,m[h]-y)}const M=ht(p,n,l,r.blur*o);e.width=n,e.height=l,e.style.width=`${i.width}px`,e.style.height=`${i.height}px`;const b=u.createImageData(n,l),v=b.data;for(let h=0,y=0;h<f;h++,y+=4)v[y]=255,v[y+1]=255,v[y+2]=255,v[y+3]=Math.round(Math.min(1,M[h]*m[h]*r.alpha)*255);u.putImageData(b,0,0)}const To="mfx-bare-style",yn=".metal-fx-root[data-mfx-bare]{background:transparent!important}.metal-fx-root[data-mfx-bare]::before,.metal-fx-root[data-mfx-bare]::after{box-shadow:none!important}.metal-fx-root[data-mfx-bare] .metal-fx-inner{display:none!important}";function Mn({children:e,font:t,color:a,strength:r=1,theme:o,reflectionTargets:i,className:n,innerShadow:l=da,glow:s=!1,glowGain:c=Ct.glowGain,metalOpacity:u=Ct.metalOpacity,shaderScale:d=Ct.shaderScale}){const f=G.useRef(null),m=G.useRef(null);G.useEffect(()=>{var M,b,v,h;if(!document.getElementById(To)){const B=document.createElement("style");B.id=To,B.textContent=yn,document.head.appendChild(B)}(M=f.current)==null||M.setAttribute("data-mfx-bare","");const y=(b=f.current)==null?void 0:b.querySelector("canvas.metal-fx-canvas");y&&(y.style.zIndex="6");const w=(h=(v=f.current)==null?void 0:v.querySelector(".metal-fx-glow-svg"))==null?void 0:h.parentElement;w&&(w.style.zIndex="7")},[]),G.useEffect(()=>{var M;const b=f.current,v=m.current;if(!b||!v||!l)return;const h=document.createElement("canvas");h.className="metal-fx-text-rim",h.setAttribute("aria-hidden","true"),h.style.cssText="position:absolute;left:0;top:0;pointer-events:none;z-index:8",b.appendChild(h);const y=()=>bn(h,b,v,l);y();let w=!0;(M=document.fonts)==null||M.ready.then(()=>{w&&y()});const B=new ResizeObserver(y);B.observe(b);let A=null;const F=()=>{A==null||A.removeEventListener("change",E),A=typeof window.matchMedia=="function"?window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`):null,A==null||A.addEventListener("change",E)},E=()=>{w&&(y(),F())};return F(),()=>{w=!1,B.disconnect(),A==null||A.removeEventListener("change",E),h.remove()}},[l]);const g=G.useCallback((M,b,v,h)=>{const y=f.current,w=m.current;y&&w&&ua(M,y,w,h)},[]),p={font:t,color:a,letterSpacing:0,whiteSpace:"nowrap"};return se.jsx(ca,{ref:f,preset:"chromatic",theme:o,strength:r*u,glowGain:c,disableGlow:!s,mask:g,reflectionTargets:i,shaderScale:d,borderRadius:4,style:{background:"transparent",borderRadius:4},children:se.jsx("span",{ref:m,className:n,style:p,"aria-label":e,children:e})})}const _n=Object.freeze({enabled:!0,applyTo:"ring",strength:.74,fadeInMs:200,fadeOutMs:350,smoothMs:140,reach:36,blob:13,liquidBlob:10,maxDisp:9,gain:.6,pressGain:.55,pullGain:.49,press:5,liquid:7.5,liquidReach:8,liquidStiffness:53,liquidDamping:9,stiffness:260,damping:13,mass:1,follow:.32,mapRes:2,smooth:.25});({..._n});function Cn({value:e,flat:t}){return Uo()?se.jsx(Mn,{font:"800 128px/1 'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', sans-serif",color:"#0268B5",theme:"light",strength:1,metalOpacity:.7,children:e}):se.jsx(se.Fragment,{children:t})}export{Cn as default};
