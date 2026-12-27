const minimalMotion=matchMedia('(prefers-reduced-motion: reduce)')
const easeOut='cubic-bezier(.19,.8,.24,1)'
let detailOrigin,closingDetails=false
function detailsOffset(node){
 const card=node.getBoundingClientRect(),box=modal.getBoundingClientRect()
 const x=card.left+card.width/2-box.left-box.width/2,y=card.top+card.height/2-box.top-box.height/2
 return 'translate('+x+'px,'+y+'px) scale('+Math.max(.32,Math.min(.8,card.width/box.width,card.height/box.height))+')'
}
function animateDetails(origin){
 detailOrigin=origin
 modal.scrollTop=0
 const icon=origin?.querySelector('.symbol'),dest=modal.querySelector('.detailIcon')
 if(icon&&dest){const style=getComputedStyle(icon);dest.style.backgroundColor=style.backgroundColor;dest.style.color=style.color}
 if(!origin||minimalMotion.matches)return
 modal.animate([{transform:detailsOffset(origin),opacity:.14,borderRadius:'32px'},{transform:'none',opacity:1,borderRadius:'20px'}],{duration:475,easing:easeOut})
 modal.querySelectorAll('article > *').forEach((el,n)=>{
 const from=el===dest?{scale:'.6',rotate:'-12deg'}:{translate:'0 15px'}
 el.animate([{...from,opacity:0},{translate:'0 0',scale:1,rotate:'0deg',opacity:1}],{duration:380,delay:95+n*55,easing:easeOut,fill:'backwards'})
 })
}
function dismissDetails(){
 if(closingDetails)return
 if(minimalMotion.matches||!modal.querySelector('article, #consult')||!detailOrigin?.isConnected){modal.close();return}
 closingDetails=true
 modal.getAnimations().forEach(a=>a.cancel())
 modal.classList.add('closingDetail')
 const animation=modal.animate([{transform:'none',opacity:1},{transform:detailsOffset(detailOrigin),opacity:0}],{duration:285,easing:'cubic-bezier(.47,0,.27,1)',fill:'forwards'})
 animation.finished.catch(()=>{}).then(()=>{
 modal.close();animation.cancel();modal.classList.remove('closingDetail');closingDetails=false
 })
}
modal.addEventListener('cancel',ev=>{if(modal.querySelector('.assessmentFlow')){ev.preventDefault();return}if(modal.querySelector('article, #consult')&&detailOrigin){ev.preventDefault();dismissDetails()}})
modal.addEventListener('close',()=>{detailOrigin=null})
;(()=>{
 const root=document.querySelector('main')
 const progress=document.createElement('div')
 progress.className='readingLine'
 progress.setAttribute('aria-hidden','true')
 document.body.append(progress)
 let hero,photo,raf=0,observer,links=[],activeLink,navObserver
 let layoutChanged=true,scrollRange=1,heroTop=0,heroHeight=0
 const sizes=new ResizeObserver(invalidate)
 function invalidate(){layoutChanged=true;schedule()}
 function update(){
 raf=0
 if(!links.length&&!hero)return
 const y=scrollY,h=innerHeight
 if(layoutChanged){
  layoutChanged=false
  scrollRange=Math.max(1,document.documentElement.scrollHeight-h)
  const rect=hero?.getBoundingClientRect()
  heroTop=rect?rect.top+y:0
  heroHeight=rect?.height||0
  for(const entry of links)entry.top=entry.section.getBoundingClientRect().top+y
 }
 let active=links[0]?.link
 if(y>=scrollRange-2)active=links.at(-1)?.link
 else for(const entry of links){
  if(entry.top>y+Math.max(110,h*.35))break
  active=entry.link
 }
 if(active!==activeLink){
  activeLink?.removeAttribute('aria-current')
  active?.setAttribute('aria-current','location')
  activeLink=active
 }
 if(!hero||minimalMotion.matches)return
 progress.style.transform='scaleX('+Math.max(0,Math.min(1,y/scrollRange))+')'
 if(heroHeight&&y<heroTop+heroHeight&&y+h>heroTop){
 const ratio=Math.min(1,Math.max(0,(y-heroTop)/heroHeight))
 photo.style.translate='0 '+(ratio*(innerWidth<720?14:44))+'px'
 photo.style.scale=String(1+.065*ratio)
 }
 }
 function schedule(){if(!raf&&(links.length||hero&&!minimalMotion.matches))raf=requestAnimationFrame(update)}
 window.addEventListener('scroll',schedule,{passive:true})
 window.addEventListener('resize',invalidate)
 function collectLinks(){
 links=Array.from(root.querySelectorAll('#navigation a'),link=>({link,section:document.getElementById(link.hash.slice(1))})).filter(item=>item.section)
 invalidate()
 }
 function setup(){
 navObserver?.disconnect()
 sizes.disconnect()
 const nav=root.querySelector('#navigation')
 if(nav){
  sizes.observe(root)
  for(const element of root.children)sizes.observe(element)
  navObserver=new MutationObserver(collectLinks)
  navObserver.observe(nav,{childList:true})
 }
 collectLinks()
 observer?.disconnect()
 hero=root.querySelector('.hero')
 if(!nav)activeLink=null
 photo=hero?.querySelector('img')
 progress.hidden=!hero||minimalMotion.matches
 if(!hero&&!nav)return
 if(minimalMotion.matches||!window.IntersectionObserver){
 if(photo){photo.style.translate='';photo.style.scale=''}
 return
 }
 schedule()

 observer=new IntersectionObserver(entries=>{
 const rows=new Map()
 for(const entry of entries){
 const node=entry.target
 if(!entry.isIntersecting)continue
 observer.unobserve(node)
 if(node.matches(':focus-within'))continue
 const top=Math.round(entry.boundingClientRect.top)
 const n=rows.get(top)||0
 rows.set(top,n+1)
 const delay=Math.min(n,4)*86
 const card=node.matches('.card,.person'),heading=node.matches('.heading,.galleryHeader,#news h2')
 const side=node.matches('.split>*,.newsChannel')
 const x=side?(node.matches('.split>p')?-1:1)*(document.dir==='ltr'?-1:1)*32:0
 const start=card?{translate:'0 42px',scale:'.94'}:side?{translate:x+'px 0'}:heading?{translate:'0 22px',clipPath:'inset(0 0 90% 0)'}:{translate:'0 26px'}
 const end={translate:'0 0',scale:'1',opacity:1}
 if(heading)end.clipPath='inset(0 0 0% 0)'
 node.animate([{...start,opacity:0},end],{duration:card?700:760,delay,easing:easeOut,fill:'backwards'})
 const symbol=node.querySelector('.symbol,.portrait')
 if(symbol)symbol.animate([{scale:'.68',opacity:0,rotate:'-7deg'},{scale:'1.04',opacity:1,rotate:'1deg',offset:.72},{scale:'1',opacity:1,rotate:'0deg'}],{duration:530,delay:delay+110,easing:'ease-out',fill:'backwards'})
 if(heading)node.classList.add('enteredTitle')
 }
 },{rootMargin:'0px 0px -4% 0px',threshold:0})
 root.querySelectorAll('.galleryHeader,.galleryStage,.heading,.trainingIntro,.trainingRow,.grid .card,.split>*,.people .person,#reels .heading,.reelCard,.reelBanner,#news h2,.newsChannel,footer .wrap>*').forEach(el=>observer.observe(el))
 }
 new MutationObserver(setup).observe(root,{childList:true})
 minimalMotion.addEventListener('change',setup)
 setup()
})()

