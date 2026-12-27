/*!
 * Liquid metal effect for the home headline (.headline).
 * Built from metal-fx 2.0.11 (https://libraries.dev/metal), engine only, without React.
 *
 * MIT License
 *
 * Copyright (c) 2026 Jakub Antalik
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * Includes the liquidMetal shader from Paper Shaders
 * (https://github.com/paper-design/shaders), Copyright (c) Paper Design, Inc.,
 * Apache License 2.0: http://www.apache.org/licenses/LICENSE-2.0
 */
(()=>{var pe=(e,t,a)=>()=>{if(a)throw a[0];try{return e&&(t=e(e=0)),t}catch(o){throw a=[o],o}};var ge=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(a){throw t=0,a}};function H(e){let t=e.replace("#","");(t.length===3||t.length===4)&&(t=t.split("").map(o=>o+o).join(""));let a=t.length>=8?parseInt(t.slice(6,8),16)/255:1;return[parseInt(t.slice(0,2),16)/255,parseInt(t.slice(2,4),16)/255,parseInt(t.slice(4,6),16)/255,a]}function X(e,t,a){let o=e.createShader(t);if(!o)throw new Error("metal-fx: gl.createShader returned null");if(e.shaderSource(o,a),e.compileShader(o),!e.getShaderParameter(o,e.COMPILE_STATUS)){let n=e.getShaderInfoLog(o);throw e.deleteShader(o),new Error(`metal-fx: shader compile failed: ${n??"(no info log)"}`)}return o}function Fe(e,t,a){let o=e.createProgram();if(!o)throw new Error("metal-fx: gl.createProgram returned null");if(e.attachShader(o,t),e.attachShader(o,a),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS)){let n=e.getProgramInfoLog(o);throw e.deleteProgram(o),new Error(`metal-fx: program link failed: ${n??"(no info log)"}`)}return o}function ee(){var e;if(B!==null)return B;if(typeof document>"u")return B=!1;try{let t=document.createElement("canvas").getContext("webgl2");B=!!t,(e=t?.getExtension("WEBGL_lose_context"))==null||e.loseContext()}catch{B=!1}return B}function Le(e){V=e}function Y(e){e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);let t=X(e,e.VERTEX_SHADER,Oe),a=X(e,e.FRAGMENT_SHADER,Ie),o=Fe(e,t,a);e.useProgram(o);let n=e.createBuffer();if(!n)throw new Error("metal-fx: gl.createBuffer returned null");e.bindBuffer(e.ARRAY_BUFFER,n),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),e.STATIC_DRAW);let s=e.getAttribLocation(o,"a_position");e.enableVertexAttribArray(s),e.vertexAttribPointer(s,2,e.FLOAT,!1,0,0);let c={};for(let u of Ne)c[u]=e.getUniformLocation(o,u);let m=e.createTexture();return m&&(e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,m),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([0,0,0,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),c.u_image&&e.uniform1i(c.u_image,0)),{program:o,buffer:n,uniforms:c,dummyTexture:m}}function te(){if(r)return r;let e=Math.min(Me,typeof window<"u"&&window.devicePixelRatio||1),t=Math.round(be*e),a=typeof OffscreenCanvas<"u",o,n;if(a)o=new OffscreenCanvas(t,t),n=o.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1});else{let l=document.createElement("canvas");l.width=t,l.height=t,n=l.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,preserveDrawingBuffer:!0}),o=l}if(!n)throw new Error("metal-fx: WebGL2 not supported");let{program:s,buffer:c,uniforms:m,dummyTexture:u}=Y(n),g=l=>{l.preventDefault(),r&&(r.contextLost=!0)},h=()=>{if(!r)return;let l=Y(r.gl);r.program=l.program,r.buffer=l.buffer,r.uniforms=l.uniforms,r.dummyTexture=l.dummyTexture,r.presetDirty=!0,r.contextLost=!1,V?.()};return o.addEventListener("webglcontextlost",g,!1),o.addEventListener("webglcontextrestored",h,!1),r={glCanvas:o,gl:n,program:s,buffer:c,uniforms:m,dummyTexture:u,preset:K.chromatic.modes.dark,presetDirty:!0,contextLost:!1,useOffscreen:a,frameBitmap:null,startMs:performance.now(),pausedMs:0,pausedAtMs:null,rafId:0,dpr:e,instances:new Set,frameCount:0,glowQueue:[],glowIdx:0,glowSkip:0,glowPixels:new Uint8Array(t*t*4),glowPixelsW:t,glowPixelsH:t},r}function ze(){if(!r)return;let e=performance.now();if(e-q<ve)return;q=e;let{gl:t,glCanvas:a}=r,o=a.width,n=a.height;(r.glowPixelsW!==o||r.glowPixelsH!==n)&&(r.glowPixelsW=o,r.glowPixelsH=n,r.glowPixels=new Uint8Array(o*n*4)),t.readPixels(0,0,o,n,t.RGBA,t.UNSIGNED_BYTE,r.glowPixels)}function oe(e=512){return{xy:new Float32Array(e*2),n:0}}function De(e,t,a,o,n,s,c=oe()){n=Math.max(0,Math.min(n,Math.min(a,o)/2));let m=4*(z+1)+Math.ceil(2*(a+o)/Q)+8;c.xy.length<m*2&&(c.xy=new Float32Array(m*2));let u=c.xy,g=0,h=(f,d)=>{s?(s(f,d,D),u[g*2]=D.x,u[g*2+1]=D.y):(u[g*2]=f,u[g*2+1]=d),g++},l=(f,d,v,y)=>{let S=Math.hypot(v-f,y-d),M=Math.max(1,Math.ceil(S/Q));for(let i=0;i<M;i++){let _=i/M;h(f+(v-f)*_,d+(y-d)*_)}},w=(f,d,v,y)=>{for(let S=0;S<=z;S++){let M=v+(y-v)*(S/z);h(f+n*Math.cos(M),d+n*Math.sin(M))}};return l(e+n,t,e+a-n,t),w(e+a-n,t+n,-Math.PI/2,0),l(e+a,t+n,e+a,t+o-n),w(e+a-n,t+o-n,0,Math.PI/2),l(e+a-n,t+o,e+n,t+o),w(e+n,t+o-n,Math.PI/2,Math.PI),l(e,t+o-n,e,t+n),w(e+n,t+n,Math.PI,1.5*Math.PI),c.n=g,c}function ne(e){let t=te(),a=e.hostCanvas.getContext("2d",{alpha:!0});if(!a)throw new Error("metal-fx: canvas 2D context unavailable");let o=e.scale??1,n={canvas:e.hostCanvas,ctx:a,cssWidth:e.cssWidth,cssHeight:e.cssHeight,cornerRadius:e.cornerRadius,kind:e.kind,ringCssPx:e.ringCssPx??(e.kind==="circle"?2:1)*o,shaderScale:e.shaderScale??(e.kind==="circle"?J:Z)*o,opacityMul:e.opacityMul??1,glowGain:e.glowGain??1,visible:!0,paused:e.paused??!1,everCopied:!1,frozen:null,dpr:typeof window<"u"&&window.devicePixelRatio||1,scale:o,onAfterFrame:e.onAfterFrame,onComposite:e.onComposite,onFirstCopy:e.onFirstCopy,mask:e.mask??null,deform:null,deformLayers:null,overscan:0,cursorLight:null,glowFast:!1,rawCanvas:null,wantRaw:!1,ringCanvas:null,wantRing:!1};return ie(n),t.instances.add(n),t.rafId===0&&t.pausedAtMs===null&&N(),n}function L(e,t){let a=!1;t.mask!==void 0&&(e.mask=t.mask),t.cssWidth!==void 0&&t.cssWidth!==e.cssWidth&&(e.cssWidth=t.cssWidth,a=!0),t.cssHeight!==void 0&&t.cssHeight!==e.cssHeight&&(e.cssHeight=t.cssHeight,a=!0),t.cornerRadius!==void 0&&(e.cornerRadius=t.cornerRadius),t.scale!==void 0&&(e.scale=t.scale),t.kind!==void 0&&t.kind!==e.kind&&(e.kind=t.kind,t.shaderScale===void 0&&(e.shaderScale=(t.kind==="circle"?J:Z)*e.scale),t.ringCssPx===void 0&&(e.ringCssPx=(t.kind==="circle"?2:1)*e.scale)),t.shaderScale!==void 0&&(e.shaderScale=t.shaderScale),t.ringCssPx!==void 0&&(e.ringCssPx=t.ringCssPx),t.opacityMul!==void 0&&(e.opacityMul=t.opacityMul),t.glowGain!==void 0&&(e.glowGain=t.glowGain),t.paused!==void 0&&t.paused!==e.paused&&(e.paused=t.paused,t.paused?se(e):e.frozen=null,!t.paused&&r&&r.rafId===0&&r.pausedAtMs===null&&!r.contextLost&&N()),a&&ie(e)}function ae(e){let t=Ve(e);t&&le(t)}function Ve(e){if(!r)return null;for(let t of r.instances)if(t.canvas===e)return t;return null}function re(e,t){let a=te();a.preset=$e??K[e].modes[t],a.presetDirty=!0}function ie(e){e.dpr=typeof window<"u"&&window.devicePixelRatio||1;let t=e.overscan,a=Math.max(1,Math.round((e.cssWidth+2*t)*e.dpr)),o=Math.max(1,Math.round((e.cssHeight+2*t)*e.dpr));e.canvas.width!==a&&(e.canvas.width=a),e.canvas.height!==o&&(e.canvas.height=o);let n=e.canvas.style;t>0?(n.left=`${-t}px`,n.top=`${-t}px`,n.width=`calc(100% + ${2*t}px)`,n.height=`calc(100% + ${2*t}px)`,n.borderRadius="0"):n.left!==""&&(n.left="",n.top="",n.width="100%",n.height="100%",n.borderRadius="")}function We(e){let{ctx:t,dpr:a,canvas:o}=e,n=e.ringCssPx*a,s=o.width,c=o.height,m=Math.max(0,(e.cornerRadius-e.ringCssPx)*a);t.save(),t.globalCompositeOperation="destination-out",t.fillStyle="#000",t.beginPath(),t.roundRect(n,n,s-2*n,c-2*n,m),t.fill(),t.restore()}function A(e,t,a,o,n,s,c,m){let{xy:u,n:g}=De(t,a,o,n,s,c,Ge);e.beginPath();for(let h=0;h<g;h++)h===0?e.moveTo(u[0]*m,u[1]*m):e.lineTo(u[h*2]*m,u[h*2+1]*m);e.closePath()}function se(e){if(!r)return null;let t=r.frameBitmap??r.glCanvas,a=r.glCanvas.width,o=r.glCanvas.height;if(a<1||o<1)return null;let n=e.frozen;n||(n=document.createElement("canvas"),e.frozen=n),(n.width!==a||n.height!==o)&&(n.width=a,n.height=o);let s=n.getContext("2d");return s?(s.clearRect(0,0,a,o),s.drawImage(t,0,0),n):(e.frozen=null,null)}function le(e){var t,a;if(!r)return;let o=(e.paused?e.frozen??se(e):null)??r.frameBitmap??r.glCanvas,n=e.dpr,s=e.canvas.width,c=e.canvas.height;if(s<1||c<1)return;let m=Math.max(1,Math.round(e.cssWidth*n)),u=Math.max(1,Math.round(e.cssHeight*n)),g=e.overscan*n,h=o.width,l=o.height,w=Pe*n,f=Ue*n,d=m*(h/w)/e.shaderScale,v=u*(l/f)/e.shaderScale;d>h&&(d=h),v>l&&(v=l);let y=Math.max(0,(h-d)/2),S=Math.max(0,(l-v)/2),M=e.opacityMul*r.preset.shaderOpacity,i=e.ctx;i.clearRect(0,0,s,c);let _=e.deform;if(e.mask){if(M<1&&(i.globalAlpha=M),i.drawImage(o,y,S,d,v,0,0,s,c),M<1&&(i.globalAlpha=1),e.wantRaw){let b=e.rawCanvas;b||(b=document.createElement("canvas"),e.rawCanvas=b),(b.width!==s||b.height!==c)&&(b.width=s,b.height=c);let C=b.getContext("2d");C&&(C.clearRect(0,0,s,c),C.drawImage(e.canvas,0,0))}i.save(),i.globalCompositeOperation="destination-in",i.fillStyle="#000",e.mask(i,s,c,n),i.restore(),i.globalCompositeOperation="source-over"}else if(!_)M<1&&(i.globalAlpha=M),i.drawImage(o,y,S,d,v,0,0,s,c),M<1&&(i.globalAlpha=1),We(e);else{let b=e.cssWidth,C=e.cssHeight,k=e.cornerRadius,R=e.ringCssPx,T=e.deformLayers;i.save(),i.translate(g,g);let me=m/d,fe=u/v,O=Math.min(h,d*(m+2*g)/m),I=Math.min(l,v*(u+2*g)/u),W=Math.max(0,(h-O)/2),G=Math.max(0,(l-I)/2),F=O*me,P=I*fe;if(M<1&&(i.globalAlpha=M),i.drawImage(o,W,G,O,I,m/2-F/2,u/2-P/2,F,P),M<1&&(i.globalAlpha=1),i.globalCompositeOperation="destination-in",A(i,0,0,b,C,k,_,n),i.fillStyle="#000",i.fill(),i.globalCompositeOperation="destination-out",A(i,R,R,b-2*R,C-2*R,Math.max(0,k-R),_,n),i.fill(),e.wantRing){let p=e.ringCanvas;p||(p=document.createElement("canvas"),e.ringCanvas=p),(p.width!==s||p.height!==c)&&(p.width=s,p.height=c);let x=p.getContext("2d");x&&(x.setTransform(1,0,0,1,0,0),x.globalCompositeOperation="source-over",x.clearRect(0,0,s,c),x.translate(g,g),M<1&&(x.globalAlpha=M),x.drawImage(o,W,G,O,I,m/2-F/2,u/2-P/2,F,P),x.globalAlpha=1,x.globalCompositeOperation="destination-out",A(x,R,R,b-2*R,C-2*R,Math.max(0,k-R),_,n),x.fillStyle="#000",x.fill(),x.globalCompositeOperation="source-over",x.setTransform(1,0,0,1,0,0))}if(T!=null&&T.hairline){let p=T.hairline;i.globalCompositeOperation="destination-over",A(i,p.inset,p.inset,b-2*p.inset,C-2*p.inset,Math.max(0,k-p.inset),_,n),i.lineWidth=p.width*n,i.strokeStyle=p.color,i.stroke()}if(T!=null&&T.fill&&(i.globalCompositeOperation="destination-over",A(i,0,0,b,C,k,_,n),i.fillStyle=T.fill,i.fill()),T!=null&&T.rim){let p=T.rim;i.globalCompositeOperation="source-over",i.save(),A(i,0,0,b,C,k,_,n),i.clip();let x=p.inset+p.width/2;A(i,x,x,b-2*x,C-2*x,Math.max(0,k-x),_,n),i.lineWidth=p.width*n,i.strokeStyle=p.color,i.stroke(),i.restore()}i.restore(),i.globalCompositeOperation="source-over"}if((t=e.onComposite)==null||t.call(e),e.onFirstCopy){let b=e.onFirstCopy;e.onFirstCopy=void 0,b()}(a=e.onAfterFrame)==null||a.call(e)}function He(){if(!r)return;let{gl:e,uniforms:t,preset:a,glCanvas:o,dpr:n}=r;t.u_resolution&&e.uniform2f(t.u_resolution,o.width,o.height),t.u_pixelRatio&&e.uniform1f(t.u_pixelRatio,n),t.u_colorBack&&e.uniform4fv(t.u_colorBack,H(a.colorBack)),t.u_colorTint&&e.uniform4fv(t.u_colorTint,H(a.colorTint)),t.u_repetition&&e.uniform1f(t.u_repetition,a.repetition),t.u_softness&&e.uniform1f(t.u_softness,a.softness),t.u_shiftRed&&e.uniform1f(t.u_shiftRed,a.shiftRed),t.u_shiftBlue&&e.uniform1f(t.u_shiftBlue,a.shiftBlue),t.u_distortion&&e.uniform1f(t.u_distortion,a.distortion),t.u_contour&&e.uniform1f(t.u_contour,a.contour),t.u_angle&&e.uniform1f(t.u_angle,a.angle),t.u_shape&&e.uniform1f(t.u_shape,a.shape),t.u_isImage&&e.uniform1i(t.u_isImage,0),t.u_imageAspectRatio&&e.uniform1f(t.u_imageAspectRatio,1),t.u_originX&&e.uniform1f(t.u_originX,a.originX),t.u_originY&&e.uniform1f(t.u_originY,a.originY),t.u_worldWidth&&e.uniform1f(t.u_worldWidth,a.worldWidth),t.u_worldHeight&&e.uniform1f(t.u_worldHeight,a.worldHeight),t.u_fit&&e.uniform1f(t.u_fit,a.fit),t.u_scale&&e.uniform1f(t.u_scale,a.scale),t.u_rotation&&e.uniform1f(t.u_rotation,a.rotation),t.u_offsetX&&e.uniform1f(t.u_offsetX,a.offsetX),t.u_offsetY&&e.uniform1f(t.u_offsetY,a.offsetY),r.presetDirty=!1}function Xe(e){if(!r)return;let{gl:t,uniforms:a,preset:o,glCanvas:n}=r,s=(e-r.startMs-r.pausedMs)/1e3*o.speed;t.viewport(0,0,n.width,n.height),t.clearColor(0,0,0,0),t.clear(t.COLOR_BUFFER_BIT),r.presetDirty&&He(),a.u_time&&t.uniform1f(a.u_time,s),t.drawArrays(t.TRIANGLES,0,6),r.frameCount++}function ce(e){var t;if(!r)return;if(r.contextLost){r.rafId=0;return}let a=!1;for(let o of r.instances)if(o.visible&&(!o.paused||!o.everCopied)){a=!0;break}if(!a){r.rafId=0;return}if(r.rafId=requestAnimationFrame(ce),e-j<xe){if(U)for(let o of r.glowQueue)o.glowFast&&o.visible&&!o.paused&&(o.glowFast=!!U(o,e));return}j=e,Xe(e),ze(),r.useOffscreen&&((t=r.frameBitmap)==null||t.close(),r.frameBitmap=r.glCanvas.transferToImageBitmap());for(let o of r.instances)o.visible&&(o.paused&&o.everCopied||(le(o),o.everCopied=!0));if(U&&r.glowQueue.length>0&&++r.glowSkip%we===0)for(let o of r.glowQueue)o.visible&&!o.paused&&(o.glowFast=!!U(o,e))}function N(){!r||r.rafId!==0||(r.rafId=requestAnimationFrame(ce))}function Ye(){r&&(r.rafId!==0&&cancelAnimationFrame(r.rafId),r.rafId=0)}var xe,ve,we,be,Me,ye,_e,E,Ce,Se,Re,K,Te,ke,Ae,Be,Ee,Oe,Ie,Pe,Ue,Z,J,r,B,V,Ne,q,z,Q,D,$e,U,Ge,j,qe,rt,Qe,it,st,lt,ct,ut,dt,je,ht,Ke,mt,ue=pe(()=>{xe=66,ve=1500,we=1,be=96,Me=2,ye=0,_e=1,E={colorBack:"#00000000",speed:1,repetition:1.5,softness:.05,shiftRed:.3,shiftBlue:.3,distortion:.1,contour:.4,angle:90,shape:ye,scale:1,rotation:0,offsetX:0,offsetY:0,originX:.5,originY:.5,worldWidth:0,worldHeight:0,fit:_e},Ce={name:"chromatic",modes:{dark:{...E,colorTint:"#88ccff2e",shiftRed:.75,shiftBlue:.75,repetition:2,softness:.09,shaderOpacity:1},light:{...E,colorTint:"#66b0ff99",shiftRed:.6,shiftBlue:.6,shaderOpacity:1}}},Se={name:"silver",modes:{dark:{...E,colorTint:"#ffffff66",shaderOpacity:.88},light:{...E,colorTint:"#ffffff40",shaderOpacity:1}}},Re={name:"gold",modes:{dark:{...E,colorTint:"#ffcc55cc",speed:.85,shaderOpacity:.92},light:{...E,colorTint:"#f7d488aa",shaderOpacity:1}}},K={chromatic:Ce,silver:Se,gold:Re},Te=`
#define TWO_PI 6.28318530718
#define PI 3.14159265358979323846
`,ke=`
vec2 rotate(vec2 uv, float th) {
  return mat2(cos(th), sin(th), -sin(th), cos(th)) * uv;
}
`,Ae=`
  color += 1. / 256. * (fract(sin(dot(.014 * gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453123) - .5);
`,Be=`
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
`,Ee=`#version 300 es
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

${Te}
${ke}
${Be}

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

  ${Ae}

  fragColor = vec4(color, opacity);
}
`,Oe=`#version 300 es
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
}`,Ie=Ee;Pe=140,Ue=40,Z=1.6,J=1.3,r=null,B=null;V=null;Ne=["u_resolution","u_time","u_pixelRatio","u_colorBack","u_colorTint","u_repetition","u_softness","u_shiftRed","u_shiftBlue","u_distortion","u_contour","u_angle","u_shape","u_isImage","u_image","u_originX","u_originY","u_worldWidth","u_worldHeight","u_fit","u_scale","u_rotation","u_offsetX","u_offsetY","u_imageAspectRatio"];q=0;z=14,Q=1.5,D={x:0,y:0};Le(()=>{r&&r.instances.size>0&&r.pausedAtMs===null&&N()});typeof document<"u"&&document.addEventListener("visibilitychange",()=>{!r||r.pausedAtMs!==null||r.contextLost||(document.hidden?Ye():r.instances.size>0&&N())});$e=null;U=null;Ge=oe();j=0;qe=Object.freeze({haloOpMul:2,extraIntensity:3.51,peakOp:.85,baseOp:.34,inset:1.5,extraOutward:1,wanderRange:15,wanderLerp:.0075,fadeRate:.00875,lumLo:.08,lumHi:.32,minDwellMs:1500,relocFadeMs:300,relocFadeOutMs:450,pointGain:2.5,haloHalfLen:7.8,extraHalfLen:9.13952/3,haloStrokeXl:26.4,haloStrokeLg:15.6,haloStrokeMd:7.2,haloStrokeSm:3,haloBlurXl:8.4,haloBlurLg:4.8,haloBlurMd:2.1,haloBlurSm:.9,haloOpXl:.385,haloOpLg:.595,haloOpMd:.7,haloOpSm:.7,extraStrokeOuter:4/3,extraStrokeCore:2/3,extraBlurOuter:2/3,extraBlurCore:1.35/3,extraFadeR:13/3,extraOpOuter:.85}),rt={...qe},Qe=Object.freeze({enabled:!0,reach:56,fadeMs:200,cursor:!0,cursorDistance:186,cursorStrength:3.35,cursorDiffuse:1.4,cursorFalloff:37,cursorDepth:.4,cursorEdge:0,cursorReach:11.5,cursorBlur:.5,cursorZoom:3,spill:!1,spillRadius:48,spillStrength:.55,spillOffset:.35,spillLumGain:.7,spillSaturation:1.3,spillInside:.5,spillBlur:0,catchLight:!1,catchFollow:.25,catchGain:1}),it={...Qe},st=Number.NaN,lt=Number.NaN,ct=120*(1e3/15),ut=1e3/15,dt=Object.freeze({offsetY:1,blur:.5,alpha:.9,color:"#ffffff"}),je=Object.freeze({enabled:!0,radius:11.5,strength:.57,penumbra:.55,falloff:.21,edgeFade:.7,softness:.24,repaintMs:36}),ht={...je},Ke=Object.freeze({enabled:!0,applyTo:"ring",strength:.74,fadeInMs:200,fadeOutMs:350,smoothMs:140,reach:36,blob:13,liquidBlob:10,maxDisp:9,gain:.6,pressGain:.55,pullGain:.49,press:5,liquid:7.5,liquidReach:8,liquidStiffness:53,liquidDamping:9,stiffness:260,damping:13,mass:1,follow:.32,mapRes:2,smooth:.25}),mt={...Ke}});var nt=ge(()=>{ue();var de={strength:.45,shaderScale:2.8},$=matchMedia("(prefers-reduced-motion: reduce)").matches,he=e=>{let t=e.closest(".view");return!!t&&!t.classList.contains("current")},Je=(e,t)=>{($||he(t))&&L(e,{paused:!0})};function et(e){let t=document.createElement("canvas");return t.className="metal-fx-canvas",t.setAttribute("aria-hidden","true"),e.append(t),t}var tt=e=>{let t=e.getBoundingClientRect();return{cssWidth:Math.max(1,Math.round(t.width)),cssHeight:Math.max(1,Math.round(t.height))}};function ot(e){let t=et(e),a=[],o="",n=()=>{let h=t.getBoundingClientRect(),l=getComputedStyle(e);o=`${l.fontWeight} ${l.fontSize} ${l.fontFamily}`,a=[];for(let w of e.childNodes){if(w.nodeType!==3||!w.data.trim())continue;let f=w.data.trim(),d=document.createRange(),v=w.data.indexOf(f);d.setStart(w,v),d.setEnd(w,v+f.length);let y=d.getBoundingClientRect();a.push({text:f,x:y.left-h.left,y:y.top-h.top,h:y.height})}return tt(t)},s=null,c=(h,l,w)=>{if(s&&s.width===h&&s.height===l)return s;s=document.createElement("canvas"),s.width=h,s.height=l;let f=s.getContext("2d");f.scale(w,w),f.font=o;for(let d of a){let v=f.measureText(d.text),y=v.fontBoundingBoxAscent,S=v.fontBoundingBoxDescent;f.fillText(d.text,d.x,d.y+(d.h-y-S)/2+y)}return s},m=n(),u=ne({hostCanvas:t,...m,cornerRadius:0,kind:"pill",shaderScale:de.shaderScale,opacityMul:de.strength,onFirstCopy:()=>Je(u,e),mask:(h,l,w,f)=>h.drawImage(c(l,w,f),0,0)}),g=()=>{s=null,L(u,n()),(u.frozen||!$)&&ae(t)};addEventListener("viewchange",()=>L(u,{paused:$||he(e)})),new ResizeObserver(g).observe(e),document.fonts.ready.then(g)}if(ee())try{re("chromatic","light"),document.querySelectorAll(".headline").forEach(ot)}catch(e){console.warn("Metal effect is off:",e),document.querySelectorAll(".metal-fx-canvas").forEach(t=>t.remove())}});nt();})();
