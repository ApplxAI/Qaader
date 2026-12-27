let version,draft,dirty=false,tab=0,timer
const tabs=[['الرئيسية','Homepage','layout-dashboard'],['الخدمات','Services','blocks'],['الأخبار','News','newspaper'],['التواصل','Contact','settings'],['الفريق','Team','users'],['الحجوزات','Bookings','calendar-days'],['معرض الصور','Gallery','images'],['ريلز','Reels','clapperboard'],['الدورات التدريبية','Courses','book-open']]
tabs.push(['التذييل','Footer','layout-dashboard'])
tabs.push(['الأقسام والقائمة','Layout & menu','menu'],['نصوص الموقع','Site text','pencil'],['الأدوات والتجهيزات','Equipment','blocks'])
tabs.push(['التقييمات الإلكترونية','Online assessments','clipboard-list'])
function toast(s){$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',4400)}
async function api(action,password){
try{
let res=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password,version,data:['save','publish'].includes(action)?d:undefined})})
if(!res.ok){
if(res.status===401)clearCalendar()
if(res.status===401&&!d){dashboard();if(action==='login')toast(t('كلمة المرور غير صحيحة','Incorrect password'));return}
throw Error(({401:t('انتهت الجلسة. سجّل الدخول في نافذة أخرى ثم حاول مجددًا','Sign in in another tab, then retry'),409:t('تغيّر المحتوى. أعد تحميل الصفحة','Content changed. Reload this page'),413:t('الحجم الإجمالي كبير. قلّل حجم الصور','Reduce total image size'),429:t('حاول بعد دقيقة','Retry in one minute')})[res.status]||t('راجع البيانات والروابط','Check fields and links'))
}
if(action==='logout'){clearCalendar();location.reload();return}
;({data:d,version,draft}=await res.json());initContent(d);d.team??=roster(d);d.gallery??=galleryDefaults();d.reels??=[];d.courses??=defaultCourses();for(const service of d.services){service.summary??=['',''];service.example??=['','']}dirty=false;dashboard()
if(action==='save'||action==='publish')toast(action==='save'?t('تم حفظ المسودة','Draft saved'):t('تم النشر على الموقع','Published to site'))
}catch(err){toast(err.message)}}
function change(){dirty=true;$('#status').textContent=t('تعديلات غير محفوظة','Unsaved changes')}
function setField(path,value){if(path==='whatsapp')value=internationalMobile(value).replace(/^\+/,'');let keys=path.split('.'),key=keys.pop();keys.reduce((o,k)=>o[k],d)[key]=value
if(keys[0]==='customSections'&&keys[2]==='title'){
 const section=d.customSections[keys[1]]
 const heading=document.querySelector('#edit-'+section.id+' summary span')
 if(heading)heading.textContent=section.title[en]||section.title[1-en]||t('قسم جديد','New section')
}
change()}
function field(path,label,long=false,type='text'){
let val=path.split('.').reduce((o,k)=>o[k],d),tag=long?'textarea':'input'
if(['phone','phone2','whatsapp'].includes(path)&&val)val=internationalMobile(val)
return '<label>'+label+'<'+tag+' dir="'+(path.endsWith('.0')?'rtl':'ltr')+'" oninput="setField(\''+path+'\',this.value)" '+(path.startsWith('footer.')||path.startsWith('customSections.')||typeof val==='string'&&!path.includes('.')?'':'required ')+(long?'rows="4">'+e(val)+'</textarea>':'type="'+type+'" value="'+e(val)+'">')+'</label>'
}
function pair(key,a,b,long=false){return '<div class="pair">'+[0,1].map(n=>field(key+'.'+n,t(a,b)+' · '+(n?'EN':'عربي'),long)).join('')+'</div>'}
function upload(path,label,val){
 const slide=path.startsWith('gallery.')?d.gallery[path.split('.')[1]]:null
 const logo=path==='logo',custom=val&&val!=='/hero.png'
 const action=(custom||slide?.tile!=null)?t('تغيير الصورة','Replace image'):logo?t('اختيار شعار','Choose logo'):t('اختيار صورة','Choose image')
 const hint=logo?t('اسحب الشعار وأفلته هنا','Drag and drop your logo here'):t('اسحب الصورة وأفلتها هنا','Drag and drop an image here')
 return `<section class="mediaField" data-path="${path}">
 <div class="mediaTitle"><strong>${e(label)}</strong>${custom?`<button class="clearMedia" type="button" onclick="resetImg(this)">${i('trash-2')}${(path.startsWith('news')||path.startsWith('customSections.')||slide&&slide.tile==null)?t('إزالة','Remove'):t('استعادة الافتراضي','Restore default')}</button>`:''}</div>
 <label class="dropZone" ondragover="event.preventDefault();this.classList.add('dragging')" ondragleave="if(!this.contains(event.relatedTarget))this.classList.remove('dragging')" ondrop="dropImage(event,this)">
 <input type="file" aria-label="${e(label)}" accept="image/png,image/jpeg,image/webp" onchange="readImage(this.closest('.mediaField'),this.files[0]);this.value=''">
 <span class="mediaThumb ${logo?'logoThumb':''}">${val?`<img loading="lazy" decoding="async" fetchpriority="low" src="${e(val)}" alt="">`:logo?mark:slide?.tile!=null?slidePhoto(slide):i('image')}</span>
 <span class="mediaHint"><b>${hint}</b><small><bdi>PNG · JPG · WebP</bdi> ${t('حتى ٤ ميجابايت','up to 4 MB')}</small></span>
 <span class="mediaButton">${i('cloud-upload')}${action}</span>
 </label><div class="mediaMessage" role="status"></div></section>`
}
function updateMedia(box,value){
 const path=box.dataset.path
 setField(path,value)
 const tmp=document.createElement('div')
 tmp.innerHTML=upload(path,box.querySelector('strong').textContent,value)
 const next=tmp.firstElementChild
 box.replaceWith(next)
 if(path==='logo')$('.desk > .row .brand').outerHTML=brand()
 next.querySelector('input').focus({preventScroll:true})
 next.querySelector('.mediaMessage').textContent=t('تم التعديل. احفظ المسودة أو انشر التغييرات.','Updated. Save the draft or publish your changes.')
}
function resetImg(btn){
 const box=btn.closest('.mediaField')
 confirmAction('image',()=>updateMedia(box,box.dataset.path==='hero'?'/hero.png':''))
}
function dropImage(ev,zone){
 ev.preventDefault()
 zone.classList.remove('dragging')
 const files=ev.dataTransfer.files
 const box=zone.closest('.mediaField')
 if(files.length!==1){box.querySelector('.mediaMessage').textContent=t('اختر صورة واحدة فقط.','Select one image only.');return}
 readImage(box,files[0])
}
async function readImage(box,file){
 if(!file)return
 const status=box.querySelector('.mediaMessage')
 const fail=()=>{status.classList.add('invalid');status.textContent=t('اختر صورة صالحة بصيغة PNG أو JPG أو WebP بحجم لا يتجاوز ٤ ميجابايت.','Choose a valid PNG, JPG or WebP up to 4 MB.')}
 if(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>4000000)return fail()
 status.classList.remove('invalid')
 status.textContent=t('جارٍ تجهيز المعاينة…','Preparing preview…')
 const reader=new FileReader()
 reader.onerror=fail
 reader.onload=async()=>{
  try{
   const img=new Image()
   img.src=reader.result
   await img.decode()
   if(box.isConnected)updateMedia(box,reader.result)
  }catch{fail()}
 }
 reader.readAsDataURL(file)
}
function collection(key){
let news=key==='news'
return `<button type="button" class="btn" onclick="addItem('${key}')">${i('plus')}${news?t('إضافة خبر','Add post'):t('إضافة خدمة','Add service')}</button>`+d[key].map((a,n)=>{let p=key+'.'+n;return `<details ${!a.title[0]?'open':''}><summary>${n+1}. ${v(a.title)||t('جديد','New')}</summary>
${cmsCheck(p+'.visible',t('إظهار الخبر','Show post'),a.visible!==false)}
${pair(p+'.title','العنوان','Title')}${news?pair(p+'.body','المحتوى','Content',true):pair(p+'.summary','ملخص البطاقة','Card summary',true)+pair(p+'.body','شرح الخدمة','Service description',true)+pair(p+'.example','مثال من الجلسة','Example from a session',true)}
${news?field(p+'.date',t('التاريخ','Date'),false,'date')+upload(p+'.image',t('صورة الخبر','Post image'),a.image):'<div class="actions">'+Object.keys(icons).slice(6,14).map(k=>`<button type="button" aria-label="${k}" class="pick ${a.icon===k?'selected':''}" onclick="setField('${p}.icon','${k}');this.parentNode.querySelector('.selected')?.classList.remove('selected');this.classList.add('selected')">${i(k)}</button>`).join('')+'</div>'}
<div class="actions">${n?`<button type="button" onclick="moveItem('${key}',${n})">↑ ${t('نقل لأعلى','Move up')}</button>`:''}<button type="button" class="danger" onclick="removeItem('${key}',${n})">${i('trash-2')} ${t('حذف','Delete')}</button></div></details>`}).join('')
}
function addItem(k){d[k].unshift({title:['',''],body:['',''],...(k==='news'?{date:new Date().toISOString().slice(0,10),image:''}:{icon:'blocks',summary:['',''],example:['','']})});change();dashboard()}
function moveItem(k,n){d[k].splice(n-1,0,d[k].splice(n,1)[0]);change();dashboard()}
function removeItem(k,n){
 const item=d[k][n],team=k==='team',canHide=team&&item.visible
 const title=k==='assessments'?t('حذف الاستبيان؟','Remove questionnaire?'):k==='customSections'?t('حذف القسم ومحتواه؟','Delete section and its contents?'):k==='equipment'?t('حذف الأداة؟','Delete item?'):k==='courses'?t('حذف الدورة؟','Delete course?'):k==='reels'?t('حذف الريل من الموقع؟','Remove this reel?'):k==='gallery'?t('حذف الصورة من المعرض؟','Delete this gallery photo?'):team?t('حذف عضو من الفريق؟','Remove team member?'):k==='services'?t('حذف الخدمة؟','Delete service?'):t('حذف الخبر؟','Delete post?')
 const label=team?v(item.specialty):v(item.title)||t('بدون عنوان','Untitled')
 const dlg=document.createElement('dialog')
 dlg.className='removeDialog'
 dlg.setAttribute('aria-labelledby','removeHeading')
 dlg.setAttribute('aria-describedby','removeInfo')
 dlg.innerHTML=`<div class="removeBody">
 <div class="removeHeading"><span>${i('trash-2')}</span><h2 id="removeHeading">${title}</h2><button data-action="cancel" aria-label="${t('إغلاق','Close')}">${i('x')}</button></div>
 <div class="removeTarget">${team?portrait(item.photo):i(k==='news'?'newspaper':k==='gallery'?'image':k==='reels'?'clapperboard':item.icon)}<div><strong>${label}</strong>${team?`<small>${t('عضو رقم','Member no.')} ${n+1} · ${item.visible?t('ظاهر على الموقع','Visible'):t('مخفي','Hidden')}</small>`:''}</div></div>
 <p id="removeInfo">${canHide?t('يمكنك إخفاء العضو والاحتفاظ ببياناته لإظهاره لاحقًا. يظهر التغيير للزوار بعد النشر.','Hide this member to keep their details for later. Visitors will see changes after you publish.'):t('سيُحذف هذا العنصر من النسخة الحالية. يسري التغيير على الموقع بعد النشر.','This item will be removed from the editor. Changes go live when you publish.')}</p></div>
 <div class="removeChoices"><button class="btn removeYes" data-action="delete">${t('حذف','Delete')}</button>${canHide?`<button class="btn removeHide" data-action="hide">${i('eye-off')}${t('إخفاء العضو','Hide member')}</button>`:''}<button class="btn outline" autofocus data-action="cancel">${t('إلغاء','Cancel')}</button></div>`
 document.body.append(dlg)
 dlg.onclick=ev=>{
 const action=ev.target.closest('button')?.dataset.action
 if(action)dlg.close(action)
 else if(ev.target===dlg){const r=dlg.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)dlg.close()}
 }
 dlg.onclose=()=>{
 const action=dlg.returnValue
 dlg.remove()
 if(d[k][n]!==item)return
 if(action==='hide'&&canHide){
 togglePerson(n,document.querySelectorAll('.member [role=switch]')[n])
 toast(t('تم إخفاء العضو في النسخة الحالية','Member hidden in the editor'))
 }else if(action==='delete'){
 if(k==='customSections')d.order=d.order.filter(key=>key!==item.id)
 d[k].splice(n,1);change();dashboard()
 const buttons=document.querySelectorAll(team?'.member .danger':(k==='services'||k==='courses')?'.svcEdit':'details summary')
 ;(buttons[Math.min(n,buttons.length-1)]||$('.panel .btn'))?.focus({preventScroll:true})
 toast(t('تم الحذف من النسخة الحالية','Removed from the editor'))
 }
 }
 dlg.showModal()
}
function publish(){
if(!contentValid()||!validCustomSections())return
if(d.courses.some(c=>c.visible&&[...c.title,...c.body].some(x=>!x.trim()))){tab=8;dashboard();return toast(t('أكمل اسم كل دورة ظاهرة ووصفها باللغتين.','Complete both names and descriptions for visible courses.'))}
if(d.gallery.some(a=>a.visible&&((!a.image&&a.tile==null)||!a.title.every(x=>x.trim())))){tab=6;dashboard();return toast(t('أضف صورة وعنوانًا باللغتين أو أخفِ الصورة.','Add the image and both captions, or hide the slide.'))}
for(let [n,k] of [[1,'services'],[2,'news']])if(d[k].some(x=>[...x.title,...x.body].some(s=>!s.trim())||k==='news'&&!x.date)){tab=n;dashboard();return toast(t('أكمل بيانات العنصر باللغتين','Complete both languages'))}
confirmAction('publish',()=>api('publish'))}
function dashboard(){
clearCalendar()
main.style.removeProperty('--teal');main.style.removeProperty('--ink')
stopGallery()
stopMedia()
if(!d){main.innerHTML=`<div class="desk login"><form class="panel" onsubmit="event.preventDefault();api('login',this.elements.pw.value)">${brand()}<h2>${t('تسجيل الدخول','Sign in')}</h2><label>${t('كلمة المرور','Password')}<input name="pw" type="password" required autocomplete="current-password"></label><div class="actions"><button class="btn">${t('دخول','Sign in')}</button><button type="button" class="lang" onclick="language()">${t('English','العربية')}</button></div></form></div>`;return}
let html=tab===13?assessmentEditor():tab===12?equipmentEditor():tab===11?wordsEditor():tab===10?layoutEditor():tab===9?footerEditor():tab===8?coursesPanel():tab===7?reelPanel():tab===6?galleryEditor():tab===5?'<div id="calendar">'+t('جارٍ التحميل…','Loading…')+'</div>':tab===4?teamEditor():tab===0?pair('name','اسم المؤسسة','Name')+pair('tag','التعريف','Tagline')+pair('kicker','النص العلوي','Location line')+pair('title','العنوان','Headline')+pair('accent','السطر الملوّن','Accent line')+pair('intro','المقدمة','Introduction',true)+pair('about','من نحن','About',true)+upload('hero',t('صورة الغلاف','Cover image'),d.hero)+upload('logo',t('الشعار','Logo'),d.logo)+pair('pageTitle','عنوان تبويب المتصفح (اختياري)','Browser title (optional)'):tab===3?pair('address','العنوان','Address')+field('phone',t('الهاتف الأول','Primary phone'),false,'tel')+field('phone2',t('الهاتف الثاني','Second phone'),false,'tel')+field('email',t('البريد الإلكتروني','Email'),false,'email')+field('whatsapp',t('واتساب للتواصل السريع (الرقم مع كود الدولة، اتركه فارغًا لماسنجر)','WhatsApp with country code. Leave blank for Messenger'))+field('messenger','Messenger',false,'url')+field('facebook','Facebook',false,'url')+field('instagram','Instagram',false,'url')+mapEditor():tab===1?servicesPanel():collection('news')
main.innerHTML=`<div class="desk"><div class="row wrap">${brand()}<div class="actions">${lang()}<button onclick="if(dirty)confirmAction('logout',()=>{dirty=false;api('logout')});else api('logout')">${i('log-out')} ${t('خروج','Logout')}</button></div></div>
<div class="workspace wrap"><aside><h3>${t('لوحة التحكم','Dashboard')}</h3>${tabs.map(([a,b,k],n)=>`<button class="${tab===n?'selected':''}" onclick="if(location.hash)history.replaceState(null,\'\',location.pathname);tab=${n};dashboard();scrollTo(0,0)">${i(k)} ${t(a,b)}</button>`).join('')}</aside>
<div class="panel"><div class="row"><h2>${t(...tabs[tab])}</h2><span id="status">${dirty?t('تعديلات غير محفوظة','Unsaved changes'):draft?t('مسودة محفوظة','Saved draft'):t('منشور','Published')}</span></div>${html}
<div class="actions tools"><button class="btn" onclick="publish()">${i('send')}${t('نشر','Publish')}</button><button class="btn outline" onclick="api('save')">${t('حفظ مسودة','Save draft')}</button><button class="btn outline" onclick="preview=true;site();scrollTo(0,0)">${i('eye')} ${t('معاينة','Preview')}</button><button class="btn outline danger" onclick="confirmAction('discard',()=>api('discard'))">${t('تجاهل التعديلات','Discard edits')}</button></div></div></div></div>`
if(tab===7)syncReels()
if(tab===5){$('#status').hidden=true;$('.tools').hidden=true;loadCalendar().then(()=>{if(reloadPosition)restorePosition()})}
else if(reloadPosition)restorePosition()
}
if(admin){if(['#layout','#texts','#equipment','#assessments'].includes(location.hash)){tab=10+['#layout','#texts','#equipment','#assessments'].indexOf(location.hash);reloadPosition=null}else if(location.hash==='#footer'){tab=9;reloadPosition=null}else if(location.hash==='#courses'){tab=8;reloadPosition=null}else if(location.hash==='#reels'){tab=7;reloadPosition=null}else if(Number.isInteger(reloadPosition?.tab)&&tabs[reloadPosition.tab])tab=reloadPosition.tab;api('state');window.onbeforeunload=ev=>{if(dirty){ev.preventDefault();ev.returnValue=true}}}




function footerEditor(){
 return '<p>'+t('اترك الرقم فارغًا لإخفائه. حقوق النشر واسم المطوّر ثابتان.','Leave a number empty to hide it. Copyright and developer credit are fixed.')+'</p>'+
 '<div class="pair">'+field('footer.activity',t('النشاط الدولي','International activity code'))+field('footer.tax',t('رقم التسجيل الضريبي','Tax registration number'))+'</div>'+copyFields('footer')
}
function cmsCheck(path,label,on){
 return `<label class="cmsCheck"><input type="checkbox" ${on?'checked':''} onchange="setField('${path}',this.checked)">${label}</label>`
}
function cmsMove(key,n){
 return [-1,1].map(step=>`<button type="button" class="cmsMove" aria-label="${step<0?t('لأعلى','Move up'):t('لأسفل','Move down')}" ${d[key][n+step]?'':'disabled'} onclick="shiftRow('${key}',${n},${step})">${i(step<0?'chevron-up':'chevron-down')}</button>`).join('')
}
function shiftRow(key,n,step){
 const items=d[key]
 if(!items[n+step])return
 if(key==='order'&&items[n].startsWith('section-'))return placeSection(items[n],n+step)
 items.splice(n+step,0,items.splice(n,1)[0]);change();dashboard()
}
function layoutEditor(){
 return `<h3>${t('ترتيب الأقسام وروابط القائمة','Section order and menu links')}</h3><p>${t('استخدم السهمين لترتيب الأقسام. افتح اسم القسم لتعديل رابط القائمة باللغتين. تظهر الأقسام التي لها محتوى منشور.','Use the arrows to reorder sections. Expand a section to edit its menu labels. Sections need published content.')}</p>
 <button type="button" class="btn addSection" onclick="addCustomSection()">${i('plus')}${t('إضافة قسم','Add section')}</button>
 ${['home',...d.order,'contact'].map(layoutRow).join('')}
 <h3>${t('ألوان الهوية','Brand colours')}</h3><div class="pair">${field('theme.ink',t('النص الرئيسي','Primary text'),false,'color')}${field('theme.teal',t('اللون المميز','Accent colour'),false,'color')}</div>
 <h3>${t('عناصر الصفحة والأزرار','Page elements and buttons')}</h3><div class="pair">${Object.entries(optionsList).map(([key,title])=>cmsCheck('options.'+key,v(title),d.options[key])).join('')}</div>
 ${field('gallerySeconds',t('مدة عرض الصورة بالثواني (2–60)','Slide duration in seconds (2–60)'),'','number')}`
}
function copyFields(group){
 return Object.keys(defaultCopy).filter(k=>k.startsWith(group+'_')&&!['common_qader_foundation','common_administration'].includes(k)&&!(group==='reels'&&!['reels_short_videos','reels_qader_reels','reels_video_unavailable'].includes(k))).map(key=>{
 const [ar,eng]=defaultCopy[key],long=Math.max(ar.length,eng.length)>65
 const label=t(ar,eng)||t('ملاحظة أسفل الأدوات والتجهيزات','Equipment section note')
 return '<div class="cmsWords"><strong>'+e(label.length>75?label.slice(0,74)+'…':label)+'</strong>'+pair('copy.'+key,'النص','Text',long)+'</div>'
 }).join('')
}
function wordsEditor(){
 const groups={assessments:defaultNavigation.assessments,home:defaultNavigation.home,services:defaultNavigation.services,booking:['نموذج الحجز','Booking form'],gallery:defaultNavigation.gallery,about:defaultNavigation.about,team:defaultNavigation.team,courses:defaultNavigation.courses,equipment:defaultNavigation.equipment,reels:defaultNavigation.reels,news:defaultNavigation.news,contact:defaultNavigation.contact,common:['نصوص عامة','General']}
 return '<p>'+t('اختر القسم لتعديل عناوينه ونصوصه وأزراره بالعربية والإنجليزية.','Choose a section to edit its headings, text and buttons in both languages.')+'</p>'+Object.entries(groups).map(([k,title])=>'<details class="cmsCopy"><summary>'+v(title)+'</summary>'+copyFields(k)+'</details>').join('')
}
function mapEditor(){
 return '<h3>'+t('موقع المؤسسة على الخريطة','Map location')+'</h3><p>'+t('تتغير الخريطة والاتجاهات ورابط المشاركة معًا عند تغيير الإحداثيات.','Coordinates update the map, directions and sharing link together.')+'</p><div class="pair">'+field('map.latitude',t('خط العرض','Latitude'))+field('map.longitude',t('خط الطول','Longitude'))+'</div>'+field('map.zoom',t('مستوى التكبير (1–21)','Zoom level (1–21)'),false,'number')
}
function equipmentEditor(){
 return `<button class="btn" onclick="addEquipment()">${i('plus')}${t('إضافة أداة','Add equipment')}</button>
 ${d.equipment.map((item,n)=>{
 const path='equipment.'+n
 return `<div class="cmsRow"><details ${!item.title[0]?'open':''}><summary>${v(item.title)||t('أداة جديدة','New item')}</summary>
 ${pair(path+'.title','اسم الأداة','Item name')}
 ${upload(path+'.image',t('صورة الأداة','Equipment image'),item.image)}
 ${!item.image?`<label>${t('الصورة الافتراضية','Default image')}<select onchange="setField('${path}.tile',Number(this.value));dashboard()">${defaultEquipment.map((a,j)=>`<option value="${j}" ${j===item.tile?'selected':''}>${v(a.title)}</option>`).join('')}</select></label><div class="equipmentPic cmsThumb"><img loading="lazy" decoding="async" class="eq${Number(item.tile)}" src="/equipment.png" alt=""></div>`:''}
 </details><div class="cmsActions">${cmsCheck(path+'.visible',t('ظاهر','Visible'),item.visible)}${cmsMove('equipment',n)}
 <button class="danger" onclick="removeItem('equipment',${n})">${i('trash-2')}${t('حذف','Delete')}</button></div></div>`
 }).join('')}`
}
function addEquipment(){d.equipment.unshift({title:['',''],image:'',tile:0,visible:true});change();dashboard()}
function contentValid(){
 const valid=(value,min,max)=>String(value).trim()!==''&&Number.isFinite(+value)&&+value>=min&&+value<=max
 let message=''
 if(!valid(d.map.latitude,-90,90)||!valid(d.map.longitude,-180,180)||!valid(d.map.zoom,1,21)){tab=3;message=t('راجع الإحداثيات ومستوى التكبير','Check coordinates and zoom')}
 else if(!valid(d.gallerySeconds,2,60)){tab=10;message=t('مدة عرض الصورة بين 2 و60 ثانية','Set gallery duration between 2 and 60 seconds')}
 else if(d.assessments.some(a=>a.visible&&!assessmentReady(a))){tab=13;message=t('راجع العمر والأسئلة والنصوص باللغتين وروابط HTTPS للتقييمات الظاهرة.','Check ages, questions, translations and HTTPS links for visible assessments.')}
 else if(d.equipment.some(x=>x.visible&&!x.title.every(y=>y.trim()))){tab=12;message=t('أكمل أسماء الأدوات الظاهرة باللغتين','Enter both names for each visible item')}
 else if(Object.keys(defaultNavigation).some(key=>d.menu[key]&&!d.navigation[key].every(s=>s.trim()))){tab=10;message=t('أكمل أسماء الروابط باللغتين','Complete menu labels in both languages')}
 if(message){dashboard();toast(message);return false}
 return true
}

function addCustomSection(){
 const id='section-'+Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(16).padStart(2,'0')).join('')
 d.customSections.push({id,title:['',''],body:['',''],label:['',''],alt:['',''],button:['',''],url:'',image:'',visible:true,inMenu:true,tinted:false})
 d.order.push(id)
 openCustomSection(id,true)
}
function openCustomSection(id,modified=false){
 if(modified)change()
 dashboard()
 const details=document.getElementById('edit-'+id)
 details.open=true
 details.scrollIntoView({block:'start',behavior:'instant'})
 details.querySelector('input').focus({preventScroll:true})
}
function placeSection(id,index){
 d.order.splice(d.order.indexOf(id),1)
 d.order.splice(index,0,id)
 openCustomSection(id,true)
}
function sectionName(key){
 const custom=d.customSections.find(s=>s.id===key)
 return custom?(v(custom.title)||e(custom.title[1-en])||t('قسم جديد','New section')):v(defaultNavigation[key])
}
function layoutRow(key,j){
 const n=d.customSections.findIndex(s=>s.id===key)
 if(n===-1)return `<div class="cmsRow"><details><summary>${v(defaultNavigation[key])}</summary>${pair('navigation.'+key,'اسم الرابط','Menu label')}</details>
 <div class="cmsActions">${sectionKeys.includes(key)?cmsCheck('options.'+key,t('إظهار القسم','Section'),d.options[key]):''}
 ${cmsCheck('menu.'+key,t('في القائمة','Menu'),d.menu[key])}
 ${sectionKeys.includes(key)?cmsMove('order',j-1):''}</div></div>`
 const s=d.customSections[n],p='customSections.'+n
 const positions=d.order.filter(k=>k!==key).concat('contact')
 return `<div class="cmsRow extraRow"><details id="edit-${key}"><summary><span>${sectionName(key)}</span> <small>${t('قسم مخصّص','Custom section')}</small></summary>
 ${pair(p+'.title','عنوان القسم','Section title')}
 ${pair(p+'.body','المحتوى','Content',true)}
 <label>${t('مكان القسم في الصفحة','Position on page')}<select onchange="placeSection('${key}',this.selectedIndex)">
 ${positions.map((k,i)=>`<option ${i===j-1?'selected':''}>${t('قبل ','Before ')}${sectionName(k)}</option>`).join('')}</select></label>
 ${pair(p+'.label','اسم القائمة (الافتراضي هو العنوان)','Menu label (defaults to title)')}
 ${cmsCheck(p+'.tinted',t('خلفية ملوّنة خفيفة','Tinted background'),s.tinted)}
 ${upload(p+'.image',t('صورة القسم (اختيارية)','Section image (optional)'),s.image)}
 ${pair(p+'.alt','وصف الصورة','Image description')}
 ${field(p+'.url',t('رابط الزر (اختياري، مثل https://example.com أو #contact)','Optional button link, e.g. https://example.com or #contact'))}
 ${pair(p+'.button','نص الزر','Button text')}
 </details><div class="cmsActions">
 ${cmsCheck(p+'.visible',t('إظهار القسم','Show section'),s.visible)}
 ${cmsCheck(p+'.inMenu',t('في القائمة','Menu'),s.inMenu)}
 ${cmsMove('order',j-1)}
 <button type="button" class="danger" onclick="removeItem('customSections',${n})">${i('trash-2')}${t('حذف','Delete')}</button></div></div>`
}
function validCustomSections(){
 for(const s of d.customSections){
 if(!s.visible)continue
 let message=''
 if(!s.title.every(x=>x.trim())||(!s.image&&!s.body.every(x=>x.trim())))message=t('أكمل عنوان القسم باللغتين وأضف محتوى باللغتين أو صورة.','Enter both titles and add text in both languages or an image.')
 else if((s.url.trim()||s.button.some(x=>x.trim()))&&(!sectionUrl(s.url)||!s.button.every(x=>x.trim())))message=t('أكمل نص الزر باللغتين والرابط الصحيح، أو اتركها كلها فارغة.','Enter both button labels and a valid link, or leave all three blank.')
 if(message){tab=10;openCustomSection(s.id);toast(message);return false}
 }
 return true
}
function confirmAction(kind,apply){
 const actions={
  publish:['send',t('نشر التعديلات؟','Publish changes?'),t('ستظهر جميع التعديلات للزوّار بالعربية والإنجليزية فور النشر.','All changes will be visible to visitors in Arabic and English immediately.'),t('نشر الآن','Publish now')],
  discard:['trash-2',t('تجاهل التعديلات؟','Discard changes?'),t('ستُحذف المسودة والتعديلات غير المحفوظة، وتعود إلى آخر نسخة منشورة.','The draft and unsaved edits will be deleted. The last published version will be restored.'),t('تجاهل التعديلات','Discard edits'),true],
  logout:['log-out',t('تسجيل الخروج؟','Sign out?'),t('ستفقد أي تعديلات لم تحفظها. يمكنك الرجوع وحفظ مسودة أولًا.','Unsaved edits will be lost. You can go back and save a draft first.'),t('خروج دون حفظ','Leave without saving'),true],
  image:['image',t('إزالة الصورة؟','Remove image?'),t('ستُزال الصورة المخصّصة من النسخة الحالية. لن يتغيّر الموقع حتى تنشر التعديلات.','This removes the custom image from the editor. The live site stays unchanged until you publish.'),t('إزالة الصورة','Remove image'),true],
  testmail:['mail',t('اختبار البريد؟','Test email?'),t('ستُرسل رسالة اختبار إلى عنوان البريد المحفوظ لاستقبال الحجوزات.','A test email will be sent to the saved booking recipient.'),t('إرسال الاختبار','Send test')],
  cancel:['calendar-days',t('إلغاء الحجز؟','Cancel appointment?'),t('سيصبح الموعد متاحًا للحجز مرة أخرى. يرجى إبلاغ صاحب الحجز بالإلغاء مباشرةً.','The slot will become available again. Please notify the person directly.'),t('إلغاء الحجز','Cancel booking'),true],
  disconnect:['clapperboard',t('فصل الحساب؟','Disconnect account?'),t('ستتوقف المزامنة وتُزال المقاطع المستوردة تلقائيًا من الموقع.','Sync will stop and automatically imported clips will be removed from the site.'),t('فصل الحساب','Disconnect'),true]
 }
 const [icon,title,description,label,danger]=actions[kind]
 const dlg=document.createElement('dialog')
 dlg.className='removeDialog actionConfirm'+(danger?'':' positive')
 dlg.setAttribute('aria-labelledby','actionTitle')
 dlg.setAttribute('aria-describedby','actionInfo')
 dlg.innerHTML=`<div class="removeBody">
 <div class="removeHeading"><span>${i(icon)}</span><h2 id="actionTitle">${title}</h2><button type="button" data-action="cancel" aria-label="${t('إغلاق','Close')}">${i('x')}</button></div>
 <p id="actionInfo">${description}</p></div>
 <div class="removeChoices"><button type="button" class="btn ${danger?'removeYes':''}" data-action="accept">${label}</button>
 <button type="button" class="btn outline" autofocus data-action="cancel">${t('رجوع','Go back')}</button></div>`
 document.body.append(dlg)
 dlg.onclick=ev=>{
 const action=ev.target.closest('button')?.dataset.action
 if(action)dlg.close(action)
 else if(onBackdrop(ev,dlg))dlg.close('cancel')
 }
 dlg.onclose=()=>{
 dlg.remove()
 if(dlg.returnValue==='accept')apply()
 }
 dlg.showModal()
}

function setupBookingFilters(box,rows,previous){
 const bar=box.querySelector('.bookingFilters'),table=box.querySelector('.bookingScroll')
 const list=table.querySelector('tbody'),empty=box.querySelector('.bookingEmpty'),count=box.querySelector('#bookingCount')
 const specialties=new Map(rows.map(r=>[r.service[0],v(r.service)]))

 const searchIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>'
 const resetIcon='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/></svg>'
 function dropdown(name,label,all,options){
  return `<label>${label}<span class="filterControl"><select name="${name}"><option value="">${all}</option>${options}</select>${i('chevron-down')}</span></label>`
 }
 bar.innerHTML=`
 <div class="filterHead"><button type="button">${resetIcon}${t('مسح الفلاتر','Clear filters')}</button></div>
 <label class="bookingQuery">${t('بحث بالاسم أو رقم الجوال','Search by name or mobile')}
 <span class="filterControl">${searchIcon}<input type="search" name="query" autocomplete="off" placeholder="${t('اكتب اسمًا أو رقمًا','Enter a name or number')}"></span></label>
 <label>${t('تاريخ الموعد','Appointment date')}<span class="filterControl filterDate"><input type="date" name="date" dir="ltr"><span aria-hidden="true">${t('كل التواريخ','All dates')}</span>${i('calendar-days')}</span></label>
 ${dropdown('specialty',t('التخصص','Specialty'),t('كل التخصصات','All specialties'),[...specialties].map(([id,title])=>`<option value="${e(id)}">${title}</option>`).join(''))}
 ${dropdown('mode',t('نوع الاستشارة','Consultation type'),t('كل الأنواع','All types'),`<option value="online">${modeLabel('online')}</option><option value="onsite">${modeLabel('onsite')}</option>`)}
 ${dropdown('status',t('حالة الحجز','Booking status'),t('كل الحالات','All statuses'),`<option value="confirmed">${t('مؤكد','Confirmed')}</option><option value="cancelled">${t('ملغي','Cancelled')}</option>`)}`
 bar.querySelector('.filterHead').prepend(box.querySelector('#bookingLogTitle'))
 const fields=Object.fromEntries([...bar.querySelectorAll('[name]')].map(el=>[el.name,el]))
 for(const el of Object.values(fields)){
  el.value=previous[el.name]||''
  if(el.selectedIndex===-1)el.selectedIndex=0
 }
 const normalize=s=>s.toLowerCase().replace(/[\u064b-\u065f\u0670ـ]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()
 const digits=s=>internationalMobile(s.replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776)).replace(/^\+|^00(?=20)/,'')
 const entries=rows.map(row=>{
  const {name,mode}=bookingDetails(row)
  return {row,name:normalize(name),phone:digits(row.phone),mode,status:row.cancelled?'cancelled':'confirmed'}
 })
 function apply(){
  const {query,date,specialty,mode,status}=fields
  for(const field of Object.values(fields))field.parentElement.classList.toggle('hasFilter',!!field.value)
  const term=normalize(query.value),number=/^[+\d٠-٩۰-۹()\s-]+$/.test(term)?digits(term):''
  const matches=entries.filter(item=>
   (!term||(number?item.phone.includes(number):item.name.includes(term)))&&
   (!date.value||item.row.slot.slice(0,10)===date.value)&&
   (!specialty.value||item.row.service[0]===specialty.value)&&
   (!mode.value||item.mode===mode.value)&&
   (!status.value||item.status===status.value))
  count.textContent=matches.length===rows.length?String(rows.length):matches.length+t(' من ',' of ')+rows.length
  list.innerHTML=matches.map(item=>bookingRow(item.row)).join('')
  empty.hidden=matches.length!==0
  table.hidden=matches.length===0
 }
 bar.oninput=apply
 bar.querySelector('button').onclick=()=>{
  for(const el of Object.values(fields))el.value=''
  apply()
  fields.query.focus()
 }
 apply()
}

function assessmentReady(a){
 const complete=pair=>pair.every(s=>s.trim())
 return ((a.min===''&&a.max==='')||[a.min,a.max].every(x=>/^\d{1,3}$/.test(x))&&+a.min<=+a.max)&&a.questions.length&&
 [a.title,a.intro,a.guidance,...(a.domains||[]),...a.questions].every(complete)&&
 a.url.every((url,k)=>!url.trim()||(/^https:\/\//i.test(url.trim())&&sectionUrl(url)&&a.resource[k].trim()))
}
function assessmentEditor(){
 return `<p>${t('اكتب أسئلة مباشرة عن سلوك الطفل. اختر الإجابة بالتكرار أو بنعم ولا وغير متأكد. لا تُحفظ الإجابات ولا تُحتسب درجة تشخيصية.','Ask about observable behaviors. Use frequency options or Yes, No and Unsure. No answers are stored or diagnostic scores calculated.')}</p>
 <div class="cmsActions">${mchatReady()?cmsCheck('options.mchat',t('إظهار فحص M-CHAT-R','Show M-CHAT-R'),d.options.mchat!==false):''}${cmsCheck('options.assessments',t('إظهار القسم','Show section'),d.options.assessments)}${cmsCheck('menu.assessments',t('في القائمة','In navigation'),d.menu.assessments)}
 <button class="btn" onclick="addAssessment()">${i('plus')}${t('إضافة استبيان','Add questionnaire')}</button></div>
 <details class="cmsCopy"><summary>${t('نصوص القسم والقائمة','Section and menu text')}</summary>${pair('navigation.assessments','اسم الرابط','Navigation label')}${copyFields('assessments')}</details>
 ${d.assessments.map((a,n)=>{
 const p='assessments.'+n
 return `<div class="assessmentEdit"><details id="assessmentEdit${n}"><summary>${v(a.title)||t('استبيان جديد','New questionnaire')} · ${a.questions.length}</summary>
 ${pair(p+'.title','العنوان','Title')}${pair(p+'.intro','الوصف','Description',true)}
 <div class="pair">${field(p+'.min',t('العمر الأدنى بالشهور (اختياري)','Minimum age in months (optional)'),false,'number')}${field(p+'.max',t('العمر الأقصى بالشهور (اختياري)','Maximum age in months (optional)'),false,'number')}</div>
 ${pair(p+'.guidance','توجيه الأسرة في الملخص','Summary guidance',true)}
 ${cmsCheck(p+'.frequency',t('الإجابة بتكرار السلوك بدل نعم أو لا','Use frequency answers instead of yes or no'),a.frequency)}
 ${cmsCheck(p+'.booking',t('إظهار زر حجز الاستشارة','Offer booking'),a.booking)}
 <details><summary>${t('مصدر خارجي اختياري','Optional external resource')}</summary>
 ${pair(p+'.resource','نص الرابط','Link label')}${field(p+'.url.0','رابط النسخة العربية (HTTPS)')}${field(p+'.url.1','English URL (HTTPS)')}</details>
 ${a.domains?`<details><summary>${t('عناوين المحاور','Area names')}</summary>${a.domains.map((_,j)=>pair(p+'.domains.'+j,'محور '+(j+1),'Area '+(j+1))).join('')}</details>`:''}
 <h3>${t('الأسئلة','Questions')}</h3>
 ${a.questions.map((q,j)=>`<div class="assessmentQuestion">${a.domains?`<label>${t('المحور','Area')}<select onchange="setField('${p}.questions.${j}.2',this.value)">${a.domains.map((title,k)=>`<option value="${k}" ${+q[2]===k?'selected':''}>${v(title)}</option>`).join('')}</select></label>`:''}${pair(p+'.questions.'+j,'سؤال '+(j+1),'Question '+(j+1),true)}
 <div class="cmsActions">${[-1,1].map(step=>`<button type="button" aria-label="${step===1?t('لأسفل','Down'):t('لأعلى','Up')}" ${a.questions[j+step]?'':'disabled'} onclick="editQuestion(${n},${j},${step})">${i(step===1?'chevron-down':'chevron-up')}</button>`).join('')}
 <button class="danger" onclick="editQuestion(${n},${j},0)">${i('trash-2')}${t('حذف السؤال','Remove question')}</button></div></div>`).join('')}
 <button class="btn outline" onclick="editQuestion(${n},-1,0)">${i('plus')}${t('إضافة سؤال','Add question')}</button></details>
 <div class="cmsActions">${cmsCheck(p+'.visible',t('ظاهر','Visible'),a.visible)}${cmsMove('assessments',n)}
 <button class="danger" onclick="removeItem('assessments',${n})">${i('trash-2')}${t('حذف','Remove')}</button></div></div>`
 }).join('')}`
}
function openAssessmentEdit(n,j){
 change();dashboard()
 const editor=$('#assessmentEdit'+n)
 editor.open=true
 const target=editor.querySelectorAll('.assessmentQuestion')[j]||editor
 target.scrollIntoView({block:'center',behavior:'instant'})
 target.querySelector('input,textarea')?.focus({preventScroll:true})
}
function addAssessment(){
 d.assessments.unshift({visible:true,booking:true,frequency:true,min:'',max:'',title:['',''],intro:['',''],guidance:['',''],resource:['',''],url:['',''],questions:[['','']]})
 openAssessmentEdit(0)
}
function editQuestion(n,j,step){
 const questions=d.assessments[n].questions
 if(j===-1){questions.push(d.assessments[n].domains?['','',questions.at(-1)?.[2]||'0']:['','']);openAssessmentEdit(n,questions.length-1);return}
 if(step){questions.splice(j+step,0,questions.splice(j,1)[0]);openAssessmentEdit(n,j+step);return}
 const dlg=document.createElement('dialog')
 dlg.className='removeDialog'
 dlg.innerHTML=`<div class="removeBody"><h2>${t('حذف السؤال؟','Remove question?')}</h2><p>${v(questions[j])}</p></div><form method="dialog" class="removeChoices"><button class="btn removeYes" value="yes">${t('حذف','Remove')}</button><button class="btn outline" value="no" autofocus>${t('إلغاء','Cancel')}</button></form>`
 document.body.append(dlg)
 dlg.onclose=()=>{dlg.remove();if(dlg.returnValue==='yes'){questions.splice(j,1);openAssessmentEdit(n,Math.min(j,questions.length-1))}}
 dlg.showModal()
}
