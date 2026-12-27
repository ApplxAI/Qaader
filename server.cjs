const fs=require('fs'),crypto=require('crypto'),http=require('http')
process.chdir(__dirname)
const port=+process.env.PORT||4174, dir=process.env.DATA_DIR||'./private'
const {settings,atomic}=require('./security.cjs')
const {prod,origins,verify,store}=settings(port,dir)
const file=dir+'/site.json', random=()=>crypto.randomBytes(32).toString('base64url')
let db=fs.existsSync(file)?JSON.parse(fs.readFileSync(file)):{live:require('./seed.json'),draft:null,version:0}
const social=require('./social.cjs')(dir,store('social.json'))
const appointments=require('./booking.cjs')(dir,()=>db.live,store('bookings.json'))
const media=require('./media.cjs')(dir,()=>db.live)
let session='',until=0,idle=0,checking=false,failures=[],requests=[]
const cookie=prod?'__Host-qader=':'qader='
const attrs='; HttpOnly; SameSite=Strict'+(prod?'; Path=/; Secure':'; Path=/api')
const routes=new Set('state save publish discard login logout social reservations configure testmail cancel retry removeCancelled book'.split(' ').map(x=>'/api/'+x))
function validLink(value){
 try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&value===value.trim()}catch{return false}
}
const zlib=require('node:zlib')
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',png:'image/png',webp:'image/webp',woff2:'font/woff2'}
const assets=new Map()
// Hostinger can serve static assets directly with a week-long cache lifetime.
// Include every referenced asset version in the HTML validator as well.
const assetVersions=new Map()
for(const name of fs.readdirSync('public').sort()){
 if(!/^[a-z0-9]+\.(js|css|woff2)$/.test(name))continue
 const hash=crypto.createHash('sha256').update(fs.readFileSync('public/'+name)).digest('hex').slice(0,16)
 assetVersions.set('/'+name,hash)
}
const pageVersion=crypto.createHash('sha256').update(JSON.stringify([...assetVersions])).digest('hex').slice(0,16)
function acceptsGzip(req){
 return /(?:^|,)\s*gzip\s*(?:,|$|;\s*q=(?:1(?:\.0*)?|0\.\d*[1-9]\d*)\s*(?:,|$))/i.test(req.headers['accept-encoding']||'')
}
function sendAsset(req,res,path,admin){
 let file='public'+path,stat=fs.statSync(file),ext=path.split('.').pop()
 if(ext==='png'){
  res.setHeader('Vary','Accept')
  const webp=file.replace(/\.png$/,'.webp')
  const compressed=fs.statSync(webp,{throwIfNoEntry:false})
  if(compressed&&compressed.mtimeMs>=stat.mtimeMs&&/image\/webp/.test(req.headers.accept||'')){
   file=webp;stat=compressed;ext='webp'
  }
 }
 const text=['html','css','js'].includes(ext),gzip=text&&acceptsGzip(req)
 const key=file+(admin?':admin':'')+(gzip?':gzip':'')
 const tag='"'+[ext,stat.size,stat.mtimeMs,admin?1:0,gzip?1:0,ext==='html'?pageVersion:''].join('-')+'"'
 res.setHeader('Content-Type',types[ext])
 res.setHeader('Cache-Control',admin?'no-store':text?'no-cache':'public, max-age=86400')
 res.setHeader('ETag',tag)
 if(text)res.setHeader('Vary','Accept-Encoding')
 if(gzip)res.setHeader('Content-Encoding','gzip')
 if(ext==='html'&&!admin){
  const preload=['</api/site>; rel=preload; as=fetch; crossorigin']
  if(db.live.hero==='/hero.png'&&db.live.options?.hero!==false)preload.push('</hero.png>; rel=preload; as=image; fetchpriority=low')
  res.setHeader('Link',preload.join(', '))
 }
 if(req.headers['if-none-match']===tag){res.writeHead(304);return res.end()}
 if(!text){
  res.setHeader('Content-Length',stat.size)
  if(req.method==='HEAD')return res.end()
  return fs.createReadStream(file).on('error',()=>res.destroy()).pipe(res)
 }
 let item=assets.get(key)
 if(item?.tag!==tag){
  let content=fs.readFileSync(file,'utf8')
  if(ext==='html'&&!admin)content=content.replace(/<script defer src="\/(?:services|admin)\.js"><\/script>/g,'')
  if(ext==='html')content=content.replace(/(src|href)="(\/[a-z0-9]+\.(?:js|css|woff2))"/g,
   (match,attr,url)=>assetVersions.has(url)?attr+'="'+url+'?v='+assetVersions.get(url)+'"':match)
  item={tag,body:gzip?zlib.gzipSync(content):Buffer.from(content)}
  assets.set(key,item)
 }
 res.setHeader('Content-Length',item.body.length)
 return res.end(item.body)
}
http.createServer(async(req,res)=>{
const send=(code,obj)=>{
 const body=JSON.stringify(obj)
 res.setHeader('Content-Type','application/json')
 res.statusCode=code
 if(body.length>1024&&acceptsGzip(req)&&['/api/site','/api/state','/api/slots','/api/social-feed'].includes(req.url.split('?')[0])){
  return zlib.gzip(body,{level:4},(err,buf)=>{
   if(!err)res.setHeader('Content-Encoding','gzip')
   res.end(err?body:buf)
  })
 }
 res.end(body)
}
res.setHeader('Cache-Control','no-store')
res.setHeader('X-Content-Type-Options','nosniff')
res.setHeader('Content-Security-Policy',"default-src 'self'; object-src 'none'; script-src 'self'; connect-src 'self'; script-src-attr 'unsafe-inline'; img-src 'self' data: https://*.cdninstagram.com https://*.fbcdn.net https://*.fbsbx.com; media-src 'self' blob: https://*.cdninstagram.com https://*.fbcdn.net https://*.fbsbx.com; frame-src https://www.google.com https://www.instagram.com https://www.facebook.com; frame-ancestors 'none'; base-uri 'none'; form-action 'self'")
res.setHeader('X-Frame-Options','DENY')
res.setHeader('Referrer-Policy','strict-origin-when-cross-origin')
res.setHeader('Permissions-Policy','camera=(), microphone=(), geolocation=()')
if(prod)res.setHeader('Strict-Transport-Security','max-age=31536000')
try{
let path=req.url.split('?')[0]
const origin=origins.find(o=>new URL(o).host===req.headers.host)
if(!origin)return send(403,{})
if(req.method==='POST'){
 if(req.headers.origin!==origin)return send(403,{})
}else if(!['GET','HEAD'].includes(req.method))return send(405,{})
if(path==='/admin')res.setHeader('X-Robots-Tag','noindex, nofollow')

if(path==='/api/slots')return send(200,{deliveryModes:true,slots:appointments.available(),duration:appointments.duration()})
if(path==='/api/social-feed')return send(200,social.items(db.live.reels||[]))
if(path==='/api/site'){
 const site={...db.live,synced:social.items(db.live.reels||[]),reels:(db.live.reels||[]).filter(r=>r.visible)}
 for(const key of ['services','news','equipment','courses','team','gallery','customSections']){
  if(Array.isArray(site[key]))site[key]=site[key].filter(item=>item.visible!==false)
 }
 return send(200,site)
}
const validSession=()=>!!session&&Date.now()<Math.min(until,idle)&&req.headers.cookie?.split(/; */).includes(cookie+session)
const authorized=validSession()
if(path.startsWith('/api/video/')&&['GET','HEAD'].includes(req.method))return media.stream(req,res,path.slice(11),authorized,send)
if(path==='/api/upload'){
 if(!authorized||req.method!=='POST'||req.headers['content-type']!=='application/octet-stream')return send(403,{})
 return await media.upload(req,send)
}
if(!path.startsWith('/api/')){
const adminPage=path==='/admin'
if(path==='/'||path==='/admin')path='/index.html'
let type=types[path.split('.').pop()]
if(!type||!/^\/[a-z0-9]+\.[a-z0-9]+$/.test(path)||!fs.existsSync('public'+path))return send(404,{})
return sendAsset(req,res,path,adminPage)
}
if(!routes.has(path))return send(404,{})
if(req.method!=='POST'||req.headers['content-type']!=='application/json')return send(403,{})
const guest=path==='/api/login'||path==='/api/book'
if(!guest&&!authorized)return send(401,{})
if(guest){
 requests=requests.filter(t=>Date.now()-t<60000)
 if(requests.length>=120)return send(429,{})
 requests.push(Date.now())
}
const limit=guest?4096:['/api/save','/api/publish'].includes(path)?24000000:16384
if(Number(req.headers['content-length'])>limit)return send(413,{})
let chunks=[],len=0
for await(const chunk of req){if((len+=chunk.length)>limit)return send(413,{});chunks.push(chunk)}
let body=JSON.parse(Buffer.concat(chunks))
if(!body||typeof body!=='object'||Array.isArray(body))return send(400,{})
if(path==='/api/book')return appointments.book(body,send)
if(path==='/api/login'){
 failures=failures.filter(t=>Date.now()-t<60000)
 if(checking||failures.length>=8)return send(429,{})
 checking=true
 try{if(!await verify(body.password)){failures.push(Date.now());return send(401,{})}}
 finally{checking=false}
 session=random();until=Date.now()+8*3600000
 res.setHeader('Set-Cookie',cookie+session+attrs)
}else if(!validSession())return send(401,{})
idle=Date.now()+30*60000
if(path==='/api/social')return await social.manage(body,send)
if(['reservations','configure','testmail','cancel','retry','removeCancelled'].includes(path.slice(5)))return await appointments.manage(path.slice(5),body,send)
if(path==='/api/logout'){session='';res.setHeader('Set-Cookie',cookie+attrs+'; Max-Age=0');return send(200,{})}
if(['/api/save','/api/publish','/api/discard'].includes(path)){
if(body.version!==db.version)return send(409,{})
const next={...db,version:db.version+1,draft:null}
if(path!='/api/discard'){
let d=body.data
if(!d.services.every(s=>Array.isArray(s.modes)&&s.modes.length&&s.modes.every(x=>x==='online'||x==='onsite')))return send(400,{})
if(!media.validate(d.reels??[]))return send(400,{})
if(!d.name.every(x=>x.trim())||![d.facebook,d.messenger].every(validLink)||(d.instagram&&!validLink(d.instagram))||!/^\d{8,15}$|^$/.test(d.whatsapp))return send(400,{})
if(!(d.customSections||[]).every(s=>/^section-[a-f0-9]{24}$/.test(s.id)&&Array.isArray(s.title)&&s.title.every(v=>typeof v==='string')))return send(400,{})
next[path==='/api/save'?'draft':'live']=d
}
atomic(file,JSON.stringify(next));db=next
}
send(200,{data:db.draft||db.live,version:db.version,draft:!!db.draft})
}catch(e){send(400,{})}
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port+'   /admin'))


