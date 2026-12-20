/*! Dens-UI Pro preview build v0.2.0. Copyright (c) 2026 Denslab. All rights reserved. This is a compiled preview, not open source. It is not covered by the MIT license of Dens-UI. You may view and try it in a browser. Copying, extracting or reusing any part of it is not allowed. Get the source with a Dens-UI Pro licence: https://dendense.github.io/dens-ui/#/pro TradingView Lightweight Charts (Apache-2.0) and TanStack Table (MIT) keep their own licences. */
import{A as e,C as t,D as n,E as r,T as i,an as a,g as o,in as s,j as c,jt as l,w as u}from"./demo-Din9hljs.js";import{t as d}from"./slider-UX9FmKHN.js";var f=a(s(),1),p=[0,0,0,0];function m(e){let t=e.trim().toLowerCase();if(t===`transparent`)return[...p];let n=/^#([0-9a-f]{3,8})$/.exec(t);if(n){let e=n[1];if((e.length===3||e.length===4)&&(e=[...e].map(e=>e+e).join(``)),e.length!==6&&e.length!==8)return null;let t=t=>parseInt(e.slice(t,t+2),16)/255;return[t(0),t(2),t(4),e.length===8?t(6):1]}let r=/^(rgba?|color)\((.*)\)$/.exec(t);if(!r)return null;let i=r[2].trim(),a=`srgb`;if(r[1]===`color`){let e=i.split(/\s+/);if(a=e.shift()??``,i=e.join(` `),a!==`srgb`)return null}let[o,s]=i.includes(`/`)?i.split(`/`):[i,void 0],c=o.split(/[\s,]+/).filter(Boolean),l=s;if(c.length===4&&l===void 0&&(l=c.pop()),c.length!==3)return null;let u=e=>{if(e.endsWith(`%`))return parseFloat(e)/100;let t=parseFloat(e);return r[1]===`color`?t:t/255},d=l===void 0?1:l.trim().endsWith(`%`)?parseFloat(l)/100:parseFloat(l),f=[...c.map(u),d];return f.some(e=>Number.isNaN(e))?null:f.map(e=>Math.min(1,Math.max(0,e)))}var h=null;function g(e){if(typeof document>`u`)return null;h??=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0});let t=h;if(!t)return null;t.canvas.width=t.canvas.height=1,t.clearRect(0,0,1,1),t.fillStyle=`#000`,t.fillStyle=e,t.fillRect(0,0,1,1);let[n,r,i,a]=t.getImageData(0,0,1,1).data;return a===0?[0,0,0,0]:[n/255,r/255,i/255,a/255]}function _(e,t){let n=m(e);if(n)return n;if(!t||typeof getComputedStyle>`u`)return[...p];let r=t.ownerDocument.createElement(`span`);r.style.display=`none`,r.style.color=e,t.appendChild(r);let i=getComputedStyle(r).color;return r.remove(),m(i)??g(i)??[...p]}function v([e,t,n]){let r=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4;return .2126*r(e)+.7152*r(t)+.0722*r(n)}var y=`#version 300 es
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
}`,b=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,x=`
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
`,S=`
float hash11(float p) {
  p = fract(p * 0.3183099) + 0.1;
  p *= p + 19.19;
  return fract(p * p);
}
`,C=`
float hash21(vec2 p) {
  p = fract(p * vec2(0.3183099, 0.3678794)) + 0.1;
  p += dot(p, p + 19.19);
  return fract(p.x * p.y);
}
`,w=`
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
`,T=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,E=`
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
`;function D(e){return!/^(data|blob):/i.test(e.trim())}function O(e){return e.complete&&e.naturalWidth>0}function k(e,t){return new Promise((n,r)=>{if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement){if(O(e))return n(e);let i=()=>O(e)?n(e):r(Error(`The image could not be loaded.`));e.addEventListener(`load`,i,{once:!0,signal:t}),e.addEventListener(`error`,i,{once:!0,signal:t});return}let i=new Image,a=null,o;if(typeof e==`string`)o=e,D(o)&&(i.crossOrigin=`anonymous`);else if(e instanceof Blob)a=URL.createObjectURL(e),o=a;else return r(Error(`The image could not be loaded.`));let s=()=>{a&&URL.revokeObjectURL(a)};t.addEventListener(`abort`,()=>{i.src=``,s()}),i.decoding=`async`,i.src=o,i.decode().then(()=>n(i)).catch(()=>r(Error(typeof e==`string`&&D(e)?`The image could not be loaded. If it lives on another site, that site must allow CORS.`:`The image could not be loaded.`))).finally(s)})}function A(e,t){let[n,r]=f.useState({image:null,status:`idle`}),i=f.useRef(t);return i.current=t,f.useEffect(()=>{if(!e){r({image:null,status:`idle`});return}let t=new AbortController;return r(e=>({image:e.image,status:`loading`})),k(e,t.signal).then(e=>{t.signal.aborted||r({image:e,status:`ready`})},e=>{t.signal.aborted||(r(e=>({image:e.image,status:`error`})),i.current?.(e))}),()=>t.abort()},[e]),n}var j=l();function ee(e){return e instanceof HTMLImageElement?e.naturalWidth/e.naturalHeight:e.width/e.height}var te={none:0,contain:1,cover:2};function M(e,t=`none`){return{u_fit:te[e.fit??t??`none`],u_scale:e.scale??1,u_rotation:e.rotation??0,u_offsetX:e.offsetX??0,u_offsetY:e.offsetY??0,u_originX:e.originX??.5,u_originY:e.originY??.5,u_worldWidth:e.worldWidth??0,u_worldHeight:e.worldHeight??0}}var N=8294400;function P(e){return Object.fromEntries(Object.entries(e).filter(([,e])=>e!==void 0))}function F(){return f.useSyncExternalStore(e=>{if(typeof matchMedia>`u`)return()=>{};let t=matchMedia(`(prefers-reduced-motion: reduce)`);return t.addEventListener(`change`,e),()=>t.removeEventListener(`change`,e)},()=>typeof matchMedia<`u`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,()=>!1)}function I(e,t,n){let r=e.createShader(t);return r?(e.shaderSource(r,n),e.compileShader(r),e.getShaderParameter(r,e.COMPILE_STATUS)?r:(console.warn(`Dens-UI effects: shader did not compile`,e.getShaderInfoLog(r)),e.deleteShader(r),null)):null}function ne(e,t){let n=I(e,e.VERTEX_SHADER,y),r=I(e,e.FRAGMENT_SHADER,t);if(!n||!r)return null;let i=e.createProgram();return e.attachShader(i,n),e.attachShader(i,r),e.linkProgram(i),e.deleteShader(n),e.deleteShader(r),e.getProgramParameter(i,e.LINK_STATUS)?i:(console.warn(`Dens-UI effects: program did not link`,e.getProgramInfoLog(i)),e.deleteProgram(i),null)}function re(e,t,n){typeof n==`number`?e.uniform1f(t,n):typeof n==`boolean`?e.uniform1f(t,+!!n):n.length===2?e.uniform2fv(t,n):n.length===3?e.uniform3fv(t,n):n.length===4&&e.uniform4fv(t,n)}function L({fragmentShader:e,uniforms:t,colors:n,images:r,derive:i,speed:a=0,frame:o=0,maxPixelRatio:s=2,fallbackColor:l,label:u,className:d,style:p,children:m,...h}){let g=f.useRef(null),v=f.useRef(null),y=F(),[b,x]=f.useState(!1),[S,C]=f.useState(0),w=f.useRef({uniforms:t,colors:{},images:r,derive:i,speed:y?0:a,time:o,visible:!0,requestDraw:()=>{},syncLoop:()=>{}});w.current.uniforms=t,w.current.images=r,w.current.derive=i;let T=r?Object.values(r).some(e=>!e):!1;w.current.speed=y?0:a;let E=n?JSON.stringify(n):``,D=f.useCallback(()=>{let e=g.current,t={};for(let[r,i]of Object.entries(n??{}))t[r]=_(i,e);w.current.colors=t},[E]);return f.useEffect(()=>{let t=v.current,n=g.current;if(!t||!n)return;let r=t.getContext(`webgl2`,{antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!0});if(!r){x(!0);return}let i=ne(r,e);if(!i){x(!0);return}x(!1),r.useProgram(i);let a=r.createBuffer();r.bindBuffer(r.ARRAY_BUFFER,a),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),r.STATIC_DRAW),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let o=new Map,c=(e,t)=>{let n=o.get(e);if(n?.source===t)return!0;let i=n?.unit??o.size,a=n?.texture??r.createTexture();r.activeTexture(r.TEXTURE0+i),r.bindTexture(r.TEXTURE_2D,a),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR);try{r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)}catch(e){return console.warn(`Dens-UI effects: the browser refused to read this image`,e),!1}return o.set(e,{texture:a,unit:i,source:t}),!0},l=new Map,u=e=>(l.has(e)||l.set(e,r.getUniformLocation(i,e)),l.get(e)??null),d=1,f=0,p=0,m=!1,h=!0,_=w.current,y=()=>{if(r.isContextLost())return;r.viewport(0,0,t.width,t.height),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT);let e={};for(let[t,n]of Object.entries(_.images??{})){if(!n||!c(t,n))return;e[`${t}AspectRatio`]=ee(n)}for(let[e,t]of o){let n=u(e);n&&(r.activeTexture(r.TEXTURE0+t.unit),r.bindTexture(r.TEXTURE_2D,t.texture),r.uniform1i(n,t.unit))}let n={u_resolution:[t.width,t.height],u_pixelRatio:d,u_time:_.time*.001,u_imageAspectRatio:1};for(let[t,i]of Object.entries({...n,..._.uniforms,..._.colors,..._.derive?.(_.colors),...e})){let e=u(t);e&&re(r,e,i)}r.drawArrays(r.TRIANGLES,0,6)},b=e=>{p&&(_.time+=(e-p)*_.speed),p=e,y(),f=m?requestAnimationFrame(b):0},S=()=>{let e=_.speed!==0&&h&&_.visible;e&&!m?(m=!0,p=0,f||=requestAnimationFrame(b)):e||(m=!1)},T=()=>{f||=requestAnimationFrame(b)};_.requestDraw=T,_.syncLoop=S;let E=()=>{let{width:e,height:r}=n.getBoundingClientRect(),i=Math.min(Math.min(devicePixelRatio||1,s),Math.sqrt(N/Math.max(1,e*r)));d=i;let a=Math.max(1,Math.round(e*i)),o=Math.max(1,Math.round(r*i));(t.width!==a||t.height!==o)&&(t.width=a,t.height=o),T()},D=new ResizeObserver(E);D.observe(n),E();let O=new IntersectionObserver(([e])=>{h=e.isIntersecting,S()});O.observe(n);let k=()=>{_.visible=document.visibilityState!==`hidden`,S()};document.addEventListener(`visibilitychange`,k);let A=e=>{e.preventDefault(),m=!1},j=()=>C(e=>e+1);return t.addEventListener(`webglcontextlost`,A),t.addEventListener(`webglcontextrestored`,j),S(),T(),()=>{m=!1,cancelAnimationFrame(f),D.disconnect(),O.disconnect(),document.removeEventListener(`visibilitychange`,k),t.removeEventListener(`webglcontextlost`,A),t.removeEventListener(`webglcontextrestored`,j),_.requestDraw=()=>{},_.syncLoop=()=>{};for(let e of o.values())r.deleteTexture(e.texture);r.deleteBuffer(a),r.deleteProgram(i)}},[e,s,S]),f.useEffect(()=>{D(),w.current.requestDraw();let e=()=>{D(),w.current.requestDraw()},t=new MutationObserver(e);t.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`,`style`,`data-theme`]});let n=matchMedia(`(prefers-color-scheme: dark)`);return n.addEventListener(`change`,e),()=>{t.disconnect(),n.removeEventListener(`change`,e)}},[D]),f.useEffect(()=>{w.current.syncLoop(),w.current.requestDraw()}),(0,j.jsxs)(`div`,{ref:g,className:c(`relative isolate overflow-hidden`,d),style:{...(b||T)&&l?{background:l}:null,...p},...h,children:[(0,j.jsx)(`canvas`,{ref:v,className:c(`absolute inset-0 block size-full`,(b||T)&&`hidden`),role:u?`img`:void 0,"aria-label":u,"aria-hidden":!u||void 0}),m?(0,j.jsx)(`div`,{className:`relative`,children:m}):null]})}var ie=`#version 300 es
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

${E}

${b}
${T}
${C}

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
`,ae={classic:0,gooey:1,holes:2,soft:3},R={square:0,hex:1},z={newsprint:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,originalColors:!1,inverted:`auto`,type:`classic`,grid:`hex`,size:.4,radius:1.25,contrast:.45,grainMixer:.15,grainOverlay:.1,grainSize:.5},mars:{colorBack:`var(--brand)`,colorFront:`color-mix(in oklab, var(--brand) 25%, white)`,originalColors:!1,inverted:`auto`,type:`soft`,grid:`square`,size:.8,radius:1.5,contrast:.35,grainMixer:0,grainOverlay:0,grainSize:.5},colour:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,originalColors:!0,inverted:!1,type:`classic`,grid:`square`,size:.55,radius:1.8,contrast:.2,grainMixer:0,grainOverlay:0,grainSize:.5}};function oe(e,t){return v(e)>v(t)}function se(e){let t={...z.newsprint,...e},n=t.inverted===`auto`;return{uniforms:{u_type:ae[t.type],u_grid:R[t.grid],u_size:Math.max(0,t.size),u_radius:Math.max(0,t.radius),u_contrast:Math.max(0,t.contrast),u_originalColors:t.originalColors,u_inverted:!n&&t.inverted===!0,u_grainMixer:Math.max(0,t.grainMixer),u_grainOverlay:Math.max(0,t.grainOverlay),u_grainSize:Math.max(0,t.grainSize),...M(t,`cover`)},colors:{u_colorBack:t.colorBack,u_colorFront:t.colorFront},autoInvert:n&&!t.originalColors}}function ce({src:e,alt:t,onImageError:n,preset:r=`newsprint`,colorBack:i,colorFront:a,originalColors:o,inverted:s,type:c,grid:l,size:u,radius:d,contrast:f,grainMixer:p,grainOverlay:m,grainSize:h,fit:g,scale:_,rotation:v,offsetX:y,offsetY:b,originX:x,originY:S,worldWidth:C,worldHeight:w,...T}){let{image:E}=A(e,n),D={colorBack:i,colorFront:a,originalColors:o,inverted:s,type:c,grid:l,size:u,radius:d,contrast:f,grainMixer:p,grainOverlay:m,grainSize:h,fit:g,scale:_,rotation:v,offsetX:y,offsetY:b,originX:x,originY:S,worldWidth:C,worldHeight:w},O=se({...z[r],...P(D)});return(0,j.jsx)(L,{fragmentShader:ie,uniforms:O.uniforms,colors:O.colors,images:{u_image:E},derive:O.autoInvert?e=>({u_inverted:oe(e.u_colorFront,e.u_colorBack)}):void 0,fallbackColor:O.colors.u_colorBack,label:t||void 0,...T})}function le(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ue(e=128,t=24301){let n=le(t),r=new Uint8ClampedArray(e*e*4);for(let e=0;e<r.length;e+=4)r[e]=n()*256,r[e+1]=n()*256,r[e+2]=n()*256,r[e+3]=255;return r}var B=null;function de(){if(B)return B;if(typeof document>`u`)return null;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);return t?(t.putImageData(new ImageData(ue(128),128,128),0,0),B=e,e):null}var fe=`#version 300 es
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

${b}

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
`,V={dots:0,ink:1,sharp:2},H=`oklch(0.975 0.008 95)`,U={colorC:`#00a3e0`,colorM:`#e5007d`,colorY:`#ffe000`,colorK:`#1d1d1b`},W={process:{colorBack:H,...U,type:`dots`,size:.25,contrast:1.1,softness:.6,gridNoise:.2,grainMixer:0,grainOverlay:.1,grainSize:.5,flood:{},gain:{}},mars:{colorBack:H,colorC:`var(--brand)`,colorM:`transparent`,colorY:`var(--highlight)`,colorK:`#1d1d1b`,type:`ink`,size:.35,contrast:1.2,softness:.3,gridNoise:.3,grainMixer:.1,grainOverlay:.1,grainSize:.5,flood:{},gain:{c:.2,y:.2}},poster:{colorBack:H,...U,type:`sharp`,size:.7,contrast:1.3,softness:0,gridNoise:.1,grainMixer:0,grainOverlay:0,grainSize:.5,flood:{},gain:{}}},G=(e,t,n)=>Math.min(n,Math.max(t,e));function pe(e){let t={...W.process,...e},n=t.flood??{},r=t.gain??{};return{uniforms:{u_type:V[t.type],u_size:Math.max(0,t.size),u_contrast:Math.max(0,t.contrast),u_softness:G(t.softness,0,1),u_gridNoise:G(t.gridNoise,0,1),u_grainMixer:Math.max(0,t.grainMixer),u_grainOverlay:Math.max(0,t.grainOverlay),u_grainSize:Math.max(0,t.grainSize),u_floodC:Math.max(0,n.c??0),u_floodM:Math.max(0,n.m??0),u_floodY:Math.max(0,n.y??0),u_floodK:Math.max(0,n.k??0),u_gainC:G(r.c??0,-1,1),u_gainM:G(r.m??0,-1,1),u_gainY:G(r.y??0,-1,1),u_gainK:G(r.k??0,-1,1),...M(t,`cover`)},colors:{u_colorBack:t.colorBack,u_colorC:t.colorC,u_colorM:t.colorM,u_colorY:t.colorY,u_colorK:t.colorK}}}function me({src:e,alt:t,onImageError:n,preset:r=`process`,colorBack:i,colorC:a,colorM:o,colorY:s,colorK:c,type:l,size:u,contrast:d,softness:p,gridNoise:m,grainMixer:h,grainOverlay:g,grainSize:_,flood:v,gain:y,fit:b,scale:x,rotation:S,offsetX:C,offsetY:w,originX:T,originY:E,worldWidth:D,worldHeight:O,...k}){let{image:ee}=A(e,n),[te,M]=f.useState(null);f.useEffect(()=>M(de()),[]);let N={colorBack:i,colorC:a,colorM:o,colorY:s,colorK:c,type:l,size:u,contrast:d,softness:p,gridNoise:m,grainMixer:h,grainOverlay:g,grainSize:_,flood:v,gain:y,fit:b,scale:x,rotation:S,offsetX:C,offsetY:w,originX:T,originY:E,worldWidth:D,worldHeight:O},F=pe({...W[r],...P(N)});return(0,j.jsx)(L,{fragmentShader:fe,uniforms:F.uniforms,colors:F.colors,images:{u_image:ee,u_noiseTexture:te},fallbackColor:F.colors.u_colorBack,label:t||void 0,...k})}var he=`#version 300 es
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

${x}
${b}
${S}
${C}
${w}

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
`,ge={simplex:1,warp:2,dots:3,wave:4,ripple:5,swirl:6,sphere:7},K={random:1,"2x2":2,"4x4":3,"8x8":4},q={mars:{colorBack:`var(--background)`,colorFront:`var(--brand)`,shape:`warp`,type:`4x4`,size:2,speed:1},ink:{colorBack:`var(--background)`,colorFront:`color-mix(in oklab, var(--foreground) 35%, transparent)`,shape:`simplex`,type:`8x8`,size:2,speed:.6},signal:{colorBack:`var(--foreground)`,colorFront:`var(--highlight)`,shape:`sphere`,type:`4x4`,size:3,speed:1}};function _e(e){let t={...q.mars,...e};return{uniforms:{u_shape:ge[t.shape],u_type:K[t.type],u_pxSize:Math.max(.5,t.size),...M(t,t.shape===`wave`||t.shape===`ripple`||t.shape===`swirl`||t.shape===`sphere`?`contain`:`none`)},colors:{u_colorBack:t.colorBack,u_colorFront:t.colorFront},speed:t.speed}}function ve({preset:e=`mars`,colorBack:t,colorFront:n,shape:r,type:i,size:a,speed:o,fit:s,scale:c,rotation:l,offsetX:u,offsetY:d,originX:f,originY:p,worldWidth:m,worldHeight:h,...g}){let _={colorBack:t,colorFront:n,shape:r,type:i,size:a,speed:o,fit:s,scale:c,rotation:l,offsetX:u,offsetY:d,originX:f,originY:p,worldWidth:m,worldHeight:h},v=_e({...q[e],...P(_)});return(0,j.jsx)(L,{fragmentShader:he,uniforms:v.uniforms,colors:v.colors,speed:v.speed,fallbackColor:v.colors.u_colorBack,...g})}var ye=`#version 300 es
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

${E}

${C}
${b}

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

${w}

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
`,J={colour:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,colorHighlight:`var(--foreground)`,originalColors:!0,inverted:!1,type:`4x4`,size:2,colorSteps:3},mars:{colorBack:`var(--background)`,colorFront:`var(--brand)`,colorHighlight:`var(--brand)`,originalColors:!1,inverted:`auto`,type:`8x8`,size:2,colorSteps:2},ink:{colorBack:`var(--background)`,colorFront:`var(--foreground)`,colorHighlight:`var(--foreground)`,originalColors:!1,inverted:`auto`,type:`4x4`,size:2,colorSteps:1}};function be(e,t){return v(e)<v(t)}function xe(e){let t={...J.colour,...e},n=t.inverted===`auto`;return{uniforms:{u_type:K[t.type],u_pxSize:Math.max(.5,t.size),u_colorSteps:Math.min(7,Math.max(1,Math.round(t.colorSteps))),u_originalColors:t.originalColors,u_inverted:!n&&t.inverted===!0,...M(t,`cover`)},colors:{u_colorBack:t.colorBack,u_colorFront:t.colorFront,u_colorHighlight:t.colorHighlight},autoInvert:n&&!t.originalColors}}function Se({src:e,alt:t,onImageError:n,preset:r=`colour`,colorBack:i,colorFront:a,colorHighlight:o,originalColors:s,inverted:c,type:l,size:u,colorSteps:d,fit:f,scale:p,rotation:m,offsetX:h,offsetY:g,originX:_,originY:v,worldWidth:y,worldHeight:b,...x}){let{image:S}=A(e,n),C={colorBack:i,colorFront:a,colorHighlight:o,originalColors:s,inverted:c,type:l,size:u,colorSteps:d,fit:f,scale:p,rotation:m,offsetX:h,offsetY:g,originX:_,originY:v,worldWidth:y,worldHeight:b},w=xe({...J[r],...P(C)});return(0,j.jsx)(L,{fragmentShader:ye,uniforms:w.uniforms,colors:w.colors,images:{u_image:S},derive:w.autoInvert?e=>({u_inverted:be(e.u_colorFront,e.u_colorBack)}):void 0,fallbackColor:w.colors.u_colorBack,label:t||void 0,...x})}var Ce=`#version 300 es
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

${b}
${x}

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
`,we={circle:0,diamond:1,square:2,triangle:3},Y={subtle:{colorBack:`transparent`,colorFill:`color-mix(in oklab, var(--foreground) 22%, transparent)`,colorStroke:`transparent`,size:1.5,gapX:24,gapY:24},brand:{colorBack:`var(--brand)`,colorFill:`var(--soft)`,colorStroke:`transparent`,size:3,gapX:22,gapY:22,sizeRange:.7,opacityRange:.5},outline:{colorBack:`transparent`,colorFill:`transparent`,colorStroke:`color-mix(in oklab, var(--foreground) 30%, transparent)`,size:4,gapX:32,gapY:32,strokeWidth:1,shape:`diamond`}};function Te(e){let t={...Y.subtle,sizeRange:0,opacityRange:0,strokeWidth:0,shape:`circle`,...e};return{uniforms:{u_dotSize:Math.max(0,t.size),u_gapX:Math.max(0,t.gapX),u_gapY:Math.max(0,t.gapY),u_strokeWidth:Math.max(0,t.strokeWidth),u_sizeRange:t.sizeRange,u_opacityRange:Math.max(0,t.opacityRange),u_shape:we[t.shape],...M(t,`none`)},colors:{u_colorBack:t.colorBack,u_colorFill:t.colorFill,u_colorStroke:t.colorStroke}}}function X({preset:e=`subtle`,colorBack:t,colorFill:n,colorStroke:r,size:i,gapX:a,gapY:o,strokeWidth:s,sizeRange:c,opacityRange:l,shape:u,fit:d,scale:f,rotation:p,offsetX:m,offsetY:h,originX:g,originY:_,worldWidth:v,worldHeight:y,...b}){let x={colorBack:t,colorFill:n,colorStroke:r,size:i,gapX:a,gapY:o,strokeWidth:s,sizeRange:c,opacityRange:l,shape:u,fit:d,scale:f,rotation:p,offsetX:m,offsetY:h,originX:g,originY:_,worldWidth:v,worldHeight:y},{uniforms:S,colors:C}=Te({...Y[e],...P(x)});return(0,j.jsx)(L,{fragmentShader:Ce,uniforms:S,colors:C,fallbackColor:C.u_colorBack,...b})}function Z({title:e,lead:t,className:n,children:r,id:i}){return(0,j.jsxs)(`section`,{"aria-labelledby":i,className:c(`flex min-w-0 flex-col rounded-[22px] bg-card p-5 shadow-panel ring-1 ring-border/60 sm:p-6`,n),children:[(0,j.jsx)(`h2`,{id:i,className:`text-[17px] font-bold tracking-[-0.02em]`,children:e}),(0,j.jsx)(`p`,{className:`mt-1 max-w-[60ch] text-pretty text-sm text-muted-foreground`,children:t}),(0,j.jsx)(`div`,{className:`mt-5 min-w-0 flex-1`,children:r})]})}function Q({id:e,label:a,value:s,options:c,onChange:l}){return(0,j.jsxs)(`div`,{className:`grid gap-1.5`,children:[(0,j.jsx)(o,{htmlFor:e,children:a}),(0,j.jsxs)(t,{value:s,onValueChange:e=>l(e),children:[(0,j.jsx)(r,{id:e,className:`w-full`,children:(0,j.jsx)(n,{})}),(0,j.jsx)(u,{children:c.map(e=>(0,j.jsx)(i,{value:e,children:e},e))})]})]})}function $({id:e,label:t,value:n,min:r,max:i,step:a,unit:s=``,onChange:c}){return(0,j.jsxs)(`div`,{className:`grid gap-2`,children:[(0,j.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,j.jsx)(o,{htmlFor:e,children:t}),(0,j.jsxs)(`span`,{className:`font-mono text-xs tabular-nums text-muted-foreground`,children:[n,s]})]}),(0,j.jsx)(d,{id:e,"aria-label":t,value:[n],min:r,max:i,step:a,onValueChange:([e])=>c(e)})]})}function Ee(){let[e,t]=f.useState(`mars`),n=q[e],[r,i]=f.useState(n.shape),[a,o]=f.useState(n.type),[s,c]=f.useState(n.size),[l,u]=f.useState(n.speed);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(ve,{preset:e,shape:r,type:a,size:s,speed:l,label:`Dither field, ${r}`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-80`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Q,{id:`d-preset`,label:`Preset`,value:e,options:Object.keys(q),onChange:e=>{let n=q[e];t(e),i(n.shape),o(n.type),c(n.size),u(n.speed)}}),(0,j.jsx)(Q,{id:`d-shape`,label:`Shape`,value:r,options:Object.keys(ge),onChange:i}),(0,j.jsx)(Q,{id:`d-type`,label:`Pattern`,value:a,options:Object.keys(K),onChange:o}),(0,j.jsx)($,{id:`d-size`,label:`Pixel size`,value:s,min:1,max:8,step:.5,unit:`px`,onChange:c}),(0,j.jsx)($,{id:`d-speed`,label:`Speed`,value:l,min:0,max:2,step:.1,onChange:u})]})]})}function De(){let[e,t]=f.useState(`brand`),n=Y[e],[r,i]=f.useState(n.shape??`circle`),[a,o]=f.useState(n.size),[s,c]=f.useState(n.gapX),[l,u]=f.useState(n.sizeRange??0);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(X,{preset:e,shape:r,size:a,gapX:s,gapY:s,sizeRange:l,className:`h-72 rounded-[16px] bg-background ring-1 ring-border/60 md:h-80`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Q,{id:`g-preset`,label:`Preset`,value:e,options:Object.keys(Y),onChange:e=>{let n=Y[e];t(e),i(n.shape??`circle`),o(n.size),c(n.gapX),u(n.sizeRange??0)}}),(0,j.jsx)(Q,{id:`g-shape`,label:`Shape`,value:r,options:Object.keys(we),onChange:i}),(0,j.jsx)($,{id:`g-size`,label:`Size`,value:a,min:.5,max:10,step:.5,unit:`px`,onChange:o}),(0,j.jsx)($,{id:`g-gap`,label:`Gap`,value:s,min:6,max:64,step:1,unit:`px`,onChange:c}),(0,j.jsx)($,{id:`g-range`,label:`Size variation`,value:l,min:0,max:1,step:.05,onChange:u})]})]})}var Oe=`./media/effects-sample.webp`;function ke({file:t,onFile:n,error:r}){return(0,j.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-4 gap-y-2`,children:[(0,j.jsxs)(`label`,{className:c(e({variant:`outline`}),`cursor-pointer focus-within:ring-2 focus-within:ring-ring`),children:[`Choose a picture`,(0,j.jsx)(`input`,{type:`file`,accept:`image/*`,className:`sr-only`,onChange:e=>{n(e.target.files?.[0]??null),e.target.value=``}})]}),(0,j.jsx)(`p`,{className:`min-w-0 text-sm text-muted-foreground`,"aria-live":`polite`,children:r?(0,j.jsx)(`span`,{className:`text-destructive`,children:r}):t?(0,j.jsxs)(j.Fragment,{children:[`Showing `,(0,j.jsx)(`span`,{className:`font-medium text-foreground`,children:t.name}),`.`,` `,(0,j.jsx)(`button`,{type:`button`,className:`underline underline-offset-4 hover:text-foreground`,onClick:()=>n(null),children:`Back to the sample`})]}):`Showing the sample photo. Your picture stays in this browser.`})]})}function Ae({src:e,onError:t}){let[n,r]=f.useState(`newsprint`),i=z[n],[a,o]=f.useState(i.type),[s,c]=f.useState(i.grid),[l,u]=f.useState(i.size),[d,p]=f.useState(i.radius),[m,h]=f.useState(i.contrast);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(ce,{src:e,onImageError:t,preset:n,type:a,grid:s,size:l,radius:d,contrast:m,alt:`Halftone version of the chosen picture`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-96`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Q,{id:`h-preset`,label:`Preset`,value:n,options:Object.keys(z),onChange:e=>{let t=z[e];r(e),o(t.type),c(t.grid),u(t.size),p(t.radius),h(t.contrast)}}),(0,j.jsx)(Q,{id:`h-type`,label:`Dots`,value:a,options:Object.keys(ae),onChange:o}),(0,j.jsx)(Q,{id:`h-grid`,label:`Grid`,value:s,options:Object.keys(R),onChange:c}),(0,j.jsx)($,{id:`h-size`,label:`Cell size`,value:l,min:.05,max:1,step:.05,onChange:u}),(0,j.jsx)($,{id:`h-radius`,label:`Dot size`,value:d,min:0,max:2,step:.05,onChange:p}),(0,j.jsx)($,{id:`h-contrast`,label:`Contrast`,value:m,min:0,max:1,step:.05,onChange:h})]})]})}function je({src:e,onError:t}){let[n,r]=f.useState(`process`),i=W[n],[a,o]=f.useState(i.type),[s,c]=f.useState(i.size),[l,u]=f.useState(i.softness),[d,p]=f.useState(i.gridNoise);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(me,{src:e,onImageError:t,preset:n,type:a,size:s,softness:l,gridNoise:d,alt:`Four-colour halftone version of the chosen picture`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-96`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Q,{id:`c-preset`,label:`Preset`,value:n,options:Object.keys(W),onChange:e=>{let t=W[e];r(e),o(t.type),c(t.size),u(t.softness),p(t.gridNoise)}}),(0,j.jsx)(Q,{id:`c-type`,label:`Dots`,value:a,options:Object.keys(V),onChange:o}),(0,j.jsx)($,{id:`c-size`,label:`Cell size`,value:s,min:.05,max:1,step:.05,onChange:c}),(0,j.jsx)($,{id:`c-soft`,label:`Softness`,value:l,min:0,max:1,step:.05,onChange:u}),(0,j.jsx)($,{id:`c-noise`,label:`Grid noise`,value:d,min:0,max:1,step:.05,onChange:p})]})]})}function Me({src:e,onError:t}){let[n,r]=f.useState(`colour`),i=J[n],[a,o]=f.useState(i.type),[s,c]=f.useState(i.size),[l,u]=f.useState(i.colorSteps);return(0,j.jsxs)(`div`,{className:`grid gap-5 md:grid-cols-[minmax(0,1fr)_240px]`,children:[(0,j.jsx)(Se,{src:e,onImageError:t,preset:n,type:a,size:s,colorSteps:l,alt:`Dithered version of the chosen picture`,className:`h-72 rounded-[16px] ring-1 ring-border/60 md:h-96`}),(0,j.jsxs)(`div`,{className:`grid content-start gap-4`,children:[(0,j.jsx)(Q,{id:`i-preset`,label:`Preset`,value:n,options:Object.keys(J),onChange:e=>{let t=J[e];r(e),o(t.type),c(t.size),u(t.colorSteps)}}),(0,j.jsx)(Q,{id:`i-type`,label:`Pattern`,value:a,options:Object.keys(K),onChange:o}),(0,j.jsx)($,{id:`i-size`,label:`Pixel size`,value:s,min:1,max:8,step:.5,unit:`px`,onChange:c}),(0,j.jsx)($,{id:`i-steps`,label:`Tones`,value:l,min:1,max:7,step:1,onChange:u})]})]})}function Ne({nav:e}){let[t,n]=f.useState(null),[r,i]=f.useState(``),a=e=>{i(``),n(e)},o=f.useCallback(e=>i(e.message),[]),s=t??Oe;return(0,j.jsxs)(`div`,{className:`min-h-dvh bg-background text-foreground`,children:[(0,j.jsx)(`header`,{className:`sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur`,children:(0,j.jsxs)(`div`,{className:`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6`,children:[(0,j.jsx)(`p`,{className:`font-bold tracking-[-0.02em]`,children:`Effects kit`}),e]})}),(0,j.jsxs)(`main`,{className:`mx-auto max-w-6xl px-4 pb-24 pt-10 sm:px-6`,children:[(0,j.jsxs)(X,{preset:`subtle`,className:`-mx-4 rounded-[22px] px-4 py-10 sm:-mx-6 sm:px-6`,children:[(0,j.jsx)(`h1`,{className:`max-w-[20ch] text-balance text-[clamp(32px,5vw,48px)] font-bold leading-[1.05] tracking-[-0.035em]`,children:`Print and screen textures, drawn on the GPU`}),(0,j.jsx)(`p`,{className:`mt-4 max-w-[64ch] text-pretty text-[17px] leading-relaxed text-muted-foreground`,children:`Halftone and dithering filters for pictures, plus dot grids and dithered fields for backgrounds. Colours come from the theme, so every effect switches with light and dark mode. They stop drawing when scrolled away or when the tab is hidden, and hold still for people who ask for reduced motion.`})]}),(0,j.jsxs)(`div`,{className:`mt-10 grid gap-5`,children:[(0,j.jsx)(ke,{file:t,onFile:a,error:r}),(0,j.jsx)(Z,{id:`p-halftone`,title:`Halftone Dots`,lead:`A picture turned into print dots. Big dots stand for dark areas; on a dark ground the effect swaps them so the picture stays a positive.`,children:(0,j.jsx)(Ae,{src:s,onError:o})}),(0,j.jsx)(Z,{id:`p-cmyk`,title:`Halftone CMYK`,lead:`Four ink screens at their print angles, laid over each other like a magazine page. The paper stays light in dark mode, because inks only darken.`,children:(0,j.jsx)(je,{src:s,onError:o})}),(0,j.jsx)(Z,{id:`p-image-dither`,title:`Image Dithering`,lead:`A picture redrawn with a fixed pattern in a few tones, or in its own colours with the Colour preset.`,children:(0,j.jsx)(Me,{src:s,onError:o})}),(0,j.jsx)(Z,{id:`p-dither`,title:`Dither Field`,lead:`An animated shape drawn with ordered or random dithering. Bayer 2x2 is the coarsest pattern, 8x8 the finest.`,children:(0,j.jsx)(Ee,{})}),(0,j.jsx)(Z,{id:`p-dots`,title:`Dot Grid`,lead:`A still grid of shapes for section and panel backgrounds. Size variation scatters the sizes.`,children:(0,j.jsx)(De,{})})]})]})]})}export{Ne as EffectsDemo};