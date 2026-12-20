/*! Dens-UI Pro preview build v0.2.0. Copyright (c) 2026 Denslab. All rights reserved. This is a compiled preview, not open source. It is not covered by the MIT license of Dens-UI. You may view and try it in a browser. Copying, extracting or reusing any part of it is not allowed. Get the source with a Dens-UI Pro licence: https://dendense.github.io/dens-ui/#/pro TradingView Lightweight Charts (Apache-2.0) and TanStack Table (MIT) keep their own licences. */
import{D as e,E as t,Lt as n,M as r,O as i,T as a,_ as o,fn as s,j as c,pn as l,w as u}from"./demo-ErhH7T-3.js";import{t as d}from"./slider-BLRy4FBd.js";import{a as f,c as p,d as m,f as h,i as g,l as _,m as v,n as y,o as b,p as x,r as S,s as C,t as w,u as T}from"./dither-field-umLmWIJ7.js";var E=l(s(),1);function D(e){return!/^(data|blob):/i.test(e.trim())}function O(e){return e.complete&&e.naturalWidth>0}function k(e,t){return new Promise((n,r)=>{if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement){if(O(e))return n(e);let i=()=>O(e)?n(e):r(Error(`The image could not be loaded.`));e.addEventListener(`load`,i,{once:!0,signal:t}),e.addEventListener(`error`,i,{once:!0,signal:t});return}let i=new Image,a=null,o;if(typeof e==`string`)o=e,D(o)&&(i.crossOrigin=`anonymous`);else if(e instanceof Blob)a=URL.createObjectURL(e),o=a;else return r(Error(`The image could not be loaded.`));let s=()=>{a&&URL.revokeObjectURL(a)};t.addEventListener(`abort`,()=>{i.src=``,s()}),i.decoding=`async`,i.src=o,i.decode().then(()=>n(i)).catch(()=>r(Error(typeof e==`string`&&D(e)?`The image could not be loaded. If it lives on another site, that site must allow CORS.`:`The image could not be loaded.`))).finally(s)})}function A(e,t){let[n,r]=E.useState({image:null,status:`idle`}),i=E.useRef(t);return i.current=t,E.useEffect(()=>{if(!e){r({image:null,status:`idle`});return}let t=new AbortController;return r(e=>({image:e.image,status:`loading`})),k(e,t.signal).then(e=>{t.signal.aborted||r({image:e,status:`ready`})},e=>{t.signal.aborted||(r(e=>({image:e.image,status:`error`})),i.current?.(e))}),()=>t.abort()},[e]),n}var j=n(),M=`#version 300 es
precision mediump float;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform float u_radius;
uniform float u_contrast;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_size;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_grainSize;
uniform float u_grid;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_type;

in vec2 v_imageUV;

out vec4 fragColor;

${h}

${T}
${x}
${m}

float valueNoise(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  float x1 = mix(a, b, u.x);
  float x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float lst(float edge0, float edge1, float x) {
  return clamp((x - edge0) / (edge1 - edge0), 0.0, 1.0);
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

float getCircle(vec2 uv, float r, float baseR) {
  r = mix(.25 * baseR, 0., r);
  float d = length(uv - .5);
  float aa = fwidth(d);
  return 1. - smoothstep(r - aa, r + aa, d);
}

float getCell(vec2 uv) {
  float insideX = step(0.0, uv.x) * (1.0 - step(1.0, uv.x));
  float insideY = step(0.0, uv.y) * (1.0 - step(1.0, uv.y));
  return insideX * insideY;
}

float getCircleWithHole(vec2 uv, float r, float baseR) {
  float cell = getCell(uv);

  r = mix(.75 * baseR, 0., r);
  float rMod = mod(r, .5);

  float d = length(uv - .5);
  float aa = fwidth(d);
  float circle = 1. - smoothstep(rMod - aa, rMod + aa, d);
  if (r < .5) {
    return circle;
  } else {
    return cell - circle;
  }
}

float getGooeyBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = .3;
  if (u_grid == 1.) {
    sizeRadius = .42;
  }
  sizeRadius = mix(sizeRadius * baseR, 0., r);
  d = 1. - sst(0., sizeRadius, d);

  d = pow(d, 2. + baseR);
  return d;
}

float getSoftBall(vec2 uv, float r, float baseR) {
  float d = length(uv - .5);
  float sizeRadius = clamp(baseR, 0., 1.);
  sizeRadius = mix(.5 * sizeRadius, 0., r);
  d = 1. - lst(0., sizeRadius, d);
  float powRadius = 1. - lst(0., 2., baseR);
  d = pow(d, 4. + 3. * powRadius);
  return d;
}

float sigmoid(float x, float k) {
  return 1.0 / (1.0 + exp(-k * (x - 0.5)));
}

float getLumAtPx(vec2 uv, float contrast) {
  vec4 tex = sampleImage(uv);
  vec3 color = vec3(
  sigmoid(tex.r, contrast),
  sigmoid(tex.g, contrast),
  sigmoid(tex.b, contrast)
  );
  float lum = dot(vec3(0.2126, 0.7152, 0.0722), color);
  lum = mix(1., lum, tex.a);
  lum = u_inverted ? (1. - lum) : lum;
  return lum;
}

float getLumBall(vec2 p, vec2 pad, vec2 inCellOffset, float contrast, float baseR, float stepSize, out vec4 ballColor) {
  p += inCellOffset;
  vec2 uv_i = floor(p);
  vec2 uv_f = fract(p);
  vec2 samplingUV = (uv_i + .5 - inCellOffset) * pad + vec2(.5);
  float outOfFrame = getUvFrame(samplingUV, pad * stepSize);

  float lum = getLumAtPx(samplingUV, contrast);
  ballColor = texture(u_image, samplingUV);
  ballColor *= outOfFrame;

  float ball = 0.;
  if (u_type == 0.) {
    // classic
    ball = getCircle(uv_f, lum, baseR);
  } else if (u_type == 1.) {
    // gooey
    ball = getGooeyBall(uv_f, lum, baseR);
  } else if (u_type == 2.) {
    // holes
    ball = getCircleWithHole(uv_f, lum, baseR);
  } else if (u_type == 3.) {
    // soft
    ball = getSoftBall(uv_f, lum, baseR);
  }

  return ball * outOfFrame;
}

void main() {

  float stepMultiplier = 1.;
  if (u_type == 0.) {
    // classic
    stepMultiplier = 2.;
  } else if (u_type == 1. || u_type == 3.) {
    // gooey & soft
    stepMultiplier = 6.;
  }

  float cellsPerSide = mix(300., 7., pow(u_size, .7));
  if (u_size > 1.) {
    cellsPerSide = 7. / u_size;
  }
  cellsPerSide /= stepMultiplier;
  float cellSizeY = 1. / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1. / u_imageAspectRatio, 1.);
  if (u_type == 1. && u_grid == 1.) {
    // gooey diagonal grid works differently
    pad *= .7;
  }

  vec2 uv = v_imageUV;
  uv -= vec2(.5);
  uv /= pad;

  float contrast = mix(0., 15., pow(u_contrast, 1.5));
  float baseRadius = u_radius;
  if (u_originalColors == true) {
    contrast = mix(.1, 4., pow(u_contrast, 2.));
    baseRadius = 2. * pow(.5 * u_radius, .3);
  }

  float totalShape = 0.;
  vec3 totalColor = vec3(0.);
  float totalOpacity = 0.;

  vec4 ballColor;
  float shape;
  float stepSize = 1. / stepMultiplier;
  for (float x = -0.5; x < 0.5; x += stepSize) {
    for (float y = -0.5; y < 0.5; y += stepSize) {
      vec2 offset = vec2(x, y);

      if (u_grid == 1.) {
        float rowIndex = floor((y + .5) / stepSize);
        float colIndex = floor((x + .5) / stepSize);
        if (stepSize == 1.) {
          rowIndex = floor(uv.y + y + 1.);
          if (u_type == 1.) {
            colIndex = floor(uv.x + x + 1.);
          }
        }
        if (u_type == 1.) {
          if (mod(rowIndex + colIndex, 2.) == 1.) {
            continue;
          }
        } else {
          if (mod(rowIndex, 2.) == 1.) {
            offset.x += .5 * stepSize;
          }
        }
      }

      shape = getLumBall(uv, pad, offset, contrast, baseRadius, stepSize, ballColor);
      totalColor   += ballColor.rgb * shape;
      totalShape   += shape;
      totalOpacity += shape;
    }
  }

  const float eps = 1e-4;

  totalColor /= max(totalShape, eps);
  totalOpacity /= max(totalShape, eps);

  float finalShape = 0.;
  if (u_type == 0.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 1.) {
    float aa = fwidth(totalShape);
    float th = .5;
    finalShape = smoothstep(th - aa, th + aa, totalShape);
  } else if (u_type == 2.) {
    finalShape = min(1., totalShape);
  } else if (u_type == 3.) {
    finalShape = totalShape;
  }

  float grainDensity = u_grainSize <= 1. ? mix(2000., 200., u_grainSize) : 200. / (u_grainSize * u_grainSize);
  vec2 grainSize = grainDensity * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = v_imageUV - .5;
  grainUV *= grainSize;
  grainUV += .5;
  if (u_grainMixer > 0.) {
    float grainMixer = min(u_grainMixer, 1.);
    float grainReach = .3 * max(u_grainMixer - 1., 0.);
    float grain = valueNoise(grainUV);
    grain = smoothstep(.55 - grainReach, .7 + .2 * grainMixer - grainReach, grain);
    grain *= grainMixer;
    finalShape = mix(finalShape, 0., grain);
  }

  vec3 color = vec3(0.);
  float opacity = 0.;

  if (u_originalColors == true) {
    color = totalColor * finalShape;
    opacity = totalOpacity * finalShape;

    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    color = color + bgColor * (1. - opacity);
    opacity = opacity + u_colorBack.a * (1. - opacity);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;

    color = fgColor * finalShape;
    opacity = fgOpacity * finalShape;
    color += bgColor * (1. - opacity);
    opacity += bgOpacity * (1. - opacity);
  }

  if (u_grainOverlay > 0.) {
    float grainOverlay = valueNoise(rotate(grainUV, 1.) + vec2(3.));
    grainOverlay = mix(grainOverlay, valueNoise(rotate(grainUV, 2.) + vec2(-1.)), .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = (u_grainOverlay <= 1. ? u_grainOverlay : sqrt(u_grainOverlay)) * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, min(1., .5 * grainOverlayStrength));

    opacity += .5 * grainOverlayStrength;
  }
  opacity = clamp(opacity, 0., 1.);

  fragColor = vec4(color, opacity);
}
`,N={classic:0,gooey:1,holes:2,soft:3},P={square:0,hex:1},F={newsprint:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,originalColors:!1,inverted:`auto`,type:`classic`,grid:`hex`,size:.4,radius:1.25,contrast:.45,grainMixer:.15,grainOverlay:.1,grainSize:.5},mars:{colorBack:`var(--brand)`,colorFront:`color-mix(in oklab, var(--brand) 25%, white)`,originalColors:!1,inverted:`auto`,type:`soft`,grid:`square`,size:.8,radius:1.5,contrast:.35,grainMixer:0,grainOverlay:0,grainSize:.5},colour:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,originalColors:!0,inverted:!1,type:`classic`,grid:`square`,size:.55,radius:1.8,contrast:.2,grainMixer:0,grainOverlay:0,grainSize:.5}};function I(e,t){return p(e)>p(t)}function L(e){let t={...F.newsprint,...e},n=t.inverted===`auto`;return{uniforms:{u_type:N[t.type],u_grid:P[t.grid],u_size:Math.max(0,t.size),u_radius:Math.max(0,t.radius),u_contrast:Math.max(0,t.contrast),u_originalColors:t.originalColors,u_inverted:!n&&t.inverted===!0,u_grainMixer:Math.max(0,t.grainMixer),u_grainOverlay:Math.max(0,t.grainOverlay),u_grainSize:Math.max(0,t.grainSize),...b(t,`cover`)},colors:{u_colorBack:t.colorBack,u_colorFront:t.colorFront},autoInvert:n&&!t.originalColors}}function R({src:e,alt:t,onImageError:n,preset:r=`newsprint`,colorBack:i,colorFront:a,originalColors:o,inverted:s,type:c,grid:l,size:u,radius:d,contrast:p,grainMixer:m,grainOverlay:h,grainSize:g,fit:_,scale:v,rotation:y,offsetX:b,offsetY:x,originX:S,originY:w,worldWidth:T,worldHeight:E,...D}){let{image:O}=A(e,n),k={colorBack:i,colorFront:a,originalColors:o,inverted:s,type:c,grid:l,size:u,radius:d,contrast:p,grainMixer:m,grainOverlay:h,grainSize:g,fit:_,scale:v,rotation:y,offsetX:b,offsetY:x,originX:S,originY:w,worldWidth:T,worldHeight:E},N=L({...F[r],...C(k)});return(0,j.jsx)(f,{fragmentShader:M,uniforms:N.uniforms,colors:N.colors,images:{u_image:O},derive:N.autoInvert?e=>({u_inverted:I(e.u_colorFront,e.u_colorBack)}):void 0,fallbackColor:N.colors.u_colorBack,label:t||void 0,...D})}function ee(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function te(e=128,t=24301){let n=ee(t),r=new Uint8ClampedArray(e*e*4);for(let e=0;e<r.length;e+=4)r[e]=n()*256,r[e+1]=n()*256,r[e+2]=n()*256,r[e+3]=255;return r}var z=null;function ne(){if(z)return z;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);return t?(t.putImageData(new ImageData(te(128),128,128),0,0),z=e,e):null}var re=`#version 300 es
precision mediump float;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform vec4 u_colorBack;
uniform vec4 u_colorC;
uniform vec4 u_colorM;
uniform vec4 u_colorY;
uniform vec4 u_colorK;
uniform float u_size;
uniform float u_contrast;
uniform float u_grainSize;
uniform float u_grainMixer;
uniform float u_grainOverlay;
uniform float u_gridNoise;
uniform float u_softness;
uniform float u_floodC;
uniform float u_floodM;
uniform float u_floodY;
uniform float u_floodK;
uniform float u_gainC;
uniform float u_gainM;
uniform float u_gainY;
uniform float u_gainK;
uniform float u_type;
uniform sampler2D u_noiseTexture;

in vec2 v_imageUV;
out vec4 fragColor;

vec4 sampleImage(vec2 uv) {
  vec4 image = texture(u_image, uv);
  image.rgb /= max(image.a, .0001);
  return image;
}

const float shiftC = -.5;
const float shiftM = -.25;
const float shiftY = .2;
const float shiftK = 0.;

// Precomputed sin/cos for rotation angles (15°, 75°, 0°, 45°)
const float cosC = 0.9659258;  const float sinC = 0.2588190;   // 15°
const float cosM = 0.2588190;  const float sinM = 0.9659258;   // 75°
const float cosY = 1.0;        const float sinY = 0.0;         // 0°
const float cosK = 0.7071068;  const float sinK = 0.7071068;   // 45°

${T}

vec2 randomRG(vec2 p) {
  vec2 uv = floor(p) / 100. + .5;
  return texture(u_noiseTexture, fract(uv)).rg;
}
vec3 hash23(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.3183099, 0.3678794, 0.3141592)) + 0.1;
  p3 += dot(p3, p3.yzx + 19.19);
  return fract(vec3(p3.x * p3.y, p3.y * p3.z, p3.z * p3.x));
}

float sst(float edge0, float edge1, float x) {
  return smoothstep(edge0, edge1, x);
}

vec3 valueNoise3(vec2 st) {
  vec2 i = floor(st);
  vec2 f = fract(st);
  vec3 a = hash23(i);
  vec3 b = hash23(i + vec2(1.0, 0.0));
  vec3 c = hash23(i + vec2(0.0, 1.0));
  vec3 d = hash23(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec3 x1 = mix(a, b, u.x);
  vec3 x2 = mix(c, d, u.x);
  return mix(x1, x2, u.y);
}

float getUvFrame(vec2 uv, vec2 pad) {
  float left   = smoothstep(-pad.x, 0., uv.x);
  float right  = smoothstep(1. + pad.x, 1., uv.x);
  float bottom = smoothstep(-pad.y, 0., uv.y);
  float top    = smoothstep(1. + pad.y, 1., uv.y);

  return left * right * bottom * top;
}

vec4 RGBAtoCMYK(vec4 rgba) {
  float k = 1. - max(max(rgba.r, rgba.g), rgba.b);
  float denom = 1. - k;
  vec3 cmy = vec3(0.);
  if (denom > 1e-5) {
    cmy = (1. - rgba.rgb - vec3(k)) / denom;
  }
  return vec4(cmy, k) * rgba.a;
}

vec3 applyContrast(vec3 rgb) {
  return clamp((rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
}

// Single-component CMYK extractors with contrast built-in, alpha-aware
float getCyan(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.r) / maxRGB : 0.) * rgba.a;
}
float getMagenta(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.g) / maxRGB : 0.) * rgba.a;
}
float getYellow(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  float maxRGB = max(max(c.r, c.g), c.b);
  return (maxRGB > 1e-5 ? (maxRGB - c.b) / maxRGB : 0.) * rgba.a;
}
float getBlack(vec4 rgba) {
  vec3 c = clamp((rgba.rgb - 0.5) * u_contrast + 0.5, 0.0, 1.0);
  return (1. - max(max(c.r, c.g), c.b)) * rgba.a;
}

vec2 cellCenterPos(vec2 uv, vec2 cellOffset, float channelIdx) {
  vec2 cellCenter = floor(uv) + .5 + cellOffset;
  return cellCenter + (randomRG(cellCenter + channelIdx * 50.) - .5) * u_gridNoise;
}

vec2 gridToImageUV(vec2 cellCenter, float cosA, float sinA, float shift, vec2 pad) {
  vec2 uvGrid = mat2(cosA, -sinA, sinA, cosA) * (cellCenter - shift);
  return uvGrid * pad + 0.5;
}

void colorMask(vec2 pos, vec2 cellCenter, float rad, float transparency, float grain, float channelAddon, float channelgain, float generalComp, bool isJoined, inout float outMask) {
  float dist = length(pos - cellCenter);

  float radius = rad;
  radius *= (1. + generalComp);
  radius += (.15 + channelgain * radius);
  radius = max(0., radius);
  radius = mix(0., radius, transparency);
  radius += channelAddon;
  radius *= (1. - grain);
  radius = max(radius, 1e-4);

  float mask = 1. - sst(0., radius, dist);
  if (isJoined) {
    // ink or sharp (joined)
    mask = pow(mask, 1.2);
  } else {
    // dots (separate)
    mask = sst(.5 - .5 * u_softness, .51 + .49 * u_softness, mask);
  }

  mask *= mix(1., mix(.5, 1., 1.5 * radius), u_softness);
  outMask += mask;
}

vec3 applyInk(vec3 paper, vec3 inkColor, float cov) {
  vec3 inkEffect = mix(vec3(1.0), inkColor, clamp(cov, 0.0, 1.0));
  return paper * inkEffect;
}

void main() {
  vec2 uv = v_imageUV;

  float cellsPerSide = mix(400.0, 7.0, pow(u_size, 0.7));
  if (u_size > 1.) {
    cellsPerSide = 7. / u_size;
  }
  float cellSizeY = 1.0 / cellsPerSide;
  vec2 pad = cellSizeY * vec2(1.0 / u_imageAspectRatio, 1.0);
  vec2 uvGrid = (uv - .5) / pad;
  float insideImageBox = getUvFrame(uv, pad);

  float generalComp = .1 * u_softness + .1 * u_gridNoise + .1 * (1. - step(0.5, u_type)) * (1.5 - u_softness);

  vec2 uvC = mat2(cosC, sinC, -sinC, cosC) * uvGrid + shiftC;
  vec2 uvM = mat2(cosM, sinM, -sinM, cosM) * uvGrid + shiftM;
  vec2 uvY = mat2(cosY, sinY, -sinY, cosY) * uvGrid + shiftY;
  vec2 uvK = mat2(cosK, sinK, -sinK, cosK) * uvGrid + shiftK;

  float grainDensity = u_grainSize <= 1. ? mix(2000., 200., u_grainSize) : 200. / (u_grainSize * u_grainSize);
  vec2 grainSize = grainDensity * vec2(1., 1. / u_imageAspectRatio);
  vec2 grainUV = (v_imageUV - .5) * grainSize + .5;
  // shared by the grain mixer and the grain overlay, skip it when neither is on
  vec3 noiseValues = vec3(0.);
  if (u_grainMixer > 0. || u_grainOverlay > 0.) {
    noiseValues = valueNoise3(grainUV);
  }
  float grain = sst(.55, 1., noiseValues.r);
  grain *= u_grainMixer;

  vec4 outMask = vec4(0.);
  bool isJoined = u_type > 0.5;

  if (u_type < 1.5) {
    // dots or ink: per-cell color sampling
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        vec2 cellCenterC = cellCenterPos(uvC, cellOffset, 0.);
        vec4 texC = sampleImage(gridToImageUV(cellCenterC, cosC, sinC, shiftC, pad));
        colorMask(uvC, cellCenterC, getCyan(texC), insideImageBox * texC.a, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);

        vec2 cellCenterM = cellCenterPos(uvM, cellOffset, 1.);
        vec4 texM = sampleImage(gridToImageUV(cellCenterM, cosM, sinM, shiftM, pad));
        colorMask(uvM, cellCenterM, getMagenta(texM), insideImageBox * texM.a, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);

        vec2 cellCenterY = cellCenterPos(uvY, cellOffset, 2.);
        vec4 texY = sampleImage(gridToImageUV(cellCenterY, cosY, sinY, shiftY, pad));
        colorMask(uvY, cellCenterY, getYellow(texY), insideImageBox * texY.a, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);

        vec2 cellCenterK = cellCenterPos(uvK, cellOffset, 3.);
        vec4 texK = sampleImage(gridToImageUV(cellCenterK, cosK, sinK, shiftK, pad));
        colorMask(uvK, cellCenterK, getBlack(texK), insideImageBox * texK.a, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  } else {
    // sharp: direct px color sampling
    vec4 tex = sampleImage(uv);
    tex.rgb = applyContrast(tex.rgb);
    insideImageBox *= tex.a;
    vec4 cmykOriginal = RGBAtoCMYK(tex);
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        vec2 cellOffset = vec2(float(dx), float(dy));

        colorMask(uvC, cellCenterPos(uvC, cellOffset, 0.), cmykOriginal.x, insideImageBox, grain, u_floodC, u_gainC, generalComp, isJoined, outMask[0]);
        colorMask(uvM, cellCenterPos(uvM, cellOffset, 1.), cmykOriginal.y, insideImageBox, grain, u_floodM, u_gainM, generalComp, isJoined, outMask[1]);
        colorMask(uvY, cellCenterPos(uvY, cellOffset, 2.), cmykOriginal.z, insideImageBox, grain, u_floodY, u_gainY, generalComp, isJoined, outMask[2]);
        colorMask(uvK, cellCenterPos(uvK, cellOffset, 3.), cmykOriginal.w, insideImageBox, grain, u_floodK, u_gainK, generalComp, isJoined, outMask[3]);
      }
    }
  }

  float shape;

  float C = outMask[0];
  float M = outMask[1];
  float Y = outMask[2];
  float K = outMask[3];

  if (isJoined) {
    // ink or sharp: apply threshold for joined dots
    float th = .5;
    float sLeft = th * u_softness;
    float sRight = (1. - th) * u_softness + .01;
    C = smoothstep(th - sLeft - fwidth(C), th + sRight, C);
    M = smoothstep(th - sLeft - fwidth(M), th + sRight, M);
    Y = smoothstep(th - sLeft - fwidth(Y), th + sRight, Y);
    K = smoothstep(th - sLeft - fwidth(K), th + sRight, K);
  }

  C *= u_colorC.a;
  M *= u_colorM.a;
  Y *= u_colorY.a;
  K *= u_colorK.a;

  vec3 ink = vec3(1.);
  ink = applyInk(ink, u_colorK.rgb, K);
  ink = applyInk(ink, u_colorC.rgb, C);
  ink = applyInk(ink, u_colorM.rgb, M);
  ink = applyInk(ink, u_colorY.rgb, Y);

  shape = clamp(max(max(C, M), max(Y, K)), 0., 1.);

  vec3 color = u_colorBack.rgb * u_colorBack.a;

  float opacity = u_colorBack.a;
  color = mix(color, ink, shape);
  opacity += shape;
  opacity = clamp(opacity, 0., 1.);

  if (u_grainOverlay > 0.) {
    float grainOverlay = mix(noiseValues.g, noiseValues.b, .5);
    grainOverlay = pow(grainOverlay, 1.3);

    float grainOverlayV = grainOverlay * 2. - 1.;
    vec3 grainOverlayColor = vec3(step(0., grainOverlayV));
    float grainOverlayStrength = (u_grainOverlay <= 1. ? u_grainOverlay : sqrt(u_grainOverlay)) * abs(grainOverlayV);
    grainOverlayStrength = pow(grainOverlayStrength, .8);
    color = mix(color, grainOverlayColor, min(1., .5 * grainOverlayStrength));

    opacity += .5 * grainOverlayStrength;
    opacity = clamp(opacity, 0., 1.);
  }

  fragColor = vec4(color, opacity);
}
`,B={dots:0,ink:1,sharp:2},V=`oklch(0.975 0.008 95)`,H={colorC:`#00a3e0`,colorM:`#e5007d`,colorY:`#ffe000`,colorK:`#1d1d1b`},U={process:{colorBack:V,...H,type:`dots`,size:.25,contrast:1.1,softness:.6,gridNoise:.2,grainMixer:0,grainOverlay:.1,grainSize:.5,flood:{},gain:{}},mars:{colorBack:V,colorC:`var(--brand)`,colorM:`transparent`,colorY:`var(--highlight)`,colorK:`#1d1d1b`,type:`ink`,size:.35,contrast:1.2,softness:.3,gridNoise:.3,grainMixer:.1,grainOverlay:.1,grainSize:.5,flood:{},gain:{c:.2,y:.2}},poster:{colorBack:V,...H,type:`sharp`,size:.7,contrast:1.3,softness:0,gridNoise:.1,grainMixer:0,grainOverlay:0,grainSize:.5,flood:{},gain:{}}},W=(e,t,n)=>Math.min(n,Math.max(t,e));function ie(e){let t={...U.process,...e},n=t.flood??{},r=t.gain??{};return{uniforms:{u_type:B[t.type],u_size:Math.max(0,t.size),u_contrast:Math.max(0,t.contrast),u_softness:W(t.softness,0,1),u_gridNoise:W(t.gridNoise,0,1),u_grainMixer:Math.max(0,t.grainMixer),u_grainOverlay:Math.max(0,t.grainOverlay),u_grainSize:Math.max(0,t.grainSize),u_floodC:Math.max(0,n.c??0),u_floodM:Math.max(0,n.m??0),u_floodY:Math.max(0,n.y??0),u_floodK:Math.max(0,n.k??0),u_gainC:W(r.c??0,-1,1),u_gainM:W(r.m??0,-1,1),u_gainY:W(r.y??0,-1,1),u_gainK:W(r.k??0,-1,1),...b(t,`cover`)},colors:{u_colorBack:t.colorBack,u_colorC:t.colorC,u_colorM:t.colorM,u_colorY:t.colorY,u_colorK:t.colorK}}}function ae({src:e,alt:t,onImageError:n,preset:r=`process`,colorBack:i,colorC:a,colorM:o,colorY:s,colorK:c,type:l,size:u,contrast:d,softness:p,gridNoise:m,grainMixer:h,grainOverlay:g,grainSize:_,flood:v,gain:y,fit:b,scale:x,rotation:S,offsetX:w,offsetY:T,originX:D,originY:O,worldWidth:k,worldHeight:M,...N}){let{image:P}=A(e,n),[F,I]=E.useState(null);E.useEffect(()=>I(ne()),[]);let L={colorBack:i,colorC:a,colorM:o,colorY:s,colorK:c,type:l,size:u,contrast:d,softness:p,gridNoise:m,grainMixer:h,grainOverlay:g,grainSize:_,flood:v,gain:y,fit:b,scale:x,rotation:S,offsetX:w,offsetY:T,originX:D,originY:O,worldWidth:k,worldHeight:M},R=ie({...U[r],...C(L)});return(0,j.jsx)(f,{fragmentShader:re,uniforms:R.uniforms,colors:R.colors,images:{u_image:P,u_noiseTexture:F},fallbackColor:R.colors.u_colorBack,label:t||void 0,...N})}var oe=`#version 300 es
precision mediump float;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_fit;

uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform vec4 u_colorFront;
uniform vec4 u_colorBack;
uniform vec4 u_colorHighlight;

uniform sampler2D u_image;
uniform float u_imageAspectRatio;

uniform float u_type;
uniform float u_pxSize;
uniform bool u_originalColors;
uniform bool u_inverted;
uniform float u_colorSteps;

out vec4 fragColor;

${h}

${m}
${T}

vec2 getImageUV(vec2 uv) {
  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));
  vec2 graphicOffset = vec2(-u_offsetX, u_offsetY);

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

  vec2 imageUV = uv;
  imageUV *= imageBoxScale;
  imageUV += boxOrigin * (imageBoxScale - 1.);
  imageUV += graphicOffset;
  imageUV /= u_scale;
  imageUV.x *= u_imageAspectRatio;
  imageUV = graphicRotation * imageUV;
  imageUV.x /= u_imageAspectRatio;

  imageUV += .5;
  imageUV.y = 1. - imageUV.y;

  return imageUV;
}

${_}

void main() {

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 imageUV = getImageUV(normalizedUV);
  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec4 image = sampleImage(imageUV);
  float frame = getUvFrame(imageUV, pxSize / u_resolution);

  int type = int(floor(u_type));
  float dithering = 0.0;

  float lum = dot(vec3(.2126, .7152, .0722), image.rgb);
  lum = u_inverted ? (1. - lum) : lum;

  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), lum);
    } break;
    case 2:
    dithering = getBayerValue(pxSizeUV, 2);
    break;
    case 3:
    dithering = getBayerValue(pxSizeUV, 4);
    break;
    default :
    dithering = getBayerValue(pxSizeUV, 8);
    break;
  }

  float colorSteps = max(floor(u_colorSteps), 1.);
  vec3 color = vec3(0.0);
  float opacity = 1.;

  dithering -= .5;
  float brightness = clamp(lum + dithering / colorSteps, 0.0, 1.0);
  brightness = mix(0.0, brightness, frame);
  brightness = mix(0.0, brightness, image.a);
  float quantLum = floor(brightness * colorSteps + 0.5) / colorSteps;
  quantLum = mix(0.0, quantLum, frame);

  if (u_originalColors == true) {
    vec3 normColor = image.rgb / max(lum, 0.001);
    color = normColor * quantLum;

    float quantAlpha = floor(image.a * colorSteps + 0.5) / colorSteps;
    opacity = mix(quantLum, 1., quantAlpha);
  } else {
    vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
    float fgOpacity = u_colorFront.a;
    vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
    float bgOpacity = u_colorBack.a;
    vec3 hlColor = u_colorHighlight.rgb * u_colorHighlight.a;
    float hlOpacity = u_colorHighlight.a;

    fgColor = mix(fgColor, hlColor, step(1.02 - .02 * u_colorSteps, brightness));
    fgOpacity = mix(fgOpacity, hlOpacity, step(1.02 - .02 * u_colorSteps, brightness));

    color = fgColor * quantLum;
    opacity = fgOpacity * quantLum;
    color += bgColor * (1.0 - opacity);
    opacity += bgOpacity * (1.0 - opacity);
  }

  fragColor = vec4(color, opacity);
}
`,G={colour:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,colorHighlight:`var(--foreground)`,originalColors:!0,inverted:!1,type:`4x4`,size:2,colorSteps:3},mars:{colorBack:`var(--background)`,colorFront:`var(--brand)`,colorHighlight:`var(--brand)`,originalColors:!1,inverted:`auto`,type:`8x8`,size:2,colorSteps:2},ink:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,colorHighlight:`var(--foreground)`,originalColors:!1,inverted:`auto`,type:`4x4`,size:2,colorSteps:1}};function K(e,t){return p(e)<p(t)}function se(e){let t={...G.colour,...e},n=t.inverted===`auto`;return{uniforms:{u_type:S[t.type],u_pxSize:Math.max(.5,t.size),u_colorSteps:Math.min(7,Math.max(1,Math.round(t.colorSteps))),u_originalColors:t.originalColors,u_inverted:!n&&t.inverted===!0,...b(t,`cover`)},colors:{u_colorBack:t.colorBack,u_colorFront:t.colorFront,u_colorHighlight:t.colorHighlight},autoInvert:n&&!t.originalColors}}function ce({src:e,alt:t,onImageError:n,preset:r=`colour`,colorBack:i,colorFront:a,colorHighlight:o,originalColors:s,inverted:c,type:l,size:u,colorSteps:d,fit:p,scale:m,rotation:h,offsetX:g,offsetY:_,originX:v,originY:y,worldWidth:b,worldHeight:x,...S}){let{image:w}=A(e,n),T={colorBack:i,colorFront:a,colorHighlight:o,originalColors:s,inverted:c,type:l,size:u,colorSteps:d,fit:p,scale:m,rotation:h,offsetX:g,offsetY:_,originX:v,originY:y,worldWidth:b,worldHeight:x},E=se({...G[r],...C(T)});return(0,j.jsx)(f,{fragmentShader:oe,uniforms:E.uniforms,colors:E.colors,images:{u_image:w},derive:E.autoInvert?e=>({u_inverted:K(e.u_colorFront,e.u_colorBack)}):void 0,fallbackColor:E.colors.u_colorBack,label:t||void 0,...S})}var le=`#version 300 es
precision mediump float;

uniform vec4 u_colorBack;
uniform vec4 u_colorFill;
uniform vec4 u_colorStroke;
uniform float u_dotSize;
uniform float u_gapX;
uniform float u_gapY;
uniform float u_strokeWidth;
uniform float u_sizeRange;
uniform float u_opacityRange;
uniform float u_shape;

in vec2 v_patternUV;

out vec4 fragColor;

${T}
${v}

float polygon(vec2 p, float N, float rot) {
  float a = atan(p.x, p.y) + rot;
  float r = TWO_PI / float(N);
  return cos(floor(.5 + a / r) * r - a) * length(p);
}

void main() {
  vec2 shape_uv = 100. * v_patternUV;

  vec2 gap = max(abs(vec2(u_gapX, u_gapY)), vec2(1e-6));
  vec2 grid = fract(shape_uv / gap) + 1e-4;
  vec2 grid_idx = floor(shape_uv / gap);
  float sizeRandomizer = .5 + .8 * snoise(2. * vec2(grid_idx.x * 100., grid_idx.y));
  float opacity_randomizer = .5 + .7 * snoise(2. * vec2(grid_idx.y, grid_idx.x));

  vec2 center = vec2(0.5) - 1e-3;
  vec2 p = (grid - center) * vec2(u_gapX, u_gapY);

  float baseSize = u_dotSize * (1. - sizeRandomizer * u_sizeRange);
  float strokeWidth = u_strokeWidth * (1. - sizeRandomizer * u_sizeRange);

  float dist;
  if (u_shape < 0.5) {
    dist = length(p);
  } else if (u_shape < 1.5) {
    strokeWidth *= 1.5;
    dist = polygon(1.5 * p, 4., .25 * PI);
  } else if (u_shape < 2.5) {
    dist = polygon(1.03 * p, 4., 1e-3);
  } else {
    strokeWidth *= 1.5;
    p = p * 2. - 1.;
    p *= .9;
    p.y = 1. - p.y;
    p.y -= .75 * baseSize;
    dist = polygon(p, 3., 1e-3);
  }

  float edgeWidth = fwidth(dist);
  float shapeOuter = 1. - smoothstep(baseSize - edgeWidth, baseSize + edgeWidth, dist - strokeWidth);
  float shapeInner = 1. - smoothstep(baseSize - edgeWidth, baseSize + edgeWidth, dist);
  float stroke = shapeOuter - shapeInner;

  float dotOpacity = clamp(1. - opacity_randomizer * u_opacityRange, 0., 1.);
  stroke *= dotOpacity;
  shapeInner *= dotOpacity;

  stroke *= u_colorStroke.a;
  shapeInner *= u_colorFill.a;

  vec3 color = vec3(0.);
  color += stroke * u_colorStroke.rgb;
  color += shapeInner * u_colorFill.rgb;
  color += (1. - shapeInner - stroke) * u_colorBack.rgb * u_colorBack.a;

  float opacity = 0.;
  opacity += stroke;
  opacity += shapeInner;
  opacity += (1. - opacity) * u_colorBack.a;

  fragColor = vec4(color, opacity);
}
`,q={circle:0,diamond:1,square:2,triangle:3},J={subtle:{colorBack:`transparent`,colorFill:`color-mix(in oklab, var(--foreground) 22%, transparent)`,colorStroke:`transparent`,size:1.5,gapX:24,gapY:24},brand:{colorBack:`var(--brand)`,colorFill:`var(--soft)`,colorStroke:`transparent`,size:3,gapX:22,gapY:22,sizeRange:.7,opacityRange:.5},outline:{colorBack:`transparent`,colorFill:`transparent`,colorStroke:`color-mix(in oklab, var(--foreground) 30%, transparent)`,size:4,gapX:32,gapY:32,strokeWidth:1,shape:`diamond`}};function ue(e){let t={...J.subtle,sizeRange:0,opacityRange:0,strokeWidth:0,shape:`circle`,...e};return{uniforms:{u_dotSize:Math.max(0,t.size),u_gapX:Math.max(0,t.gapX),u_gapY:Math.max(0,t.gapY),u_strokeWidth:Math.max(0,t.strokeWidth),u_sizeRange:t.sizeRange,u_opacityRange:Math.max(0,t.opacityRange),u_shape:q[t.shape],...b(t,`none`)},colors:{u_colorBack:t.colorBack,u_colorFill:t.colorFill,u_colorStroke:t.colorStroke}}}function Y({preset:e=`subtle`,colorBack:t,colorFill:n,colorStroke:r,size:i,gapX:a,gapY:o,strokeWidth:s,sizeRange:c,opacityRange:l,shape:u,fit:d,scale:p,rotation:m,offsetX:h,offsetY:g,originX:_,originY:v,worldWidth:y,worldHeight:b,...x}){let S={colorBack:t,colorFill:n,colorStroke:r,size:i,gapX:a,gapY:o,strokeWidth:s,sizeRange:c,opacityRange:l,shape:u,fit:d,scale:p,rotation:m,offsetX:h,offsetY:g,originX:_,originY:v,worldWidth:y,worldHeight:b},{uniforms:w,colors:T}=ue({...J[e],...C(S)});return(0,j.jsx)(f,{fragmentShader:le,uniforms:w,colors:T,fallbackColor:T.u_colorBack,...x})}function X({title:e,lead:t,className:n,children:i,id:a}){return(0,j.jsxs)(`section`,{"aria-labelledby":a,className:r(`flex min-w-0 flex-col rounded-[22px] bg-card p-5 shadow-panel ring-1 ring-border/60 sm:p-6`,n),children:[(0,j.jsx)(`h2`,{id:a,className:`text-[17px] font-bold tracking-[-0.02em]`,children:e}),(0,j.jsx)(`p`,{className:`mt-1 max-w-[60ch] text-pretty text-sm text-muted-foreground`,children:t}),(0,j.jsx)(`div`,{className:`mt-5 min-w-0 flex-1`,children:i})]})}function Z({id:n,label:r,value:s,options:c,onChange:l}){return(0,j.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,j.jsx)(o,{htmlFor:n,children:r}),(0,j.jsxs)(u,{value:s,onValueChange:e=>l(e),children:[(0,j.jsx)(e,{id:n,className:`w-full`,children:(0,j.jsx)(i,{})}),(0,j.jsx)(a,{children:c.map(e=>(0,j.jsx)(t,{value:e,children:e},e))})]})]})}function Q({id:e,label:t,value:n,min:r,max:i,step:a,unit:s=``,onChange:c}){return(0,j.jsxs)(`div`,{className:`grid gap-2`,children:[(0,j.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,j.jsx)(o,{htmlFor:e,children:t}),(0,j.jsxs)(`span`,{className:`font-mono text-xs tabular-nums text-muted-foreground`,children:[n,s]})]}),(0,j.jsx)(d,{id:e,"aria-label":t,value:[n],min:r,max:i,step:a,onValueChange:([e])=>c(e)})]})}function de(){let[e,t]=E.useState(`mars`),n=w[e],[r,i]=E.useState(n.shape),[a,o]=E.useState(n.type),[s,c]=E.useState(n.size),[l,u]=E.useState(n.speed);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(g,{preset:e,shape:r,type:a,size:s,speed:l,label:`Dither field, ${r}`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-80`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Z,{id:`d-preset`,label:`Preset`,value:e,options:Object.keys(w),onChange:e=>{let n=w[e];t(e),i(n.shape),o(n.type),c(n.size),u(n.speed)}}),(0,j.jsx)(Z,{id:`d-shape`,label:`Shape`,value:r,options:Object.keys(y),onChange:i}),(0,j.jsx)(Z,{id:`d-type`,label:`Pattern`,value:a,options:Object.keys(S),onChange:o}),(0,j.jsx)(Q,{id:`d-size`,label:`Pixel size`,value:s,min:1,max:8,step:.5,unit:`px`,onChange:c}),(0,j.jsx)(Q,{id:`d-speed`,label:`Speed`,value:l,min:0,max:2,step:.1,onChange:u})]})]})}function fe(){let[e,t]=E.useState(`brand`),n=J[e],[r,i]=E.useState(n.shape??`circle`),[a,o]=E.useState(n.size),[s,c]=E.useState(n.gapX),[l,u]=E.useState(n.sizeRange??0);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(Y,{preset:e,shape:r,size:a,gapX:s,gapY:s,sizeRange:l,className:`h-72 rounded-[16px] bg-background ring-1 ring-border/60 md:h-80`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Z,{id:`g-preset`,label:`Preset`,value:e,options:Object.keys(J),onChange:e=>{let n=J[e];t(e),i(n.shape??`circle`),o(n.size),c(n.gapX),u(n.sizeRange??0)}}),(0,j.jsx)(Z,{id:`g-shape`,label:`Shape`,value:r,options:Object.keys(q),onChange:i}),(0,j.jsx)(Q,{id:`g-size`,label:`Size`,value:a,min:.5,max:10,step:.5,unit:`px`,onChange:o}),(0,j.jsx)(Q,{id:`g-gap`,label:`Gap`,value:s,min:6,max:64,step:1,unit:`px`,onChange:c}),(0,j.jsx)(Q,{id:`g-range`,label:`Size variation`,value:l,min:0,max:1,step:.05,onChange:u})]})]})}var pe=`./media/effects-sample.webp`;function me({file:e,onFile:t,error:n}){return(0,j.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-2`,children:[(0,j.jsxs)(`label`,{className:r(c({variant:`outline`}),`cursor-pointer focus-within:ring-2 focus-within:ring-ring`),children:[`Choose a picture`,(0,j.jsx)(`input`,{type:`file`,accept:`image/*`,className:`sr-only`,onChange:e=>{t(e.target.files?.[0]??null),e.target.value=``}})]}),(0,j.jsx)(`p`,{className:`min-w-0 text-sm text-muted-foreground`,"aria-live":`polite`,children:n?(0,j.jsx)(`span`,{className:`text-destructive`,children:n}):e?(0,j.jsxs)(j.Fragment,{children:[`Showing `,(0,j.jsx)(`span`,{className:`font-medium text-foreground`,children:e.name}),`.`,` `,(0,j.jsx)(`button`,{type:`button`,className:`underline underline-offset-4 hover:text-foreground`,onClick:()=>t(null),children:`Back to the sample`})]}):`Showing the sample photo. Your picture stays in this browser.`})]})}function he({src:e,onError:t}){let[n,r]=E.useState(`newsprint`),i=F[n],[a,o]=E.useState(i.type),[s,c]=E.useState(i.grid),[l,u]=E.useState(i.size),[d,f]=E.useState(i.radius),[p,m]=E.useState(i.contrast);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(R,{src:e,onImageError:t,preset:n,type:a,grid:s,size:l,radius:d,contrast:p,alt:`Halftone version of the chosen picture`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-96`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Z,{id:`h-preset`,label:`Preset`,value:n,options:Object.keys(F),onChange:e=>{let t=F[e];r(e),o(t.type),c(t.grid),u(t.size),f(t.radius),m(t.contrast)}}),(0,j.jsx)(Z,{id:`h-type`,label:`Dots`,value:a,options:Object.keys(N),onChange:o}),(0,j.jsx)(Z,{id:`h-grid`,label:`Grid`,value:s,options:Object.keys(P),onChange:c}),(0,j.jsx)(Q,{id:`h-size`,label:`Cell size`,value:l,min:.05,max:1,step:.05,onChange:u}),(0,j.jsx)(Q,{id:`h-radius`,label:`Dot size`,value:d,min:0,max:2,step:.05,onChange:f}),(0,j.jsx)(Q,{id:`h-contrast`,label:`Contrast`,value:p,min:0,max:1,step:.05,onChange:m})]})]})}function ge({src:e,onError:t}){let[n,r]=E.useState(`process`),i=U[n],[a,o]=E.useState(i.type),[s,c]=E.useState(i.size),[l,u]=E.useState(i.softness),[d,f]=E.useState(i.gridNoise);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(ae,{src:e,onImageError:t,preset:n,type:a,size:s,softness:l,gridNoise:d,alt:`Four-colour halftone version of the chosen picture`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-96`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Z,{id:`c-preset`,label:`Preset`,value:n,options:Object.keys(U),onChange:e=>{let t=U[e];r(e),o(t.type),c(t.size),u(t.softness),f(t.gridNoise)}}),(0,j.jsx)(Z,{id:`c-type`,label:`Dots`,value:a,options:Object.keys(B),onChange:o}),(0,j.jsx)(Q,{id:`c-size`,label:`Cell size`,value:s,min:.05,max:1,step:.05,onChange:c}),(0,j.jsx)(Q,{id:`c-soft`,label:`Softness`,value:l,min:0,max:1,step:.05,onChange:u}),(0,j.jsx)(Q,{id:`c-noise`,label:`Grid noise`,value:d,min:0,max:1,step:.05,onChange:f})]})]})}function $({src:e,onError:t}){let[n,r]=E.useState(`colour`),i=G[n],[a,o]=E.useState(i.type),[s,c]=E.useState(i.size),[l,u]=E.useState(i.colorSteps);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(ce,{src:e,onImageError:t,preset:n,type:a,size:s,colorSteps:l,alt:`Dithered version of the chosen picture`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-96`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Z,{id:`i-preset`,label:`Preset`,value:n,options:Object.keys(G),onChange:e=>{let t=G[e];r(e),o(t.type),c(t.size),u(t.colorSteps)}}),(0,j.jsx)(Z,{id:`i-type`,label:`Pattern`,value:a,options:Object.keys(S),onChange:o}),(0,j.jsx)(Q,{id:`i-size`,label:`Pixel size`,value:s,min:1,max:8,step:.5,unit:`px`,onChange:c}),(0,j.jsx)(Q,{id:`i-steps`,label:`Tones`,value:l,min:1,max:7,step:1,onChange:u})]})]})}function _e({nav:e}){let[t,n]=E.useState(null),[r,i]=E.useState(``),a=e=>{i(``),n(e)},o=E.useCallback(e=>i(e.message),[]),s=t??pe;return(0,j.jsxs)(`div`,{className:`min-h-dvh bg-background text-foreground`,children:[(0,j.jsx)(`header`,{className:`sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur`,children:(0,j.jsxs)(`div`,{className:`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6`,children:[(0,j.jsx)(`p`,{className:`font-bold tracking-[-0.02em]`,children:`Effects kit`}),e]})}),(0,j.jsxs)(`main`,{className:`mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6`,children:[(0,j.jsxs)(Y,{preset:`subtle`,className:`-mx-4 rounded-[22px] px-4 py-10 sm:-mx-6 sm:px-6`,children:[(0,j.jsx)(`h1`,{className:`max-w-[20ch] text-balance text-[clamp(32px,5vw,48px)] font-bold leading-[1.05] tracking-[-0.035em]`,children:`Print and screen textures, drawn on the GPU`}),(0,j.jsx)(`p`,{className:`mt-4 max-w-[64ch] text-pretty text-[17px] leading-relaxed text-muted-foreground`,children:`Halftone and dithering filters for pictures, plus dot grids and dithered fields for backgrounds. Colours come from the theme, so every effect switches with light and dark mode. They stop drawing when scrolled away or when the tab is hidden, and hold still for people who ask for reduced motion.`})]}),(0,j.jsxs)(`div`,{className:`mt-10 grid gap-5`,children:[(0,j.jsx)(me,{file:t,onFile:a,error:r}),(0,j.jsx)(X,{id:`p-halftone`,title:`Halftone Dots`,lead:`A picture turned into print dots. Big dots stand for dark areas; on a dark ground the effect swaps them so the picture stays a positive.`,children:(0,j.jsx)(he,{src:s,onError:o})}),(0,j.jsx)(X,{id:`p-cmyk`,title:`Halftone CMYK`,lead:`Four ink screens at their print angles, laid over each other like a magazine page. The paper stays light in dark mode, because inks only darken.`,children:(0,j.jsx)(ge,{src:s,onError:o})}),(0,j.jsx)(X,{id:`p-image-dither`,title:`Image Dithering`,lead:`A picture redrawn with a fixed pattern in a few tones, or in its own colours with the Colour preset.`,children:(0,j.jsx)($,{src:s,onError:o})}),(0,j.jsx)(X,{id:`p-dither`,title:`Dither Field`,lead:`An animated shape drawn with ordered or random dithering. Bayer 2x2 is the coarsest pattern, 8x8 the finest.`,children:(0,j.jsx)(de,{})}),(0,j.jsx)(X,{id:`p-dots`,title:`Dot Grid`,lead:`A still grid of shapes for section and panel backgrounds. Size variation scatters the sizes.`,children:(0,j.jsx)(fe,{})})]})]})]})}export{_e as EffectsDemo};