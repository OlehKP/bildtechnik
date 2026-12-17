function drawPrograms(cv,v,index){
 let w=cv.width,h=cv.height,c=cv.getContext('2d')
 const fill=(x,y,W,H,color)=>{c.fillStyle=color;c.fillRect(x,y,W,H)}
 const rect=(x,y,W,H,b,color)=>{c.beginPath();c.roundRect(x,y,W,H,b);c.fillStyle=color;c.fill()}
 const put=(text,x,y,size,color='#e7eaff',bold=550,font='Arial',max=w)=>{c.fillStyle=color;c.font=bold+' '+size+'px '+font;c.fillText(text,x,y,max)}
 const dot=(x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill()}
 if(v.hz24){
   const hz=index?v.hz24:60,offset=Math.floor((v.scroll24||0)*hz)/hz*950
   fill(0,0,w,h,'#101728')
   const code=['.card {','  display: grid;','  gap: 1rem;','  padding: 2rem;','  color: #b6a4ff;','}','.card:hover {','  opacity: 0.8;','}']
   for(let j=0;j<10;j++){
     let n=j+Math.floor(offset/78),y=158+j*78-offset%78
     put(String(n%999+1),31,y,44,'#8596b2',500,'Consolas')
     put(code[n%9],159,y,55,['#dabaff','#99e4ff','#72efc9'][n%3],550,'Consolas')
   }
   fill(0,0,w,88,'#282f49');put('style.css',48,60,44);put(hz+' Hz',w-238,62,54,index?'#89ebca':'#d9baff',700)
   return
 }
 if(v.panels){
   const type=v.panels[index],side=!!v.side
   fill(0,0,w,h,'#101524')
   const picture=v.motif
   if(picture?.naturalWidth){
     const sx=picture.naturalWidth,sy=picture.naturalHeight
     const z=Math.max(w/sx,h/sy)
     c.save()
     const look=side?['contrast(.68) saturate(.55) brightness(1.13)','contrast(.97) saturate(.96)','contrast(.88) saturate(.83) brightness(1.12)','contrast(1.12) saturate(1.03)']:['contrast(.94) saturate(.86)','contrast(1)','contrast(1.12)','contrast(1.15) saturate(1.04)']
     c.filter=look[type]
     c.drawImage(picture,(w-sx*z)/2,(h-sy*z)/2,sx*z,sy*z)
     c.restore()
   }
   if(side&&type===0){
     const grad=c.createLinearGradient(0,0,0,h)
     grad.addColorStop(0,'#2a244653');grad.addColorStop(1,'#ffecb953')
     fill(0,0,w,h,grad)
   }
   fill(0,h-127,w,127,(side?['#525667','#222436','#292536','#000000']:['#202438','#171929','#090a12','#000000'])[type])
   put(['TN','IPS','VA','OLED'][type],48,h-35,74,'#ffffff',720)
   for(let j=0;j<7;j++){
     const gray=Math.min(250,[35,41,52,72,108,159,230][j]+(side?[58,7,32,0][type]:[9,3,-8,-14][type]))
     fill(w-692+j*92,h-94,90,62,'rgb('+gray+','+gray+','+gray+')')
   }
   return
 }
 if(index===2){
   fill(0,0,w,h,'#0e1624');fill(0,0,w,91,'#232e44')
   ;['#fa8d94','#ffd38d','#84debb'].forEach((col,j)=>dot(40+j*36,45,11,col))
   put('Terminal   /   Tests',171,62,47)
   const line=(s,y,color)=>put(s,65,y,59,color,560,'Consolas')
   line('› npm test',198,'#d7c6ff')
   if(v.typing)line('Tests laufen …',341,'#ffce87')
   else{
     line('✓  Layout',315,'#83ebce')
     line('✓  Button',403,'#83ebce')
     rect(64,455,62,62,10,v.color)
     put(v.color,162,507,55,'#c7daff',550,'Consolas')
     fill(65,565,1145,3,'#334059')
     line('2 Tests bestanden',659,'#83ebce')
   }
   return
 }
 const lines=['.button {','  color: #fff;','  background: '+v.typed+';','  border-radius: 16px;','  padding: 14px 28px;','}','.button:hover {','  opacity: 0.9;','}','','.page {','  display: grid;','  gap: 20px;','  margin: auto;','  width: 90%;','  min-height: 100vh;','  place-items: center;','}','','.title {','  font-weight: 700;','  font-size: 32px;','}','.logo {','  display: flex;','  padding: 12px;','}']
 function win(n,x,y,W,H){
 c.save();c.translate(x,y)
 let browser=n===1,editor=n===0,light=browser
 c.shadowColor='#080a2780';c.shadowBlur=36;rect(0,0,W,H,17,light?'#f4f4ff':'#121828');c.shadowBlur=0
 c.beginPath();c.roundRect(0,0,W,H,17);c.clip()
 fill(0,0,W,76,light?'#dadff0':'#262e48')
 ;['#fa8d94','#ffd38d','#84debb'].forEach((col,j)=>dot(31+j*31,38,10,col))
 put(['style.css    /    VS Code','localhost:3000'][n],145,51,35,light?'#35375b':'#edf0ff')
 if(editor){
 fill(0,76,70,H,'#192139')
 for(let j=0;j<5;j++)put(['▤','⌕','⑃','▷','▧'][j],17,146+j*84,39,'#9baccb')
 let font=v.compare?[48,36,24][v.res]:Math.min(57,(W-148)/14.3),step=font*1.38
 lines.forEach((l,i)=>{
 let y=107+font+i*step
 if(i===2){fill(73,y-font, W,step,'#263554');fill(71,y-font,6,step,'#52d6ca')}
 put(i+1,84,y,font*.66,'#8293bc',500,'Consolas')
 if(l.includes(':')){
 let [a,b]=l.split(':'),x=143
 put(a+':',x,y,font,'#99deff',500,'Consolas')
 let dx=c.measureText(a+':').width
 put(b,x+dx,y,font,i===2?'#ffcd82':'#95efc2',600,'Consolas')
 if(i===2&&v.typing)fill(x+dx+c.measureText(b).width-3,y-font*.78,4,font,'white')
 }else put(l,143,y,font,'#d7adff',550,'Consolas')
 })
 fill(0,H-39,W,39,'#4344a0');put(' main      ✓  0 Fehler',18,H-11,25);put('CSS',W-76,H-11,25)
 }else if(browser){
 let mid=W/2,cy=H*.49
 fill(0,76,W,H-76,'#f3f4ff')
 dot(W*.86,H*.85,W*.21,'#e1e2fb');dot(W*.13,H*.29,W*.13,'#e6e9ff')
 c.textAlign='center'
 put('WEBSTUDIO',mid,cy-80,30,'#706c9a',760)
 put('Hallo, Welt!',mid,cy+24,Math.min(95,W*.126),'#181633',750)
 rect(mid-216,cy+81,432,134,30,v.color)
 put('Los geht’s',mid,cy+166,54,'#ffffff',720)
 }
 c.restore()
 }
 fill(0,0,w,h,'#232958')
 if(v.compare||v.ergonomic){drawWorkspace7(cv,v,index)}else if(v.pivot&&index){win(0,0,0,w,h)}
 else if(v.n===1){win(0,0,0,w,h);win(1,580,164,674,533)}
 else win(index,0,0,w,h)
 if(v.sun){
 c.save();c.transform(1,-.18,.25,1,0,0)
 c.filter=v.matt?'blur(56px)':'none';for(let j=0;j<2;j++)for(let k=0;k<2;k++)fill(370+353*j,97+355*k,331,330,v.matt?'#fffbd132':'#fffbeaba');c.restore()
 }
}
// The physical line height stays fixed. The demo adapts desktop scaling to the panel.
function room7(size,portrait=false){
 const scale=size/27,w=(portrait?720:1280)*scale,h=(portrait?1280:720)*scale
 return {w,h,lines:Math.floor((h-94)/60),items:Math.floor((h-186)/97)}
}
function drawWorkspace7(cv,v,index){
 let vertical=!!(v.pivot&&index),{w,h,lines,items}=room7(v.size,vertical)
 const preview=index&&!v.ergonomic,layer=document.createElement('canvas')
 const density=v.compare?[.22,.47,1][v.res]:1
 layer.width=Math.round(cv.width*density);layer.height=Math.round(cv.height*density)
 let c=layer.getContext('2d')
 c.scale(layer.width/w,layer.height/h)
 const area=(x,y,a,b,col,r=0)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,a,b,r);c.fill()}
 const txt=(str,x,y,f,col,face='Consolas',weight=550)=>{c.fillStyle=col;c.font=weight+' '+f+'px '+face;c.fillText(str,x,y)}
 const mt='#74e4c9',lav='#caadff',light='#e8f1ff',orange='#ffc087'
 area(0,0,w,h,preview?'#f4f6ff':'#10182b')
 area(0,0,w,64,preview?'#dce4f7':'#243049')
 ;['#fb8489','#ffd471',mt].forEach((col,i)=>area(18+29*i,24,17,17,col,9))
 txt(preview?'localhost:3000':'style.css',126,45,34,preview?'#313757':light)
 if(!preview){
 const file=['.page {','  margin: 0;','  padding: 2rem;','  color: #fff;','}','.title {','  font-size: 3rem;','  line-height: 1;','  margin: 0;','}','.tasks {','  display: grid;','  gap: 16px;','  padding: 0;','}','.card {','  display: flex;','  padding: 16px;','  color: #102030;','  border: none;','}','.btn {','  margin: auto;','  color: #fff;','}']
 area(0,64,78,h-64,'#152037')
 if(index&&v.ergonomic&&v.edited)file[17]="  padding: 24px;"
 let start=index&&v.ergonomic&&v.writing&&!vertical?9:0
 for(let k=0;k<lines;k++){
 let j=start+k,y=64+60*k
 const current=v.ergonomic?(j===17):(j===3)
 if(current){area(0,y,w,60,'#253959');area(0,y,6,60,mt)}
 if(vertical&&j>=10)area(0,y,6,60,mt)
 let str=v.ergonomic&&index&&j===17&&v.writing?v.entry:file[j]||''
 txt(j+1,19,y+40,30,vertical&&j>=10?mt:'#91a3c4')
 let x=99
 for(let token of str.split(/([{};:]|#[a-f0-9]+|[0-9]+(?:px|rem)?)/g)){
 if(!token)continue
 let color=/^[#.]/.test(token)?(token[0]==='.'?lav:orange):/^\d/.test(token)?orange:/^[{};:]$/.test(token)?light:'#8dd7ff'
 txt(token,x,y+44,46,color);x+=c.measureText(token).width
 }
 if(v.ergonomic&&index&&j===17&&v.writing)area(x+3,y+6,4,48,mt)
 }
 area(0,h-30,w,30,'#413e8e')
 txt('CSS    '+(start+1)+'–'+(start+lines),22,h-8,23,light)
 if(v.ergonomic)txt(lines+' Zeilen',w-167,h-8,23,light)
 }else{
 txt('Projektübersicht',42,145,55,'#1b2143','Arial',720)
 area(w-258,89,220,70,'#524ad2',18);txt('+ Aufgabe',w-233,137,35,'white','Arial',650)
 let tasks=['Layout entwerfen','Navigation testen','Formular prüfen','API verbinden','Fehler beheben','Code prüfen','Seite ausliefern','Feedback sammeln']
 for(let j=0;j<items;j++){
 let y=j*97+181
 area(34,y,w-68,83,'#ffffff',17);area(60,y+22,39,39,j<2?'#15886b':'#d7dcf7',10)
 if(j<2)txt('✓',64,y+54,37,'white','Arial')
 txt(tasks[j],129,y+56,41,'#282c51','Arial',600)
 area(w-248,y+13,190,57,j<2?'#ccf5ec':'#ede7ff',25);txt(j<2?'Erledigt':'Offen',w-211,y+52,30,j<2?'#0c6249':'#5033aa','Arial',600)
 }
 }
 let out=cv.getContext('2d')
 out.imageSmoothingEnabled=false;out.drawImage(layer,0,0,cv.width,cv.height)
}
function magnify7(cv,r,size){
 const source=document.createElement('canvas'),p=ppiVal(r,size)
 source.width=Math.round(72*p/109);source.height=Math.round(20*p/109)
 const c=source.getContext('2d');c.fillStyle='#10182b';c.fillRect(0,0,source.width,source.height)
 c.scale(source.width/72,source.height/20)
 c.font='600 15px Consolas';c.fillStyle='#caadff';c.fillText('.page',4,14);c.fillStyle='#e8f1ff';c.fillText('{',56,14)
 let out=cv.getContext('2d');out.imageSmoothingEnabled=false
 out.drawImage(source,0,0,cv.width,cv.height)
}
function glyphCompare(host,r,size){
 const p=ppiVal(r,size)
 magnify7(host.querySelector('canvas'),r,size)
 host.querySelector('b').textContent=p+' PPI'
 host.querySelector('small').textContent=deals[r][2]+' × '+deals[r][3]+' · '+size+'″'
}

function flatStation(h){
 let host=h,opt
 const display=()=>{host.querySelector('.screens6')?.remove()
 let div=document.createElement('div');div.className='screens6'
 host.querySelector('.caseStill8')?.remove()
 if(opt.inspect){
 const pic=document.createElement('img');pic.className='caseStill8';pic.src=img[opt.gpu?'caseGPU8':'caseCPU8']||still(1)
 pic.alt=opt.gpu?'Im PCIe-Steckplatz montierte Grafikkarte':'Prozessor mit integrierter Grafik'
 host.append(pic);return
 }
 for(let i=0;i<opt.n;i++){
   let c=document.createElement('canvas'),vert=opt.pivot&&i;c.width=vert?720:1280;c.height=vert?1280:720;drawPrograms(c,opt,i)
   c.style.width=(vert?25:opt.n===1?78:opt.n===3?31:opt.compare?48*opt.size/32:48)+'%'
   if(i&&opt.ergonomic){c.onclick=opt.flip;c.style.cursor='pointer'}
   const angle=opt.panels?(opt.side?-34:0):opt.n===3?[18,0,-18][i]:i?-opt.turn:0
   c.style.transform='perspective(800px) rotateY('+angle+'deg) rotateX('+opt.tilt+'deg) translateY('+(-opt.level*16)+'px)';div.append(c)
 }
 host.append(div)}
 return {flat:true,mount(node){host=node},set(o){opt=o;display()},reset:display,dispose(){}}
}

let startAtGraphics8=new URLSearchParams(location.search).get('demo')==='grafik'&&[20,21].includes(parseInt(location.hash.slice(1)))
let station6,officeCount=10,devColor='#3264ee'
function loseStation(){station6?.dispose();station6=null}
const button6=(id,text)=>`<button type="button" id="${id}">${text}</button>`
const zoomSample=`<div class="glyph6"><canvas width="270" height="84" aria-label="Vergrößerte Schriftprobe"></canvas><div><b></b><small></small></div></div>`
const priceNote='Geizhals DE · 15.12.2026 · inkl. MwSt., ohne Versand und Montage'
const name6=['Was braucht <em>FALKE?</em>','Unsere <em>Empfehlung</em> für FALKE','Was kostet ein <em>Arbeitsplatz?</em>','Was lohnt sich für <em>FALKE?</em>']
const copy6=[
 'In unserem Beispiel stattet FALKE zehn Plätze für Softwareentwicklung und Wartung aus. Das Team liest Tickets, ändert Code und testet im Browser.',
 'Zwei verstellbare 27-Zoll-Monitore mit QHD und IPS pro Person. Die vorhandenen PCs bleiben im Einsatz.',
 'Beispiel mit dem Dell P2725D. Die PCs haben passende Ausgänge und Kabel.',
 'Wir vergleichen die Kosten für Monitore und Grafik. Die vorhandenen PCs bleiben bei allen drei Varianten im Einsatz.'
]
const tabNames=['Monitore','Größe & Auflösung','Ergonomie','Paneltyp','Grafik','Bildfrequenz','Anschlüsse']
const criteria24=[
 ['Wie viele Fenster müssen sichtbar sein?','Ein Monitor spart Platz. Zwei zeigen Editor und Browser nebeneinander. Auf einem dritten bleiben die Tests sichtbar.'],
 ['Wie gut lässt sich Code lesen?','Bei gleicher Größe macht eine höhere Auflösung die Schrift feiner. Wie viele Zeilen zu sehen sind, hängt auch von der Skalierung ab.'],
 ['Passt der Bildschirm zum Arbeitsplatz?','Höhe und Neigung bestimmen die Blickrichtung. Hochformat zeigt mehr Zeilen, eine matte Oberfläche mindert Spiegelungen.'],
 ['Was zählt beim zweiten Bildschirm?','Wer seitlich auf das Bild schaut, bemerkt Unterschiede bei Farben und Kontrast. Für Code ist Farbtreue weniger wichtig als für Design.'],
 ['Welche Aufgaben übernimmt die GPU?','Editor und Browser stellen andere Anforderungen als 3D-Modelle oder aufwendige Videoprojekte.'],
 ['Wie flüssig bewegt sich Text?','Die Bildfrequenz gibt an, wie oft der Monitor sein Bild pro Sekunde erneuert. Auch der PC muss die Bilder rechtzeitig liefern.'],
 ['Welche Ausgänge hat der PC?','Zahl und Leistung der Ausgänge bestimmen, welche Auflösung und Bildfrequenz gleichzeitig möglich sind.']
]
const pinNames=['2 Monitore','27″ · QHD','Höhe & Pivot','IPS · matt','iGPU','100 Hz','HDMI + DP']
const reasons24=[
 ['Code und Vorschau nebeneinander','Links ändern wir den Code, rechts prüfen wir das Ergebnis. Für gelegentliche Tests lohnt sich ein dritter Monitor an jedem Platz kaum.'],
 ['2.560 × 1.440 Pixel auf 27 Zoll','Mit rund 109 Pixeln pro Zoll bleibt die Schrift fein. Bei gleicher Skalierung bietet QHD mehr Platz für lange Codezeilen als Full HD.'],
 ['An die Person anpassbar','Höhe und Neigung lassen sich an die Sitzposition anpassen. Im Hochformat zeigt der zweite Monitor längere Abschnitte einer Datei.'],
 ['Gut lesbar von der Seite','IPS hält Farben auch auf dem seitlichen Bildschirm stabil. Eine matte Oberfläche reduziert Spiegelungen am Fenster.'],
 ['Die Grafik im Prozessor reicht aus','Editor, Browser und Fehlersuche brauchen hier keine aufwendige 3D-Berechnung. Wir sparen die Kosten für eine zusätzliche Grafikkarte.'],
 ['Flüssiger durch lange Dateien','Bei 100 Hz kann sich das Bild alle 10 ms erneuern. Beim Scrollen sehen wir kleinere Bewegungsschritte als bei 60 Hz.'],
 ['Zwei unabhängige Bildausgänge','Ein Monitor nutzt HDMI, der andere DisplayPort. Vor dem Kauf prüfen wir, ob der PC beide gleichzeitig mit QHD und 100 Hz ansteuern kann.']
]
const priceLink6=i=>`<a href="${shopURLs[i]}" target="_blank" rel="noopener">${i===3?extraCard24[0]:deals[i][0]}</a>`
function popup6(title,html){
 menu='dev';dlg.innerHTML=btn('close','close','Schließen',false)+'<h2>'+title+'</h2>'+html;dlg.showModal();dlg.scrollTop=0;$('#close').onclick=()=>dlg.close()
}
function devPage(){
 const step=page-19
 let disposed=false,timer,focusId=-1,tab=-1,sceneFull=false
 const origin=[
 [-.045,.17,1.015,.29,1.77],[-.235,.255,.95,.46,1.52],[.10,.215,1,.47,1.53],[.01,.115,1.015,.31,1.94]
 ][step]
 const camera6=(a=origin)=>{let [angle,el,zoom,x,y]=a;return {angle,el,zoom,x,y}}
 const config={n:2,res:1,size:27,pivot:false,turn:12,tilt:3,level:.12,gpu:false,matt:true,sun:false,color:devColor,typed:devColor,typing:false,compare:false,motion,...camera6()}
 const html=`<div class="box6"><div id="work6" class="viewer3d"></div></div><div class="tools6"><span id="guide6">Ziehen zum Drehen · Mausrad zum Zoomen</span>${button6('fullDesk','Vergrößern')}${button6('home6','Ansicht zurücksetzen')}</div><div id="extra6"></div>`
 intro(name6[step],copy6[step],html,'<div id="options6"></div>')
 const host=$('#work6'),options=$('#options6'),below=$('#extra6'),label=$('#guide6')
 label.hidden=true;if(step===0)stage.classList.add('requirements23')
 try{station6??=window.makeStation(host,drawPrograms)}catch{station6=flatStation(host)}
 station6.mount(host)
 if(station6.flat){label.textContent='Bildschirmansicht · 3D benötigt WebGL 2';$('#home6').hidden=true}
 function apply(keep=false){station6.set(config,keep)}
 function changeCam(a){Object.assign(config,camera6(a));apply()}
 function caption(title,text){info(title,text)}
 let rig24
 function desk24(){
   if(!rig24)return
   rig24.dispose();rig24=null;host.replaceChildren()
   try{station6=window.makeStation(host,drawPrograms)}catch{station6=flatStation(host)}
   station6.mount(host);$('#home6').hidden=!!station6.flat
 }
 function graphics24(i,detail=false){
   rig24?.dispose();loseStation();host.replaceChildren()
   $('#home6').hidden=false
   below.innerHTML=choose('gpuView24',['Übersicht',['iGPU zeigen','PCIe-Karte'][i],'Anschlüsse'])+'<small>'+['iGPU im Prozessor · CPU-Kühler ausgeblendet','Grafikkarte im PCIe-Steckplatz'][i]+'</small>'
   const report=k=>{$$('#gpuView24 button').forEach((el,j)=>el.setAttribute('aria-pressed',j===k))}
   try{rig24=window.rigViewer(9+i,host,report)}
   catch{
     rig24={dispose(){},show(k){report(k);host.innerHTML=`<button class="rigStill"><img class="flat" alt="${['iGPU','dGPU'][i]}" src="${still(9+i,k||-1)}"></button>`;host.firstChild.onclick=()=>rig24.show(k?0:1)}}
   }
   choices('gpuView24',k=>rig24.show(k),detail?1:0)
 }
 function rate24(hz){
   config.hz24=hz;config.turn=3;changeCam([0,.075,1.26,0,2.1])
   below.innerHTML=`<div class="bill6">60 Hz · 16,7 ms <b>${hz} Hz · ${(1000/hz).toLocaleString('de-DE',{maximumFractionDigits:1})} ms</b></div><small>Bildabstand beim Scrollen · Simulation in 10-facher Zeitlupe</small>`+button6('pause24',motion?'Pause':'Abspielen')
   let run=motion,clock=0,prev=performance.now()
   function tick(){
     if(disposed||tab!==5||!run)return
     let t=performance.now();clock+=Math.min(150,t-prev);prev=t;config.scroll24=clock/10000;apply(true)
     timer=setTimeout(tick,36)
   }
   $('#pause24').onclick=e=>{clearTimeout(timer);run=!run;prev=performance.now();e.currentTarget.textContent=run?'Pause':'Abspielen';tick()}
   clearTimeout(timer);tick()
 }
 function ports24(){
   config.turn=0
   if(station6.flat){apply();below.innerHTML='<b>PC → HDMI / DisplayPort → Monitor</b>';return}
   changeCam([Math.PI+.08,.035,2.87,4.05,1.63])
   below.innerHTML='<small>Rückseite eines Beispielmonitors mit DisplayPort und HDMI</small>'
 }
 function clearFocus(){
 config.inspect=false;host.querySelector('.guide8')?.remove()
 if(!station6.flat)label.textContent='Ziehen zum Drehen · Mausrad zum Zoomen'
 $$('.spot6').forEach(e=>e.remove());$$('.pinList button,#items6 button').forEach(el=>el.setAttribute('aria-pressed',false))
 }
 function toggleFull(){
 sceneFull=!sceneFull;stage.classList.toggle('filled6',sceneFull)
 $('#fullDesk').textContent=sceneFull?'Verkleinern':'Vergrößern'
 stage.scrollTop=0;if(rig24)return;if(step!==2||config.inspect){apply();return}changeCam(sceneFull?[0,.12,1.14,.02,1.76]:origin)
 }
 function escape(e){if(e.key==='Escape'&&sceneFull&&!dlg.open)toggleFull()}
 document.addEventListener('keydown',escape)
 $('#fullDesk').onclick=toggleFull
 $('#home6').onclick=()=>{if(rig24)rig24.show(0);else if(step===2)costItem(-1);else station6.reset()}
 cleanup=()=>{disposed=true;rig24?.dispose();clearTimeout(timer);document.removeEventListener('keydown',escape)}
 function showChassis8(discrete,closed=false){
 config.inspect=!closed
 config.gpu=discrete
 host.querySelector('.guide8')?.remove()
 if(!closed){
 host.insertAdjacentHTML('beforeend',`<div class="guide8 ${discrete?'discrete8':''}"><svg viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true"><path/><circle r="8"/></svg><div>${discrete?'PCIe-Grafikkarte':'Prozessor im Schnitt'}</div><p>${discrete?'Eigene GPU und VRAM':'iGPU im Prozessor'}</p></div>`)
 }
 if(station6.flat)label.textContent='Modellansicht · Drehen benötigt WebGL 2'
 if(!station6.flat)label.textContent=closed?'Ziehen zum Drehen · Mausrad zum Zoomen':'PC und Detail getrennt drehen'
 changeCam(closed?origin:[discrete?-.82:-.75,discrete?-.105:.092,2.38,6.75,1.48])
 }

 if(step===0){
 options.innerHTML=choose('need6',tabNames)+'<div id="tune6"></div>'
 const tune=$('#tune6')
 function goTab(i){
 clearTimeout(timer);desk24();tab=i;config.hz24=0;config.scroll24=0
 caption(...criteria24[i]);host.removeAttribute('aria-label')
 config.panels=null;config.side=false
 host.querySelector('.guide8')?.remove();$('#case8')?.remove();config.inspect=false
 if(!station6.flat)label.textContent='Ziehen zum Drehen · Mausrad zum Zoomen'
 Object.assign(config,{n:2,res:1,size:27,pivot:false,turn:12,tilt:3,level:.12,gpu:false,sun:false,matt:true,compare:i===1,ergonomic:false,writing:false,flip:null,typing:false,typed:devColor,color:devColor},camera6())
 below.innerHTML='';tune.innerHTML=''
 if(i===0){
 tune.innerHTML=choose('dual6',['1 Monitor','2 Monitore','3 Monitore'])
 below.innerHTML=`<div class="live6"><label><span>background:</span> <input type="text" id="hex6" aria-label="CSS-Farbe als Hexwert" spellcheck="false" maxlength="7" value="${devColor}">;</label><input id="palette6" aria-label="Farbe wählen" type="color" value="${devColor}">${button6('type6','Code ändern')}</div><small id="liveText" aria-live="polite"></small>`
 const hex=$('#hex6'),palette=$('#palette6')
 function input6(s,typing=false){
 config.typed=s;config.typing=typing;hex.value=s
 let ok=/^#[0-9a-f]{6}$/i.test(s)
 if(ok){devColor=s;config.color=s;palette.value=s}
 $('#liveText').textContent=typing||ok?'':'Ungültiger Farbwert · Beispiel #3264ee'
 hex.setAttribute('aria-invalid',!ok&&!typing);apply(true)
 }
 hex.oninput=()=>{clearTimeout(timer);input6(hex.value)}
 palette.oninput=()=>{clearTimeout(timer);input6(palette.value)}
 $('#type6').onclick=()=>{
 clearTimeout(timer)
 let end=devColor.toLowerCase()==='#9333ea'?'#087d69':devColor.toLowerCase()==='#087d69'?'#3264ee':'#9333ea'
 let queue=[...Array.from({length:6},(_,j)=>devColor.slice(0,6-j)),...Array.from({length:6},(_,j)=>end.slice(0,2+j))]
 const tick=()=>{if(disposed||tab!==0)return;input6(queue.shift(),!!queue.length);if(queue.length)timer=setTimeout(tick,105)}
 if(motion)tick();else input6(end)
 }
 choices('dual6',a=>{
   config.n=a+1
   host.setAttribute('aria-label',['Editor und Browser auf einem Monitor','Editor und Browser auf zwei Monitoren','Editor, Browser und Testausgabe auf drei Monitoren'][a])
   changeCam([[-.17,.18,1.29,0,1.9],origin,[0,.145,.868,0,1.66]][a])
 },1)
 }
 if(i===1){
 tune.innerHTML=choose('inch6',['24″','27″','32″'])+choose('resolution6',['Full HD','QHD','4K'])
 below.innerHTML=zoomSample+`<small class="scale7">Schriftlupe · Pixel zur Veranschaulichung vergrößert</small>`
 below.querySelector('.glyph6').insertAdjacentHTML('beforeend',button6('compare7','Alle drei vergleichen'))
 function sharp(){
 const {lines,items}=room7(config.size)
 glyphCompare(below,config.res,config.size)
 $('#info h3').textContent=lines+' Codezeilen · '+items+' Aufgaben'
 changeCam([0,.09,.925,.57,2.13])}
 $('#compare7').onclick=()=>{
 popup6('Wie scharf ist die Schrift?',`<p>Dieselbe Textstelle auf ${config.size} Zoll bei gleicher Schriftgröße. Die Lupe zeigt die Pixel vergrößert.</p><div id="matrix7">${deals.map(([n,d],r)=>`<div><b>${d}</b><canvas width="540" height="150" aria-label="Schriftprobe ${d}"></canvas><span>${ppiVal(r,config.size)} PPI</span></div>`).join('')}</div><p>Bei fester Auflösung und unveränderter Skalierung zeigt ein größerer Monitor dieselbe Anzahl an Zeilen. Die Zeichen erscheinen dann größer.</p>`)
 $$('#matrix7 canvas').forEach((el,r)=>magnify7(el,r,config.size))
 }
 choices('inch6',j=>{config.size=[24,27,32][j];sharp()},1);choices('resolution6',j=>{config.res=j;sharp()},1)
 }
 if(i===2){
 config.ergonomic=true;config.turn=3
 tune.innerHTML=`<div class="choice direction7">${button6('horizontal7','Querformat')}${button6('pivot6','Hochformat · 90°')}</div><div class="sliders6">${getRange('lift6','Höhe',0,15,4,' cm')}${getRange('tilt6','Neigung',-5,21,3,'°')}</div>`
 below.innerHTML=`<div id="rows7" aria-live="polite"></div><div class="buttons6">${button6('write7','Code schreiben')}${button6('sun6','Sonnenlicht')}${choose('coat6',['Matt','Glänzend'])}</div>`
 const n=room7(27).lines,m=room7(27,true).lines
 function posture(){
 const tall=config.pivot
 $('#horizontal7').setAttribute('aria-pressed',!tall);$('#pivot6').setAttribute('aria-pressed',tall)
 $('#rows7').innerHTML=`<span>Links · ${n} Zeilen</span><b>Rechts · ${tall?m:n} Zeilen</b>${tall?'<strong>+'+(m-n)+' Zeilen</strong>':''}`
 changeCam(tall?[.035,.09,.968,-.48,2.99+config.level*.69]:[.028,.105,1.235,0,2.06+config.level*.72])
 }
 function setPivot7(vertical){
 clearTimeout(timer);config.writing=false;config.pivot=vertical;posture()
 }
 $('#pivot6').onclick=()=>setPivot7(true);$('#horizontal7').onclick=()=>setPivot7(false)
 config.flip=()=>setPivot7(!config.pivot)
 $('#write7').onclick=()=>{
 clearTimeout(timer)
 config.edited=!config.edited;let line=config.edited?'  padding: 24px;':'  padding: 16px;',j=0;config.writing=true
 function write7(){
 if(tab!==2||disposed)return
 config.entry=line.slice(0,j);apply(true)
 if(j++<line.length)timer=setTimeout(write7,88)
 else timer=setTimeout(()=>{if(!disposed&&tab===2){config.writing=false;apply(true)}},2100)
 }
 if(!motion)j=line.length
 write7()
 }
 ;[['lift6','level',.064,' cm'],['tilt6','tilt',1,'°']].forEach(([id,k,f,u])=>range(id,a=>{config[k]=a*f;posture()},u))
 $('#sun6').onclick=e=>{config.sun=!config.sun;e.currentTarget.setAttribute('aria-pressed',config.sun);posture()}
 choices('coat6',j=>{config.matt=!j;posture()})
 }

 if(i===3){
 const kinds=['TN','IPS','VA','OLED']
 const traits=['Kurze Reaktionszeit, enger Blickwinkel','Stabile Farben auch von der Seite','Hoher Kontrast, seitlich hellere Schatten','Tiefes Schwarz, Einbrennrisiko bei festen Bildinhalten']
 config.panels=[1,2];config.turn=0
 const photo23=new Image()
 config.motif=photo23
 photo23.onload=()=>{if(!disposed&&tab===3&&config.motif===photo23)apply(true)}
 photo23.src=photo
 tune.innerHTML=['Links','Rechts'].map((name,k)=>'<div class="panelRow23"><b>'+name+'</b>'+choose('panel23'+k,kinds)+'</div>').join('')
 below.innerHTML='<div class="panelFacts23" aria-live="polite"></div>'+choose('angle6',['Frontal','Seitlich'])+'<small>Simulation · Die Darstellung variiert je nach Modell.</small>'
 function showPanels(){
   below.querySelector('.panelFacts23').innerHTML=config.panels.map(j=>'<div><b>'+kinds[j]+'</b>'+traits[j]+'</div>').join('')
   changeCam([0,.076,1.278,0,2.1])
 }
 for(let k=0;k<2;k++){
   const row=$('#panel23'+k)
   row.setAttribute('role','group');row.setAttribute('aria-label',k?'Panel rechts':'Panel links')
   choices(row.id,j=>{config.panels[k]=j;showPanels()},config.panels[k])
 }
 choices('angle6',j=>{config.side=!!j;showPanels()})
 }
 if(i===4){
 tune.innerHTML=choose('gpu6',['iGPU','dGPU'])
 choices('gpu6',j=>{
   caption(['Integrierte Grafik','Separate Grafikkarte'][j],['Die GPU im Prozessor nutzt den Arbeitsspeicher mit. Für Editor und Browser zählt vor allem, wie viele Displays der PC ansteuern kann.','Eine eigene Karte mit Grafikspeicher beschleunigt zum Beispiel 3D-Ansichten. Sie braucht Platz, Strom und Kühlung.'][j])
   graphics24(j)
 })
 }
 if(i===5){
   tune.innerHTML=choose('rate24',['60 Hz','100 Hz','144 Hz','240 Hz'])
   choices('rate24',j=>rate24([60,100,144,240][j]),1)
 }
 if(i===6){
   tune.innerHTML=choose('ports24',['HDMI','DisplayPort','USB-C'])
   choices('ports24',j=>{
     caption(['HDMI','DisplayPort','USB-C mit Videoausgabe'][j],['Überträgt Bild und Ton. Bei zwei Monitoren muss der PC einen zweiten unabhängigen Bildausgang bieten.','Ein verbreiteter Anschluss an Arbeitsplatz-PCs. Für QHD mit hoher Bildfrequenz müssen Ausgang, Kabel und Monitor zusammenpassen.','Mit DisplayPort Alt Mode kann USB-C ein Bild übertragen. Ein passendes Notebook lässt sich je nach Ausstattung über dasselbe Kabel laden.'][j])
     if(j===2){
       config.turn=0;changeCam([0,.12,1.08,0,1.88])
       below.innerHTML='<div class="usb24">Notebook <b>⇄ USB-C ⇄</b> Monitor</div><small>Bild per DP Alt Mode · Laden per USB Power Delivery</small>'
     }else ports24()
   })
 }
 }
 const chooseNeed8=choices('need6',goTab,0)
 if(startAtGraphics8){startAtGraphics8=false;timer=setTimeout(()=>{if(!disposed&&tab===0)chooseNeed8(4)},motion?420:0)}
 }
 if(step===1){
 options.innerHTML=choose('pick24',pinNames)
 choices('pick24',i=>{
   clearTimeout(timer);desk24();tab=i;caption(...reasons24[i])
   Object.assign(config,{pivot:i===2,ergonomic:i===2,level:i===2?.52:.12,turn:i===2?3:12,compare:i===1,hz24:0,scroll24:0})
   below.innerHTML='<small class="eg24">Beispiele für Monitore · Dell P2725D und HP 527pq<br>Grafik im vorhandenen PC · Intel UHD 770</small>'
   if(i===0)changeCam([-.08,.135,1.025,.32,1.79])
   if(i===1){below.innerHTML=zoomSample;glyphCompare(below,1,27);changeCam([-.02,.11,1.09,0,2.12])}
   if(i===2)changeCam([.105,.1,.97,-.45,3.35])
   if(i===3)changeCam([.68,.125,1.1,.2,2.24])
   if(i===4)graphics24(0,true)
   if(i===5)rate24(100)
   if(i===6)ports24()
 })
 }
 function costItem(j){
 clearFocus();focusId=j
 let labels=['Zwei QHD-Monitore','Integrierte Grafik','Kabel im Bestand','Im Lieferumfang']
 let text=['Wir kalkulieren mit zwei Einzelgeräten zum angezeigten Angebotspreis. Vor der Bestellung prüfen wir Stückzahl und Versand.','Die Grafikeinheit steckt bereits im Prozessor. Für diese Aufgabe entstehen keine zusätzlichen Anschaffungskosten.','Wir haben passende DP- und HDMI-Kabel für die zwei Anschlüsse. Fehlende Kabel müssten zusätzlich kalkuliert werden.','Beide Geräte werden mit verstellbaren Standfüßen geliefert. Separate Monitorarme oder eine Dockingstation brauchen wir hier nicht.']
 if(j>=0)$$('#items6 button')[j].setAttribute('aria-pressed',true)
 caption(j<0?'Nur die Monitore werden neu gekauft':labels[j],j<0?'Standfüße sind inklusive. Wir brauchen weder eine Dockingstation noch eine zusätzliche Grafikkarte.':text[j])
 if(j===1){showChassis8(false);return}
 changeCam([[.02,.12,1.25,0,1.96],[-.42,.21,2.49,6.07,1.48],[2.92,.19,1.42,.03,1.23],[.5,.17,2,2.56,.95]][j]||origin)
 }
 if(step===2){
 options.innerHTML=`<div id="items6">${['2 × '+deals[1][0]+' à '+currency(deals[1][4]),'Intel UHD 770 · vorhanden','DP- und HDMI-Kabel · vorhanden','2 Standfüße · inklusive'].map((t,j)=>`<button><span>${t}</span><b>${currency(j?0:amount24(1))}</b></button>`).join('')}</div><div class="bill6">Pro Arbeitsplatz <b>${currency(amount24(1))}</b></div>`
 below.innerHTML=`<div class="quantity6"><div>${button6('minus6','−')}<label><input id="seats6" type="number" min="1" max="100" aria-label="Anzahl der Arbeitsplätze" value="${officeCount}"> <span id="unit6">Plätze</span></label>${button6('plus6','+')}</div><strong id="grand6" aria-live="polite"></strong></div><small>${priceNote}</small>`
 $$('#items6 button').forEach((b,j)=>b.onclick=()=>costItem(j===focusId?-1:j))
 let input=$('#seats6')
 function update(n,fix=true){
 officeCount=Math.max(1,Math.min(100,Math.round(Number(n)||1)));if(fix)input.value=officeCount
 $('#minus6').disabled=officeCount===1;$('#plus6').disabled=officeCount===100;$('#unit6').textContent=officeCount===1?'Platz':'Plätze';$('#grand6').textContent=currency(amount24(1)*officeCount)
 }
 input.oninput=()=>{if(input.value)update(input.value,false)};input.onchange=()=>update(input.value);$('#minus6').onclick=()=>update(officeCount-1);$('#plus6').onclick=()=>update(officeCount+1);update(officeCount);costItem(-1)
 }
 if(step===3){
 const specs=['1 × 21,5″ · Full HD · TN','2 × 27″ · QHD · IPS','3 × 31,5″ · 4K · QD-OLED']
 const reasons=[
 ['Wenig Platz für Code und Tests führt zu häufigen Fensterwechseln.','Nur die Neigung ist verstellbar. Seitlich wirken TN-Farben blasser.'],
 ['Code und Vorschau bleiben gleichzeitig sichtbar.','Verstellbare IPS-Monitore passen zu verschiedenen Sitzpositionen. Für Tests reicht die vorhandene Grafik.'],
 ['Drei große Geräte brauchen viel Platz.','240 Hz und eine Grafikkarte helfen beim Debuggen kaum. Feste Editorleisten können sich bei OLED einbrennen.']]
 options.innerHTML=`<div class="compare6"><div><span>Variante</span><span>Je Platz</span><span>${officeCount} ${officeCount===1?'Platz':'Plätze'}</span></div>${deals.map((d,j)=>`<button><span>${variants24[j]}<small>${j+1} × ${d[1]}</small></span><span>${currency(amount24(j))}</span><b>${currency(amount24(j)*officeCount)}</b><i style="width:${amount24(j)/amount24(2)*100}%"></i></button>`).join('')}</div>`
 function compare6(i){
 config.res=i;config.n=i+1;config.size=[21.5,27,31.5][i];config.gpu=i===2
 $$('.compare6 button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const delta=amount24(i)-amount24(1)
 $('#info').innerHTML=`<h3>${delta?currency(Math.abs(delta))+(delta<0?' weniger':' mehr')+' pro Platz':'Warum zwei Monitore?'}</h3><ul class="why24">${reasons[i].map(r=>'<li>'+r+'</li>').join('')}</ul>`
 const [,,,,p,hz,date]=deals[i]
 below.innerHTML=`<div class="bill6">${specs[i]} <b>${hz} Hz · ${i===2?'dGPU':'iGPU'}</b></div><div class="sum24">${i+1} × ${currency(p)} + ${currency(i===2?extraCard24[1]:0)} Grafik = <b>${currency(amount24(i))}</b></div><small>${priceLink6(i)} · ${date}${i===2?' + '+priceLink6(3)+' · '+extraCard24[2]:''}${i===0?' · älteres Angebot':''}</small><small>Geizhals DE · inkl. MwSt., ohne Versand und Montage${i===2?' · 240 Hz maximal je Gerät':''}</small>`
 changeCam([[-.10,.14,1.19,.25,1.89],origin,[.015,.145,.665,.61,1.67]][i])
 }
 $$('.compare6 button').forEach((b,j)=>b.onclick=()=>compare6(j));compare6(1)
 }
}
function devClose(){
 intro('Unsere Wahl für <em>FALKE</em>','Zwei matte 27-Zoll-IPS-Monitore mit QHD und 100 Hz pro Platz. Das Team kann Code und Ergebnis direkt vergleichen und die vorhandene Grafik weiterverwenden.',`<div class="box6"><div id="work6" class="viewer3d"></div></div><div class="bill6">10 Arbeitsplätze · 20 Monitore <b>${currency(amount24(1)*10)}</b></div><small>Beispiel mit Dell P2725D · ohne Versand und Montage</small>`,`<div class="toolbar"><button data-index="22">Kosten vergleichen</button>${button6('toSources6','Quellen')}<button data-index="0">Titelseite</button></div>`,parts('Wann lohnt sich ein dritter Monitor?','Vielen Dank für eure Aufmerksamkeit!<br>Oleh und Illia'))
 const h=$('#work6')
 try{station6??=window.makeStation(h,drawPrograms)}catch{station6=flatStation(h)}
 station6.mount(h);station6.set({n:2,res:1,size:27,pivot:false,turn:12,tilt:3,level:.12,gpu:false,matt:true,sun:false,color:devColor,typed:devColor,typing:false,compare:false,motion,angle:-.13,el:.21,zoom:.977,x:.45,y:1.7})
 $('#toSources6').onclick=()=>go(24)
}
function devLinks(){
 intro('Quellen und <em>Preise</em>','Oleh und Illia',`<div class="shop6" id="referenceList" aria-live="polite"></div>`,choose('refTabs',sourceGroups.map(([name])=>name))+`<div class="toolbar">${button6('sources6','Alle Quellen')}<button data-index="0">Zur Titelseite</button></div>`,parts(aiCredit,aiRole))
 $('#sources6').onclick=()=>modal('sources')
 choices('refTabs',i=>{
   const [name,ids]=sourceGroups[i]
   const prices=name==='Preise'
   const links=prices?deals.map(([,d,,,p,hz,v],n)=>`<div>${priceLink6(n)}<b>${currency(p)}</b><small>${variants24[n]} · ${d} · ${hz} Hz · ${v}</small></div>`).join('')+`<div>${priceLink6(3)}<b>${currency(extraCard24[1])}</b><small>Luxus · Grafikkarte · ${extraCard24[2]}</small></div>`:ids.map(refLink).join('')
   $('#referenceList').innerHTML=`<h3>${name}</h3>${links}`+(prices?'<p>Geizhals Deutschland · Preise pro Gerät zum angegebenen Datum, inkl. MwSt., ohne Versand und Montage.</p>':'')
 })
}
