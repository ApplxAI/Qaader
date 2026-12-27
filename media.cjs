const fs=require('node:fs'),crypto=require('node:crypto')
const {pipeline}=require('node:stream/promises')
const validFile=/^[a-f0-9]{32}\.(mp4|webm)$/
function validSocial(value){
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&/^(?:(?:www|m)\.)?(?:instagram\.com|facebook\.com|fb\.watch)$/.test(u.hostname)&&u.pathname.length>1}catch{return false}
}
module.exports=(dir,live)=>{
 const folder=dir+'/reels/'
 fs.mkdirSync(folder,{recursive:true})
 async function upload(req,send){
 const size=Number(req.headers['content-length'])
 if(!Number.isInteger(size)||size<16||size>100*1024*1024)return send(413,{})
 const name=crypto.randomBytes(16).toString('hex'),file=folder+name+'.part'
 try{
 await pipeline(req,fs.createWriteStream(file,{flags:'wx',mode:0o600}))
 const head=Buffer.alloc(12),fd=fs.openSync(file,'r')
 try{fs.readSync(fd,head,0,12,0)}finally{fs.closeSync(fd)}
 const ext=head.toString('ascii',4,8)==='ftyp'?'mp4':head.readUInt32BE()===0x1a45dfa3?'webm':null
 if(!ext||fs.statSync(file).size!==size)return send(415,{})
 const id=name+'.'+ext
 fs.renameSync(file,folder+id)
 send(201,{id})
 }finally{if(fs.existsSync(file))fs.unlinkSync(file)}
 }
 function stream(req,res,id,authorized,send){
 if(!validFile.test(id)||!fs.existsSync(folder+id)||(!authorized&&!live().reels?.some(r=>r.file===id&&r.visible)))return send(404,{})
 const file=folder+id,size=fs.statSync(file).size
 let start=0,end=size-1
 const range=req.headers.range
 res.setHeader('Accept-Ranges','bytes')
 if(range){
 const parts=/^bytes=(\d*)-(\d*)$/.exec(range)
 if(parts){
 start=parts[1]?Number(parts[1]):Math.max(0,size-Number(parts[2]))
 if(parts[1]&&parts[2])end=Math.min(end,Number(parts[2]))
 }
 if(!parts||start>end){res.writeHead(416,{'Content-Range':'bytes */'+size});return res.end()}
 res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)
 }
 res.writeHead(range?206:200,{'Content-Type':id.endsWith('.mp4')?'video/mp4':'video/webm','Content-Length':end-start+1})
 if(req.method==='HEAD')return res.end()
 const stream=fs.createReadStream(file,{start,end})
 res.on('close',()=>stream.destroy());stream.on('error',()=>res.destroy());stream.pipe(res)
 }
 function validate(rows){
 return Array.isArray(rows)&&rows.every(r=>typeof r.visible==='boolean'&&Array.isArray(r.title)&&r.title.length===2&&r.title.every(v=>typeof v==='string'&&v.length<=160)&&
 (r.file?validFile.test(r.file)&&fs.existsSync(folder+r.file)&&!r.url:validSocial(r.url)))
 }
 return {upload,stream,validate}
}
