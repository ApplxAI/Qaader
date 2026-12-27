function servicesPanel(){
 const items=d.services
 return `<div class="serviceToolbar">
 <label class="findService">${i('search')}<input type="search" aria-label="${t('بحث في الخدمات','Search services')}" placeholder="${t('ابحث باسم الخدمة…','Search by service name…')}" oninput="filterServices(this.value)"></label>
 <button class="btn" onclick="editService()">${i('plus')}${t('إضافة خدمة','Add service')}</button></div>
 <div class="serviceRows">${items.map((s,n)=>{
 const title=v(s.title)||v([s.title[1],s.title[0]])||t('خدمة جديدة','New service')
 const complete=[...s.title,...s.body].every(x=>x.trim())
 return `<div class="serviceRow">
 <span class="symbol">${i(s.icon)}</span>
 <div class="serviceText"><strong>${title}</strong>${cmsCheck('services.'+n+'.visible',t('إظهار الخدمة','Show service'),s.visible!==false)}${modeBadges(s)}${complete?`<p>${e(s.summary[en]||s.body[en])}</p>`:`<small>${t('أكمل الاسم والشرح باللغتين للنشر','Add both translations to publish')}</small>`}</div>
 <div class="serviceControls">
 <div class="svcSort">${[-1,1].map(step=>{
 const label=step<0?t('نقل لأعلى','Move up'):t('نقل لأسفل','Move down')
 return `<button title="${label}" aria-label="${label} · ${title}" onclick="reorderService(${n},${step})" ${!items[n+step]?'disabled':''}>${i(step<0?'chevron-up':'chevron-down')}</button>`
 }).join('')}</div>
 <button class="svcEdit" onclick="editService(${n})" aria-label="${t('تعديل','Edit')} · ${title}">${i('pencil')}${t('تعديل','Edit')}</button>
 <button type="button" class="svcDelete" onclick="removeItem('services',${n})" aria-label="${t('حذف','Delete')} · ${title}">${i('trash-2')}${t('حذف','Delete')}</button>
 </div></div>`
 }).join('')}</div>
 <p id="svcEmpty" ${items.length?'hidden':''}>${items.length?t('لا توجد خدمة بهذا الاسم.','No matching services.'):t('اضغط «إضافة خدمة» لإدخال أول خدمة.','Select Add service to get started.')}</p>`
}
function filterServices(query){
 const clean=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/[\u064b-\u065f]/g,'').trim()
 const q=clean(query)
 document.querySelectorAll('.serviceRow').forEach((row,n)=>{
 row.hidden=!clean(d.services[n].title.join(' ')).includes(q)
 row.querySelector('.svcSort').hidden=!!q
 })
 $('#svcEmpty').hidden=!!$('.serviceRow:not([hidden])')
}
function reorderService(n,step){
 const next=n+step
 if(!d.services[next])return
 d.services.splice(next,0,d.services.splice(n,1)[0])
 change();dashboard()
 const row=document.querySelectorAll('.serviceRow')[next]
 const target=row.querySelectorAll('.svcSort button')[step===1?1:0]
 ;(target.disabled?row.querySelector('.svcEdit'):target).focus({preventScroll:true})
 row.scrollIntoView({block:'nearest'})
}
function editService(n=-1,course=false){
 const items=course?d.courses:d.services
 const source=items[n],s=source?structuredClone(source):{title:['',''],summary:['',''],body:['',''],example:['',''],icon:'blocks'}
 const dialog=document.createElement('dialog')
 dialog.className='svcDialog'
 dialog.setAttribute('aria-labelledby','svcHeading')
 const fields=course?[['title','اسم الدورة','Course name',0],['summary','ملخص البطاقة','Card summary',2],['body','ما الذي سيتعلّمه الأخصائي؟','What will specialists learn?',4],['example','مثال على تكليف للأخصائي','Sample assignment for specialists',3]]:[['title','اسم الخدمة','Service name',0],['summary','ملخص البطاقة','Card summary',2],['body','شرح الخدمة','Service description',4],['example','مثال من الجلسة','Session example',3]]
 const symbols=['messages-square','blocks','book-open','person-standing','hand-heart','brain','clipboard-list','ear','heart-handshake','activity','graduation-cap']
 dialog.innerHTML=`<form>
 <div class="svcHeader"><h2 id="svcHeading">${course?(source?t('تعديل الدورة','Edit course'):t('إضافة دورة','Add course')):source?t('تعديل الخدمة','Edit service'):t('إضافة خدمة','Add service')}</h2><button type="button" data-close aria-label="${t('إغلاق','Close')}">${i('x')}</button></div>
 <div class="svcLanguages">${['العربية','English'].map((l,j)=>`<button type="button" aria-pressed="${en===j}">${l}</button>`).join('')}</div>
 <div class="svcContent">
 ${[0,1].map(j=>`<div class="svcTranslation" ${j===en?'':'hidden'}>${fields.map(([key,ar,english,rows])=>{
 const attr=`dir="${j?'ltr':'rtl'}" name="${key}${j}"`
 return `<label>${t(ar,english)}${rows?`<textarea rows="${rows}" ${attr}>${e(s[key][j])}</textarea>`:`<input ${attr} value="${e(s[key][j])}">`}</label>`
 }).join('')}</div>`).join('')}
${course?'':` <fieldset class="modeOptions"><legend>${t('طريقة تقديم الخدمة','Service delivery')}</legend>${modeChoices(s,'checkbox')}</fieldset>`}
 <fieldset><legend>${course?t('أيقونة الدورة','Course icon'):t('أيقونة الخدمة','Service icon')}</legend><div class="svcIcons">${symbols.map((key,j)=>`<label><input type="radio" aria-label="${t('أيقونة','Icon')} ${j+1}" name="symbol" value="${key}" ${s.icon===key?'checked':''}><span>${i(key)}</span></label>`).join('')}</div></fieldset>
 </div>
 <div class="svcFoot"><div role="alert"></div><button class="btn">${i(source?'save':'plus')}${source?t('تطبيق التعديلات','Apply changes'):course?t('إضافة الدورة','Add course'):t('إضافة الخدمة','Add service')}</button><button type="button" class="btn outline" data-close>${t('إلغاء','Cancel')}</button></div>
 </form>`
 document.body.append(dialog)
 const form=dialog.querySelector('form'),panes=dialog.querySelectorAll('.svcTranslation'),languages=dialog.querySelectorAll('.svcLanguages button')
 languages.forEach((btn,j)=>btn.onclick=()=>{
 panes.forEach((p,k)=>{p.hidden=k!==j;languages[k].setAttribute('aria-pressed',String(k===j))})
 dialog.querySelector('.svcContent').scrollTop=0
 })
 dialog.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>dialog.close())
 dialog.onclose=()=>dialog.remove()
 dialog.onclick=ev=>{if(ev.target===dialog){const r=dialog.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dialog.close()}}
 form.onsubmit=ev=>{
 ev.preventDefault()
 const values=new FormData(form)
 if(!course)s.modes=values.getAll('mode')
 if(!course&&!s.modes.length){dialog.querySelector('[role=alert]').textContent=t('اختر طريقة واحدة على الأقل','Select at least one delivery option');form.querySelector('.modeOptions').scrollIntoView({block:'nearest'});return}
 for(const [key] of fields)s[key]=[0,1].map(j=>values.get(key+j).trim())
 if(!s.title.some(Boolean)){
 dialog.querySelector('[role=alert]').textContent=course?t('أدخل اسم الدورة.','Enter a course name.'):t('أدخل اسم الخدمة أولًا.','Enter a service name first.')
 dialog.querySelector('.svcTranslation:not([hidden]) input').focus();return
 }
 s.icon=values.get('symbol')||s.icon
 if(course&&!source)s.visible=true
 if(source)items[n]=s;else items.unshift(s)
 dialog.close();change();dashboard()
 document.querySelectorAll('.svcEdit')[source?n:0]?.focus({preventScroll:true})
 toast(t('تم التعديل. احفظ المسودة أو انشر التغييرات.','Changes applied. Save a draft or publish.'))
 }
 dialog.showModal()
}
