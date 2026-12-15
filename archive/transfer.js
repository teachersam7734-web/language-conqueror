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
