// An orbiting pen draws a continuous three-dimensional ribbon of ink.
window.inkStudio=(canvas,quiet)=>{
 const g=canvas.getContext('2d'),pi=Math.PI,ta=2*pi
 let w=0,h=0,t=0,last=0,raf=0,dx=0,dy=0,mx=0,my=0,bloom=0
 const move=e=>{const box=canvas.getBoundingClientRect();mx=(e.clientX-box.left)/w-.5;my=(e.clientY-box.top)/h-.5}
 const pop=()=>{bloom=1}
 const grad=(x,y,a,b,stops)=>{
  const l=g.createLinearGradient(x,y,a,b)
  stops.forEach(([n,c])=>l.addColorStop(n,c));return l
 }
 function metal(x,a,colors){
  return grad(x,0,a,0,colors.map((c,i)=>[i/(colors.length-1),c]))
 }
 function shape(d,fill,line,lw=1){
  const p=new Path2D(d)
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(line){g.lineWidth=lw;g.strokeStyle=line;g.stroke(p)}
 }
 function pen(){
  const gold=['#953d27','#ffd278','#fff6bd','#ef913c','#a23d32','#ffd660']
  const shell=['#132670','#29f3f5','#d7feff','#637af9','#203686','#131252','#4545cf','#89edff']
  const silver=['#46709c','#efffff','#ffffff','#96e5ff','#b0a7f2','#322d86','#f8f6ff']
  // Split iridium tip, engraved channels, lacquer inlays and a translucent reservoir.
  g.shadowColor='#21268855';g.shadowBlur=19;g.shadowOffsetX=8;g.shadowOffsetY=14
  shape('M0 0 Q-8 -22 -23 -40 L-15 -76 L15 -76 L23 -40 Q9 -21 0 0',metal(-23,23,gold),'#833b59')
  g.shadowColor='transparent'
  shape('M-16 -57 Q0 -42 16 -57 L11 -41 L0 -18 L-11 -41Z',metal(-16,16,silver),'#fffbb0')
  shape('M0 0 V-37',null,'#36143c',1.8)
  g.fillStyle='#18205c';g.beginPath();g.arc(0,-38,3.8,0,ta);g.fill()
  shape('M-20 -65 L-24 -128 L-28 -145 L-27 -299 Q-24 -326 0 -330 Q24 -326 27 -299 L28 -145 L24 -128 L20 -65Z',metal(-28,28,shell),'#eeffff')
  shape('M-24 -142 L-23 -286 Q0 -303 23 -286 L24 -142 Q0 -125 -24 -142',metal(-24,24,['#006cc1','#7dfaff','#4288eb','#42277d','#09245d','#306aea']),'#141454')
  g.save();g.clip(new Path2D('M-23 -143 L-22 -285 Q0 -302 22 -285 L23 -143 Q0 -129 -23 -143'))
  for(let i=0;i<45;i++){
   const k=i*.53+t*2.7
   g.fillStyle=i%4?'#b8ffff':'#fffff8'
   g.beginPath();g.arc(15*Math.sin(k),-144-(i*28+t*34)%146,.75+1.6*(1+Math.cos(k))*.5,0,ta);g.fill()
  }
  for(let j=0;j<2;j++){
   g.beginPath()
   for(let y=0;y<164;y++)g.lineTo(17*Math.sin(.066*y-t*2+j*pi),-138-y)
   g.lineWidth=j?3:2;g.strokeStyle=j?'#fdfdedac':'#faaaef';g.stroke()
  }
  g.restore()
  for(const [y,b,l] of [[-69,22,6],[-83,22,3],[-126,26,6],[-134,27,3],[-294,28,8],[-311,24,3]]){
    g.fillStyle=metal(-b,b,gold);g.fillRect(-b,y,2*b,l)
    g.fillStyle='#fffdcd';g.fillRect(-b,y,2*b,.9)
  }
  for(let j=0;j<8;j++){g.fillStyle=metal(-22,22,silver);g.fillRect(-22,-120+j*4,44,1)}
  shape('M-14 -293 Q-20 -234 -11 -157 Q-8 -155 -7 -170 L-7 -290 Z','#f6ffff99')
  shape('M12 -303 Q22 -308 28 -301 L28 -224 Q20 -200 18 -222 L18 -285Z',metal(11,28,gold))
 }
 function draw(stamp){
  const box=canvas.getBoundingClientRect()
  if(!box.width||!box.height)return
  if(box.width!==w||box.height!==h){
   w=box.width;h=box.height
   const d=Math.min(devicePixelRatio,1.7)
   canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);g.setTransform(d,0,0,d,0,0)
  }
  if(!quiet){t+=Math.min(.075,(stamp-last)/1000);dx+=(mx-dx)*.08;dy+=(my-dy)*.08}
  last=stamp;bloom*=.928;g.clearRect(0,0,w,h)
  const scale=Math.min(w/600,h/445)
  g.save();g.translate(w*.49+dx*25,h*.52+dy*15);g.scale(scale,scale)
  for(let j=0;j<4;j++){
   g.save();g.rotate([-.3,.4,-.23,-.71][j]+.04*Math.sin(t*.6+j))
   g.beginPath();g.ellipse(0,6,221+j*32,55+j*31,0,0,ta)
   g.strokeStyle=['#ffffff','#fff9ea99','#324fcc5e','#ffffffbc'][j];g.lineWidth=1.5
   g.setLineDash(j%2?[1,5]:[]);g.stroke();g.restore()
  }
  function point(a){
    return [227*Math.sin(a),80*Math.sin(2*a+.44)+46*Math.cos(a)-35*Math.sin(a),Math.cos(a)]
  }
  const theta=3.63+.32*Math.sin(t*.79)+.32*dx
  const p=point(theta)
  const line=grad(-224,-90,240,40,[[0,'#2a29ea'],[.25,'#776bff'],[.43,'#ff4979'],[.61,'#ff8324'],[.8,'#ffce3d'],[1,'#ff5166']])
  function ribbon(front){
    for(let i=0;i<232;i++){
     const a=theta+i*ta/232,b=a+ta/232+.003
     const [x,y,z]=point(a),[X,Y]=point(b)
     if((z>0)!==front)continue
     const r=(.35+.65*Math.sin(i*pi/232)**.57)*(16+9*z+4*Math.sin(t*2+a*3))
     g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.strokeStyle=line;g.lineWidth=r;g.stroke()
    }
    for(let j=0;j<4;j++){
     g.beginPath()
     for(let i=0;i<=300;i++){
      const a=theta+i*ta/300,[x,y,z]=point(a)
      const off=(j-1.6)*9*Math.sin(i*pi/300)*(1.3+.37*Math.sin(t+a*4))
      if((z>0)!==front)g.moveTo(x,y+off)
      else g.lineTo(x,y+off)
     }
     g.lineWidth=j%2?1.5:1;g.strokeStyle=['#ff3b7588','#fffcf8aa','#fff9f9ee','#583fdef0'][j];g.stroke()
    }
  }
  g.translate(0,56);ribbon(false)
  g.save();g.translate(p[0],p[1]);g.rotate(.66+.055*Math.sin(t*.9)+dx*.14);pen();g.restore()
  ribbon(true)
  for(let i=0;i<72;i++){
    const a=theta+((t*.13+i*.618)%1)*ta,[x,y]=point(a)
    const s=1.1+1.8*(.5+.5*Math.sin(i+t*2.1))
    g.fillStyle=['#fff','#ff4474','#3844e5','#fff9cb'][i%4]
    const l=32+bloom*74
    g.beginPath();g.arc(x+l*Math.cos(23*i+t),y+l*Math.sin(i*31+.77*t),s,0,ta);g.fill()
  }
  g.translate(p[0],p[1]);g.rotate(t*.61)
  const halo=g.createRadialGradient(0,0,1,0,0,32+bloom*38)
  halo.addColorStop(0,'#fff');halo.addColorStop(.21,'#fff492bd');halo.addColorStop(1,'#fff8cd00')
  g.fillStyle=halo;g.fillRect(-80,-80,160,160)
  shape('M0 -22 L3 -3 L17 0 L3 3 L0 22 L-3 3 L-17 0 L-3 -3Z','#fff')
  g.restore()
 }
 function step(now){if(!canvas.isConnected)return;if(now-last>=29&&!document.hidden)draw(now);raf=requestAnimationFrame(step)}
 const ro=new ResizeObserver(()=>draw(performance.now()));ro.observe(canvas)
 if(!quiet){raf=requestAnimationFrame(step);canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerdown',pop)}
 draw(performance.now())
 return ()=>{ro.disconnect();cancelAnimationFrame(raf)}
}
