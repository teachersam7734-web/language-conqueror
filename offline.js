// Build the same self-contained HTML as the local distribution.
;(()=>{
 const {files,size,hash}={"files":[{"path":"offline/core-1.bin","hash":"e7aac98eb9bc8fd6cecd2ddb546cdd0aba1c659b231fe713b7f53ef61b848080","size":38730268},{"path":"offline/core-2.bin","hash":"a5ad8de5d8caa6209aa406ba8e003b4e5264036f01462d618f98076a6a000c6c","size":38730268},{"path":"offline/core-3.bin","hash":"ac0c10bfc015b8d342d72bd8ec2c8395d7cb4b5d818620e4de8df2bc46fd0dab","size":38730266},{"path":"archive/assets/real/deck0.webp","name":"deck0.webp","mime":"image/webp","hash":"d26557e365a6692f1c35e6f2021d458dd6f8583938a7642573bfcde4ac997444","size":51654},{"path":"archive/assets/real/deck1.webp","name":"deck1.webp","mime":"image/webp","hash":"3e13b6b7df39260d53303b2d82d2a418a4fab9d910d5f0624d1df3902c9584c8","size":52606},{"path":"archive/assets/real/deck2.webp","name":"deck2.webp","mime":"image/webp","hash":"e15ad5e07c9935b2a7c58c4e9a01a3d50d59f8e7a062066ba593a59069f48603","size":50180},{"path":"archive/assets/real/deck3.webp","name":"deck3.webp","mime":"image/webp","hash":"d4a713c5c30a8cfba6ffdfe871599016f4f2697b84f8ab7f0d72ccabe8ec8311","size":52496},{"path":"archive/assets/real/u01.mp3","name":"u01.mp3","mime":"audio/mpeg","hash":"c5f8775976df546ac8413dea3a2731e32ed29abfd7ccb39298b0055211543048","size":6924373},{"path":"archive/assets/real/u02.mp3","name":"u02.mp3","mime":"audio/mpeg","hash":"1d534e72f80129f16eed0f596a0c7f6a18171e69a9ed8c71731f2b4b9f3a8f0f","size":5379596},{"path":"archive/assets/real/u03.mp3","name":"u03.mp3","mime":"audio/mpeg","hash":"f9bbb92be3893124cf6d287b2f0864b946787f98409877eb8a9705fb795e24e1","size":8031128},{"path":"archive/assets/real/u04.mp3","name":"u04.mp3","mime":"audio/mpeg","hash":"fbf260cc71295b034a84324c51102fd07b9defc278fe85c421575c2bf60cc4c2","size":5770805},{"path":"archive/assets/real/u05.mp3","name":"u05.mp3","mime":"audio/mpeg","hash":"b5fd8372e9ff59c150f79d2b4f4fa3360db3a5b0184c24a181698bdd65025713","size":6171629},{"path":"archive/assets/real/u06.m4a","name":"u06.m4a","mime":"audio/mp4","hash":"93ab9e5c8d6ca6c1ded152451afd15f86ba52ddead05bd717e45f592b0196106","size":5613047},{"path":"archive/assets/real/u07.mp3","name":"u07.mp3","mime":"audio/mpeg","hash":"3f7b4ac4570f1447f9e7be1129e75b4b002b9601c5bf548e8041e43953206155","size":6887593},{"path":"archive/assets/real/u08.mp3","name":"u08.mp3","mime":"audio/mpeg","hash":"9714126ebca4a2f8245d1d47ff8c7b9bc398d2e8cd6fe99e6f185be356a037b0","size":7637411},{"path":"archive/assets/real/u09.mp3","name":"u09.mp3","mime":"audio/mpeg","hash":"c7e63e6fe4296b011bbae363cccf8aeb6d2666953d8642e4e5fa1eab8b7e1858","size":5662136},{"path":"archive/assets/real/u10.mp3","name":"u10.mp3","mime":"audio/mpeg","hash":"7c7405772d62a8de64c0f678ead38a268a0452c6230894cb64cdb5fd05bb0066","size":6351768},{"path":"archive/assets/real/u11.mp3","name":"u11.mp3","mime":"audio/mpeg","hash":"55eeeeb16543628880b0a70b74e0a59f21461024973c05070ca4ccb0433864c0","size":6356784},{"path":"archive/assets/real/u12.mp3","name":"u12.mp3","mime":"audio/mpeg","hash":"abc30cc75c83e18d3798a94cc5a73713eec3831b94a15009d00168e7a575c7a6","size":5564804}],"size":218269635,"hash":"61fba37b670e59b45014c80effa28eb76b5d5a9b31d7279a02c45b0534d8f469"}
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
      const response=await fetch(new URL(f.path+'?v='+f.hash.slice(0,12),root),{cache:i?'reload':'default'})
      if(!response.ok)throw Error('Download failed '+response.status)
      data=await response.arrayBuffer()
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
