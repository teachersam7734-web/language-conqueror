// Local procedural planetarium. Project a rotating sphere and orbiting satellites onto the course canvas.
window.writingOrbits=(()=>{
 const tau=2*Math.PI,{sin,cos,sqrt,max,min,abs,atan2,asin,floor}=Math
 let seed=54751
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const ease=u=>u*u*(3-2*u),mix=(a,b,k)=>a+(b-a)*k
 const values=Float32Array.from({length:65536},random)
 function noise(x,y){
  const u=floor(x),v=floor(y),a=ease(x-u),b=ease(y-v),s=(v&255)*256,t=((v+1)&255)*256,j=u&255,k=(u+1)&255
  return mix(mix(values[s+j],values[s+k],a),mix(values[t+j],values[t+k],a),b)
 }
 function cloud(x,y){
  let a=.54,f=0
  for(let i=0;i<6;i++){f+=a*noise(x,y);const xx=x*1.77-y*1.26;y=y*1.77+x*1.26;x=xx;a*=.5}
  return f
 }
 function surface(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
 let nebula,moon,giant
 const stars=Array.from({length:1150},()=>[random(),random(),random()**5,random()*7])
 const dust=Array.from({length:1250},()=>[random()*tau,1.235+random()*.83,random(),random()*.027])
 function sky(){
  const w=940,h=520,c=surface(w,h),g=c.getContext('2d'),img=g.createImageData(w,h),b=img.data
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const u=x/w,v=y/h,i=(y*w+x)*4
   const fx=6*u,fy=v*3.25,n=cloud(fx,fy),m=cloud(fx+n*2.7+12,fy+2.25*n)
   const ridge=abs(v-.89+.75*u+.24*sin(u*6+2)+.54*(n-.5))
   const f=max(0,1.05-ridge*1.62)**2,ink=(.22+1.6*f)*max(0,m-.27)**1.28
   const cyan=.5+.5*cos(u*9-v*2),violet=.5+.5*sin(u*7+v*5)
   const hot=max(0,m-.53)*f*3.1
   b[i]=7+ink*(41+234*violet)+155*hot
   b[i+1]=12+ink*(34+139*cyan)+89*hot
   b[i+2]=39+ink*(229+94*cyan)+65*hot
   b[i+3]=255
  }
  g.putImageData(img,0,0)
  for(let i=0;i<8100;i++){
   const a=random(),x=random()*w,y=random()*h
   g.fillStyle='rgba(233,242,255,'+(.03+a**4*.45)+')';g.fillRect(x,y,.4+a*.47,.4+a*.47)
  }
  return c
 }
 function globe(size,isMoon){
  const r=size/2,c=surface(size,size),g=c.getContext('2d'),img=g.createImageData(size,size),b=img.data
  const bands=surface(800,360),p=bands.getContext('2d'),map=p.createImageData(800,360)
  const craters=[]
  if(isMoon)for(let k=0;k<57;k++)craters.push([random(),random(),.005+.065*random()**3])
  for(let y=0;y<360;y++)for(let x=0;x<800;x++){
   const u=x/800,v=y/360,i=4*(y*800+x),q=map.data
   const a=cloud(u*13,13*v),m=cloud(u*9+a,v*24+a*1.7)
   if(isMoon){
    const l=95+105*a+65*m
    q[i]=l*.89;q[i+1]=l*.96;q[i+2]=l*1.06
   }else{
    const v1=v+.036*(a-.5)+.013*sin(tau*u*4+v*15)+.018*(m-.5)
    const swirl=sin(92*v1)+.32*sin(340*v1)+.45*sin(44*v1)+.12*sin(1100*v1)
    const blend=.5+.5*sin(v1*23+m*1.25),glint=95*(a-.4)+27*swirl+65*(m-.48)
    q[i]=mix(80,255,blend)+glint
    q[i+1]=mix(116,139,blend)+glint+38*cos(v1*12)
    q[i+2]=mix(249,100,blend)+glint
   }
   q[i+3]=255
  }
  p.putImageData(map,0,0)
  for(const [u,v,a] of craters){
   const x=u*800,y=v*360,R=a*360
   const t=p.createRadialGradient(x-.32*R,y-.3*R,0,x,y,R)
   t.addColorStop(0,'#1b244590');t.addColorStop(.71,'#1f27455b');t.addColorStop(.88,'#fff9');t.addColorStop(1,'#ffeeff00')
   p.fillStyle=t;p.beginPath();p.arc(x,y,R,0,tau);p.fill()
  }
  const pixels=p.getImageData(0,0,800,360).data
  // Cache surface normals, longitude, latitude and atmospheric scattering for the lit hemisphere.
  const cells=new Float32Array(size*size*7)
  let n=0
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
   const x=(i+.5-r)/r,y=(j+.5-r)/r,d=1-x*x-y*y
   if(d<0)continue
   const z=sqrt(d),edge=(1-z)**3,L=max(0,-.66*x-.69*y+.34*z)
   cells[n++]=(j*size+i)*4;cells[n++]=400+800*atan2(x,z)/tau
   cells[n++]=800*min(359,floor(180+360*asin(y)/Math.PI))
   cells[n++]=.11+.93*L**.74;cells[n++]=edge;cells[n++]=y;cells[n++]=z
  }
  let phase=-100
  return (time,tilt)=>{
   const step=floor(time*(isMoon?3:9))
   if(phase===step)return c
   phase=step
   for(let j=0;j<n;j+=7){
    const dst=cells[j],src=4*(cells[j+2]+(floor(cells[j+1])+step)%800)
    const edge=cells[j+4],val=cells[j+3],y=cells[j+5],z=cells[j+6]
    const ring=!isMoon&&y>.09*z&&y<.18*z?.76:1
    const l=val*ring,rim=edge*(.66+.85*val),shade=(1-l)*14
    b[dst]=pixels[src]*l+rim*142+shade
    b[dst+1]=pixels[src+1]*l+rim*219+shade*.6
    b[dst+2]=pixels[src+2]*l+rim*255+shade*3.25
    b[dst+3]=min(255,z*3000)
   }
   g.putImageData(img,0,0)
   return c
  }
 }
 function halo(g,x,y,r,color){
  const gr=g.createRadialGradient(x,y,0,x,y,r)
  gr.addColorStop(0,color);gr.addColorStop(1,'transparent')
  g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)
 }
 return function orbits(canvas,quiet,hero){
  const g=canvas.getContext('2d',{alpha:false}),root=canvas.parentElement
  nebula??=sky();moon??=globe(148,true);giant??=globe(356,false)
  let w,h,p=0,raf=0,t=0,last=0,mx=0,my=0,tx=0,ty=0,boost=0,scroll=0
  const pointer=ev=>{tx=ev.clientX/w-.5;ty=ev.clientY/h-.5}
  const out=()=>{tx=ty=0}
  const flare=ev=>{if(ev.target.closest('.sky'))boost=1}
  function draw(stamp){
   if(document.hidden)return
   const ratio=min(1.45,devicePixelRatio,1750/innerWidth)
   if(w!==innerWidth||h!==innerHeight){
    w=innerWidth;h=innerHeight;canvas.width=w*ratio;canvas.height=h*ratio
    g.setTransform(ratio,0,0,ratio,0,0)
   }
   const dt=min(.08,max(0,(stamp-last)/1000))
   if(!quiet){t+=dt*(1+boost*4);mx+=(tx-mx)*.1;my+=(ty-my)*.1;boost*=.959}
   last=stamp
   scroll=root.scrollTop
   const scale=max((w+100)/940,(h+90)/520),W=940*scale,H=520*scale
   g.drawImage(nebula,(w-W)*.52+mx*50+15*sin(t*.09),(h-H)*.5+my*38+14*cos(t*.087),W,H)
   for(const [u,v,a,k] of stars){
    const x=(u*w+mx*66*a+t*(1+3*a)+w)%w,y=(v*h+my*48*a-scroll*(.02+a*.055)+100*h)%h
    g.fillStyle=k>5?'#ffdab6':k>2?'#ffffff':'#befdff'
    g.globalAlpha=.49+.24*a+.25*sin(k+t*1.66)
    const s=.62+1.6*a;g.fillRect(x,y,s,s)
    if(a>.89){g.fillRect(x-2,y+.5,6,1);g.fillRect(x+.5,y-3,1,8)}
   }
   g.globalAlpha=1
   function satellite(x,y,r,spin,blue=false){
    g.save();g.translate(x,y);g.rotate(spin)
    halo(g,0,0,r*1.6,blue?'#44deffce':'#ffaf928a')
    g.drawImage(moon(t),-r,-r,r*2,r*2)
    if(blue){g.fillStyle='#22a4ff42';g.beginPath();g.arc(0,0,r,0,tau);g.fill()}
    g.restore()
   }
   satellite(.055*w+mx*57,h*.71+my*49+16*sin(t*.27),min(76,w*.042),-.64,true)
   satellite(.91*w+mx*63,h*.86+16*cos(t*.32),min(118,w*.092),.25)
   const bb=hero?.getBoundingClientRect()
   const radius=bb?min(bb.width*.205,bb.height*.287):min(210,w*.143)
   const X=(bb?bb.left+bb.width*.518:w*.914)+mx*radius*.24
   const Y=(bb?bb.top+bb.height*.501:h*.235)+my*radius*.21+sin(t*.53)*radius*.051
   if(Y>-radius*2.6){
    g.save();g.translate(X,Y);g.rotate(-.30+.055*sin(t*.23)+mx*.19)
    const tilt=.25+my*.22+.037*sin(t*.4),R=radius
    halo(g,0,0,R*2.19,'#56dcffac');halo(g,-.71*R,-.82*R,R*1.4,'#ffb886a2')
    const angle=t*.25+4.17,side=sin(angle)
    const little=()=>satellite(cos(angle)*R*2.02,side*R*1.39,R*(.165+.046*side),.6,true)
    if(side<0)little()
    function ring(front){
      for(let j=0;j<68;j++){
       if(j>24&&j<31||j>50&&j<54)continue
       const a=R*(1.245+j*.0112)
       g.beginPath();g.ellipse(0,0,a,a*tilt,0,front?0:Math.PI,front?Math.PI:tau)
       g.globalAlpha=(front?.62:.35)*(.77+.21*cos(j*2.71))
       g.lineWidth=max(.65,R*.011)
       g.strokeStyle=j<24?'#88dffd':j<48?'#fff5cd':'#ffa57a';g.stroke()
      }
      g.globalAlpha=1
      for(const [k,d,v,h] of dust){
       const a=k+t*(.21+v*.17)
       if((sin(a)>0)!==front)continue
       g.fillStyle=v>.73?'#fffcea':'#8de6ffc9'
       const size=.6+v*1.15+1.8*boost
       g.fillRect(cos(a)*d*R,(sin(a)*d*tilt+h)*R,size,size)
      }
    }
    ring(false)
    g.drawImage(giant(t,tilt),-R,-R,2*R,2*R)
    ring(true)
    if(side>=0)little()
    satellite(1.4*R+R*.24*sin(t*.28),-.74*R+R*.19*cos(t*.3),R*.135,.72)
    halo(g,-R*.73,-R*.68,R*.42,'#fff8e4ef')
    g.restore()
   }
   if(!quiet){
    const f=t%11/2.1
    if(f<1){const x=(.78-f*.67)*w,y=(.04+f*.46)*h
     const st=g.createLinearGradient(x,y,x+w*.14,y-h*.095);st.addColorStop(0,'#fffdfd');st.addColorStop(1,'transparent')
     g.strokeStyle=st;g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+w*.14,y-h*.095);g.stroke()
     halo(g,x,y,10,'#b3fffd')
    }
   }
  }
  function frame(now){if(now-last>37)draw(now);raf=requestAnimationFrame(frame)}
  const still=()=>draw(performance.now())
  const resize=new ResizeObserver(still);resize.observe(root);if(hero)resize.observe(hero)
  if(quiet)root.addEventListener('scroll',still)
  else{root.addEventListener('pointermove',pointer);root.addEventListener('pointerleave',out);root.addEventListener('pointerdown',flare);raf=requestAnimationFrame(frame)}
  still()
  return ()=>{cancelAnimationFrame(raf);resize.disconnect();root.removeEventListener('pointermove',pointer);root.removeEventListener('pointerleave',out);root.removeEventListener('pointerdown',flare);root.removeEventListener('scroll',still)}
 }
})()
