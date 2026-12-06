const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function createGL(c,img){const gl=c.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});if(!gl)throw Error('WebGL unavailable');
 const vs='attribute vec2 p; varying vec2 uv; void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
 const fs=`precision mediump float; varying vec2 uv; uniform sampler2D tex; uniform vec2 fit; uniform vec2 pointer; uniform float phase; uniform float energy; uniform float scroll;
 void main(){vec2 q=vec2(uv.x,1.-uv.y);vec2 centered=q-.5;float t=phase;float a=energy;float bend=sin(q.y*5.2+t+q.x*1.8)*.037*a;float twist=sin(q.x*6.0-q.y*2.7-t)*.026*a;
 float lens=exp(-dot(q-pointer,q-pointer)*6.);vec2 warp=vec2(bend+(pointer.x-.5)*.055*a*lens+scroll*.024*sin(q.y*4.0),twist+(pointer.y-.5)*.08*a*lens);vec2 v=.5+(centered+warp)*fit*.90;vec3 col=texture2D(tex,clamp(v,0.001,.999)).rgb;
 float ld=(q.x*.65+q.y*.5)-(.35+.22*sin(t));float light=exp(-ld*ld*155.);float chroma=.5+.5*sin(q.x*5.+q.y*3.+t);vec3 sheen=mix(vec3(.62,.90,1.),vec3(1.,1.,.73),chroma);col=mix(col,sheen,light*a*.10);gl_FragColor=vec4(col,1.);}`;
 function shader(type,src){const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));return sh}
 const program=gl.createProgram();const vert=shader(gl.VERTEX_SHADER,vs),frag=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(program,vert);gl.attachShader(program,frag);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);const tx=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);for(const [key,val] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,key,val);const u={};for(const k of ['fit','pointer','phase','energy','scroll'])u[k]=gl.getUniformLocation(program,k);if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL texture setup failed');
 const draw=(w,h,t,e,x,y,s)=>{gl.viewport(0,0,w,h);const ar=w/h,ir=img.naturalWidth/img.naturalHeight;gl.uniform2f(u.fit,Math.min(1,ar/ir),Math.min(1,ir/ar));gl.uniform2f(u.pointer,x,y);gl.uniform1f(u.phase,t);gl.uniform1f(u.energy,e);gl.uniform1f(u.scroll,s);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(gl.isContextLost()||gl.getError()!==gl.NO_ERROR)throw Error('WebGL draw failed')};
 draw.dispose=()=>{gl.deleteTexture(tx);gl.deleteBuffer(buf);gl.deleteProgram(program);gl.deleteShader(vert);gl.deleteShader(frag);};return draw;
}
function createCanvas(c,img){const g=c.getContext('2d',{alpha:false});if(!g)throw Error('2D unavailable');const iw=img.naturalWidth,ih=img.naturalHeight;return(w,h,t,e,x,y,s)=>{const ar=w/h,ir=iw/ih;let sw=iw*Math.min(1,ar/ir)*.90,sh=ih*Math.min(1,ir/ar)*.90;const ox=(iw-sw)/2,oy=(ih-sh)/2;g.clearRect(0,0,w,h);const strips=Math.min(180,Math.max(90,Math.round(h/4)));for(let i=0;i<strips;i++){const v=i/strips;const lens=Math.exp(-Math.pow(v-y,2)*7);const dx=(Math.sin(v*5.2+t+1.1)*.037+((x-.5)*.11)*lens)*e+ s*.024*Math.sin(v*4);const dy=(Math.sin(v*3.2-t)*.023+(y-.5)*.09*lens)*e;const sy=clamp(oy+sh*(v+dy),0,ih-2);const sx=clamp(ox+sw*dx,0,iw-sw);const step=h/strips;g.drawImage(img,sx,sy,sw,Math.min(ih-sy,sh/strips+2),0,i*step,w,step+1.5)}const shine=g.createLinearGradient(0,0,w,h);const p=clamp(.45+.19*Math.sin(t),.18,.8);shine.addColorStop(0,'rgba(255,255,255,0)');shine.addColorStop(Math.max(0,p-.15),'rgba(255,255,255,0)');shine.addColorStop(p,`rgba(255,255,235,${e*.12})`);shine.addColorStop(Math.min(1,p+.15),'rgba(255,255,255,0)');shine.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=shine;g.fillRect(0,0,w,h)}}

export function mountSilk(root) {
  const ac = new AbortController(), signal = ac.signal, stops = [];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const params = new URLSearchParams(location.search);
  const forceCanvas = params.get('renderer') === 'canvas';
  const forceStatic = params.get('renderer') === 'static';
  const on = (target, type, cb, opts = {}) => target.addEventListener(type, cb, {...opts, signal});
  async function scene(el) {
    const img=el.querySelector('img'), glc=el.querySelector('.silk-gl'), c2=el.querySelector('.silk-canvas'), region=el.closest('section,footer');
    if (!img || !glc || !c2 || !region) return;
    el.dataset.engine='static';
    try { await img.decode(); } catch { return; }
    if (signal.aborted) return;
    let render=null,c=null,mode='static',raf=0,visible=false,px=.5,py=.5,tx=.5,ty=.5,scroll=0,targetScroll=0,phase=0,previous=0;
    const type=el.dataset.scene,period=type==='hero'?12000:type==='about'?16000:20000,energy=type==='hero'?1:type==='about'?.64:.46;
    el.dataset.frames='0';el.dataset.period=String(period);
    function select(kind) {
      render?.dispose?.();render=null;c=null;mode='static';el.dataset.engine='static';
      if (kind==='static') return;
      try {c=kind==='webgl'?glc:c2;render=kind==='webgl'?createGL(c,img):createCanvas(c,img);mode=kind;}
      catch(err){el.dataset.engineError=String(err.message);if(kind==='webgl')select('canvas');}
    }
    function size(){const r=el.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.25,1450/Math.max(1,r.width));const w=Math.max(1,Math.round(r.width*dpr)),h=Math.max(1,Math.round(r.height*dpr));if(c.width!==w)c.width=w;if(c.height!==h)c.height=h;return[w,h];}
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0;}
    function draw(now){
      raf=0;if(signal.aborted||!visible||document.hidden||reduced.matches||!render)return;
      const dt=previous?Math.min(50,now-previous):0;previous=now;phase=(phase+dt/period*2*Math.PI)%(2*Math.PI);const a=1-Math.exp(-dt/180);px+=(tx-px)*a;py+=(ty-py)*a;scroll+=(targetScroll-scroll)*a;
      try{const [w,h]=size();render(w,h,phase,energy,px,py,scroll);el.dataset.engine=mode;el.dataset.frames=String(+el.dataset.frames+1);}
      catch(err){el.dataset.engineError=String(err.message);if(mode==='webgl'){select('canvas');start();}else select('static');return;}
      raf=requestAnimationFrame(draw);
    }
    function start(){if(signal.aborted||!visible||document.hidden||forceStatic||reduced.matches)return;if(!render)select(forceCanvas?'canvas':'webgl');if(render&&!raf){previous=0;raf=requestAnimationFrame(draw);}}
    const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;visible?start():stop();},{threshold:.02});
    if(observer)observer.observe(region);else {visible=true;start();}
    on(glc,'webglcontextlost',e=>{e.preventDefault();if(mode==='webgl'){stop();select('canvas');start();}});
    on(region,'pointermove',e=>{if(e.pointerType==='touch')return;const r=region.getBoundingClientRect();tx=clamp((e.clientX-r.left)/Math.max(1,r.width),0,1);ty=clamp((e.clientY-r.top)/Math.max(1,r.height),0,1);},{passive:true});
    on(region,'pointerleave',()=>{tx=ty=.5;});
    on(window,'scroll',()=>{if(visible){const r=region.getBoundingClientRect();targetScroll=clamp((innerHeight-r.top)/(innerHeight+r.height),0,1);}},{passive:true});
    on(document,'visibilitychange',()=>document.hidden?stop():start());
    on(reduced,'change',()=>{if(reduced.matches){stop();el.dataset.engine='static';}else start();});
    stops.push(()=>{observer?.disconnect();stop();select('static');});
  }
  for(const el of root.querySelectorAll('.silk-scene'))scene(el);
  // Original V4.8 pointer-responsive optical typography; stop offscreen and on unmount.
  const hero=root.querySelector('.hero,.work-entrance');
  const words=hero?Array.from(hero.querySelectorAll('.optical-word,.work-word--glass,.count-number')):[];
  if(hero&&words.length){
    let visible=true,raf=0,last=0;
    const states=words.map(()=>({x:50,y:38,a:0,tx:50,ty:38,ta:0}));
    const allowed=()=>visible&&!document.hidden&&!reduced.matches&&fine.matches&&!signal.aborted;
    function render(){states.forEach((s,i)=>{words[i].style.setProperty('--glint-x',s.x.toFixed(2)+'%');words[i].style.setProperty('--glint-y',s.y.toFixed(2)+'%');words[i].style.setProperty('--glint-alpha',s.a.toFixed(3));});}
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    function tick(now){raf=0;if(!allowed()){stop();return;}const dt=last?Math.min(50,now-last):16;last=now;const k=1-Math.exp(-dt/155);let moving=false;states.forEach(s=>{s.x+=(s.tx-s.x)*k;s.y+=(s.ty-s.y)*k;s.a+=(s.ta-s.a)*k;moving ||= Math.abs(s.x-s.tx)+Math.abs(s.y-s.ty)>.12||Math.abs(s.a-s.ta)>.001;});render();if(moving)raf=requestAnimationFrame(tick);else last=0;}
    function wake(){if(allowed()&&!raf)raf=requestAnimationFrame(tick);}
    function reset(immediate=false){states.forEach(s=>{s.tx=50;s.ty=38;s.ta=0;if(immediate){s.x=50;s.y=38;s.a=0;}});if(immediate){stop();render();}else wake();}
    function sync(){hero.toggleAttribute('data-typography-paused',!visible||document.hidden);if(!allowed())reset(true);}
    on(hero,'pointermove',e=>{if(!allowed()||e.pointerType==='touch')return;words.forEach((w,i)=>{const r=w.getBoundingClientRect(),s=states[i];const dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);s.tx=clamp((e.clientX-r.left)/Math.max(1,r.width)*100,-20,120);s.ty=clamp((e.clientY-r.top)/Math.max(1,r.height)*100,-20,120);s.ta=(hero.classList.contains('work-entrance')?.19:.23)*Math.exp(-((dx/(r.width*.9+160))**2+(dy/(r.height+150))**2));});wake();},{passive:true});
    on(hero,'pointerleave',()=>reset());on(hero,'pointercancel',()=>reset());
    const io=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:0});io?.observe(hero);
    on(document,'visibilitychange',sync);on(reduced,'change',sync);on(fine,'change',sync);sync();
    stops.push(()=>{io?.disconnect();stop();});
  }
  return ()=>{ac.abort();stops.forEach(fn=>fn());};
}
