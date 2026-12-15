// Read independent ranges on hosts that support them. Local servers may return
// the entire file with a 200 response even when the request includes Range.
async function lcTransfer(url,{start=0,length=0,progress,refresh=false}={}){
 const chunk=768*1024
 let received=0
 async function piece(a,b){
  for(let n=0;;n++){
   const ctrl=new AbortController()
   const timer=setTimeout(()=>ctrl.abort(),45000)
   try{
    const response=await fetch(url,{headers:{Range:'bytes='+a+'-'+b},signal:ctrl.signal,cache:n||refresh?'reload':'default'})
    if(!response.ok)throw Error('Request failed '+response.status)
    const bytes=new Uint8Array(await response.arrayBuffer())
    if(response.status===200)return {bytes,total:bytes.length,whole:true}
    const m=/^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get('Content-Range')||'')
    if(!m||Number(m[1])!==a||Number(m[2])!==Math.min(b,Number(m[3])-1)||bytes.length!==Number(m[2])-a+1)throw Error('Incomplete file range')
    return {bytes,total:Number(m[3]),whole:false}
   }catch(err){
    if(n>=3)throw err
    await new Promise(resolve=>setTimeout(resolve,300*2**n))
   }finally{clearTimeout(timer)}
  }
 }
 const first=await piece(start,start+Math.min(length||chunk,chunk)-1)
 if(first.whole)return first
 const size=length?Math.min(first.total-start,length):first.total-start
 const bytes=new Uint8Array(size)
 function copy(block,offset,count){
  if(block.total!==first.total)throw Error('Updated file. Please retry.')
  bytes.set(block.whole?block.bytes.subarray(start+offset,start+offset+count):block.bytes,offset)
  received+=count
  progress?.(received,size)
 }
 copy(first,0,first.bytes.length)
 let cursor=first.bytes.length
 async function next(){
  while(cursor<size){
   const offset=cursor,count=Math.min(chunk,size-offset)
   cursor+=count
   copy(await piece(start+offset,start+offset+count-1),offset,count)
  }
 }
 await Promise.all([next(),next(),next(),next()])
 return {bytes,total:first.total,whole:size===first.total}
}

// Build the same self-contained HTML as the local distribution.
;(()=>{
 const {files,size,hash}={"files":[{"path":"offline/core-1.bin","hash":"79dac5276a913400dfe62a15683e383bb41a551c5f66d3cc1af9c55b89d145fd","size":38731050},{"path":"offline/core-2.bin","hash":"34b2c2951f0de5b4b32feb37187dc7665f19aa038779281f3dea12938fbf27de","size":38731050},{"path":"offline/core-3.bin","hash":"78adad7bf99a03d520d60e3ba529c835b90dce4666c9f12ebe18433f582fb438","size":38731048},{"path":"archive/assets/real/deck0.webp","name":"deck0.webp","mime":"image/webp","hash":"d26557e365a6692f1c35e6f2021d458dd6f8583938a7642573bfcde4ac997444","size":51654},{"path":"archive/assets/real/deck1.webp","name":"deck1.webp","mime":"image/webp","hash":"3e13b6b7df39260d53303b2d82d2a418a4fab9d910d5f0624d1df3902c9584c8","size":52606},{"path":"archive/assets/real/deck2.webp","name":"deck2.webp","mime":"image/webp","hash":"e15ad5e07c9935b2a7c58c4e9a01a3d50d59f8e7a062066ba593a59069f48603","size":50180},{"path":"archive/assets/real/deck3.webp","name":"deck3.webp","mime":"image/webp","hash":"d4a713c5c30a8cfba6ffdfe871599016f4f2697b84f8ab7f0d72ccabe8ec8311","size":52496},{"path":"archive/assets/real/u01.mp3","name":"u01.mp3","mime":"audio/mpeg","hash":"c5f8775976df546ac8413dea3a2731e32ed29abfd7ccb39298b0055211543048","size":6924373},{"path":"archive/assets/real/u02.mp3","name":"u02.mp3","mime":"audio/mpeg","hash":"1d534e72f80129f16eed0f596a0c7f6a18171e69a9ed8c71731f2b4b9f3a8f0f","size":5379596},{"path":"archive/assets/real/u03.mp3","name":"u03.mp3","mime":"audio/mpeg","hash":"f9bbb92be3893124cf6d287b2f0864b946787f98409877eb8a9705fb795e24e1","size":8031128},{"path":"archive/assets/real/u04.mp3","name":"u04.mp3","mime":"audio/mpeg","hash":"fbf260cc71295b034a84324c51102fd07b9defc278fe85c421575c2bf60cc4c2","size":5770805},{"path":"archive/assets/real/u05.mp3","name":"u05.mp3","mime":"audio/mpeg","hash":"b5fd8372e9ff59c150f79d2b4f4fa3360db3a5b0184c24a181698bdd65025713","size":6171629},{"path":"archive/assets/real/u06.m4a","name":"u06.m4a","mime":"audio/mp4","hash":"93ab9e5c8d6ca6c1ded152451afd15f86ba52ddead05bd717e45f592b0196106","size":5613047},{"path":"archive/assets/real/u07.mp3","name":"u07.mp3","mime":"audio/mpeg","hash":"3f7b4ac4570f1447f9e7be1129e75b4b002b9601c5bf548e8041e43953206155","size":6887593},{"path":"archive/assets/real/u08.mp3","name":"u08.mp3","mime":"audio/mpeg","hash":"9714126ebca4a2f8245d1d47ff8c7b9bc398d2e8cd6fe99e6f185be356a037b0","size":7637411},{"path":"archive/assets/real/u09.mp3","name":"u09.mp3","mime":"audio/mpeg","hash":"c7e63e6fe4296b011bbae363cccf8aeb6d2666953d8642e4e5fa1eab8b7e1858","size":5662136},{"path":"archive/assets/real/u10.mp3","name":"u10.mp3","mime":"audio/mpeg","hash":"7c7405772d62a8de64c0f678ead38a268a0452c6230894cb64cdb5fd05bb0066","size":6351768},{"path":"archive/assets/real/u11.mp3","name":"u11.mp3","mime":"audio/mpeg","hash":"55eeeeb16543628880b0a70b74e0a59f21461024973c05070ca4ccb0433864c0","size":6356784},{"path":"archive/assets/real/u12.mp3","name":"u12.mp3","mime":"audio/mpeg","hash":"abc30cc75c83e18d3798a94cc5a73713eec3831b94a15009d00168e7a575c7a6","size":5564804}],"size":218271981,"hash":"356b989efdefa86209888e176ea33933f36a4d39b6ccf908ae8750dc535d5a9b"}
 const root=new URL('.',document.currentScript.src)
 const total=files.reduce((sum,f)=>sum+f.size,0)
 let busy=false
 const digest=async data=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('')
 function dataURL(buffer,mime){
  return new Promise((resolve,reject)=>{
   const reader=new FileReader()
   reader.onload=()=>resolve(reader.result)
   reader.onerror=()=>reject(reader.error)
   reader.readAsDataURL(new Blob([buffer],{type:mime}))
  })
 }
 document.addEventListener('click',async e=>{
  const button=e.target.closest('[data-offline]')
  if(!button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  if(busy)return
  busy=true
  button.setAttribute('aria-busy','true')
  const message=text=>{button.textContent=text}
  try{
   message('Preparing your offline game…')
   let received=0
   const parts=[]
   for(const f of files){
    let data
    for(let i=0;i<2;i++){
     try{
      const {bytes}=await lcTransfer(new URL(f.path+'?v='+f.hash.slice(0,12),root),{
       refresh:!!i,progress:n=>message('Downloading · '+Math.floor(100*(received+n)/total)+'%')
      })
      data=bytes.buffer
      if(data.byteLength!==f.size||await digest(data)!==f.hash)throw Error('Download verification failed')
      break
     }catch(err){if(i)throw err}
    }
    if(f.mime)parts.push('<script id="real-'+f.name+'" type="application/octet-stream">',await dataURL(data,f.mime),'</script>')
    else parts.push(data)
    received+=f.size
    message('Downloading · '+Math.floor(100*received/total)+'%')
   }
   parts.push('</body></html>')
   message('Checking your file…')
   const game=new Blob(parts,{type:'text/html'})
   parts.length=0
   if(game.size!==size||await digest(await game.arrayBuffer())!==hash)throw Error('Game file mismatch')
   const link=document.createElement('a')
   link.href=URL.createObjectURL(game)
   link.download='Language Conqueror.html'
   document.body.append(link);link.click();link.remove()
   setTimeout(()=>URL.revokeObjectURL(link.href),120000)
   message('Download again')
  }catch(err){console.error(err);message('Download failed · Try again')}
  finally{busy=false;button.removeAttribute('aria-busy')}
 })
})()
