// Family observations only. No clinical scoring and no transmission of answers.
function familyChecklist(){
 return {
  visible:true,booking:true,min:'16',max:'30',
  title:['مؤشرات التوحد عند الأطفال','Early signs of autism'],
  intro:['هل لديك تساؤلات عن تواصل طفلك أو لعبه؟ سجّل ما تلاحظه في يومه، واحصل على ملخص يساعدك في حوارك مع المختص.','Have questions about how your child communicates or plays? Organize your observations into a summary to discuss with a professional.'],
  guidance:['دوّن موقفًا من الحياة اليومية لكل نقطة تود مناقشتها، وشارك ملاحظاتك مع طبيب الأطفال.','Think of a daily example for each concern and share your observations with your child’s doctor.'],
  resource:['الاستبيان الرسمي M-CHAT-R/F بالعربية (PDF)','Official M-CHAT-R/F questionnaire (PDF)'],
  url:['https://www.mchatscreen.com/wp-content/uploads/2015/05/M-CHAT-R_F_Arabic.pdf','https://www.mchatscreen.com/wp-content/uploads/2025/06/M-CHAT-R_F_March_2025.v2.pdf'],
  questions:[
   ['هل يهمّك مناقشة طريقة استجابة طفلك عندما تناديه في مكان هادئ؟','Would you like to discuss how your child responds when called in a quiet room?'],
   ['هل لديك تساؤلات عن الطريقة التي يشاركك بها طفلك فرحته بشيء لفت نظره؟','Do you have questions about how your child shares excitement about something interesting?'],
   ['هل يقلقك استخدام طفلك للإشارات أو تعبيرات الوجه للتواصل معك؟','Are you concerned about how your child uses gestures or facial expressions to communicate?'],
   ['هل تودّ مناقشة مشاركة طفلك في ألعاب تتبادلان فيها الأدوار؟','Would you like to discuss how your child joins in games that involve taking turns?'],
   ['هل تلاحظ تكرار حركات أو طرق لعب تودّ فهمها بشكل أفضل؟','Have you noticed repeated movements or patterns of play you would like to understand better?'],
   ['هل تواجه الأسرة صعوبة عندما يتغيّر الروتين اليومي للطفل؟','Does your family experience difficulties when your child’s daily routine changes?'],
   ['هل تشغلك ردود فعل طفلك تجاه أصوات أو ملمس أشياء يستخدمها يوميًا؟','Are you concerned about your child’s reactions to everyday sounds or textures?']
  ]}
}
function assessmentLink(item){
 const url=item.url[en].trim()
 if(!/^https:\/\//i.test(url)||!sectionUrl(url)||!item.resource[en].trim())return ''
 return `<a class="assessmentLink" target="_blank" rel="noopener noreferrer" href="${e(url)}">${v(item.resource)} ↗</a>`
}
function assessmentsSection(){
 const items=d.assessments.map((item,n)=>item.visible&&item.questions.length?`<article class="assessmentCard">
 <div class="assessMark">${i('clipboard-list')}</div>
 <div><div class="assessMeta"><span><bdi dir="ltr">${e(item.min)}–${e(item.max)}</bdi> ${t('شهرًا','months')}</span><span>${item.questions.length} ${t(item.questions.length>2&&item.questions.length<=10?'أسئلة':'سؤال',item.questions.length===1?'question':'questions')}</span></div>
 <h3>${v(item.title)}</h3><p>${v(item.intro)}</p>
 <div class="assessActions"><button class="btn" onclick="startAssessment(${n},this)">${copyText('assessments_start')} ${arr()}</button>${assessmentLink(item)}</div></div>
 </article>`:'').join('')
 return items?`<section id="assessments"><div class="wrap pad">
 <div class="heading"><div class="label">${copyText('assessments_label')}</div><h2>${copyText('assessments_title')}</h2><p>${copyText('assessments_intro')}</p></div>
 <div class="assessmentCards">${items}</div></div></section>`:''
}
function startAssessment(n,origin){
 const item=d.assessments[n],questions=item.questions,answers=[]
 const labels=[t('نعم','Yes'),t('لا','No'),t('غير متأكد','Unsure')]
 const notice=t('هذا استبيان إرشادي لتنظيم الملاحظات، ولا يشخّص التوحد أو يحدّد احتماله أو شدته.','This reflection guide organizes observations. It cannot diagnose autism or determine its likelihood or severity.')
 const privacy=t('لا نرسل العمر أو الإجابات للخادم. تُمسح عند إغلاق الاستبيان.','Age and answers stay in this window and are cleared when you close it.')
 const consult=()=>item.booking?bookButton():''
 const nextStep=t('إذا كان نمو طفلك يقلقك، أو فقد مهارة كان يستخدمها، تحدّث مع طبيب الأطفال دون انتظار.','If you are concerned about your child’s development or they have lost a skill, talk to their doctor promptly.')
 show('<article class="assessmentFlow"></article>')
 const root=modal.querySelector('.assessmentFlow')
 function erase(){answers.length=0;if(root.isConnected&&modal.open)modal.close();root.remove()}
 window.addEventListener('pagehide',erase,{once:true})
 modal.addEventListener('close',()=>{window.removeEventListener('pagehide',erase);erase()},{once:true})
 function screen(html){
  root.innerHTML=`<strong class="assessName">${v(item.title)}</strong>${html}`
  const heading=root.querySelector('h2')
  heading.tabIndex=-1
  heading.focus({preventScroll:true})
  modal.scrollTop=0
 }
 function age(){
  screen(`<h2>${t('كم عمر طفلك بالشهور؟','How old is your child in months?')}</h2>
  <p>${notice}</p><form class="assessAge" autocomplete="off">
  <label>${t('العمر بالشهور','Age in months')}<input inputmode="numeric" maxlength="3" aria-describedby="ageError" placeholder="${t('مثال ٢٤','Example 24')}"></label>
  <div id="ageError" role="alert"></div><small>${privacy}</small>
  <button class="btn">${t('متابعة','Continue')} ${arr()}</button></form>`)
  root.querySelector('form').onsubmit=ev=>{
   ev.preventDefault()
   const field=root.querySelector('input'),value=field.value.trim().replace(/[٠-٩۰-۹]/g,c=>c.charCodeAt(0)%16)
   if(!/^[0-9]{1,3}$/.test(value)){root.querySelector('#ageError').textContent=t('أدخل العمر بالشهور بالأرقام.','Enter the age in whole months.');field.focus();return}
   if(+value<+item.min||+value>+item.max){
    screen(`<h2>${t('هذا الاستبيان لعمر مختلف','This guide is for a different age group')}</h2><p>${t('الفئة العمرية','Age range')} <bdi dir="ltr">${e(item.min)}–${e(item.max)}</bdi> ${t('شهرًا','months')}. ${nextStep}</p><div class="assessActions"><button class="btn outline" data-back>${t('تعديل العمر','Edit age')}</button>${consult()}</div>`)
    root.querySelector('[data-back]').onclick=age
    return
   }
   question(0)
  }
 }
 function question(j){
  screen(`<div class="assessMeta">${t('السؤال','Question')} ${j+1} ${t('من','of')} ${questions.length}</div>
  <progress value="${j+1}" max="${questions.length}"></progress><h2>${v(questions[j])}</h2>
  <div class="answerSet">${labels.map((l,k)=>`<button aria-pressed="${answers[j]===k}" data-choice="${k}">${l}</button>`).join('')}</div>
  <div class="assessActions"><button class="btn outline" data-back>${t('السابق','Back')}</button><button class="btn" data-next ${answers[j]==null?'disabled':''}>${j+1===questions.length?copyText('assessments_summary'):t('التالي','Next')} ${arr()}</button></div>`)
  const next=root.querySelector('[data-next]')
  root.querySelectorAll('[data-choice]').forEach(btn=>btn.onclick=()=>{
   answers[j]=+btn.dataset.choice
   root.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
   next.disabled=false
  })
  root.querySelector('[data-back]').onclick=()=>{if(j)question(j-1);else{answers.length=0;age()}}
  next.onclick=()=>j+1<questions.length?question(j+1):summary()
 }
 function summary(){
  const counts=labels.map((_,k)=>answers.filter(a=>a===k).length)
  screen(`<h2>${copyText('assessments_summary')}</h2>
  <div class="assessTotals">${[t('للمناقشة','To discuss'),t('لا','No'),labels[2]].map((l,k)=>`<span><b>${counts[k]}</b>${l}</span>`).join('')}</div>
  <p>${notice}</p><p class="assessAdvice">${counts[0]||counts[2]?v(item.guidance):t('لم تحدد نقاطًا للمناقشة. استمر في متابعة نمو طفلك.','You did not flag any topics. Continue following your child’s development.')} ${nextStep}</p>
  <ol>${questions.map((q,j)=>`<li>${v(q)} <b>${labels[answers[j]]}</b></li>`).join('')}</ol>
  <div class="assessActions">${consult()}<button class="btn outline" data-print>${t('طباعة / حفظ PDF','Print / Save PDF')}</button>
  <button class="btn outline" data-back>${t('مراجعة الإجابات','Review answers')}</button></div>`)
  root.querySelector('[data-back]').onclick=()=>question(0)
  root.querySelector('[data-print]').onclick=()=>window.print()
 }
 age()
 animateDetails(origin)
}
