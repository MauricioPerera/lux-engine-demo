var ae=Object.defineProperty;var le=(i,t,e)=>t in i?ae(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var o=(i,t,e)=>le(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))s(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&s(a)}).observe(document,{childList:!0,subtree:!0});function e(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(n){if(n.ep)return;n.ep=!0;const r=e(n);fetch(n.href,r)}})();const ce="modulepreload",he=function(i){return"/lux-engine-demo/"+i},Vt={},ue=function(t,e,s){let n=Promise.resolve();if(e&&e.length>0){let a=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(c=>({status:"fulfilled",value:c}),c=>({status:"rejected",reason:c}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),d=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));n=a(e.map(u=>{if(u=he(u),u in Vt)return;Vt[u]=!0;const h=u.endsWith(".css"),c=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${c}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":ce,h||(f.as="script"),f.crossOrigin="",f.href=u,d&&f.setAttribute("nonce",d),document.head.appendChild(f),h)return new Promise((v,m)=>{f.addEventListener("load",v),f.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=a,window.dispatchEvent(l),!l.defaultPrevented)throw a}return n.then(a=>{for(const l of a||[])l.status==="rejected"&&r(l.reason);return t().catch(r)})};function Qt(){return typeof navigator<"u"&&"gpu"in navigator}async function de(i={}){if(!Qt())throw new Error("WebGPU is not supported in this browser. Try Chrome 113+, Firefox 145+, or Safari 18.2+.");const t=await navigator.gpu.requestAdapter({powerPreference:i.powerPreference??"high-performance"});if(!t)throw new Error("No GPU adapter found. Your GPU may not support WebGPU.");const e=await t.requestDevice({requiredFeatures:i.requiredFeatures});e.lost.then(a=>{console.error(`GPU device lost: ${a.message}`),a.reason});const s=i.canvas??document.createElement("canvas"),n=s.getContext("webgpu");if(!n)throw new Error("Failed to get WebGPU context from canvas.");const r=navigator.gpu.getPreferredCanvasFormat();return n.configure({device:e,format:r,alphaMode:"premultiplied"}),{adapter:t,device:e,format:r,context:n,canvas:s,limits:e.limits}}var L,E=(L=class{constructor(t=0,e=0,s=0){this.x=t,this.y=e,this.z=s}set(t,e,s){return this.x=t,this.y=e,this.z=s,this}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}clone(){return new L(this.x,this.y,this.z)}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}mul(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}scale(t){return this.x*=t,this.y*=t,this.z*=t,this}addScaled(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}cross(t){const e=this.x,s=this.y,n=this.z;return this.x=s*t.z-n*t.y,this.y=n*t.x-e*t.z,this.z=e*t.y-s*t.x,this}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.lengthSq())}distanceTo(t){const e=this.x-t.x,s=this.y-t.y,n=this.z-t.z;return Math.sqrt(e*e+s*s+n*n)}distanceToSq(t){const e=this.x-t.x,s=this.y-t.y,n=this.z-t.z;return e*e+s*s+n*n}normalize(){const t=this.length();return t>0&&this.scale(1/t),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}toArray(){return[this.x,this.y,this.z]}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}writeF32(t,e=0){t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z}},o(L,"ZERO",Object.freeze(new L(0,0,0))),o(L,"ONE",Object.freeze(new L(1,1,1))),o(L,"UP",Object.freeze(new L(0,1,0))),o(L,"RIGHT",Object.freeze(new L(1,0,0))),o(L,"FORWARD",Object.freeze(new L(0,0,-1))),L),fe=1e-6,me=Math.PI/180,gt=class Jt{constructor(t=0,e=0,s=0,n=1){this.x=t,this.y=e,this.z=s,this.w=n}identity(){return this.x=0,this.y=0,this.z=0,this.w=1,this}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}clone(){return new Jt(this.x,this.y,this.z,this.w)}setAxisAngle(t,e){const s=e*.5,n=Math.sin(s);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(s),this}setEuler(t,e,s){const n=t*.5,r=e*.5,a=s*.5,l=Math.sin(n),d=Math.cos(n),u=Math.sin(r),h=Math.cos(r),c=Math.sin(a),f=Math.cos(a);return this.x=l*h*f+d*u*c,this.y=d*u*f-l*h*c,this.z=d*h*c+l*u*f,this.w=d*h*f-l*u*c,this}multiply(t){const e=this.x,s=this.y,n=this.z,r=this.w;return this.x=r*t.x+e*t.w+s*t.z-n*t.y,this.y=r*t.y-e*t.z+s*t.w+n*t.x,this.z=r*t.z+e*t.y-s*t.x+n*t.w,this.w=r*t.w-e*t.x-s*t.y-n*t.z,this}normalize(){let t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w;return t>0&&(t=1/Math.sqrt(t),this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}slerp(t,e){let s=this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w,n=t.x,r=t.y,a=t.z,l=t.w;s<0&&(s=-s,n=-n,r=-r,a=-a,l=-l);let d,u;if(1-s>fe){const h=Math.acos(s),c=Math.sin(h);d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c}else d=1-e,u=e;return this.x=d*this.x+u*n,this.y=d*this.y+u*r,this.z=d*this.z+u*a,this.w=d*this.w+u*l,this}invert(){const t=this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w,e=t>0?1/t:0;return this.x=-this.x*e,this.y=-this.y*e,this.z=-this.z*e,this.w=this.w*e,this}toArray(){return[this.x,this.y,this.z,this.w]}},k=class te{constructor(){o(this,"m");this.m=new Float32Array(16),this.m[0]=1,this.m[5]=1,this.m[10]=1,this.m[15]=1}identity(){return this.m.fill(0),this.m[0]=1,this.m[5]=1,this.m[10]=1,this.m[15]=1,this}copy(t){return this.m.set(t.m),this}clone(){const t=new te;return t.m.set(this.m),t}multiply(t){const e=this.m,s=t.m,n=new Float32Array(16);for(let r=0;r<4;r++)for(let a=0;a<4;a++)n[r*4+a]=e[a]*s[r*4]+e[4+a]*s[r*4+1]+e[8+a]*s[r*4+2]+e[12+a]*s[r*4+3];return this.m.set(n),this}compose(t,e,s){const n=this.m,r=e.x,a=e.y,l=e.z,d=e.w,u=r+r,h=a+a,c=l+l,f=r*u,v=r*h,m=r*c,_=a*h,g=a*c,D=l*c,U=d*u,N=d*h,p=d*c;return n[0]=(1-(_+D))*s.x,n[1]=(v+p)*s.x,n[2]=(m-N)*s.x,n[3]=0,n[4]=(v-p)*s.y,n[5]=(1-(f+D))*s.y,n[6]=(g+U)*s.y,n[7]=0,n[8]=(m+N)*s.z,n[9]=(g-U)*s.z,n[10]=(1-(f+_))*s.z,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}perspective(t,e,s,n){const r=1/Math.tan(t*.5),a=this.m;return a.fill(0),a[0]=r/e,a[5]=r,a[10]=n/(s-n),a[11]=-1,a[14]=s*n/(s-n),this}orthographic(t,e,s,n,r,a){const l=this.m;l.fill(0);const d=1/(t-e),u=1/(s-n),h=1/(r-a);return l[0]=-2*d,l[5]=-2*u,l[10]=h,l[12]=(t+e)*d,l[13]=(n+s)*u,l[14]=r*h,l[15]=1,this}lookAt(t,e,s){let n=e.x-t.x,r=e.y-t.y,a=e.z-t.z,l=Math.sqrt(n*n+r*r+a*a);l>0&&(n/=l,r/=l,a/=l);let d=r*s.z-a*s.y,u=a*s.x-n*s.z,h=n*s.y-r*s.x;l=Math.sqrt(d*d+u*u+h*h),l>0&&(d/=l,u/=l,h/=l);const c=u*a-h*r,f=h*n-d*a,v=d*r-u*n,m=this.m;return m[0]=d,m[1]=c,m[2]=-n,m[3]=0,m[4]=u,m[5]=f,m[6]=-r,m[7]=0,m[8]=h,m[9]=v,m[10]=-a,m[11]=0,m[12]=-(d*t.x+u*t.y+h*t.z),m[13]=-(c*t.x+f*t.y+v*t.z),m[14]=n*t.x+r*t.y+a*t.z,m[15]=1,this}invert(){const t=this.m,e=t[0],s=t[1],n=t[2],r=t[3],a=t[4],l=t[5],d=t[6],u=t[7],h=t[8],c=t[9],f=t[10],v=t[11],m=t[12],_=t[13],g=t[14],D=t[15],U=e*l-s*a,N=e*d-n*a,p=e*u-r*a,M=s*d-n*l,B=s*u-r*l,S=n*u-r*d,I=h*_-c*m,V=h*g-f*m,W=h*D-v*m,C=c*g-f*_,j=c*D-v*_,Y=f*D-v*g;let b=U*Y-N*j+p*C+M*W-B*V+S*I;return Math.abs(b)<1e-10?!1:(b=1/b,t[0]=(l*Y-d*j+u*C)*b,t[1]=(n*j-s*Y-r*C)*b,t[2]=(_*S-g*B+D*M)*b,t[3]=(f*B-c*S-v*M)*b,t[4]=(d*W-a*Y-u*V)*b,t[5]=(e*Y-n*W+r*V)*b,t[6]=(g*p-m*S-D*N)*b,t[7]=(h*S-f*p+v*N)*b,t[8]=(a*j-l*W+u*I)*b,t[9]=(s*W-e*j-r*I)*b,t[10]=(m*B-_*p+D*U)*b,t[11]=(c*p-h*B-v*U)*b,t[12]=(l*V-a*C-d*I)*b,t[13]=(e*C-s*V+n*I)*b,t[14]=(_*N-m*M-g*U)*b,t[15]=(h*M-c*N+f*U)*b,!0)}translate(t,e,s){const n=this.m;return n[12]+=n[0]*t+n[4]*e+n[8]*s,n[13]+=n[1]*t+n[5]*e+n[9]*s,n[14]+=n[2]*t+n[6]*e+n[10]*s,n[15]+=n[3]*t+n[7]*e+n[11]*s,this}scale(t,e,s){const n=this.m;return n[0]*=t,n[1]*=t,n[2]*=t,n[3]*=t,n[4]*=e,n[5]*=e,n[6]*=e,n[7]*=e,n[8]*=s,n[9]*=s,n[10]*=s,n[11]*=s,this}rotateY(t){const e=Math.sin(t),s=Math.cos(t),n=this.m,r=n[0],a=n[1],l=n[2],d=n[3],u=n[8],h=n[9],c=n[10],f=n[11];return n[0]=r*s+u*e,n[1]=a*s+h*e,n[2]=l*s+c*e,n[3]=d*s+f*e,n[8]=u*s-r*e,n[9]=h*s-a*e,n[10]=c*s-l*e,n[11]=f*s-d*e,this}},Rt=new k,wt=class{constructor(){o(this,"position",new E);o(this,"rotation",new gt);o(this,"scale",new E(1,1,1));o(this,"worldMatrix",new k);o(this,"parent",null);o(this,"children",[]);o(this,"_dirty",!0)}addChild(i){return i.parent&&i.parent.removeChild(i),i.parent=this,this.children.push(i),i.markDirty(),this}removeChild(i){const t=this.children.indexOf(i);return t>=0&&(this.children.splice(t,1),i.parent=null),this}markDirty(){if(!this._dirty){this._dirty=!0;for(const i of this.children)i.markDirty()}}updateWorldMatrix(){if(this._dirty){this.worldMatrix.compose(this.position,this.rotation,this.scale),this.parent&&(Rt.copy(this.worldMatrix),this.worldMatrix.copy(this.parent.worldMatrix).multiply(Rt)),this._dirty=!1;for(const i of this.children)i._dirty=!0,i.updateWorldMatrix()}}setPosition(i,t,e){return this.position.set(i,t,e),this.markDirty(),this}rotateY(i){const t=new gt().setAxisAngle({x:0,y:1,z:0},i);return this.rotation.multiply(t),this.markDirty(),this}},vt=class{constructor(){o(this,"color",[1,1,1,1])}},tt=class extends vt{constructor(t){super();o(this,"type","unlit");t&&(this.color=t)}uniformFloats(){return 4}writeUniforms(t,e){t[e]=this.color[0],t[e+1]=this.color[1],t[e+2]=this.color[2],t[e+3]=this.color[3]}};function ee(i,t){const e=i.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return new Float32Array(e.getMappedRange()).set(t),e.unmap(),e}function ie(i,t){const e=i.createBuffer({size:t.byteLength,usage:GPUBufferUsage.INDEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0});return t instanceof Uint16Array?new Uint16Array(e.getMappedRange()).set(t):new Uint32Array(e.getMappedRange()).set(t),e.unmap(),e}function X(i,t){const e=Math.ceil(t/16)*16;return i.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}function H(i,t,e,s=0){i.queue.writeBuffer(t,s,e.buffer,e.byteOffset,e.byteLength)}var At=class extends wt{constructor(t,e,s){super();o(this,"geometry");o(this,"material");o(this,"maxCount");o(this,"_count");o(this,"_matrices");o(this,"_positions");o(this,"_rotations");o(this,"_scales");o(this,"_matrixDirty",!0);o(this,"_vertexBuffer",null);o(this,"_indexBuffer",null);o(this,"_indexFormat",null);o(this,"_instanceBuffer",null);o(this,"_uniformBuffer",null);o(this,"_materialBuffer",null);o(this,"_bindGroup",null);o(this,"_shadowBuffer",null);o(this,"gpuReady",!1);o(this,"_localMin",new E);o(this,"_localMax",new E);o(this,"_boundsComputed",!1);this.geometry=t,this.material=e instanceof vt?e:new tt(e.color),this.maxCount=s,this._count=s,this._matrices=new Float32Array(s*16),this._positions=[],this._rotations=[],this._scales=[];for(let n=0;n<s;n++)this._positions.push(new E),this._rotations.push(new gt),this._scales.push(new E(1,1,1));for(let n=0;n<s;n++)this._matrices[n*16]=1,this._matrices[n*16+5]=1,this._matrices[n*16+10]=1,this._matrices[n*16+15]=1}get count(){return this._count}set count(t){this._count=Math.min(t,this.maxCount)}get vertexCount(){return this.geometry.vertices.length/6}get indexCount(){var t;return((t=this.geometry.indices)==null?void 0:t.length)??0}_checkIndex(t){if(t<0||t>=this.maxCount)throw new RangeError(`Instance index ${t} out of range [0, ${this.maxCount})`)}setPositionAt(t,e,s,n){this._checkIndex(t),this._positions[t].set(e,s,n),this._matrixDirty=!0}setRotationAt(t,e){this._checkIndex(t),this._rotations[t].copy(e),this._matrixDirty=!0}setScaleAt(t,e){this._checkIndex(t),this._scales[t].set(e,e,e),this._matrixDirty=!0}setMatrixAt(t,e){this._checkIndex(t),this._matrices.set(e.m,t*16)}getPositionAt(t){return this._checkIndex(t),this._positions[t]}updateMatrices(){if(!this._matrixDirty)return;const t=new k;for(let e=0;e<this._count;e++)t.compose(this._positions[e],this._rotations[e],this._scales[e]),this._matrices.set(t.m,e*16);this._matrixDirty=!1}markDirty(){this._matrixDirty=!0}get matrixData(){return this.updateMatrices(),this._matrices}upload(t){this.gpuReady||(this._vertexBuffer=ee(t,this.geometry.vertices),this.geometry.indices&&(this._indexBuffer=ie(t,this.geometry.indices),this._indexFormat=this.geometry.indices instanceof Uint32Array?"uint32":"uint16"),this.gpuReady=!0)}computeBounds(){if(this._boundsComputed)return;const t=this.geometry.vertices;let e=1/0,s=1/0,n=1/0,r=-1/0,a=-1/0,l=-1/0;for(let d=0;d<t.length;d+=6){const u=t[d],h=t[d+1],c=t[d+2];u<e&&(e=u),u>r&&(r=u),h<s&&(s=h),h>a&&(a=h),c<n&&(n=c),c>l&&(l=c)}this._localMin.set(e,s,n),this._localMax.set(r,a,l),this._boundsComputed=!0}destroy(){var t,e,s,n,r,a;(t=this._vertexBuffer)==null||t.destroy(),(e=this._indexBuffer)==null||e.destroy(),(s=this._instanceBuffer)==null||s.destroy(),(n=this._uniformBuffer)==null||n.destroy(),(r=this._materialBuffer)==null||r.destroy(),(a=this._shadowBuffer)==null||a.destroy(),this._vertexBuffer=null,this._indexBuffer=null,this._instanceBuffer=null,this._uniformBuffer=null,this._materialBuffer=null,this._bindGroup=null,this._shadowBuffer=null,this.gpuReady=!1}},_t=class extends wt{constructor(t){super();o(this,"lightType");o(this,"color",[1,1,1]);o(this,"intensity",1);this.lightType=t}},Tt=class extends _t{constructor(){super("directional");o(this,"direction",new E(-.5,-1,-.3))}},dt=class extends _t{constructor(){super("point");o(this,"range",10)}},pe=class extends _t{constructor(){super("ambient"),this.intensity=.1}},se=8,Bt=16+se*48;function ye(i,t){t.fill(0);const e=Math.min(i.length,se);t[0]=e;for(let s=0;s<e;s++){const n=i[s],r=4+s*12;n instanceof Tt?(t[r]=n.direction.x,t[r+1]=n.direction.y,t[r+2]=n.direction.z,t[r+3]=0):n instanceof dt?(t[r]=n.position.x,t[r+1]=n.position.y,t[r+2]=n.position.z,t[r+3]=1):t[r+3]=2,t[r+4]=n.color[0],t[r+5]=n.color[1],t[r+6]=n.color[2],t[r+7]=n.intensity,n instanceof dt&&(t[r+8]=n.range)}}var ft=class extends vt{constructor(t){super();o(this,"type","standard");o(this,"metallic",0);o(this,"roughness",.5);o(this,"emissive",[0,0,0]);o(this,"emissiveIntensity",0);o(this,"albedoMap",null);t!=null&&t.color&&(this.color=t.color),(t==null?void 0:t.metallic)!==void 0&&(this.metallic=t.metallic),(t==null?void 0:t.roughness)!==void 0&&(this.roughness=t.roughness)}uniformFloats(){return 12}writeUniforms(t,e){t[e]=this.color[0],t[e+1]=this.color[1],t[e+2]=this.color[2],t[e+3]=this.color[3],t[e+4]=this.metallic,t[e+5]=this.roughness,t[e+6]=this.emissive[0],t[e+7]=this.emissive[1],t[e+8]=this.emissive[2],t[e+9]=this.emissiveIntensity,t[e+10]=0,t[e+11]=0}},Ct=new Map;function K(i,t,e){const s=e??t,n=Ct.get(s);if(n)return n;const r=i.createShaderModule({code:t,label:e});return Ct.set(s,r),r}var Mt={arrayStride:24,attributes:[{shaderLocation:0,offset:0,format:"float32x3"},{shaderLocation:1,offset:12,format:"float32x3"}]},ge=`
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
`,xe=`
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
`,we=`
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
`,ve=`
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
`,_e=`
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
`,be=`
struct Uniforms {
  lightMVP: mat4x4<f32>,
}

@group(0) @binding(0) var<uniform> u: Uniforms;

@vertex
fn vs_main(@location(0) position: vec3<f32>, @location(1) _normal: vec3<f32>) -> @builtin(position) vec4<f32> {
  return u.lightMVP * vec4<f32>(position, 1.0);
}
`,Be=class{constructor(){o(this,"planes",Array.from({length:6},()=>({nx:0,ny:0,nz:0,d:0})))}update(i){const t=i.m;this.setPlane(0,t[3]+t[0],t[7]+t[4],t[11]+t[8],t[15]+t[12]),this.setPlane(1,t[3]-t[0],t[7]-t[4],t[11]-t[8],t[15]-t[12]),this.setPlane(2,t[3]+t[1],t[7]+t[5],t[11]+t[9],t[15]+t[13]),this.setPlane(3,t[3]-t[1],t[7]-t[5],t[11]-t[9],t[15]-t[13]),this.setPlane(4,t[2],t[6],t[10],t[14]),this.setPlane(5,t[3]-t[2],t[7]-t[6],t[11]-t[10],t[15]-t[14])}setPlane(i,t,e,s,n){const r=Math.sqrt(t*t+e*e+s*s),a=this.planes[i];r>0?(a.nx=t/r,a.ny=e/r,a.nz=s/r,a.d=n/r):(a.nx=0,a.ny=0,a.nz=0,a.d=0)}containsAABB(i,t,e,s,n,r){for(let a=0;a<6;a++){const l=this.planes[a],d=l.nx>=0?s:i,u=l.ny>=0?n:t,h=l.nz>=0?r:e;if(l.nx*d+l.ny*u+l.nz*h+l.d<0)return!1}return!0}containsSphere(i,t,e,s){for(let n=0;n<6;n++){const r=this.planes[n];if(r.nx*i+r.ny*t+r.nz*e+r.d<-s)return!1}return!0}},Me=class{constructor(i,t={}){o(this,"gpu");o(this,"depthTexture",null);o(this,"depthView",null);o(this,"lastWidth",0);o(this,"lastHeight",0);o(this,"clearColor");o(this,"unlitPipeline",null);o(this,"unlitBGL",null);o(this,"standardPipeline",null);o(this,"standardObjBGL",null);o(this,"standardLightBGL",null);o(this,"instancedUnlitPipeline",null);o(this,"instancedUnlitBGL",null);o(this,"instancedStandardPipeline",null);o(this,"instancedStandardObjBGL",null);o(this,"instancedShadowPipeline",null);o(this,"instancedShadowBGL",null);o(this,"shadowMapSize");o(this,"shadowPipeline",null);o(this,"shadowBGL",null);o(this,"shadowTexture",null);o(this,"shadowView",null);o(this,"shadowSampler",null);o(this,"lightBuffer",null);o(this,"lightBindGroup",null);o(this,"_frustum",new Be);o(this,"_vpMatrix",new k);o(this,"_mvp",new k);o(this,"_view",new k);o(this,"_model",new k);o(this,"_normalMat",new k);o(this,"_lightVP",new k);o(this,"_lightMVP",new k);o(this,"_lightData",new Float32Array(8+Bt/4));o(this,"_unlitData",new Float32Array(20));o(this,"_vertData",new Float32Array(48));o(this,"_matData",new Float32Array(12));o(this,"_instUnlitData",new Float32Array(20));o(this,"_instMatData",new Float32Array(12));o(this,"_packedLights",new Float32Array(Bt/4));o(this,"_lightDir2",new E);o(this,"_lightPos2",new E);o(this,"_lightViewMat",new k);o(this,"_lightProjMat",new k);o(this,"_meshList",[]);o(this,"_instancedList",[]);this.gpu=i,this.clearColor=t.clearColor??[.1,.1,.12,1],this.shadowMapSize=t.shadowMapSize??1024,this.initPipelines()}initPipelines(){const{device:i,format:t}=this.gpu;this.unlitBGL=i.createBindGroupLayout({label:"unlit-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});const e=K(i,ge,"lux-engine-unlit");this.unlitPipeline=this.buildPipeline("unlit",e,[this.unlitBGL],t),this.standardObjBGL=i.createBindGroupLayout({label:"standard-obj-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),this.standardLightBGL=i.createBindGroupLayout({label:"standard-light-bgl",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]});const s=K(i,xe,"lux-engine-standard");this.standardPipeline=this.buildPipeline("standard",s,[this.standardObjBGL,this.standardLightBGL],t),this.shadowBGL=i.createBindGroupLayout({label:"shadow-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}}]});const n=K(i,be,"lux-engine-shadow");this.shadowPipeline=this.buildShadowPipeline(n),this.shadowTexture=i.createTexture({size:{width:this.shadowMapSize,height:this.shadowMapSize},format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.shadowView=this.shadowTexture.createView(),this.shadowSampler=i.createSampler({compare:"less",magFilter:"linear",minFilter:"linear"}),this.instancedUnlitBGL=i.createBindGroupLayout({label:"inst-unlit-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const r=K(i,we,"lux-engine-inst-unlit");this.instancedUnlitPipeline=this.buildPipeline("inst-unlit",r,[this.instancedUnlitBGL],t),this.instancedStandardObjBGL=i.createBindGroupLayout({label:"inst-standard-obj-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const a=K(i,ve,"lux-engine-inst-standard");this.instancedStandardPipeline=this.buildPipeline("inst-standard",a,[this.instancedStandardObjBGL,this.standardLightBGL],t),this.instancedShadowBGL=i.createBindGroupLayout({label:"inst-shadow-bgl",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]});const l=K(i,_e,"lux-engine-inst-shadow");this.instancedShadowPipeline=this.buildInstShadowPipeline(l);const d=(8+Bt/4)*4;this.lightBuffer=X(i,d)}buildInstShadowPipeline(i){const t=this.gpu.device.createPipelineLayout({bindGroupLayouts:[this.instancedShadowBGL]});return this.gpu.device.createRenderPipeline({label:"inst-shadow-depth",layout:t,vertex:{module:i,entryPoint:"vs_main",buffers:[Mt]},primitive:{topology:"triangle-list",cullMode:"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:1.5}})}buildPipeline(i,t,e,s){const n=this.gpu.device.createPipelineLayout({bindGroupLayouts:e});return this.gpu.device.createRenderPipeline({label:i,layout:n,vertex:{module:t,entryPoint:"vs_main",buffers:[Mt]},fragment:{module:t,entryPoint:"fs_main",targets:[{format:s}]},primitive:{topology:"triangle-list",cullMode:"back"},depthStencil:{format:"depth24plus",depthWriteEnabled:!0,depthCompare:"less"}})}buildShadowPipeline(i){const t=this.gpu.device.createPipelineLayout({bindGroupLayouts:[this.shadowBGL]});return this.gpu.device.createRenderPipeline({label:"shadow-depth",layout:t,vertex:{module:i,entryPoint:"vs_main",buffers:[Mt]},primitive:{topology:"triangle-list",cullMode:"front"},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less",depthBias:2,depthBiasSlopeScale:1.5}})}ensureDepthTexture(i,t){var e;i===this.lastWidth&&t===this.lastHeight&&this.depthTexture||((e=this.depthTexture)==null||e.destroy(),this.depthTexture=this.gpu.device.createTexture({size:{width:i,height:t},format:"depth24plus",usage:GPUTextureUsage.RENDER_ATTACHMENT}),this.depthView=this.depthTexture.createView(),this.lastWidth=i,this.lastHeight=t)}render(i,t,e){const{device:s,context:n,canvas:r}=this.gpu,a=(e==null?void 0:e.width)??r.width,l=(e==null?void 0:e.height)??r.height;if(a===0||l===0)return;e||this.ensureDepthTexture(a,l),t.updateProjection(a/l),this._view.copy(t.viewMatrix);const d=i.collectLights();this._meshList.length=0;for(const g of i.meshes())this._meshList.push(g);this._instancedList.length=0;for(const g of i.instancedMeshes())this._instancedList.push(g);const u=this._meshList,h=this._instancedList;this.uploadLightData(d,t),this._vpMatrix.copy(t.projectionMatrix).multiply(this._view),this._frustum.update(this._vpMatrix);const c=d.find(g=>g instanceof Tt);c&&this.shadowPass(u,h,c,t);const f=(e==null?void 0:e.colorView)??n.getCurrentTexture().createView(),v=(e==null?void 0:e.depthView)??this.depthView,m=s.createCommandEncoder({label:"lux-engine-frame"}),_=m.beginRenderPass({colorAttachments:[{view:f,clearValue:{r:this.clearColor[0],g:this.clearColor[1],b:this.clearColor[2],a:this.clearColor[3]},loadOp:"clear",storeOp:"store"}],depthStencilAttachment:{view:v,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});for(const g of u)g.gpuReady||g.upload(s),!this.isMeshCulled(g)&&(g.material instanceof ft?this.drawStandard(_,g,t):this.drawUnlit(_,g,t));for(const g of h)g.gpuReady||g.upload(s),g.count!==0&&(g.material instanceof ft?this.drawInstancedStandard(_,g,t):this.drawInstancedUnlit(_,g,t));_.end(),s.queue.submit([m.finish()])}uploadLightData(i,t){const e=this._lightData;e.fill(0),e[0]=t.position.x,e[1]=t.position.y,e[2]=t.position.z,e[3]=0,e[4]=Math.min(i.length,8);const s=this._packedLights;s.fill(0),ye(i,s);for(let n=0;n<s.length;n++)n<4||(e[4+n]=s[n]);H(this.gpu.device,this.lightBuffer,e),this.lightBindGroup=this.gpu.device.createBindGroup({layout:this.standardLightBGL,entries:[{binding:0,resource:{buffer:this.lightBuffer}}]})}shadowPass(i,t,e,s){const{device:n}=this.gpu,r=this._lightDir2.copy(e.direction).normalize(),a=this._lightPos2.copy(s.target).addScaled(r,-30);this._lightVP.identity();const l=this._lightViewMat.lookAt(a,s.target,E.UP),d=this._lightProjMat.orthographic(-15,15,-15,15,.1,60);this._lightVP.copy(d).multiply(l);const u=n.createCommandEncoder({label:"shadow-pass"}),h=u.beginRenderPass({colorAttachments:[],depthStencilAttachment:{view:this.shadowView,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}});h.setPipeline(this.shadowPipeline);for(const c of i)c.gpuReady||c.upload(n),this._lightMVP.copy(this._lightVP).multiply(c.worldMatrix),c._shadowBuffer||(c._shadowBuffer=X(n,64)),H(n,c._shadowBuffer,this._lightMVP.m),c._shadowBindGroup||(c._shadowBindGroup=n.createBindGroup({layout:this.shadowBGL,entries:[{binding:0,resource:{buffer:c._shadowBuffer}}]})),h.setBindGroup(0,c._shadowBindGroup),h.setVertexBuffer(0,c._vertexBuffer),c._indexBuffer?(h.setIndexBuffer(c._indexBuffer,c._indexFormat),h.drawIndexed(c.indexCount)):h.draw(c.vertexCount);if(t.length>0){h.setPipeline(this.instancedShadowPipeline);for(const c of t){if(c.gpuReady||c.upload(n),c.count===0)continue;this.uploadInstanceBuffer(c),c._shadowBuffer||(c._shadowBuffer=X(n,64)),H(n,c._shadowBuffer,this._lightVP.m);const f=n.createBindGroup({layout:this.instancedShadowBGL,entries:[{binding:0,resource:{buffer:c._shadowBuffer}},{binding:1,resource:{buffer:c._instanceBuffer}}]});h.setBindGroup(0,f),h.setVertexBuffer(0,c._vertexBuffer),c._indexBuffer?(h.setIndexBuffer(c._indexBuffer,c._indexFormat),h.drawIndexed(c.indexCount,c.count)):h.draw(c.vertexCount,c.count)}}h.end(),n.queue.submit([u.finish()])}drawUnlit(i,t,e){const{device:s}=this.gpu;this._mvp.copy(e.projectionMatrix).multiply(this._view).multiply(t.worldMatrix);const n=this._unlitData;n.set(this._mvp.m,0);const r=t.material.color;n[16]=r[0],n[17]=r[1],n[18]=r[2],n[19]=r[3],t._uniformBuffer||(t._uniformBuffer=X(s,80)),H(s,t._uniformBuffer,n),t._bindGroup||(t._bindGroup=s.createBindGroup({layout:this.unlitBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}}]})),i.setPipeline(this.unlitPipeline),i.setBindGroup(0,t._bindGroup),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount)):i.draw(t.vertexCount)}drawStandard(i,t,e){const{device:s}=this.gpu,n=t.material;this._mvp.copy(e.projectionMatrix).multiply(this._view).multiply(t.worldMatrix),this._model.copy(t.worldMatrix),this._normalMat.copy(this._model),this._normalMat.invert();const r=this._normalMat.m,a=this._vertData;a.set(this._mvp.m,0),a.set(this._model.m,16),a[32]=r[0],a[33]=r[4],a[34]=r[8],a[35]=r[12],a[36]=r[1],a[37]=r[5],a[38]=r[9],a[39]=r[13],a[40]=r[2],a[41]=r[6],a[42]=r[10],a[43]=r[14],a[44]=r[3],a[45]=r[7],a[46]=r[11],a[47]=r[15];const l=this._matData;n.writeUniforms(l,0),t._uniformBuffer||(t._uniformBuffer=X(s,192),t._materialBuffer=X(s,48)),H(s,t._uniformBuffer,a),H(s,t._materialBuffer,l),t._standardBindGroup||(t._standardBindGroup=s.createBindGroup({layout:this.standardObjBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._materialBuffer}}]})),i.setPipeline(this.standardPipeline),i.setBindGroup(0,t._standardBindGroup),i.setBindGroup(1,this.lightBindGroup),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount)):i.draw(t.vertexCount)}isMeshCulled(i){i.computeBounds();const t=i.worldMatrix.m,e=i._localMin,s=i._localMax,n=(e.x+s.x)*.5,r=(e.y+s.y)*.5,a=(e.z+s.z)*.5,l=t[0]*n+t[4]*r+t[8]*a+t[12],d=t[1]*n+t[5]*r+t[9]*a+t[13],u=t[2]*n+t[6]*r+t[10]*a+t[14],h=s.x-e.x,c=s.y-e.y,f=s.z-e.z,v=Math.sqrt(h*h+c*c+f*f)*.5,m=Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]),_=Math.sqrt(t[4]*t[4]+t[5]*t[5]+t[6]*t[6]),g=Math.sqrt(t[8]*t[8]+t[9]*t[9]+t[10]*t[10]),D=Math.max(m,_,g),U=v*D;return!this._frustum.containsSphere(l,d,u,U)}uploadInstanceBuffer(i){var n;const{device:t}=this.gpu,e=i.matrixData,s=i.count*16*4;(!i._instanceBuffer||i._instanceBuffer.size<s)&&((n=i._instanceBuffer)==null||n.destroy(),i._instanceBuffer=t.createBuffer({size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),t.queue.writeBuffer(i._instanceBuffer,0,e.buffer,e.byteOffset,s)}drawInstancedUnlit(i,t,e){const{device:s}=this.gpu;this.uploadInstanceBuffer(t);const n=this._instUnlitData;this._mvp.copy(e.projectionMatrix).multiply(this._view),n.set(this._mvp.m,0);const r=t.material.color;n[16]=r[0],n[17]=r[1],n[18]=r[2],n[19]=r[3],t._uniformBuffer||(t._uniformBuffer=X(s,80)),H(s,t._uniformBuffer,n);const a=s.createBindGroup({layout:this.instancedUnlitBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._instanceBuffer}}]});i.setPipeline(this.instancedUnlitPipeline),i.setBindGroup(0,a),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount,t.count)):i.draw(t.vertexCount,t.count)}drawInstancedStandard(i,t,e){const{device:s}=this.gpu,n=t.material;this.uploadInstanceBuffer(t),this._mvp.copy(e.projectionMatrix).multiply(this._view),t._uniformBuffer||(t._uniformBuffer=X(s,64)),H(s,t._uniformBuffer,this._mvp.m);const r=this._instMatData;n.writeUniforms(r,0),t._materialBuffer||(t._materialBuffer=X(s,48)),H(s,t._materialBuffer,r);const a=s.createBindGroup({layout:this.instancedStandardObjBGL,entries:[{binding:0,resource:{buffer:t._uniformBuffer}},{binding:1,resource:{buffer:t._materialBuffer}},{binding:2,resource:{buffer:t._instanceBuffer}}]});i.setPipeline(this.instancedStandardPipeline),i.setBindGroup(0,a),i.setBindGroup(1,this.lightBindGroup),i.setVertexBuffer(0,t._vertexBuffer),t._indexBuffer?(i.setIndexBuffer(t._indexBuffer,t._indexFormat),i.drawIndexed(t.indexCount,t.count)):i.draw(t.vertexCount,t.count)}resize(i=devicePixelRatio){const{canvas:t}=this.gpu,e=Math.floor(t.clientWidth*i),s=Math.floor(t.clientHeight*i);(t.width!==e||t.height!==s)&&(t.width=e,t.height=s)}get device(){return this.gpu}get format(){return this.gpu.format}destroy(){var i,t,e;(i=this.depthTexture)==null||i.destroy(),(t=this.shadowTexture)==null||t.destroy(),(e=this.lightBuffer)==null||e.destroy(),this.gpu.device.destroy()}},q=class extends wt{constructor(t,e){super();o(this,"geometry");o(this,"material");o(this,"_vertexBuffer",null);o(this,"_indexBuffer",null);o(this,"_indexFormat",null);o(this,"_uniformBuffer",null);o(this,"_materialBuffer",null);o(this,"_bindGroup",null);o(this,"_shadowBuffer",null);o(this,"_shadowBindGroup",null);o(this,"_standardBindGroup",null);o(this,"gpuReady",!1);o(this,"_localMin",new E);o(this,"_localMax",new E);o(this,"_boundsComputed",!1);this.geometry=t,e instanceof vt?this.material=e:this.material=new tt(e.color)}get vertexCount(){return this.geometry.vertices.length/6|0}get indexCount(){var t;return((t=this.geometry.indices)==null?void 0:t.length)??0}upload(t){this.gpuReady||(this._vertexBuffer=ee(t,this.geometry.vertices),this.geometry.indices&&(this._indexBuffer=ie(t,this.geometry.indices),this._indexFormat=this.geometry.indices instanceof Uint32Array?"uint32":"uint16"),this.gpuReady=!0)}computeBounds(){if(this._boundsComputed)return;const t=this.geometry.vertices;let e=1/0,s=1/0,n=1/0,r=-1/0,a=-1/0,l=-1/0;for(let d=0;d<t.length;d+=6){const u=t[d],h=t[d+1],c=t[d+2];u<e&&(e=u),u>r&&(r=u),h<s&&(s=h),h>a&&(a=h),c<n&&(n=c),c>l&&(l=c)}this._localMin.set(e,s,n),this._localMax.set(r,a,l),this._boundsComputed=!0}invalidateBindGroup(){this._bindGroup=null}destroy(){var t,e,s,n,r;(t=this._vertexBuffer)==null||t.destroy(),(e=this._indexBuffer)==null||e.destroy(),(s=this._uniformBuffer)==null||s.destroy(),(n=this._materialBuffer)==null||n.destroy(),(r=this._shadowBuffer)==null||r.destroy(),this._vertexBuffer=null,this._indexBuffer=null,this._uniformBuffer=null,this._materialBuffer=null,this._bindGroup=null,this._shadowBuffer=null,this._shadowBindGroup=null,this._standardBindGroup=null,this.gpuReady=!1}},Pe=class extends wt{add(i){return this.addChild(i),this}remove(i){return this.removeChild(i),this}*meshes(){yield*this.collectType(this,q)}*instancedMeshes(){yield*this.collectType(this,At)}collectLights(){const i=[];return this.gatherType(this,_t,i),i}*collectType(i,t){i.updateWorldMatrix(),i instanceof t&&(yield i);for(const e of i.children)yield*this.collectType(e,t)}gatherType(i,t,e){i instanceof t&&e.push(i);for(const s of i.children)this.gatherType(s,t,e)}},Se=class{constructor(){o(this,"projectionMatrix",new k);o(this,"viewMatrix",new k);o(this,"position",new E(0,0,5));o(this,"target",new E(0,0,0));o(this,"up",new E(0,1,0));o(this,"mode","perspective");o(this,"fov",60);o(this,"near",.1);o(this,"far",1e3);o(this,"orthoSize",10);o(this,"_lastAspect",0)}updateProjection(i){if(this.mode==="perspective")this.projectionMatrix.perspective(this.fov*me,i,this.near,this.far);else{const t=this.orthoSize,e=t*i;this.projectionMatrix.orthographic(-e,e,-t,t,this.near,this.far)}this._lastAspect=i,this.viewMatrix.lookAt(this.position,this.target,this.up)}lookAt(i,t){return this.position.copy(i),this.target.copy(t),this}},ne=class Q{constructor(t=32){o(this,"_words");const e=Math.max(1,Math.ceil(t/32));this._words=new Uint32Array(e)}get size(){return this._words.length*32}get count(){let t=0;for(let e=0;e<this._words.length;e++)t+=ze(this._words[e]);return t}get isEmpty(){for(let t=0;t<this._words.length;t++)if(this._words[t]!==0)return!1;return!0}_grow(t){const e=(t>>>5)+1;if(e>this._words.length){const s=new Uint32Array(e);s.set(this._words),this._words=s}}set(t){return this._grow(t),this._words[t>>>5]|=1<<(t&31),this}clear(t){return t>>>5<this._words.length&&(this._words[t>>>5]&=~(1<<(t&31))),this}get(t){return t>>>5>=this._words.length?!1:(this._words[t>>>5]&1<<(t&31))!==0}toggle(t){return this._grow(t),this._words[t>>>5]^=1<<(t&31),this}setAll(){return this._words.fill(4294967295),this}clearAll(){return this._words.fill(0),this}containsAll(t){for(let e=0;e<t._words.length;e++)if(((e<this._words.length?this._words[e]:0)&t._words[e])!==t._words[e])return!1;return!0}and(t){const e=Math.min(this._words.length,t._words.length),s=new Q(e*32);for(let n=0;n<e;n++)s._words[n]=this._words[n]&t._words[n];return s}or(t){const e=Math.max(this._words.length,t._words.length),s=new Q(e*32);for(let n=0;n<e;n++)s._words[n]=(this._words[n]??0)|(t._words[n]??0);return s}xor(t){const e=Math.max(this._words.length,t._words.length),s=new Q(e*32);for(let n=0;n<e;n++)s._words[n]=(this._words[n]??0)^(t._words[n]??0);return s}not(){const t=new Q(this.size);for(let e=0;e<this._words.length;e++)t._words[e]=~this._words[e];return t}forEach(t){for(let e=0;e<this._words.length;e++){let s=this._words[e];for(;s!==0;){const n=s&-s,r=(e<<5)+Le(n);t(r),s^=n}}}toArray(){const t=[];return this.forEach(e=>t.push(e)),t}clone(){const t=new Q(this.size);return t._words.set(this._words),t}equals(t){const e=Math.max(this._words.length,t._words.length);for(let s=0;s<e;s++)if((this._words[s]??0)!==(t._words[s]??0))return!1;return!0}toString(){const t=[];for(let e=this._words.length-1;e>=0;e--)t.push(this._words[e].toString(2).padStart(32,"0"));return t.join("")}};function ze(i){return i=i-(i>>>1&1431655765),i=(i&858993459)+(i>>>2&858993459),(i+(i>>>4)&252645135)*16843009>>>24}function Le(i){return i===0?32:31-Math.clz32(i&-i)}var Ge=0,Nt=new Map;function ht(i){let t=Nt.get(i);return t===void 0&&(t=Ge++,Nt.set(i,t)),t}function re(i){const t=new ne;for(const e of i)t.set(ht(e));return t}var Ae=0,De=class{constructor(){o(this,"id");o(this,"mask",new ne);o(this,"components",new Map);o(this,"tag","");o(this,"alive",!0);this.id=Ae++}add(i){const t=i.constructor,e=ht(t);return this.components.set(e,i),this.mask.set(e),this}remove(i){const t=ht(i);return this.components.delete(t),this.mask.clear(t),this}get(i){return this.components.get(ht(i))}has(i){return this.mask.get(ht(i))}},Te=class{constructor(i){o(this,"mask");o(this,"entities",[]);o(this,"entitySet",new Set);this.mask=re(i)}matches(i){return i.mask.containsAll(this.mask)}tryAdd(i){return!this.matches(i)||this.entitySet.has(i)?!1:(this.entities.push(i),this.entitySet.add(i),!0)}tryRemove(i){if(!this.entitySet.has(i))return;this.entitySet.delete(i);const t=this.entities.indexOf(i);t>=0&&(this.entities[t]=this.entities[this.entities.length-1],this.entities.pop())}refresh(i){this.matches(i)?this.tryAdd(i):this.tryRemove(i)}};function Ee(i){const t=new Map;for(const r of i)t.set(r.name,r);const e=new Set,s=[];function n(r){if(!e.has(r.name)){if(e.add(r.name),r.after)for(const a of r.after){const l=t.get(a);l&&n(l)}s.push(r)}}for(const r of i)n(r);return s}var Ie=class{constructor(){o(this,"entities",[]);o(this,"entitySet",new Set);o(this,"queries",new Map);o(this,"systems",[]);o(this,"ordered",[]);o(this,"systemsDirty",!1);o(this,"spawnQueue",[]);o(this,"destroyQueue",[])}spawn(){const i=new De;return this.spawnQueue.push(i),i}destroy(i){i.alive=!1,this.destroyQueue.push(i)}add(i){if(!this.entitySet.has(i)){this.entities.push(i),this.entitySet.add(i);for(const t of this.queries.values())t.tryAdd(i)}}remove(i){if(!this.entitySet.has(i))return;this.entitySet.delete(i);const t=this.entities.indexOf(i);t>=0&&(this.entities[t]=this.entities[this.entities.length-1],this.entities.pop());for(const e of this.queries.values())e.tryRemove(i)}refresh(i){for(const t of this.queries.values())t.refresh(i)}query(...i){const e=re(i).toString();let s=this.queries.get(e);if(s)return s;s=new Te(i),this.queries.set(e,s);for(const n of this.entities)s.tryAdd(n);return s}addSystem(i){var e;const t=this.query(...i.components);return this.systems.push({def:i,query:t}),this.systemsDirty=!0,(e=i.init)==null||e.call(i),this}removeSystem(i){var e,s;const t=this.systems.findIndex(n=>n.def.name===i);return t>=0&&((s=(e=this.systems[t].def).destroy)==null||s.call(e),this.systems.splice(t,1),this.systemsDirty=!0),this}update(i){for(const t of this.spawnQueue)this.add(t);if(this.spawnQueue.length=0,this.systemsDirty){const t=this.systems.map(s=>s.def),e=Ee(t);this.ordered=e.map(s=>this.systems.find(n=>n.def===s)),this.systemsDirty=!1}for(const t of this.ordered)t.def.update(t.query.entities,i);for(const t of this.destroyQueue)this.remove(t);this.destroyQueue.length=0}get allEntities(){return this.entities}get entityCount(){return this.entities.length}clear(){var i,t;for(const e of this.systems)(t=(i=e.def).destroy)==null||t.call(i);this.entities.length=0,this.entitySet.clear(),this.queries.clear(),this.systems.length=0,this.ordered.length=0,this.spawnQueue.length=0,this.destroyQueue.length=0}},ke=class{constructor(){o(this,"ctx");o(this,"masterGain");o(this,"cache",new Map);o(this,"_volume",1);this.ctx=new AudioContext,this.masterGain=this.ctx.createGain(),this.masterGain.connect(this.ctx.destination)}get volume(){return this._volume}set volume(i){this._volume=Math.max(0,Math.min(1,i)),this.masterGain.gain.setTargetAtTime(this._volume,this.ctx.currentTime,.01)}async resume(){this.ctx.state==="suspended"&&await this.ctx.resume()}async load(i,t){const e=t??i,s=this.cache.get(e);if(s)return{buffer:s,name:e};const r=await(await fetch(i)).arrayBuffer(),a=await this.ctx.decodeAudioData(r);return this.cache.set(e,a),{buffer:a,name:e}}async loadBuffer(i,t){const e=this.cache.get(t);if(e)return{buffer:e,name:t};const s=await this.ctx.decodeAudioData(i.slice(0));return this.cache.set(t,s),{buffer:s,name:t}}getClip(i){const t=this.cache.get(i);return t?{buffer:t,name:i}:void 0}play(i,t={}){const e=this.ctx.createBufferSource();e.buffer=i.buffer,e.loop=t.loop??!1,e.playbackRate.value=t.rate??1;const s=this.ctx.createGain();return s.gain.value=t.volume??1,e.connect(s),s.connect(this.masterGain),e.start(),e}play3D(i,t){const e=this.ctx.createBufferSource();e.buffer=i.buffer,e.loop=t.loop??!1,e.playbackRate.value=t.rate??1;const s=this.ctx.createPanner();s.panningModel="HRTF",s.distanceModel="inverse",s.maxDistance=t.maxDistance??50,s.rolloffFactor=t.rolloff??1,s.positionX.value=t.position[0],s.positionY.value=t.position[1],s.positionZ.value=t.position[2];const n=this.ctx.createGain();return n.gain.value=t.volume??1,e.connect(n),n.connect(s),s.connect(this.masterGain),e.start(),e}setListener(i,t,e){const s=this.ctx.listener;s.positionX&&(s.positionX.value=i[0],s.positionY.value=i[1],s.positionZ.value=i[2],s.forwardX.value=t[0],s.forwardY.value=t[1],s.forwardZ.value=t[2],s.upX.value=e[0],s.upY.value=e[1],s.upZ.value=e[2])}dispose(){this.cache.clear(),this.ctx.close()}},Ue=class{constructor(){o(this,"keysDown",new Set);o(this,"keysPressed",new Set);o(this,"keysReleased",new Set);o(this,"mouseDown",new Set);o(this,"mousePressed",new Set);o(this,"mouseReleased",new Set);o(this,"pointerX",0);o(this,"pointerY",0);o(this,"deltaX",0);o(this,"deltaY",0);o(this,"scrollDelta",0);o(this,"actions",new Map);o(this,"axes",new Map);o(this,"target",null);o(this,"gamepads",[]);o(this,"_onKeyDown",i=>{this.keysDown.has(i.code)||this.keysPressed.add(i.code),this.keysDown.add(i.code)});o(this,"_onKeyUp",i=>{this.keysDown.delete(i.code),this.keysReleased.add(i.code)});o(this,"_onPointerMove",i=>{this.pointerX=i.clientX,this.pointerY=i.clientY,this.deltaX+=i.movementX,this.deltaY+=i.movementY});o(this,"_onPointerDown",i=>{this.mouseDown.has(i.button)||this.mousePressed.add(i.button),this.mouseDown.add(i.button)});o(this,"_onPointerUp",i=>{this.mouseDown.delete(i.button),this.mouseReleased.add(i.button)});o(this,"_onWheel",i=>{this.scrollDelta+=i.deltaY});o(this,"_onContextMenu",i=>{i.preventDefault()})}get pointerLocked(){return document.pointerLockElement!=null}attach(i){this.target=i,window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp),i.addEventListener("pointermove",this._onPointerMove),i.addEventListener("pointerdown",this._onPointerDown),i.addEventListener("pointerup",this._onPointerUp),i.addEventListener("wheel",this._onWheel,{passive:!0}),i.addEventListener("contextmenu",this._onContextMenu)}detach(){window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),this.target&&(this.target.removeEventListener("pointermove",this._onPointerMove),this.target.removeEventListener("pointerdown",this._onPointerDown),this.target.removeEventListener("pointerup",this._onPointerUp),this.target.removeEventListener("wheel",this._onWheel),this.target.removeEventListener("contextmenu",this._onContextMenu)),this.target=null}requestPointerLock(){var i;(i=this.target)==null||i.requestPointerLock()}exitPointerLock(){document.exitPointerLock()}bindAction(i,t){this.actions.set(i,t)}bindAxis(i,t){this.axes.set(i,t)}isDown(i){var e,s,n;const t=this.actions.get(i);if(!t)return!1;if((e=t.keys)!=null&&e.some(r=>this.keysDown.has(r))||(s=t.mouse)!=null&&s.some(r=>this.mouseDown.has(r)))return!0;if(t.gamepadButtons){for(const r of this.gamepads)if(r){for(const a of t.gamepadButtons)if((n=r.buttons[a])!=null&&n.pressed)return!0}}return!1}isPressed(i){var e,s;const t=this.actions.get(i);return t?!!((e=t.keys)!=null&&e.some(n=>this.keysPressed.has(n))||(s=t.mouse)!=null&&s.some(n=>this.mousePressed.has(n))):!1}isReleased(i){var e,s;const t=this.actions.get(i);return t?!!((e=t.keys)!=null&&e.some(n=>this.keysReleased.has(n))||(s=t.mouse)!=null&&s.some(n=>this.mouseReleased.has(n))):!1}keyDown(i){return this.keysDown.has(i)}getAxis(i){const t=this.axes.get(i);if(!t)return 0;if(t.keys){const e=this.keysDown.has(t.keys[0])?1:0,s=this.keysDown.has(t.keys[1])?1:0;if(e||s)return e-s}if(t.gamepadAxis!==void 0){const e=t.deadZone??.1;for(const s of this.gamepads){if(!s)continue;const n=s.axes[t.gamepadAxis]??0;if(Math.abs(n)>e)return n}}return 0}update(){var t;this.keysPressed.clear(),this.keysReleased.clear(),this.mousePressed.clear(),this.mouseReleased.clear(),this.deltaX=0,this.deltaY=0,this.scrollDelta=0;const i=((t=navigator.getGamepads)==null?void 0:t.call(navigator))??[];this.gamepads=Array.from(i)}dispose(){this.detach(),this.actions.clear(),this.axes.clear()}},Ve=class{constructor(){o(this,"rapier");o(this,"world");o(this,"_initialized",!1);o(this,"_tmpVec");o(this,"_tmpVec2")}get initialized(){return this._initialized}async init(i={}){const t=await ue(()=>import("./rapier.es-DVCvfZ9g.js"),[]);await t.init(),this.rapier=t;const e=i.gravity??[0,-9.81,0];this._tmpVec=new t.Vector3(0,0,0),this._tmpVec2=new t.Vector3(0,0,0),this.world=new t.World(new t.Vector3(e[0],e[1],e[2])),this._initialized=!0}step(){this.world.step()}setGravity(i,t,e){const s=this._tmpVec;s.x=i,s.y=t,s.z=e,this.world.gravity=s}createBody(i,t,e){let s;switch(i){case"dynamic":s=this.rapier.RigidBodyDesc.dynamic();break;case"static":s=this.rapier.RigidBodyDesc.fixed();break;case"kinematic":s=this.rapier.RigidBodyDesc.kinematicPositionBased();break}return s.setTranslation(t[0],t[1],t[2]),e&&s.setRotation({x:e[0],y:e[1],z:e[2],w:e[3]}),this.world.createRigidBody(s).handle}createCollider(i,t,e=0,s=.5){const n=this.world.getRigidBody(i);if(!n)return;let r;switch(t.type){case"box":r=this.rapier.ColliderDesc.cuboid(...t.halfExtents);break;case"sphere":r=this.rapier.ColliderDesc.ball(t.radius);break;case"capsule":r=this.rapier.ColliderDesc.capsule(t.halfHeight,t.radius);break;case"cylinder":r=this.rapier.ColliderDesc.cylinder(t.halfHeight,t.radius);break}r.setRestitution(e),r.setFriction(s),this.world.createCollider(r,n)}getPosition(i){const t=this.world.getRigidBody(i);if(!t)return[0,0,0];const e=t.translation();return[e.x,e.y,e.z]}getRotation(i){const t=this.world.getRigidBody(i);if(!t)return[0,0,0,1];const e=t.rotation();return[e.x,e.y,e.z,e.w]}setPosition(i,t,e,s){const n=this.world.getRigidBody(i);if(!n)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=s,n.setTranslation(r,!0)}applyForce(i,t,e,s){const n=this.world.getRigidBody(i);if(!n)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=s,n.addForce(r,!0)}applyImpulse(i,t,e,s){const n=this.world.getRigidBody(i);if(!n)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=s,n.applyImpulse(r,!0)}setLinearVelocity(i,t,e,s){const n=this.world.getRigidBody(i);if(!n)return;const r=this._tmpVec;r.x=t,r.y=e,r.z=s,n.setLinvel(r,!0)}getLinearVelocity(i){const t=this.world.getRigidBody(i);if(!t)return[0,0,0];const e=t.linvel();return[e.x,e.y,e.z]}raycast(i,t,e){var u;const s=this._tmpVec;s.x=i[0],s.y=i[1],s.z=i[2];const n=this._tmpVec2;n.x=t[0],n.y=t[1],n.z=t[2];const r=new this.rapier.Ray(s,n),a=this.world.castRayAndGetNormal(r,e,!0);if(!a)return null;const l=r.pointAt(a.timeOfImpact),d=a.normal;return{point:[l.x,l.y,l.z],normal:[d.x,d.y,d.z],distance:a.timeOfImpact,bodyHandle:((u=a.collider.parent())==null?void 0:u.handle)??-1}}removeBody(i){const t=this.world.getRigidBody(i);t&&this.world.removeRigidBody(t)}dispose(){this.world.free()}},Re=class oe{constructor(t,e,s,n,r){o(this,"gpu");o(this,"renderer");o(this,"scene");o(this,"camera");o(this,"ecs");o(this,"audio");o(this,"input");o(this,"physics");o(this,"canvas");o(this,"running",!1);o(this,"animFrameId",0);o(this,"lastTime",0);o(this,"accumulator",0);o(this,"fixedDt");o(this,"maxSubSteps");o(this,"_aspect",1);o(this,"time",0);o(this,"dt",0);o(this,"fps",0);o(this,"onFixedUpdate",null);o(this,"onUpdate",null);o(this,"onLateUpdate",null);o(this,"loop",()=>{var n,r,a,l;if(!this.running)return;this.animFrameId=requestAnimationFrame(this.loop);const t=performance.now()/1e3,e=Math.min(t-this.lastTime,.1);this.lastTime=t,this.dt=e,this.time+=e,this.fps=e>0?1/e:0,this.accumulator+=e;let s=0;for(;this.accumulator>=this.fixedDt&&s<this.maxSubSteps;)(n=this.physics)==null||n.step(),this.ecs.update(this.fixedDt),(r=this.onFixedUpdate)==null||r.call(this,this.fixedDt),this.accumulator-=this.fixedDt,s++;(a=this.onUpdate)==null||a.call(this,e),this.renderer.render(this.scene,this.camera),(l=this.onLateUpdate)==null||l.call(this,e),this.input.update()});this.gpu=t,this.canvas=t.canvas,this.renderer=new Me(t,e),this.scene=new Pe,this.camera=new Se,this.ecs=new Ie,this.audio=new ke,this.input=new Ue,this.physics=s,this.fixedDt=n,this.maxSubSteps=r,this.input.attach(this.canvas)}static async create(t){if(!Qt())throw new Error("WebGPU is not supported in this browser.");const e=typeof t.canvas=="string"?document.querySelector(t.canvas):t.canvas;if(!e)throw new Error("Canvas element not found.");const s=await de({...t.device,canvas:e});let n=null;return t.physics!==!1&&(n=new Ve,await n.init(typeof t.physics=="object"?t.physics:void 0)),new oe(s,t.renderer,n,t.fixedTimestep??1/60,t.maxSubSteps??5)}start(){this.running||(this.running=!0,this.lastTime=performance.now()/1e3,this.accumulator=0,this.audio.resume(),this.loop())}stop(){this.running=!1,this.animFrameId&&(cancelAnimationFrame(this.animFrameId),this.animFrameId=0)}resize(t,e){this.canvas.width=t,this.canvas.height=e,this._aspect=t/e,this.camera.updateProjection(this._aspect)}dispose(){var t;this.stop(),this.input.dispose(),this.audio.dispose(),(t=this.physics)==null||t.dispose(),this.ecs.clear()}};function at(i=1,t=1,e=1){const s=i*.5,n=t*.5,r=e*.5,a=new Float32Array([-s,-n,r,0,0,1,s,-n,r,0,0,1,s,n,r,0,0,1,-s,n,r,0,0,1,s,-n,-r,0,0,-1,-s,-n,-r,0,0,-1,-s,n,-r,0,0,-1,s,n,-r,0,0,-1,-s,n,r,0,1,0,s,n,r,0,1,0,s,n,-r,0,1,0,-s,n,-r,0,1,0,-s,-n,-r,0,-1,0,s,-n,-r,0,-1,0,s,-n,r,0,-1,0,-s,-n,r,0,-1,0,s,-n,r,1,0,0,s,-n,-r,1,0,0,s,n,-r,1,0,0,s,n,r,1,0,0,-s,-n,-r,-1,0,0,-s,-n,r,-1,0,0,-s,n,r,-1,0,0,-s,n,-r,-1,0,0]),l=new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7,8,9,10,8,10,11,12,13,14,12,14,15,16,17,18,16,18,19,20,21,22,20,22,23]);return{vertices:a,indices:l}}function Ce(i=1,t=1){const e=i*.5,s=t*.5,n=new Float32Array([-e,0,s,0,1,0,e,0,s,0,1,0,e,0,-s,0,1,0,-e,0,-s,0,1,0]),r=new Uint16Array([0,1,2,0,2,3]);return{vertices:n,indices:r}}function Ft(i=.5,t=32,e=16){const s=[],n=[];for(let r=0;r<=e;r++){const a=r/e*Math.PI,l=Math.sin(a),d=Math.cos(a);for(let u=0;u<=t;u++){const h=u/t*Math.PI*2,c=Math.sin(h),v=Math.cos(h)*l,m=d,_=c*l;s.push(v*i,m*i,_*i,v,m,_)}}for(let r=0;r<e;r++)for(let a=0;a<t;a++){const l=r*(t+1)+a,d=l+t+1;n.push(l,d,l+1),n.push(d,d+1,l+1)}return{vertices:new Float32Array(s),indices:new Uint16Array(n)}}var P;P=class{constructor(t=0,e=0,s=0,n=1){this.r=t,this.g=e,this.b=s,this.a=n}static fromHex(t){let e=t.startsWith("#")?t.slice(1):t;(e.length===3||e.length===4)&&(e=e.split("").map(l=>l+l).join(""));const s=parseInt(e.slice(0,2),16)/255,n=parseInt(e.slice(2,4),16)/255,r=parseInt(e.slice(4,6),16)/255,a=e.length===8?parseInt(e.slice(6,8),16)/255:1;return new P(s,n,r,a)}static fromHSL(t,e,s,n=1){t=(t%360+360)%360;const r=(1-Math.abs(2*s-1))*e,a=r*(1-Math.abs(t/60%2-1)),l=s-r/2;let d=0,u=0,h=0;return t<60?(d=r,u=a):t<120?(d=a,u=r):t<180?(u=r,h=a):t<240?(u=a,h=r):t<300?(d=a,h=r):(d=r,h=a),new P(d+l,u+l,h+l,n)}static lerp(t,e,s){return new P(t.r+(e.r-t.r)*s,t.g+(e.g-t.g)*s,t.b+(e.b-t.b)*s,t.a+(e.a-t.a)*s)}toHex(){const t=Math.round(this.r*255).toString(16).padStart(2,"0"),e=Math.round(this.g*255).toString(16).padStart(2,"0"),s=Math.round(this.b*255).toString(16).padStart(2,"0");if(this.a<1){const n=Math.round(this.a*255).toString(16).padStart(2,"0");return`#${t}${e}${s}${n}`}return`#${t}${e}${s}`}toHSL(){const t=Math.max(this.r,this.g,this.b),e=Math.min(this.r,this.g,this.b),s=(t+e)/2,n=t-e;if(n===0)return{h:0,s:0,l:s};const r=s>.5?n/(2-t-e):n/(t+e);let a=0;return t===this.r?a=((this.g-this.b)/n+(this.g<this.b?6:0))*60:t===this.g?a=((this.b-this.r)/n+2)*60:a=((this.r-this.g)/n+4)*60,{h:a,s:r,l:s}}toArray(){return[this.r,this.g,this.b,this.a]}set(t,e,s,n=this.a){return this.r=t,this.g=e,this.b=s,this.a=n,this}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this.a=t.a,this}clone(){return new P(this.r,this.g,this.b,this.a)}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this.a+=(t.a-this.a)*e,this}brighten(t){return this.r=Math.min(1,this.r+t),this.g=Math.min(1,this.g+t),this.b=Math.min(1,this.b+t),this}darken(t){return this.r=Math.max(0,this.r-t),this.g=Math.max(0,this.g-t),this.b=Math.max(0,this.b-t),this}},o(P,"WHITE",new P(1,1,1,1)),o(P,"BLACK",new P(0,0,0,1)),o(P,"RED",new P(1,0,0,1)),o(P,"GREEN",new P(0,1,0,1)),o(P,"BLUE",new P(0,0,1,1)),o(P,"TRANSPARENT",new P(0,0,0,0));var et=null;function Ot(i){for(const t of i.sources)t.delete(i.notify);i.sources.clear()}var st=class{constructor(i){o(this,"_value");o(this,"_subs",new Set);this._value=i}get value(){return et&&(this._subs.add(et.notify),et.sources.add(this._subs)),this._value}set value(i){if(!Object.is(this._value,i)){this._value=i;for(const t of[...this._subs])t()}}peek(){return this._value}subscribe(i){return this._subs.add(i),()=>this._subs.delete(i)}get subscriberCount(){return this._subs.size}};function Ne(i){let t=!1;const e={notify:s,sources:new Set};function s(){if(t)return;Ot(e);const n=et;et=e;try{i()}finally{et=n}}return s(),()=>{t=!0,Ot(e)}}var R;R=class{constructor(t,e){o(this,"min");o(this,"max");this.min=t,this.max=e}get span(){return this.max-this.min}get center(){return(this.min+this.max)*.5}contains(t){return t>=this.min&&t<=this.max}clamp(t){return Math.max(this.min,Math.min(this.max,t))}lerp(t){return this.min+t*(this.max-this.min)}inverseLerp(t){const e=this.span;return e===0?0:(t-this.min)/e}map(t,e){const s=this.inverseLerp(t);return e.lerp(s)}random(){return this.min+Math.random()*this.span}overlaps(t){return this.min<=t.max&&this.max>=t.min}intersection(t){const e=Math.max(this.min,t.min),s=Math.min(this.max,t.max);return e>s?null:new R(e,s)}union(t){return new R(Math.min(this.min,t.min),Math.max(this.max,t.max))}expand(t){return new R(this.min-t,this.max+t)}equals(t){return this.min===t.min&&this.max===t.max}},o(R,"UNIT",new R(0,1)),o(R,"SYMMETRIC",new R(-1,1));const Xt=200,Ht=100,w=16,Wt=7,jt=20,Fe=.12,Oe=1.6,Xe=.7,Yt=.55,$="ontouchstart"in window||navigator.maxTouchPoints>0;$||document.body.classList.add("desktop");const pt=new st(0),ut=new st(1),J=new st(100),Z=new st(0),yt=new st(0),Dt=new st(!1),T=[],z=[];let F=0,O=0,lt=0,ct=-1,Pt=0,St=1.5,zt=0,$t=3,Lt=0,Gt=0;const xt=document.getElementById("hud"),G={id:-1,sx:0,sy:0,cx:0,cy:0,active:!1},A={id:-1,sx:0,sy:0,cx:0,cy:0,active:!1},it=50,He=document.getElementById("joy-base-l"),We=document.getElementById("joy-base-r"),je=document.getElementById("joy-knob-l"),Ye=document.getElementById("joy-knob-r");function qt(i,t,e){if(!e.active){i.style.display=t.style.display="none";return}i.style.display=t.style.display="block",i.style.left=e.sx+"px",i.style.top=e.sy+"px";let s=e.cx-e.sx,n=e.cy-e.sy;const r=Math.sqrt(s*s+n*n);r>it&&(s=s/r*it,n=n/r*it),t.style.left=e.sx+s+"px",t.style.top=e.sy+n+"px"}function Zt(i){if(!i.active)return[0,0];let t=i.cx-i.sx,e=i.cy-i.sy;const s=Math.sqrt(t*t+e*e);if(s<8)return[0,0];const n=Math.min(s,it);return[t/s*(n/it),-(e/s)*(n/it)]}function $e(i){i.preventDefault();const t=window.innerWidth/2;for(let e=0;e<i.changedTouches.length;e++){const s=i.changedTouches[e];s.clientX<t&&!G.active?(G.id=s.identifier,G.sx=G.cx=s.clientX,G.sy=G.cy=s.clientY,G.active=!0):s.clientX>=t&&!A.active&&(A.id=s.identifier,A.sx=A.cx=s.clientX,A.sy=A.cy=s.clientY,A.active=!0)}}function qe(i){i.preventDefault();for(let t=0;t<i.changedTouches.length;t++){const e=i.changedTouches[t];e.identifier===G.id&&(G.cx=e.clientX,G.cy=e.clientY),e.identifier===A.id&&(A.cx=e.clientX,A.cy=e.clientY)}}function Kt(i){for(let t=0;t<i.changedTouches.length;t++){const e=i.changedTouches[t];e.identifier===G.id&&(G.active=!1,G.id=-1),e.identifier===A.id&&(A.active=!1,A.id=-1)}}if($){const i={passive:!1};document.addEventListener("touchstart",$e,i),document.addEventListener("touchmove",qe,i),document.addEventListener("touchend",Kt),document.addEventListener("touchcancel",Kt)}Ne(()=>{if(Dt.value)return;const i=J.value,t=pt.value,e=ut.value,s=Z.value,n=yt.value,r=i>60?"#0f0":i>30?"#ff0":"#f33",a=$?"":'<br><span style="color:#888">WASD move · Arrows aim · SPACE/Click shoot</span>';xt.innerHTML=`<span style="color:${r}">HP ${i}</span> | Score <b>${t}</b> | Wave ${e} | Kills ${n}`+(s>1?` | <span style="color:#0ff">x${s}</span>`:"")+a});async function Ze(){if(!navigator.gpu){xt.innerHTML='<span style="color:red;font-size:16px">WebGPU not supported.<br>Use Chrome 113+ / Edge 113+ on desktop,<br>or Chrome 121+ on Android.<br>iOS Safari does not support WebGPU yet.</span>';return}const i=await Re.create({canvas:"#canvas",renderer:{clearColor:[.01,.01,.04,1]},physics:!1}),t=i.canvas,e=()=>{i.resize(window.innerWidth,window.innerHeight)};window.addEventListener("resize",e),window.addEventListener("orientationchange",()=>setTimeout(e,200)),e(),i.camera.fov=$?55:50,i.camera.position.set(0,14,12),i.camera.target.set(0,0,0);const s=new Tt;s.direction.set(-.3,-1,-.4),s.color=[.8,.75,1],s.intensity=1.5,i.scene.add(s);const n=new pe;n.color=[.2,.2,.35],n.intensity=.5,i.scene.add(n);const r=new dt;r.color=[.1,1,.3],r.intensity=5,r.range=10,i.scene.add(r);const a=new dt;a.color=[1,.2,.6],a.intensity=4,a.range=14,i.scene.add(a);const l=new dt;l.color=[.2,.4,1],l.intensity=3,l.range=14,i.scene.add(l);const d=new q(Ce(w*2+2,w*2+2),new ft({color:[.06,.06,.1,1],roughness:.95,metallic:.2}));i.scene.add(d);const u=new tt([.08,.12,.25,1]);for(let p=-w;p<=w;p+=4){const M=new q(at(w*2,.005,.04),u);M.setPosition(0,.005,p),i.scene.add(M);const B=new q(at(.04,.005,w*2),u);B.setPosition(p,.005,0),i.scene.add(B)}const h=new tt([.15,.05,.4,1]),c=at(.25,1.5,.25);for(let p=-w;p<=w;p+=4)for(const[M,B]of[[p,-w],[p,w],[-w,p],[w,p]]){const S=new q(c,h);S.setPosition(M,.75,B),i.scene.add(S)}const f=new q(Ft(.45,24,12),new ft({color:[.1,1,.35,1],roughness:.15,metallic:.9}));f.setPosition(0,.45,0),i.scene.add(f);const v=new q(at(.15,.15,.15),new tt([0,1,1,1]));v.setPosition(0,.3,-1),i.scene.add(v);const m=new At(at(.65,.65,.65),new ft({color:[1,.12,.08,1],roughness:.35,metallic:.7}),Xt);m.count=0,i.scene.add(m);const _=new At(Ft(.1,6,4),new tt([0,.95,1,1]),Ht);_.count=0,i.scene.add(_);const g=new gt;i.input.bindAxis("moveX",{keys:["KeyD","KeyA"]}),i.input.bindAxis("moveZ",{keys:["KeyW","KeyS"]}),i.input.bindAxis("aimX",{keys:["ArrowRight","ArrowLeft"]}),i.input.bindAxis("aimZ",{keys:["ArrowUp","ArrowDown"]}),i.input.bindAction("shoot",{keys:["Space"]});let D=!1;$||(t.addEventListener("pointerdown",()=>{D=!0}),t.addEventListener("pointerup",()=>{D=!1}));function U(){if(T.length>=Xt)return;const p=Math.random()*4|0;let M=0,B=0;const S=(Math.random()-.5)*w*1.8;p===0?(M=-w-1,B=S):p===1?(M=w+1,B=S):p===2?(B=-w-1,M=S):(B=w+1,M=S);const I=ut.peek();T.push({x:M,z:B,speed:Oe+I*.25+Math.random()*.6,rot:Math.random()*Math.PI*2,scale:.8+Math.random()*.4})}function N(){z.length>=Ht||z.push({x:F+lt*.6,z:O+ct*.6,dx:lt*jt,dz:ct*jt,life:1.2})}i.onUpdate=p=>{const M=i.time;if(J.peek()<=0){if(!Dt.peek()){Dt.value=!0;const y=$?"Tap to restart":"Refresh to restart";if(xt.innerHTML=`<div style="text-align:center;margin-top:30vh"><span style="color:#f33;font-size:28px;font-weight:bold">GAME OVER</span><br><br><span style="font-size:16px">Score: ${pt.peek()} | Wave: ${ut.peek()} | Kills: ${yt.peek()}</span><br><span style="color:#888;font-size:13px">${y}</span></div>`,$){const x=()=>{window.removeEventListener("touchstart",x),location.reload()};setTimeout(()=>window.addEventListener("touchstart",x),500)}}return}let B=i.input.getAxis("moveX"),S=i.input.getAxis("moveZ"),I=i.input.getAxis("aimX"),V=i.input.getAxis("aimZ"),W=i.input.isDown("shoot")||D;if($){const[y,x]=Zt(G),[rt,ot]=Zt(A);G.active&&(B=y,S=x),A.active&&(I=rt,V=ot,W=!0),qt(He,je,G),qt(We,Ye,A)}if(B||S){const y=Math.sqrt(B*B+S*S)||1;F+=B/y*Wt*p,O+=S/y*Wt*p,!I&&!V&&(lt=B/y,ct=S/y)}if(F=Math.max(-w+.5,Math.min(w-.5,F)),O=Math.max(-w+.5,Math.min(w-.5,O)),I||V){const y=Math.sqrt(I*I+V*V)||1;lt=I/y,ct=V/y}f.setPosition(F,.45,O),r.setPosition(F,2.5,O),v.setPosition(F+lt*1,.25,O+ct*1),a.setPosition(Math.cos(M*.4)*w*.7,3.5,Math.sin(M*.4)*w*.7),l.setPosition(Math.cos(M*.4+Math.PI)*w*.5,4,Math.sin(M*.4+Math.PI)*w*.5);const C=ut.peek();C%3===0?(a.color=[1,.8,.1],l.color=[1,.1,.1]):C%3===1?(a.color=[1,.2,.6],l.color=[.2,.4,1]):(a.color=[.1,1,.5],l.color=[1,.5,.1]),Pt-=p,W&&Pt<=0&&(N(),Pt=Fe);for(let y=z.length-1;y>=0;y--){const x=z[y];x.x+=x.dx*p,x.z+=x.dz*p,x.life-=p,(x.life<=0||Math.abs(x.x)>w+2||Math.abs(x.z)>w+2)&&(z[y]=z[z.length-1],z.pop())}if(St-=p,zt+=p,zt>25&&(ut.value=C+1,zt=0,$t=Math.min(3+C,8),J.value=Math.min(J.peek()+15,100)),St<=0){St=Math.max(.25,1.8-C*.12);for(let y=0;y<$t;y++)U()}Lt-=p,Lt<=0&&Z.peek()>0&&(Z.value=0);for(let y=T.length-1;y>=0;y--){const x=T[y],rt=F-x.x,ot=O-x.z,bt=Math.sqrt(rt*rt+ot*ot)||.01;if(x.x+=rt/bt*x.speed*p,x.z+=ot/bt*x.speed*p,x.rot+=p*3,bt<Xe){J.value=Math.max(0,J.peek()-8),Gt=.15,Z.value=0,T[y]=T[T.length-1],T.pop();continue}let Et=!1;for(let mt=z.length-1;mt>=0;mt--){const It=z[mt],kt=It.x-x.x,Ut=It.z-x.z;if(kt*kt+Ut*Ut<Yt*Yt){Et=!0,z[mt]=z[z.length-1],z.pop();break}}Et&&(yt.value=yt.peek()+1,Z.value=Z.peek()+1,Lt=2,pt.value=pt.peek()+10*Math.min(Z.peek(),10),T[y]=T[T.length-1],T.pop())}Gt>0?(Gt-=p,f.material.color=[1,.3,.3,1]):f.material.color=[.1,1,.35,1],m.count=T.length;for(let y=0;y<T.length;y++){const x=T[y];m.setPositionAt(y,x.x,.35+Math.sin(M*3+y*.7)*.12,x.z),g.setAxisAngle({x:.3,y:1,z:.2},x.rot),m.setRotationAt(y,g),m.setScaleAt(y,x.scale)}_.count=z.length;for(let y=0;y<z.length;y++)_.setPositionAt(y,z[y].x,.35,z[y].z);const j=1-Math.exp(-4*p),Y=1-Math.exp(-6*p),b=i.camera.position,nt=i.camera.target;b.set(b.x+(F-b.x)*j,14,b.z+(O+10-b.z)*j),nt.set(nt.x+(F-nt.x)*Y,0,nt.z+(O-nt.z)*Y)},i.start()}Ze().catch(i=>{console.error(i),xt.innerHTML=`<span style="color:red">${i.message}</span>`});
