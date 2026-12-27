// Family observations only. No clinical scoring and no transmission of answers.
function familyChecklist(){
 return {
  visible:true,booking:true,frequency:true,min:'16',max:'30',
  title:['ملاحظات الوالدين عن سلوك الطفل','Parent observations of daily behavior'],
  intro:['سجّل تكرار السلوك في ثمانية محاور تشمل التواصل واللعب والحواس والمشاركة اليومية. الملخص مخصص للنقاش مع المختص، ولا ينتج درجة فحص.','Record observations across eight areas including communication, play, sensory responses and everyday participation. This summary is for discussion, not a screening score.'],
  guidance:['تختلف المهارات بحسب عمر الطفل. اذكر للطبيب أمثلة على ما يحدث، ومتى يحدث، وكيف يؤثر على مشاركة الطفل في يومه.','Skills vary with age. Tell your doctor what happens, when it happens and how it affects everyday activities.'],
  resource:['',''],url:['',''],domains:[["الاستجابة والتبادل الاجتماعي","Social responses"],["الانتباه المشترك والإشارات","Shared attention and gestures"],["فهم الكلام والتعبير","Understanding and expression"],["اللعب والتقليد","Play and imitation"],["الحركات والاهتمامات المتكررة","Repeated movements and interests"],["المرونة والانتقال بين الأنشطة","Flexibility and transitions"],["الاستجابات الحسية","Sensory responses"],["المشاركة اليومية واحتياج المساعدة","Daily participation and help"]],questions:[["هل يلتفت طفلك أو يردّ عندما يناديه أحد باسمه في مكان هادئ؟","When called by name in a quiet place, does your child turn or respond?","0"],
  ["هل يبتسم لك عندما تبتسم له أثناء اللعب؟","Does your child smile back when you smile during play?","0"],
  ["هل يبدأ طفلك تفاعلًا معك، مثل أن يلمسك لتلتفت إليه؟","Does your child initiate contact, such as by touching you to get your attention?","0"],
  ["هل ينظر إليك طفلك ليرى ردّ فعلك عندما يحدث شيء مفاجئ؟","Does your child look to you for your reaction when something unexpected happens?","0"],
  ["هل يطلب القرب من شخص مألوف عندما يحتاج إلى الطمأنينة؟","Does your child seek comfort from someone familiar when upset?","0"],
  ["هل يحضر طفلك شيئًا يثير اهتمامه ليريك إياه؟","Does your child bring interesting objects over to show you?","1"],
  ["هل يتبادل النظر بينك وبين شيء لفت انتباهه؟","Does your child shift their gaze between you and something interesting?","1"],
  ["هل يستخدم طفلك يده ليبيّن لك أي شيء يريده من بين عدة أشياء؟","Does your child use a hand gesture to show which item they want?","1"],
  ["هل يشاركك النظر إلى صورة في كتاب عندما تتحدث عنها؟","Does your child look at a picture with you while you talk about it?","1"],
  ["هل يستخدم إشارة واضحة للرفض، مثل هز الرأس أو إبعاد الشيء؟","Does your child gesture to refuse something, for example by shaking their head or pushing it away?","1"],
  ["هل يستجيب لطلب مألوف وبسيط مثل «هات الحذاء»؟","Does your child respond to a familiar request such as “bring your shoe”?","2"],
  ["هل يحاول إخبارك بما يحتاجه بصوت أو كلمة أو إشارة؟","Does your child use a sound, word or gesture to tell you what they need?","2"],
  ["هل يتبادل معك الأصوات أو الكلمات كأنكما تتحاوران؟","Does your child exchange sounds or words with you as if having a conversation?","2"],
  ["هل يحاول توصيل طلبه بطريقة أخرى إذا لم تفهمه من أول مرة؟","If you do not understand a request, does your child try another way to communicate it?","2"],
  ["هل يكرر طفلك كلمات يسمعها بنفس النغمة في مواقف مختلفة؟","Does your child repeat words in the same tone across different situations?","2"],
  ["هل يلعب طفلك بجوار أطفال آخرين عندما تتاح له الفرصة؟","Does your child play alongside other children when given the opportunity?","3"],
  ["هل يشارك طفلك أطفالًا آخرين في اللعب، مثل تبادل الكرة معهم؟","Does your child join other children in play, such as rolling a ball back and forth?","3"],
  ["هل يقلّد حركة تقوم بها أمامه مثل التصفيق؟","Does your child copy a movement you make, such as clapping?","3"],
  ["هل يستخدم ألعابه لتمثيل موقف مألوف، مثل إطعام دمية؟","Does your child act out familiar activities with toys, such as feeding a doll?","3"],
  ["هل يتبادل الأدوار معك في لعبة بسيطة مثل وضع المكعبات فوق بعضها؟","Does your child take turns with you in a simple game like stacking blocks?","3"],
  ["هل يرفرف طفلك بيديه بشكل متكرر، مثلًا عند الحماس؟","Does your child flap their hands repeatedly, for example when excited?","4"],
  ["هل يهز جسمه للأمام والخلف بشكل متتابع أثناء الجلوس؟","Does your child repeatedly rock back and forth while sitting?","4"],
  ["هل يدور حول نفسه عدة مرات متتالية؟","Does your child spin around several times in a row?","4"],
  ["هل يقضي وقتًا طويلًا في تحريك جزء صغير من لعبة، مثل عجلة السيارة؟","Does your child spend a long time moving one part of a toy, such as a wheel?","4"],
  ["هل يرتب الأشياء في صفوف ويعيدها إلى نفس المكان إذا تحركت؟","Does your child line things up and restore their positions if moved?","4"],
  ["هل ينزعج عند تغير ترتيب الأنشطة اليومية المعتادة؟","Does a change in the order of daily activities upset your child?","5"],
  ["هل يصعب عليه ترك لعبة مفضلة للانتقال إلى نشاط آخر؟","Does your child have difficulty leaving a favorite game for a different activity?","5"],
  ["هل يصر على استخدام نفس الكوب أو الطبق رغم وجود بديل مشابه؟","Does your child insist on the same cup or plate despite a similar alternative?","5"],
  ["هل يشارك في طريقة جديدة للعب بلعبة مألوفة عندما تعرضها عليه؟","Does your child try a different way to play with a familiar toy when you demonstrate it?","5"],
  ["هل يساعده تنبيهه مسبقًا على الانتقال من اللعب إلى الاستحمام مثلًا؟","Does advance notice help your child switch activities, for example from play to bath time?","5"],
  ["هل يغطي أذنيه أو يبتعد عند سماع أصوات يومية مثل المكنسة؟","Does your child cover their ears or move away from everyday sounds like a vacuum cleaner?","6"],
  ["هل ينزعج من ملمس ملابس معينة أو من بطاقات الملابس؟","Do certain fabrics or clothing tags bother your child?","6"],
  ["هل يرفض بعض الأطعمة بسبب قوامها رغم تقبّله لطعمها بقوام آخر؟","Does your child refuse certain food textures while accepting the same flavor in another form?","6"],
  ["هل يتابع الأضواء أو الانعكاسات المتحركة لفترة طويلة؟","Does your child watch moving lights or reflections for a long time?","6"],
  ["هل يبحث عن إحساس متكرر مثل فرك سطح معين بيده؟","Does your child seek out repeated sensations such as rubbing a particular surface?","6"],
  ["هل يحتاج طفلك إلى مساعدتك لفهم ما سيحدث في نشاط مألوف؟","Does your child need your help to understand what happens next in a familiar activity?","7"],
  ["هل يصعب على طفلك المشاركة في وجبة الأسرة بسبب الأصوات أو الروائح؟","Do sounds or smells make it difficult for your child to join family meals?","7"],
  ["هل يحتاج إلى مساعدة شخص بالغ حتى يبدأ اللعب مع طفل آخر؟","Does your child need an adult’s help to start playing with another child?","7"],
  ["هل يضطر طفلك إلى ترك نشاط يستمتع به عندما يصعب عليه التعبير عن احتياجه؟","Does your child leave an enjoyable activity when they struggle to express a need?","7"],
  ["هل يستطيع العودة إلى النشاط بعد أن تساعده على الهدوء؟","Can your child return to an activity after you help them settle?","7"]]

}
}
function assessmentLink(item){
 const url=item.url[en].trim()
 if(!/^https:\/\//i.test(url)||!sectionUrl(url)||!item.resource[en].trim())return ''
 return `<a class="assessmentLink" target="_blank" rel="noopener noreferrer" href="${e(url)}">${v(item.resource)} ↗</a>`
}
function assessmentsSection(){
 const items=scoreGuideCard()+d.assessments.map((item,n)=>item.visible&&item.questions.length?`<article class="assessmentCard">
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
 const group=q=>item.domains?.[q[2]]?v(item.domains[q[2]]):''
 let loss=''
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
  ${item.domains?`<label>${t('هل فقد طفلك مهارة كان يستخدمها من قبل مثل كلمة أو إشارة؟','Has your child lost a skill they previously used, such as a word or gesture?')}<select name="loss"><option value="">${t('اختر إن رغبت','Optional')}</option><option value="yes">${t('نعم','Yes')}</option><option value="no">${t('لا','No')}</option><option value="unsure">${t('غير متأكد','Unsure')}</option></select></label>`:''}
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
   loss=root.querySelector('[name=loss]')?.value||'';question(0)
  }
 }
 function question(j){
  screen(`${loss&&loss!=='no'&&j===0?`<p class="assessAdvice">${nextStep}</p>`:''}<div class="assessMeta"><b>${group(questions[j])}</b> ${t('السؤال','Question')} ${j+1} ${t('من','of')} ${questions.length}</div>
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
  const groups=new Map()
  questions.forEach((q,j)=>{
   const key=group(q)
   if(!groups.has(key))groups.set(key,[])
   groups.get(key).push(j)
  })
  const report=Array.from(groups,([key,indices])=>{
   const breakdown=labels.map((label,k)=>label+' ('+indices.filter(j=>answers[j]===k).length+')').join(' · ')
   return `<section class="domainReport">${key?`<h3>${key}</h3><small>${breakdown}</small>`:''}<ol>${indices.map(j=>`<li value="${j+1}">${v(questions[j])} <b>${labels[answers[j]]}</b></li>`).join('')}</ol></section>`
  }).join('')
  const counts=labels.map((_,k)=>answers.filter(a=>a===k).length)
  screen(`<h2>${copyText('assessments_summary')}</h2>
  ${item.frequency?`<p>${t("عدد الإجابات حسب التكرار، من إجمالي","Answers by frequency, out of")} ${questions.length}. ${t("كل سلوك يُقرأ على حدة.","Consider each behavior separately.")}</p>`:""}<div class="assessTotals ${item.frequency?'frequencyAnswers':''}">${labels.map((l,k)=>`<span><b>${counts[k]}</b>${l}</span>`).join('')}</div>
  <p>${notice}</p><p class="assessAdvice">${item.frequency||counts[0]||counts[2]?v(item.guidance):t('لم تحدد نقاطًا للمناقشة. استمر في متابعة نمو طفلك.','You did not flag any topics. Continue following your child’s development.')} ${nextStep}</p>
  ${loss&&loss!=='no'?`<p class="assessAdvice">${t('أشرت إلى فقدان مهارة أو عدم التأكد من ذلك. تواصل مع طبيب الأطفال الآن ولا تنتظر فحصًا آخر.','You reported possible loss of a skill. Speak to your child’s doctor promptly rather than waiting for another screening.')}</p>`:''}
  ${report}
  <div class="assessActions">${consult()}<button class="btn outline" data-print>${t('طباعة / حفظ PDF','Print / Save PDF')}</button>
  <button class="btn outline" data-back>${t('مراجعة الإجابات','Review answers')}</button></div>`)
  root.querySelector('[data-back]').onclick=()=>question(0)
  root.querySelector('[data-print]').onclick=()=>window.print()
 }
 age()
 animateDetails(origin)
}

function scoreGuideCard(){
 if(d.options.scoreGuide===false)return ''
 return `<article class="assessmentCard scoreCard"><div class="assessMark">${i('clipboard-list')}</div>
 <div><div class="assessMeta"><span dir="ltr">M-CHAT-R/F</span><span>${t('من ١٦ إلى ٣٠ شهرًا','16–30 months')}</span></div>
 <h3>${copyText('assessments_score_title')}</h3><p>${copyText('assessments_score_intro')}</p>
 <div class="assessActions"><button class="btn" onclick="scoreGuide(this)">${copyText('assessments_score_start')} ${arr()}</button>${officialForm()}</div></div></article>`
}
function officialForm(){
 const form=t('2015/05/M-CHAT-R_F_Arabic.pdf','2025/06/M-CHAT-R_F_March_2025.v2.pdf')
 return `<a class="assessmentLink" target="_blank" rel="noopener noreferrer" href="https://www.mchatscreen.com/wp-content/uploads/${form}">${t('فتح النموذج الرسمي (PDF)','Open official form (PDF)')} ↗</a>`
}
function scoreGuide(origin){
 show('<article class="assessmentFlow scoreGuide"></article>')
 const root=modal.querySelector('.scoreGuide')
 const clearGuide=()=>{if(root.isConnected&&modal.open)modal.close();root.remove()}
 window.addEventListener('pagehide',clearGuide,{once:true})
 modal.addEventListener('close',()=>{window.removeEventListener('pagehide',clearGuide);root.remove()},{once:true})
 const source=`<a class="assessmentLink" href="https://www.mchatscreen.com/mchat-rf/scoring/" target="_blank" rel="noopener noreferrer">${t('دليل التصحيح الرسمي','Official scoring guide')} ↗</a>`
 const ageAlert=t('هذا الدليل مخصص لعمر ١٦ إلى ٣٠ شهرًا. اسأل طبيب الأطفال عن الفحص المناسب لهذا العمر.','This guide covers 16–30 months. Ask your pediatrician about screening appropriate for your child’s age.')
 const warning=t('الفحص لا يؤكد التوحد ولا يستبعده. إذا فقد الطفل مهارة أو استمر قلقك بشأن نموه، تحدث مع طبيب الأطفال دون تأخير.','Screening cannot confirm or rule out autism. If a skill was lost or concerns persist, contact your child’s doctor promptly.')
 const severity=t('درجة الفحص لا تقيس الشدة. يقيّم المختص مقدار الدعم الذي يحتاجه الطفل في التواصل الاجتماعي وفي التعامل مع السلوكيات المتكررة أو المقيدة، كل مجال على حدة.','The score does not measure severity. A clinician evaluates support needs separately for social communication and restricted or repetitive behavior.')
 const num=el=>{const s=el.value.trim().replace(/[٠-٩۰-۹]/g,c=>c.charCodeAt(0)%16);return /^\d{1,3}$/.test(s)?Number(s):NaN}
 function form(){
 root.innerHTML=`<strong class="assessName" dir="ltr">M-CHAT-R/F</strong><h2>${copyText('assessments_score_title')}</h2>
 <p>${t('استخدم الدرجة الأولية المحسوبة وفق دليل النموذج الرسمي المكوّن من ٢٠ سؤالًا. لا تدخل عدد إجابات «نعم» أو نتيجة استبيان الملاحظة.','Use the initial total from the official 20-item form and its scoring guide. Do not enter the number of yes answers or the observation summary.')}</p>
 <div class="assessActions">${officialForm()}${source}</div>
 <form autocomplete="off" class="assessAge">
 <label>${t('عمر الطفل بالشهور','Age in months')}<input name="months" inputmode="numeric"></label>
 <label>${t('الدرجة الأولية من ٢٠','Initial score out of 20')}<input name="score" inputmode="numeric"></label>
 <div class="error" role="alert"></div><small>${t('لن نرسل العمر أو الدرجة إلى الخادم.','Age and score stay on your device.')}</small>
 <button class="btn">${t('عرض التفسير','Interpret score')}</button></form>`
 modal.scrollTop=0
 const f=root.querySelector('form')
 f.onsubmit=event=>{
 event.preventDefault()
 const age=num(f.elements.months),score=num(f.elements.score)
 function error(msg,el){root.querySelector('.error').textContent=msg;el.focus()}
 if(!(age>=16&&age<=30))return error(ageAlert,f.elements.months)
 if(!(score>=0&&score<=20))return error(t('أدخل عددًا صحيحًا بين ٠ و٢٠.','Enter a whole number from 0 to 20.'),f.elements.score)
 const band=score<3?0:score<8?1:2
 const level=[t('احتمال منخفض','Low likelihood'),t('احتمال متوسط','Moderate likelihood'),t('احتمال مرتفع','High likelihood')][band]
 const advice=[
 t('تابع نمو الطفل مع طبيبه في الزيارات الدورية.','Keep monitoring development with your child’s doctor.')+(age<24?t(' يُنصح بإعادة الفحص عند عمر ٢٤ شهرًا.',' Repeat screening at 24 months.'):''),
 t('اطلب من مختص إجراء مقابلة المتابعة للبنود التي رفعت الدرجة. إذا بقي بندان أو أكثر بعد المتابعة، تُوصى الإحالة فورًا للتقييم التشخيصي والتدخل المبكر.','Arrange a professional follow-up interview for the flagged items. If at least two remain positive, prompt referral for diagnostic evaluation and early intervention is recommended.'),
 t('اطلب الآن إحالة للتقييم التشخيصي والتدخل المبكر. لا يلزم انتظار مقابلة المتابعة.','Seek a referral now for diagnostic evaluation and early intervention. There is no need to wait for a follow-up interview.')
 ][band]
 root.innerHTML=`<strong class="assessName">${t('تفسير الدرجة الأولية','Initial screening interpretation')} · M-CHAT-R</strong>
 <div class="scoreBand band${band}"><bdi dir="ltr">${score} / 20</bdi><h2 tabindex="-1">${level}</h2></div>
 <h3>${t('الخطوة التالية','Next step')}</h3><p>${advice}</p><p>${warning}</p>
 <h3>${t('ماذا عن الشدة؟','What about severity?')}</h3><p>${severity}</p>${source}
 <div class="assessActions">${bookButton()}<button class="btn outline" data-print>${t('طباعة / حفظ PDF','Print / Save PDF')}</button><button class="btn outline" data-edit>${t('تعديل الدرجة','Edit score')}</button></div>`
 root.querySelector('[data-print]').onclick=()=>window.print()
 root.querySelector('[data-edit]').onclick=()=>{form();root.querySelector('[name=months]').value=age;root.querySelector('[name=score]').value=score}
 root.querySelector('h2').focus({preventScroll:true});modal.scrollTop=0
 }
 }
 form();animateDetails(origin)
}
