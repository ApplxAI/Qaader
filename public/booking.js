const bookButton=(n=-1)=>d.options?.booking===false?'':`<button class="btn booking" onclick="openBooking(${n},this)">${i('calendar-days')}${copyText('booking_book_a_consultation')}</button>`
const dateLabel=day=>new Date(day+'T12:00:00Z').toLocaleDateString(t('ar-EG','en-GB'),{timeZone:'Africa/Cairo',weekday:'long',day:'numeric',month:'long'})
const timeLabel=slot=>new Date(slot+'Z').toLocaleTimeString(t('ar-EG','en-US'),{timeZone:'UTC',hour:'numeric',minute:'2-digit',hour12:true})
async function bookingApi(action,body){
 const r=await fetch('/api/'+action,body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
function openBooking(n=-1,origin){
 if(preview){toast(t('الحجز غير متاح في المعاينة','Booking is disabled in preview'));return}
 if(origin&&!modal.contains(origin))detailOrigin=origin
 show(`<div id="consult"><h2>${copyText('booking_book_a_consultation_heading')}</h2><div id="slotForm" role="status">${copyText('booking_loading_appointments_')}</div></div>`)
 const root=$('#slotForm')
 bookingApi('slots').then(({slots,duration,deliveryModes:structured})=>{
 if(!slots.length||!publishedItems('services').length){root.innerHTML=`<p>${copyText('booking_no_appointments_are_available_online_right')}</p>${contact()}`;return}
 const days=[...new Set(slots.map(x=>x.slice(0,10)))]
 root.innerHTML=`<span class="zone">${i('calendar-days')} ${duration} ${copyText('booking_minutes_cairo_time')}</span>
 <form id="appointment"><label>${copyText('booking_specialty')}<select name="service" required><option value="">${copyText('booking_choose_a_specialty')}</option>${publishedItems('services').map((s,j)=>`<option value="${e(s.title[0])}" ${j===n?'selected':''}>${v(s.title)}</option>`).join('')}</select></label>
 <fieldset class="modeOptions" hidden><legend>${copyText('booking_service_delivery')}</legend></fieldset>
 <label>${copyText('booking_date')}<select name="day">${days.map(day=>`<option value="${day}">${dateLabel(day)}</option>`).join('')}</select></label>
 <fieldset><legend>${copyText('booking_available_times')}</legend><div class="hours"></div></fieldset>
 <div class="pair"><label>${copyText('booking_contact_name')}<input name="person" required minlength="2" maxlength="80" autocomplete="name"></label>
 <label><span class="bookingPhoneLabel">${i('smartphone')}${copyText('booking_phone_number')}</span><input name="phone" dir="ltr" required type="tel" autocomplete="tel" maxlength="22"></label></div>
 <label class="check"><input name="consent" type="checkbox" required>${copyText('booking_i_agree_that_qader_may_store_these_details')} ${copyText('booking_consultation_email_notice')}</label>
 <div class="error" role="alert"></div><button class="btn">${copyText('booking_confirm_booking')}</button></form>`
 const form=root.querySelector('form'),day=form.elements.day
 function hours(){form.querySelector('.hours').innerHTML=slots.filter(x=>x.startsWith(day.value)).map(x=>`<label><input type="radio" name="slot" value="${x}" required><span>${timeLabel(x)}</span></label>`).join('')}
 day.onchange=hours;hours()
 const choices=form.querySelector('.modeOptions')
 const specialty=form.elements.service
 function refreshModes(){
 const selected=publishedItems('services')[specialty.selectedIndex-1]
 choices.hidden=!selected
 choices.querySelector('.deliveryPick')?.remove()
 if(selected)choices.insertAdjacentHTML('beforeend',modeChoices(selected,'radio'))
 }
 specialty.onchange=refreshModes;refreshModes()
 if(!structured)form.elements.person.maxLength=68

 form.noValidate=true
 function clearIssue(){
  form.querySelector('#bookingIssue')?.remove()
  for(const field of form.querySelectorAll('[aria-describedby="bookingIssue"]')){
   field.removeAttribute('aria-invalid')
   field.removeAttribute('aria-describedby')
  }
 }
 function issue(name,key){
  const fields=form.querySelectorAll('[name="'+name+'"]')
  const field=fields[0],anchor=field.closest('fieldset')||field.closest('label')
  const message=document.createElement('small')
  message.id='bookingIssue'
  message.className='error'
  message.setAttribute('role','alert')
  message.textContent=rawCopy('booking_'+key)
  if(anchor.matches('fieldset,.check'))anchor.after(message)
  else anchor.append(message)
  for(const input of fields){
   input.setAttribute('aria-invalid','true')
   input.setAttribute('aria-describedby',message.id)
  }
  field.focus({preventScroll:true})
  anchor.scrollIntoView({block:'center',behavior:'instant'})
 }
 form.addEventListener('input',ev=>{
  if(ev.target.hasAttribute('aria-invalid')||['service','day'].includes(ev.target.name))clearIssue()
 })
 form.onsubmit=async ev=>{
 ev.preventDefault()
 const b=Object.fromEntries(new FormData(form)),btn=form.querySelector('button'),err=form.querySelector('div.error')
 if(btn.disabled)return
 clearIssue()
 err.textContent=''
 if(!b.service)return issue('service','required_service')
 if(!b.mode)return issue('mode','required_mode')
 if(!b.slot)return issue('slot','required_slot')
 if(!b.person.trim())return issue('person','required_name')
 if(b.person.trim().length<2)return issue('person','invalid_name')
 if(!b.phone.trim())return issue('phone','required_phone')
 const phone=b.phone.replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[\s()-]/g,'')
 if(!/^\+?\d{8,15}$/.test(phone))return issue('phone','invalid_phone')
 if(!b.consent)return issue('consent','required_consent')
 btn.disabled=true;err.textContent=rawCopy('booking_booking_')
 try{
 const result=await bookingApi('book',{mode:b.mode,name:structured?b.person:b.person.trim()+(b.mode==='online'?' [أونلاين]':' [حضوري]'),phone,consent:!!b.consent,emailContact:!!b.consent,emailConsultation:!!b.consent,slot:b.slot,service:b.service})
 root.innerHTML=`<article class="receipt"><b>${copyText('booking_booking_confirmed')}</b><h3>${e(form.elements.service.selectedOptions[0].textContent)}</h3>${modeBadges({modes:[b.mode]})}<p>${dateLabel(b.day)} · ${timeLabel(b.slot)}<br>${result.duration} ${copyText('booking_minutes_cairo_time_heading')}</p><p>${copyText('booking_reference')} <bdi>${e(result.id)}</bdi></p><small>${copyText('booking_keep_this_reference_and_contact_us_for_cha')}</small></article>`
 }catch(x){
 btn.disabled=false
 err.textContent=({'422':rawCopy('booking_delivery_options_changed_refresh_the_page_'),'400':rawCopy('booking_check_name_and_phone_8_15_digits_'),'409':rawCopy('booking_that_slot_is_unavailable_choose_another_'),'429':rawCopy('booking_booking_limit_reached_please_contact_us_')})[x.message]||rawCopy('booking_unable_to_verify_booking_contact_us_before')
 if(x.message==='409'){err.insertAdjacentHTML('beforeend',' <button type="button" onclick="openBooking('+n+')">'+copyText('booking_refresh_slots')+'</button>')}
 }
 }
 }).catch(()=>{root.innerHTML=copyText('booking_unable_to_load_appointments_')+contact()})
}
let calendarState,calendarTimer,calendarGeneration=0,calendarExpiry=0
function clearCalendar(){
 clearTimeout(calendarTimer)
 calendarGeneration++
 calendarState=null
 const box=$('#calendar')
 if(box)box.textContent=t('أعد فتح تبويب الحجوزات لعرض البيانات.','Reopen Bookings to view details.')
}
if(location.pathname==='/admin'){
 addEventListener('pagehide',clearCalendar)
 addEventListener('pageshow',e=>{if(e.persisted)clearCalendar()})
 document.addEventListener('visibilitychange',()=>{if(calendarState&&Date.now()>=calendarExpiry)clearCalendar()})
}
async function loadCalendar(action='reservations',body={}){
 const box=$('#calendar');if(!box)return
 const generation=++calendarGeneration
 const status=box.querySelector('[role=status]')
 if(status)status.textContent=t('جارٍ التنفيذ…','Working…')
 try{
 const result=await bookingApi(action,body)
 if(!box.isConnected||generation!==calendarGeneration)return
 if(action==='testmail'){status.textContent=t('قَبِل مزوّد البريد رسالة الاختبار. راجع صندوق الوارد.','Test message accepted. Check the inbox.');return}
 clearTimeout(calendarTimer)
 calendarExpiry=Date.now()+30*60000
 calendarTimer=setTimeout(clearCalendar,30*60000)
 calendarState=result
 if(box.isConnected)renderCalendar(box,action)
 }catch(x){
 if(generation!==calendarGeneration)return
 if(x.message==='401'){clearCalendar();box.textContent=t('انتهت الجلسة. سجّل الدخول مجددًا.','Session expired. Sign in again.');return}
 const message=x.message==='422'?t('فشل الإرسال. راجع عنوان المرسل ومفتاح Resend والمستلم.','Sending failed. Check Resend credentials and addresses.'):x.message==='400'?t('راجع أيام العمل والمدة. للتفعيل أدخل البريدين ومفتاح الإرسال.','Check days and duration. Activation requires both email addresses and a key.'):t('تعذر التنفيذ. أعد تحميل الحجوزات.','Action failed. Refresh bookings.')
 if(status)status.textContent=message;else box.textContent=message
 }
}
function renderCalendar(box,action){
 const {config:c,rows,configured,environment}=calendarState
 const previous=Object.fromEntries([...box.querySelectorAll('.bookingFilters [name]')].map(el=>[el.name,el.value]))
 box.innerHTML=`<div class="scheduleHead"><b>${c.enabled?t('الحجز مفعّل','Bookings enabled'):t('الحجز متوقف','Bookings off')}</b><button onclick="loadCalendar()">${t('تحديث القائمة','Refresh list')}</button></div>
 <details ${!c.enabled||action==='configure'?'open':''}><summary>${t('مواعيد العمل وإشعارات البريد','Schedule and email notifications')}</summary>
 <form id="schedule"><h3>${t('أيام العمل · توقيت القاهرة','Working days · Cairo time')}</h3>
 <div class="days">${[6,0,1,2,3,4,5].map(j=>`<label><input type="checkbox" value="${j}" name="days" ${c.days.includes(j)?'checked':''}><span>${new Date(Date.UTC(2024,0,7+j)).toLocaleDateString(t('ar-EG','en-GB'),{weekday:'short',timeZone:'UTC'})}</span></label>`).join('')}</div>
 <div class="pair"><label>${t('من','From')}<input type="time" name="start" required value="${e(c.start)}"></label><label>${t('إلى','Until')}<input type="time" name="end" required value="${e(c.end)}"></label></div>
 <label>${t('مدة الاستشارة بالدقائق','Consultation length in minutes')}<select name="duration">${[15,30,45,60,90].map(m=>`<option ${m===c.duration?'selected':''}>${m}</option>`).join('')}</select></label>
 <small>${t('موعد واحد للمؤسسة في كل فترة خلال الـ٣٠ يومًا القادمة. تغيير الجدول لا يلغي الحجوزات السابقة.','One appointment per interval across all specialties for the next 30 days. Existing bookings are preserved.')}</small>
 <h3>${t('إشعارات الحجوزات','Booking alerts')}</h3>
 <label>${t('إيميل استقبال الحجوزات','Recipient email')}<input type="email" name="to" dir="ltr" value="${e(c.to)}"></label>
 <label>${t('بريد الإرسال الموثّق في Resend','Verified Resend sender')}<input type="email" name="from" dir="ltr" value="${e(c.from)}"></label>
 ${environment?'':`<label>${t('مفتاح إرسال Resend','Resend API key')}<input dir="ltr" type="password" autocomplete="new-password" name="key" placeholder="${configured?t('محفوظ · اتركه فارغًا للاحتفاظ به','Saved · leave blank to keep'):'re_…'}"></label>`}
 <small>${t('يتضمن إشعار الحجز الجديد اسم العميل ورقم جواله والتخصص المطلوب ونوع الاستشارة ورقم الحجز والموعد والمدة. تأكد من عنوان المستلم قبل الحفظ.','New booking emails include the contact name, mobile number, specialty, consultation type, reference, appointment time and duration. Verify the recipient before saving.')}</small>
 <label class="check"><input name="enabled" type="checkbox" ${c.enabled?'checked':''}>${t('تفعيل الحجز على الموقع','Enable public bookings')}</label>
 <div class="actions"><button class="btn">${t('حفظ إعدادات الحجز','Save booking settings')}</button><button type="button" onclick="confirmAction('testmail',()=>loadCalendar('testmail'))">${i('mail')} ${t('اختبار البريد','Test email')}</button></div></form></details>
 <div role="status" class="notice">${action==='configure'?t('تم حفظ إعدادات الحجز','Booking settings saved'):''}</div>
 <h3 id="bookingLogTitle">${t('سجل الحجوزات','Appointments')} · <span id="bookingCount" aria-live="polite">${rows.length}</span></h3>
 ${rows.length?`<div class="bookingFilters" role="search" aria-labelledby="bookingLogTitle"></div>
 <p class="bookingEmpty" hidden>${t('لا توجد حجوزات مطابقة. جرّب تغيير البحث أو مسح الفلاتر.','No matching bookings. Try another search or clear the filters.')}</p>
 <div class="bookingScroll" tabindex="0" role="region" aria-labelledby="bookingLogTitle">
 <table class="bookingGrid" aria-labelledby="bookingLogTitle">
 <thead><tr>${[['العميل والجوال','Client & mobile'],['التخصص والنوع','Specialty & type'],['الموعد والمدة','Date & duration'],['رقم الحجز والحالة','Reference & status'],['الإجراءات','Actions']].map(pair=>`<th scope="col">${t(...pair)}</th>`).join('')}</tr></thead>
 <tbody></tbody></table></div>`:t('لا توجد حجوزات حتى الآن.','No bookings yet.')}`
 if(rows.length)setupBookingFilters(box,rows,previous)
 box.querySelector('form').onsubmit=ev=>{
 ev.preventDefault()
 const f=new FormData(ev.target)
 loadCalendar('configure',{...Object.fromEntries(f),key:String(f.get('key')||'').trim(),days:f.getAll('days').map(Number),duration:+f.get('duration'),enabled:f.has('enabled')})
 }
}
if(location.origin==='http://127.0.0.1:4173'){
 fetch('/api/slots').then(response=>{
  if(response.status===403)location.replace('http://127.0.0.1:4174'+location.pathname+location.hash)
 })
}
function deliveryModes(service){return service?.modes||['online','onsite']}
function modeLabel(mode){return copyText(mode==='online'?'services_online':'services_onsite')}
function modeContent(mode){return i(mode==='online'?'monitor':'building-2')+modeLabel(mode)}
function modeBadges(service){
 return '<span class="modeBadges">'+deliveryModes(service).map(mode=>'<span class="delivery '+mode+'">'+modeContent(mode)+'</span>').join('')+'</span>'
}
function modeChoices(service,type){
 const options=type==='checkbox'?['online','onsite']:deliveryModes(service)
 return '<div class="deliveryPick">'+options.map(mode=>`<label><input type="${type}" name="mode" value="${mode}" ${type==='checkbox'?(deliveryModes(service).includes(mode)?'checked':''):(options.length===1?'checked required':'required')}><span>${modeContent(mode)}</span></label>`).join('')+'</div>'
}
function bookingDetails(r){
 const legacy=r.name.match(/ \[(أونلاين|حضوري)\]$/)
 const mode=r.mode||(legacy?(legacy[1]==='أونلاين'?'online':'onsite'):'')
 return {name:legacy?r.name.slice(0,-legacy[0].length):r.name,mode}
}
function bookingRow(r){
 const {name,mode}=bookingDetails(r)
 const phone=e(internationalMobile(r.phone))
 const [date,time]=r.slot.split('T')
 const status=r.cancelled?t('ملغي','Cancelled'):r.pending?t('جارٍ الإرسال','Sending'):r.sent?t('قَبِل مزوّد البريد الإشعار','Email accepted'):t('لم يُرسل','Not sent')
 return `<tr>
 <th scope="row"><bdi>${e(name)}</bdi>
 <a href="tel:${phone}">${i('smartphone')}<bdi dir="ltr">${phone}</bdi></a></th>
 <td>${v(r.service)}${mode?modeBadges({modes:[mode]}):''}</td>
 <td><bdi dir="ltr">${e(date)} · ${e(time)}</bdi><small>${r.duration} ${t('دقيقة','min')}</small></td>
 <td><bdi dir="ltr">${e(r.id)}</bdi>${r.cancelled?'':`<small class="accepted">${t('مؤكد','Confirmed')}</small>`}<small class="${r.cancelled?'voided':r.pending?'pending':r.sent?'accepted':'unsent'}">${status}</small></td>
 <td>${r.cancelled?'—':`<div class="actions">
 ${!r.pending&&!r.sent?`<button type="button" onclick="loadCalendar('retry',{id:'${r.id}'})">${t('إعادة الإرسال','Retry email')}</button>`:''}
 <button type="button" class="danger" onclick="confirmAction('cancel',()=>loadCalendar('cancel',{id:'${r.id}'}))">${t('إلغاء الحجز','Cancel appointment')}</button></div>`}</td>
 </tr>`
}
