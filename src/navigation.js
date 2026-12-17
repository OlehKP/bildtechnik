const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)],stage=$('main'),dlg=$('dialog')
const ico=(k,n=22)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
grid:'<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
full:'<path d="M8 3H3v5M16 3h5v5M16 21h5v-5M8 21H3v-5"/>',
exit:'<path d="M3 8h5V3M21 8h-5V3M3 16h5v5M21 16h-5v5"/>',
note:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/>',
play:'<path d="M6 4v16l13-8z" fill="currentColor"/>',prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',
layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
source:'<path d="M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15"/>',repeat:'<path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/>',
}[k]}</svg>`
let page=0,frame,menu='',cleanup=()=>{},count=1
let started=false, startAt=1
function fullscreen(){
 return document.fullscreenElement || document.webkitFullscreenElement
}
async function enterFullscreen(){
 if(fullscreen())return
 const root=document.documentElement
 try{
   const request=root.requestFullscreen || root.webkitRequestFullscreen
   if(!request)throw new Error('Fullscreen unavailable')
   await request.call(root)
 }catch{
   const hint=$('#fullHint')
   hint.hidden=false
   clearTimeout(hintTimer)
   hintTimer=setTimeout(()=>{hint.hidden=true},5000)
 }
}
let hintTimer
function syncFullscreen(){
 const button=$('#presentationFull'), active=!!fullscreen()
 button.title=button.ariaLabel=active?'Vollbild verlassen (F)':'Vollbild (F)'
 button.setAttribute('aria-pressed',String(active))
 button.innerHTML=active?ico('exit',20):ico('full',20)+'<span>Vollbild</span>'
 if(active)$('#fullHint').hidden=true
}
function toggleFullscreen(){
 if(!started)return
 if(!fullscreen())return enterFullscreen()
 const exit=document.exitFullscreen || document.webkitExitFullscreen
 exit?.call(document)?.catch(syncFullscreen)
}
function startPresentation(){
 if(started)return
 // Request fullscreen during the button's activation, before switching slides.
 enterFullscreen()
 started=true
 go(startAt)
 startAt=1
}
const slides=topics.map((_,i)=>i), ordinal=i=>i+1
const btn=(id,k,label,show=true)=>`<button id="${id}" title="${label}" aria-label="${label}">${ico(k,20)}${show?'<span>'+label+'</span>':''}</button>`
function stepBy(v){return slides[ordinal(page)-1+v]}
function rails(){
 $('footer').innerHTML=`<div id="num"></div><div class="rail">${slides.map((i,n)=>`<button data-index="${i}" aria-label="${n+1}. ${topics[i]}" title="${topics[i]}"></button>`).join('')}</div>${btn('prev','prev','Zurück',false)}${btn('next','next','Weiter',false)}`
 $('#prev').insertAdjacentHTML('beforebegin','<span id="fullHint" role="status" hidden>Vollbild ist hier gesperrt. Bitte im Browser öffnen oder F11 verwenden.</span><button id="presentationFull" aria-keyshortcuts="F"></button>')
 const credit=document.createElement('small')
 credit.className='slideCredit'
 credit.textContent=aiCredit
 $('.rail').after(credit)
 $('#presentationFull').onclick=toggleFullscreen
 document.addEventListener('fullscreenchange',syncFullscreen)
 document.addEventListener('webkitfullscreenchange',syncFullscreen)
 syncFullscreen()
 $('#prev').onclick=()=>go(stepBy(-1));$('#next').onclick=()=>go(stepBy(1))
}
rails()

function modal(mode){
 menu=mode
 let body=''
 if(mode==='menu')body=`<h2>Übersicht</h2><div class="index">${slides.map(i=>`<button data-index="${i}" class="${i===page?'active':''}"><small>${pad(ordinal(i))}</small>${topics[i]}</button>`).join('')}</div><p class="hint">Pfeiltasten zum Blättern · F für Vollbild · N für Notizen · Esc zum Schließen</p>`
 if(mode==='notes')body=`<div class="eyebrow">${person(page)} · ca. ${times[page]} Sekunden</div><h2>${topics[page]}</h2><p>${notes[page][0]}</p><p class="cue">${notes[page][1]}</p><div class="notefoot">${btn('backNote','prev','Zurück',false)}${pad(ordinal(page))} / ${slides.length} ${btn('nextNote','next','Weiter',false)}</div>`
 if(mode==='sources'){
   const list=sourceGroups.map(([name,ids])=>`<div class="refGroup"><h3>${name}</h3>${ids.map(refLink).join('')}</div>`).join('')
   body=`<h2>Quellen</h2>${page===topics.length-1?list:`<p class="hint">Zu dieser Folie</p>${sources[page].map(refLink).join('')}<details><summary>Alle Quellen</summary>${list}</details>`}<p class="hint">Modelle und Simulationen sind vereinfacht. Die Preisangaben enthalten die MwSt. und gelten ohne Versand.</p>`
 }
 dlg.innerHTML=btn('close','close','Schließen',false)+body
 if(!dlg.open)dlg.showModal()
 $('#close').onclick=()=>dlg.close()
 if(mode==='notes'){for(let [id,v] of [['#backNote',-1],['#nextNote',1]]){$(id).disabled=!topics[stepBy(v)];$(id).onclick=()=>go(stepBy(v))}}
 dlg.scrollTop=0
}
function refLink(i){return `<a target="_blank" rel="noopener" href="${refs[i][1]}">${refs[i][0]}</a>`}
dlg.onclick=e=>{if(e.target===dlg){let r=dlg.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)dlg.close()}}
document.addEventListener('click',e=>{let b=e.target.closest('[data-index]');if(b){dlg.close();go(+b.dataset.index)}})
document.onkeydown=e=>{
 if(!started)return
 if(e.target.closest('.orbit')&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return; if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,select,textarea'))return
 let k=e.key.toLowerCase()
 if(['n','q','g'].includes(k)){let v={n:'notes',q:'sources',g:'menu'}[k];if(dlg.open&&menu===v)dlg.close();else modal(v);return}
 if(dlg.open&&menu!=='notes')return
 if((k==='f'||e.code==='KeyF')&&!e.repeat)toggleFullscreen()
 if(k==='home')go(0);if(k==='end')go(slides.at(-1))
 if(k==='arrowleft'||k==='pageup')go(stepBy(-1))
 if(k==='arrowright'||k==='pagedown'||(k===' '&&!e.target.closest('button,summary,a'))){e.preventDefault();go(stepBy(1))}
}
let touch
stage.ontouchstart=e=>{touch=e.target.closest('input,select,button,canvas,.orbit,.viewer3d')?null:e.touches[0]}
stage.ontouchend=e=>{if(touch){let x=e.changedTouches[0].clientX-touch.clientX;if(Math.abs(x)>75&&Math.abs(x)>Math.abs(e.changedTouches[0].clientY-touch.clientY)*2)go(stepBy(-Math.sign(x)))}}
function go(i,opened=false){
 if(!topics[i]||(!started&&i!==0))return
 if(i===0){
   started=false
   if(dlg.open)dlg.close()
 }
 $('footer').hidden=!started
 touch=null
 cleanup();cleanup=()=>{};if(i<19||i>22)loseStation();cancelAnimationFrame(frame);page=i
 if(started || startAt===1)history.replaceState(null,'','#'+(i+1))
 $('#num').innerHTML=pad(ordinal(i))+' <span>/ '+slides.length+'</span>'
 $('#prev').disabled=i===0;$('#next').disabled=i===slides.at(-1)
 $$('.rail button').forEach((el,j)=>{el.className=j===ordinal(i)-1?'current':j<ordinal(i)-1?'done':'';el.setAttribute('aria-current',j===ordinal(i)-1?'step':'false')})
 stage.className='p'+i; stage.replaceChildren();stage.classList.toggle('atDesk',i>=19&&i<=22);stage.classList.toggle("lesson",i>0);stage.classList.toggle("biz",i>=19)
 screens[i](opened);if(i>1){let e=document.querySelector("article .eyebrow");if(e)e.innerHTML='<button class="crumb" data-index="1" title="Gliederung">'+chapter(i)+'</button>'}
 stage.scrollTop=0;window.scrollTo(0,0);if(document.activeElement.matches('input'))document.activeElement.blur()
 if(dlg.open&&menu==='notes')modal('notes')
}
function layout(title,desc,media,controls='',details=''){
stage.innerHTML=`<section><article><div class="eyebrow">${chapter(page)}</div><h2>${title}</h2><p>${desc}</p>${controls}<div id="info" aria-live="polite">${details}</div></article><div class="visual">${media}</div></section>`
}
const tabs=names=>'<div class="tabs">'+names.map((n,i)=>`<button data-tab="${i}">${n}</button>`).join('')+'</div>'
function bind(cb,i=0){let a=$$('[data-tab]');function choose(j){a.forEach((b,k)=>b.setAttribute('aria-pressed',j===k));cb(j)}a.forEach((b,k)=>b.onclick=()=>choose(k));choose(i)}
function info(title,body){$('#info').innerHTML=`<h3>${title}</h3><p>${body}</p>`}
function cover(){
stage.innerHTML=`<section class="cover"><article><div class="eyebrow">Hardware am Arbeitsplatz-PC</div><h1>Monitore,<br>Displays &amp;<br><em>Grafikkarten</em></h1><p>Oleh und Illia</p><small class="aiCredit">${aiCredit}</small><div class="starters"><button class="primary" id="startPresentation">${ico("play",17)}Präsentation starten</button></div></article><div class="hero" aria-hidden="true"><div class="ground"></div><div class="monitor"><img src="${img.screen}" alt=""></div><div class="card"><img src="${img.card}" alt=""></div></div></section>`
 $('#startPresentation').onclick=startPresentation
 cleanup=window.presentGPU($('.card'),true)
}

const photo=window.lessonPhoto,still=(g,i=-1)=>img['still'+g+'_'+i],motion=!matchMedia('(prefers-reduced-motion: reduce)').matches
const parts=(title,text)=>`<h3>${title}</h3><p>${text}</p>`
const choose=(id,choices)=>`<div class="choice" id="${id}">${choices.map((t,i)=>`<button data-pick="${i}">${t}</button>`).join('')}</div>`
function choices(id,cb,start=0){
 const items=$$('#'+id+' button')
 let pick=k=>{items.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));cb(k)}
 items.forEach((b,k)=>b.onclick=()=>pick(k));pick(start);return pick
}
function getRange(id,name,min,max,value,unit=''){return `<label class="ranger"><span>${name}</span><input id="${id}" aria-label="${name}" type="range" min="${min}" max="${max}" value="${value}"><output>${value}${unit}</output></label>`}
function range(id,cb,unit=''){const r=$('#'+id);r.oninput=()=>{r.nextElementSibling.textContent=r.value+unit;cb(+r.value)};r.oninput()}
function intro(title,desc,media,extras='',detail=''){layout(title,desc,media,extras,detail);$('section').classList.add('teaching')}
function movie(fn,{speed=1,run=motion}={}){
 let time=0,last=0,token,paused=!run
 function render(t){if(!paused&&last)time+=Math.max(0,Math.min(130,t-last))*speed/1000;last=t;fn(time);if(!paused)token=requestAnimationFrame(render)}
 function tick(){cancelAnimationFrame(token);last=0;render(performance.now())}
 function play(b){paused=!b;tick();if($('#playTime'))$('#playTime').textContent=paused?'Abspielen':'Pause'}
 if($('#playTime'))$('#playTime').onclick=()=>play(paused)
 if($('#slower'))$('#slower').onclick=()=>{speed=speed===1?.22:1;$('#slower').setAttribute('aria-pressed',speed!==1);$('#slower').textContent=speed===1?'Zeitlupe':'Normales Tempo'}
 if($('#replay'))$('#replay').onclick=()=>{time=0;play(true)}
 play(run)
 return {stop(){cancelAnimationFrame(token)},go:play,set(t){time=t;tick()},get t(){return time},tick}
}
const player=(slow=true)=>`<div class="toolbar"><button id="playTime">Pause</button>${slow?'<button id="slower">Zeitlupe</button>':''}<button id="replay" aria-label="Neu starten" title="Neu starten">${ico('repeat',17)}</button></div>`
function agenda(){
 stage.innerHTML=`<section class="agenda"><div><div class="eyebrow">Präsentation · ${topics.length} Folien</div><h2>Gliederung</h2></div><div class="agendaGrid">${routes.map(([i,title,detail],n)=>{let r=slides.filter(j=>j>=i&&j<(routes[n+1]?.[0]||topics.length));return `<button data-index="${r[0]}"><strong>${pad(n+1)}</strong><div><h3>${title}</h3><p>${detail}</p></div><small>${pad(ordinal(r[0]))}${r.length>1?'–'+pad(ordinal(r.at(-1))):''}</small></button>`}).join('')}</div><p class="cap">Kapitel auswählen oder mit den Pfeiltasten weiterblättern. N öffnet den Sprechtext.</p></section>`
}
