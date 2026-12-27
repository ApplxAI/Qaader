// Family observations only. No clinical scoring and no transmission of answers.
function familyChecklist(){
 return {
  visible:true,booking:true,frequency:true,min:'',max:'',
  title:['استبيان الوالدين لملاحظة مؤشرات التوحد','Parent questionnaire on autism-related behaviors'],
  intro:['أجب عن أسئلة حول سلوك طفلك في مواقف يومية، مثل الاستجابة لاسمه واللعب مع الآخرين وتكرار الحركات. بعد آخر سؤال ستظهر لك إجاباتك موزّعة على ثمانية محاور.','Answer questions about everyday behavior, including responding to a name, playing with others and repetitive movements. See a summary across eight areas after the last question.'],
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
 const items=d.assessments.map((item,n)=>item.visible&&item.questions.length?`<article class="assessmentCard">
 <div class="assessMark">${i('clipboard-list')}</div>
 <div><div class="assessMeta"><span>${item.max===''?t('العمر مفتوح','All ages'):`<bdi dir="ltr">${e(item.min)}–${e(item.max)}</bdi> ${t('شهرًا','months')}`}</span><span>${item.questions.length} ${t(item.questions.length>2&&item.questions.length<=10?'أسئلة':'سؤال',item.questions.length===1?'question':'questions')}</span></div>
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
 let loss='',years='',months=''
 const labels=item.frequency?[t('غالبًا','Often'),t('أحيانًا','Sometimes'),t('لم ألاحظ ذلك','Never observed'),t('لم تتح لي فرصة الملاحظة','No opportunity to observe')]:[t('نعم','Yes'),t('لا','No'),t('غير متأكد','Unsure')]
 const notice=t('هذا استبيان إرشادي لتنظيم الملاحظات، ولا يشخّص التوحد أو يحدّد احتماله أو شدته.','This reflection guide organizes observations. It cannot diagnose autism or determine its likelihood or severity.')
 const privacy=t('لا نرسل العمر أو الإجابات للخادم. تُمسح عند إغلاق الاستبيان.','Age and answers stay in this window and are cleared when you close it.')
 if(item.frequency)labels.push(t('لا ينطبق على عمر طفلي','Not applicable at this age'))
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
  screen(`<h2>${t('كم عمر طفلك؟','How old is your child?')}</h2>
  <p>${notice}</p><form class="assessAge" autocomplete="off">
  <div class="ageParts">
   <label>${t('السنوات','Years')}<input name="years" inputmode="numeric" value="${years}" aria-describedby="ageError" placeholder="0"></label>
   <label>${t('الشهور','Months')}<input name="months" inputmode="numeric" value="${months}" aria-describedby="ageError" placeholder="0–11"></label>
  </div>
  ${item.domains?`<label>${t('هل فقد طفلك مهارة كان يستخدمها من قبل مثل كلمة أو إشارة؟','Has your child lost a skill they previously used, such as a word or gesture?')}<select name="loss"><option value="">${t('اختر إن رغبت','Optional')}</option><option value="yes">${t('نعم','Yes')}</option><option value="no">${t('لا','No')}</option><option value="unsure">${t('غير متأكد','Unsure')}</option></select></label>`:''}
  <div id="ageError" role="alert"></div><small>${privacy}</small>
  <button class="btn">${t('متابعة','Continue')} ${arr()}</button></form>`)
  const form=root.querySelector('form')
  if(form.elements.loss)form.elements.loss.value=loss
  form.onsubmit=ev=>{
   ev.preventDefault()
   const digits=field=>field.value.trim().replace(/[٠-٩۰-۹]/g,c=>c.charCodeAt(0)%16)
   const y=digits(form.elements.years),m=digits(form.elements.months)
   function error(field,message){root.querySelector('#ageError').textContent=message;field.focus()}
   if((!y&&!m)||!/^\d*$/.test(y)||!Number.isSafeInteger(+y))return error(form.elements.years,t('أدخل العمر بالسنوات أو الشهور بأرقام صحيحة.','Enter whole years or months.'))
   if(!/^\d*$/.test(m)||+m>11)return error(form.elements.months,t('اكتب الشهور من ٠ إلى ١١.','Enter months from 0 to 11.'))
   years=y;months=m
   const value=Number(y)*12+Number(m)
   if(item.max!==''&&(value<+item.min||value>+item.max)){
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

  const report=Array.from(groups,([key,indices])=>
   `<section class="domainReport">${key?`<h3>${key}</h3>`:''}<ol>${indices.map(j=>`<li value="${j+1}">${v(questions[j])} <b>${labels[answers[j]]}</b></li>`).join('')}</ol></section>`
  ).join('')
  // Match only the original wording. Never infer meaning from an edited prompt or its position.
  const original=familyChecklist().questions
  const observations=[]
  function note(index,choice,ar,english){
   const j=questions.findIndex(q=>q[0]===original[index][0]&&q[1]===original[index][1])
   if(item.frequency&&j>=0&&answers[j]===choice)observations.push(t(ar,english))
  }
  note(0,2,'لم تلاحظ استجابة طفلك لاسمه في مكان هادئ.','You have not observed a response to their name in a quiet place.')
  note(11,2,'لم تلاحظ أن طفلك يعبّر عن احتياجاته بصوت أو كلمة أو إشارة.','You have not observed your child expressing needs with sounds, words or gestures.')
  note(16,2,'لم تلاحظ مشاركة طفلك في اللعب مع أطفال آخرين.','You have not observed your child joining other children in play.')
  note(36,0,'ذكرت أن الأصوات أو الروائح كثيرًا ما تصعّب المشاركة في وجبة الأسرة.','You reported that sounds or smells often make family meals difficult.')
  note(38,0,'ذكرت أن طفلك كثيرًا ما يترك نشاطًا يحبه عندما يصعب عليه التعبير عن احتياجه.','You reported that your child often leaves an enjoyable activity when struggling to express a need.')
  note(26,0,'ذكرت أن الانتقال من لعبة مفضلة إلى نشاط آخر غالبًا ما يكون صعبًا.','You reported frequent difficulty moving from a favorite game to another activity.')
  note(20,0,'لاحظت أن طفلك يرفرف بيديه كثيرًا.','You often see your child flap their hands.')
  const advice=loss==='yes'?t('ذكرت أن طفلك فقد مهارة كان يستخدمها. تواصل مع طبيب الأطفال دون انتظار، واذكر متى لاحظت التغيّر.','You reported loss of a skill. Contact your child’s doctor promptly and describe when the change began.'):
   loss==='unsure'?t('إذا كنت غير متأكد من فقدان مهارة، ناقش مع طبيب الأطفال ما كان طفلك يفعله سابقًا وما يفعله الآن.','Discuss possible skill loss with your child’s doctor, describing what your child used to do and what they do now.'):
   item.frequency&&answers.every(a=>a>=3)?t('لم تتوفر ملاحظات كافية. إذا كنت قلقًا بشأن نمو طفلك فتحدث مع طبيب الأطفال.','There were no applicable observations. Speak to your child’s doctor if you have developmental concerns.'):nextStep
  screen(`<h2>${copyText('assessments_summary')}</h2>
  <div class="assessMeta"><span>${t('السنوات','Years')} · ${+years}</span><span>${t('الشهور','Months')} · ${+months}</span></div>
  <div class="assessAdvice"><strong>${t('الخطوة التالية','Next step')}</strong><p>${advice}</p></div>
  ${observations.length?`<h3>${t('مواقف من إجاباتك لمناقشتها مع الطبيب','Examples to discuss with your doctor')}</h3><ul>${observations.map(o=>`<li>${o}</li>`).join('')}</ul>`:''}
  <p>${v(item.guidance)}</p>
  <p>${t('لا يمكن تقدير احتمال التوحد من هذه الإجابات أو تأكيده أو استبعاده. تحديد الشدة يتطلب تقييم المختص لتواصل الطفل وسلوكه والدعم الذي يحتاجه في حياته اليومية.','These answers cannot estimate autism likelihood or confirm or exclude autism. Severity requires professional assessment of communication, behavior and everyday support needs.')}</p>
  <button class="btn outline" data-report aria-expanded="false" aria-controls="fullReport">${t('عرض الإجابات بالتفصيل','Show all answers')}</button>
  <div id="fullReport" hidden>${report}</div>
  <div class="assessActions">${consult()}<button class="btn outline" data-print>${t('طباعة / حفظ PDF','Print / Save PDF')}</button>
  <button class="btn outline" data-back>${t('مراجعة الإجابات','Review answers')}</button></div>`)
  root.querySelector('[data-back]').onclick=()=>question(0)
  const toggle=root.querySelector('[data-report]'),full=root.querySelector('#fullReport')
  toggle.onclick=()=>{
   full.hidden=!full.hidden
   toggle.setAttribute('aria-expanded',String(!full.hidden))
   toggle.textContent=full.hidden?t('عرض الإجابات بالتفصيل','Show all answers'):t('إخفاء التفاصيل','Hide details')
  }
  root.querySelector('[data-print]').onclick=()=>window.print()
 }
 age()
 animateDetails(origin)
}
