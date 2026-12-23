/*! Dens-UI Pro preview build v0.2.0. Copyright (c) 2026 Denslab. All rights reserved. This is a compiled preview, not open source. It is not covered by the MIT license of Dens-UI. You may view and try it in a browser. Copying, extracting or reusing any part of it is not allowed. Get the source with a Dens-UI Pro licence: https://dendense.github.io/dens-ui/#/pro TradingView Lightweight Charts (Apache-2.0) and TanStack Table (MIT) keep their own licences. */
import{Lt as e,M as t,fn as n,pn as r}from"./demo-B5jFocR6.js";var i=`#version 300 es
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
  box.x = boxRatio * min(givenBoxSize.x / boxRatio, givenBoxSize.y);
  float noFitBoxWidth = box.x;
  if (u_fit == 1.) {
    box.x = boxRatio * min(u_resolution.x / boxRatio, u_resolution.y);
  } else if (u_fit == 2.) {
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

  vec2 patternBoxGivenSize = vec2(
    (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
    (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );
  float patternBoxRatio = patternBoxGivenSize.x / patternBoxGivenSize.y;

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
  v_patternUV *= .01;

  vec2 imageBoxSize;
  if (u_fit == 1.) {
    imageBoxSize.x = min(u_resolution.x / u_imageAspectRatio, u_resolution.y) * u_imageAspectRatio;
  } else if (u_fit == 2.) {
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
}`,a=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,o=`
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
`,s=`
float hash11(float p) {
  p = fract(p * 0.3183099) + 0.1;
  p *= p + 19.19;
  return fract(p * p);
}
`,c=`
float hash21(vec2 p) {
  p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}
`,l=`
const int bayer2x2[4] = int[4](0, 2, 3, 1);
const int bayer4x4[16] = int[16](
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5
);
const int bayer8x8[64] = int[64](
  0, 32, 8, 40, 2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44, 4, 36, 14, 46, 6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
  3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47, 7, 39, 13, 45, 5, 37,
  63, 31, 55, 23, 61, 29, 53, 21
);

float getBayerValue(vec2 uv, int size) {
  ivec2 pos = ivec2(fract(uv / float(size)) * float(size));
  int index = pos.y * size + pos.x;
  if (size == 2) return float(bayer2x2[index]) / 4.0;
  if (size == 4) return float(bayer4x4[index]) / 16.0;
  if (size == 8) return float(bayer8x8[index]) / 64.0;
  return 0.0;
}
`,u=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,d=`
vec4 sampleImage(vec2 uv) {
  vec4 image = texture(u_image, uv);
  image.rgb /= max(image.a, .0001);
  return image;
}

float getUvFrame(vec2 uv, vec2 pad) {
  float aa = 0.0001;
  float left   = smoothstep(-pad.x, -pad.x + aa, uv.x);
  float right  = smoothstep(1.0 + pad.x, 1.0 + pad.x - aa, uv.x);
  float bottom = smoothstep(-pad.y, -pad.y + aa, uv.y);
  float top    = smoothstep(1.0 + pad.y, 1.0 + pad.y - aa, uv.y);
  return left * right * bottom * top;
}
`,f=r(n(),1),p=[0,0,0,0];function m(e){let t=e.trim().toLowerCase();if(t===`transparent`)return[...p];let n=/^#([0-9a-f]{3,8})$/.exec(t);if(n){let e=n[1];if((e.length===3||e.length===4)&&(e=[...e].map(e=>e+e).join(``)),e.length!==6&&e.length!==8)return null;let t=t=>parseInt(e.slice(t,t+2),16)/255;return[t(0),t(2),t(4),e.length===8?t(6):1]}let r=/^(rgba?|color)\((.*)\)$/.exec(t);if(!r)return null;let i=r[2].trim(),a=`srgb`;if(r[1]===`color`){let e=i.split(/\s+/);if(a=e.shift()??``,i=e.join(` `),a!==`srgb`)return null}let[o,s]=i.includes(`/`)?i.split(`/`):[i,void 0],c=o.split(/[\s,]+/).filter(Boolean),l=s;if(c.length===4&&l===void 0&&(l=c.pop()),c.length!==3)return null;let u=e=>{if(e.endsWith(`%`))return parseFloat(e)/100;let t=parseFloat(e);return r[1]===`color`?t:t/255},d=l===void 0?1:l.trim().endsWith(`%`)?parseFloat(l)/100:parseFloat(l),f=[...c.map(u),d];return f.some(e=>Number.isNaN(e))?null:f.map(e=>Math.min(1,Math.max(0,e)))}var h=null;function g(e){if(typeof document>`u`)return null;h??=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});let t=h;if(!t)return null;t.canvas.width=t.canvas.height=1,t.clearRect(0,0,1,1),t.fillStyle=`#000`,t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return a===0?[0,0,0,0]:[n/255,r/255,i/255,a/255]}function _(e,t){let n=m(e);if(n)return n;if(!t||typeof getComputedStyle>`u`)return[...p];let r=t.ownerDocument.createElement(`span`);r.style.display=`none`,r.style.color=e,t.appendChild(r);let i=getComputedStyle(r).color;return r.remove(),m(i)??g(i)??[...p]}function v([e,t,n]){let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*r(e)+.7152*r(t)+.0722*r(n)}var y=e();function b(e){return e instanceof HTMLImageElement?e.naturalWidth/e.naturalHeight:e.width/e.height}var x={none:0,contain:1,cover:2};function S(e,t=`none`){return{u_fit:x[e.fit??t??`none`],u_scale:e.scale??1,u_rotation:e.rotation??0,u_offsetX:e.offsetX??0,u_offsetY:e.offsetY??0,u_originX:e.originX??.5,u_originY:e.originY??.5,u_worldWidth:e.worldWidth??0,u_worldHeight:e.worldHeight??0}}var C=8294400;function w(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}function T(){return f.useSyncExternalStore(e=>{if(typeof matchMedia>`u`)return()=>{};let t=matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},()=>typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,()=>!1)}function E(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(`Dens-UI effects: shader did not compile`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function D(e,t){let n=E(e,e.VERTEX_SHADER,i),r=E(e,e.FRAGMENT_SHADER,t);if(!n||!r)return null;let a=e.createProgram();return e.attachShader(a,n),e.attachShader(a,r),e.linkProgram(a),e.deleteShader(n),e.deleteShader(r),e.getProgramParameter(a,e.LINK_STATUS)?a:(console.warn(`Dens-UI effects: program did not link`,e.getProgramInfoLog(a)),e.deleteProgram(a),null)}function O(e,t,n){typeof n==`number`?e.uniform1f(t,n):typeof n==`boolean`?e.uniform1f(t,+!!n):n.length===2?e.uniform2fv(t,n):n.length===3?e.uniform3fv(t,n):n.length===4&&e.uniform4fv(t,n)}function k({fragmentShader:e,uniforms:n,colors:r,images:i,derive:a,speed:o=0,frame:s=0,maxPixelRatio:c=2,fallbackColor:l,label:u,className:d,style:p,children:m,...h}){let g=f.useRef(null),v=f.useRef(null),x=T(),[S,w]=f.useState(!1),[E,k]=f.useState(0),A=f.useRef({uniforms:n,colors:{},images:i,derive:a,speed:x?0:o,time:s,visible:!0,requestDraw:()=>{},syncLoop:()=>{}});A.current.uniforms=n,A.current.images=i,A.current.derive=a;let j=i?Object.values(i).some(e=>!e):!1;A.current.speed=x?0:o;let M=r?JSON.stringify(r):``,N=f.useCallback(()=>{let e=g.current,t={};for(let[n,i]of Object.entries(r??{}))t[n]=_(i,e);A.current.colors=t},[M]);return f.useEffect(()=>{let t=v.current,n=g.current;if(!t||!n)return;let r=t.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0});if(!r){w(!0);return}let i=D(r,e);if(!i){w(!0);return}w(!1),r.useProgram(i);let a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let o=new Map,s=(e,t)=>{let n=o.get(e);if(n?.source===t)return!0;let i=n?.unit??o.size,a=n?.texture??r.createTexture();r.activeTexture(r.TEXTURE0+i),r.bindTexture(r.TEXTURE_2D,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR);try{r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)}catch(e){return console.warn(`Dens-UI effects: the browser refused to read this image`,e),!1}return o.set(e,{texture:a,unit:i,source:t}),!0},l=new Map,u=e=>(l.has(e)||l.set(e,r.getUniformLocation(i,e)),l.get(e)??null),d=1,f=0,p=0,m=!1,h=!0,_=A.current,y=()=>{if(r.isContextLost())return;r.viewport(0,0,t.width,t.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let e={};for(let[t,n]of Object.entries(_.images??{})){if(!n||!s(t,n))return;e[`${t}AspectRatio`]=b(n)}for(let[e,t]of o){let n=u(e);n&&(r.activeTexture(r.TEXTURE0+t.unit),r.bindTexture(r.TEXTURE_2D,t.texture),r.uniform1i(n,t.unit))}let n={u_resolution:[t.width,t.height],u_pixelRatio:d,u_time:_.time*.001,u_imageAspectRatio:1};for(let[t,i]of Object.entries({...n,..._.uniforms,..._.colors,..._.derive?.(_.colors),...e})){let e=u(t);e&&O(r,e,i)}r.drawArrays(r.TRIANGLES,0,6)},x=e=>{p&&(_.time+=(e-p)*_.speed),p=e,y(),f=m?requestAnimationFrame(x):0},S=()=>{let e=_.speed!==0&&h&&_.visible;e&&!m?(m=!0,p=0,f||=requestAnimationFrame(x)):e||(m=!1)},T=()=>{f||=requestAnimationFrame(x)};_.requestDraw=T,_.syncLoop=S;let E=()=>{let{width:e,height:r}=n.getBoundingClientRect(),i=Math.min(Math.min(devicePixelRatio||1,c),Math.sqrt(C/Math.max(1,e*r)));d=i;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(r*i));(t.width!==a||t.height!==o)&&(t.width=a,t.height=o),T()},j=new ResizeObserver(E);j.observe(n),E();let M=new IntersectionObserver(([e])=>{h=e.isIntersecting,S()});M.observe(n);let N=()=>{_.visible=document.visibilityState!==`hidden`,S()};document.addEventListener(`visibilitychange`,N);let P=e=>{e.preventDefault(),m=!1},F=()=>k(e=>e+1);return t.addEventListener(`webglcontextlost`,P),t.addEventListener(`webglcontextrestored`,F),S(),T(),()=>{m=!1,cancelAnimationFrame(f),j.disconnect(),M.disconnect(),document.removeEventListener(`visibilitychange`,N),t.removeEventListener(`webglcontextlost`,P),t.removeEventListener(`webglcontextrestored`,F),_.requestDraw=()=>{},_.syncLoop=()=>{};for(let e of o.values())r.deleteTexture(e.texture);r.deleteBuffer(a),r.deleteProgram(i)}},[e,c,E]),f.useEffect(()=>{N(),A.current.requestDraw();let e=()=>{N(),A.current.requestDraw()},t=new MutationObserver(e);t.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});let n=matchMedia(`(prefers-color-scheme: dark)`);return n.addEventListener(`change`,e),()=>{t.disconnect(),n.removeEventListener(`change`,e)}},[N]),f.useEffect(()=>{A.current.syncLoop(),A.current.requestDraw()}),(0,y.jsxs)(`div`,{ref:g,className:t(`relative isolate overflow-hidden`,d),style:{...(S||j)&&l?{background:l}:null,...p},...h,children:[(0,y.jsx)(`canvas`,{ref:v,className:t(`absolute inset-0 block size-full`,(S||j)&&`hidden`),role:u?`img`:void 0,"aria-label":u,"aria-hidden":!u||void 0}),m?(0,y.jsx)(`div`,{className:`relative`,children:m}):null]})}var A=`#version 300 es
precision mediump float;

uniform float u_time;

uniform vec2 u_resolution;
uniform float u_pixelRatio;
uniform float u_originX;
uniform float u_originY;
uniform float u_worldWidth;
uniform float u_worldHeight;
uniform float u_fit;
uniform float u_scale;
uniform float u_rotation;
uniform float u_offsetX;
uniform float u_offsetY;

uniform float u_pxSize;
uniform vec4 u_colorBack;
uniform vec4 u_colorFront;
uniform float u_shape;
uniform float u_type;

out vec4 fragColor;

${o}
${a}
${s}
${c}
${l}

float getSimplexNoise(vec2 uv, float t) {
  float noise = .5 * snoise(uv - vec2(0., .3 * t));
  noise += .5 * snoise(2. * uv + vec2(0., .32 * t));
  return noise;
}

void main() {
  float t = .5 * u_time;

  float pxSize = u_pxSize * u_pixelRatio;
  vec2 pxSizeUV = gl_FragCoord.xy - .5 * u_resolution;
  pxSizeUV /= pxSize;
  vec2 canvasPixelizedUV = (floor(pxSizeUV) + .5) * pxSize;
  vec2 normalizedUV = canvasPixelizedUV / u_resolution;

  vec2 ditheringNoiseUV = canvasPixelizedUV;
  vec2 shapeUV = normalizedUV;

  vec2 boxOrigin = vec2(.5 - u_originX, u_originY - .5);
  vec2 givenBoxSize = vec2(u_worldWidth, u_worldHeight);
  givenBoxSize = max(givenBoxSize, vec2(1.)) * u_pixelRatio;
  float r = u_rotation * PI / 180.;
  mat2 graphicRotation = mat2(cos(r), sin(r), -sin(r), cos(r));

  float patternBoxRatio = givenBoxSize.x / givenBoxSize.y;
  vec2 boxSize = vec2(
    (u_worldWidth == 0.) ? u_resolution.x : givenBoxSize.x,
    (u_worldHeight == 0.) ? u_resolution.y : givenBoxSize.y
  );

  if (u_shape > 3.5) {
    vec2 objectBoxSize = vec2(0.);
    objectBoxSize.x = min(boxSize.x, boxSize.y);
    if (u_fit == 1.) {
      objectBoxSize.x = min(u_resolution.x, u_resolution.y);
    } else if (u_fit == 2.) {
      objectBoxSize.x = max(u_resolution.x, u_resolution.y);
    }
    objectBoxSize.y = objectBoxSize.x;
    vec2 objectWorldScale = u_resolution.xy / objectBoxSize;

    shapeUV *= objectWorldScale;
    shapeUV += boxOrigin * (objectWorldScale - 1.);
    shapeUV += vec2(-u_offsetX, u_offsetY);
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
  } else {
    vec2 patternBoxSize = vec2(0.);
    patternBoxSize.x = patternBoxRatio * min(boxSize.x / patternBoxRatio, boxSize.y);
    float patternWorldNoFitBoxWidth = patternBoxSize.x;
    if (u_fit == 1.) {
      patternBoxSize.x = patternBoxRatio * min(u_resolution.x / patternBoxRatio, u_resolution.y);
    } else if (u_fit == 2.) {
      patternBoxSize.x = patternBoxRatio * max(u_resolution.x / patternBoxRatio, u_resolution.y);
    }
    patternBoxSize.y = patternBoxSize.x / patternBoxRatio;
    vec2 patternWorldScale = u_resolution.xy / patternBoxSize;

    shapeUV += vec2(-u_offsetX, u_offsetY) / patternWorldScale;
    shapeUV += boxOrigin;
    shapeUV -= boxOrigin / patternWorldScale;
    shapeUV *= u_resolution.xy;
    shapeUV /= u_pixelRatio;
    if (u_fit > 0.) {
      shapeUV *= (patternWorldNoFitBoxWidth / patternBoxSize.x);
    }
    shapeUV /= u_scale;
    shapeUV = graphicRotation * shapeUV;
    shapeUV += boxOrigin / patternWorldScale;
    shapeUV -= boxOrigin;
    shapeUV += .5;
  }

  float shape = 0.;
  if (u_shape < 1.5) {
    shapeUV *= .001;
    shape = 0.5 + 0.5 * getSimplexNoise(shapeUV, t);
    shape = smoothstep(0.3, 0.9, shape);
  } else if (u_shape < 2.5) {
    shapeUV *= .003;
    for (float i = 1.0; i < 6.0; i++) {
      shapeUV.x += 0.6 / i * cos(i * 2.5 * shapeUV.y + t);
      shapeUV.y += 0.6 / i * cos(i * 1.5 * shapeUV.x + t);
    }
    shape = .15 / max(0.001, abs(sin(t - shapeUV.y - shapeUV.x)));
    shape = smoothstep(0.02, 1., shape);
  } else if (u_shape < 3.5) {
    shapeUV *= .05;
    float stripeIdx = floor(2. * shapeUV.x / TWO_PI);
    float rand = hash11(stripeIdx * 10.);
    rand = sign(rand - .5) * pow(.1 + abs(rand), .4);
    shape = sin(shapeUV.x) * cos(shapeUV.y - 5. * rand * t);
    shape = pow(abs(shape), 6.);
  } else if (u_shape < 4.5) {
    shapeUV *= 4.;
    float wave = cos(.5 * shapeUV.x - 2. * t) * sin(1.5 * shapeUV.x + t) * (.75 + .25 * cos(3. * t));
    shape = 1. - smoothstep(-1., 1., shapeUV.y + wave);
  } else if (u_shape < 5.5) {
    float dist = length(shapeUV);
    float waves = sin(pow(dist, 1.7) * 7. - 3. * t) * .5 + .5;
    shape = waves;
  } else if (u_shape < 6.5) {
    float l = length(shapeUV);
    float angle = 6. * atan(shapeUV.y, shapeUV.x) + 4. * t;
    float twist = 1.2;
    float offset = 1. / pow(max(l, 1e-6), twist) + angle / TWO_PI;
    float mid = smoothstep(0., 1., pow(l, twist));
    shape = mix(0., fract(offset), mid);
  } else {
    shapeUV *= 2.;
    float d = 1. - pow(length(shapeUV), 2.);
    vec3 pos = vec3(shapeUV, sqrt(max(0., d)));
    vec3 lightPos = normalize(vec3(cos(1.5 * t), .8, sin(1.25 * t)));
    shape = .5 + .5 * dot(lightPos, pos);
    shape *= step(0., d);
  }

  int type = int(floor(u_type));
  float dithering = 0.0;
  switch (type) {
    case 1: {
      dithering = step(hash21(ditheringNoiseUV), shape);
    } break;
    case 2:
      dithering = getBayerValue(pxSizeUV, 2);
      break;
    case 3:
      dithering = getBayerValue(pxSizeUV, 4);
      break;
    default:
      dithering = getBayerValue(pxSizeUV, 8);
      break;
  }

  dithering -= .5;
  float res = step(.5, shape + dithering);

  vec3 fgColor = u_colorFront.rgb * u_colorFront.a;
  float fgOpacity = u_colorFront.a;
  vec3 bgColor = u_colorBack.rgb * u_colorBack.a;
  float bgOpacity = u_colorBack.a;

  vec3 color = fgColor * res;
  float opacity = fgOpacity * res;

  color += bgColor * (1. - opacity);
  opacity += bgOpacity * (1. - opacity);

  fragColor = vec4(color, opacity);
}
`,j={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},M={random:1,"2x2":2,"4x4":3,"8x8":4},N={mars:{colorBack:`var(--background)`,colorFront:`var(--brand)`,shape:`warp`,type:`4x4`,size:2,speed:1},ink:{colorBack:`var(--background)`,colorFront:`color-mix(in oklab, var(--foreground) 35%, transparent)`,shape:`simplex`,type:`8x8`,size:2,speed:.6},signal:{colorBack:`var(--foreground)`,colorFront:`var(--highlight)`,shape:`sphere`,type:`4x4`,size:3,speed:1}};function P(e){let t={...N.mars,...e};return{uniforms:{u_shape:j[t.shape],u_type:M[t.type],u_pxSize:Math.max(.5,t.size),...S(t,t.shape===`wave`||t.shape===`ripple`||t.shape===`swirl`||t.shape===`sphere`?`contain`:`none`)},colors:{u_colorBack:t.colorBack,u_colorFront:t.colorFront},speed:t.speed}}function F({preset:e=`mars`,colorBack:t,colorFront:n,shape:r,type:i,size:a,speed:o,fit:s,scale:c,rotation:l,offsetX:u,offsetY:d,originX:f,originY:p,worldWidth:m,worldHeight:h,...g}){let _={colorBack:t,colorFront:n,shape:r,type:i,size:a,speed:o,fit:s,scale:c,rotation:l,offsetX:u,offsetY:d,originX:f,originY:p,worldWidth:m,worldHeight:h},v=P({...N[e],...w(_)});return(0,y.jsx)(k,{fragmentShader:A,uniforms:v.uniforms,colors:v.colors,speed:v.speed,fallbackColor:v.colors.u_colorBack,...g})}export{k as a,v as c,c as d,d as f,F as i,l,o as m,j as n,S as o,u as p,M as r,w as s,N as t,a as u};