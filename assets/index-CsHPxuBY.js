var mt=Object.defineProperty;var pt=(s,t,e)=>t in s?mt(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var o=(s,t,e)=>pt(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const gt="modulepreload",yt=function(s){return"/lux-engine-demo/"+s},J={},wt=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let a=function(u){return Promise.all(u.map(c=>Promise.resolve(c).then(l=>({status:"fulfilled",value:l}),l=>({status:"rejected",reason:l}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),d=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));i=a(e.map(u=>{if(u=yt(u),u in J)return;J[u]=!0;const c=u.endsWith(".css"),l=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${l}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":gt,c||(f.as="script"),f.crossOrigin="",f.href=u,d&&f.setAttribute("nonce",d),document.head.appendChild(f),c)return new Promise((g,m)=>{f.addEventListener("load",g),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=a,window.dispatchEvent(h),!h.defaultPrevented)throw a}return i.then(a=>{for(const h of a||[])h.status==="rejected"&&r(h.reason);return t().catch(r)})};function rt(){return typeof navigator<"u"&&"gpu"in navigator}async function xt(s={}){if(!rt())throw new Error("WebGPU is not supported in this browser. Try Chrome 113+, Firefox 145+, or Safari 18.2+.");const t=await navigator.gpu.requestAdapter({powerPreference:s.powerPreference??"high-performance"});if(!t)throw new Error("No GPU adapter found. Your GPU may not support WebGPU.");const e=await t.requestDevice({requiredFeatures:s.requiredFeatures});e.lost.then(a=>{console.error(`GPU device lost: ${a.message}`),a.reason});const n=s.canvas??document.createElement("canvas"),i=n.getContext("webgpu");if(!i)throw new Error("Failed to get WebGPU context from canvas.");const r=navigator.gpu.getPreferredCanvasFormat();return i.configure({device:e,format:r,alphaMode:"premultiplied"}),{adapter:t,device:e,format:r,context:i,canvas:n,limits:e.limits}}var _,v=(_=class{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}clone(){return new _(this.x,this.y,this.z)}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}mul(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}scale(t){return this.x*=t,this.y*=t,this.z*=t,this}addScaled(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}cross(t){const e=this.x,n=this.y,i=this.z;return this.x=n*t.z-i*t.y,this.y=i*t.x-e*t.z,this.z=e*t.y-n*t.x,this}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.lengthSq())}distanceTo(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return Math.sqrt(e*e+n*n+i*i)}distanceToSq(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}normalize(){const t=this.length();return t>0&&this.scale(1/t),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}toArray(){return[this.x,this.y,this.z]}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}writeF32(t,e=0){t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z}},o(_,"ZERO",Object.freeze(new _(0,0,0))),o(_,"ONE",Object.freeze(new _(1,1,1))),o(_,"UP",Object.freeze(new _(0,1,0))),o(_,"RIGHT",Object.freeze(new _(1,0,0))),o(_,"FORWARD",Object.freeze(new _(0,0,-1))),_),_t=1e-6,vt=Math.PI/180,$=class ot{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}identity(){return this.x=0,this.y=0,this.z=0,this.w=1,this}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}clone(){return new ot(this.x,this.y,this.z,this.w)}setAxisAngle(t,e){const n=e*.5,i=Math.sin(n);return this.x=t.x*i,this.y=t.y*i,this.z=t.z*i,this.w=Math.cos(n),this}setEuler(t,e,n){const i=t*.5,r=e*.5,a=n*.5,h=Math.sin(i),d=Math.cos(i),u=Math.sin(r),c=Math.cos(r),l=Math.sin(a),f=Math.cos(a);return this.x=h*c*f+d*u*l,this.y=d*u*f-h*c*l,this.z=d*c*l+h*u*f,this.w=d*c*f-h*u*l,this}multiply(t){const e=this.x,n=this.y,i=this.z,r=this.w;return this.x=r*t.x+e*t.w+n*t.z-i*t.y,this.y=r*t.y-e*t.z+n*t.w+i*t.x,this.z=r*t.z+e*t.y-n*t.x+i*t.w,this.w=r*t.w-e*t.x-n*t.y-i*t.z,this}normalize(){let t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w;return t>0&&(t=1/Math.sqrt(t),this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}slerp(t,e){let n=this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w,i=t.x,r=t.y,a=t.z,h=t.w;n<0&&(n=-n,i=-i,r=-r,a=-a,h=-h);let d,u;if(1-n>_t){const c=Math.acos(n),l=Math.sin(c);d=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l}else d=1-e,u=e;return this.x=d*this.x+u*i,this.y=d*this.y+u*r,this.z=d*this.z+u*a,this.w=d*this.w+u*h,this}invert(){const t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w,e=t>0?1/t:0;return this.x=-this.x*e,this.y=-this.y*e,this.z=-this.z*e,this.w=this.w*e,this}toArray(){return[this.x,this.y,this.z,this.w]}},b=class at{constructor(){o(this,"m");this.m=new Float32Array(16),this.m[0]=1,this.m[5]=1,this.m[10]=1,this.m[15]=1}identity(){return this.m.fill(0),this.m[0]=1,this.m[5]=1,this.m[10]=1,this.m[15]=1,this}copy(t){return this.m.set(t.m),this}clone(){const t=new at;return t.m.set(this.m),t}multiply(t){const e=this.m,n=t.m,i=new Float32Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++)i[r*4+a]=e[a]*n[r*4]+e[4+a]*n[r*4+1]+e[8+a]*n[r*4+2]+e[12+a]*n[r*4+3];return this.m.set(i),this}compose(t,e,n){const i=this.m,r=e.x,a=e.y,h=e.z,d=e.w,u=r+r,c=a+a,l=h+h,f=r*u,g=r*c,m=r*l,w=a*c,p=a*l,P=h*l,M=d*u,L=d*c,G=d*l;return i[0]=(1-(w+P))*n.x,i[1]=(g+G)*n.x,i[2]=(m-L)*n.x,i[3]=0,i[4]=(g-G)*n.y,i[5]=(1-(f+P))*n.y,i[6]=(p+M)*n.y,i[7]=0,i[8]=(m+L)*n.z,i[9]=(p-M)*n.z,i[10]=(1-(f+w))*n.z,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}perspective(t,e,n,i){const r=1/Math.tan(t*.5),a=this.m;return a.fill(0),a[0]=r/e,a[5]=r,a[10]=i/(n-i),a[11]=-1,a[14]=n*i/(n-i),this}orthographic(t,e,n,i,r,a){const h=this.m;h.fill(0);const d=1/(t-e),u=1/(n-i),c=1/(r-a);return h[0]=-2*d,h[5]=-2*u,h[10]=c,h[12]=(t+e)*d,h[13]=(i+n)*u,h[14]=r*c,h[15]=1,this}lookAt(t,e,n){let i=e.x-t.x,r=e.y-t.y,a=e.z-t.z,h=Math.sqrt(i*i+r*r+a*a);h>0&&(i/=h,r/=h,a/=h);let d=r*n.z-a*n.y,u=a*n.x-i*n.z,c=i*n.y-r*n.x;h=Math.sqrt(d*d+u*u+c*c),h>0&&(d/=h,u/=h,c/=h);const l=u*a-c*r,f=c*i-d*a,g=d*r-u*i,m=this.m;return m[0]=d,m[1]=l,m[2]=-i,m[3]=0,m[4]=u,m[5]=f,m[6]=-r,m[7]=0,m[8]=c,m[9]=g,m[10]=-a,m[11]=0,m[12]=-(d*t.x+u*t.y+c*t.z),m[13]=-(l*t.x+f*t.y+g*t.z),m[14]=i*t.x+r*t.y+a*t.z,m[15]=1,this}invert(){const t=this.m,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],h=t[5],d=t[6],u=t[7],c=t[8],l=t[9],f=t[10],g=t[11],m=t[12],w=t[13],p=t[14],P=t[15],M=e*h-n*a,L=e*d-i*a,G=e*u-r*a,U=n*d-i*h,T=n*u-r*h,E=i*u-r*d,R=c*w-l*m,k=c*p-f*m,C=c*P-g*m,N=l*p-f*w,F=l*P-g*w,O=f*P-g*p;let x=M*O-L*F+G*N+U*C-T*k+E*R;return Math.abs(x)<1e-10?!1:(x=1/x,t[0]=(h*O-d*F+u*N)*x,t[1]=(i*F-n*O-r*N)*x,t[2]=(w*E-p*T+P*U)*x,t[3]=(f*T-l*E-g*U)*x,t[4]=(d*C-a*O-u*k)*x,t[5]=(e*O-i*C+r*k)*x,t[6]=(p*G-m*E-P*L)*x,t[7]=(c*E-f*G+g*L)*x,t[8]=(a*F-h*C+u*R)*x,t[9]=(n*C-e*F-r*R)*x,t[10]=(m*T-w*G+P*M)*x,t[11]=(l*G-c*T-g*M)*x,t[12]=(h*k-a*N-d*R)*x,t[13]=(e*N-n*k+i*R)*x,t[14]=(w*L-m*U-p*M)*x,t[15]=(c*U-l*L+f*M)*x,!0)}translate(t,e,n){const i=this.m;return i[12]+=i[0]*t+i[4]*e+i[8]*n,i[13]+=i[1]*t+i[5]*e+i[9]*n,i[14]+=i[2]*t+i[6]*e+i[10]*n,i[15]+=i[3]*t+i[7]*e+i[11]*n,this}scale(t,e,n){const i=this.m;return i[0]*=t,i[1]*=t,i[2]*=t,i[3]*=t,i[4]*=e,i[5]*=e,i[6]*=e,i[7]*=e,i[8]*=n,i[9]*=n,i[10]*=n,i[11]*=n,this}rotateY(t){const e=Math.sin(t),n=Math.cos(t),i=this.m,r=i[0],a=i[1],h=i[2],d=i[3],u=i[8],c=i[9],l=i[10],f=i[11];return i[0]=r*n+u*e,i[1]=a*n+c*e,i[2]=h*n+l*e,i[3]=d*n+f*e,i[8]=u*n-r*e,i[9]=c*n-a*e,i[10]=l*n-h*e,i[11]=f*n-d*e,this}},tt=new b,X=class{constructor(){o(this,"position",new v);o(this,"rotation",new $);o(this,"scale",new v(1,1,1));o(this,"worldMatrix",new b);o(this,"parent",null);o(this,"children",[]);o(this,"_dirty",!0)}addChild(s){return s.parent&&s.parent.removeChild(s),s.parent=this,this.children.push(s),s.markDirty(),this}removeChild(s){const t=this.children.indexOf(s);return t>=0&&(this.children.splice(t,1),s.parent=null),this}markDirty(){if(!this._dirty){this._dirty=!0;for(const s of this.children)s.markDirty()}}updateWorldMatrix(){if(this._dirty){this.worldMatrix.compose(this.position,this.rotation,this.scale),this.parent&&(tt.copy(this.worldMatrix),this.worldMatrix.copy(this.parent.worldMatrix).multiply(tt)),this._dirty=!1;for(const s of this.children)s._dirty=!0,s.updateWorldMatrix()}}setPosition(s,t,e){return this.position.set(s,t,e),this.markDirty(),this}rotateY(s){const t=new $().setAxisAngle({x:0,y:1,z:0},s);return this.rotation.multiply(t),this.markDirty(),this}},j=class{constructor(){o(this,"color",[1,1,1,1])}},K=class extends j{constructor(t){super();o(this,"type","unlit");t&&(this.color=t)}uniformFloats(){return 4}writeUniforms(t,e){t[e]=this.color[0],t[e+1]=this.color[1],t[e+2]=this.color[2],t[e+3]=this.color[3]}};function ht(s,t){const e=s.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return new Float32Array(e.getMappedRange()).set(t),e.unmap(),e}function lt(s,t){const e=s.createBuffer({size:t.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return t instanceof Uint16Array?new Uint16Array(e.getMappedRange()).set(t):new Uint32Array(e.getMappedRange()).set(t),e.unmap(),e}function S(s,t){const e=Math.ceil(t/16)*16;return s.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}function z(s,t,e,n=0){s.queue.writeBuffer(t,n,e.buffer,e.byteOffset,e.byteLength)}var bt=class extends X{constructor(t,e,n){super();o(this,"geometry");o(this,"material");o(this,"maxCount");o(this,"_count");o(this,"_matrices");o(this,"_positions");o(this,"_rotations");o(this,"_scales");o(this,"_matrixDirty",!0);o(this,"_vertexBuffer",null);o(this,"_indexBuffer",null);o(this,"_indexFormat",null);o(this,"_instanceBuffer",null);o(this,"_uniformBuffer",null);o(this,"_materialBuffer",null);o(this,"_bindGroup",null);o(this,"_shadowBuffer",null);o(this,"gpuReady",!1);o(this,"_localMin",new v);o(this,"_localMax",new v);o(this,"_boundsComputed",!1);this.geometry=t,this.material=e instanceof j?e:new K(e.color),this.maxCount=n,this._count=n,this._matrices=new Float32Array(n*16),this._positions=[],this._rotations=[],this._scales=[];for(let i=0;i<n;i++)this._positions.push(new v),this._rotations.push(new $),this._scales.push(new v(1,1,1));for(let i=0;i<n;i++)this._matrices[i*16]=1,this._matrices[i*16+5]=1,this._matrices[i*16+10]=1,this._matrices[i*16+15]=1}get count(){return this._count}set count(t){this._count=Math.min(t,this.maxCount)}get vertexCount(){return this.geometry.vertices.length/6}get indexCount(){var t;return((t=this.geometry.indices)==null?void 0:t.length)??0}_checkIndex(t){if(t<0||t>=this.maxCount)throw new RangeError(`Instance index ${t} out of range [0, ${this.maxCount})`)}setPositionAt(t,e,n,i){this._checkIndex(t),this._positions[t].set(e,n,i),this._matrixDirty=!0}setRotationAt(t,e){this._checkIndex(t),this._rotations[t].copy(e),this._matrixDirty=!0}setScaleAt(t,e){this._checkIndex(t),this._scales[t].set(e,e,e),this._matrixDirty=!0}setMatrixAt(t,e){this._checkIndex(t),this._matrices.set(e.m,t*16)}getPositionAt(t){return this._checkIndex(t),this._positions[t]}updateMatrices(){if(!this._matrixDirty)return;const t=new b;for(let e=0;e<this._count;e++)t.compose(this._positions[e],this._rotations[e],this._scales[e]),this._matrices.set(t.m,e*16);this._matrixDirty=!1}markDirty(){this._matrixDirty=!0}get matrixData(){return this.updateMatrices(),this._matrices}upload(t){this.gpuReady||(this._vertexBuffer=ht(t,this.geometry.vertices),this.geometry.indices&&(this._indexBuffer=lt(t,this.geometry.indices),this._indexFormat=this.geometry.indices instanceof Uint32Array?"uint32":"uint16"),this.gpuReady=!0)}computeBounds(){if(this._boundsComputed)return;const t=this.geometry.vertices;let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,h=-1/0;for(let d=0;d<t.length;d+=6){const u=t[d],c=t[d+1],l=t[d+2];u<e&&(e=u),u>r&&(r=u),c<n&&(n=c),c>a&&(a=c),l<i&&(i=l),l>h&&(h=l)}this._localMin.set(e,n,i),this._localMax.set(r,a,h),this._boundsComputed=!0}destroy(){var t,e,n,i,r,a;(t=this._vertexBuffer)==null||t.destroy(),(e=this._indexBuffer)==null||e.destroy(),(n=this._instanceBuffer)==null||n.destroy(),(i=this._uniformBuffer)==null||i.destroy(),(r=this._materialBuffer)==null||r.destroy(),(a=this._shadowBuffer)==null||a.destroy(),this._vertexBuffer=null,this._indexBuffer=null,this._instanceBuffer=null,this._uniformBuffer=null,this._materialBuffer=null,this._bindGroup=null,this._shadowBuffer=null,this.gpuReady=!1}},W=class extends X{constructor(t){super();o(this,"lightType");o(this,"color",[1,1,1]);o(this,"intensity",1);this.lightType=t}},Z=class extends W{constructor(){super("directional");o(this,"direction",new v(-.5,-1,-.3))}},Q=class extends W{constructor(){super("point");o(this,"range",10)}},Bt=class extends W{constructor(){super("ambient"),this.intensity=.1}},ct=8,Y=16+ct*48;function Pt(s,t){t.fill(0);const e=Math.min(s.length,ct);t[0]=e;for(let n=0;n<e;n++){const i=s[n],r=4+n*12;i instanceof Z?(t[r]=i.direction.x,t[r+1]=i.direction.y,t[r+2]=i.direction.z,t[r+3]=0):i instanceof Q?(t[r]=i.position.x,t[r+1]=i.position.y,t[r+2]=i.position.z,t[r+3]=1):t[r+3]=2,t[r+4]=i.color[0],t[r+5]=i.color[1],t[r+6]=i.color[2],t[r+7]=i.intensity,i instanceof Q&&(t[r+8]=i.range)}}var V=class extends j{constructor(t){super();o(this,"type","standard");o(this,"metallic",0);o(this,"roughness",.5);o(this,"emissive",[0,0,0]);o(this,"emissiveIntensity",0);o(this,"albedoMap",null);t!=null&&t.color&&(this.color=t.color),(t==null?void 0:t.metallic)!==void 0&&(this.metallic=t.metallic),(t==null?void 0:t.roughness)!==void 0&&(this.roughness=t.roughness)}uniformFloats(){return 12}writeUniforms(t,e){t[e]=this.color[0],t[e+1]=this.color[1],t[e+2]=this.color[2],t[e+3]=this.color[3],t[e+4]=this.metallic,t[e+5]=this.roughness,t[e+6]=this.emissive[0],t[e+7]=this.emissive[1],t[e+8]=this.emissive[2],t[e+9]=this.emissiveIntensity,t[e+10]=0,t[e+11]=0}},et=new Map;function A(s,t,e){const n=e??t,i=et.get(n);if(i)return i;const r=s.createShaderModule({code:t,label:e});return et.set(n,r),r}var q={arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]},Mt=`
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
`,St=`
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
`,zt=`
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
`,Lt=`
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
`,Gt=`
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
`,At=`
struct Uniforms {
  lightMVP: mat4x4<f32>,
}

@group(0) @binding(0) var<uniform> u: Uniforms;

@vertex
fn vs_main(@location(0) position: vec3<f32>, @location(1) _normal: vec3<f32>) -> @builtin(position) vec4<f32> {
  return u.lightMVP * vec4<f32>(position, 1.0);
}
`,Dt=class{constructor(){o(this,"planes",Array.from({length:6},()=>({nx:0,ny:0,nz:0,d:0})))}update(s){const t=s.m;this.setPlane(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),this.setPlane(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),this.setPlane(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),this.setPlane(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),this.setPlane(4,t[2],t[6],t[10],t[14]),this.setPlane(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14])}setPlane(s,t,e,n,i){const r=Math.sqrt(t*t+e*e+n*n),a=this.planes[s];r>0?(a.nx=t/r,a.ny=e/r,a.nz=n/r,a.d=i/r):(a.nx=0,a.ny=0,a.nz=0,a.d=0)}containsAABB(s,t,e,n,i,r){for(let a=0;a<6;a++){const h=this.planes[a],d=h.nx>=0?n:s,u=h.ny>=0?i:t,c=h.nz>=0?r:e;if(h.nx*d+h.ny*u+h.nz*c+h.d<0)return!1}return!0}containsSphere(s,t,e,n){for(let i=0;i<6;i++){const r=this.planes[i];if(r.nx*s+r.ny*t+r.nz*e+r.d<-n)return!1}return!0}},It=class{constructor(s,t={}){o(this,"gpu");o(this,"depthTexture",null);o(this,"depthView",null);o(this,"lastWidth",0);o(this,"lastHeight",0);o(this,"clearColor");o(this,"unlitPipeline",null);o(this,"unlitBGL",null);o(this,"standardPipeline",null);o(this,"standardObjBGL",null);o(this,"standardLightBGL",null);o(this,"instancedUnlitPipeline",null);o(this,"instancedUnlitBGL",null);o(this,"instancedStandardPipeline",null);o(this,"instancedStandardObjBGL",null);o(this,"instancedShadowPipeline",null);o(this,"instancedShadowBGL",null);o(this,"shadowMapSize");o(this,"shadowPipeline",null);o(this,"shadowBGL",null);o(this,"shadowTexture",null);o(this,"shadowView",null);o(this,"shadowSampler",null);o(this,"lightBuffer",null);o(this,"lightBindGroup",null);o(this,"_frustum",new Dt);o(this,"_vpMatrix",new b);o(this,"_mvp",new b);o(this,"_view",new b);o(this,"_model",new b);o(this,"_normalMat",new b);o(this,"_lightVP",new b);o(this,"_lightMVP",new b);o(this,"_lightData",new Float32Array(8+Y/4));o(this,"_unlitData",new Float32Array(20));o(this,"_vertData",new Float32Array(48));o(this,"_matData",new Float32Array(12));o(this,"_instUnlitData",new Float32Array(20));o(this,"_instMatData",new Float32Array(12));o(this,"_packedLights",new Float32Array(Y/4));o(this,"_lightDir2",new v);o(this,"_lightPos2",new v);o(this,"_lightViewMat",new b);o(this,"_lightProjMat",new b);o(this,"_meshList",[]);o(this,"_instancedList",[]);this.gpu=s,this.clearColor=t.clearColor??[.1,.1,.12,1],this.shadowMapSize=t.shadowMapSize??1024,this.initPipelines()}initPipelines(){const{device:s,format:t}=this.gpu;this.unlitBGL=s.createBindGroupLayout({label:"unlit-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});const e=A(s,Mt,"lux-engine-unlit");this.unlitPipeline=this.buildPipeline("unlit",e,[this.unlitBGL],t),this.standardObjBGL=s.createBindGroupLayout({label:"standard-obj-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),this.standardLightBGL=s.createBindGroupLayout({label:"standard-light-bgl",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});const n=A(s,St,"lux-engine-standard");this.standardPipeline=this.buildPipeline("standard",n,[this.standardObjBGL,this.standardLightBGL],t),this.shadowBGL=s.createBindGroupLayout({label:"shadow-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]});const i=A(s,At,"lux-engine-shadow");this.shadowPipeline=this.buildShadowPipeline(i),this.shadowTexture=s.createTexture({size:{width:this.shadowMapSize,height:this.shadowMapSize},format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.shadowView=this.shadowTexture.createView(),this.shadowSampler=s.createSampler({compare:"less",magFilter:"linear",minFilter:"linear"}),this.instancedUnlitBGL=s.createBindGroupLayout({label:"inst-unlit-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const r=A(s,zt,"lux-engine-inst-unlit");this.instancedUnlitPipeline=this.buildPipeline("inst-unlit",r,[this.instancedUnlitBGL],t),this.instancedStandardObjBGL=s.createBindGroupLayout({label:"inst-standard-obj-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const a=A(s,Lt,"lux-engine-inst-standard");this.instancedStandardPipeline=this.buildPipeline("inst-standard",a,[this.instancedStandardObjBGL,this.standardLightBGL],t),this.instancedShadowBGL=s.createBindGroupLayout({label:"inst-shadow-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const h=A(s,Gt,"lux-engine-inst-shadow");this.instancedShadowPipeline=this.buildInstShadowPipeline(h);const d=(8+Y/4)*4;this.lightBuffer=S(s,d)}buildInstShadowPipeline(s){const t=this.gpu.device.createPipelineLayout({bindGroupLayouts:[this.instancedShadowBGL]});return this.gpu.device.createRenderPipeline({label:"inst-shadow-depth",layout:t,vertex:{module:s,entryPoint:"vs_main",buffers:[q]},primitive:{topology:"triangle-list",cullMode:"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:1.5}})}buildPipeline(s,t,e,n){const i=this.gpu.device.createPipelineLayout({bindGroupLayouts:e});return this.gpu.device.createRenderPipeline({label:s,layout:i,vertex:{module:t,entryPoint:"vs_main",buffers:[q]},fragment:{module:t,entryPoint:"fs_main",targets:[{format:n}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"}})}buildShadowPipeline(s){const t=this.gpu.device.createPipelineLayout({bindGroupLayouts:[this.shadowBGL]});return this.gpu.device.createRenderPipeline({label:"shadow-depth",layout:t,vertex:{module:s,entryPoint:"vs_main",buffers:[q]},primitive:{topology:"triangle-list",cullMode:"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:1.5}})}ensureDepthTexture(s,t){var e;s===this.lastWidth&&t===this.lastHeight&&this.depthTexture||((e=this.depthTexture)==null||e.destroy(),this.depthTexture=this.gpu.device.createTexture({size:{width:s,height:t},format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT}),this.depthView=this.depthTexture.createView(),this.lastWidth=s,this.lastHeight=t)}render(s,t,e){const{device:n,context:i,canvas:r}=this.gpu,a=(e==null?void 0:e.width)??r.width,h=(e==null?void 0:e.height)??r.height;if(a===0||h===0)return;e||this.ensureDepthTexture(a,h),t.updateProjection(a/h),this._view.copy(t.viewMatrix);const d=s.collectLights();this._meshList.length=0;for(const p of s.meshes())this._meshList.push(p);this._instancedList.length=0;for(const p of s.instancedMeshes())this._instancedList.push(p);const u=this._meshList,c=this._instancedList;this.uploadLightData(d,t),this._vpMatrix.copy(t.projectionMatrix).multiply(this._view),this._frustum.update(this._vpMatrix);const l=d.find(p=>p instanceof Z);l&&this.shadowPass(u,c,l,t);const f=(e==null?void 0:e.colorView)??i.getCurrentTexture().createView(),g=(e==null?void 0:e.depthView)??this.depthView,m=n.createCommandEncoder({label:"lux-engine-frame"}),w=m.beginRenderPass({colorAttachments:[{view:f,clearValue:{r:this.clearColor[0],g:this.clearColor[1],b:this.clearColor[2],a:this.clearColor[3]},loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:g,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const p of u)p.gpuReady||p.upload(n),!this.isMeshCulled(p)&&(p.material instanceof V?this.drawStandard(w,p,t):this.drawUnlit(w,p,t));for(const p of c)p.gpuReady||p.upload(n),p.count!==0&&(p.material instanceof V?this.drawInstancedStandard(w,p,t):this.drawInstancedUnlit(w,p,t));w.end(),n.queue.submit([m.finish()])}uploadLightData(s,t){const e=this._lightData;e.fill(0),e[0]=t.position.x,e[1]=t.position.y,e[2]=t.position.z,e[3]=0,e[4]=Math.min(s.length,8);const n=this._packedLights;n.fill(0),Pt(s,n);for(let i=0;i<n.length;i++)i<4||(e[4+i]=n[i]);z(this.gpu.device,this.lightBuffer,e),this.lightBindGroup=this.gpu.device.createBindGroup({layout:this.standardLightBGL,entries:[{binding:0,resource:{buffer:this.lightBuffer}}]})}shadowPass(s,t,e,n){const{device:i}=this.gpu,r=this._lightDir2.copy(e.direction).normalize(),a=this._lightPos2.copy(n.target).addScaled(r,-30);this._lightVP.identity();const h=this._lightViewMat.lookAt(a,n.target,v.UP),d=this._lightProjMat.orthographic(-15,15,-15,15,.1,60);this._lightVP.copy(d).multiply(h);const u=i.createCommandEncoder({label:"shadow-pass"}),c=u.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.shadowView,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});c.setPipeline(this.shadowPipeline);for(const l of s)l.gpuReady||l.upload(i),this._lightMVP.copy(this._lightVP).multiply(l.worldMatrix),l._shadowBuffer||(l._shadowBuffer=S(i,64)),z(i,l._shadowBuffer,this._lightMVP.m),l._shadowBindGroup||(l._shadowBindGroup=i.createBindGroup({layout:this.shadowBGL,entries:[{binding:0,resource:{buffer:l._shadowBuffer}}]})),c.setBindGroup(0,l._shadowBindGroup),c.setVertexBuffer(0,l._vertexBuffer),l._indexBuffer?(c.setIndexBuffer(l._indexBuffer,l._indexFormat),c.drawIndexed(l.indexCount)):c.draw(l.vertexCount);if(t.length>0){c.setPipeline(this.instancedShadowPipeline);for(const l of t){if(l.gpuReady||l.upload(i),l.count===0)continue;this.uploadInstanceBuffer(l),l._shadowBuffer||(l._shadowBuffer=S(i,64)),z(i,l._shadowBuffer,this._lightVP.m);const f=i.createBindGroup({layout:this.instancedShadowBGL,entries:[{binding:0,resource:{buffer:l._shadowBuffer}},{binding:1,resource:{buffer:l._instanceBuffer}}]});c.setBindGroup(0,f),c.setVertexBuffer(0,l._vertexBuffer),l._indexBuffer?(c.setIndexBuffer(l._indexBuffer,l._indexFormat),c.drawIndexed(l.indexCount,l.count)):c.draw(l.vertexCount,l.count)}}c.end(),i.queue.submit([u.finish()])}drawUnlit(s,t,e){const{device:n}=this.gpu;this._mvp.copy(e.projectionMatrix).multiply(this._view).multiply(t.worldMatrix);const i=this._unlitData;i.set(this._mvp.m,0);const r=t.material.color;i[16]=r[0],i[17]=r[1],i[18]=r[2],i[19]=r[3],t._uniformBuffer||(t._uniformBuffer=S(n,80)),z(n,t._uniformBuffer,i),t._bindGroup||(t._bindGroup=n.createBindGroup({layout:this.unlitBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}}]})),s.setPipeline(this.unlitPipeline),s.setBindGroup(0,t._bindGroup),s.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(s.setIndexBuffer(t._indexBuffer,t._indexFormat),s.drawIndexed(t.indexCount)):s.draw(t.vertexCount)}drawStandard(s,t,e){const{device:n}=this.gpu,i=t.material;this._mvp.copy(e.projectionMatrix).multiply(this._view).multiply(t.worldMatrix),this._model.copy(t.worldMatrix),this._normalMat.copy(this._model),this._normalMat.invert();const r=this._normalMat.m,a=this._vertData;a.set(this._mvp.m,0),a.set(this._model.m,16),a[32]=r[0],a[33]=r[4],a[34]=r[8],a[35]=r[12],a[36]=r[1],a[37]=r[5],a[38]=r[9],a[39]=r[13],a[40]=r[2],a[41]=r[6],a[42]=r[10],a[43]=r[14],a[44]=r[3],a[45]=r[7],a[46]=r[11],a[47]=r[15];const h=this._matData;i.writeUniforms(h,0),t._uniformBuffer||(t._uniformBuffer=S(n,192),t._materialBuffer=S(n,48)),z(n,t._uniformBuffer,a),z(n,t._materialBuffer,h),t._standardBindGroup||(t._standardBindGroup=n.createBindGroup({layout:this.standardObjBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._materialBuffer}}]})),s.setPipeline(this.standardPipeline),s.setBindGroup(0,t._standardBindGroup),s.setBindGroup(1,this.lightBindGroup),s.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(s.setIndexBuffer(t._indexBuffer,t._indexFormat),s.drawIndexed(t.indexCount)):s.draw(t.vertexCount)}isMeshCulled(s){s.computeBounds();const t=s.worldMatrix.m,e=s._localMin,n=s._localMax,i=(e.x+n.x)*.5,r=(e.y+n.y)*.5,a=(e.z+n.z)*.5,h=t[0]*i+t[4]*r+t[8]*a+t[12],d=t[1]*i+t[5]*r+t[9]*a+t[13],u=t[2]*i+t[6]*r+t[10]*a+t[14],c=n.x-e.x,l=n.y-e.y,f=n.z-e.z,g=Math.sqrt(c*c+l*l+f*f)*.5,m=Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]),w=Math.sqrt(t[4]*t[4]+t[5]*t[5]+t[6]*t[6]),p=Math.sqrt(t[8]*t[8]+t[9]*t[9]+t[10]*t[10]),P=Math.max(m,w,p),M=g*P;return!this._frustum.containsSphere(h,d,u,M)}uploadInstanceBuffer(s){var i;const{device:t}=this.gpu,e=s.matrixData,n=s.count*16*4;(!s._instanceBuffer||s._instanceBuffer.size<n)&&((i=s._instanceBuffer)==null||i.destroy(),s._instanceBuffer=t.createBuffer({size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),t.queue.writeBuffer(s._instanceBuffer,0,e.buffer,e.byteOffset,n)}drawInstancedUnlit(s,t,e){const{device:n}=this.gpu;this.uploadInstanceBuffer(t);const i=this._instUnlitData;this._mvp.copy(e.projectionMatrix).multiply(this._view),i.set(this._mvp.m,0);const r=t.material.color;i[16]=r[0],i[17]=r[1],i[18]=r[2],i[19]=r[3],t._uniformBuffer||(t._uniformBuffer=S(n,80)),z(n,t._uniformBuffer,i);const a=n.createBindGroup({layout:this.instancedUnlitBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._instanceBuffer}}]});s.setPipeline(this.instancedUnlitPipeline),s.setBindGroup(0,a),s.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(s.setIndexBuffer(t._indexBuffer,t._indexFormat),s.drawIndexed(t.indexCount,t.count)):s.draw(t.vertexCount,t.count)}drawInstancedStandard(s,t,e){const{device:n}=this.gpu,i=t.material;this.uploadInstanceBuffer(t),this._mvp.copy(e.projectionMatrix).multiply(this._view),t._uniformBuffer||(t._uniformBuffer=S(n,64)),z(n,t._uniformBuffer,this._mvp.m);const r=this._instMatData;i.writeUniforms(r,0),t._materialBuffer||(t._materialBuffer=S(n,48)),z(n,t._materialBuffer,r);const a=n.createBindGroup({layout:this.instancedStandardObjBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._materialBuffer}},{binding:2,resource:{buffer:t._instanceBuffer}}]});s.setPipeline(this.instancedStandardPipeline),s.setBindGroup(0,a),s.setBindGroup(1,this.lightBindGroup),s.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(s.setIndexBuffer(t._indexBuffer,t._indexFormat),s.drawIndexed(t.indexCount,t.count)):s.draw(t.vertexCount,t.count)}resize(s=devicePixelRatio){const{canvas:t}=this.gpu,e=Math.floor(t.clientWidth*s),n=Math.floor(t.clientHeight*s);(t.width!==e||t.height!==n)&&(t.width=e,t.height=n)}get device(){return this.gpu}get format(){return this.gpu.format}destroy(){var s,t,e;(s=this.depthTexture)==null||s.destroy(),(t=this.shadowTexture)==null||t.destroy(),(e=this.lightBuffer)==null||e.destroy(),this.gpu.device.destroy()}},D=class extends X{constructor(t,e){super();o(this,"geometry");o(this,"material");o(this,"_vertexBuffer",null);o(this,"_indexBuffer",null);o(this,"_indexFormat",null);o(this,"_uniformBuffer",null);o(this,"_materialBuffer",null);o(this,"_bindGroup",null);o(this,"_shadowBuffer",null);o(this,"_shadowBindGroup",null);o(this,"_standardBindGroup",null);o(this,"gpuReady",!1);o(this,"_localMin",new v);o(this,"_localMax",new v);o(this,"_boundsComputed",!1);this.geometry=t,e instanceof j?this.material=e:this.material=new K(e.color)}get vertexCount(){return this.geometry.vertices.length/6|0}get indexCount(){var t;return((t=this.geometry.indices)==null?void 0:t.length)??0}upload(t){this.gpuReady||(this._vertexBuffer=ht(t,this.geometry.vertices),this.geometry.indices&&(this._indexBuffer=lt(t,this.geometry.indices),this._indexFormat=this.geometry.indices instanceof Uint32Array?"uint32":"uint16"),this.gpuReady=!0)}computeBounds(){if(this._boundsComputed)return;const t=this.geometry.vertices;let e=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,h=-1/0;for(let d=0;d<t.length;d+=6){const u=t[d],c=t[d+1],l=t[d+2];u<e&&(e=u),u>r&&(r=u),c<n&&(n=c),c>a&&(a=c),l<i&&(i=l),l>h&&(h=l)}this._localMin.set(e,n,i),this._localMax.set(r,a,h),this._boundsComputed=!0}invalidateBindGroup(){this._bindGroup=null}destroy(){var t,e,n,i,r;(t=this._vertexBuffer)==null||t.destroy(),(e=this._indexBuffer)==null||e.destroy(),(n=this._uniformBuffer)==null||n.destroy(),(i=this._materialBuffer)==null||i.destroy(),(r=this._shadowBuffer)==null||r.destroy(),this._vertexBuffer=null,this._indexBuffer=null,this._uniformBuffer=null,this._materialBuffer=null,this._bindGroup=null,this._shadowBuffer=null,this._shadowBindGroup=null,this._standardBindGroup=null,this.gpuReady=!1}},Vt=class extends X{add(s){return this.addChild(s),this}remove(s){return this.removeChild(s),this}*meshes(){yield*this.collectType(this,D)}*instancedMeshes(){yield*this.collectType(this,bt)}collectLights(){const s=[];return this.gatherType(this,W,s),s}*collectType(s,t){s.updateWorldMatrix(),s instanceof t&&(yield s);for(const e of s.children)yield*this.collectType(e,t)}gatherType(s,t,e){s instanceof t&&e.push(s);for(const n of s.children)this.gatherType(n,t,e)}},Ut=class{constructor(){o(this,"projectionMatrix",new b);o(this,"viewMatrix",new b);o(this,"position",new v(0,0,5));o(this,"target",new v(0,0,0));o(this,"up",new v(0,1,0));o(this,"mode","perspective");o(this,"fov",60);o(this,"near",.1);o(this,"far",1e3);o(this,"orthoSize",10);o(this,"_lastAspect",0)}updateProjection(s){if(this.mode==="perspective")this.projectionMatrix.perspective(this.fov*vt,s,this.near,this.far);else{const t=this.orthoSize,e=t*s;this.projectionMatrix.orthographic(-e,e,-t,t,this.near,this.far)}this._lastAspect=s,this.viewMatrix.lookAt(this.position,this.target,this.up)}lookAt(s,t){return this.position.copy(s),this.target.copy(t),this}},ut=class I{constructor(t=32){o(this,"_words");const e=Math.max(1,Math.ceil(t/32));this._words=new Uint32Array(e)}get size(){return this._words.length*32}get count(){let t=0;for(let e=0;e<this._words.length;e++)t+=Tt(this._words[e]);return t}get isEmpty(){for(let t=0;t<this._words.length;t++)if(this._words[t]!==0)return!1;return!0}_grow(t){const e=(t>>>5)+1;if(e>this._words.length){const n=new Uint32Array(e);n.set(this._words),this._words=n}}set(t){return this._grow(t),this._words[t>>>5]|=1<<(t&31),this}clear(t){return t>>>5<this._words.length&&(this._words[t>>>5]&=~(1<<(t&31))),this}get(t){return t>>>5>=this._words.length?!1:(this._words[t>>>5]&1<<(t&31))!==0}toggle(t){return this._grow(t),this._words[t>>>5]^=1<<(t&31),this}setAll(){return this._words.fill(4294967295),this}clearAll(){return this._words.fill(0),this}containsAll(t){for(let e=0;e<t._words.length;e++)if(((e<this._words.length?this._words[e]:0)&t._words[e])!==t._words[e])return!1;return!0}and(t){const e=Math.min(this._words.length,t._words.length),n=new I(e*32);for(let i=0;i<e;i++)n._words[i]=this._words[i]&t._words[i];return n}or(t){const e=Math.max(this._words.length,t._words.length),n=new I(e*32);for(let i=0;i<e;i++)n._words[i]=(this._words[i]??0)|(t._words[i]??0);return n}xor(t){const e=Math.max(this._words.length,t._words.length),n=new I(e*32);for(let i=0;i<e;i++)n._words[i]=(this._words[i]??0)^(t._words[i]??0);return n}not(){const t=new I(this.size);for(let e=0;e<this._words.length;e++)t._words[e]=~this._words[e];return t}forEach(t){for(let e=0;e<this._words.length;e++){let n=this._words[e];for(;n!==0;){const i=n&-n,r=(e<<5)+Et(i);t(r),n^=i}}}toArray(){const t=[];return this.forEach(e=>t.push(e)),t}clone(){const t=new I(this.size);return t._words.set(this._words),t}equals(t){const e=Math.max(this._words.length,t._words.length);for(let n=0;n<e;n++)if((this._words[n]??0)!==(t._words[n]??0))return!1;return!0}toString(){const t=[];for(let e=this._words.length-1;e>=0;e--)t.push(this._words[e].toString(2).padStart(32,"0"));return t.join("")}};function Tt(s){return s=s-(s>>>1&1431655765),s=(s&858993459)+(s>>>2&858993459),(s+(s>>>4)&252645135)*16843009>>>24}function Et(s){return s===0?32:31-Math.clz32(s&-s)}var Rt=0,it=new Map;function H(s){let t=it.get(s);return t===void 0&&(t=Rt++,it.set(s,t)),t}function dt(s){const t=new ut;for(const e of s)t.set(H(e));return t}var kt=0,Ct=class{constructor(){o(this,"id");o(this,"mask",new ut);o(this,"components",new Map);o(this,"tag","");o(this,"alive",!0);this.id=kt++}add(s){const t=s.constructor,e=H(t);return this.components.set(e,s),this.mask.set(e),this}remove(s){const t=H(s);return this.components.delete(t),this.mask.clear(t),this}get(s){return this.components.get(H(s))}has(s){return this.mask.get(H(s))}},Nt=class{constructor(s){o(this,"mask");o(this,"entities",[]);o(this,"entitySet",new Set);this.mask=dt(s)}matches(s){return s.mask.containsAll(this.mask)}tryAdd(s){return!this.matches(s)||this.entitySet.has(s)?!1:(this.entities.push(s),this.entitySet.add(s),!0)}tryRemove(s){if(!this.entitySet.has(s))return;this.entitySet.delete(s);const t=this.entities.indexOf(s);t>=0&&(this.entities[t]=this.entities[this.entities.length-1],this.entities.pop())}refresh(s){this.matches(s)?this.tryAdd(s):this.tryRemove(s)}};function Ft(s){const t=new Map;for(const r of s)t.set(r.name,r);const e=new Set,n=[];function i(r){if(!e.has(r.name)){if(e.add(r.name),r.after)for(const a of r.after){const h=t.get(a);h&&i(h)}n.push(r)}}for(const r of s)i(r);return n}var Ot=class{constructor(){o(this,"entities",[]);o(this,"entitySet",new Set);o(this,"queries",new Map);o(this,"systems",[]);o(this,"ordered",[]);o(this,"systemsDirty",!1);o(this,"spawnQueue",[]);o(this,"destroyQueue",[])}spawn(){const s=new Ct;return this.spawnQueue.push(s),s}destroy(s){s.alive=!1,this.destroyQueue.push(s)}add(s){if(!this.entitySet.has(s)){this.entities.push(s),this.entitySet.add(s);for(const t of this.queries.values())t.tryAdd(s)}}remove(s){if(!this.entitySet.has(s))return;this.entitySet.delete(s);const t=this.entities.indexOf(s);t>=0&&(this.entities[t]=this.entities[this.entities.length-1],this.entities.pop());for(const e of this.queries.values())e.tryRemove(s)}refresh(s){for(const t of this.queries.values())t.refresh(s)}query(...s){const e=dt(s).toString();let n=this.queries.get(e);if(n)return n;n=new Nt(s),this.queries.set(e,n);for(const i of this.entities)n.tryAdd(i);return n}addSystem(s){var e;const t=this.query(...s.components);return this.systems.push({def:s,query:t}),this.systemsDirty=!0,(e=s.init)==null||e.call(s),this}removeSystem(s){var e,n;const t=this.systems.findIndex(i=>i.def.name===s);return t>=0&&((n=(e=this.systems[t].def).destroy)==null||n.call(e),this.systems.splice(t,1),this.systemsDirty=!0),this}update(s){for(const t of this.spawnQueue)this.add(t);if(this.spawnQueue.length=0,this.systemsDirty){const t=this.systems.map(n=>n.def),e=Ft(t);this.ordered=e.map(n=>this.systems.find(i=>i.def===n)),this.systemsDirty=!1}for(const t of this.ordered)t.def.update(t.query.entities,s);for(const t of this.destroyQueue)this.remove(t);this.destroyQueue.length=0}get allEntities(){return this.entities}get entityCount(){return this.entities.length}clear(){var s,t;for(const e of this.systems)(t=(s=e.def).destroy)==null||t.call(s);this.entities.length=0,this.entitySet.clear(),this.queries.clear(),this.systems.length=0,this.ordered.length=0,this.spawnQueue.length=0,this.destroyQueue.length=0}},Ht=class{constructor(){o(this,"ctx");o(this,"masterGain");o(this,"cache",new Map);o(this,"_volume",1);this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.connect(this.ctx.destination)}get volume(){return this._volume}set volume(s){this._volume=Math.max(0,Math.min(1,s)),this.masterGain.gain.setTargetAtTime(this._volume,this.ctx.currentTime,.01)}async resume(){this.ctx.state==="suspended"&&await this.ctx.resume()}async load(s,t){const e=t??s,n=this.cache.get(e);if(n)return{buffer:n,name:e};const r=await(await fetch(s)).arrayBuffer(),a=await this.ctx.decodeAudioData(r);return this.cache.set(e,a),{buffer:a,name:e}}async loadBuffer(s,t){const e=this.cache.get(t);if(e)return{buffer:e,name:t};const n=await this.ctx.decodeAudioData(s.slice(0));return this.cache.set(t,n),{buffer:n,name:t}}getClip(s){const t=this.cache.get(s);return t?{buffer:t,name:s}:void 0}play(s,t={}){const e=this.ctx.createBufferSource();e.buffer=s.buffer,e.loop=t.loop??!1,e.playbackRate.value=t.rate??1;const n=this.ctx.createGain();return n.gain.value=t.volume??1,e.connect(n),n.connect(this.masterGain),e.start(),e}play3D(s,t){const e=this.ctx.createBufferSource();e.buffer=s.buffer,e.loop=t.loop??!1,e.playbackRate.value=t.rate??1;const n=this.ctx.createPanner();n.panningModel="HRTF",n.distanceModel="inverse",n.maxDistance=t.maxDistance??50,n.rolloffFactor=t.rolloff??1,n.positionX.value=t.position[0],n.positionY.value=t.position[1],n.positionZ.value=t.position[2];const i=this.ctx.createGain();return i.gain.value=t.volume??1,e.connect(i),i.connect(n),n.connect(this.masterGain),e.start(),e}setListener(s,t,e){const n=this.ctx.listener;n.positionX&&(n.positionX.value=s[0],n.positionY.value=s[1],n.positionZ.value=s[2],n.forwardX.value=t[0],n.forwardY.value=t[1],n.forwardZ.value=t[2],n.upX.value=e[0],n.upY.value=e[1],n.upZ.value=e[2])}dispose(){this.cache.clear(),this.ctx.close()}},Xt=class{constructor(){o(this,"keysDown",new Set);o(this,"keysPressed",new Set);o(this,"keysReleased",new Set);o(this,"mouseDown",new Set);o(this,"mousePressed",new Set);o(this,"mouseReleased",new Set);o(this,"pointerX",0);o(this,"pointerY",0);o(this,"deltaX",0);o(this,"deltaY",0);o(this,"scrollDelta",0);o(this,"actions",new Map);o(this,"axes",new Map);o(this,"target",null);o(this,"gamepads",[]);o(this,"_onKeyDown",s=>{this.keysDown.has(s.code)||this.keysPressed.add(s.code),this.keysDown.add(s.code)});o(this,"_onKeyUp",s=>{this.keysDown.delete(s.code),this.keysReleased.add(s.code)});o(this,"_onPointerMove",s=>{this.pointerX=s.clientX,this.pointerY=s.clientY,this.deltaX+=s.movementX,this.deltaY+=s.movementY});o(this,"_onPointerDown",s=>{this.mouseDown.has(s.button)||this.mousePressed.add(s.button),this.mouseDown.add(s.button)});o(this,"_onPointerUp",s=>{this.mouseDown.delete(s.button),this.mouseReleased.add(s.button)});o(this,"_onWheel",s=>{this.scrollDelta+=s.deltaY});o(this,"_onContextMenu",s=>{s.preventDefault()})}get pointerLocked(){return document.pointerLockElement!=null}attach(s){this.target=s,window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),s.addEventListener("pointermove",this._onPointerMove),s.addEventListener("pointerdown",this._onPointerDown),s.addEventListener("pointerup",this._onPointerUp),s.addEventListener("wheel",this._onWheel,{passive:!0}),s.addEventListener("contextmenu",this._onContextMenu)}detach(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.target&&(this.target.removeEventListener("pointermove",this._onPointerMove),this.target.removeEventListener("pointerdown",this._onPointerDown),this.target.removeEventListener("pointerup",this._onPointerUp),this.target.removeEventListener("wheel",this._onWheel),this.target.removeEventListener("contextmenu",this._onContextMenu)),this.target=null}requestPointerLock(){var s;(s=this.target)==null||s.requestPointerLock()}exitPointerLock(){document.exitPointerLock()}bindAction(s,t){this.actions.set(s,t)}bindAxis(s,t){this.axes.set(s,t)}isDown(s){var e,n,i;const t=this.actions.get(s);if(!t)return!1;if((e=t.keys)!=null&&e.some(r=>this.keysDown.has(r))||(n=t.mouse)!=null&&n.some(r=>this.mouseDown.has(r)))return!0;if(t.gamepadButtons){for(const r of this.gamepads)if(r){for(const a of t.gamepadButtons)if((i=r.buttons[a])!=null&&i.pressed)return!0}}return!1}isPressed(s){var e,n;const t=this.actions.get(s);return t?!!((e=t.keys)!=null&&e.some(i=>this.keysPressed.has(i))||(n=t.mouse)!=null&&n.some(i=>this.mousePressed.has(i))):!1}isReleased(s){var e,n;const t=this.actions.get(s);return t?!!((e=t.keys)!=null&&e.some(i=>this.keysReleased.has(i))||(n=t.mouse)!=null&&n.some(i=>this.mouseReleased.has(i))):!1}keyDown(s){return this.keysDown.has(s)}getAxis(s){const t=this.axes.get(s);if(!t)return 0;if(t.keys){const e=this.keysDown.has(t.keys[0])?1:0,n=this.keysDown.has(t.keys[1])?1:0;if(e||n)return e-n}if(t.gamepadAxis!==void 0){const e=t.deadZone??.1;for(const n of this.gamepads){if(!n)continue;const i=n.axes[t.gamepadAxis]??0;if(Math.abs(i)>e)return i}}return 0}update(){var t;this.keysPressed.clear(),this.keysReleased.clear(),this.mousePressed.clear(),this.mouseReleased.clear(),this.deltaX=0,this.deltaY=0,this.scrollDelta=0;const s=((t=navigator.getGamepads)==null?void 0:t.call(navigator))??[];this.gamepads=Array.from(s)}dispose(){this.detach(),this.actions.clear(),this.axes.clear()}},jt=class{constructor(){o(this,"rapier");o(this,"world");o(this,"_initialized",!1);o(this,"_tmpVec");o(this,"_tmpVec2")}get initialized(){return this._initialized}async init(s={}){const t=await wt(()=>import("./rapier.es-DVCvfZ9g.js"),[]);await t.init(),this.rapier=t;const e=s.gravity??[0,-9.81,0];this._tmpVec=new t.Vector3(0,0,0),this._tmpVec2=new t.Vector3(0,0,0),this.world=new t.World(new t.Vector3(e[0],e[1],e[2])),this._initialized=!0}step(){this.world.step()}setGravity(s,t,e){const n=this._tmpVec;n.x=s,n.y=t,n.z=e,this.world.gravity=n}createBody(s,t,e){let n;switch(s){case"dynamic":n=this.rapier.RigidBodyDesc.dynamic();break;case"static":n=this.rapier.RigidBodyDesc.fixed();break;case"kinematic":n=this.rapier.RigidBodyDesc.kinematicPositionBased();break}return n.setTranslation(t[0],t[1],t[2]),e&&n.setRotation({x:e[0],y:e[1],z:e[2],w:e[3]}),this.world.createRigidBody(n).handle}createCollider(s,t,e=0,n=.5){const i=this.world.getRigidBody(s);if(!i)return;let r;switch(t.type){case"box":r=this.rapier.ColliderDesc.cuboid(...t.halfExtents);break;case"sphere":r=this.rapier.ColliderDesc.ball(t.radius);break;case"capsule":r=this.rapier.ColliderDesc.capsule(t.halfHeight,t.radius);break;case"cylinder":r=this.rapier.ColliderDesc.cylinder(t.halfHeight,t.radius);break}r.setRestitution(e),r.setFriction(n),this.world.createCollider(r,i)}getPosition(s){const t=this.world.getRigidBody(s);if(!t)return[0,0,0];const e=t.translation();return[e.x,e.y,e.z]}getRotation(s){const t=this.world.getRigidBody(s);if(!t)return[0,0,0,1];const e=t.rotation();return[e.x,e.y,e.z,e.w]}setPosition(s,t,e,n){const i=this.world.getRigidBody(s);if(!i)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,i.setTranslation(r,!0)}applyForce(s,t,e,n){const i=this.world.getRigidBody(s);if(!i)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,i.addForce(r,!0)}applyImpulse(s,t,e,n){const i=this.world.getRigidBody(s);if(!i)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,i.applyImpulse(r,!0)}setLinearVelocity(s,t,e,n){const i=this.world.getRigidBody(s);if(!i)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=n,i.setLinvel(r,!0)}getLinearVelocity(s){const t=this.world.getRigidBody(s);if(!t)return[0,0,0];const e=t.linvel();return[e.x,e.y,e.z]}raycast(s,t,e){var u;const n=this._tmpVec;n.x=s[0],n.y=s[1],n.z=s[2];const i=this._tmpVec2;i.x=t[0],i.y=t[1],i.z=t[2];const r=new this.rapier.Ray(n,i),a=this.world.castRayAndGetNormal(r,e,!0);if(!a)return null;const h=r.pointAt(a.timeOfImpact),d=a.normal;return{point:[h.x,h.y,h.z],normal:[d.x,d.y,d.z],distance:a.timeOfImpact,bodyHandle:((u=a.collider.parent())==null?void 0:u.handle)??-1}}removeBody(s){const t=this.world.getRigidBody(s);t&&this.world.removeRigidBody(t)}dispose(){this.world.free()}},Wt=class ft{constructor(t,e,n,i,r){o(this,"gpu");o(this,"renderer");o(this,"scene");o(this,"camera");o(this,"ecs");o(this,"audio");o(this,"input");o(this,"physics");o(this,"canvas");o(this,"running",!1);o(this,"animFrameId",0);o(this,"lastTime",0);o(this,"accumulator",0);o(this,"fixedDt");o(this,"maxSubSteps");o(this,"_aspect",1);o(this,"time",0);o(this,"dt",0);o(this,"fps",0);o(this,"onFixedUpdate",null);o(this,"onUpdate",null);o(this,"onLateUpdate",null);o(this,"loop",()=>{var i,r,a,h;if(!this.running)return;this.animFrameId=requestAnimationFrame(this.loop);const t=performance.now()/1e3,e=Math.min(t-this.lastTime,.1);this.lastTime=t,this.dt=e,this.time+=e,this.fps=e>0?1/e:0,this.accumulator+=e;let n=0;for(;this.accumulator>=this.fixedDt&&n<this.maxSubSteps;)(i=this.physics)==null||i.step(),this.ecs.update(this.fixedDt),(r=this.onFixedUpdate)==null||r.call(this,this.fixedDt),this.accumulator-=this.fixedDt,n++;(a=this.onUpdate)==null||a.call(this,e),this.renderer.render(this.scene,this.camera),(h=this.onLateUpdate)==null||h.call(this,e),this.input.update()});this.gpu=t,this.canvas=t.canvas,this.renderer=new It(t,e),this.scene=new Vt,this.camera=new Ut,this.ecs=new Ot,this.audio=new Ht,this.input=new Xt,this.physics=n,this.fixedDt=i,this.maxSubSteps=r,this.input.attach(this.canvas)}static async create(t){if(!rt())throw new Error("WebGPU is not supported in this browser.");const e=typeof t.canvas=="string"?document.querySelector(t.canvas):t.canvas;if(!e)throw new Error("Canvas element not found.");const n=await xt({...t.device,canvas:e});let i=null;return t.physics!==!1&&(i=new jt,await i.init(typeof t.physics=="object"?t.physics:void 0)),new ft(n,t.renderer,i,t.fixedTimestep??1/60,t.maxSubSteps??5)}start(){this.running||(this.running=!0,this.lastTime=performance.now()/1e3,this.accumulator=0,this.audio.resume(),this.loop())}stop(){this.running=!1,this.animFrameId&&(cancelAnimationFrame(this.animFrameId),this.animFrameId=0)}resize(t,e){this.canvas.width=t,this.canvas.height=e,this._aspect=t/e,this.camera.updateProjection(this._aspect)}dispose(){var t;this.stop(),this.input.dispose(),this.audio.dispose(),(t=this.physics)==null||t.dispose(),this.ecs.clear()}};function st(s=1,t=1,e=1){const n=s*.5,i=t*.5,r=e*.5,a=new Float32Array([-n,-i,r,0,0,1,n,-i,r,0,0,1,n,i,r,0,0,1,-n,i,r,0,0,1,n,-i,-r,0,0,-1,-n,-i,-r,0,0,-1,-n,i,-r,0,0,-1,n,i,-r,0,0,-1,-n,i,r,0,1,0,n,i,r,0,1,0,n,i,-r,0,1,0,-n,i,-r,0,1,0,-n,-i,-r,0,-1,0,n,-i,-r,0,-1,0,n,-i,r,0,-1,0,-n,-i,r,0,-1,0,n,-i,r,1,0,0,n,-i,-r,1,0,0,n,i,-r,1,0,0,n,i,r,1,0,0,-n,-i,-r,-1,0,0,-n,-i,r,-1,0,0,-n,i,r,-1,0,0,-n,i,-r,-1,0,0]),h=new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11,12,13,14,12,14,15,16,17,18,16,18,19,20,21,22,20,22,23]);return{vertices:a,indices:h}}function Yt(s=1,t=1){const e=s*.5,n=t*.5,i=new Float32Array([-e,0,n,0,1,0,e,0,n,0,1,0,e,0,-n,0,1,0,-e,0,-n,0,1,0]),r=new Uint16Array([0,1,2,0,2,3]);return{vertices:i,indices:r}}function nt(s=.5,t=32,e=16){const n=[],i=[];for(let r=0;r<=e;r++){const a=r/e*Math.PI,h=Math.sin(a),d=Math.cos(a);for(let u=0;u<=t;u++){const c=u/t*Math.PI*2,l=Math.sin(c),g=Math.cos(c)*h,m=d,w=l*h;n.push(g*s,m*s,w*s,g,m,w)}}for(let r=0;r<e;r++)for(let a=0;a<t;a++){const h=r*(t+1)+a,d=h+t+1;i.push(h,d,h+1),i.push(d,d+1,h+1)}return{vertices:new Float32Array(n),indices:new Uint16Array(i)}}var y;y=class{constructor(t=0,e=0,n=0,i=1){this.r=t,this.g=e,this.b=n,this.a=i}static fromHex(t){let e=t.startsWith("#")?t.slice(1):t;(e.length===3||e.length===4)&&(e=e.split("").map(h=>h+h).join(""));const n=parseInt(e.slice(0,2),16)/255,i=parseInt(e.slice(2,4),16)/255,r=parseInt(e.slice(4,6),16)/255,a=e.length===8?parseInt(e.slice(6,8),16)/255:1;return new y(n,i,r,a)}static fromHSL(t,e,n,i=1){t=(t%360+360)%360;const r=(1-Math.abs(2*n-1))*e,a=r*(1-Math.abs(t/60%2-1)),h=n-r/2;let d=0,u=0,c=0;return t<60?(d=r,u=a):t<120?(d=a,u=r):t<180?(u=r,c=a):t<240?(u=a,c=r):t<300?(d=a,c=r):(d=r,c=a),new y(d+h,u+h,c+h,i)}static lerp(t,e,n){return new y(t.r+(e.r-t.r)*n,t.g+(e.g-t.g)*n,t.b+(e.b-t.b)*n,t.a+(e.a-t.a)*n)}toHex(){const t=Math.round(this.r*255).toString(16).padStart(2,"0"),e=Math.round(this.g*255).toString(16).padStart(2,"0"),n=Math.round(this.b*255).toString(16).padStart(2,"0");if(this.a<1){const i=Math.round(this.a*255).toString(16).padStart(2,"0");return`#${t}${e}${n}${i}`}return`#${t}${e}${n}`}toHSL(){const t=Math.max(this.r,this.g,this.b),e=Math.min(this.r,this.g,this.b),n=(t+e)/2,i=t-e;if(i===0)return{h:0,s:0,l:n};const r=n>.5?i/(2-t-e):i/(t+e);let a=0;return t===this.r?a=((this.g-this.b)/i+(this.g<this.b?6:0))*60:t===this.g?a=((this.b-this.r)/i+2)*60:a=((this.r-this.g)/i+4)*60,{h:a,s:r,l:n}}toArray(){return[this.r,this.g,this.b,this.a]}set(t,e,n,i=this.a){return this.r=t,this.g=e,this.b=n,this.a=i,this}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this.a=t.a,this}clone(){return new y(this.r,this.g,this.b,this.a)}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this.a+=(t.a-this.a)*e,this}brighten(t){return this.r=Math.min(1,this.r+t),this.g=Math.min(1,this.g+t),this.b=Math.min(1,this.b+t),this}darken(t){return this.r=Math.max(0,this.r-t),this.g=Math.max(0,this.g-t),this.b=Math.max(0,this.b-t),this}},o(y,"WHITE",new y(1,1,1,1)),o(y,"BLACK",new y(0,0,0,1)),o(y,"RED",new y(1,0,0,1)),o(y,"GREEN",new y(0,1,0,1)),o(y,"BLUE",new y(0,0,1,1)),o(y,"TRANSPARENT",new y(0,0,0,0));var B;B=class{constructor(t,e){o(this,"min");o(this,"max");this.min=t,this.max=e}get span(){return this.max-this.min}get center(){return(this.min+this.max)*.5}contains(t){return t>=this.min&&t<=this.max}clamp(t){return Math.max(this.min,Math.min(this.max,t))}lerp(t){return this.min+t*(this.max-this.min)}inverseLerp(t){const e=this.span;return e===0?0:(t-this.min)/e}map(t,e){const n=this.inverseLerp(t);return e.lerp(n)}random(){return this.min+Math.random()*this.span}overlaps(t){return this.min<=t.max&&this.max>=t.min}intersection(t){const e=Math.max(this.min,t.min),n=Math.min(this.max,t.max);return e>n?null:new B(e,n)}union(t){return new B(Math.min(this.min,t.min),Math.max(this.max,t.max))}expand(t){return new B(this.min-t,this.max+t)}equals(t){return this.min===t.min&&this.max===t.max}},o(B,"UNIT",new B(0,1)),o(B,"SYMMETRIC",new B(-1,1));const qt=document.getElementById("hud");async function $t(){const s=await Wt.create({canvas:"#canvas",renderer:{clearColor:[.05,.05,.08,1]},physics:!1}),t=()=>s.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",t),t(),s.camera.position.set(5,4,7),s.camera.target.set(0,.5,0),s.camera.fov=45;const e=new Z;e.direction.set(-.5,-1,-.3),e.color=[1,.95,.9],e.intensity=2.5,s.scene.add(e);const n=new Bt;n.color=[.4,.45,.6],n.intensity=.3,s.scene.add(n);const i=new Q;i.setPosition(3,2,0),i.color=[1,.2,.1],i.intensity=3,i.range=8,s.scene.add(i);const r=new D(Yt(12,12),new V({color:[.3,.3,.28,1],roughness:.9,metallic:0}));s.scene.add(r);const a=new D(nt(.8,48,24),new V({color:[.95,.93,.88,1],roughness:.15,metallic:1}));a.setPosition(0,.8,0),s.scene.add(a);const h=new D(st(1.2,1.2,1.2),new V({color:[.8,.2,.15,1],roughness:.8,metallic:0}));h.setPosition(-2.5,.6,-1),s.scene.add(h);const d=new D(st(1,1,1),new V({color:[.15,.6,.9,1],roughness:.1,metallic:.3}));d.setPosition(2.5,.5,-.5),s.scene.add(d);const u=new D(nt(.15,16,8),new K([1,.3,.1,1]));u.setPosition(3,2,0),s.scene.add(u),s.input.bindAxis("horizontal",{keys:["KeyD","KeyA"]}),s.input.bindAxis("vertical",{keys:["KeyW","KeyS"]}),s.onUpdate=c=>{const l=s.time;h.rotateY(c*.8),d.rotateY(-c*1.2),i.setPosition(Math.cos(l*.7)*3,2+Math.sin(l*1.2)*.5,Math.sin(l*.7)*2),u.setPosition(i.position.x,i.position.y,i.position.z);const f=s.input.getAxis("horizontal"),g=s.input.getAxis("vertical");if(f||g){const m=s.camera.position;s.camera.position.set(m.x+f*c*5,m.y,m.z-g*c*5)}qt.textContent=`FPS: ${s.fps.toFixed(0)} | WASD to move camera`},s.start()}$t().catch(console.error);
