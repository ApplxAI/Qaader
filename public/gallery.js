function galleryDefaults(){
 return [
 ['نتعلّم الكلمات بالصور','Learning words through pictures'],
 ['خطوات نحو التوازن','Finding balance through play'],
 ['نكتشف الألوان وننمي التركيز','Exploring colour and focus'],
 ['نعبّر عن أنفسنا بالرسم','Expressing ourselves through art'],
 ['نطابق الأشكال والألوان','Matching shapes and colours'],
 ['نتدرّب على إغلاق سحّاب الجاكيت','Learning to zip up a jacket'],
 ['نتعلّم العدّ بالمعداد','Counting with an abacus'],
 ['نستكشف ملمس الرمل','Exploring the texture of sand'],
 ['نتبادل تمرير الكرة','Taking turns with the ball'],
 ['نتعرّف على المشاعر بالبطاقات','Recognising feelings with picture cards']
 ].map((title,tile)=>({title,tile,image:'',visible:true}))
}
function slidePhoto(a){
 return a.image?`<img loading="lazy" draggable="false" src="${e(a.image)}" alt="">`:`<span class="scene tile${Number(a.tile)}"></span>`
}
function galleryPhotos(){return (d.gallery??galleryDefaults()).filter(a=>a.visible&&(a.image||a.tile!=null))
}
function gallerySection(){
 const slides=galleryPhotos()
 if(!slides.length)return ''
 const many=slides.length>1
 return `<section id="gallery" class="wrap" aria-labelledby="galleryTitle">
 <div class="galleryHeader"><div><div class="label">${copyText('gallery_photo_gallery')}</div><h2 id="galleryTitle">${copyText('gallery_learning_through_play')}</h2></div>
 </div>
 <div class="galleryStage" tabindex="0" role="group" aria-label="${copyText('gallery_select_a_photo_to_enlarge')}">${slides.map((a,n)=>`<figure class="frame" role="button" aria-label="${copyText('gallery_enlarge')} ${v(a.title)}" data-index="${n}">${slidePhoto(a)}<span class="zoomIcon">${i('expand')}</span><figcaption>${v(a.title)}</figcaption></figure>`).join('')}</div>
 <div class="galleryTail">${many?`<div class="galleryDots">${slides.map((a,n)=>`<button data-index="${n}" aria-label="${v(a.title)||n+1}"></button>`).join('')}</div>`:''}
 </div></section>`
}
function revealGalleryDot(dot){
 if(!dot)return
 const track=dot.parentElement
 const box=track.getBoundingClientRect(),item=dot.getBoundingClientRect()
 if(item.left<box.left||item.right>box.right)track.scrollLeft+=(item.left+item.right-box.left-box.right)/2
 if(item.top<box.top||item.bottom>box.bottom)track.scrollTop+=(item.top+item.bottom-box.top-box.bottom)/2
}
let stopGallery=()=>{}
function startGallery(){
 stopGallery()
 const gallery=$('#gallery')
 if(!gallery)return
 const stage=gallery.querySelector('.galleryStage'),frames=[...stage.children],dots=gallery.querySelectorAll('.galleryDots button')
 const count=frames.length,dir=en?1:-1
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let current=0,inView=false,timer,start,progress
 function cycle(){
 clearTimeout(timer)
 progress?.cancel()
 if(d.options.autoplay&&count>1&&inView&&!document.hidden&&!document.querySelector('dialog[open]')){
 timer=setTimeout(()=>render(current+1),galleryDelay())
 if(!motion.matches)progress=dots[current].animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:galleryDelay(),pseudoElement:'::after',fill:'forwards'})
 }
 }
 function render(index){
 current=(index+count)%count
 frames.forEach((frame,n)=>{
 const delta=(n-current+count)%count
 frame.dataset.place=delta===0?'center':delta===1?(dir===1?'right':'left'):delta===count-1?(dir===1?'left':'right'):'away'
 frame.dataset.edge=(delta<=count/2?dir:-dir)>0?'right':'left'
 frame.setAttribute('aria-hidden',String(frame.dataset.place==='away'))
 dots[n]?.setAttribute('aria-current',String(n===current))
 })
 revealGalleryDot(dots[current])
 cycle()
 }
 render(0)
 function enlarge(index){
 clearTimeout(timer)
 progress?.pause()
 showPhotoViewer(galleryPhotos(),index,n=>{render(n);stage.focus({preventScroll:true})},frames[index],render)
 }
 const controller=new AbortController(),signal=controller.signal
 stopGallery=()=>{clearTimeout(timer);progress?.cancel();controller.abort()}
 motion.addEventListener('change',cycle,{signal})
 const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;cycle()},{threshold:0.25})
 observer.observe(stage)
 signal.addEventListener('abort',()=>observer.disconnect())
 document.addEventListener('visibilitychange',cycle,{signal})
 document.addEventListener('close',cycle,{capture:true,signal})

 dots.forEach((b,n)=>b.onclick=()=>render(n))
 stage.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();enlarge(current);return}if(['ArrowLeft','ArrowRight'].includes(ev.key)){ev.preventDefault();render(current+(ev.key==='ArrowRight'?dir:-dir))}}
 stage.onclick=ev=>{if(ev.detail===0&&ev.target.closest('figure'))enlarge(Number(ev.target.closest('figure').dataset.index))}
 stage.onpointerdown=ev=>{if(!ev.isPrimary)return;start=[ev.clientX,ev.clientY,ev.target.closest('figure')];stage.setPointerCapture(ev.pointerId);clearTimeout(timer)}
 stage.onpointercancel=()=>{start=null;cycle()}
 stage.onpointerup=ev=>{
 if(!start)return
 const [x,y,frame]=start;start=null
 const dx=ev.clientX-x,dy=ev.clientY-y
 if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy))render(current-Math.sign(dx)*dir)
 else if(frame&&Math.abs(dx)<10&&Math.abs(dy)<10)enlarge(Number(frame.dataset.index))
 else cycle()
 }
}
function galleryEditor(){
 return `<div class="galleryManage"><button class="btn" onclick="addSlide()">${i('plus')}${t('إضافة صورة','Add photo')}</button><small>${t('يفضّل استخدام صور أفقية بنسبة ١٦ إلى ٩ ومصرّح بنشرها.','Use approved landscape images, ideally 16:9.')}</small></div>
 ${d.gallery.map((a,n)=>`<div class="slideEdit"><div class="slideActions">
 <label class="check"><input type="checkbox" ${a.visible?'checked':''} onchange="setField('gallery.${n}.visible',this.checked)">${t('عرض الصورة','Show photo')}</label>
 ${n?`<button onclick="moveItem('gallery',${n})">${i('chevron-up')}${t('نقل لأعلى','Move up')}</button>`:''}
 <button class="danger" onclick="removeItem('gallery',${n})">${i('trash-2')}${t('حذف','Delete')}</button></div>
 ${upload('gallery.'+n+'.image',t('الصورة','Photo')+' '+(n+1),a.image)}
 ${pair('gallery.'+n+'.title','عنوان الصورة','Caption')}</div>`).join('')}`
}
function addSlide(){d.gallery.unshift({image:'',title:['',''],visible:true,tile:null});change();dashboard();$('.slideEdit input[type=file]').focus()}


function showPhotoViewer(slides,index,onChange,source,align){
 const reduce=matchMedia('(prefers-reduced-motion: reduce)')
 const ease='cubic-bezier(.2,.74,.18,1)'
 let closing=false
 function thumbTransform(frame,image){
 const a=frame.getBoundingClientRect(),b=image.getBoundingClientRect()
 const x=a.left+a.width/2-b.left-b.width/2,y=a.top+a.height/2-b.top-b.height/2
 return 'translate('+x+'px,'+y+'px) scale('+Math.min(a.width/b.width,a.height/b.height,1)+')'
 }
 const dlg=document.createElement('dialog'),many=slides.length>1,dir=en?1:-1
 dlg.className='photoViewer'
 dlg.setAttribute('aria-labelledby','photoCaption')
 dlg.innerHTML=`<div class="viewerTop"><span dir="ltr" class="photoNumber"></span><button autofocus aria-label="${t('إغلاق','Close')}" class="viewerClose">${i('x')}</button></div>
 <div class="photoArea"></div>
 <div class="viewerBar"><strong id="photoCaption" aria-live="polite"></strong>
 ${many?`<div class="viewerDots">${slides.map((a,j)=>`<button aria-label="${v(a.title)}" data-photo="${j}"></button>`).join('')}</div>`:''}</div>`
 document.body.append(dlg)
 const area=dlg.querySelector('.photoArea')
 function display(next){
 if(closing)return
 const old=area.firstElementChild,sign=Math.sign(next-index)*dir
 const previous=old?.getBoundingClientRect()
 index=(next+slides.length)%slides.length
 const slide=slides[index]
 area.innerHTML=`<div class="viewerImage ${slide.image?'userPhoto':slide.tile>=4?'tallPhoto':''}">${slidePhoto(slide)}</div>`
 dlg.querySelector('.photoNumber').textContent=(index+1)+' / '+slides.length
 const caption=dlg.querySelector('#photoCaption')
 caption.textContent=slide.title[en]
 dlg.querySelectorAll('[data-photo]').forEach((el,j)=>el.setAttribute('aria-current',String(j===index)))
 revealGalleryDot(dlg.querySelector('[data-photo][aria-current=true]'))
 if(!old||!sign)return
 align(index)
 if(reduce.matches)return
 const image=area.firstElementChild
 const move=Math.min(innerWidth*.3,300)*sign
 const box=area.getBoundingClientRect()
 old.classList.add('outgoing')
 old.style.cssText='position:absolute;left:'+(box.width-previous.width)/2+'px;top:'+(box.height-previous.height)/2+'px;width:'+previous.width+'px;height:'+previous.height+'px;pointer-events:none'
 area.append(old)
 old.animate([{opacity:1,transform:'translateX(0)'},{opacity:0,transform:'translateX('+(-move)+'px) scale(.94)'}],{duration:310,easing:ease,fill:'forwards'}).onfinish=()=>old.remove()
 image.animate([{opacity:0,transform:'translateX('+move+'px) scale(.94)'},{opacity:1,transform:'none'}],{duration:460,easing:ease})
 caption.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:350,easing:ease})

 }
 function dismiss(){
 if(closing)return
 closing=true
 const image=area.firstElementChild
 if(reduce.matches||!image){dlg.close();return}
 image.getAnimations().forEach(a=>a.cancel())
 dlg.classList.add('leaving')
 const target=document.querySelector('.galleryStage .frame[data-index="'+index+'"]')
 const end=target&&target.dataset.place!=='away'?thumbTransform(target,image):'scale(.85)'
 image.animate([{transform:'none',opacity:1},{transform:end,opacity:.22}],{duration:340,easing:'cubic-bezier(.4,0,.18,1)',fill:'forwards'}).onfinish=()=>dlg.close()
 }
 dlg.oncancel=ev=>{ev.preventDefault();dismiss()}
 dlg.querySelector('.viewerClose').onclick=dismiss
 dlg.querySelectorAll('[data-photo]').forEach(btn=>btn.onclick=()=>display(Number(btn.dataset.photo)))
 dlg.onkeydown=ev=>{
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();display(index+(ev.key==='ArrowRight'?dir:-dir))}
 }
 let origin
 area.onpointerdown=ev=>{if(ev.isPrimary){origin=[ev.clientX,ev.clientY];area.setPointerCapture(ev.pointerId)}}
 area.onpointercancel=()=>{origin=null}
 area.onpointerup=ev=>{
 if(!origin)return
 const dx=ev.clientX-origin[0],dy=ev.clientY-origin[1];origin=null
 if(Math.abs(dx)>35&&Math.abs(dx)>Math.abs(dy))display(index-dir*Math.sign(dx))
 }
 function outsidePhoto(ev){
 if(ev.target.closest('button'))return false
 const image=area.firstElementChild
 const rect=image.getBoundingClientRect()
 const img=image.querySelector('img')
 // Uploaded photos may have empty margins from object-fit: contain.
 const ratio=img?.naturalHeight?img.naturalWidth/img.naturalHeight:rect.width/rect.height
 const width=Math.min(rect.width,rect.height*ratio),height=Math.min(rect.height,rect.width/ratio)
 return Math.abs(ev.clientX-rect.left-rect.width/2)>width/2||Math.abs(ev.clientY-rect.top-rect.height/2)>height/2
 }
 let outsideStart
 dlg.onpointerdown=ev=>{outsideStart=ev.isPrimary&&outsidePhoto(ev)?[ev.clientX,ev.clientY]:null}
 dlg.onpointercancel=()=>{outsideStart=null}
 dlg.onclick=ev=>{
 if(outsideStart&&Math.hypot(ev.clientX-outsideStart[0],ev.clientY-outsideStart[1])<10&&outsidePhoto(ev))dismiss()
 outsideStart=null
 }
 dlg.onclose=()=>{dlg.remove();onChange(index)}
 display(index);dlg.showModal()
 revealGalleryDot(dlg.querySelector('[data-photo][aria-current=true]'))
 if(!reduce.matches){
 const image=area.firstElementChild
 image.animate([{transform:thumbTransform(source,image),opacity:.55},{transform:'none',opacity:1}],{duration:490,easing:ease})
 }
}

