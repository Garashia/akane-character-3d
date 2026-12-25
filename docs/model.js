/* Small GLB 2.0 player for this project's exported, uncompressed meshes.
   Column-major glTF transforms, linear colors, Y up, +Z facing the viewer. */
"use strict";
const AkaneModel = (() => {
  const identity = new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
  function mul(a,b,out=new Float32Array(16)) {
    for(let i=0;i<16;i+=4) for(let j=0;j<4;j++)
      out[i+j]=a[j]*b[i]+a[4+j]*b[i+1]+a[8+j]*b[i+2]+a[12+j]*b[i+3];
    return out;
  }
  function trs(n) {
    if(n.matrix)return n.matrix;
    const [x,y,z,w]=n.rotation||[0,0,0,1], [a,b,c]=n.scale||[1,1,1], [u,v,r]=n.translation||[0,0,0];
    return new Float32Array([
      a*(1-2*(y*y+z*z)),a*2*(x*y+w*z),a*2*(x*z-w*y),0,
      b*2*(x*y-w*z),b*(1-2*(x*x+z*z)),b*2*(y*z+w*x),0,
      c*2*(x*z+w*y),c*2*(y*z-w*x),c*(1-2*(x*x+y*y)),0,
      u,v,r,1]);
  }

  function glb(array) {
    const head=new DataView(array);
    if(head.getUint32(0,true)!==0x46546c67 || head.getUint32(4,true)!==2)
      throw Error("GLB 2.0 ファイルを確認してください。");
    const len=head.getUint32(12,true);
    const doc=JSON.parse(new TextDecoder().decode(new Uint8Array(array,20,len)));
    const offset=28+len, cached=new Map();
    const types={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array};
    const size={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16};
    function read(a,component,n,count){
      const v=doc.bufferViews[a.bufferView], Type=types[component], bytes=Type.BYTES_PER_ELEMENT;
      const start=offset+(v.byteOffset||0)+(a.byteOffset||0);
      const stride=v.byteStride?v.byteStride/bytes:n;
      if(stride===n)return new Type(array,start,count*n);
      const src=new Type(array,start,(count-1)*stride+n), dst=new Type(count*n);
      for(let i=0;i<count;i++)for(let j=0;j<n;j++) dst[i*n+j]=src[i*stride+j];
      return dst;
    }
    function unpack(id){
      if(id==null)return null;
      if(cached.has(id))return cached.get(id);
      const a=doc.accessors[id], n=size[a.type], T=types[a.componentType];
      let raw=a.bufferView==null?new T(a.count*n):read(a,a.componentType,n,a.count);
      if(a.sparse){
        raw=raw.slice();
        const s=a.sparse, ix=read(s.indices,s.indices.componentType,1,s.count), val=read(s.values,a.componentType,n,s.count);
        for(let i=0;i<s.count;i++)for(let j=0;j<n;j++)raw[ix[i]*n+j]=val[i*n+j];
      }
      if(a.normalized && a.componentType!==5126){
        const den=({5120:127,5121:255,5122:32767,5123:65535,5125:4294967295})[a.componentType];
        raw=Float32Array.from(raw,x=>Math.max(-1,x/den));
      }
      cached.set(id,raw);
      return raw;
    }
    return {doc,unpack};
  }

  // Each animation channel contains a single node property. Linear rotations use shortest-path SLERP.
  function sample(track,t) {
    const {input,output,dim,mode,rotation}=track;
    let i=0,j=input.length-1;
    if(t>=input[j])i=j;
    else if(t<=input[0])j=0;
    else while(j>i+1){const m=(i+j)>>1;if(input[m]<=t)i=m;else j=m;}
    const dt=input[j]-input[i], k=(mode==='STEP'||!dt)?0:(t-input[i])/dt;
    let a=1-k,b=k;
    const out=new Float32Array(dim);
    if(mode==='CUBICSPLINE'){
      const k2=k*k,k3=k*k2;
      for(let d=0;d<dim;d++){
        const r=(i*3+1)*dim+d, s=(j*3+1)*dim+d;
        out[d]=(2*k3-3*k2+1)*output[r]+(k3-2*k2+k)*dt*output[r+dim]+
               (3*k2-2*k3)*output[s]+(k3-k2)*dt*output[s-dim];
      }
    }else{
      if(rotation){
        let dot=0;
        for(let d=0;d<4;d++)dot+=output[i*4+d]*output[j*4+d];
        const dir=dot<0?-1:1;
        if(Math.abs(dot)<.9995){
          const angle=Math.acos(Math.abs(dot));
          a=Math.sin(angle*(1-k))/Math.sin(angle);b=Math.sin(angle*k)/Math.sin(angle);
        }
        b*=dir;
      }
      for(let d=0;d<dim;d++)out[d]=output[i*dim+d]*a+output[j*dim+d]*b;
    }
    if(rotation){const mag=Math.hypot(...out)||1; for(let i=0;i<4;i++)out[i]/=mag;}
    return out;
  }

  function prepare(buffer) {
    const {doc,unpack}=glb(buffer);
    const names=new Set(), parts=[], roots=doc.scenes[doc.scene||0].nodes;
    const nodes=doc.nodes.map(node=>({...node,world:new Float32Array(16)}));
    const skins=(doc.skins||[]).map(s=>{
      const bind=unpack(s.inverseBindMatrices);
      return {joints:s.joints,inverse:s.joints.map((_,i)=>bind?bind.subarray(i*16,i*16+16):identity),
              palette:new Float32Array(s.joints.length*16)};
    });
    function build(id){
      const node=nodes[id];
      if(node.mesh!=null){
        const m=doc.meshes[node.mesh], keys=m.extras?.targetNames||[];
        keys.forEach(n=>names.add(n));
        for(const p of m.primitives){
          if(p.mode!=null&&p.mode!==4)continue;
          const a=p.attributes, material=doc.materials?.[p.material]||{}, mat=material.pbrMetallicRoughness||{};
          const weights=unpack(a.WEIGHTS_0), joints=unpack(a.JOINTS_0);
          parts.push({node,keys,defaults:m.weights,vertices:unpack(a.POSITION),normals:unpack(a.NORMAL),
            indices:unpack(p.indices),skin:weights&&joints?skins[node.skin]:null,weights,joints,
            targets:(p.targets||[]).map(q=>({position:unpack(q.POSITION),normal:unpack(q.NORMAL)})),
            color:mat.baseColorFactor||[1,1,1,1],rough:mat.roughnessFactor??1,metal:mat.metallicFactor??1,
            label:material.name||""});
        }
      }
      node.children?.forEach(build);
    }
    roots.forEach(build);
    const clips=(doc.animations||[]).map(a=>{
      const tracks=a.channels.filter(ch=>ch.target.node!=null).map(ch=>{
        const s=a.samplers[ch.sampler], input=unpack(s.input),output=unpack(s.output),mode=s.interpolation||'LINEAR';
        const dim=output.length/input.length/(mode==='CUBICSPLINE'?3:1);
        return {input,output,mode,dim,rotation:ch.target.path==='rotation',node:ch.target.node,prop:ch.target.path};
      });
      return {name:a.name||'',tracks,length:tracks.reduce((len,v)=>Math.max(v.input[v.input.length-1],len),0)};
    });
    const clip=clips.find(c=>/demo/i.test(c.name)&&c.tracks.some(t=>t.rotation))||
               clips.find(c=>c.tracks.some(t=>t.rotation))||clips[0];
    const tracks=clip?.tracks.slice()||[];
    // Blender can split synchronized shape keys out of the rig action.
    for(const c of clips)if(c!==clip&&c.tracks.every(v=>v.prop==='weights'))
      for(const track of c.tracks)if(!tracks.some(v=>v.node===track.node&&v.prop===track.prop))tracks.push(track);

    function visit(id,parent){
      const node=nodes[id];mul(parent,trs(node),node.world);
      if(node.children)for(const j of node.children)visit(j,node.world);
    }
    function pose(t){
      for(const track of tracks)nodes[track.node][track.prop]=t==null?doc.nodes[track.node][track.prop]:sample(track,t);
      roots.forEach(id=>visit(id,identity));
      for(const s of skins)for(let i=0;i<s.joints.length;i++)
        mul(nodes[s.joints[i]].world,s.inverse[i],s.palette.subarray(i*16,i*16+16));
    }
    pose(null);
    return {parts,names,skins,pose,clip,clips};
  }

  const vs=`#version 300 es
  precision highp float;
  precision highp sampler2D;
  layout(location=0) in vec3 position;
  layout(location=1) in vec3 normal;
  layout(location=2) in vec4 bones;
  layout(location=3) in vec4 weights;
  uniform mat4 world,projection;
  uniform bool rig;
  uniform sampler2D palette;
  out vec3 n;
  out vec3 rest;
  mat4 joint(int i){
    return mat4(texelFetch(palette,ivec2(0,i),0),texelFetch(palette,ivec2(1,i),0),
                texelFetch(palette,ivec2(2,i),0),texelFetch(palette,ivec2(3,i),0));
  }
  void main(){
    mat4 m=world;
    if(rig){
      float k=dot(weights,vec4(1));
      if(k>0.0001){
        ivec4 b=ivec4(bones);
        m=(joint(b.x)*weights.x+joint(b.y)*weights.y+joint(b.z)*weights.z+joint(b.w)*weights.w)/k;
      }
    }
    vec4 p=m*vec4(position,1.);
    rest=position;
    n=mat3(m)*normal;
    gl_Position=projection*p;
  }`;
  const fs=`#version 300 es
  precision highp float;
  in vec3 n;
  in vec3 rest;
  uniform vec3 eye,key;
  uniform vec4 tint;
  uniform float rough,metal,night;
  uniform int surface;
  out vec4 frag;
  vec3 srgb(vec3 c) {
    return mix(12.92*c,1.055*pow(max(c,vec3(0.)),vec3(1./2.4))-.055,step(.0031308,c));
  }
  void main(){
    vec3 N=normalize(n);
    if(dot(N,eye)<0.) N=-N;
    float K=dot(N,key), rim=pow(clamp(1.-dot(N,eye),0.,1.),3.4);
    float diffuse=.48+.16*smoothstep(-.28,.25,K)+.36*max(0.,K)+.074*N.y;
    vec3 color=tint.rgb*diffuse*mix(vec3(1.,.987,.982),vec3(.81,.79,.99),night);
    float glossy=clamp(1.-rough,0.,1.);
    float sheen=pow(max(dot(normalize(eye+key),N),0.),mix(20.,120.,glossy));
    color+=mix(vec3(1.,.89,.85),vec3(1.,.83,.90),night)*sheen*(glossy*glossy*.16+metal*.48);
    color+=mix(vec3(.018,.019,.024),vec3(.155,.12,.24),night)*rim*(.65+.46*N.y+glossy);
    color+=tint.rgb*max(-K,0.)*vec3(.12,.055,.060);
    // The exported mesh is in rest-space metres. Keep the makeup attached to the skin.
    if(surface==1){
      vec2 delta=(vec2(abs(rest.x),rest.y)-vec2(.044,1.534))/vec2(.024,.014);
      float blush=exp(-dot(delta,delta))*smoothstep(.025,.06,rest.z);
      float chin=exp(-pow(abs((rest.y-1.437)/.035),2.))*smoothstep(-.025,.04,rest.z);
      color*=mix(vec3(1.08,1.046,1.031),vec3(1.085,.74,.745),blush);
      color*=1.-.14*chin;
      color+=tint.rgb*vec3(.113,.061,.067)*(1.-smoothstep(-.44,.48,K));
    }
    // A narrow silk band follows the individual strands, in addition to specular light.
    if(surface==2){
      float swing=rest.y+.06*abs(rest.x)+.003*sin(180.*rest.x);
      float band=exp(-pow(abs((swing-1.627)/.012),2.));
      float glow=pow(max(0.,dot(normalize(eye+key),N)),6.);
      color*=.80+.32*max(0.,K);
      color+=glow*(.04+band*.23)*vec3(1.,.46,.33);
      color+=rim*vec3(.12,.018,.017);
    }
    if(surface==3)color*=.936-.11*rim;
    if(surface==4)color=max(color,vec3(.97,.95,.93));
    frag=vec4(srgb(max(color,vec3(0))),tint.a);
  }`;

  function setup(gl,buffer) {
    const data=prepare(buffer), program=gl.createProgram(), own=[];
    function shader(type,src){
      const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
      if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
      gl.attachShader(program,sh);gl.deleteShader(sh);
    }
    shader(gl.VERTEX_SHADER,vs);shader(gl.FRAGMENT_SHADER,fs);gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const u={};
    for(const k of ["world","projection","eye","key","palette","tint","rough","metal","night","rig","surface"])u[k]=gl.getUniformLocation(program,k);
    function upload(array,attr,n,dynamic=false){
      const b=gl.createBuffer();own.push(b);
      const slot=attr===null?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER;
      gl.bindBuffer(slot,b);
      gl.bufferData(slot,array,dynamic?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);
      if(attr!==null){
        gl.enableVertexAttribArray(attr);
        gl.vertexAttribPointer(attr,n,gl.FLOAT,false,0,0);
      }
      return b;
    }
    const f32=a=>a instanceof Float32Array?a:Float32Array.from(a);
    const texlist=[];
    function palette(arr){
      const tex=gl.createTexture();texlist.push(tex);
      gl.bindTexture(gl.TEXTURE_2D,tex);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,4,arr.length/16,0,gl.RGBA,gl.FLOAT,arr);
      return tex;
    }
    const fallback=palette(identity);
    for(const s of data.skins)s.tex=palette(s.palette);
    for(const p of data.parts){
      p.vao=gl.createVertexArray();gl.bindVertexArray(p.vao);
      p.surface=surfaceID(p.label);
      const morph=p.targets.length>0;
      p.posBuffer=upload(f32(p.vertices),0,3,morph);
      if(p.normals)p.nrmBuffer=upload(f32(p.normals),1,3,morph);
      else gl.vertexAttrib3f(1,0,0,1);
      if(p.skin){
        upload(f32(p.joints),2,4);upload(f32(p.weights),3,4);
      }
      if(p.indices){
        upload(p.indices,null);
        p.type=({1:gl.UNSIGNED_BYTE,2:gl.UNSIGNED_SHORT,4:gl.UNSIGNED_INT})[p.indices.BYTES_PER_ELEMENT];
      }
      if(morph){
        p.cache=new Float32Array(p.targets.length);
        p.tmp=new Float32Array(p.vertices.length);
        p.hasNormal=p.targets.some(t=>t.normal);
      }
    }
    gl.bindVertexArray(null);
    gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.uniform1i(u.palette,0);
    function update(p,custom){
      let dirty=false;
      for(let i=0;i<p.targets.length;i++){
        const k=custom[p.keys[i]]??p.node.weights?.[i]??p.defaults?.[i]??0;
        if(Math.abs(k-p.cache[i])>1e-5){p.cache[i]=k;dirty=true;}
      }
      if(!dirty)return;
      function apply(base,property,buffer){
        p.tmp.set(base);
        for(let i=0;i<p.targets.length;i++){
          const weight=p.cache[i], delta=p.targets[i][property];
          if(!weight||!delta)continue;
          for(let j=0;j<delta.length;j++)p.tmp[j]+=delta[j]*weight;
        }
        gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
        gl.bufferSubData(gl.ARRAY_BUFFER,0,p.tmp);
      }
      apply(p.vertices,'position',p.posBuffer);
      if(p.hasNormal&&p.normals)apply(p.normals,'normal',p.nrmBuffer);
    }
    let previous;
    function draw(cam,t,custom,isNight){
      if(t!==previous){
        data.pose(t);
        for(const s of data.skins){
          gl.bindTexture(gl.TEXTURE_2D,s.tex);
          gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,4,s.joints.length,gl.RGBA,gl.FLOAT,s.palette);
        }
        previous=t;
      }
      gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(u.projection,false,cam.projection);
      gl.uniform3fv(u.eye,cam.eye);gl.uniform3fv(u.key,cam.key);gl.uniform1f(u.night,isNight?1:0);
      let prevTex=null;
      for(const p of data.parts){
        if(p.targets.length)update(p,custom);
        gl.bindVertexArray(p.vao);
        gl.uniformMatrix4fv(u.world,false,p.node.world);
        gl.uniform1i(u.rig,p.skin?1:0);
        gl.uniform1i(u.surface,p.surface);
        const tex=p.skin?p.skin.tex:fallback;
        if(prevTex!==tex){gl.bindTexture(gl.TEXTURE_2D,tex);prevTex=tex;}
        gl.uniform4fv(u.tint,p.color);gl.uniform1f(u.rough,p.rough);gl.uniform1f(u.metal,p.metal);
        if(p.indices)gl.drawElements(gl.TRIANGLES,p.indices.length,p.type,0);
        else gl.drawArrays(gl.TRIANGLES,0,p.vertices.length/3);
      }
      gl.bindVertexArray(null);
    }
    function destroy(){
      for(const p of data.parts)gl.deleteVertexArray(p.vao);
      own.forEach(b=>gl.deleteBuffer(b));texlist.forEach(t=>gl.deleteTexture(t));gl.deleteProgram(program);
    }
    return {draw,destroy,duration:data.clip?.length||0,names:data.names};
  }
  function surfaceID(label){
    return /^Skin/.test(label)?1:/^(Red velvet|Lacquer|Crimson|Cinnabar|Roots|Silk|Parting)/.test(label)?2:
                /^(Cotton|Rib knit|Piping|Sneaker)/.test(label)?3:/^Glint/.test(label)?4:0;
  }
  // Same GLB, rig and camera on systems where WebGL 2 is disabled. Skin first,
  // then orthographically project and z-test Gouraud-shaded triangles on Canvas.
  function software(ctx,buffer){
    const data=prepare(buffer);
    let width=0,height=0,frame,depth,pixels,time;
    const srgb=new Uint8ClampedArray(4097);
    for(let i=0;i<=4096;i++){
      const x=i/4096;
      srgb[i]=255*(x<=.0031308?12.92*x:1.055*Math.pow(x,1/2.4)-.055);
    }
    const gamma=x=>srgb[Math.max(0,Math.min(4096,Math.round(x*4096)))];
    const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);

    for(const p of data.parts){
      const len=p.vertices.length;
      p.surface=surfaceID(p.label);
      p.screen=new Float32Array(len*2);
      p.rest=p.vertices;p.shading=p.normals;
      p.worldPositions=new Float32Array(len);p.worldNormals=new Float32Array(len);
      if(!p.indices)p.indices=Uint32Array.from({length:len/3},(_,i)=>i);
      if(p.targets.length){
        p.rest=p.vertices.slice();p.shading=p.normals?.slice();
        p.amount=new Float32Array(p.targets.length);
      }
      // Precompute the rest-space blush, chin shadow and hair band once.
      p.effects=new Float32Array(len/3);
      for(let i=0;i<len;i+=3){
        const x=Math.abs(p.vertices[i]),y=p.vertices[i+1],z=p.vertices[i+2];
        if(p.surface===1){
          const blush=Math.exp(-(((x-.044)/.024)**2+((y-1.534)/.014)**2))*smooth((z-.025)/.035);
          const chin=Math.exp(-(((y-1.437)/.035)**2))*smooth((z+.025)/.065);
          p.effects[i/3]=blush-.45*chin;
        }
        if(p.surface===2){
          const bend=(y+.06*x+.003*Math.sin(180*p.vertices[i])-1.627)/.012;
          p.effects[i/3]=.04+.23*Math.exp(-bend*bend);
        }
      }
    }
    function morph(p,custom){
      if(!p.amount)return false;
      let dirty=false;
      for(let i=0;i<p.targets.length;i++){
        const v=custom[p.keys[i]]??p.node.weights?.[i]??p.defaults?.[i]??0;
        if(Math.abs(p.amount[i]-v)>1e-5){dirty=true;p.amount[i]=v;}
      }
      if(!dirty)return false;
      p.rest.set(p.vertices);if(p.shading)p.shading.set(p.normals);
      for(let i=0;i<p.targets.length;i++){
        const a=p.amount[i],{position,normal}=p.targets[i];
        if(!a)continue;
        if(position)for(let j=0;j<position.length;j++)p.rest[j]+=a*position[j];
        if(normal&&p.shading)for(let j=0;j<normal.length;j++)p.shading[j]+=a*normal[j];
      }
      return true;
    }
    function deform(p){
      const V=p.rest,N=p.shading,P=p.worldPositions,D=p.worldNormals,W=p.weights,J=p.joints;
      const M=p.skin?p.skin.palette:p.node.world;
      for(let i=0,r=0;i<V.length;i+=3,r+=4){
        const x=V[i],y=V[i+1],z=V[i+2],a=N?N[i]:0,b=N?N[i+1]:0,c=N?N[i+2]:1;
        let u=0,v=0,w=0,nx=0,ny=0,nz=0;
        const count=p.skin?4:1;
        for(let k=0;k<count;k++){
          const amt=p.skin?W[r+k]:1;
          if(!amt)continue;
          const j=p.skin?16*J[r+k]:0;
          u+=amt*(M[j]*x+M[j+4]*y+M[j+8]*z+M[j+12]);
          v+=amt*(M[j+1]*x+M[j+5]*y+M[j+9]*z+M[j+13]);
          w+=amt*(M[j+2]*x+M[j+6]*y+M[j+10]*z+M[j+14]);
          nx+=amt*(M[j]*a+M[j+4]*b+M[j+8]*c);
          ny+=amt*(M[j+1]*a+M[j+5]*b+M[j+9]*c);
          nz+=amt*(M[j+2]*a+M[j+6]*b+M[j+10]*c);
        }
        const inv=1/Math.sqrt(nx*nx+ny*ny+nz*nz+1e-18);
        P[i]=u;P[i+1]=v;P[i+2]=w;
        D[i]=nx*inv;D[i+1]=ny*inv;D[i+2]=nz*inv;
      }
    }
    function project(p,cam,night){
      const P=p.worldPositions,D=p.worldNormals,A=p.screen,M=cam.projection;
      const [ex,ey,ez]=cam.eye,[lx,ly,lz]=cam.key,[red,green,blue]=p.color;
      const gloss=1-p.rough,shine=gloss*gloss*.16+p.metal*.48;
      const sunR=night?.81:1,sunG=night?.79:.987,sunB=night?.99:.982;
      const rimR=night?.155:.018,rimG=night?.12:.019,rimB=night?.24:.024;
      const s=p.surface;
      let x0=width,x1=0,y0=height,y1=0;
      for(let i=0,j=0;i<P.length;i+=3,j+=6){
        const x=P[i],y=P[i+1],z=P[i+2];
        const u=(M[0]*x+M[4]*y+M[8]*z+M[12]+1)*width*.5-.5;
        const v=(1-M[1]*x-M[5]*y-M[9]*z-M[13])*height*.5-.5;
        A[j]=u;A[j+1]=v;A[j+2]=ex*x+ey*y+ez*z;
        x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,v);y1=Math.max(y1,v);
        const nx=D[i],ny=D[i+1],nz=D[i+2];
        const ev=nx*ex+ny*ey+nz*ez, side=ev<0?-1:1;
        const light=(nx*lx+ny*ly+nz*lz)*side;
        const edge=1-Math.abs(ev), rim=edge*edge*edge, edgeL=rim*(.65+.46*side*ny+gloss);
        const d=.48+.16*smooth((light+.28)/.53)+.36*Math.max(0,light)+.074*ny*side;
        const half=Math.max(0,(Math.abs(ev)+light)*.555);
        const spec=half>.7?Math.pow(half,20+100*gloss)*shine:0;
        const back=Math.max(-light,0);
        let r=red*(d*sunR+back*.12)+spec+rimR*edgeL;
        let g=green*(d*sunG+back*.055)+spec*.89+rimG*edgeL;
        let b=blue*(d*sunB+back*.06)+spec*.85+rimB*edgeL;
        if(s===1){
          const a=p.effects[i/3], blush=Math.max(0,a),shadow=1+.31*Math.min(0,a);
          const wrap=1-smooth((light+.44)/.92);
          r=r*1.08*shadow+red*.113*wrap;
          g=g*(1.046-.306*blush)*shadow+green*.061*wrap;
          b=b*(1.031-.286*blush)*shadow+blue*.067*wrap;
        }else if(s===2){
          const k=.80+.32*Math.max(0,light),h=half*half,f=h*h*h*p.effects[i/3];
          r=r*k+f+rim*.12;g=g*k+f*.46+rim*.018;b=b*k+f*.33+rim*.017;
        }else if(s===3){
          const k=.936-.11*rim;r*=k;g*=k;b*=k;
        }else if(s===4){r=.99;g=.98;b=.97;}
        A[j+3]=gamma(r);A[j+4]=gamma(g);A[j+5]=gamma(b);
      }
      return x1>=0&&x0<width&&y1>=0&&y0<height;
    }

    // Orthographic projection permits screen-space barycentric interpolation.
    function raster(A,I,w,h,Z,C){
      for(let i=0;i<I.length;i+=3){
        const a=I[i]*6,b=I[i+1]*6,c=I[i+2]*6;
        const ax=A[a],ay=A[a+1],bx=A[b],by=A[b+1],cx=A[c],cy=A[c+1];
        const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.max(ax,bx,cx));
        if(x0>x1)continue;
        const y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.max(ay,by,cy));
        if(y0>y1)continue;
        const ux=bx-ax,uy=by-ay,vx=cx-ax,vy=cy-ay,det=ux*vy-uy*vx;
        if(Math.abs(det)<1e-9)continue;
        const du=vy/det,dv=-uy/det,fu=-vx/det,fv=ux/det;
        const az=A[a+2],bz=A[b+2]-az,cz=A[c+2]-az;
        const r=A[a+3],g=A[a+4],l=A[a+5];
        for(let y=y0;y<=y1;y++){
          let u=(x0-ax)*du+(y-ay)*fu,v=(x0-ax)*dv+(y-ay)*fv;
          for(let x=x0,p=y*w+x0;x<=x1;x++,p++,u+=du,v+=dv){
            if(u<-.000001||v<-.000001||u+v>1.000001)continue;
            const z=az+u*bz+v*cz;
            if(z<Z[p])continue;
            Z[p]=z;
            const t=p*4;
            C[t]=r+u*(A[b+3]-r)+v*(A[c+3]-r);
            C[t+1]=g+u*(A[b+4]-g)+v*(A[c+4]-g);
            C[t+2]=l+u*(A[b+5]-l)+v*(A[c+5]-l);
            C[t+3]=255;
          }
        }
      }
    }

    function draw(cam,t,custom,isNight){
      if(width!==ctx.canvas.width||height!==ctx.canvas.height){
        width=ctx.canvas.width;height=ctx.canvas.height;
        frame=ctx.createImageData(width,height);pixels=frame.data;
        depth=new Float32Array(width*height);
      }
      pixels.fill(0);depth.fill(-Infinity);
      const changed=t!==time;
      if(changed){data.pose(t);time=t;}
      for(const p of data.parts){
        if(morph(p,custom)||changed)deform(p);
        if(project(p,cam,isNight))raster(p.screen,p.indices,width,height,depth,pixels);
      }
      ctx.putImageData(frame,0,0);
    }
    function destroy(){frame=depth=pixels=null;}
    return {draw,destroy,duration:data.clip?.length||0,names:data.names};
  }
  return {setup,prepare,software};
})();
