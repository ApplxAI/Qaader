const $=s=>document.querySelector(s),main=$('main'),modal=$('dialog'),admin=location.pathname==='/admin'
let en=+(localStorage.lang==='en'),d,preview=false
const t=(a,b)=>en?b:a, e=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),v=x=>e(x[en]),i=k=>Object.hasOwn(icons,k)?icons[k]:'',arr=()=>i(t('arrow-left','arrow-right'))
function direction(){document.documentElement.dir=t('rtl','ltr');document.documentElement.lang=t('ar','en')}
const lang=()=>`<button class="lang" onclick="language()">${i('globe')}${t('English','العربية')}</button>`
function language(){en=1-en;localStorage.lang=t('ar','en');direction();admin&&!preview?dashboard():site()}
const mark=`<svg viewBox="0 0 64 64" width="60" height="60" aria-hidden="true"><circle cx="32" cy="12" r="8" fill="#efa934"/><path d="M3 14Q22 17 32 30Q44 16 61 14Q39 27 32 53Q24 27 3 14" fill="#06988b"/><path fill="#103960" d="M2 24Q20 31 30 60Q2 48 2 24M62 24Q45 31 34 60Q62 48 62 24"/></svg>`
const favicon=document.createElement('link')
favicon.rel='icon'
const defaultIcon='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(mark.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))
favicon.href=defaultIcon
document.head.append(favicon)
function brand(){
 const icon=d?.logo||defaultIcon
 if(favicon.getAttribute('href')!==icon)favicon.href=icon
 return `<a class="brand" href="/">${d?.logo?'<img src="'+e(d.logo)+'" alt="">':mark}<span>${d?v(d.name):t('مؤسسة قادر','Qader Foundation')}<small>${d?v(d.tag):t('لوحة التحكم','Administration')}</small></span></a>`
}
const msg=`<svg viewBox="0 0 32 32" width="24" height="24" fill="currentColor"><path fill-rule="evenodd" d="M16 2C7.9 2 2 8 2 15.6c0 4.3 1.7 7.6 5 10.1L7.3 30l4.5-1.9C21 31 30 24.6 30 15.6 30 8 24 2 16 2ZM6.8 20l7.3-8 4.2 3.3 7-3.9-7.2 8-4.3-3.3Z"/></svg>`
const link=(url,label,cls='btn')=>`<a class="${cls}" href="${e(url)}" target="_blank" rel="noopener">${label}</a>`
const quick=()=>d.whatsapp?'https://wa.me/'+d.whatsapp:d.messenger
const contact=()=>link(quick(),i('message-circle')+copyText('common_contact_us'))
function show(html){modal.innerHTML=`<button class="close" onclick="dismissDetails()" aria-label="${copyText('common_close')}">${i('x')}</button>`+html;modal.showModal()}
function onBackdrop(ev,dialog=modal){
 const r=dialog.getBoundingClientRect()
 return ev.target===dialog&&(ev.clientX<r.left||ev.clientX>=r.right||ev.clientY<r.top||ev.clientY>=r.bottom)
}
let backdropPress
modal.onpointerdown=ev=>{
 backdropPress=ev.isPrimary&&ev.button===0&&onBackdrop(ev)?ev:null
}
modal.onpointercancel=modal.onclose=()=>{backdropPress=null}
modal.onclick=ev=>{
 const start=backdropPress
 backdropPress=null
 if(modal.querySelector('.assessmentFlow')||!onBackdrop(ev))return
 if(modal.querySelector('.serviceDetail, #consult')&&(!start||Math.hypot(ev.clientX-start.clientX,ev.clientY-start.clientY)>10))return
 dismissDetails()
}
function details(k,n){const origin=document.querySelectorAll(k==='services'?'#services .card':'#news .card')[n];let a=publishedItems(k)[n];show(`<article class="${k==='services'?'serviceDetail':''}">${a.image?'<img decoding="async" src="'+e(a.image)+'" alt="">':''}${k==='services'?'<span class="symbol detailIcon">'+i(a.icon)+'</span>':''}<h2>${v(a.title)}</h2>${k==='services'?modeBadges(a):''}<p>${a.summary?.[en]?v(a.summary)+' ':''}${v(a.body)}</p>${a.example?.[en]?`<aside class="example"><strong>${copyText('services_an_example_from_a_session')}</strong><p>${v(a.example)}</p></aside>`:''}${k==='services'?bookButton(n):contact()}</article>`);animateDetails(origin)}
const headerVisibility=new IntersectionObserver(([entry])=>{
 if(entry.target.isConnected&&main.querySelector('.toTop'))main.querySelector('.toTop').hidden=entry.isIntersecting
})
function footerDefaults(){
 return {activity:'8411',tax:'783888112'}
}
function footerDetails(){
 const f=d.footer??footerDefaults()
 const row=(label,value)=>value.trim()?`<div><dt>${label}</dt><dd dir="ltr">${e(value)}</dd></div>`:''
 const rows=row(copyText('footer_international_activity_code'),f.activity)+row(copyText('footer_tax_registration_number'),f.tax)
 const credits='<small class="copyright"><bdi dir="ltr">© 2026</bdi> '+t('مؤسسة قادر · جميع الحقوق محفوظة','Qader Foundation · All rights reserved')+'</small><small class="developerCredit">'+t('إعداد وتطوير شركة <bdi dir="ltr">ApplxAI</bdi> للتقنية','Designed and developed by <bdi dir="ltr">ApplxAI</bdi> Technology')+'</small>'
 return (rows?'<dl class="registration">'+rows+'</dl>':'')+
 (credits?'<div class="footerCredits">'+credits+'</div>':'')
}
function renderNavigation(){
const labels={...d.navigation},menu={...d.menu}
for(const s of d.customSections){
 labels[s.id]=s.label.map((text,j)=>text.trim()||s.title[j])
 menu[s.id]=s.inMenu
}
const sections=Array.from(main.querySelectorAll('#home,section[id],footer[id]')).filter(el=>Object.hasOwn(labels,el.id)&&menu[el.id]&&(el.id!=='contact'||d.options.contactInfo))
$('#navigation').innerHTML=sections.map(({id})=>'<a href="#'+id+'" onclick="menu(false)">'+v(labels[id])+'</a>').join('')
}
function site(){
d.courses??=defaultCourses()
let visible=(d.team??roster(d)).filter(x=>x.visible)
initContent(d)
for(const key of ['teal','ink'])main.style.setProperty('--'+key,d.theme[key])
const locationInfo=mapInfo()
document.title=d.pageTitle[en].trim()||d.name[en]+' | '+d.tag[en]
main.innerHTML=`${preview?'<button class="back btn" onclick="preview=false;dashboard()">'+t('العودة للتحرير','Back to editor')+'</button>':''}
<div id="home" aria-hidden="true"></div><header>
${phones().length?`<div class="phoneStrip"><div class="wrap"><span>${copyText('home_call_us')}</span>${phones().map(phoneLink).join('')}</div></div>`:''}
<div class="wrap row">${brand()}<nav id="navigation"></nav><div class="actions">${lang()}${bookButton()}<button class="burger" aria-controls="navigation" aria-expanded="false" aria-label="${copyText('home_menu')}" onclick="menu()">${i('menu')}</button></div></div></header>
<section class="hero"><img fetchpriority="high" src="${e(d.hero)}" alt=""><div class="wrap"><div class="copy">
<div class="label">${v(d.kicker)}</div><h1>${v(d.title)}<br><em>${v(d.accent)}</em></h1><p>${v(d.intro)}</p>
<div class="actions">${bookButton()}<a class="btn outline" href="#services">${copyText('home_explore_services')}${arr()}</a></div></div></div></section>
${gallerySection()}
<section id="services" class="wrap pad"><div class="heading"><div class="label">${copyText('services_what_we_offer')}</div><h2>${copyText('services_rehabilitation_services')}</h2><p class="rehabIntro">${copyText('services_at_qader_we_tailor_programs_to_each_child_')}</p></div>
<div class="grid">${publishedItems('services').map((a,n)=>`<button class="card" onclick="details('services',${n})"><span class="symbol">${i(a.icon)}</span><strong>${v(a.title)}</strong>${modeBadges(a)}<span class="desc">${e(a.summary?.[en]||a.body[en])}</span><span class="more">${copyText('services_learn_more')}${arr()}</span></button>`).join('')}</div></section>
${assessmentsSection()}
<section id="about"><div class="wrap pad split"><div><div class="label">${copyText('about_about_us')}</div><h2>${v(d.name)}</h2></div><p>${v(d.about)}</p></div></section>
${teamSection(visible)}
${courseSection()}
${equipmentSection()}
<div id="reelMount">${reelSection()}</div>
<section id="news" class="wrap pad"><h2>${copyText('news_foundation_news')}</h2><div class="grid posts">${publishedItems('news').map((a,n)=>`<button class="card" onclick="details('news',${n})">${a.image?'<img loading="lazy" decoding="async" src="'+e(a.image)+'" alt="">':''}<time>${e(a.date)}</time><strong>${v(a.title)}</strong><span class="desc">${v(a.body)}</span></button>`).join('')}</div><div class="newsChannels">${newsChannel(d.facebook,"Facebook","فيسبوك")}${/^https:\/\/(www\.)?instagram\.com\//i.test(d.instagram)?newsChannel(d.instagram,"Instagram","إنستجرام"):""}</div></section>
<footer id="contact"><div class="wrap pad">
<div class="contactHeading"><h2>${copyText('contact_get_in_touch')}</h2>${brand()}</div>
<div class="contactLinks">${phones().map(phoneLink).join('')}
${d.options.map&&d.address.some(Boolean)?`<a href="#locationMap" class="contactTile locationTile"><span class="contactMark">${i('map-pinned')}</span><span class="contactInfo"><small>${copyText('contact_our_location')}</small><strong>${copyText('contact_view_map')}</strong></span></a>`:''}</div>
<div class="contactAddress">${d.address.some(Boolean)?'<p>'+i('map-pin')+'<span>'+e(d.address[en]||d.address[1-en])+'</span></p>':''}${d.email?link('mailto:'+d.email,i('mail')+'<bdi>'+e(d.email)+'</bdi>','plain'):''}</div>
${d.options.map&&d.address.some(Boolean)?`<iframe id="locationMap" title="${copyText('contact_qader_foundation_on_google_maps')}" src="https://www.google.com/maps?${locationInfo.query}&amp;output=embed&amp;z=${locationInfo.zoom}&amp;hl=${t('ar','en')}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`:''}
${d.options.map&&d.address.some(Boolean)?'<div class="mapActions">'+link('https://www.google.com/maps/dir/?api=1&destination='+locationInfo.coords,`<svg aria-hidden="true" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="4.5" y="4.5" width="15" height="15" rx="1.6" transform="rotate(45 12 12)"/><path d="M8.5 15v-3a1 1 0 0 1 1-1H16m-2.5-2.5L16 11l-2.5 2.5"/></svg>${copyText('contact_get_directions')}`,'mapDirections')+
link('https://wa.me/?text='+encodeURIComponent([d.name[en],d.address[en]||d.address[1-en],'https://www.google.com/maps?'+locationInfo.query].join('\n')),
'<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>'+copyText('contact_share_location'),'mapShare')+'</div>':''}
${footerDetails()}
</div></footer>

<div class="shortcuts">${bookButton()}${phones().length?`<button class="callPicker" aria-label="${copyText('contact_call')}" aria-haspopup="dialog" onclick="choosePhone()">${i('smartphone')}</button>`:''}${d.whatsapp?link(quick(),i('Whatsapp')+'<span class="sr">WhatsApp</span>','float wa'):''}<div class="messengerStack">${link(d.messenger,msg+'<span class="sr">Messenger</span>','float')}<a class="toTop" href="#home" aria-label="${copyText('contact_back_to_top')}" hidden><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></a></div></div>`
arrangeSite()
renderNavigation()
headerVisibility.disconnect()
headerVisibility.observe(main.querySelector('header'))
prepareMedia()
startGallery()
}
direction()
const positionKey='qader:position:'+location.pathname
let reloadPosition
try{
 if(performance.getEntriesByType('navigation')[0]?.type==='reload'){
  const saved=JSON.parse(sessionStorage.getItem(positionKey))
  if(saved?.hash===location.hash&&Number.isFinite(saved.y))reloadPosition=saved
 }
}catch{}
window.addEventListener('pagehide',()=>{
 if(!d||preview)return
 const state={hash:location.hash,y:scrollY}
 if(admin){
  state.tab=tab
  state.expanded=Array.from(main.querySelectorAll('details'),el=>el.open)
 }
 try{sessionStorage.setItem(positionKey,JSON.stringify(state))}catch{}
})
async function restorePosition(){
 const saved=reloadPosition
 reloadPosition=null
 if(!saved&&!location.hash)return
 if(saved?.expanded)main.querySelectorAll('details').forEach((el,j)=>{el.open=!!saved.expanded[j]})
 void main.offsetHeight
 await Promise.all([document.fonts.ready,...Array.from(main.querySelectorAll('img:not([loading="lazy"])'),img=>img.decode().catch(()=>{}))])
 requestAnimationFrame(()=>{
  if(saved)window.scrollTo({top:saved.y,behavior:'instant'})
  else document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
 })
}
if(!admin)fetch('/api/site').then(r=>r.json()).then(x=>{d=x;site();restorePosition()})

function menu(open=!$('nav')?.classList.contains('open')){
 const btn=$('.burger')
 if(!btn)return
 $('nav').classList.toggle('open',open)
 btn.setAttribute('aria-expanded',String(open))
 btn.innerHTML=i(open?'x':'menu')
}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('nav.open')){menu(false);$('.burger').focus()}})
document.addEventListener('click',ev=>{if($('nav.open')&&!ev.target.closest('.burger,nav')&&!ev.composedPath().includes($('.burger')))menu(false)})
document.addEventListener('focusin',ev=>{if($('nav.open')&&!ev.target.closest('header'))menu(false)})
matchMedia('(min-width:1151px)').addEventListener('change',()=>menu(false))

const phones=()=>[d.phone,d.phone2].filter(value=>value?.trim())
function choosePhone(){
 show(`<article class="phoneChoices"><h2>${copyText('contact_choose_a_number')}</h2>${phones().map(phoneLink).join('')}</article>`)
}
function internationalMobile(value){
 const number=value.trim().replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[^+0-9]/g,'')
 const mobile=number.match(/^(?:(?:\+|00)?2)?(01[0125]\d{8})$/)
 return mobile?'+2'+mobile[1]:number
}
function phoneLink(value,index){
 const dial=internationalMobile(value)
 return `<a class="contactTile phoneTile" href="tel:${e(dial)}"><span class="contactMark">${i('smartphone')}</span><span class="contactInfo"><small>${index?copyText('contact_phone_2'):copyText('contact_phone_1')}</small><strong><bdi dir="ltr">${e(dial)}</bdi></strong></span></a>`
}
function newsChannel(url,brandName,arabic){
 if(!d.options[brandName])return ''
 return link(url,`<span class="channelMark">${i(brandName)}</span><span class="channelText"><small>${copyText('news_follow_our_news_on')}</small><strong>${brandName==='Facebook'?copyText('news_facebook'):copyText('news_instagram')}</strong></span>${i('external-link')}`,'newsChannel channel'+brandName)
}

function equipmentSection(){
 const items=d.equipment.filter(x=>x.visible)
 if(!items.length)return ''
 return `<section id="equipment"><div class="wrap pad">
 <div class="heading"><div class="label">${copyText('equipment_center_supplies')}</div><h2>${copyText('equipment_tools_and_equipment')}</h2></div>
 <div class="equipmentGrid">${items.map((item,n)=>{
 const title=item.title[en],url=d.whatsapp?quick()+'?text='+encodeURIComponent(rawCopy('equipment_hello_i_would_like_to_ask_about_')+title):d.messenger
 return `<a href="${e(url)}" target="_blank" rel="noopener" class="equipmentCard"><div class="equipmentPic"><img src="${e(item.image||'/equipment.png')}" loading="lazy" alt="" class="${item.image?'customEquipment':'eq'+Number(item.tile)}"></div><h3>${e(title)}</h3><span>${i(d.whatsapp?'Whatsapp':'message-circle')}${copyText('equipment_enquire_now')}</span></a>`
 }).join('')}</div>
 ${rawCopy('equipment_images_are_ai_generated_illustrations_cont').trim()?`<p class="equipmentNote">${copyText('equipment_images_are_ai_generated_illustrations_cont')}</p>`:''}
 </div></section>`
}
let mediaObserver
function stopMedia(){mediaObserver?.disconnect()}
function prepareMedia(){
 stopMedia()
 const targets=main.querySelectorAll('.deferPortraits,.galleryStage')
 const reveal=element=>element.classList.remove('deferPortraits','deferScenes')
 if(!window.IntersectionObserver){targets.forEach(reveal);return}
 mediaObserver=new IntersectionObserver((entries,observer)=>{
 for(const entry of entries)if(entry.isIntersecting){
  reveal(entry.target)
  observer.unobserve(entry.target)
 }
 },{rootMargin:'1000px 0px'})
 for(const target of targets){
  if(target.classList.contains('galleryStage'))target.classList.add('deferScenes')
  mediaObserver.observe(target)
 }
}
