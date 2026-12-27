const roster=data=>[0,0,0,2,2,7,1,3,4,5,6].map((s,photo)=>({specialty:[...data.services[s]?.title??['','']],photo,visible:true}))
function portrait(n,image){
if(image)return '<img loading="lazy" decoding="async" alt="" class="portrait" src="'+e(image)+'">'
return '<span aria-hidden="true" class="portrait face'+Number(n)+'"></span>'
}
function teamSection(visible){
if(!visible.length)return ''
return `<section id="team" class="wrap pad"><div class="heading"><div class="label">${copyText('team_team_qader')}</div><h2>${copyText('team_our_specialists')}</h2></div>
<div class="people deferPortraits">${visible.map(m=>`<article class="person">${portrait(m.photo,m.image)}<span>${m.role?.[en]?v(m.role):copyText(m.photo%2?'team_male':'team_female')}</span><h3>${v(m.specialty)}</h3></article>`).join('')}
<article class="person ask">${i('messages-square')}<h3>${copyText('team_need_help_choosing_a_service_')}</h3>${link(quick(),copyText('team_ask_our_team')+arr(),'more')}</article></div>
<small class="note">${copyText('team_blurred_illustrative_portraits_are_used_fo')}</small></section>`
}
function teamEditor(){
const count=d.team.filter(m=>m.visible).length
return `<div class="row roster"><b>${t('يظهر على الموقع بعد النشر','Visible after publishing')} · ${count} / ${d.team.length}</b><button class="btn" onclick="editPerson()">${i('plus')}${t('إضافة عضو','Add member')}</button></div>
<div class="teamRows" id="teamRows">${d.team.map((m,n)=>`<div class="member">${portrait(m.photo,m.image)}<div class="memberInfo"><strong>${v(m.specialty)}</strong><div class="cmsActions">${cmsMove('team',n)}</div></div>
<button role="switch" aria-checked="${m.visible}" aria-label="${t('إظهار العضو','Show member')} ${n+1}" onclick="togglePerson(${n},this)">${visibility(m.visible)}</button>
<button class="memberEdit" onclick="editPerson(${n})">${i('pencil')} ${t('تعديل','Edit')}</button>
<button class="danger" onclick="removeItem('team',${n})">${i('trash-2')} ${t('حذف','Delete')}</button></div>`).join('')}</div>`
}
function visibility(on){return '<span></span>'+ (on?t('ظاهر','Visible'):t('مخفي','Hidden'))}
function togglePerson(n,btn){let m=d.team[n];m.visible=!m.visible;btn.setAttribute('aria-checked',m.visible);btn.innerHTML=visibility(m.visible);$('.roster b').textContent=t('يظهر على الموقع بعد النشر','Visible after publishing')+' · '+d.team.filter(x=>x.visible).length+' / '+d.team.length;change()}
function editPerson(n=-1){
let current=d.team[n],options=d.services.map(s=>s.title).filter(x=>x.every(y=>y.trim()))
if(current&&!options.some(x=>x[0]===current.specialty[0]))options.push(current.specialty)
if(!options.length)return toast(t('أضف خدمة باللغتين أولًا','Add a service in both languages first'))
let photo=current?.photo??Array.from({length:12},(_,j)=>j).find(j=>!d.team.some(x=>x.photo===j))??0
show(`<form id="personForm"><h2>${current?t('تعديل العضو','Edit member'):t('إضافة عضو','Add member')}</h2>
<label>${t('التخصص','Specialty')}<select name="specialty">${options.map((x,j)=>`<option value="${j}" ${current?.specialty[0]===x[0]?'selected':''}>${v(x)}</option>`).join('')}</select></label>
<div class="pair">${[0,1].map(j=>`<label>${t('المسمّى الوظيفي (اختياري)','Role (optional)')} · ${j?'EN':'عربي'}<input name="role${j}" dir="${j?'ltr':'rtl'}" value="${e(current?.role?.[j])}"></label>`).join('')}</div>
<fieldset><legend>${t('اختر صورة مموّهة','Select a blurred portrait')}</legend><div class="choices">${Array.from({length:12},(_,j)=>`<label><input type="radio" name="photo" value="${j}" aria-label="${t(j%2?'أخصائي':'أخصائية',j%2?'Male':'Female')} ${j+1}" ${photo===j?'checked':''}>${portrait(j)}</label>`).join('')}</div></fieldset>
<label class="customPortrait"><span>${i('cloud-upload')}${t('رفع صورة خاصة وتمويهها','Upload and blur a portrait')}</span>
<input type="file" accept="image/png,image/jpeg,image/webp"><small>${t('تُحفظ النسخة المموّهة فقط. اختر صورة جاهزة لإلغاء الرفع.','Only the blurred version is saved. Select a preset to reset.')}</small></label>
<div class="portraitPreview" role="status"></div>
<label class="check"><input name="visible" type="checkbox" ${current?.visible===false?'':'checked'}>${t('إظهار على الموقع بعد النشر','Show on site after publishing')}</label>
<button class="btn">${current?t('تطبيق التعديل','Apply changes'):t('إضافة للفريق','Add to team')}</button></form>`)
const form=$('#personForm'),status=form.querySelector('.portraitPreview'),submit=form.querySelector('button.btn')
let image=current?.image||''
function previewPortrait(){status.innerHTML=image?portrait(photo,image):''}
previewPortrait()
form.querySelector('.choices').onclick=()=>{image='';previewPortrait()}
form.querySelector('[type=file]').onchange=async ev=>{
 const input=ev.target,file=input.files[0]
 if(!file)return
 input.value=''
 const presets=form.querySelector('fieldset')
 submit.disabled=input.disabled=presets.disabled=true
 try{
 if(file.size>4000000||!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error()
 const bitmap=await createImageBitmap(file)
 const side=Math.min(bitmap.width,bitmap.height)
 const small=document.createElement('canvas'),canvas=document.createElement('canvas')
 small.width=small.height=16
 small.getContext('2d').drawImage(bitmap,(bitmap.width-side)/2,(bitmap.height-side)/2,side,side,0,0,16,16)
 bitmap.close()
 canvas.width=canvas.height=192
 const ctx=canvas.getContext('2d')
 ctx.filter='blur(7px)'
 ctx.drawImage(small,-16,-16,224,224)
 image=canvas.toDataURL('image/jpeg',.9)
 previewPortrait()
 }catch{status.textContent=t('اختر صورة PNG أو JPG أو WebP حتى ٤ ميجابايت','Choose PNG, JPG or WebP up to 4 MB')}
 finally{submit.disabled=input.disabled=presets.disabled=false}
}
form.onsubmit=ev=>{
ev.preventDefault()
let data=new FormData(ev.target)
const m={image,role:[data.get('role0').trim(),data.get('role1').trim()],specialty:[...options[+data.get('specialty')]],photo:+data.get('photo'),visible:data.has('visible')}
if(current)d.team[n]=m;else d.team.unshift(m)
modal.close();change();dashboard()
}
}
