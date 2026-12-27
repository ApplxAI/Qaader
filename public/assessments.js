// Family observations only. No clinical scoring and no transmission of answers.
function familyChecklist(){
 return {
  visible:true,booking:true,frequency:true,min:'16',max:'30',
  title:['ملاحظة سلوك الطفل ومؤشرات التوحد','Child behavior and signs of autism'],
  intro:['أجب عن أسئلة حول استجابة طفلك لاسمه، ولعبه مع الآخرين، وحركاته اليومية. ستحصل على ملخص يوضح تكرار كل سلوك كما لاحظته.','Describe how your child responds to their name, plays with others and moves during the day. Get a summary of how often you observed each behavior.'],
  guidance:['تختلف مهارات اللعب حسب العمر. قد يلعب الطفل بجوار الأطفال قبل أن يشاركهم اللعب. اذكر لطبيب الأطفال أمثلة من المواقف التي لفتت انتباهك.','Play varies with age. Children may play alongside others before joining in. Share specific examples of behaviors that caught your attention with your child’s doctor.'],
  resource:['الاستبيان الرسمي M-CHAT-R/F بالعربية (PDF)','Official M-CHAT-R/F questionnaire (PDF)'],
  url:['https://www.mchatscreen.com/wp-content/uploads/2015/05/M-CHAT-R_F_Arabic.pdf','https://www.mchatscreen.com/wp-content/uploads/2025/06/M-CHAT-R_F_March_2025.v2.pdf'],
  questions:[
  [
    "هل يلتفت طفلك أو يردّ عندما يناديه أحد باسمه في مكان هادئ؟",
    "When someone calls your child’s name in a quiet place, does your child turn or respond?"
  ],
  [
    "هل يلعب طفلك بجوار أطفال آخرين عندما تتاح له الفرصة؟",
    "When given the chance, does your child play alongside other children?"
  ],
  [
    "هل يشارك طفلك أطفالًا آخرين في اللعب، مثل تبادل الكرة معهم؟",
    "Does your child join other children in play, such as rolling a ball back and forth?"
  ],
  [
    "هل يرفرف طفلك بيديه بشكل متكرر، مثلما يحدث عند الحماس؟",
    "Does your child flap their hands repeatedly, for example when excited?"
  ],
  [
    "هل ينظر طفلك إليك ليرى ردّ فعلك عندما يحدث شيء يلفت انتباهه؟",
    "When something catches your child’s attention, do they look at you to see your reaction?"
  ],
  [
    "هل يحضر طفلك شيئًا أعجبه ليريك إياه، مثل لعبة أو صورة؟",
    "Does your child bring you something they like to show you, such as a toy or picture?"
  ],
  [
    "هل يستخدم طفلك إشارة بيده ليبيّن لك ما يريده؟",
    "Does your child use a hand gesture to show you what they want?"
  ],
  [
    "هل يقلّد طفلك حركة تقوم بها أمامه، مثل التصفيق؟",
    "Does your child copy a movement you make, such as clapping?"
  ],
  [
    "هل يتبادل طفلك معك الأصوات أو الكلمات كأنكما تتحاوران؟",
    "Does your child take turns making sounds or saying words with you, as if having a conversation?"
  ],
  [
    "هل يكرر طفلك حركة بعينها أثناء اللعب، مثل تدوير عجلة سيارة لفترة طويلة؟",
    "Does your child repeat a movement during play, such as spinning a toy wheel for a long time?"
  ],
  [
    "هل ينزعج طفلك عند تغيير بسيط في روتينه، مثل تغيير ترتيب أنشطة الصباح؟",
    "Does a small change in routine, such as a different order of morning activities, upset your child?"
  ],
  [
    "هل يغطي طفلك أذنيه أو يبتعد عند سماع أصوات يومية مثل صوت المكنسة؟",
    "Does your child cover their ears or move away from everyday sounds such as a vacuum cleaner?"
  ]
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
 const labels=item.frequency?[t('غالبًا','Often'),t('أحيانًا','Sometimes'),t('لم ألاحظ ذلك','Never observed'),t('لم تتح لي فرصة الملاحظة','No opportunity to observe')]:[t('نعم','Yes'),t('لا','No'),t('غير متأكد','Unsure')]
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
  ${item.frequency?`<small>${t("فكّر في المواقف اليومية المتاحة لطفلك. كم مرة يحدث ذلك؟","Think about everyday situations. How often does this happen?")}</small>`:""}<div class="answerSet ${item.frequency?'frequencyAnswers':''}">${labels.map((l,k)=>`<button aria-pressed="${answers[j]===k}" data-choice="${k}">${l}</button>`).join('')}</div>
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
  ${item.frequency?`<p>${t("عدد الإجابات حسب التكرار، من إجمالي","Answers by frequency, out of")} ${questions.length}. ${t("كل سلوك يُقرأ على حدة.","Consider each behavior separately.")}</p>`:""}<div class="assessTotals ${item.frequency?'frequencyAnswers':''}">${labels.map((l,k)=>`<span><b>${counts[k]}</b>${l}</span>`).join('')}</div>
  <p>${notice}</p><p class="assessAdvice">${item.frequency||counts[0]||counts[2]?v(item.guidance):t('لم تحدد نقاطًا للمناقشة. استمر في متابعة نمو طفلك.','You did not flag any topics. Continue following your child’s development.')} ${nextStep}</p>
  <ol>${questions.map((q,j)=>`<li>${v(q)} <b>${labels[answers[j]]}</b></li>`).join('')}</ol>
  <div class="assessActions">${consult()}<button class="btn outline" data-print>${t('طباعة / حفظ PDF','Print / Save PDF')}</button>
  <button class="btn outline" data-back>${t('مراجعة الإجابات','Review answers')}</button></div>`)
  root.querySelector('[data-back]').onclick=()=>question(0)
  root.querySelector('[data-print]').onclick=()=>window.print()
 }
 age()
 animateDetails(origin)
}
