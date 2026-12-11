const M=new TextEncoder,_=new TextDecoder,j={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},P={SCALAR:1,VEC2:2,VEC3:3,VEC4:4},L=t=>{if(!Number.isFinite(t))throw Error("Некорректное число в геометрии");return String(Math.round(t*1e7)/1e7)},$=t=>"("+Array.from(t,L).join(",")+")",F=t=>JSON.stringify(String(t??"")),k=t=>String(t??"").replace(/[^a-zA-Z0-9_]/g,"_").slice(0,80)||"Part",G=Uint32Array.from({length:256},(t,o)=>{let s=o;for(let n=0;n<8;n++)s=s&1?3988292384^s>>>1:s>>>1;return s>>>0});function z(t){let o=4294967295;for(let s=0;s<t.length;s++)o=G[(o^t[s])&255]^o>>>8;return(o^4294967295)>>>0}function q(t){let o=0,s=0;const n=[],e=[];for(const[p,c]of t){const u=M.encode(p);let d=-(o+30+u.length)&63;d>0&&d<4&&(d+=64);const l=new Uint8Array(30+u.length+d),h=new DataView(l.buffer),v=z(c);h.setUint32(0,67324752,!0),h.setUint16(4,20,!0),h.setUint16(6,2048,!0),h.setUint16(12,33,!0),h.setUint32(14,v,!0),h.setUint32(18,c.length,!0),h.setUint32(22,c.length,!0),h.setUint16(26,u.length,!0),h.setUint16(28,d,!0),l.set(u,30),d&&(h.setUint16(30+u.length,6534,!0),h.setUint16(32+u.length,d-4,!0));const f=new Uint8Array(46+u.length),r=new DataView(f.buffer);if(r.setUint32(0,33639248,!0),r.setUint16(4,20,!0),r.setUint16(6,20,!0),r.setUint16(8,2048,!0),r.setUint16(14,33,!0),r.setUint32(16,v,!0),r.setUint32(20,c.length,!0),r.setUint32(24,c.length,!0),r.setUint16(28,u.length,!0),r.setUint32(42,o,!0),f.set(u,46),n.push(l,c),e.push(f),s+=f.byteLength,o+=l.length+c.length,o>4294901759)throw Error("Слишком крупный пакет USDZ")}const i=new Uint8Array(22),a=new DataView(i.buffer);return a.setUint32(0,101010256,!0),a.setUint16(8,t.length,!0),a.setUint16(10,t.length,!0),a.setUint32(12,s,!0),a.setUint32(16,o,!0),new Blob([...n,...e,i],{type:"model/vnd.usdz+zip"})}function H(t){const o=new DataView(t.buffer,t.byteOffset,t.byteLength);if(t.byteLength<20||o.getUint32(0,!0)!==1179937895||o.getUint32(4,!0)!==2||o.getUint32(8,!0)!==t.byteLength)throw Error("Требуется полная модель GLB 2.0");let s,n;for(let e=12;e+8<=t.byteLength;){const i=o.getUint32(e,!0),a=o.getUint32(e+4,!0);if(e+=8,e+i>t.byteLength)throw Error("Повреждён фрагмент GLB");a===1313821514&&(s=JSON.parse(_.decode(t.subarray(e,e+i)).replace(/\0+$/,""))),a===5130562&&(n=t.subarray(e,e+i)),e+=i}if(!s||!n)throw Error("В GLB отсутствуют описание или геометрия");return[s,n]}function D(t,o,s){const n=t.bufferViews[s];if(!n||n.buffer!==0||n.byteOffset<0||(n.byteOffset||0)+n.byteLength>o.length)throw Error("Несовместимый буфер GLB");return o.subarray(n.byteOffset||0,(n.byteOffset||0)+n.byteLength)}function O(t,o,s){const n=t.accessors[s],e=t.bufferViews[n?.bufferView],i=j[n?.componentType],a=P[n?.type];if(!n||!e||n.sparse||!i||!a)throw Error("Неподдерживаемый тип данных геометрии");const p=D(t,o,n.bufferView),c=i.BYTES_PER_ELEMENT,u=e.byteStride||c*a,E=n.byteOffset||0;if(n.count<0||n.count&&E+u*(n.count-1)+c*a>p.byteLength)throw Error("Неполный массив вершин");const d=new Float64Array(n.count*a),l=new DataView(p.buffer,p.byteOffset,p.byteLength),h={5120:"getInt8",5121:"getUint8",5122:"getInt16",5123:"getUint16",5125:"getUint32",5126:"getFloat32"}[n.componentType];for(let v=0;v<n.count;v++)for(let f=0;f<a;f++){let r=l[h](E+v*u+f*c,!0);n.normalized&&n.componentType!==5126&&(n.componentType===5120||n.componentType===5122?r=Math.max(-1,r/(2**(c*8-1)-1)):r/=2**(c*8)-1),d[v*a+f]=r}return{data:d,n:a,count:n.count}}function I(t,o,s=!1){const n=new Array(t.length/o);for(let e=0;e<n.length;e++){let i=e*o;n[e]=o===2?"("+L(t[i])+","+L(s?1-t[i+1]:t[i+1])+")":"("+L(t[i])+","+L(t[i+1])+","+L(t[i+2])+")"}return"["+n.join(",")+"]"}function X(t){if(t.matrix)return t.matrix;if(!t.translation&&!t.rotation&&!t.scale)return null;const o=t.translation||[0,0,0],s=t.scale||[1,1,1],[n,e,i,a]=t.rotation||[0,0,0,1];return[(1-2*(e*e+i*i))*s[0],2*(n*e+i*a)*s[0],2*(n*i-e*a)*s[0],0,2*(n*e-i*a)*s[1],(1-2*(n*n+i*i))*s[1],2*(e*i+n*a)*s[1],0,2*(n*i+e*a)*s[2],2*(e*i-n*a)*s[2],(1-2*(n*n+e*e))*s[2],0,o[0],o[1],o[2],1]}const Z=Uint8Array.from({length:256},(t,o)=>o),V=new Float64Array(256);for(const t of Z){const o=t/255;V[t]=o<=.04045?o/12.92:((o+.055)/1.055)**2.4}const J=t=>Math.round(255*Math.max(0,Math.min(1,t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)));async function N(t){if(typeof createImageBitmap=="function")try{return await createImageBitmap(t)}catch{}if(typeof Image>"u")throw Error("Декодирование текстур недоступно");const o=URL.createObjectURL(t);try{return await new Promise((s,n)=>{const e=new Image;e.onload=()=>s(e),e.onerror=n,e.src=o})}finally{URL.revokeObjectURL(o)}}async function K(t,o,s,n){let e;if(typeof OffscreenCanvas>"u"&&typeof document>"u")return null;const i=await N(new Blob([t],{type:o}));try{typeof OffscreenCanvas=="function"?e=new OffscreenCanvas(i.width,i.height):(e=document.createElement("canvas"),e.width=i.width,e.height=i.height);const a=e.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);const p=a.getImageData(0,0,e.width,e.height),c=p.data,u=s.slice(0,3).map(l=>Uint8ClampedArray.from(V,h=>J(h*l)));for(let l=0;l<c.length;l+=4)c[l]=u[0][c[l]],c[l+1]=u[1][c[l+1]],c[l+2]=u[2][c[l+2]],c[l+3]=n?Math.round(c[l+3]*(s[3]??1)):255;a.putImageData(p,0,0);const E=n?"image/png":"image/jpeg",d=e.convertToBlob?await e.convertToBlob({type:E,quality:.94}):await new Promise((l,h)=>e.toBlob(v=>v?l(v):h(Error("Не удалось записать текстуру")),E,.94));return{bytes:new Uint8Array(await d.arrayBuffer()),ext:d.type==="image/png"?"png":"jpg"}}finally{i.close?.()}}async function Y(t,o,s){if(typeof OffscreenCanvas>"u"&&typeof document>"u")return null;const n=await N(new Blob([t],{type:o}));try{let e;typeof OffscreenCanvas=="function"?e=new OffscreenCanvas(n.width,n.height):(e=document.createElement("canvas"),e.width=n.width,e.height=n.height);const i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);const a=i.getImageData(0,0,e.width,e.height),p=a.data;for(let u=0;u<p.length;u+=4){const E=(2*p[u]/255-1)*s,d=(2*p[u+1]/255-1)*s,l=2*p[u+2]/255-1,h=Math.hypot(E,d,l)||1;p[u]=Math.round(127.5*(1+E/h)),p[u+1]=Math.round(127.5*(1+d/h)),p[u+2]=Math.round(127.5*(1+l/h)),p[u+3]=255}i.putImageData(a,0,0);const c=e.convertToBlob?await e.convertToBlob({type:"image/png"}):await new Promise((u,E)=>e.toBlob(d=>d?u(d):E(Error("Не удалось записать карту нормалей")),"image/png"));return new Uint8Array(await c.arrayBuffer())}finally{n.close?.()}}const R=t=>t===33071?"clamp":t===33648?"mirror":"repeat";export async function makeUSDZ(t,{name:o="Big Dacha",bakeColors:s=!0}={}){const n=t instanceof Uint8Array?t:new Uint8Array(t instanceof ArrayBuffer?t:await t.arrayBuffer()),[e,i]=H(n);if((e.extensionsRequired||[]).length||e.skins?.length||e.animations?.length)throw Error("Конвертер поддерживает только статические модели базы Big Dacha без обязательных расширений");const a=[],p=new Map,c=(e.materials||[]).map((f,r)=>"m"+r+"_"+k(f.name));let u=0;function E(f){if(!f||f.texCoord&&f.texCoord!==0||f.extensions)throw Error("Требуется текстура базы с координатами UV0");const r=e.textures[f.index],y=e.images[r.source],x=e.samplers?.[r.sampler]||{};if(!y||y.bufferView==null||!["image/jpeg","image/png"].includes(y.mimeType))throw Error("USDZ ожидает встроенный JPEG или PNG");const U=D(e,i,y.bufferView);return{sampler:x,src:U,mime:y.mimeType,name:"Textures/img"+r.source+(y.mimeType==="image/png"?".png":".jpg")}}function d(f,r,y,x,U,b=null,w=null){return`def Shader "${f}" {
 uniform token info:id = "UsdUVTexture"
 asset inputs:file = @${x}@
 token inputs:sourceColorSpace = "${U}"
 token inputs:wrapS = "${R(r.sampler.wrapS)}"
 token inputs:wrapT = "${R(r.sampler.wrapT)}"
 float2 inputs:st.connect = <${y}/Coords.outputs:result>
${b?" float4 inputs:scale = "+$(b)+`
`:""}${w?" float4 inputs:bias = "+$(w)+`
`:""} float3 outputs:rgb
 float outputs:a
}
`}a.push(`#usda 1.0
(
 defaultPrim = "House"
 metersPerUnit = 1
 upAxis = "Y"
)
def Xform "House" (kind = "component"
 displayName = ${F(o)}) {
 custom token preliminary:anchoring:type = "plane"
 custom token preliminary:planeAnchoring:alignment = "horizontal"
 def Scope "Looks" {
`);for(let f=0;f<(e.materials||[]).length;f++){const r=e.materials[f],y=r.pbrMetallicRoughness||{},x=y.baseColorFactor||[1,1,1,1],U=c[f],b="/House/Looks/"+U,w=r.alphaMode==="MASK"||r.alphaMode==="BLEND";if(y.metallicRoughnessTexture||r.occlusionTexture||r.emissiveTexture)throw Error("Этот конвертер рассчитан на материалы мастер-базы Big Dacha");let C="",A=` float inputs:metallic = ${L(y.metallicFactor??1)}
 float inputs:roughness = ${L(y.roughnessFactor??1)}
 float inputs:ior = ${r.name==="BD_Glass"?"1.47":"1.5"}
`;if((y.baseColorTexture||r.normalTexture)&&(C+=`def Shader "Coords" {
 uniform token info:id = "UsdPrimvarReader_float2"
 string inputs:varname = "st"
 float2 outputs:result
}
`),y.baseColorTexture){const g=E(y.baseColorTexture);let m=g.name,T=x,S=null;if(s)try{S=await K(g.src,g.mime,x,w)}catch{}S?(m="Textures/col"+f+"."+S.ext,p.set(m,S.bytes),T=null):p.set(m,g.src),C+=d("Diffuse",g,b,m,"sRGB",T),A+=` color3f inputs:diffuseColor.connect = <${b}/Diffuse.outputs:rgb>
`,w&&(A+=` float inputs:opacity.connect = <${b}/Diffuse.outputs:a>
`)}else A+=` color3f inputs:diffuseColor = ${$(x.slice(0,3))}
`,w&&(A+=` float inputs:opacity = ${L(x[3]??1)}
`);if(r.alphaMode==="MASK"&&(A+=` float inputs:opacityThreshold = ${L(r.alphaCutoff??.5)}
`),r.emissiveFactor&&(A+=` color3f inputs:emissiveColor = ${$(r.emissiveFactor)}
`),r.normalTexture){const g=E(r.normalTexture),m=r.normalTexture.scale??1;let T=g.name;if(m!==1){const S="Textures/normal"+r.normalTexture.index+"_"+String(m).replace(/[^0-9]/g,"_")+".png";if(p.has(S))T=S;else{let B=null;try{B=await Y(g.src,g.mime,m)}catch{}B&&(T=S,p.set(S,B))}}T===g.name&&p.set(g.name,g.src),C+=d("Normal",g,b,T,"raw",[2,2,2,1],[-1,-1,-1,0]),A+=` normal3f inputs:normal.connect = <${b}/Normal.outputs:rgb>
`}a.push(`def Material "${U}" {
 token outputs:surface.connect = <${b}/Surface.outputs:surface>
 def Shader "Surface" {
 uniform token info:id = "UsdPreviewSurface"
${A} token outputs:surface
 }
${C}}
`)}a.push(`}
`);const l=new Set;function h(f){if(l.has(f))throw Error("Циклический узел GLB");const r=e.nodes[f];if(!r)throw Error("Отсутствует узел GLB");l.add(f),a.push(`def Xform "n${f}_${k(r.name)}" {
`);const y=X(r);if(y&&a.push(` matrix4d xformOp:transform = (${[0,4,8,12].map(x=>$(y.slice(x,x+4))).join(",")})
 uniform token[] xformOpOrder = ["xformOp:transform"]
`),r.mesh!=null)for(const[x,U]of e.meshes[r.mesh].primitives.entries()){if((U.mode??4)!==4||U.targets||U.extensions)throw Error("Нужны обычные треугольники GLB");const b=U.attributes,w=O(e,i,b.POSITION),C=U.indices!=null?O(e,i,U.indices).data:Uint32Array.from({length:w.count},(m,T)=>T);if(w.n!==3||!w.count||C.length%3!==0||Array.prototype.some.call(C,m=>m<0||m>=w.count||!Number.isInteger(m)))throw Error("Повреждён список треугольников");if(!C.length)continue;const A=e.materials?.[U.material];a.push(`def Mesh "geom${x}"${A?' (prepend apiSchemas = ["MaterialBindingAPI"])':""} {
 uniform token subdivisionScheme = "none"
 uniform token orientation = "rightHanded"
 bool doubleSided = ${A?.doubleSided?"true":"false"}
`),A&&a.push(` rel material:binding = </House/Looks/${c[U.material]}>
`);const g=[[1/0,1/0,1/0],[-1/0,-1/0,-1/0]];for(let m=0;m<w.data.length;m++){const T=m%3,S=w.data[m];g[0][T]=Math.min(g[0][T],S),g[1][T]=Math.max(g[1][T],S)}if(a.push(" float3[] extent = ["+$(g[0])+","+$(g[1])+`]
 point3f[] points = `+I(w.data,3)+`
 int[] faceVertexIndices = [`+C.join(",")+`]
 int[] faceVertexCounts = [`+new Array(C.length/3).fill(3).join(",")+`]
`),b.NORMAL!=null){const m=O(e,i,b.NORMAL);if(m.count!==w.count||m.n!==3)throw Error("Повреждён массив нормалей");a.push(" normal3f[] normals = "+I(m.data,3)+` (interpolation = "vertex")
`)}if(b.TEXCOORD_0!=null){const m=O(e,i,b.TEXCOORD_0);if(m.count!==w.count||m.n!==2)throw Error("Повреждён массив UV");a.push(" texCoord2f[] primvars:st = "+I(m.data,2,!0)+` (interpolation = "vertex")
`)}a.push(`}
`),u++}for(const x of r.children||[])h(x);l.delete(f),a.push(`}
`)}const v=e.scenes?.[e.scene??0];if(!v)throw Error("Не найдена активная сцена GLB");for(const f of v.nodes||[])h(f);if(a.push(`}
`),!u)throw Error("Выбранная модель не содержит геометрии");return q([["House.usda",M.encode(a.join(""))],...p])}
