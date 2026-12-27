'use strict'
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const {promisify}=require('node:util')
const scrypt=promisify(crypto.scrypt)
const params={N:131072,r:8,p:1,maxmem:192*1024*1024}
const random=()=>crypto.randomBytes(32).toString('base64url')
const encode=(buf)=>buf.toString('base64url')
function decode32(s){
 if(typeof s!=='string'||!/^[\w-]{43}$/.test(s)||encode(Buffer.from(s,'base64url'))!==s)throw Error('Expected a 32-byte base64url secret')
 return Buffer.from(s,'base64url')
}
function verifier(password){
 const salt=crypto.randomBytes(32)
 return encode(salt)+'.'+encode(crypto.scryptSync(password,salt,32,params))
}
function credentials(dir,prod){
 let encoded=process.env.ADMIN_PASSWORD_HASH
 if(!encoded){
  if(prod)throw Error('ADMIN_PASSWORD_HASH is required')
  const file=path.join(dir,'admin.txt')
  if(!process.env.ADMIN_PASSWORD&&!fs.existsSync(file))fs.writeFileSync(file,random(),{mode:0o600,flag:'wx'})
  const password=process.env.ADMIN_PASSWORD||fs.readFileSync(file,'utf8').trim()
  if(!password)throw Error('Empty local password')
  encoded=verifier(password)
 }
 const [salt,hash]=encoded.split('.').map(decode32)
 if(!hash||encoded.split('.').length!==2)throw Error('Invalid ADMIN_PASSWORD_HASH')
 return async password=>typeof password==='string'&&password.length>0&&password.length<=512&&crypto.timingSafeEqual(hash,await scrypt(password,salt,32,params))
}
function atomic(file,bytes){
 const tmp=file+'.'+random()+'.tmp'
 try{
 fs.writeFileSync(tmp,bytes,{mode:0o600,flag:'wx',flush:true})
 fs.renameSync(tmp,file)
 }finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
}
function privateStore(dir,prod){
 const keyFile=path.join(dir,'local.key')
 let secret=process.env.DATA_KEY
 if(!secret){
  if(prod)throw Error('DATA_KEY is required')
  if(!fs.existsSync(keyFile)){
   for(const f of ['bookings.json','social.json']){
    const file=path.join(dir,f)
    if(fs.existsSync(file)&&JSON.parse(fs.readFileSync(file,'utf8')).sealed)throw Error('Restore the existing data key before starting')
   }
   fs.writeFileSync(keyFile,random(),{flag:'wx',mode:0o600,flush:true})
  }
  secret=fs.readFileSync(keyFile,'utf8').trim()
 }
 const key=decode32(secret)
 return function store(name){
 const file=path.join(dir,name),aad=Buffer.from('qader:v1:'+name)
 function open(record){
  if(record.sealed!==1)throw Error('Invalid storage format')
  const dec=crypto.createDecipheriv('aes-256-gcm',key,Buffer.from(record.iv,'base64'),{authTagLength:16})
  dec.setAAD(aad)
  dec.setAuthTag(Buffer.from(record.tag,'base64'))
  return Buffer.concat([dec.update(record.body,'base64'),dec.final()])
 }
 function write(data){
  const bytes=Buffer.from(JSON.stringify(data)),iv=crypto.randomBytes(12)
  const cipher=crypto.createCipheriv('aes-256-gcm',key,iv)
  cipher.setAAD(aad)
  const body=Buffer.concat([cipher.update(bytes),cipher.final()])
  const record={sealed:1,iv:iv.toString('base64'),tag:cipher.getAuthTag().toString('base64'),body:body.toString('base64')}
  if(!open(record).equals(bytes))throw Error('Storage verification failed')
  atomic(file,JSON.stringify(record))
 }
 function read(fallback){
  if(!fs.existsSync(file))return fallback
  const record=JSON.parse(fs.readFileSync(file,'utf8'))
  if(Object.hasOwn(record,'sealed'))return JSON.parse(open(record).toString('utf8'))
  if(name==='bookings.json'&&(!record.config||!Array.isArray(record.rows)))throw Error('Invalid bookings file')
  if(name==='social.json'&&Object.keys(record).some(k=>!['instagram','facebook'].includes(k)))throw Error('Invalid social file')
  write(record)
  return record
 }
 return {read,write}
 }
}
function settings(port,dir){
 const prod=process.env.NODE_ENV==='production'||!!process.env.SITE_ORIGIN
 if(!Number.isInteger(port)||port<1||port>65535)throw Error('Invalid PORT')
 const origin=process.env.SITE_ORIGIN
 if(prod&&(!origin||new URL(origin).protocol!=='https:'||new URL(origin).origin!==origin))throw Error('Set SITE_ORIGIN to the exact https origin, without a trailing slash')
 if(prod&&(!path.isAbsolute(dir)||!process.env.DATA_DIR||!process.env.DATA_KEY||!process.env.ADMIN_PASSWORD_HASH))throw Error('Missing production secrets or absolute DATA_DIR')
 const location=path.resolve(dir)
 const within=base=>location===base||location.startsWith(base+path.sep)
 if(within(path.join(__dirname,'public'))||(prod&&within(__dirname)))throw Error('Use an external private DATA_DIR')
 fs.mkdirSync(dir,{recursive:true,mode:0o700})
 const origins=prod?[origin]:['http://127.0.0.1:'+port,'http://localhost:'+port]
 return {prod,origins,verify:credentials(dir,prod),store:privateStore(dir,prod)}
}
module.exports={settings,atomic}
if(require.main===module){
 const password=random()
 console.log('Store the password in a password manager. Do not publish this output.\nAdmin password: '+password)
 console.log('ADMIN_PASSWORD_HASH='+verifier(password))
 console.log('DATA_KEY='+random())
}
