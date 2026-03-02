var te=Object.defineProperty;var ee=(i,t,e)=>t in i?te(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var o=(i,t,e)=>ee(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const ie="modulepreload",se=function(i){return"/lux-engine-demo/"+i},Et={},ne=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let a=function(u){return Promise.all(u.map(c=>Promise.resolve(c).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),d=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=a(e.map(u=>{if(u=se(u),u in Et)return;Et[u]=!0;const c=u.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${h}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":ie,c||(f.as="script"),f.crossOrigin="",f.href=u,d&&f.setAttribute("nonce",d),document.head.appendChild(f),c)return new Promise((_,m)=>{f.addEventListener("load",_),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return s.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})};function Wt(){return typeof navigator<"u"&&"gpu"in navigator}async function re(i={}){if(!Wt())throw new Error("WebGPU is not supported in this browser. Try Chrome 113+, Firefox 145+, or Safari 18.2+.");const t=await navigator.gpu.requestAdapter({powerPreference:i.powerPreference??"high-performance"});if(!t)throw new Error("No GPU adapter found. Your GPU may not support WebGPU.");const e=await t.requestDevice({requiredFeatures:i.requiredFeatures});e.lost.then(a=>{console.error(`GPU device lost: ${a.message}`),a.reason});const n=i.canvas??document.createElement("canvas"),s=n.getContext("webgpu");if(!s)throw new Error("Failed to get WebGPU context from canvas.");const r=navigator.gpu.getPreferredCanvasFormat();return s.configure({device:e,format:r,alphaMode:"premultiplied"}),{adapter:t,device:e,format:r,context:s,canvas:n,limits:e.limits}}var L,D=(L=class{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}clone(){return new L(this.x,this.y,this.z)}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}mul(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}scale(t){return this.x*=t,this.y*=t,this.z*=t,this}addScaled(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}cross(t){const e=this.x,n=this.y,s=this.z;return this.x=n*t.z-s*t.y,this.y=s*t.x-e*t.z,this.z=e*t.y-n*t.x,this}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.lengthSq())}distanceTo(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return Math.sqrt(e*e+n*n+s*s)}distanceToSq(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}normalize(){const t=this.length();return t>0&&this.scale(1/t),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}toArray(){return[this.x,this.y,this.z]}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}writeF32(t,e=0){t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z}},o(L,"ZERO",Object.freeze(new L(0,0,0))),o(L,"ONE",Object.freeze(new L(1,1,1))),o(L,"UP",Object.freeze(new L(0,1,0))),o(L,"RIGHT",Object.freeze(new L(1,0,0))),o(L,"FORWARD",Object.freeze(new L(0,0,-1))),L),oe=1e-6,ae=Math.PI/180,ut=class jt{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}identity(){return this.x=0,this.y=0,this.z=0,this.w=1,this}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}clone(){return new jt(this.x,this.y,this.z,this.w)}setAxisAngle(t,e){const n=e*.5,s=Math.sin(n);return this.x=t.x*s,this.y=t.y*s,this.z=t.z*s,this.w=Math.cos(n),this}setEuler(t,e,n){const s=t*.5,r=e*.5,a=n*.5,l=Math.sin(s),d=Math.cos(s),u=Math.sin(r),c=Math.cos(r),h=Math.sin(a),f=Math.cos(a);return this.x=l*c*f+d*u*h,this.y=d*u*f-l*c*h,this.z=d*c*h+l*u*f,this.w=d*c*f-l*u*h,this}multiply(t){const e=this.x,n=this.y,s=this.z,r=this.w;return this.x=r*t.x+e*t.w+n*t.z-s*t.y,this.y=r*t.y-e*t.z+n*t.w+s*t.x,this.z=r*t.z+e*t.y-n*t.x+s*t.w,this.w=r*t.w-e*t.x-n*t.y-s*t.z,this}normalize(){let t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w;return t>0&&(t=1/Math.sqrt(t),this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}slerp(t,e){let n=this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w,s=t.x,r=t.y,a=t.z,l=t.w;n<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let d,u;if(1-n>oe){const c=Math.acos(n),h=Math.sin(c);d=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h}else d=1-e,u=e;return this.x=d*this.x+u*s,this.y=d*this.y+u*r,this.z=d*this.z+u*a,this.w=d*this.w+u*l,this}invert(){const t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w,e=t>0?1/t:0;return this.x=-this.x*e,this.y=-this.y*e,this.z=-this.z*e,this.w=this.w*e,this}toArray(){return[this.x,this.y,this.z,this.w]}},I=class Yt{constructor(){o(this,"m");this.m=new Float32Array(16),this.m[0]=1,this.m[5]=1,this.m[10]=1,this.m[15]=1}identity(){return this.m.fill(0),this.m[0]=1,this.m[5]=1,this.m[10]=1,this.m[15]=1,this}copy(t){return this.m.set(t.m),this}clone(){const t=new Yt;return t.m.set(this.m),t}multiply(t){const e=this.m,n=t.m,s=new Float32Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++)s[r*4+a]=e[a]*n[r*4]+e[4+a]*n[r*4+1]+e[8+a]*n[r*4+2]+e[12+a]*n[r*4+3];return this.m.set(s),this}compose(t,e,n){const s=this.m,r=e.x,a=e.y,l=e.z,d=e.w,u=r+r,c=a+a,h=l+l,f=r*u,_=r*c,m=r*h,v=a*c,g=a*h,G=l*h,T=d*u,R=d*c,p=d*h;return s[0]=(1-(v+G))*n.x,s[1]=(_+p)*n.x,s[2]=(m-R)*n.x,s[3]=0,s[4]=(_-p)*n.y,s[5]=(1-(f+G))*n.y,s[6]=(g+T)*n.y,s[7]=0,s[8]=(m+R)*n.z,s[9]=(g-T)*n.z,s[10]=(1-(f+v))*n.z,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}perspective(t,e,n,s){const r=1/Math.tan(t*.5),a=this.m;return a.fill(0),a[0]=r/e,a[5]=r,a[10]=s/(n-s),a[11]=-1,a[14]=n*s/(n-s),this}orthographic(t,e,n,s,r,a){const l=this.m;l.fill(0);const d=1/(t-e),u=1/(n-s),c=1/(r-a);return l[0]=-2*d,l[5]=-2*u,l[10]=c,l[12]=(t+e)*d,l[13]=(s+n)*u,l[14]=r*c,l[15]=1,this}lookAt(t,e,n){let s=e.x-t.x,r=e.y-t.y,a=e.z-t.z,l=Math.sqrt(s*s+r*r+a*a);l>0&&(s/=l,r/=l,a/=l);let d=r*n.z-a*n.y,u=a*n.x-s*n.z,c=s*n.y-r*n.x;l=Math.sqrt(d*d+u*u+c*c),l>0&&(d/=l,u/=l,c/=l);const h=u*a-c*r,f=c*s-d*a,_=d*r-u*s,m=this.m;return m[0]=d,m[1]=h,m[2]=-s,m[3]=0,m[4]=u,m[5]=f,m[6]=-r,m[7]=0,m[8]=c,m[9]=_,m[10]=-a,m[11]=0,m[12]=-(d*t.x+u*t.y+c*t.z),m[13]=-(h*t.x+f*t.y+_*t.z),m[14]=s*t.x+r*t.y+a*t.z,m[15]=1,this}invert(){const t=this.m,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],d=t[6],u=t[7],c=t[8],h=t[9],f=t[10],_=t[11],m=t[12],v=t[13],g=t[14],G=t[15],T=e*l-n*a,R=e*d-s*a,p=e*u-r*a,B=n*d-s*l,M=n*u-r*l,S=s*u-r*d,E=c*v-h*m,C=c*g-f*m,V=c*G-_*m,q=h*g-f*v,X=h*G-_*v,W=f*G-_*g;let b=T*W-R*X+p*q+B*V-M*C+S*E;return Math.abs(b)<1e-10?!1:(b=1/b,t[0]=(l*W-d*X+u*q)*b,t[1]=(s*X-n*W-r*q)*b,t[2]=(v*S-g*M+G*B)*b,t[3]=(f*M-h*S-_*B)*b,t[4]=(d*V-a*W-u*C)*b,t[5]=(e*W-s*V+r*C)*b,t[6]=(g*p-m*S-G*R)*b,t[7]=(c*S-f*p+_*R)*b,t[8]=(a*X-l*V+u*E)*b,t[9]=(n*V-e*X-r*E)*b,t[10]=(m*M-v*p+G*T)*b,t[11]=(h*p-c*M-_*T)*b,t[12]=(l*C-a*q-d*E)*b,t[13]=(e*q-n*C+s*E)*b,t[14]=(v*R-m*B-g*T)*b,t[15]=(c*B-h*R+f*T)*b,!0)}translate(t,e,n){const s=this.m;return s[12]+=s[0]*t+s[4]*e+s[8]*n,s[13]+=s[1]*t+s[5]*e+s[9]*n,s[14]+=s[2]*t+s[6]*e+s[10]*n,s[15]+=s[3]*t+s[7]*e+s[11]*n,this}scale(t,e,n){const s=this.m;return s[0]*=t,s[1]*=t,s[2]*=t,s[3]*=t,s[4]*=e,s[5]*=e,s[6]*=e,s[7]*=e,s[8]*=n,s[9]*=n,s[10]*=n,s[11]*=n,this}rotateY(t){const e=Math.sin(t),n=Math.cos(t),s=this.m,r=s[0],a=s[1],l=s[2],d=s[3],u=s[8],c=s[9],h=s[10],f=s[11];return s[0]=r*n+u*e,s[1]=a*n+c*e,s[2]=l*n+h*e,s[3]=d*n+f*e,s[8]=u*n-r*e,s[9]=c*n-a*e,s[10]=h*n-l*e,s[11]=f*n-d*e,this}},kt=new I,ft=class{constructor(){o(this,"position",new D);o(this,"rotation",new ut);o(this,"scale",new D(1,1,1));o(this,"worldMatrix",new I);o(this,"parent",null);o(this,"children",[]);o(this,"_dirty",!0)}addChild(i){return i.parent&&i.parent.removeChild(i),i.parent=this,this.children.push(i),i.markDirty(),this}removeChild(i){const t=this.children.indexOf(i);return t>=0&&(this.children.splice(t,1),i.parent=null),this}markDirty(){if(!this._dirty){this._dirty=!0;for(const i of this.children)i.markDirty()}}updateWorldMatrix(){if(this._dirty){this.worldMatrix.compose(this.position,this.rotation,this.scale),this.parent&&(kt.copy(this.worldMatrix),this.worldMatrix.copy(this.parent.worldMatrix).multiply(kt)),this._dirty=!1;for(const i of this.children)i._dirty=!0,i.updateWorldMatrix()}}setPosition(i,t,e){return this.position.set(i,t,e),this.markDirty(),this}rotateY(i){const t=new ut().setAxisAngle({x:0,y:1,z:0},i);return this.rotation.multiply(t),this.markDirty(),this}},mt=class{constructor(){o(this,"color",[1,1,1,1])}},J=class extends mt{constructor(t){super();o(this,"type","unlit");t&&(this.color=t)}uniformFloats(){return 4}writeUniforms(t,e){t[e]=this.color[0],t[e+1]=this.color[1],t[e+2]=this.color[2],t[e+3]=this.color[3]}};function qt(i,t){const e=i.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return new Float32Array(e.getMappedRange()).set(t),e.unmap(),e}function $t(i,t){const e=i.createBuffer({size:t.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return t instanceof Uint16Array?new Uint16Array(e.getMappedRange()).set(t):new Uint32Array(e.getMappedRange()).set(t),e.unmap(),e}function O(i,t){const e=Math.ceil(t/16)*16;return i.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}function H(i,t,e,n=0){i.queue.writeBuffer(t,n,e.buffer,e.byteOffset,e.byteLength)}var St=class extends ft{constructor(t,e,n){super();o(this,"geometry");o(this,"material");o(this,"maxCount");o(this,"_count");o(this,"_matrices");o(this,"_positions");o(this,"_rotations");o(this,"_scales");o(this,"_matrixDirty",!0);o(this,"_vertexBuffer",null);o(this,"_indexBuffer",null);o(this,"_indexFormat",null);o(this,"_instanceBuffer",null);o(this,"_uniformBuffer",null);o(this,"_materialBuffer",null);o(this,"_bindGroup",null);o(this,"_shadowBuffer",null);o(this,"gpuReady",!1);o(this,"_localMin",new D);o(this,"_localMax",new D);o(this,"_boundsComputed",!1);this.geometry=t,this.material=e instanceof mt?e:new J(e.color),this.maxCount=n,this._count=n,this._matrices=new Float32Array(n*16),this._positions=[],this._rotations=[],this._scales=[];for(let s=0;s<n;s++)this._positions.push(new D),this._rotations.push(new ut),this._scales.push(new D(1,1,1));for(let s=0;s<n;s++)this._matrices[s*16]=1,this._matrices[s*16+5]=1,this._matrices[s*16+10]=1,this._matrices[s*16+15]=1}get count(){return this._count}set count(t){this._count=Math.min(t,this.maxCount)}get vertexCount(){return this.geometry.vertices.length/6}get indexCount(){var t;return((t=this.geometry.indices)==null?void 0:t.length)??0}_checkIndex(t){if(t<0||t>=this.maxCount)throw new RangeError(`Instance index ${t} out of range [0, ${this.maxCount})`)}setPositionAt(t,e,n,s){this._checkIndex(t),this._positions[t].set(e,n,s),this._matrixDirty=!0}setRotationAt(t,e){this._checkIndex(t),this._rotations[t].copy(e),this._matrixDirty=!0}setScaleAt(t,e){this._checkIndex(t),this._scales[t].set(e,e,e),this._matrixDirty=!0}setMatrixAt(t,e){this._checkIndex(t),this._matrices.set(e.m,t*16)}getPositionAt(t){return this._checkIndex(t),this._positions[t]}updateMatrices(){if(!this._matrixDirty)return;const t=new I;for(let e=0;e<this._count;e++)t.compose(this._positions[e],this._rotations[e],this._scales[e]),this._matrices.set(t.m,e*16);this._matrixDirty=!1}markDirty(){this._matrixDirty=!0}get matrixData(){return this.updateMatrices(),this._matrices}upload(t){this.gpuReady||(this._vertexBuffer=qt(t,this.geometry.vertices),this.geometry.indices&&(this._indexBuffer=$t(t,this.geometry.indices),this._indexFormat=this.geometry.indices instanceof Uint32Array?"uint32":"uint16"),this.gpuReady=!0)}computeBounds(){if(this._boundsComputed)return;const t=this.geometry.vertices;let e=1/0,n=1/0,s=1/0,r=-1/0,a=-1/0,l=-1/0;for(let d=0;d<t.length;d+=6){const u=t[d],c=t[d+1],h=t[d+2];u<e&&(e=u),u>r&&(r=u),c<n&&(n=c),c>a&&(a=c),h<s&&(s=h),h>l&&(l=h)}this._localMin.set(e,n,s),this._localMax.set(r,a,l),this._boundsComputed=!0}destroy(){var t,e,n,s,r,a;(t=this._vertexBuffer)==null||t.destroy(),(e=this._indexBuffer)==null||e.destroy(),(n=this._instanceBuffer)==null||n.destroy(),(s=this._uniformBuffer)==null||s.destroy(),(r=this._materialBuffer)==null||r.destroy(),(a=this._shadowBuffer)==null||a.destroy(),this._vertexBuffer=null,this._indexBuffer=null,this._instanceBuffer=null,this._uniformBuffer=null,this._materialBuffer=null,this._bindGroup=null,this._shadowBuffer=null,this.gpuReady=!1}},pt=class extends ft{constructor(t){super();o(this,"lightType");o(this,"color",[1,1,1]);o(this,"intensity",1);this.lightType=t}},Gt=class extends pt{constructor(){super("directional");o(this,"direction",new D(-.5,-1,-.3))}},at=class extends pt{constructor(){super("point");o(this,"range",10)}},le=class extends pt{constructor(){super("ambient"),this.intensity=.1}},Zt=8,xt=16+Zt*48;function he(i,t){t.fill(0);const e=Math.min(i.length,Zt);t[0]=e;for(let n=0;n<e;n++){const s=i[n],r=4+n*12;s instanceof Gt?(t[r]=s.direction.x,t[r+1]=s.direction.y,t[r+2]=s.direction.z,t[r+3]=0):s instanceof at?(t[r]=s.position.x,t[r+1]=s.position.y,t[r+2]=s.position.z,t[r+3]=1):t[r+3]=2,t[r+4]=s.color[0],t[r+5]=s.color[1],t[r+6]=s.color[2],t[r+7]=s.intensity,s instanceof at&&(t[r+8]=s.range)}}var lt=class extends mt{constructor(t){super();o(this,"type","standard");o(this,"metallic",0);o(this,"roughness",.5);o(this,"emissive",[0,0,0]);o(this,"emissiveIntensity",0);o(this,"albedoMap",null);t!=null&&t.color&&(this.color=t.color),(t==null?void 0:t.metallic)!==void 0&&(this.metallic=t.metallic),(t==null?void 0:t.roughness)!==void 0&&(this.roughness=t.roughness)}uniformFloats(){return 12}writeUniforms(t,e){t[e]=this.color[0],t[e+1]=this.color[1],t[e+2]=this.color[2],t[e+3]=this.color[3],t[e+4]=this.metallic,t[e+5]=this.roughness,t[e+6]=this.emissive[0],t[e+7]=this.emissive[1],t[e+8]=this.emissive[2],t[e+9]=this.emissiveIntensity,t[e+10]=0,t[e+11]=0}},Ut=new Map;function Z(i,t,e){const n=e??t,s=Ut.get(n);if(s)return s;const r=i.createShaderModule({code:t,label:e});return Ut.set(n,r),r}var _t={arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]},ce=`
struct Uniforms {
  mvp: mat4x4<f32>,
  color: vec4<f32>,
}

@group(0) @binding(0) var<uniform> u: Uniforms;

struct VertexInput {
  @location(0) position: vec3<f32>,
  @location(1) normal: vec3<f32>,
}

struct VertexOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) normal: vec3<f32>,
}

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
  var output: VertexOutput;
  output.position = u.mvp * vec4<f32>(input.position, 1.0);
  output.normal = input.normal;
  return output;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4<f32> {
  let light_dir = normalize(vec3<f32>(0.5, 1.0, 0.3));
  let ndotl = dot(normalize(input.normal), light_dir) * 0.5 + 0.5;
  return vec4<f32>(u.color.rgb * ndotl, u.color.a);
}
`,ue=`
const PI: f32 = 3.14159265359;
const MAX_LIGHTS: u32 = 8u;

struct VertexUniforms {
  mvp: mat4x4<f32>,
  model: mat4x4<f32>,
  normalMatrix: mat4x4<f32>,  // inverse-transpose of model (use mat3 portion)
}

struct MaterialUniforms {
  color: vec4<f32>,
  metallic: f32,
  roughness: f32,
  emissive_r: f32,
  emissive_g: f32,
  emissive_b: f32,
  emissiveIntensity: f32,
  _pad0: f32,
  _pad1: f32,
}

struct LightData {
  positionAndType: vec4<f32>,    // xyz=pos/dir, w=type (0=dir,1=point,2=ambient)
  colorAndIntensity: vec4<f32>,  // rgb=color, a=intensity
  params: vec4<f32>,             // x=range
}

struct LightUniforms {
  cameraPos: vec4<f32>,
  lightCount: vec4<f32>,  // x = count
  lights: array<LightData, MAX_LIGHTS>,
}

@group(0) @binding(0) var<uniform> vertex_u: VertexUniforms;
@group(0) @binding(1) var<uniform> material_u: MaterialUniforms;
@group(1) @binding(0) var<uniform> light_u: LightUniforms;

struct VertexInput {
  @location(0) position: vec3<f32>,
  @location(1) normal: vec3<f32>,
}

struct VertexOutput {
  @builtin(position) clipPosition: vec4<f32>,
  @location(0) worldPos: vec3<f32>,
  @location(1) worldNormal: vec3<f32>,
}

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
  var out: VertexOutput;
  let worldPos4 = vertex_u.model * vec4<f32>(input.position, 1.0);
  out.worldPos = worldPos4.xyz;
  out.clipPosition = vertex_u.mvp * vec4<f32>(input.position, 1.0);
  out.worldNormal = (vertex_u.normalMatrix * vec4<f32>(input.normal, 0.0)).xyz;
  return out;
}

// ── PBR functions ──

fn distributionGGX(NdotH: f32, roughness: f32) -> f32 {
  let a = roughness * roughness;
  let a2 = a * a;
  let d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d);
}

fn geometrySchlickGGX(NdotV: f32, roughness: f32) -> f32 {
  let r = roughness + 1.0;
  let k = (r * r) / 8.0;
  return NdotV / (NdotV * (1.0 - k) + k);
}

fn geometrySmith(NdotV: f32, NdotL: f32, roughness: f32) -> f32 {
  return geometrySchlickGGX(NdotV, roughness) * geometrySchlickGGX(NdotL, roughness);
}

fn fresnelSchlick(cosTheta: f32, F0: vec3<f32>) -> vec3<f32> {
  return F0 + (1.0 - F0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4<f32> {
  let albedo = material_u.color.rgb;
  let alpha = material_u.color.a;
  let metallic = material_u.metallic;
  let roughness = max(material_u.roughness, 0.04); // prevent div-by-zero

  let N = normalize(input.worldNormal);
  let V = normalize(light_u.cameraPos.xyz - input.worldPos);
  let NdotV = max(dot(N, V), 0.0);

  // Fresnel reflectance at normal incidence
  let F0 = mix(vec3<f32>(0.04), albedo, metallic);

  var Lo = vec3<f32>(0.0);
  var ambientAccum = vec3<f32>(0.0);

  let count = u32(light_u.lightCount.x);

  for (var i = 0u; i < count; i++) {
    let light = light_u.lights[i];
    let lightType = u32(light.positionAndType.w);
    let lightColor = light.colorAndIntensity.rgb * light.colorAndIntensity.a;

    if (lightType == 2u) {
      // Ambient
      ambientAccum += lightColor;
      continue;
    }

    var L: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (lightType == 0u) {
      // Directional
      L = normalize(-light.positionAndType.xyz);
    } else {
      // Point
      let toLight = light.positionAndType.xyz - input.worldPos;
      let dist = length(toLight);
      L = toLight / dist;
      let range = light.params.x;
      attenuation = max(1.0 - (dist * dist) / (range * range), 0.0);
      attenuation *= attenuation;
    }

    let H = normalize(V + L);
    let NdotL = max(dot(N, L), 0.0);
    let NdotH = max(dot(N, H), 0.0);
    let HdotV = max(dot(H, V), 0.0);

    // Cook-Torrance BRDF
    let D = distributionGGX(NdotH, roughness);
    let G = geometrySmith(NdotV, NdotL, roughness);
    let F = fresnelSchlick(HdotV, F0);

    let numerator = D * G * F;
    let denominator = 4.0 * NdotV * NdotL + 0.0001;
    let specular = numerator / denominator;

    let kD = (vec3<f32>(1.0) - F) * (1.0 - metallic);

    Lo += (kD * albedo / PI + specular) * lightColor * NdotL * attenuation;
  }

  // Ambient contribution
  let ambient = ambientAccum * albedo * (1.0 - metallic * 0.5);

  // Emissive
  let emissive = vec3<f32>(material_u.emissive_r, material_u.emissive_g, material_u.emissive_b)
                 * material_u.emissiveIntensity;

  var color = ambient + Lo + emissive;

  // Tone mapping (Reinhard)
  color = color / (color + vec3<f32>(1.0));

  // Gamma correction
  color = pow(color, vec3<f32>(1.0 / 2.2));

  return vec4<f32>(color, alpha);
}
`,de=`
struct FrameUniforms {
  viewProj: mat4x4<f32>,
  color: vec4<f32>,
}

struct InstanceData {
  models: array<mat4x4<f32>>,
}

@group(0) @binding(0) var<uniform> frame: FrameUniforms;
@group(0) @binding(1) var<storage, read> instances: InstanceData;

struct VertexInput {
  @location(0) position: vec3<f32>,
  @location(1) normal: vec3<f32>,
}

struct VertexOutput {
  @builtin(position) position: vec4<f32>,
  @location(0) normal: vec3<f32>,
}

@vertex
fn vs_main(input: VertexInput, @builtin(instance_index) iid: u32) -> VertexOutput {
  let model = instances.models[iid];
  let worldPos = model * vec4<f32>(input.position, 1.0);
  var out: VertexOutput;
  out.position = frame.viewProj * worldPos;
  out.normal = (model * vec4<f32>(input.normal, 0.0)).xyz;
  return out;
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4<f32> {
  let light_dir = normalize(vec3<f32>(0.5, 1.0, 0.3));
  let ndotl = dot(normalize(input.normal), light_dir) * 0.5 + 0.5;
  return vec4<f32>(frame.color.rgb * ndotl, frame.color.a);
}
`,fe=`
const PI: f32 = 3.14159265359;
const MAX_LIGHTS: u32 = 8u;

struct FrameUniforms {
  viewProj: mat4x4<f32>,
}

struct MaterialUniforms {
  color: vec4<f32>,
  metallic: f32,
  roughness: f32,
  emissive_r: f32,
  emissive_g: f32,
  emissive_b: f32,
  emissiveIntensity: f32,
  _pad0: f32,
  _pad1: f32,
}

struct InstanceData {
  models: array<mat4x4<f32>>,
}

struct LightData {
  positionAndType: vec4<f32>,
  colorAndIntensity: vec4<f32>,
  params: vec4<f32>,
}

struct LightUniforms {
  cameraPos: vec4<f32>,
  lightCount: vec4<f32>,
  lights: array<LightData, MAX_LIGHTS>,
}

@group(0) @binding(0) var<uniform> frame: FrameUniforms;
@group(0) @binding(1) var<uniform> material_u: MaterialUniforms;
@group(0) @binding(2) var<storage, read> instances: InstanceData;
@group(1) @binding(0) var<uniform> light_u: LightUniforms;

struct VertexInput {
  @location(0) position: vec3<f32>,
  @location(1) normal: vec3<f32>,
}

struct VertexOutput {
  @builtin(position) clipPosition: vec4<f32>,
  @location(0) worldPos: vec3<f32>,
  @location(1) worldNormal: vec3<f32>,
}

@vertex
fn vs_main(input: VertexInput, @builtin(instance_index) iid: u32) -> VertexOutput {
  let model = instances.models[iid];
  let worldPos4 = model * vec4<f32>(input.position, 1.0);
  var out: VertexOutput;
  out.worldPos = worldPos4.xyz;
  out.clipPosition = frame.viewProj * worldPos4;
  // For uniform scale, model matrix works for normals
  out.worldNormal = (model * vec4<f32>(input.normal, 0.0)).xyz;
  return out;
}

fn distributionGGX(NdotH: f32, roughness: f32) -> f32 {
  let a = roughness * roughness;
  let a2 = a * a;
  let d = NdotH * NdotH * (a2 - 1.0) + 1.0;
  return a2 / (PI * d * d);
}

fn geometrySchlickGGX(NdotV: f32, roughness: f32) -> f32 {
  let r = roughness + 1.0;
  let k = (r * r) / 8.0;
  return NdotV / (NdotV * (1.0 - k) + k);
}

fn geometrySmith(NdotV: f32, NdotL: f32, roughness: f32) -> f32 {
  return geometrySchlickGGX(NdotV, roughness) * geometrySchlickGGX(NdotL, roughness);
}

fn fresnelSchlick(cosTheta: f32, F0: vec3<f32>) -> vec3<f32> {
  return F0 + (1.0 - F0) * pow(clamp(1.0 - cosTheta, 0.0, 1.0), 5.0);
}

@fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4<f32> {
  let albedo = material_u.color.rgb;
  let alpha = material_u.color.a;
  let metallic = material_u.metallic;
  let roughness = max(material_u.roughness, 0.04);

  let N = normalize(input.worldNormal);
  let V = normalize(light_u.cameraPos.xyz - input.worldPos);
  let NdotV = max(dot(N, V), 0.0);
  let F0 = mix(vec3<f32>(0.04), albedo, metallic);

  var Lo = vec3<f32>(0.0);
  var ambientAccum = vec3<f32>(0.0);
  let count = u32(light_u.lightCount.x);

  for (var i = 0u; i < count; i++) {
    let light = light_u.lights[i];
    let lightType = u32(light.positionAndType.w);
    let lightColor = light.colorAndIntensity.rgb * light.colorAndIntensity.a;

    if (lightType == 2u) { ambientAccum += lightColor; continue; }

    var L: vec3<f32>;
    var attenuation: f32 = 1.0;

    if (lightType == 0u) {
      L = normalize(-light.positionAndType.xyz);
    } else {
      let toLight = light.positionAndType.xyz - input.worldPos;
      let dist = length(toLight);
      L = toLight / dist;
      let range = light.params.x;
      attenuation = max(1.0 - (dist * dist) / (range * range), 0.0);
      attenuation *= attenuation;
    }

    let H = normalize(V + L);
    let NdotL = max(dot(N, L), 0.0);
    let NdotH = max(dot(N, H), 0.0);
    let HdotV = max(dot(H, V), 0.0);

    let D = distributionGGX(NdotH, roughness);
    let G = geometrySmith(NdotV, NdotL, roughness);
    let F = fresnelSchlick(HdotV, F0);
    let specular = (D * G * F) / (4.0 * NdotV * NdotL + 0.0001);
    let kD = (vec3<f32>(1.0) - F) * (1.0 - metallic);

    Lo += (kD * albedo / PI + specular) * lightColor * NdotL * attenuation;
  }

  let ambient = ambientAccum * albedo * (1.0 - metallic * 0.5);
  let emissive = vec3<f32>(material_u.emissive_r, material_u.emissive_g, material_u.emissive_b)
                 * material_u.emissiveIntensity;
  var color = ambient + Lo + emissive;
  color = color / (color + vec3<f32>(1.0));
  color = pow(color, vec3<f32>(1.0 / 2.2));
  return vec4<f32>(color, alpha);
}
`,me=`
struct Uniforms {
  lightVP: mat4x4<f32>,
}

struct InstanceData {
  models: array<mat4x4<f32>>,
}

@group(0) @binding(0) var<uniform> u: Uniforms;
@group(0) @binding(1) var<storage, read> instances: InstanceData;

@vertex
fn vs_main(
  @location(0) position: vec3<f32>,
  @location(1) _normal: vec3<f32>,
  @builtin(instance_index) iid: u32,
) -> @builtin(position) vec4<f32> {
  return u.lightVP * instances.models[iid] * vec4<f32>(position, 1.0);
}
`,pe=`
struct Uniforms {
  lightMVP: mat4x4<f32>,
}

@group(0) @binding(0) var<uniform> u: Uniforms;

@vertex
fn vs_main(@location(0) position: vec3<f32>, @location(1) _normal: vec3<f32>) -> @builtin(position) vec4<f32> {
  return u.lightMVP * vec4<f32>(position, 1.0);
}
`,ge=class{constructor(){o(this,"planes",Array.from({length:6},()=>({nx:0,ny:0,nz:0,d:0})))}update(i){const t=i.m;this.setPlane(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),this.setPlane(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),this.setPlane(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),this.setPlane(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),this.setPlane(4,t[2],t[6],t[10],t[14]),this.setPlane(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14])}setPlane(i,t,e,n,s){const r=Math.sqrt(t*t+e*e+n*n),a=this.planes[i];r>0?(a.nx=t/r,a.ny=e/r,a.nz=n/r,a.d=s/r):(a.nx=0,a.ny=0,a.nz=0,a.d=0)}containsAABB(i,t,e,n,s,r){for(let a=0;a<6;a++){const l=this.planes[a],d=l.nx>=0?n:i,u=l.ny>=0?s:t,c=l.nz>=0?r:e;if(l.nx*d+l.ny*u+l.nz*c+l.d<0)return!1}return!0}containsSphere(i,t,e,n){for(let s=0;s<6;s++){const r=this.planes[s];if(r.nx*i+r.ny*t+r.nz*e+r.d<-n)return!1}return!0}},ye=class{constructor(i,t={}){o(this,"gpu");o(this,"depthTexture",null);o(this,"depthView",null);o(this,"lastWidth",0);o(this,"lastHeight",0);o(this,"clearColor");o(this,"unlitPipeline",null);o(this,"unlitBGL",null);o(this,"standardPipeline",null);o(this,"standardObjBGL",null);o(this,"standardLightBGL",null);o(this,"instancedUnlitPipeline",null);o(this,"instancedUnlitBGL",null);o(this,"instancedStandardPipeline",null);o(this,"instancedStandardObjBGL",null);o(this,"instancedShadowPipeline",null);o(this,"instancedShadowBGL",null);o(this,"shadowMapSize");o(this,"shadowPipeline",null);o(this,"shadowBGL",null);o(this,"shadowTexture",null);o(this,"shadowView",null);o(this,"shadowSampler",null);o(this,"lightBuffer",null);o(this,"lightBindGroup",null);o(this,"_frustum",new ge);o(this,"_vpMatrix",new I);o(this,"_mvp",new I);o(this,"_view",new I);o(this,"_model",new I);o(this,"_normalMat",new I);o(this,"_lightVP",new I);o(this,"_lightMVP",new I);o(this,"_lightData",new Float32Array(8+xt/4));o(this,"_unlitData",new Float32Array(20));o(this,"_vertData",new Float32Array(48));o(this,"_matData",new Float32Array(12));o(this,"_instUnlitData",new Float32Array(20));o(this,"_instMatData",new Float32Array(12));o(this,"_packedLights",new Float32Array(xt/4));o(this,"_lightDir2",new D);o(this,"_lightPos2",new D);o(this,"_lightViewMat",new I);o(this,"_lightProjMat",new I);o(this,"_meshList",[]);o(this,"_instancedList",[]);this.gpu=i,this.clearColor=t.clearColor??[.1,.1,.12,1],this.shadowMapSize=t.shadowMapSize??1024,this.initPipelines()}initPipelines(){const{device:i,format:t}=this.gpu;this.unlitBGL=i.createBindGroupLayout({label:"unlit-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});const e=Z(i,ce,"lux-engine-unlit");this.unlitPipeline=this.buildPipeline("unlit",e,[this.unlitBGL],t),this.standardObjBGL=i.createBindGroupLayout({label:"standard-obj-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),this.standardLightBGL=i.createBindGroupLayout({label:"standard-light-bgl",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});const n=Z(i,ue,"lux-engine-standard");this.standardPipeline=this.buildPipeline("standard",n,[this.standardObjBGL,this.standardLightBGL],t),this.shadowBGL=i.createBindGroupLayout({label:"shadow-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]});const s=Z(i,pe,"lux-engine-shadow");this.shadowPipeline=this.buildShadowPipeline(s),this.shadowTexture=i.createTexture({size:{width:this.shadowMapSize,height:this.shadowMapSize},format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.shadowView=this.shadowTexture.createView(),this.shadowSampler=i.createSampler({compare:"less",magFilter:"linear",minFilter:"linear"}),this.instancedUnlitBGL=i.createBindGroupLayout({label:"inst-unlit-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const r=Z(i,de,"lux-engine-inst-unlit");this.instancedUnlitPipeline=this.buildPipeline("inst-unlit",r,[this.instancedUnlitBGL],t),this.instancedStandardObjBGL=i.createBindGroupLayout({label:"inst-standard-obj-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const a=Z(i,fe,"lux-engine-inst-standard");this.instancedStandardPipeline=this.buildPipeline("inst-standard",a,[this.instancedStandardObjBGL,this.standardLightBGL],t),this.instancedShadowBGL=i.createBindGroupLayout({label:"inst-shadow-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const l=Z(i,me,"lux-engine-inst-shadow");this.instancedShadowPipeline=this.buildInstShadowPipeline(l);const d=(8+xt/4)*4;this.lightBuffer=O(i,d)}buildInstShadowPipeline(i){const t=this.gpu.device.createPipelineLayout({bindGroupLayouts:[this.instancedShadowBGL]});return this.gpu.device.createRenderPipeline({label:"inst-shadow-depth",layout:t,vertex:{module:i,entryPoint:"vs_main",buffers:[_t]},primitive:{topology:"triangle-list",cullMode:"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:1.5}})}buildPipeline(i,t,e,n){const s=this.gpu.device.createPipelineLayout({bindGroupLayouts:e});return this.gpu.device.createRenderPipeline({label:i,layout:s,vertex:{module:t,entryPoint:"vs_main",buffers:[_t]},fragment:{module:t,entryPoint:"fs_main",targets:[{format:n}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"}})}buildShadowPipeline(i){const t=this.gpu.device.createPipelineLayout({bindGroupLayouts:[this.shadowBGL]});return this.gpu.device.createRenderPipeline({label:"shadow-depth",layout:t,vertex:{module:i,entryPoint:"vs_main",buffers:[_t]},primitive:{topology:"triangle-list",cullMode:"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:1.5}})}ensureDepthTexture(i,t){var e;i===this.lastWidth&&t===this.lastHeight&&this.depthTexture||((e=this.depthTexture)==null||e.destroy(),this.depthTexture=this.gpu.device.createTexture({size:{width:i,height:t},format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT}),this.depthView=this.depthTexture.createView(),this.lastWidth=i,this.lastHeight=t)}render(i,t,e){const{device:n,context:s,canvas:r}=this.gpu,a=(e==null?void 0:e.width)??r.width,l=(e==null?void 0:e.height)??r.height;if(a===0||l===0)return;e||this.ensureDepthTexture(a,l),t.updateProjection(a/l),this._view.copy(t.viewMatrix);const d=i.collectLights();this._meshList.length=0;for(const g of i.meshes())this._meshList.push(g);this._instancedList.length=0;for(const g of i.instancedMeshes())this._instancedList.push(g);const u=this._meshList,c=this._instancedList;this.uploadLightData(d,t),this._vpMatrix.copy(t.projectionMatrix).multiply(this._view),this._frustum.update(this._vpMatrix);const h=d.find(g=>g instanceof Gt);h&&this.shadowPass(u,c,h,t);const f=(e==null?void 0:e.colorView)??s.getCurrentTexture().createView(),_=(e==null?void 0:e.depthView)??this.depthView,m=n.createCommandEncoder({label:"lux-engine-frame"}),v=m.beginRenderPass({colorAttachments:[{view:f,clearValue:{r:this.clearColor[0],g:this.clearColor[1],b:this.clearColor[2],a:this.clearColor[3]},loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:_,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const g of u)g.gpuReady||g.upload(n),!this.isMeshCulled(g)&&(g.material instanceof lt?this.drawStandard(v,g,t):this.drawUnlit(v,g,t));for(const g of c)g.gpuReady||g.upload(n),g.count!==0&&(g.material instanceof lt?this.drawInstancedStandard(v,g,t):this.drawInstancedUnlit(v,g,t));v.end(),n.queue.submit([m.finish()])}uploadLightData(i,t){const e=this._lightData;e.fill(0),e[0]=t.position.x,e[1]=t.position.y,e[2]=t.position.z,e[3]=0,e[4]=Math.min(i.length,8);const n=this._packedLights;n.fill(0),he(i,n);for(let s=0;s<n.length;s++)s<4||(e[4+s]=n[s]);H(this.gpu.device,this.lightBuffer,e),this.lightBindGroup=this.gpu.device.createBindGroup({layout:this.standardLightBGL,entries:[{binding:0,resource:{buffer:this.lightBuffer}}]})}shadowPass(i,t,e,n){const{device:s}=this.gpu,r=this._lightDir2.copy(e.direction).normalize(),a=this._lightPos2.copy(n.target).addScaled(r,-30);this._lightVP.identity();const l=this._lightViewMat.lookAt(a,n.target,D.UP),d=this._lightProjMat.orthographic(-15,15,-15,15,.1,60);this._lightVP.copy(d).multiply(l);const u=s.createCommandEncoder({label:"shadow-pass"}),c=u.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.shadowView,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});c.setPipeline(this.shadowPipeline);for(const h of i)h.gpuReady||h.upload(s),this._lightMVP.copy(this._lightVP).multiply(h.worldMatrix),h._shadowBuffer||(h._shadowBuffer=O(s,64)),H(s,h._shadowBuffer,this._lightMVP.m),h._shadowBindGroup||(h._shadowBindGroup=s.createBindGroup({layout:this.shadowBGL,entries:[{binding:0,resource:{buffer:h._shadowBuffer}}]})),c.setBindGroup(0,h._shadowBindGroup),c.setVertexBuffer(0,h._vertexBuffer),h._indexBuffer?(c.setIndexBuffer(h._indexBuffer,h._indexFormat),c.drawIndexed(h.indexCount)):c.draw(h.vertexCount);if(t.length>0){c.setPipeline(this.instancedShadowPipeline);for(const h of t){if(h.gpuReady||h.upload(s),h.count===0)continue;this.uploadInstanceBuffer(h),h._shadowBuffer||(h._shadowBuffer=O(s,64)),H(s,h._shadowBuffer,this._lightVP.m);const f=s.createBindGroup({layout:this.instancedShadowBGL,entries:[{binding:0,resource:{buffer:h._shadowBuffer}},{binding:1,resource:{buffer:h._instanceBuffer}}]});c.setBindGroup(0,f),c.setVertexBuffer(0,h._vertexBuffer),h._indexBuffer?(c.setIndexBuffer(h._indexBuffer,h._indexFormat),c.drawIndexed(h.indexCount,h.count)):c.draw(h.vertexCount,h.count)}}c.end(),s.queue.submit([u.finish()])}drawUnlit(i,t,e){const{device:n}=this.gpu;this._mvp.copy(e.projectionMatrix).multiply(this._view).multiply(t.worldMatrix);const s=this._unlitData;s.set(this._mvp.m,0);const r=t.material.color;s[16]=r[0],s[17]=r[1],s[18]=r[2],s[19]=r[3],t._uniformBuffer||(t._uniformBuffer=O(n,80)),H(n,t._uniformBuffer,s),t._bindGroup||(t._bindGroup=n.createBindGroup({layout:this.unlitBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}}]})),i.setPipeline(this.unlitPipeline),i.setBindGroup(0,t._bindGroup),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount)):i.draw(t.vertexCount)}drawStandard(i,t,e){const{device:n}=this.gpu,s=t.material;this._mvp.copy(e.projectionMatrix).multiply(this._view).multiply(t.worldMatrix),this._model.copy(t.worldMatrix),this._normalMat.copy(this._model),this._normalMat.invert();const r=this._normalMat.m,a=this._vertData;a.set(this._mvp.m,0),a.set(this._model.m,16),a[32]=r[0],a[33]=r[4],a[34]=r[8],a[35]=r[12],a[36]=r[1],a[37]=r[5],a[38]=r[9],a[39]=r[13],a[40]=r[2],a[41]=r[6],a[42]=r[10],a[43]=r[14],a[44]=r[3],a[45]=r[7],a[46]=r[11],a[47]=r[15];const l=this._matData;s.writeUniforms(l,0),t._uniformBuffer||(t._uniformBuffer=O(n,192),t._materialBuffer=O(n,48)),H(n,t._uniformBuffer,a),H(n,t._materialBuffer,l),t._standardBindGroup||(t._standardBindGroup=n.createBindGroup({layout:this.standardObjBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._materialBuffer}}]})),i.setPipeline(this.standardPipeline),i.setBindGroup(0,t._standardBindGroup),i.setBindGroup(1,this.lightBindGroup),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount)):i.draw(t.vertexCount)}isMeshCulled(i){i.computeBounds();const t=i.worldMatrix.m,e=i._localMin,n=i._localMax,s=(e.x+n.x)*.5,r=(e.y+n.y)*.5,a=(e.z+n.z)*.5,l=t[0]*s+t[4]*r+t[8]*a+t[12],d=t[1]*s+t[5]*r+t[9]*a+t[13],u=t[2]*s+t[6]*r+t[10]*a+t[14],c=n.x-e.x,h=n.y-e.y,f=n.z-e.z,_=Math.sqrt(c*c+h*h+f*f)*.5,m=Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]),v=Math.sqrt(t[4]*t[4]+t[5]*t[5]+t[6]*t[6]),g=Math.sqrt(t[8]*t[8]+t[9]*t[9]+t[10]*t[10]),G=Math.max(m,v,g),T=_*G;return!this._frustum.containsSphere(l,d,u,T)}uploadInstanceBuffer(i){var s;const{device:t}=this.gpu,e=i.matrixData,n=i.count*16*4;(!i._instanceBuffer||i._instanceBuffer.size<n)&&((s=i._instanceBuffer)==null||s.destroy(),i._instanceBuffer=t.createBuffer({size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),t.queue.writeBuffer(i._instanceBuffer,0,e.buffer,e.byteOffset,n)}drawInstancedUnlit(i,t,e){const{device:n}=this.gpu;this.uploadInstanceBuffer(t);const s=this._instUnlitData;this._mvp.copy(e.projectionMatrix).multiply(this._view),s.set(this._mvp.m,0);const r=t.material.color;s[16]=r[0],s[17]=r[1],s[18]=r[2],s[19]=r[3],t._uniformBuffer||(t._uniformBuffer=O(n,80)),H(n,t._uniformBuffer,s);const a=n.createBindGroup({layout:this.instancedUnlitBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._instanceBuffer}}]});i.setPipeline(this.instancedUnlitPipeline),i.setBindGroup(0,a),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount,t.count)):i.draw(t.vertexCount,t.count)}drawInstancedStandard(i,t,e){const{device:n}=this.gpu,s=t.material;this.uploadInstanceBuffer(t),this._mvp.copy(e.projectionMatrix).multiply(this._view),t._uniformBuffer||(t._uniformBuffer=O(n,64)),H(n,t._uniformBuffer,this._mvp.m);const r=this._instMatData;s.writeUniforms(r,0),t._materialBuffer||(t._materialBuffer=O(n,48)),H(n,t._materialBuffer,r);const a=n.createBindGroup({layout:this.instancedStandardObjBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._materialBuffer}},{binding:2,resource:{buffer:t._instanceBuffer}}]});i.setPipeline(this.instancedStandardPipeline),i.setBindGroup(0,a),i.setBindGroup(1,this.lightBindGroup),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount,t.count)):i.draw(t.vertexCount,t.count)}resize(i=devicePixelRatio){const{canvas:t}=this.gpu,e=Math.floor(t.clientWidth*i),n=Math.floor(t.clientHeight*i);(t.width!==e||t.height!==n)&&(t.width=e,t.height=n)}get device(){return this.gpu}get format(){return this.gpu.format}destroy(){var i,t,e;(i=this.depthTexture)==null||i.destroy(),(t=this.shadowTexture)==null||t.destroy(),(e=this.lightBuffer)==null||e.destroy(),this.gpu.device.destroy()}},Y=class extends ft{constructor(t,e){super();o(this,"geometry");o(this,"material");o(this,"_vertexBuffer",null);o(this,"_indexBuffer",null);o(this,"_indexFormat",null);o(this,"_uniformBuffer",null);o(this,"_materialBuffer",null);o(this,"_bindGroup",null);o(this,"_shadowBuffer",null);o(this,"_shadowBindGroup",null);o(this,"_standardBindGroup",null);o(this,"gpuReady",!1);o(this,"_localMin",new D);o(this,"_localMax",new D);o(this,"_boundsComputed",!1);this.geometry=t,e instanceof mt?this.material=e:this.material=new J(e.color)}get vertexCount(){return this.geometry.vertices.length/6|0}get indexCount(){var t;return((t=this.geometry.indices)==null?void 0:t.length)??0}upload(t){this.gpuReady||(this._vertexBuffer=qt(t,this.geometry.vertices),this.geometry.indices&&(this._indexBuffer=$t(t,this.geometry.indices),this._indexFormat=this.geometry.indices instanceof Uint32Array?"uint32":"uint16"),this.gpuReady=!0)}computeBounds(){if(this._boundsComputed)return;const t=this.geometry.vertices;let e=1/0,n=1/0,s=1/0,r=-1/0,a=-1/0,l=-1/0;for(let d=0;d<t.length;d+=6){const u=t[d],c=t[d+1],h=t[d+2];u<e&&(e=u),u>r&&(r=u),c<n&&(n=c),c>a&&(a=c),h<s&&(s=h),h>l&&(l=h)}this._localMin.set(e,n,s),this._localMax.set(r,a,l),this._boundsComputed=!0}invalidateBindGroup(){this._bindGroup=null}destroy(){var t,e,n,s,r;(t=this._vertexBuffer)==null||t.destroy(),(e=this._indexBuffer)==null||e.destroy(),(n=this._uniformBuffer)==null||n.destroy(),(s=this._materialBuffer)==null||s.destroy(),(r=this._shadowBuffer)==null||r.destroy(),this._vertexBuffer=null,this._indexBuffer=null,this._uniformBuffer=null,this._materialBuffer=null,this._bindGroup=null,this._shadowBuffer=null,this._shadowBindGroup=null,this._standardBindGroup=null,this.gpuReady=!1}},we=class extends ft{add(i){return this.addChild(i),this}remove(i){return this.removeChild(i),this}*meshes(){yield*this.collectType(this,Y)}*instancedMeshes(){yield*this.collectType(this,St)}collectLights(){const i=[];return this.gatherType(this,pt,i),i}*collectType(i,t){i.updateWorldMatrix(),i instanceof t&&(yield i);for(const e of i.children)yield*this.collectType(e,t)}gatherType(i,t,e){i instanceof t&&e.push(i);for(const n of i.children)this.gatherType(n,t,e)}},xe=class{constructor(){o(this,"projectionMatrix",new I);o(this,"viewMatrix",new I);o(this,"position",new D(0,0,5));o(this,"target",new D(0,0,0));o(this,"up",new D(0,1,0));o(this,"mode","perspective");o(this,"fov",60);o(this,"near",.1);o(this,"far",1e3);o(this,"orthoSize",10);o(this,"_lastAspect",0)}updateProjection(i){if(this.mode==="perspective")this.projectionMatrix.perspective(this.fov*ae,i,this.near,this.far);else{const t=this.orthoSize,e=t*i;this.projectionMatrix.orthographic(-e,e,-t,t,this.near,this.far)}this._lastAspect=i,this.viewMatrix.lookAt(this.position,this.target,this.up)}lookAt(i,t){return this.position.copy(i),this.target.copy(t),this}},Kt=class K{constructor(t=32){o(this,"_words");const e=Math.max(1,Math.ceil(t/32));this._words=new Uint32Array(e)}get size(){return this._words.length*32}get count(){let t=0;for(let e=0;e<this._words.length;e++)t+=_e(this._words[e]);return t}get isEmpty(){for(let t=0;t<this._words.length;t++)if(this._words[t]!==0)return!1;return!0}_grow(t){const e=(t>>>5)+1;if(e>this._words.length){const n=new Uint32Array(e);n.set(this._words),this._words=n}}set(t){return this._grow(t),this._words[t>>>5]|=1<<(t&31),this}clear(t){return t>>>5<this._words.length&&(this._words[t>>>5]&=~(1<<(t&31))),this}get(t){return t>>>5>=this._words.length?!1:(this._words[t>>>5]&1<<(t&31))!==0}toggle(t){return this._grow(t),this._words[t>>>5]^=1<<(t&31),this}setAll(){return this._words.fill(4294967295),this}clearAll(){return this._words.fill(0),this}containsAll(t){for(let e=0;e<t._words.length;e++)if(((e<this._words.length?this._words[e]:0)&t._words[e])!==t._words[e])return!1;return!0}and(t){const e=Math.min(this._words.length,t._words.length),n=new K(e*32);for(let s=0;s<e;s++)n._words[s]=this._words[s]&t._words[s];return n}or(t){const e=Math.max(this._words.length,t._words.length),n=new K(e*32);for(let s=0;s<e;s++)n._words[s]=(this._words[s]??0)|(t._words[s]??0);return n}xor(t){const e=Math.max(this._words.length,t._words.length),n=new K(e*32);for(let s=0;s<e;s++)n._words[s]=(this._words[s]??0)^(t._words[s]??0);return n}not(){const t=new K(this.size);for(let e=0;e<this._words.length;e++)t._words[e]=~this._words[e];return t}forEach(t){for(let e=0;e<this._words.length;e++){let n=this._words[e];for(;n!==0;){const s=n&-n,r=(e<<5)+ve(s);t(r),n^=s}}}toArray(){const t=[];return this.forEach(e=>t.push(e)),t}clone(){const t=new K(this.size);return t._words.set(this._words),t}equals(t){const e=Math.max(this._words.length,t._words.length);for(let n=0;n<e;n++)if((this._words[n]??0)!==(t._words[n]??0))return!1;return!0}toString(){const t=[];for(let e=this._words.length-1;e>=0;e--)t.push(this._words[e].toString(2).padStart(32,"0"));return t.join("")}};function _e(i){return i=i-(i>>>1&1431655765),i=(i&858993459)+(i>>>2&858993459),(i+(i>>>4)&252645135)*16843009>>>24}function ve(i){return i===0?32:31-Math.clz32(i&-i)}var be=0,Vt=new Map;function rt(i){let t=Vt.get(i);return t===void 0&&(t=be++,Vt.set(i,t)),t}function Qt(i){const t=new Kt;for(const e of i)t.set(rt(e));return t}var Be=0,Me=class{constructor(){o(this,"id");o(this,"mask",new Kt);o(this,"components",new Map);o(this,"tag","");o(this,"alive",!0);this.id=Be++}add(i){const t=i.constructor,e=rt(t);return this.components.set(e,i),this.mask.set(e),this}remove(i){const t=rt(i);return this.components.delete(t),this.mask.clear(t),this}get(i){return this.components.get(rt(i))}has(i){return this.mask.get(rt(i))}},Pe=class{constructor(i){o(this,"mask");o(this,"entities",[]);o(this,"entitySet",new Set);this.mask=Qt(i)}matches(i){return i.mask.containsAll(this.mask)}tryAdd(i){return!this.matches(i)||this.entitySet.has(i)?!1:(this.entities.push(i),this.entitySet.add(i),!0)}tryRemove(i){if(!this.entitySet.has(i))return;this.entitySet.delete(i);const t=this.entities.indexOf(i);t>=0&&(this.entities[t]=this.entities[this.entities.length-1],this.entities.pop())}refresh(i){this.matches(i)?this.tryAdd(i):this.tryRemove(i)}};function Se(i){const t=new Map;for(const r of i)t.set(r.name,r);const e=new Set,n=[];function s(r){if(!e.has(r.name)){if(e.add(r.name),r.after)for(const a of r.after){const l=t.get(a);l&&s(l)}n.push(r)}}for(const r of i)s(r);return n}var ze=class{constructor(){o(this,"entities",[]);o(this,"entitySet",new Set);o(this,"queries",new Map);o(this,"systems",[]);o(this,"ordered",[]);o(this,"systemsDirty",!1);o(this,"spawnQueue",[]);o(this,"destroyQueue",[])}spawn(){const i=new Me;return this.spawnQueue.push(i),i}destroy(i){i.alive=!1,this.destroyQueue.push(i)}add(i){if(!this.entitySet.has(i)){this.entities.push(i),this.entitySet.add(i);for(const t of this.queries.values())t.tryAdd(i)}}remove(i){if(!this.entitySet.has(i))return;this.entitySet.delete(i);const t=this.entities.indexOf(i);t>=0&&(this.entities[t]=this.entities[this.entities.length-1],this.entities.pop());for(const e of this.queries.values())e.tryRemove(i)}refresh(i){for(const t of this.queries.values())t.refresh(i)}query(...i){const e=Qt(i).toString();let n=this.queries.get(e);if(n)return n;n=new Pe(i),this.queries.set(e,n);for(const s of this.entities)n.tryAdd(s);return n}addSystem(i){var e;const t=this.query(...i.components);return this.systems.push({def:i,query:t}),this.systemsDirty=!0,(e=i.init)==null||e.call(i),this}removeSystem(i){var e,n;const t=this.systems.findIndex(s=>s.def.name===i);return t>=0&&((n=(e=this.systems[t].def).destroy)==null||n.call(e),this.systems.splice(t,1),this.systemsDirty=!0),this}update(i){for(const t of this.spawnQueue)this.add(t);if(this.spawnQueue.length=0,this.systemsDirty){const t=this.systems.map(n=>n.def),e=Se(t);this.ordered=e.map(n=>this.systems.find(s=>s.def===n)),this.systemsDirty=!1}for(const t of this.ordered)t.def.update(t.query.entities,i);for(const t of this.destroyQueue)this.remove(t);this.destroyQueue.length=0}get allEntities(){return this.entities}get entityCount(){return this.entities.length}clear(){var i,t;for(const e of this.systems)(t=(i=e.def).destroy)==null||t.call(i);this.entities.length=0,this.entitySet.clear(),this.queries.clear(),this.systems.length=0,this.ordered.length=0,this.spawnQueue.length=0,this.destroyQueue.length=0}},Le=class{constructor(){o(this,"ctx");o(this,"masterGain");o(this,"cache",new Map);o(this,"_volume",1);this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.connect(this.ctx.destination)}get volume(){return this._volume}set volume(i){this._volume=Math.max(0,Math.min(1,i)),this.masterGain.gain.setTargetAtTime(this._volume,this.ctx.currentTime,.01)}async resume(){this.ctx.state==="suspended"&&await this.ctx.resume()}async load(i,t){const e=t??i,n=this.cache.get(e);if(n)return{buffer:n,name:e};const r=await(await fetch(i)).arrayBuffer(),a=await this.ctx.decodeAudioData(r);return this.cache.set(e,a),{buffer:a,name:e}}async loadBuffer(i,t){const e=this.cache.get(t);if(e)return{buffer:e,name:t};const n=await this.ctx.decodeAudioData(i.slice(0));return this.cache.set(t,n),{buffer:n,name:t}}getClip(i){const t=this.cache.get(i);return t?{buffer:t,name:i}:void 0}play(i,t={}){const e=this.ctx.createBufferSource();e.buffer=i.buffer,e.loop=t.loop??!1,e.playbackRate.value=t.rate??1;const n=this.ctx.createGain();return n.gain.value=t.volume??1,e.connect(n),n.connect(this.masterGain),e.start(),e}play3D(i,t){const e=this.ctx.createBufferSource();e.buffer=i.buffer,e.loop=t.loop??!1,e.playbackRate.value=t.rate??1;const n=this.ctx.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.maxDistance=t.maxDistance??50,n.rolloffFactor=t.rolloff??1,n.positionX.value=t.position[0],n.positionY.value=t.position[1],n.positionZ.value=t.position[2];const s=this.ctx.createGain();return s.gain.value=t.volume??1,e.connect(s),s.connect(n),n.connect(this.masterGain),e.start(),e}setListener(i,t,e){const n=this.ctx.listener;n.positionX&&(n.positionX.value=i[0],n.positionY.value=i[1],n.positionZ.value=i[2],n.forwardX.value=t[0],n.forwardY.value=t[1],n.forwardZ.value=t[2],n.upX.value=e[0],n.upY.value=e[1],n.upZ.value=e[2])}dispose(){this.cache.clear(),this.ctx.close()}},Ge=class{constructor(){o(this,"keysDown",new Set);o(this,"keysPressed",new Set);o(this,"keysReleased",new Set);o(this,"mouseDown",new Set);o(this,"mousePressed",new Set);o(this,"mouseReleased",new Set);o(this,"pointerX",0);o(this,"pointerY",0);o(this,"deltaX",0);o(this,"deltaY",0);o(this,"scrollDelta",0);o(this,"actions",new Map);o(this,"axes",new Map);o(this,"target",null);o(this,"gamepads",[]);o(this,"_onKeyDown",i=>{this.keysDown.has(i.code)||this.keysPressed.add(i.code),this.keysDown.add(i.code)});o(this,"_onKeyUp",i=>{this.keysDown.delete(i.code),this.keysReleased.add(i.code)});o(this,"_onPointerMove",i=>{this.pointerX=i.clientX,this.pointerY=i.clientY,this.deltaX+=i.movementX,this.deltaY+=i.movementY});o(this,"_onPointerDown",i=>{this.mouseDown.has(i.button)||this.mousePressed.add(i.button),this.mouseDown.add(i.button)});o(this,"_onPointerUp",i=>{this.mouseDown.delete(i.button),this.mouseReleased.add(i.button)});o(this,"_onWheel",i=>{this.scrollDelta+=i.deltaY});o(this,"_onContextMenu",i=>{i.preventDefault()})}get pointerLocked(){return document.pointerLockElement!=null}attach(i){this.target=i,window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),i.addEventListener("pointermove",this._onPointerMove),i.addEventListener("pointerdown",this._onPointerDown),i.addEventListener("pointerup",this._onPointerUp),i.addEventListener("wheel",this._onWheel,{passive:!0}),i.addEventListener("contextmenu",this._onContextMenu)}detach(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.target&&(this.target.removeEventListener("pointermove",this._onPointerMove),this.target.removeEventListener("pointerdown",this._onPointerDown),this.target.removeEventListener("pointerup",this._onPointerUp),this.target.removeEventListener("wheel",this._onWheel),this.target.removeEventListener("contextmenu",this._onContextMenu)),this.target=null}requestPointerLock(){var i;(i=this.target)==null||i.requestPointerLock()}exitPointerLock(){document.exitPointerLock()}bindAction(i,t){this.actions.set(i,t)}bindAxis(i,t){this.axes.set(i,t)}isDown(i){var e,n,s;const t=this.actions.get(i);if(!t)return!1;if((e=t.keys)!=null&&e.some(r=>this.keysDown.has(r))||(n=t.mouse)!=null&&n.some(r=>this.mouseDown.has(r)))return!0;if(t.gamepadButtons){for(const r of this.gamepads)if(r){for(const a of t.gamepadButtons)if((s=r.buttons[a])!=null&&s.pressed)return!0}}return!1}isPressed(i){var e,n;const t=this.actions.get(i);return t?!!((e=t.keys)!=null&&e.some(s=>this.keysPressed.has(s))||(n=t.mouse)!=null&&n.some(s=>this.mousePressed.has(s))):!1}isReleased(i){var e,n;const t=this.actions.get(i);return t?!!((e=t.keys)!=null&&e.some(s=>this.keysReleased.has(s))||(n=t.mouse)!=null&&n.some(s=>this.mouseReleased.has(s))):!1}keyDown(i){return this.keysDown.has(i)}getAxis(i){const t=this.axes.get(i);if(!t)return 0;if(t.keys){const e=this.keysDown.has(t.keys[0])?1:0,n=this.keysDown.has(t.keys[1])?1:0;if(e||n)return e-n}if(t.gamepadAxis!==void 0){const e=t.deadZone??.1;for(const n of this.gamepads){if(!n)continue;const s=n.axes[t.gamepadAxis]??0;if(Math.abs(s)>e)return s}}return 0}update(){var t;this.keysPressed.clear(),this.keysReleased.clear(),this.mousePressed.clear(),this.mouseReleased.clear(),this.deltaX=0,this.deltaY=0,this.scrollDelta=0;const i=((t=navigator.getGamepads)==null?void 0:t.call(navigator))??[];this.gamepads=Array.from(i)}dispose(){this.detach(),this.actions.clear(),this.axes.clear()}},Ae=class{constructor(){o(this,"rapier");o(this,"world");o(this,"_initialized",!1);o(this,"_tmpVec");o(this,"_tmpVec2")}get initialized(){return this._initialized}async init(i={}){const t=await ne(()=>import("./rapier.es-DVCvfZ9g.js"),[]);await t.init(),this.rapier=t;const e=i.gravity??[0,-9.81,0];this._tmpVec=new t.Vector3(0,0,0),this._tmpVec2=new t.Vector3(0,0,0),this.world=new t.World(new t.Vector3(e[0],e[1],e[2])),this._initialized=!0}step(){this.world.step()}setGravity(i,t,e){const n=this._tmpVec;n.x=i,n.y=t,n.z=e,this.world.gravity=n}createBody(i,t,e){let n;switch(i){case"dynamic":n=this.rapier.RigidBodyDesc.dynamic();break;case"static":n=this.rapier.RigidBodyDesc.fixed();break;case"kinematic":n=this.rapier.RigidBodyDesc.kinematicPositionBased();break}return n.setTranslation(t[0],t[1],t[2]),e&&n.setRotation({x:e[0],y:e[1],z:e[2],w:e[3]}),this.world.createRigidBody(n).handle}createCollider(i,t,e=0,n=.5){const s=this.world.getRigidBody(i);if(!s)return;let r;switch(t.type){case"box":r=this.rapier.ColliderDesc.cuboid(...t.halfExtents);break;case"sphere":r=this.rapier.ColliderDesc.ball(t.radius);break;case"capsule":r=this.rapier.ColliderDesc.capsule(t.halfHeight,t.radius);break;case"cylinder":r=this.rapier.ColliderDesc.cylinder(t.halfHeight,t.radius);break}r.setRestitution(e),r.setFriction(n),this.world.createCollider(r,s)}getPosition(i){const t=this.world.getRigidBody(i);if(!t)return[0,0,0];const e=t.translation();return[e.x,e.y,e.z]}getRotation(i){const t=this.world.getRigidBody(i);if(!t)return[0,0,0,1];const e=t.rotation();return[e.x,e.y,e.z,e.w]}setPosition(i,t,e,n){const s=this.world.getRigidBody(i);if(!s)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,s.setTranslation(r,!0)}applyForce(i,t,e,n){const s=this.world.getRigidBody(i);if(!s)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,s.addForce(r,!0)}applyImpulse(i,t,e,n){const s=this.world.getRigidBody(i);if(!s)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,s.applyImpulse(r,!0)}setLinearVelocity(i,t,e,n){const s=this.world.getRigidBody(i);if(!s)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,s.setLinvel(r,!0)}getLinearVelocity(i){const t=this.world.getRigidBody(i);if(!t)return[0,0,0];const e=t.linvel();return[e.x,e.y,e.z]}raycast(i,t,e){var u;const n=this._tmpVec;n.x=i[0],n.y=i[1],n.z=i[2];const s=this._tmpVec2;s.x=t[0],s.y=t[1],s.z=t[2];const r=new this.rapier.Ray(n,s),a=this.world.castRayAndGetNormal(r,e,!0);if(!a)return null;const l=r.pointAt(a.timeOfImpact),d=a.normal;return{point:[l.x,l.y,l.z],normal:[d.x,d.y,d.z],distance:a.timeOfImpact,bodyHandle:((u=a.collider.parent())==null?void 0:u.handle)??-1}}removeBody(i){const t=this.world.getRigidBody(i);t&&this.world.removeRigidBody(t)}dispose(){this.world.free()}},De=class Jt{constructor(t,e,n,s,r){o(this,"gpu");o(this,"renderer");o(this,"scene");o(this,"camera");o(this,"ecs");o(this,"audio");o(this,"input");o(this,"physics");o(this,"canvas");o(this,"running",!1);o(this,"animFrameId",0);o(this,"lastTime",0);o(this,"accumulator",0);o(this,"fixedDt");o(this,"maxSubSteps");o(this,"_aspect",1);o(this,"time",0);o(this,"dt",0);o(this,"fps",0);o(this,"onFixedUpdate",null);o(this,"onUpdate",null);o(this,"onLateUpdate",null);o(this,"loop",()=>{var s,r,a,l;if(!this.running)return;this.animFrameId=requestAnimationFrame(this.loop);const t=performance.now()/1e3,e=Math.min(t-this.lastTime,.1);this.lastTime=t,this.dt=e,this.time+=e,this.fps=e>0?1/e:0,this.accumulator+=e;let n=0;for(;this.accumulator>=this.fixedDt&&n<this.maxSubSteps;)(s=this.physics)==null||s.step(),this.ecs.update(this.fixedDt),(r=this.onFixedUpdate)==null||r.call(this,this.fixedDt),this.accumulator-=this.fixedDt,n++;(a=this.onUpdate)==null||a.call(this,e),this.renderer.render(this.scene,this.camera),(l=this.onLateUpdate)==null||l.call(this,e),this.input.update()});this.gpu=t,this.canvas=t.canvas,this.renderer=new ye(t,e),this.scene=new we,this.camera=new xe,this.ecs=new ze,this.audio=new Le,this.input=new Ge,this.physics=n,this.fixedDt=s,this.maxSubSteps=r,this.input.attach(this.canvas)}static async create(t){if(!Wt())throw new Error("WebGPU is not supported in this browser.");const e=typeof t.canvas=="string"?document.querySelector(t.canvas):t.canvas;if(!e)throw new Error("Canvas element not found.");const n=await re({...t.device,canvas:e});let s=null;return t.physics!==!1&&(s=new Ae,await s.init(typeof t.physics=="object"?t.physics:void 0)),new Jt(n,t.renderer,s,t.fixedTimestep??1/60,t.maxSubSteps??5)}start(){this.running||(this.running=!0,this.lastTime=performance.now()/1e3,this.accumulator=0,this.audio.resume(),this.loop())}stop(){this.running=!1,this.animFrameId&&(cancelAnimationFrame(this.animFrameId),this.animFrameId=0)}resize(t,e){this.canvas.width=t,this.canvas.height=e,this._aspect=t/e,this.camera.updateProjection(this._aspect)}dispose(){var t;this.stop(),this.input.dispose(),this.audio.dispose(),(t=this.physics)==null||t.dispose(),this.ecs.clear()}};function it(i=1,t=1,e=1){const n=i*.5,s=t*.5,r=e*.5,a=new Float32Array([-n,-s,r,0,0,1,n,-s,r,0,0,1,n,s,r,0,0,1,-n,s,r,0,0,1,n,-s,-r,0,0,-1,-n,-s,-r,0,0,-1,-n,s,-r,0,0,-1,n,s,-r,0,0,-1,-n,s,r,0,1,0,n,s,r,0,1,0,n,s,-r,0,1,0,-n,s,-r,0,1,0,-n,-s,-r,0,-1,0,n,-s,-r,0,-1,0,n,-s,r,0,-1,0,-n,-s,r,0,-1,0,n,-s,r,1,0,0,n,-s,-r,1,0,0,n,s,-r,1,0,0,n,s,r,1,0,0,-n,-s,-r,-1,0,0,-n,-s,r,-1,0,0,-n,s,r,-1,0,0,-n,s,-r,-1,0,0]),l=new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11,12,13,14,12,14,15,16,17,18,16,18,19,20,21,22,20,22,23]);return{vertices:a,indices:l}}function Ie(i=1,t=1){const e=i*.5,n=t*.5,s=new Float32Array([-e,0,n,0,1,0,e,0,n,0,1,0,e,0,-n,0,1,0,-e,0,-n,0,1,0]),r=new Uint16Array([0,1,2,0,2,3]);return{vertices:s,indices:r}}function Rt(i=.5,t=32,e=16){const n=[],s=[];for(let r=0;r<=e;r++){const a=r/e*Math.PI,l=Math.sin(a),d=Math.cos(a);for(let u=0;u<=t;u++){const c=u/t*Math.PI*2,h=Math.sin(c),_=Math.cos(c)*l,m=d,v=h*l;n.push(_*i,m*i,v*i,_,m,v)}}for(let r=0;r<e;r++)for(let a=0;a<t;a++){const l=r*(t+1)+a,d=l+t+1;s.push(l,d,l+1),s.push(d,d+1,l+1)}return{vertices:new Float32Array(n),indices:new Uint16Array(s)}}var P;P=class{constructor(t=0,e=0,n=0,s=1){this.r=t,this.g=e,this.b=n,this.a=s}static fromHex(t){let e=t.startsWith("#")?t.slice(1):t;(e.length===3||e.length===4)&&(e=e.split("").map(l=>l+l).join(""));const n=parseInt(e.slice(0,2),16)/255,s=parseInt(e.slice(2,4),16)/255,r=parseInt(e.slice(4,6),16)/255,a=e.length===8?parseInt(e.slice(6,8),16)/255:1;return new P(n,s,r,a)}static fromHSL(t,e,n,s=1){t=(t%360+360)%360;const r=(1-Math.abs(2*n-1))*e,a=r*(1-Math.abs(t/60%2-1)),l=n-r/2;let d=0,u=0,c=0;return t<60?(d=r,u=a):t<120?(d=a,u=r):t<180?(u=r,c=a):t<240?(u=a,c=r):t<300?(d=a,c=r):(d=r,c=a),new P(d+l,u+l,c+l,s)}static lerp(t,e,n){return new P(t.r+(e.r-t.r)*n,t.g+(e.g-t.g)*n,t.b+(e.b-t.b)*n,t.a+(e.a-t.a)*n)}toHex(){const t=Math.round(this.r*255).toString(16).padStart(2,"0"),e=Math.round(this.g*255).toString(16).padStart(2,"0"),n=Math.round(this.b*255).toString(16).padStart(2,"0");if(this.a<1){const s=Math.round(this.a*255).toString(16).padStart(2,"0");return`#${t}${e}${n}${s}`}return`#${t}${e}${n}`}toHSL(){const t=Math.max(this.r,this.g,this.b),e=Math.min(this.r,this.g,this.b),n=(t+e)/2,s=t-e;if(s===0)return{h:0,s:0,l:n};const r=n>.5?s/(2-t-e):s/(t+e);let a=0;return t===this.r?a=((this.g-this.b)/s+(this.g<this.b?6:0))*60:t===this.g?a=((this.b-this.r)/s+2)*60:a=((this.r-this.g)/s+4)*60,{h:a,s:r,l:n}}toArray(){return[this.r,this.g,this.b,this.a]}set(t,e,n,s=this.a){return this.r=t,this.g=e,this.b=n,this.a=s,this}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this.a=t.a,this}clone(){return new P(this.r,this.g,this.b,this.a)}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this.a+=(t.a-this.a)*e,this}brighten(t){return this.r=Math.min(1,this.r+t),this.g=Math.min(1,this.g+t),this.b=Math.min(1,this.b+t),this}darken(t){return this.r=Math.max(0,this.r-t),this.g=Math.max(0,this.g-t),this.b=Math.max(0,this.b-t),this}},o(P,"WHITE",new P(1,1,1,1)),o(P,"BLACK",new P(0,0,0,1)),o(P,"RED",new P(1,0,0,1)),o(P,"GREEN",new P(0,1,0,1)),o(P,"BLUE",new P(0,0,1,1)),o(P,"TRANSPARENT",new P(0,0,0,0));var k=null;function zt(i){for(const t of i.sources)t.delete(i.notify);i.sources.clear()}var tt=class{constructor(i){o(this,"_value");o(this,"_subs",new Set);this._value=i}get value(){return k&&(this._subs.add(k.notify),k.sources.add(this._subs)),this._value}set value(i){if(!Object.is(this._value,i)){this._value=i;for(const t of[...this._subs])t()}}peek(){return this._value}subscribe(i){return this._subs.add(i),()=>this._subs.delete(i)}get subscriberCount(){return this._subs.size}},Te=class{constructor(i){o(this,"_value");o(this,"_dirty",!0);o(this,"_fn");o(this,"_subs",new Set);o(this,"_observer");o(this,"_notify",()=>{if(!this._dirty){this._dirty=!0;for(const i of[...this._subs])i()}});this._fn=i,this._observer={notify:this._notify,sources:new Set},this._recompute()}_recompute(){zt(this._observer);const i=k;k=this._observer;try{this._value=this._fn(),this._dirty=!1}finally{k=i}}get value(){return k&&(this._subs.add(k.notify),k.sources.add(this._subs)),this._dirty&&this._recompute(),this._value}peek(){return this._dirty&&this._recompute(),this._value}};function Ee(i){let t=!1;const e={notify:n,sources:new Set};function n(){if(t)return;zt(e);const s=k;k=e;try{i()}finally{k=s}}return n(),()=>{t=!0,zt(e)}}var U;U=class{constructor(t,e){o(this,"min");o(this,"max");this.min=t,this.max=e}get span(){return this.max-this.min}get center(){return(this.min+this.max)*.5}contains(t){return t>=this.min&&t<=this.max}clamp(t){return Math.max(this.min,Math.min(this.max,t))}lerp(t){return this.min+t*(this.max-this.min)}inverseLerp(t){const e=this.span;return e===0?0:(t-this.min)/e}map(t,e){const n=this.inverseLerp(t);return e.lerp(n)}random(){return this.min+Math.random()*this.span}overlaps(t){return this.min<=t.max&&this.max>=t.min}intersection(t){const e=Math.max(this.min,t.min),n=Math.min(this.max,t.max);return e>n?null:new U(e,n)}union(t){return new U(Math.min(this.min,t.min),Math.max(this.max,t.max))}expand(t){return new U(this.min-t,this.max+t)}equals(t){return this.min===t.min&&this.max===t.max}},o(U,"UNIT",new U(0,1)),o(U,"SYMMETRIC",new U(-1,1));const Ct=200,Nt=100,w=16,Ft=7,Ot=20,ke=.12,Ue=1.6,Ve=.7,Ht=.55,ht=new tt(0),ot=new tt(1),Q=new tt(100),j=new tt(0),ct=new tt(0),Lt=new tt(!1);new Te(()=>j.value);const A=[],z=[];let N=0,F=0,st=0,nt=-1,vt=0,bt=1.5,Bt=0,Xt=3,Mt=0,Pt=0;const dt=document.getElementById("hud");Ee(()=>{if(Lt.value)return;const i=Q.value,t=ht.value,e=ot.value,n=j.value,s=ct.value,r=i>60?"#0f0":i>30?"#ff0":"#f33";dt.innerHTML=`<span style="color:${r}">HP ${i}</span> | Score <b>${t}</b> | Wave ${e} | Kills ${s}`+(n>1?` | <span style="color:#0ff">Combo x${n}</span>`:"")+'<br><span style="color:#888">WASD move &middot; SPACE/Click shoot &middot; Arrows aim</span>'});async function Re(){if(!navigator.gpu){dt.innerHTML='<span style="color:red;font-size:18px">WebGPU not supported.<br>Use Chrome 113+ or Edge 113+.</span>';return}const i=await De.create({canvas:"#canvas",renderer:{clearColor:[.01,.01,.04,1]},physics:!1}),t=i.canvas,e=()=>i.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",e),e(),i.camera.fov=50,i.camera.position.set(0,14,12),i.camera.target.set(0,0,0);const n=new Gt;n.direction.set(-.3,-1,-.4),n.color=[.8,.75,1],n.intensity=1.5,i.scene.add(n);const s=new le;s.color=[.2,.2,.35],s.intensity=.5,i.scene.add(s);const r=new at;r.color=[.1,1,.3],r.intensity=5,r.range=10,i.scene.add(r);const a=new at;a.color=[1,.2,.6],a.intensity=4,a.range=14,i.scene.add(a);const l=new at;l.color=[.2,.4,1],l.intensity=3,l.range=14,i.scene.add(l);const d=new Y(Ie(w*2+2,w*2+2),new lt({color:[.06,.06,.1,1],roughness:.95,metallic:.2}));i.scene.add(d);const u=new J([.08,.12,.25,1]);for(let p=-w;p<=w;p+=4){const B=new Y(it(w*2,.005,.04),u);B.setPosition(0,.005,p),i.scene.add(B);const M=new Y(it(.04,.005,w*2),u);M.setPosition(p,.005,0),i.scene.add(M)}const c=new J([.15,.05,.4,1]),h=it(.25,1.5,.25);for(let p=-w;p<=w;p+=4)for(const[B,M]of[[p,-w],[p,w],[-w,p],[w,p]]){const S=new Y(h,c);S.setPosition(B,.75,M),i.scene.add(S)}const f=new Y(Rt(.45,24,12),new lt({color:[.1,1,.35,1],roughness:.15,metallic:.9}));f.setPosition(0,.45,0),i.scene.add(f);const _=new Y(it(.15,.15,.15),new J([0,1,1,1]));_.setPosition(0,.3,-1),i.scene.add(_);const m=new St(it(.65,.65,.65),new lt({color:[1,.12,.08,1],roughness:.35,metallic:.7}),Ct);m.count=0,i.scene.add(m);const v=new St(Rt(.1,6,4),new J([0,.95,1,1]),Nt);v.count=0,i.scene.add(v);const g=new ut;i.input.bindAxis("moveX",{keys:["KeyD","KeyA"]}),i.input.bindAxis("moveZ",{keys:["KeyW","KeyS"]}),i.input.bindAxis("aimX",{keys:["ArrowRight","ArrowLeft"]}),i.input.bindAxis("aimZ",{keys:["ArrowUp","ArrowDown"]}),i.input.bindAction("shoot",{keys:["Space"]});let G=!1;t.addEventListener("pointerdown",()=>{G=!0}),t.addEventListener("pointerup",()=>{G=!1});function T(){if(A.length>=Ct)return;const p=Math.random()*4|0;let B=0,M=0;const S=(Math.random()-.5)*w*1.8;p===0?(B=-w-1,M=S):p===1?(B=w+1,M=S):p===2?(M=-w-1,B=S):(M=w+1,B=S);const E=ot.peek();A.push({x:B,z:M,speed:Ue+E*.25+Math.random()*.6,rot:Math.random()*Math.PI*2,scale:.8+Math.random()*.4})}function R(){z.length>=Nt||z.push({x:N+st*.6,z:F+nt*.6,dx:st*Ot,dz:nt*Ot,life:1.2})}i.onUpdate=p=>{const B=i.time;if(Q.peek()<=0){Lt.peek()||(Lt.value=!0,dt.innerHTML=`<div style="text-align:center;margin-top:30vh"><span style="color:#f33;font-size:32px;font-weight:bold">GAME OVER</span><br><br><span style="font-size:18px">Score: ${ht.peek()} | Wave: ${ot.peek()} | Kills: ${ct.peek()}</span><br><span style="color:#888;font-size:14px">Refresh to restart</span></div>`);return}const M=i.input.getAxis("moveX"),S=i.input.getAxis("moveZ");if(M||S){const y=Math.sqrt(M*M+S*S)||1;N+=M/y*Ft*p,F+=-S/y*Ft*p,!i.input.getAxis("aimX")&&!i.input.getAxis("aimZ")&&(st=M/y,nt=-S/y)}N=Math.max(-w+.5,Math.min(w-.5,N)),F=Math.max(-w+.5,Math.min(w-.5,F));const E=i.input.getAxis("aimX"),C=i.input.getAxis("aimZ");if(E||C){const y=Math.sqrt(E*E+C*C)||1;st=E/y,nt=-C/y}f.setPosition(N,.45,F),r.setPosition(N,2.5,F),_.setPosition(N+st*1,.25,F+nt*1),a.setPosition(Math.cos(B*.4)*w*.7,3.5,Math.sin(B*.4)*w*.7),l.setPosition(Math.cos(B*.4+Math.PI)*w*.5,4,Math.sin(B*.4+Math.PI)*w*.5);const V=ot.peek();V%3===0?(a.color=[1,.8,.1],l.color=[1,.1,.1]):V%3===1?(a.color=[1,.2,.6],l.color=[.2,.4,1]):(a.color=[.1,1,.5],l.color=[1,.5,.1]),vt-=p,(i.input.isDown("shoot")||G)&&vt<=0&&(R(),vt=ke);for(let y=z.length-1;y>=0;y--){const x=z[y];x.x+=x.dx*p,x.z+=x.dz*p,x.life-=p,(x.life<=0||Math.abs(x.x)>w+2||Math.abs(x.z)>w+2)&&(z[y]=z[z.length-1],z.pop())}if(bt-=p,Bt+=p,Bt>25&&(ot.value=V+1,Bt=0,Xt=Math.min(3+V,8),Q.value=Math.min(Q.peek()+15,100)),bt<=0){bt=Math.max(.25,1.8-V*.12);for(let y=0;y<Xt;y++)T()}Mt-=p,Mt<=0&&j.peek()>0&&(j.value=0);for(let y=A.length-1;y>=0;y--){const x=A[y],gt=N-x.x,yt=F-x.z,wt=Math.sqrt(gt*gt+yt*yt)||.01;if(x.x+=gt/wt*x.speed*p,x.z+=yt/wt*x.speed*p,x.rot+=p*3,wt<Ve){Q.value=Math.max(0,Q.peek()-8),Pt=.15,j.value=0,A[y]=A[A.length-1],A.pop();continue}let At=!1;for(let $=z.length-1;$>=0;$--){const Dt=z[$],It=Dt.x-x.x,Tt=Dt.z-x.z;if(It*It+Tt*Tt<Ht*Ht){At=!0,z[$]=z[z.length-1],z.pop();break}}if(At){ct.value=ct.peek()+1,j.value=j.peek()+1,Mt=2;const $=Math.min(j.peek(),10);ht.value=ht.peek()+10*$,A[y]=A[A.length-1],A.pop()}}Pt>0?(Pt-=p,f.material.color=[1,.3,.3,1]):f.material.color=[.1,1,.35,1],m.count=A.length;for(let y=0;y<A.length;y++){const x=A[y];m.setPositionAt(y,x.x,.35+Math.sin(B*3+y*.7)*.12,x.z),g.setAxisAngle({x:.3,y:1,z:.2},x.rot),m.setRotationAt(y,g),m.setScaleAt(y,x.scale)}v.count=z.length;for(let y=0;y<z.length;y++){const x=z[y];v.setPositionAt(y,x.x,.35,x.z)}const X=1-Math.exp(-4*p),W=1-Math.exp(-6*p),b=i.camera.position,et=i.camera.target;b.set(b.x+(N-b.x)*X,14,b.z+(F+10-b.z)*X),et.set(et.x+(N-et.x)*W,0,et.z+(F-et.z)*W)},i.start()}Re().catch(i=>{console.error(i),dt.innerHTML=`<span style="color:red">${i.message}</span>`});
