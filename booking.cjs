const crypto=require('node:crypto')
const clock=new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
const stamp=date=>clock.format(date).replace(' ','T')
const minute=s=>Number(s.slice(0,2))*60+Number(s.slice(3))
const hhmm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')
const email=s=>typeof s==='string'&&/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(s)&&s.length<=254
const time=s=>typeof s==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(s)
module.exports=function bookings(dir,live,storage){
let data=storage.read({config:{enabled:false,days:[6,0,1,2,3,4],start:'10:00',end:'16:00',duration:30,to:'',from:'',key:''},rows:[]})
function save(next=data){storage.write(next);data=next}
function normalized(phone){
 const match=/^(?:(?:\+|00)?2)?(01[0125]\d{8})$/.exec(phone)
 return match?'+2'+match[1]:phone
}
const token=()=>process.env.RESEND_API_KEY||data.config.key
function available(){
 const c=data.config,slots=[]
 if(!c.enabled)return slots
 const now=stamp(new Date()),day0=Date.parse(now.slice(0,10)+'T00:00Z')
 const reserved=new Map()
 for(const row of data.rows)if(!row.cancelled){
 const date=row.slot.slice(0,10),start=minute(row.slot.slice(11))
 if(!reserved.has(date))reserved.set(date,[])
 reserved.get(date).push([start,start+row.duration])
 }
 for(let j=0;j<30;j++){
 const date=new Date(day0+j*86400000)
 if(!c.days.includes(date.getUTCDay()))continue
 const day=date.toISOString().slice(0,10)
 for(let m=minute(c.start);m+c.duration<=minute(c.end);m+=c.duration){
 const slot=day+'T'+hhmm(m)
 if(slot>now&&!reserved.get(day)?.some(([a,b])=>a<m+c.duration&&m<b))slots.push(slot)
 }
 }
 return slots
}
async function notify(row){
 const {from,to}=data.config
 if(!token()||!from||!to)return false
 const ltr=value=>'\u2066'+value+'\u2069'
 const contact=row?.emailContact===true?[
  'اسم العميل: '+row.name,
  'رقم الجوال: '+ltr(normalized(row.phone))
 ]:[]
 const text=row?[
  'حجز استشارة جديد لدى مؤسسة قادر',
  ...contact,
  ...(row.emailConsultation===true?[
   'التخصص المطلوب: '+row.service[0],
   'نوع الاستشارة: '+(row.mode==='online'?'أونلاين':'حضوري')
  ]:[]),
  'رقم الحجز: '+ltr(row.id),
  'الموعد: '+ltr(row.slot.replace('T',' '))+' بتوقيت القاهرة',
  'المدة: '+row.duration+' دقيقة',
  'للتفاصيل، راجع تبويب الحجوزات في لوحة التحكم.'
 ].join('\n'):'تم اختبار إعدادات البريد الخاصة بحجوزات مؤسسة قادر.'
 try{
 const res=await fetch('https://api.resend.com/emails',{method:'POST',redirect:'error',headers:{Authorization:'Bearer '+token(),'Content-Type':'application/json',...(row?{'Idempotency-Key':'qader-'+row.id+'-'+crypto.createHash('sha256').update(from+to).digest('hex').slice(0,16)}:{})},body:JSON.stringify({from,to:[to],subject:row?'حجز استشارة جديد • '+row.id:'اختبار بريد الحجوزات',text}),signal:AbortSignal.timeout(12000)})
 return res.ok&&!!(await res.json()).id
 }catch{return false}
}
const busy=new Set()
async function deliver(row){
 if(busy.has(row.id))return
 busy.add(row.id)
 try{row.sent=await notify(row);save()}catch{row.sent=false}finally{busy.delete(row.id)}
}
let recent=[]
function book(b,send){
 const service=live().services.find(s=>s.visible!==false&&s.title[0]===b.service)
 if(typeof b.name!=='string'||b.name.trim().length<2||b.name.length>80||/[<>\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(b.name)||typeof b.phone!=='string'||!/^\+?\d{8,15}$/.test(b.phone)||!service||b.consent!==true)return send(400,{})
 if(!['online','onsite'].includes(b.mode)||!(service.modes??['online','onsite']).includes(b.mode))return send(422,{})
 if(!available().includes(b.slot))return send(409,{})
 recent=recent.filter(x=>x>Date.now()-60000)
 if(recent.length>=10||data.rows.filter(r=>!r.cancelled&&normalized(r.phone)===normalized(b.phone)&&r.slot>stamp(new Date())).length>=3)return send(429,{})
 const row={id:crypto.randomBytes(6).toString('hex').toUpperCase(),name:b.name.trim(),phone:normalized(b.phone),emailContact:b.emailContact===true,emailConsultation:b.emailConsultation===true,slot:b.slot,duration:data.config.duration,service:service.title,mode:b.mode,sent:false,cancelled:false}
 save({...data,rows:[row,...data.rows]});recent.push(Date.now())
 send(201,{id:row.id,duration:row.duration})
 void deliver(row)
}
async function manage(action,b,send){
 if(action==='removeCancelled'){
  if(!Array.isArray(b.ids)||!b.ids.length||b.ids.length>100)return send(400,{})
  const ids=new Set(b.ids)
  const matched=data.rows.filter(r=>ids.has(r.id))
  if(matched.length!==b.ids.length||matched.some(r=>r.cancelled!==true||busy.has(r.id)))return send(409,{})
  save({...data,rows:data.rows.filter(r=>!ids.has(r.id))})
  return send(200,{removed:matched.length})
 }
 if(action==='configure'){
 const {enabled,days,start,end,duration,to,from,key}=b
 if(typeof enabled!=='boolean'||!Array.isArray(days)||!days.length||!days.every(n=>Number.isInteger(n)&&n>=0&&n<=6)||!time(start)||!time(end)||![15,30,45,60,90].includes(duration)||minute(end)-minute(start)<duration||typeof key!=='string'||key.length>256||typeof to!=='string'||typeof from!=='string'||(to&&!email(to))||(from&&!email(from))||(enabled&&(!email(to)||!email(from)||!(key||token()))))return send(400,{})
 save({...data,config:{enabled,days,start,end,duration,to,from,key:key||data.config.key}})
 }else if(action==='testmail')return send(await notify(null)?200:422,{})
 else if(['cancel','retry'].includes(action)){
 const row=data.rows.find(x=>x.id===b.id)
 if(!row||row.cancelled||busy.has(row.id))return send(409,{})
 if(action==='cancel'){row.cancelled=true;save()}
 else if(!row.sent){await deliver(row);if(!row.sent)return send(422,{})}
 }
 const {key,...config}=data.config
 send(200,{config,configured:!!token(),environment:!!process.env.RESEND_API_KEY,rows:data.rows.map(r=>({...r,pending:busy.has(r.id)}))})
}
return {available,book,manage,duration:()=>data.config.duration}
}
