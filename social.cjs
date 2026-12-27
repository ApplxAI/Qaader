
const version=process.env.META_GRAPH_VERSION||'v27.0'
const sources=['instagram','facebook']
const interval=15*60*1000
const safeMedia=value=>{
 try{const u=new URL(value)
 if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&!u.searchParams.has('access_token')&&/(^|\.)(cdninstagram\.com|fbcdn\.net|fbsbx\.com)$/.test(u.hostname))return u.href
 }catch{}
 return ''
}
function canonical(raw,source){
 try{const url=new URL(raw,'https://www.facebook.com')
 if(source==='instagram'&&/^(www\.)?instagram\.com$/.test(url.hostname)){
 const code=url.pathname.match(/^\/(?:[\w.]+\/)?reels?\/([\w-]+)\/?$/)?.[1]
 if(code)return 'https://www.instagram.com/reel/'+code+'/'
 }else if(source==='facebook'&&/^(www\.|m\.)?facebook\.com$/.test(url.hostname)){
 const id=url.pathname.match(/^\/(?:[\w.]+\/)?reels?\/(\d+)\/?$/)?.[1]
 if(id)return 'https://www.facebook.com/reel/'+id+'/'
 }
 }catch{}
 return ''
}
async function graph(source,token,edge,fields){
 const host=source==='instagram'?'graph.instagram.com':'graph.facebook.com'
 const u=new URL('https://'+host+'/'+version+'/'+edge)
 u.searchParams.set('fields',fields)
 if(edge.includes('/'))u.searchParams.set('limit','50')
 const res=await fetch(u,{headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(12000),redirect:'error'})
 const body=await res.json()
 if(!res.ok||body.error)throw Error(body.error?.code===190?'token':'access')
 return body
}
async function read(source,token){
 const ig=source==='instagram'
 const account=await graph(source,token,'me',ig?'id,username':'id,name')
 if(!account.id||!(ig?account.username:account.name))throw Error('access')
 if(ig&&account.username.toLowerCase()!=='foundationkadir')throw Error('account')
 if(!ig&&String(account.id)!=='100063757268858'){
 const page=await graph(source,token,'100063757268858','id')
 if(String(page.id)!==String(account.id))throw Error('account')
 }
 const feed=await graph(source,token,ig?'me/media':'me/published_posts',ig?'id,caption,media_type,media_product_type,media_url,thumbnail_url,permalink,timestamp':'id,message,permalink_url,full_picture,created_time')
 if(!Array.isArray(feed.data))throw Error('access')
 const rows=[]
 for(const x of feed.data){
 if(ig&&(x.media_product_type!=='REELS'||x.media_type!=='VIDEO'))continue
 const url=canonical(ig?x.permalink:x.permalink_url,source)
 if(!url||rows.some(r=>r.url===url))continue
 const caption=(ig?x.caption:x.message)?.trim().split('\n')[0]?.slice(0,95)
 rows.push({url,source,visible:true,title:caption?[caption,caption]:['ريلز قادر','Qader Reels'],poster:safeMedia(ig?x.thumbnail_url:x.full_picture),stream:ig?safeMedia(x.media_url):'',date:Date.parse(ig?x.timestamp:x.created_time)||0})
 }
 return {name:ig?'@'+account.username:account.name,rows:rows.sort((a,b)=>b.date-a.date).slice(0,12)}
}
module.exports=function(dir,storage){
 const state=storage.read({})
 const pending=new Set()
 function save(){storage.write(state)}
 function status(){
 return sources.map(source=>{
 const x=state[source]
 return {source,connected:!!x,name:x?.name,count:x?.rows.length||0,updated:x?.updated,error:x?.error,busy:pending.has(source)}
 })
 }
 async function sync(source,key){
 if(pending.has(source))throw Error('busy')
 const prior=state[source],token=key||prior?.token
 if(!token||typeof token!=='string'||token.length>4096||/\s/.test(token))throw Error('token')
 pending.add(source)
 try{
 const feed=await read(source,token)
 state[source]={token,...feed,updated:Date.now()}
 save()
 }catch(err){
 const reason=['access','account','token'].includes(err.message)?err.message:'network'
 if(prior&&!key){prior.error=reason;if(reason==='token'||reason==='access'||reason==='account')prior.rows=[];save()}
 throw Error(reason)
 }finally{pending.delete(source)}
 }
 function tick(){
 for(const source of sources)if(state[source]&&!pending.has(source))sync(source).catch(()=>{})
 }
 setInterval(tick,interval).unref()
 tick()
 function items(manual){
 const skip=new Set(manual.map(r=>canonical(r.url,'instagram')||canonical(r.url,'facebook')))
 return sources.flatMap(s=>state[s]&&Date.now()-state[s].updated<3600000?state[s].rows:[]).filter(r=>!skip.has(r.url)).sort((a,b)=>b.date-a.date)
 }
 async function manage(b,send){
 const {action,source}=b
 if(action==='status')return send(200,status())
 if(!sources.includes(source))return send(400,{})
 if(pending.has(source))return send(409,{error:'busy'})
 if(action==='disconnect'){delete state[source];save()}
 else if(action==='sync'||action==='connect'){
 try{await sync(source,action==='connect'?b.token?.trim():null)}
 catch(err){return send(422,{error:err.message})}
 }else return send(400,{})
 send(200,status())
 }
 return {items,manage}
}
