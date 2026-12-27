function reelNetwork(url){
 try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password||u.port||u.pathname.length<2)return ''
 if(/^(?:(?:www|m)\.)?instagram\.com$/.test(u.hostname))return 'Instagram'
 if(/^(?:(?:www|m)\.)?(facebook\.com|fb\.watch)$/.test(u.hostname))return 'Facebook'
 }catch{}
 return ''
}
function reelTitle(r){return e(r.title[en]||r.title[1-en]||rawCopy('reels_qader_reels'))}
function reelPreview(r){
 return r.file?`<video muted preload="metadata" playsinline aria-hidden="true" src="/api/video/${e(r.file)}#t=0.1"></video>`:`<span class="reelNetwork">${i(reelNetwork(r.url)==='Instagram'?'Instagram':'external-link')}${reelNetwork(r.url)}</span>`
}
function embeddedReel(raw){
 const network=reelNetwork(raw)
 if(!network)return ''
 const path=new URL(raw).pathname
 if(network==='Instagram'){
 const code=path.match(/^\/(?:[\w.]+\/)?(?:reels?|p)\/([\w-]+)\/?$/)?.[1]
 return code?'https://www.instagram.com/reel/'+code+'/embed/':''
 }
 const id=path.match(/^\/(?:[\w.]+\/)?(?:reels?|videos)\/(\d+)\/?$/)?.[1]
 return id?'https://www.facebook.com/plugins/video.php?show_text=false&autoplay=true&href='+encodeURIComponent('https://www.facebook.com/reel/'+id+'/'):''
}
function reelRows(){
 return [...(d.reels||[]),...(d.synced||[])].filter(r=>r.visible&&(r.file||embeddedReel(r.url)))
}
function reelSection(){
 const rows=reelRows()
 if(!rows.length)return ''
 return `<section id="reels" class="wrap" aria-labelledby="reelHeading"><div class="heading"><div class="label">${copyText('reels_short_videos')}</div><h2 id="reelHeading">${copyText('reels_qader_reels')}</h2></div>
 <div class="reelGrid">${rows.map((r,n)=>`<button class="reelCard" onclick="playReel(${n})">${r.poster?'<img loading="lazy" decoding="async" alt="" referrerpolicy="no-referrer" src="'+e(r.poster)+'">':reelPreview(r)}<span class="playReel">${i('play')}</span><strong>${reelTitle(r)}</strong></button>`).join('')}</div></section>`
}
function playReel(n){
 const r=reelRows()[n]
 if(!r)return
 const src=r.file?'/api/video/'+r.file:r.stream
 const embed=embeddedReel(r.url)
 show(`<div class="reelPlayer"><div class="watchHere"></div><strong>${reelTitle(r)}</strong></div>`)
 const screen=modal.querySelector('.watchHere')
 function frame(){
 if(!embed){screen.textContent=rawCopy('reels_video_unavailable');return}
 screen.innerHTML=`<iframe title="${reelTitle(r)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen sandbox="allow-scripts allow-same-origin allow-presentation" referrerpolicy="strict-origin-when-cross-origin" src="${e(embed)}"></iframe>`
 }
 if(src){
 const video=document.createElement('video')
 video.controls=true;video.playsInline=true;video.autoplay=true
 if(r.poster)video.poster=r.poster
 video.onerror=()=>{if(screen.isConnected)frame()}
 screen.append(video);video.src=src
 }else frame()
 modal.addEventListener('close',()=>{screen.querySelector('video')?.pause();screen.replaceChildren();if(modal.contains(screen))modal.replaceChildren()},{once:true})
}
const syncErrors=code=>({
 account:copyText('reels_this_token_belongs_to_a_different_account_'),
 access:copyText('reels_cannot_read_posts_check_app_permissions_'),
 token:copyText('reels_access_token_invalid_or_expired_replace_it'),
 busy:copyText('reels_sync_in_progress_try_again_shortly_'),
 login:copyText('reels_please_sign_in_again_')
})[code]||copyText('reels_connection_failed_check_the_server_')
async function syncReels(action='status',source,token){
 const box=$('#socialSettings')
 if(!box)return
 const note=box.querySelector('[role=status]')
 note.textContent=t('جارٍ التحقق…','Checking…')
 box.querySelectorAll('button').forEach(b=>b.disabled=true)
 try{
 const res=await fetch('/api/social',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,source,token})})
 const accounts=await res.json()
 if(!res.ok||!Array.isArray(accounts))throw Error(res.status===401?'login':accounts.error||'network')
 if(!box.isConnected)return
 box.querySelector('.accounts').innerHTML=accounts.map(a=>{
 const ig=a.source==='instagram'
 return `<div class="syncSource"><div><b>${ig?'Instagram':'Facebook'}</b><small>${a.connected?e(a.name):ig?'@foundationkadir':t('صفحة مؤسسة قادر','Qader Foundation page')}</small></div>
 <span class="connection ${a.connected&&!a.error?'ok':''}">${a.error?syncErrors(a.error):a.connected?t('متصل','Connected'):t('غير متصل','Not connected')}</span>
 ${a.connected?`<small>${t('آخر تحديث','Updated')} ${new Date(a.updated).toLocaleString(t('ar-EG','en-GB'))} · ${a.count} ${t('مقطع','clips')}</small>
 <div class="syncButtons"><button type="button" class="btn outline" onclick="syncReels('sync','${a.source}')">${t('مزامنة الآن','Sync now')}</button><button class="danger" type="button" onclick="confirmAction('disconnect',()=>syncReels('disconnect','${a.source}'))">${t('فصل الحساب','Disconnect')}</button></div>`:''}
 <details><summary>${a.connected?t('تجديد الرمز','Replace token'):t('ربط الحساب','Connect account')}</summary>
 <form data-provider="${a.source}"><small>${ig?t('استخدم رمز حساب إنستجرام الاحترافي من Instagram Login بصلاحية قراءة الوسائط.','Use your professional Instagram Login token with media access.'):t('استخدم رمز وصول صفحة فيسبوك بصلاحية قراءة المنشورات.','Use a Facebook Page access token with post access.')}</small>
 <label>${t('رمز الوصول من Meta','Meta access token')}<input type="password" dir="ltr" autocomplete="off" name="token" required></label>
 <button class="btn">${t('ربط وبدء المزامنة','Connect and sync')}</button></form></details></div>`
 }).join('')
 box.querySelectorAll('form').forEach(form=>form.onsubmit=ev=>{ev.preventDefault();const key=form.elements.token.value.trim();form.reset();syncReels('connect',form.dataset.provider,key)})
 note.textContent=action==='status'?'':t('تم تحديث الربط.','Connection updated.')
 }catch(err){note.textContent=syncErrors(err.message)}
 finally{box.querySelectorAll('button').forEach(b=>b.disabled=false)}
}

function reelPanel(){
 return `<section id="socialSettings"><h3>${t('المزامنة التلقائية','Automatic sync')}</h3><p>${t('تظهر أحدث الريلز المؤهلة على الموقع فور ربط الحساب، وتتحدث كل ١٥ دقيقة دون نشر يدوي.','Eligible reels appear when connected and refresh every 15 minutes without manual publishing.')}</p><div class="accounts"></div><small role="status"></small></section><div class="reelManage"><button class="btn" onclick="editReel()">${i('plus')}${t('إضافة ريل','Add reel')}</button><small>${t('احفظ مسودة للمراجعة أو اضغط «نشر» لإظهار التغييرات.','Save a draft for review or publish to update the site.')}</small></div>
 ${d.reels.length?d.reels.map((r,n)=>`<div class="reelRow"><div class="reelMini">${reelPreview(r)}</div>
 <div><strong>${reelTitle(r)}</strong><small>${r.file?t('فيديو على الموقع','Uploaded video'):embeddedReel(r.url)?reelNetwork(r.url):t('رابط غير مكتمل، أضف رابط مقطع محدد.','Incomplete link. Enter a specific reel URL.')}</small>
 <label class="check"><input type="checkbox" ${r.visible?'checked':''} onchange="setField('reels.${n}.visible',this.checked)">${t('عرض على الموقع','Show on site')}</label></div>
 <div class="actions">${n?`<button onclick="moveItem('reels',${n})">${i('chevron-up')}${t('نقل لأعلى','Move up')}</button>`:''}
 <button class="svcEdit" onclick="editReel(${n})">${i('pencil')} ${t('تعديل','Edit')}</button>
 <button class="danger" onclick="removeItem('reels',${n})">${i('trash-2')} ${t('حذف','Delete')}</button></div></div>`).join(''):`<div class="emptyReels">${i('clapperboard')}<h3>${t('أضف أول ريل للمؤسسة','Add your first reel')}</h3><p>${t('ارفع فيديو من جهازك لعرضه هنا، أو أضف رابط ريل من إنستجرام أو فيسبوك.','Upload a video or add a link to a reel on Instagram or Facebook.')}</p></div>`}`
}
function editReel(n=-1){
 const item=d.reels[n],dlg=document.createElement('dialog')
 dlg.className='svcDialog reelDialog'
 dlg.setAttribute('aria-labelledby','editReelHeading')
 dlg.innerHTML=`<form><div class="svcHeader"><h2 id="editReelHeading">${item?t('تعديل الريل','Edit reel'):t('إضافة ريل','Add reel')}</h2><button type="button" data-close aria-label="${t('إغلاق','Close')}">${i('x')}</button></div>
 <div class="svcLanguages"><button type="button">${i('video')} ${t('رفع فيديو','Upload video')}</button><button type="button">${i('link')} ${t('إضافة رابط','Paste link')}</button></div>
 <div class="svcContent">
 <div class="filePane"><label class="dropZone"><input type="file" accept="video/mp4,video/webm,.mp4,.webm" name="clip"><span class="mediaButton">${i('cloud-upload')}${t('اختر فيديو','Choose video')}</span><span class="clipName">${t('حتى ١٠٠ ميجابايت','Up to 100 MB')} · MP4 / WebM</span></label>
 <video controls playsinline preload="metadata" ${item?.file?'src="/api/video/'+e(item.file)+'"':'hidden'}></video></div>
 <div class="urlPane"><label>${t('رابط الريل على إنستجرام أو فيسبوك','Instagram or Facebook reel URL')}<input dir="ltr" type="url" name="url" placeholder="https://www.instagram.com/reel/…" value="${e(item?.url)}"></label><small>${t('ضع رابط مقطع عام يسمح بالتضمين ويحتوي على معرّف الريل.','Paste a public embeddable reel URL including its video ID.')}</small></div>
 <label>${t('عنوان الريل بالعربية','Arabic title')}<input maxlength="160" name="ar" dir="rtl" value="${e(item?.title[0])}"></label>
 <label>${t('العنوان بالإنجليزية','English title')}<input maxlength="160" name="en" dir="ltr" value="${e(item?.title[1])}"></label>
 <small>${t('يكفي عنوان واحد. استخدم فقط مقاطع لديك إذن بنشرها.','One title is enough. Only use videos you have permission to publish.')}</small>
 <label class="check"><input name="visible" type="checkbox" ${item?.visible===false?'':'checked'}>${t('عرض الريل بعد النشر','Show after publishing')}</label></div>
 <div class="svcFoot"><div role="alert"></div><button class="btn" type="submit">${i('save')}${item?t('تطبيق التعديلات','Apply changes'):t('إضافة الريل','Add reel')}</button><button class="btn outline" type="button" data-close>${t('إلغاء','Cancel')}</button></div></form>`
 document.body.append(dlg)
 const form=dlg.querySelector('form'),f=form.elements,video=form.querySelector('video'),err=form.querySelector('[role=alert]'),tabs=form.querySelectorAll('.svcLanguages button'),drop=form.querySelector('.dropZone')
 let social=!!item?.url,file,local,xhr
 function mode(value){
 social=value;video.pause()
 form.querySelector('.filePane').hidden=value
 form.querySelector('.urlPane').hidden=!value
 f.url.disabled=!value
 tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(!!j===value)))
 err.textContent=''
 }
 tabs.forEach((b,j)=>b.onclick=()=>mode(!!j));mode(social)
 function choose(clip){
 if(!clip)return
 if(clip.size>100*1024*1024||!(/\.(mp4|webm)$/i.test(clip.name))) {err.textContent=t('اختر ملف MP4 أو WebM حتى ١٠٠ ميجابايت.','Choose MP4 or WebM up to 100 MB.');return}
 if(local)URL.revokeObjectURL(local)
 file=clip;local=URL.createObjectURL(clip)
 err.textContent='';video.hidden=false;video.src=local
 form.querySelector('.clipName').textContent=file.name
 }
 f.clip.onchange=()=>choose(f.clip.files[0])
 drop.ondragover=ev=>ev.preventDefault()
 drop.ondrop=ev=>{ev.preventDefault();choose(ev.dataTransfer.files[0])}
 video.onerror=()=>{err.textContent=t('تعذّر تشغيل الفيديو. جرّب ملف MP4 بترميز H.264.','Cannot play this video. Try an H.264 MP4 file.')}
 dlg.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>dlg.close())
 dlg.onclose=()=>{xhr?.abort();video.pause();if(local)URL.revokeObjectURL(local);dlg.remove()}
 form.onsubmit=async ev=>{
 ev.preventDefault()
 const title=[f.ar.value.trim(),f.en.value.trim()],url=social?f.url.value.trim():'',visible=f.visible.checked
 if(!title.some(Boolean)){err.textContent=t('اكتب عنوانًا للريل.','Enter a title.');return}
 if(social&&!embeddedReel(url)){err.textContent=t('أدخل رابط ريل كاملًا يتضمن رقم أو كود المقطع.','Enter a specific reel URL including its video ID.');return}
 if(!social&&!file&&!item?.file){err.textContent=t('اختر ملف الفيديو أولًا.','Select a video file first.');return}
 let id=social?'':item?.file
 if(!social&&file){
 if(video.error){video.onerror();return}
 form.querySelector('.svcContent').inert=true;tabs.forEach(b=>b.disabled=true);form.querySelector('[type=submit]').disabled=true
 try{
 id=await new Promise((resolve,reject)=>{
 xhr=new XMLHttpRequest();xhr.open('POST','/api/upload')
 xhr.setRequestHeader('Content-Type','application/octet-stream')
 xhr.upload.onprogress=ev=>err.textContent=t('جارٍ الرفع ','Uploading ')+Math.round(100*ev.loaded/file.size)+'%'
 xhr.responseType='json';xhr.onload=()=>xhr.status===201&&xhr.response?.id?resolve(xhr.response.id):reject()
 xhr.onerror=xhr.onabort=reject;xhr.send(file)
 })
 }catch{err.textContent=t('تعذّر الرفع. راجع الملف وتسجيل الدخول.','Upload failed. Check the file and your session.');return}
 finally{form.querySelector('.svcContent').inert=false;tabs.forEach(b=>b.disabled=false);form.querySelector('[type=submit]').disabled=false}
 }
 if(!dlg.open)return
 const reel={title,url,file:id,visible}
 if(item)d.reels[n]=reel;else d.reels.unshift(reel)
 dlg.close();change();dashboard();toast(t('تمت الإضافة للتعديلات. احفظ مسودة أو انشر.','Changes applied. Save a draft or publish.'))
 }
 dlg.showModal()
}
if(location.pathname!=='/admin'){
 let checked=Date.now()
 async function refreshSocial(){
  if(!d||document.hidden||Date.now()-checked<900000||document.querySelector('dialog[open]'))return
  checked=Date.now()
  try{
   const r=await fetch('/api/social-feed')
   if(!r.ok)return
   const rows=await r.json()
   if(!Array.isArray(rows)||document.querySelector('dialog[open]')||JSON.stringify(d.synced)===JSON.stringify(rows))return
   d.synced=rows
   const mount=$('#reelMount')
   if(!mount)return
   mount.innerHTML=reelSection()
   renderNavigation()
  }catch{}
 }
 setInterval(refreshSocial,60000)
 document.addEventListener('visibilitychange',refreshSocial)
}
