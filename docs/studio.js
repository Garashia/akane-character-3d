"use strict";
(() => {
  const $=id=>document.getElementById(id), canvas=$('model'), time=$('time'), waiter=$('waiting');
  let gl=null;
  try{gl=canvas.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'low-power'});}
  catch{/* Hardware acceleration can be blocked by the host browser. */}
  const cpu=!gl&&canvas.getContext('2d',{alpha:true});
  const input={}, panel=$('inspector'), custom=Object.create(null);
  const clamp=(x,a,b)=>Math.min(Math.max(x,a),b);
  const deg=Math.PI/180, angles=['正面','右斜め前','右側面','右斜め後','背面','左斜め後','左側面','左斜め前'];
  const vw={wide:[.85,1.88,1.11],mid:[1.309,.895,.705],face:[1.556,.378,.347]};
  let mode='wide', yaw=0,pitch=0,zoom=1,dx=0,dy=0;
  let model,buffer,isNight=false,playing=false,turn=false,frame=null,clock=0,pending=false;
  let w=1,h=1;
  const sliders={Blink:'まばたき',Smile:'笑み',Open:'口を開く',Brow:'眉を上げる',Lift_R:'右胸の変形',Lift_L:'左胸の変形'};
  function pressed(id,test){$(id).setAttribute('aria-pressed',String(test));}
  function fill(el){
    el.style.setProperty('--fill',100*(+el.value-Number(el.min))/(+el.max-Number(el.min))+'%');
  }
  function loadSliders(){
    const div=$('sliders');div.replaceChildren();
    for(const key of [...new Set([...Object.keys(sliders),...model.names])]){
      if(!model.names.has(key))continue;
      const row=document.createElement('div'), label=document.createElement('label');
      const range=document.createElement('input'), value=document.createElement('output');
      row.className='slider'+(key==='Lift_R'?' split':'');
      range.id='shape_'+key; range.type='range';range.min=0;range.max=100;range.value=0;
      label.htmlFor=range.id;label.textContent=sliders[key]||key;
      value.setAttribute('for',range.id);value.textContent='0%';input[key]={range,value};
      range.oninput=()=>{
        value.textContent=range.value+'%';fill(range);custom[key]=Number(range.value)/100;invalidate();
      };
      row.append(label,range,value);div.append(row);
    }
    $('tweak').disabled=!div.children.length;
  }
  $('clear').onclick=()=>{
    for(const key of Object.keys(custom))delete custom[key];
    for(const {range,value} of Object.values(input)){range.value=0;value.textContent='0%';fill(range);}
    invalidate();
  };
  function inspector(on){
    panel.hidden=!on;$('tweak').setAttribute('aria-expanded',String(on));
    if(on)$('closePanel').focus({preventScroll:true});
  }
  $('tweak').onclick=()=>inspector(panel.hidden);
  $('closePanel').onclick=()=>inspector(false);
  $('help').onclick=()=>{inspector(false);$('guide').showModal();};
  $('guide').onclick=e=>{if(e.target===$('guide'))$('guide').close();};
  if(!document.fullscreenEnabled)$('fullScreen').hidden=true;
  $('fullScreen').onclick=async()=>{
    try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen();else await document.exitFullscreen();}
    catch{$('fullScreen').hidden=true;}
  };
  function scene(night){
    isNight=night;
    document.body.classList.toggle('night',night);
    document.querySelector('meta[name="theme-color"]').content=night?'#111934':'#f5f2ee';
    pressed('night',night);pressed('studio',!night);invalidate();
  }
  $('night').onclick=()=>scene(true);$('studio').onclick=()=>scene(false);
  const stars=document.querySelector('.stars');let seed=13;
  const rand=()=>((seed=(seed*48271)%2147483647)/2147483647);
  for(let i=0;i<90;i++){
    const star=document.createElement('i'), size=.5+1.5*rand();
    Object.assign(star.style,{left:rand()*100+'%',top:Math.pow(rand(),1.2)*55+'%',width:size+'px',height:size+'px',animationDelay:(-rand()*8)+'s'});
    stars.append(star);
  }

  // The angle increases from the character's front toward her right profile.
  function camera(){
    const [center,height,width]=vw[mode];
    const cover=Math.max(height,width*h/w)/zoom;
    const s=Math.sin(yaw*deg),c=Math.cos(yaw*deg),sp=Math.sin(pitch*deg),cp=Math.cos(pitch*deg);
    const eye=[-s*cp,sp,c*cp], right=[c,0,s], up=[s*sp,cp,-c*sp];
    const key=eye.map((x,i)=>.624*x-.41*right[i]+.665*up[i]);
    const sx=2*h/(w*cover), sy=2/cover;
    const projection=new Float32Array([
      sx*right[0],sy*up[0],-.35*eye[0],0, sx*right[1],sy*up[1],-.35*eye[1],0,
      sx*right[2],sy*up[2],-.35*eye[2],0, 2*dx/w,-center*sy*cp-2*dy/h,.35*center*sp,1
    ]);
    const ground=$('ground').style, unit=h/cover;
    ground.left=(w/2+dx)+'px';ground.top=(h/2+center*cp*unit+dy)+'px';
    ground.width=.94*unit+'px';ground.height=(.064+.8*Math.abs(sp))*unit+'px';
    ground.opacity=String(clamp((pitch+7)/7,0,1));
    const d=Math.round((yaw%360+360)%360)%360, i=Math.round(d/45)%8;
    const text=d%45===0?angles[i]:'自由視点';
    const a=$('angle');
    if(a.firstElementChild.textContent!==text)a.firstElementChild.textContent=text;
    if(a.lastElementChild.textContent!==d+'°')a.lastElementChild.textContent=d+'°';
    return {eye,key,projection};
  }
  function resize(){
    const box=canvas.getBoundingClientRect(), prevH=h;
    w=Math.max(1,box.width);h=Math.max(1,box.height);
    dx*=h/prevH;dy*=h/prevH;
    if(gl)resolution(Math.min(2.5,window.devicePixelRatio||1,Math.sqrt(2900000/(w*h))));
    invalidate();
  }
  function resolution(ratio){
    const ww=Math.max(1,Math.round(w*ratio)),hh=Math.max(1,Math.round(h*ratio));
    if(canvas.width!==ww||canvas.height!==hh){canvas.width=ww;canvas.height=hh;}
  }
  window.addEventListener('resize',resize);
  if(window.ResizeObserver)new ResizeObserver(resize).observe(canvas);
  function focus(m){
    mode=m;zoom=1;dx=dy=0;
    for(const id of Object.keys(vw))pressed(id,id===m);
    invalidate();
  }
  for(const id of Object.keys(vw))$(id).onclick=()=>focus(id);
  function spin(on){turn=on;pressed('spinBtn',on);invalidate();}
  $('spinBtn').onclick=()=>spin(!turn);
  function snap(k){spin(false);yaw=k?(Math.round(yaw/45)+k)*45:0; pitch=0;invalidate();}
  $('prev').onclick=()=>snap(1);$('nextAngle').onclick=()=>snap(-1);$('angle').onclick=()=>snap(0);
  function play(on){
    playing=Boolean(on&&model?.duration);
    if(playing&&(frame==null||frame>=model.duration))frame=0;
    $('play').querySelector('use').setAttribute('href',playing?'#stop':'#go');
    $('play').lastElementChild.textContent=playing?'一時停止':'デモ再生';
    invalidate();
  }
  $('resetView').onclick=()=>{
    play(false);frame=null;snap(0);focus('wide');$('clear').click();inspector(false);
  };
  $('play').onclick=()=>play(!playing);
  time.oninput=()=>{play(false);frame=Number(time.value)*(model?.duration||0);invalidate();};
  function invalidate(){
    if(!pending){pending=true;requestAnimationFrame(tick);}
  }
  function tick(t){
    pending=false;
    if(!model||gl?.isContextLost())return;
    if(cpu){
      // Supersample static shots. Bound the live pixel budget during camera and rig movement.
      const live=playing||turn||pts.size>0;
      resolution(Math.min(live?1.1:2,Math.sqrt((live?620000:2048000)/(w*h))));
    }
    const dt=clock?Math.min((t-clock)/1000,.15):0;
    if(playing)frame=(frame+dt)%model.duration;
    if(turn)yaw=(yaw+dt*23)%360;
    time.value=(frame||0)/(model.duration||1);
    fill(time);$('elapsed').textContent=(frame||0).toFixed(1)+' s';
    model.draw(camera(),frame,custom,isNight);
    clock=playing||turn?t:0;
    if(clock)invalidate();
  }
  document.addEventListener('visibilitychange',()=>{clock=0;if(!document.hidden)invalidate();});

  // Pointer events keep mouse, stylus and touch on the same interaction path.
  const pts=new Map();
  const metric=()=>{
    const [a,b]=pts.values();
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(5,Math.hypot(a.x-b.x,a.y-b.y)),pan:true}:{...a};
  };
  function scale(ratio,point){
    const z=clamp(zoom*ratio,.45,5.8), actual=z/zoom;
    const rect=canvas.getBoundingClientRect();
    const px=point?point.x-rect.left-w/2:0,py=point?point.y-rect.top-h/2:0;
    dx=(dx-px)*actual+px;dy=(dy-py)*actual+py;zoom=z;
  }
  canvas.oncontextmenu=e=>e.preventDefault();
  canvas.onpointerdown=e=>{
    if(pts.size>=2)return;
    canvas.setPointerCapture(e.pointerId);spin(false);
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button>0||e.shiftKey});
    if(!panel.hidden)inspector(false);
  };
  canvas.onpointermove=e=>{
    if(!pts.has(e.pointerId))return;
    const before=metric(), entry=pts.get(e.pointerId);
    entry.x=e.clientX;entry.y=e.clientY;
    const after=metric(), x=after.x-before.x,y=after.y-before.y;
    if(after.pan||e.shiftKey){
      if(after.d)scale(after.d/before.d,before);
      dx+=x;dy+=y;
    }else{
      yaw=(yaw+x*220/Math.min(w,h))%360;
      pitch=clamp(pitch+y*140/h,-80,80);
    }
    invalidate();
  };
  canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
    if(pts.delete(e.pointerId)&&cpu)invalidate();
  };
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    scale(Math.exp(-clamp(e.deltaY*(e.deltaMode===1?16:1)*.0014,-.45,.45)),{x:e.clientX,y:e.clientY});
    invalidate();
  },{passive:false});
  window.addEventListener('keydown',e=>{
    if($('guide').open||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='Escape'){inspector(false);return;}
    if(e.target.tagName==='INPUT'||(e.key===' '&&e.target.tagName==='BUTTON'))return;
    switch(e.key){
      case ' ':play(!playing);break;
      case 'ArrowLeft':snap(1);break;
      case 'ArrowRight':snap(-1);break;
      case 'ArrowUp':pitch=Math.min(80,pitch+10);break;
      case 'ArrowDown':pitch=Math.max(-80,pitch-10);break;
      case '+':case '=':scale(1.18);break;
      case '-':scale(1/1.18);break;
      case 'Home':$('resetView').click();break;
      default:return;
    }
    e.preventDefault();invalidate();
  });

  function error(text,pick=false){
    waiter.hidden=false;waiter.firstElementChild.textContent=text;waiter.querySelector('label').hidden=!pick;
    $('ground').hidden=true;
  }
  function start(bytes){
    try{
      const next=gl?AkaneModel.setup(gl,bytes):AkaneModel.software(cpu,bytes);
      if(model)model.destroy();
      buffer=bytes;model=next;
      loadSliders();waiter.hidden=true;$('ground').hidden=false;
      $('play').disabled=time.disabled=!model.duration;
      $('resetView').click();resize();
    }catch(e){
      console.error(e);error('モデルを読み込めません。akane.glb を確認してください。',true);
    }
  }
  $('file').onchange=async e=>{
    const file=e.target.files[0];if(file)start(await file.arrayBuffer());
  };
  async function init(){
    if(!gl&&!cpu){error('3D表示には Canvas または WebGL 2 対応のブラウザーが必要です。');return;}
    if(window.inlineAkane){
      const src=atob(window.inlineAkane);window.inlineAkane=null;
      const bytes=new Uint8Array(src.length);
      for(let i=0;i<src.length;i++)bytes[i]=src.charCodeAt(i);
      start(bytes.buffer);return;
    }
    if(location.protocol==='file:'){
      error('同じフォルダの akane.glb を選択してください。',true);return;
    }
    try{
      const resp=await fetch('./akane.glb');
      if(!resp.ok)throw Error(resp.status);
      start(await resp.arrayBuffer());
    }catch(e){
      console.error(e);error('読み込めませんでした。akane.glb を選択してください。',true);
    }
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();error('3D表示を復元中…');});
  canvas.addEventListener('webglcontextrestored',()=>{model=null;if(buffer)start(buffer);else init();});
  init();
})();
