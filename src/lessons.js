const landscape=(klass='')=>`<img draggable="false" alt="Moraine Lake mit Berggipfeln und Kanus" class="${klass}" src="${photo}">`
const desk=(inside=landscape())=>`<div class="desk"><div class="glassbox">${inside}</div><div class="neck"></div><div class="foot"></div></div>`
function basics(){
 const media=`<div class="deviceID"><div class="desk">
 <button class="body10" aria-label="Monitor erklären" title="Monitor" aria-controls="term10">
   <span class="glassbox"></span><span class="neck"></span><span class="foot"></span>
 </button>
 <div class="surface10"><button class="photo10" aria-label="Display erklären" title="Display" aria-controls="term10">${landscape()}</button></div>
 </div></div>`
 intro('<span>Display</span> oder <span>Monitor</span>?','',media)
 const device=$('.deviceID'),screen=$('.photo10'),monitor=$('.body10'),text=$('article > p')
 text.id='term10';text.setAttribute('aria-live','polite');text.setAttribute('aria-atomic','true')
 $('#info').remove()
 function explain(whole){
   device.classList.toggle('whole',whole)
   $('article h2').classList.toggle('monitor10',whole)
   screen.setAttribute('aria-pressed',!whole)
   monitor.setAttribute('aria-pressed',whole)
   text.textContent=whole
     ? 'Der Monitor ist das ganze Gerät. Er empfängt das Bildsignal vom Computer und zeigt es auf dem Display an. Zum Monitor gehören auch das Gehäuse, die Elektronik, die Anschlüsse und meist ein Standfuß.'
     : 'Das Display ist die sichtbare Bildfläche eines Monitors. Es besteht aus vielen kleinen Bildpunkten (Pixeln), die zusammen Texte, Fotos und Videos darstellen.'
 }
 screen.onclick=()=>explain(false)
 monitor.onclick=()=>explain(true)
 explain(false)
 const demo=document.createElement('div')
 demo.className='demo11'
 demo.innerHTML=`<div class="viewer3d inspect11"></div><div class="guide11"><span>Ziehen zum Drehen</span><button type="button" class="turn11"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8c-3 1-5 2.4-5 4.5 0 3 4.5 5.5 10 5.5s10-2.5 10-5.5S17.5 7 12 7m3-3-3 3 3 3"/></svg><span>Anschlüsse</span></button></div>`
 device.after(demo)
 try{
   const turn=demo.querySelector('button')
   const view=window.exploreMonitor(demo.firstChild,photo,explain,back=>{turn.lastChild.textContent=back?'Vorderseite':'Anschlüsse'})
   device.hidden=true
   turn.onclick=view.flip
   cleanup=view.dispose
 }catch(e){
   // CSS 3D for school PCs with WebGL disabled.
   demo.firstChild.remove()
   const turn=demo.querySelector('button'),model=device.firstChild
   device.classList.add('simple11','viewer3d')
   model.insertAdjacentHTML('beforeend',`<div class="wall11"></div><div class="wall11 opposite"></div><div class="rear11"><div><b>HDMI</b><b>DisplayPort</b></div><div><b>USB-C</b><b>DC IN</b></div></div>`)
   let yaw=-12,drag,skip=false
   function rotate(deg){
     yaw=deg;model.style.transform='rotateY('+yaw+'deg)'
     const back=Math.cos(deg*Math.PI/180)<0
     turn.lastChild.textContent=back?'Vorderseite':'Anschlüsse'
     if(back){explain(true);device.classList.remove('lift11')}
   }
   function pick(panel){
     if(skip)return
     explain(!panel);device.classList.toggle('lift11',panel)
     rotate(360*Math.round(yaw/360)-(panel?39:12))
   }
   screen.onclick=()=>pick(true);monitor.onclick=()=>pick(false)
   model.querySelector('.rear11').onclick=()=>{if(!skip)explain(true)}
   turn.onclick=()=>{const back=Math.cos(yaw*Math.PI/180)<0
     device.classList.remove('lift11');explain(!back)
     rotate(yaw+(back?168:192))
   }
   device.onpointerdown=e=>{
     skip=false;drag={x:e.clientX,angle:yaw}
     e.target.setPointerCapture(e.pointerId)
   }
   device.onpointermove=e=>{
     if(!drag)return
     const delta=e.clientX-drag.x
     if(Math.abs(delta)<5&&!skip)return
     skip=true;model.style.transition='none';rotate(drag.angle+delta/device.clientWidth*360)
   }
   device.onpointerup=device.onpointercancel=()=>{model.style.transition='';drag=null;setTimeout(()=>skip=false,100)}
   rotate(-12)
 }

}
function photoZoom(){
 const labels=['Foto','Raster','Ausschnitt','RGB']
 intro('Vom Foto zum <em>Pixel</em>','Ein digitales Foto besteht aus vielen Bildpunkten, den Pixeln. Jeder Pixel hat eine Farbe. Auf einem typischen LCD erzeugen drei Subpixel diese Farbe mit rotem, grünem und blauem Licht.',
 `<div id="zoomView">
   <button id="pixelLens" aria-describedby="zoomText"><canvas id="pixelCanvas" width="1600" height="900"></canvas></button>
   <div class="zoomLine"><button id="zoomBack" aria-label="Eine Stufe zurück"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="17" height="17" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>Zurück</button><span id="zoomText" aria-live="polite"></span></div>
 </div>`,choose('zoomMode',labels))
 const canvas=$('#pixelCanvas'),c=canvas.getContext('2d',{alpha:false}),lens=$('#pixelLens'),back=$('#zoomBack')
 const source=new Image(),sample=document.createElement('canvas'),sw=144,sh=81,W=1600,H=900
 sample.width=sw;sample.height=sh
 const buf=sample.getContext('2d',{willReadFrequently:true})
 let loaded=false,dead=false,token=0,mode=0,level=0,ready=0,colors,top=0,left=0,pw,ph
 let field={x:0,y:0,w:sw},overview,region,selected,saved,rgb,preview
 const clamp=(n,lo=0,hi=1)=>Math.min(hi,Math.max(lo,n)),blend=(a,b,t)=>a+(b-a)*t
 const smooth=t=>(t=clamp(t),t*t*(3-2*t))
 const asColor=arr=>'rgb('+arr.join(',')+')',hex=arr=>'#'+arr.map(k=>k.toString(16).padStart(2,'0')).join('').toUpperCase()
 function chooseRegion(x,y){
   region={x:clamp(Math.floor(x)-8,overview.x,overview.x+112),y:clamp(Math.floor(y)-4,overview.y,overview.y+63),w:16}
   select(x,y)
 }
 function chooseArea(x,y){
   overview={x:clamp(Math.round(x)-64,0,16),y:clamp(Math.round(y)-36,0,9),w:128}
   chooseRegion(x,y)
 }
 function select(x,y){
   selected={x:clamp(Math.floor(x),region.x,region.x+15),y:clamp(Math.floor(y),region.y,region.y+8)}
 }
 function readPixel(){
   const i=(selected.y*sw+selected.x)*4
   saved=Array.from(colors.slice(i,i+3));rgb=saved.slice()
 }
 chooseArea(133,64)
 function initialize(){
   if(dead||loaded||!source.naturalWidth)return
   pw=Math.min(source.naturalWidth,source.naturalHeight*16/9);ph=pw*9/16
   left=(source.naturalWidth-pw)/2;top=(source.naturalHeight-ph)/2
   buf.imageSmoothingQuality='high';buf.drawImage(source,left,top,pw,ph,0,0,sw,sh)
   colors=buf.getImageData(0,0,sw,sh).data;readPixel();loaded=true
   if(mode===3)update(saved)
   draw()
 }
 source.onload=initialize;source.src=photo
 function focus(x,y,w,h,opacity,dim){
   if(opacity<=0)return
   c.save();c.globalAlpha=opacity
   c.beginPath();c.rect(0,0,W,H);c.rect(x,y,w,h);c.fillStyle='rgba(6,5,21,'+dim+')';c.fill('evenodd')
   c.lineWidth=11;c.strokeStyle='#101027b8';c.strokeRect(x,y,w,h)
   c.lineWidth=6;c.strokeStyle='#8effef';c.strokeRect(x,y,w,h)
   c.restore()
 }
 function type(text,x,y,size,color='#fff'){
   c.font='bold '+size+'px inter,Arial,sans-serif';c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
   c.fillText(text,x,y)
 }
 function channels(x,y,size,t){
   if(!t)return
   c.save()
   c.globalAlpha=t
   c.fillStyle='#080916';c.fillRect(x+3,y+3,size-6,size-6)
   const gap=size*.025,bw=(size-4*gap)/3
   for(let i=0;i<3;i++){
     let u=x+gap+(gap+bw)*i
     c.fillStyle=asColor(rgb.map((v,j)=>i===j?v:0));c.fillRect(u,y+gap,bw,size-2*gap)
     c.fillStyle='#05051399';c.fillRect(u,y+size*.765,bw,size*.21)
     type('RGB'[i],u+bw/2,y+size*.87,size*.124)
   }
   const other=W-x-size
   c.fillStyle=asColor(rgb);c.fillRect(other,y,size,size)
   c.lineWidth=4;c.strokeStyle='#ffffffb0';c.strokeRect(other,y,size,size)
   type('=',W/2,H/2,104,'#e1ddff')
   type('3 Subpixel',x+size/2,y-78,54)
   type('1 Pixel',other+size/2,y-78,54)
   type(rgb.join(' · '),x+size/2,y+size+80,48,'#dcd7f4')
   type(hex(rgb),other+size/2,y+size+80,48)
   c.restore()
 }
 function draw(){
   if(!loaded||dead)return
   // Keep the same point in view as its rectangle grows into the next viewport.
   const a=smooth(level),b=smooth((level-1.10)/.90),d=smooth((level-2.10)/.64)
   const split=smooth((level-2.68)/.31)
   const side=448,anchor=.279
   const close={w:W/side,x:selected.x+.5-W*anchor/side,y:selected.y+.5-H/2/side}
   const [start,end,t]=level<=1?[field,overview,a]:level<=2?[overview,region,b]:[region,close,d]
   const width=start.w*Math.pow(end.w/start.w,t)
   const ratio=(start.w-width)/(start.w-end.w)
   const ox=blend(start.x,end.x,ratio),oy=blend(start.y,end.y,ratio),s=W/width
   const X=k=>(k-ox)*s,Y=k=>(k-oy)*s
   c.fillStyle='#0a0a18';c.fillRect(0,0,W,H)
   const raster=smooth((level-.15)/.74)
   if(raster<1){
     c.imageSmoothingEnabled=true
     c.drawImage(source,left,top,pw,ph,X(0),Y(0),sw*s,sh*s)
   }
   if(raster>0){
     c.globalAlpha=raster;c.imageSmoothingEnabled=false
     c.drawImage(sample,X(0),Y(0),sw*s,sh*s)
     c.beginPath()
     for(let i=Math.max(0,Math.floor(ox));i<=Math.min(sw,Math.ceil(ox+width));i++){
       c.moveTo(X(i),Y(0));c.lineTo(X(i),Y(sh))
     }
     for(let i=Math.max(0,Math.floor(oy));i<=Math.min(sh,Math.ceil(oy+H/s));i++){
       c.moveTo(X(0),Y(i));c.lineTo(X(sw),Y(i))
     }
     c.lineWidth=clamp(s*.04,1.55,9);c.strokeStyle=s>30?'rgba(5,5,18,.5)':'rgba(5,5,18,.39)';c.stroke()
     c.globalAlpha=1
   }
   const regionAlpha=smooth((level-.67)/.33)*(1-smooth((b-.75)/.25))
   focus(X(region.x),Y(region.y),16*s,9*s,regionAlpha,.18)
   const cellAlpha=smooth((level-1.76)/.24)
   if(cellAlpha){
     const x=X(selected.x),y=Y(selected.y)
     focus(x,y,s,s,cellAlpha,.24+d*.42+split*.16)
     channels(x,y,s,split)
   }
 }
 function update(value){
   rgb=value.slice()
   $$('#info .sliders input').forEach((el,i)=>{
     el.value=rgb[i];el.nextElementSibling.textContent=rgb[i]
     el.style.accentColor=['#ff5274','#42e495','#5488ff'][i]
   })
   draw()
 }
 function describe(k){
   lens.setAttribute('aria-label',['Moraine Lake. Pixelraster einblenden','Einen Ausschnitt im Raster vergrößern','Einen Pixel in seine Subpixel zerlegen','Zurück zu den 144 Pixeln'][k])
   lens.classList.toggle('zoomOut',k===3)
   back.hidden=k===0
   $('#zoomText').textContent=['Moraine Lake in Kanada · Foto von Justine Milton','128 × 72 Pixel im Bildausschnitt','16 × 9 Pixel · 144 Bildpunkte','8 Bit pro Kanal · Werte von 0 bis 255'][k]
   if(k===0)info('Ein Foto aus vielen Punkten','Klicke ins Foto. Schon bei leichter Vergrößerung siehst du ein vereinfachtes Pixelraster über dem ganzen Bild.')
   if(k===1)info('Das Pixelraster','Die kleinen Quadrate bilden zusammen die Landschaft. Klicke auf eine Stelle, um die 16 × 9 Pixel im Rahmen zu vergrößern.')
   if(k===2)info('144 Pixel im Ausschnitt','Jedes Quadrat zeigt genau eine Farbe. Klicke auf einen Pixel, um zu sehen, wie seine Farbe auf dem Display entsteht.')
   if(k===3){
     if(loaded)readPixel()
     $('#info').innerHTML=`<div class="sliders">${['Rot','Grün','Blau'].map(t=>`<label>${t}<input aria-label="${t}" type="range" min="0" max="255"><output></output></label>`).join('')}</div><div class="toolbar"><button id="yellow">Gelb</button><button id="white">Weiß</button><button id="original">Fotofarbe</button></div>`
     const inputs=$$('#info .sliders input')
     inputs.forEach(r=>r.oninput=()=>update(inputs.map(a=>+a.value)))
     $('#yellow').onclick=()=>update([255,255,0]);$('#white').onclick=()=>update([255,255,255])
     $('#original').onclick=()=>update(saved);update(saved||[0,0,0])
   }
 }
 function goZoom(k){
   if(k===mode&&ready)return
   if(mode===3&&saved)rgb=saved.slice()
   mode=k;describe(k)
   if(!ready||!motion){ready=1;level=k;draw();return}
   cancelAnimationFrame(token)
   let prev=performance.now()
   function run(now){
     const direction=Math.sign(mode-level)
     const segment=direction>0?Math.floor(level):Math.ceil(level)-1
     const dt=clamp(now-prev,0,75);prev=now
     const step=dt/[790,1050,1350][segment]
     level=direction===0||Math.abs(mode-level)<=step?mode:level+direction*step
     draw()
     if(level!==mode&&!dead)token=requestAnimationFrame(run)
   }
   token=requestAnimationFrame(run)
 }
 const pick=choices('zoomMode',goZoom)
 back.onclick=()=>pick(Math.max(0,mode-1))
 function point(e){
   const b=lens.getBoundingClientRect(),v=[field,overview,region][mode]
   const x=v.x+clamp((e.clientX-b.left)/b.width,0,.99999)*v.w
   const y=v.y+clamp((e.clientY-b.top)/b.height,0,.99999)*v.w*9/16
   if(mode===0)chooseArea(x,y)
   if(mode===1)chooseRegion(x,y)
   if(mode===2)select(x,y)
 }
 lens.onpointermove=e=>{
   if(e.pointerType==='mouse'&&level===mode&&(mode===1||mode===2)){
     preview??={region,selected}
     point(e);draw()
   }
 }
 lens.onpointerleave=()=>{
   if(!preview)return
   region=preview.region;selected=preview.selected;preview=null;draw()
 }
 lens.onclick=e=>{
   if(!loaded)return
   preview=null
   if(mode===3){pick(2);return}
   if(e.detail&&level===mode)point(e)
   pick(mode+1)
 }
 cleanup=()=>{dead=true;cancelAnimationFrame(token);source.onload=null}
}

const technologiesData=[['CRT','Elektronen treffen auf Leuchtstoffe.',2,5],['LCD','Kristalle regeln das Licht von LEDs.',0,6],['OLED','Die Pixel erzeugen ihr eigenes Licht.',3,11]]
function technologies(){
 stage.innerHTML=`<section class="gallery"><article><div class="eyebrow"></div><h2>Wo entsteht das <em>Licht?</em></h2><p>Drei Techniken lösen dieselbe Aufgabe. Sie bestimmen für jeden Bildpunkt, welche Farbe wir sehen und wie hell sie erscheint.</p></article><div class="galleryItems">${technologiesData.map(([n,d,g,k])=>`<button data-index="${k}"><img src="${still(g)}" alt="${n}"><h3>${n}</h3><p>${d}</p></button>`).join('')}</div><div class="toolbar"><button id="sides">Bautiefe vergleichen</button></div></section>`

 let side=false
 $('#sides').onclick=()=>{
 side=!side
 $('#sides').textContent=side?'Vorderansicht':'Bautiefe vergleichen'
 $$('.galleryItems img').forEach((el,i)=>{
 const g=technologiesData[i][2]
 el.src=side?img['side'+g+'_-1']:still(g)
 el.animate([{opacity:.15,transform:'translateX(-22px)'},{opacity:1,transform:'none'}],{duration:motion?540:0,delay:motion?110*i:0,fill:'backwards'})
 })
 $('.gallery article p').textContent=side?'Die Bildröhre braucht Platz für den Weg der Elektronen. Ein LCD benötigt eine Lichtquelle hinter dem Panel. OLED kann besonders flach gebaut werden. Modelle nicht maßstabsgetreu.':'Drei Techniken lösen dieselbe Aufgabe. Sie bestimmen für jeden Bildpunkt, welche Farbe wir sehen und wie hell sie erscheint.'
 }
}
const panelData=[
['TN','Twisted Nematic','Ohne Spannung dreht sich die Ausrichtung der Moleküle von einer Platte zur anderen. Im elektrischen Feld richten sie sich stärker senkrecht zur Fläche aus.','Viele TN-Panels schalten schnell. Das hilft bei schnellen Spielen.','Von oben oder unten können Farben und Helligkeit stark kippen.','Schnelle Spiele'],
['IPS','In-Plane Switching','Die Moleküle drehen sich überwiegend parallel zur Bildschirmfläche. Das elektrische Feld verändert dabei ihre Richtung innerhalb dieser Ebene.','Farben bleiben auch von der Seite relativ stabil. Zwei Personen können ein Foto gemeinsam beurteilen.','Der Kontrast ist oft geringer als bei VA. Dunkle Flächen können seitlich heller wirken.','Büro und Fotobearbeitung'],
['VA','Vertical Alignment','Im Ruhezustand stehen die Moleküle nahezu senkrecht zur Oberfläche. Im elektrischen Feld neigen sie sich und lassen im Zusammenspiel mit den Polfiltern mehr Licht durch.','Ein hoher Kontrast macht dunkle Filmszenen gut erkennbar.','Manche dunklen Übergänge dauern länger. Dadurch kann eine Bewegung Schlieren hinterlassen.','Filme und dunkle Szenen']]
function crystal(i){return `<div class="molecules m${i}">${'<b></b>'.repeat(30)}</div>`}
function tilt(el,i,t){
 el.querySelectorAll('b').forEach((v,n)=>{let r=Math.floor(n/6);v.style.transform='rotate('+[r*22.5*(1-t),16+t*59,t*66*(n%6<3?1:-1)][i]+'deg)'})
}
function families(){
 const effects=['Bei schrägem Blick können die Farben blasser wirken.','Die Farben bleiben auch von der Seite meist stabil.','Dunkle Bildbereiche wirken oft kontrastreicher.']
 stage.innerHTML=`<section class="gallery lcdIntro">
   <article><div class="eyebrow"></div><h2>Drei <em>LCD-Paneltypen</em></h2></article>
   <div class="panelRow">${panelData.map(([n,d],i)=>`
    <button class="panelSample" data-index="${i+8}" aria-label="${n} · ${d}. Simulation. ${effects[i]} Details öffnen.">
      <span class="sampleDevice" aria-hidden="true">
        <span class="sampleBody"><span class="sampleGlass">${landscape()}</span></span>
        <span class="sampleNeck"></span><span class="sampleFoot"></span>
      </span>
      <span class="panelName"><strong>${n}</strong><span>${d}</span></span>
    </button>`).join('')}</div>
 </section>`
}

function angleSim(el,i,a){
 let v=a/75
 el.style.transform='perspective(1950px) rotateY('+a*.83+'deg)'
 el.style.filter=['brightness('+(1-.57*v)+') contrast('+(1-.46*v)+') hue-rotate('+v*41+'deg)','brightness('+(1-.13*v)+') saturate('+(1-.095*v)+')','brightness('+(1+.14*v)+') contrast('+(1.11-.35*v)+') saturate('+(1-.48*v)+')','brightness('+(1-.08*v)+')'][i]
}
function panelPage(i){
 let [n,full,how,plus,minus,use]=panelData[i]
 intro('<em>'+n+'</em> · '+full,how,`<div class="sidePhoto">${landscape()}</div><div class="twostudies"><div>${crystal(i)}<small>${i===1?'Draufsicht':'Querschnitt'}</small></div><div>${getRange('volt','Spannung',0,100,0,'%')}${getRange('angle','Blickwinkel',0,75,35,'°')}</div></div><div class="cap">Vereinfachte Simulation · typische Eigenschaften</div>`,'',parts('Vorteil',plus)+parts('Nachteil',minus)+`<div class="use">Einsatz · ${use}</div>`)
 range('volt',v=>tilt($('.molecules'),i,v/100),'%')
 range('angle',a=>angleSim($('.sidePhoto img'),i,a),'°')
}
function comparison(){
 intro('Dasselbe Bild, <em>vier Panels</em>','Das Landschaftsfoto zeigt typische Unterschiede beim Blick von der Seite. In der Nachtszene fällt auf, wie gut dunkle Flächen schwarz bleiben.',`<div class="quartet">${['TN','IPS','VA','OLED'].map((v,i)=>`<div><div class="compareImg c${i}">${landscape()}<div class="sky"></div></div><b>${v}</b></div>`).join('')}</div><div class="cap">Qualitativer Vergleich · LCDs ohne lokale Dimmung</div>`,choose('scenes',['Foto','Nacht'])+getRange('vantage','Blickwinkel',0,75,42,'°'))
 range('vantage',v=>$$('.compareImg').forEach((el,i)=>angleSim(el,i,v)),'°')
 choices('scenes',n=>{$('.quartet').classList.toggle('nighttime',!!n);info(...(n?['Schwarzwert','OLED-Pixel können ganz abschalten. Bei LCDs gelangt etwas Restlicht durch das Panel. VA blockiert es oft besonders gut.']:['Blickwinkel','Bei IPS und OLED bleiben die Farben meist stabiler als bei TN. Die tatsächliche Bildqualität hängt auch vom jeweiligen Modell ab.']))})
}


function resolution(){
 intro('Größe und <em>Auflösung</em>','Die Diagonale in Zoll beschreibt die physische Größe. Die Auflösung zählt die Pixel in Breite und Höhe. PPI gibt an, wie viele Pixel auf einen Zoll passen.',`<div class="sizeDemo">${desk(landscape()+'<div class="diagonal"><span></span></div><div class="loupe"><canvas width="112" height="112" aria-label="Vergrößerter Bildausschnitt"></canvas></div>')}</div><div class="numbers"></div><div class="cap">Lupe · Pixelabstand schematisch vergrößert</div>`,choose('size',['24 Zoll','27 Zoll','32 Zoll'])+choose('format',['Full HD','QHD','4K UHD']))
 let inches=27,w=2560,h=1440
 const pic=new Image();pic.src=photo;pic.onload=()=>{if($('#size'))update()}
 function update(){
 const ppi=Math.sqrt(w*w+h*h)/inches,pitch=26/ppi
 $('.sizeDemo .desk').style.width=inches*2.85+'%'
 $('.diagonal span').textContent=inches+'″'
 $('.numbers').textContent=w.toLocaleString('de-DE')+' × '+h.toLocaleString('de-DE')+'   ·   '+Math.round(ppi)+' PPI'
 const n=Math.round(ppi/9.6),c=$('.loupe canvas').getContext('2d')
 if(pic.naturalWidth){
 let mini=document.createElement('canvas');mini.width=mini.height=n
 let temp=mini.getContext('2d');temp.imageSmoothingEnabled=true
 temp.drawImage(pic,993,625,213,155,0,0,n,n)
 c.imageSmoothingEnabled=false;c.drawImage(mini,0,0,112,112)
 c.fillStyle='#06132277';for(let j=0;j<=n;j++){let p=Math.round(j*112/n);c.fillRect(0,p,112,1);c.fillRect(p,0,1,112)}
 }
 info('Platz für zwei Fenster','Bei gleicher Skalierung hat jedes Fenster rechnerisch '+(w/2).toLocaleString('de-DE')+' Pixel Breite. Ein größerer Monitor mit gleicher Auflösung vergrößert nur die Pixel.')
 }
 choices('size',i=>{inches=[24,27,32][i];update()},1)
 choices('format',i=>{w=[1920,2560,3840][i];h=w*9/16;update()},1)
}
function frequency(){
 intro('Was unterscheidet <em>FPS und Hz?</em>','FPS (Frames per Second) zählt, wie viele Bilder die GPU pro Sekunde liefert. Hertz gibt an, wie oft der Monitor die Anzeige pro Sekunde erneuert.',`<div class="lanes">${[30,60,144,240].map(n=>`<div><b>${n} FPS</b><div class="lane"><i></i></div><small>${(1000/n).toLocaleString('de-DE',{maximumFractionDigits:2})} ms</small></div>`).join('')}</div><div class="cap">Zeit pro Bild · <span id="temp"></span></div>${player(false)}<div class="toolbar"><button id="real">Echtzeit</button><button id="frameStep">+ 4,17 ms</button></div><div class="cap" id="clock"></div>`,choose('freq',['60 Hz','144 Hz','240 Hz']))
 choices('freq',i=>{let r=[60,144,240][i];info('Monitor mit '+r+' Hz','Er aktualisiert das Bild alle '+(1000/r).toLocaleString('de-DE',{maximumFractionDigits:2})+' ms. Bei 30 FPS und '+r+' Hz '+['erscheint jedes Bild bei gleichmäßiger Ausgabe zweimal.','wiederholen sich die Bilder unterschiedlich oft.','erscheint jedes Bild bei gleichmäßiger Ausgabe achtmal.'][i])})
 let slow=true,base=0,elapsed=0
 const dots=$$('.lane i')
 const m=movie(t=>{
 elapsed+=(t-base)*(slow?1/16:1);base=t
 if(t===0)elapsed=0
 dots.forEach((v,i)=>{let r=[30,60,144,240][i],s=Math.floor(elapsed*r+.000001)/r;v.style.left=(5+90*(1-Math.abs(1-(s*3)%2)))+'%'})
 $('#clock').textContent='Modellzeit '+(elapsed*1000).toLocaleString('de-DE',{maximumFractionDigits:1})+' ms · Die echte Ausgabe hängt vom Bildschirm ab.'
 })
 $('#temp').textContent='16-fache Zeitlupe'
 $('#real').onclick=()=>{slow=!slow;$('#temp').textContent=slow?'16-fache Zeitlupe':'Echtzeit';$('#real').textContent=slow?'Echtzeit':'Zeitlupe'}
 $('#frameStep').onclick=()=>{m.go(false);elapsed+=1/240;m.set(m.t+.00000001)}
 cleanup=m.stop
}
const portsList=['VGA','DVI-D','HDMI','DisplayPort','USB-C']
function miniModel(g,host,options={}){
 let v
 const fallback=()=>{host.innerHTML=`<img class="flat" alt="Ansicht des Modells" src="${still(g)}">`}
 try{v=window.view3D(g,host,{change(){},pins(){},fail:fallback,...options})}catch{fallback()}
 return v||{dispose(){},reset(){},spin(){},zoom(){},focus(){},load(){}}
}
function connections(){
 const rows=[
 ['VGA überträgt analoge Bildsignale. Der 15-polige Stecker ist vor allem an älteren PCs und Projektoren zu finden.','Für einen digitalen Ausgang und einen analogen Eingang ist eine Signalwandlung nötig.'],
 ['DVI-D überträgt digitale Bilddaten. Unser Modell zeigt Dual Link mit 24 digitalen Kontakten und einem flachen Kontakt.','DVI-A ist analog, DVI-I kann beide Signalarten führen. Die Stecker unterscheiden sich.'],
 ['HDMI überträgt digitale Bild- und Tonsignale. Der flache Stecker hat zwei abgeschrägte Ecken.','PC, Kabel und Monitor müssen die gewünschte Auflösung und Bildfrequenz gemeinsam unterstützen.'],
 ['DisplayPort überträgt Bild und Ton digital. Die Standardbuchse hat eine einzelne abgeschrägte Ecke.','Viele Desktop-PCs bieten mehrere DisplayPort-Ausgänge für zusätzliche Monitore.'],
 ['USB-C beschreibt die Steckerform. Für unser Videosignal verwenden wir DisplayPort Alt Mode.','Anschluss, Kabel und Monitor müssen die Übertragung unterstützen. Laden kann zusätzlich möglich sein.']]
 intro('Wie gelangt das Bild <em>zum Monitor?</em>','',`<div class="plugview viewer3d"></div><div class="pathway"><div class="tower"><i></i>PC</div><div class="wire"><b></b></div>${desk(landscape())}</div><div class="cap" id="feed"></div><div class="toolbar"><button id="plugSpin">360° drehen</button><button id="plugReset">Ansicht zurücksetzen</button></div>`,choose('cable',portsList)+'<div class="targets"><div class="parttitle">Passende Monitorbuchse auswählen</div><div class="jackrow"></div></div>')
 let v
 $('.jackrow').innerHTML=portsList.map((t,i)=>`<button><i class="jack j${i}"><b></b></i>${t}</button>`).join('')
 choices('cable',i=>{
 v?.dispose();$('.plugview').replaceChildren();v=miniModel(4+i,$('.plugview'))
 $('#plugSpin').textContent='360° drehen';let rot=false;$('#plugSpin').onclick=()=>{v.spin();rot=!rot;$('#plugSpin').textContent=rot?'Drehung anhalten':'360° drehen'}
 $('#plugReset').onclick=()=>{v.reset();rot=false;$('#plugSpin').textContent='360° drehen'}
 $('article>p').textContent=rows[i][0];info('Kompatibilität',rows[i][1])
 const path=$('.pathway'),text=$('#feed');path.classList.remove('linked')
 text.textContent='Stecker drehen und die passende Buchse anklicken.'
 $$('.jackrow button').forEach((el,k)=>{el.className='';el.onclick=()=>{
 $$('.jackrow button').forEach(b=>b.className='')
 let match=i===k;el.className=match?'valid':'wrong';path.classList.toggle('linked',match)
 text.textContent=match?portsList[i]+' verbunden · '+(i===0?'analoges':'digitales')+' Bildsignal vom PC zum Monitor.':'Dieser Stecker passt nicht direkt in die gewählte Buchse.'
 }})
 },2)
 cleanup=()=>v?.dispose()
}
function systems(){
 const scenes=[
  ['Integrierte Grafik','Die iGPU ist hier Teil des Prozessors. Sie nutzt den Arbeitsspeicher (RAM) des PCs. Der lange PCIe-Steckplatz unter der CPU bleibt frei.','Prozessor','PCIe-Slot',
   ['Einsatz und Grenzen','Für Office, Webentwicklung und Videokonferenzen reicht das meist aus. Bei aufwendigen 3D-Szenen kann die Leistung knapp werden.'],
   ['Unter der Metallkappe','In diesem Beispiel liegen CPU-Kerne und iGPU auf demselben Chip. Der türkis markierte Bereich berechnet die Grafik. Die Anordnung ist schematisch und variiert je nach Prozessor.'],
   ['Platz für eine Grafikkarte','In diesen langen PCIe-x16-Steckplatz passt eine separate Grafikkarte. Wechsle zur dGPU, um sie eingebaut zu sehen.']],
  ['Separate Grafikkarte','Die dGPU sitzt hier auf einer eigenen Karte mit Videospeicher (VRAM). Sie steckt waagerecht im PCIe-x16-Steckplatz des Mainboards, direkt unter dem CPU-Kühler.','Grafikkarte','Anschlüsse',
   ['Einsatz und Grenzen','Die Karte beschleunigt zum Beispiel das Rendern von 3D-Modellen. Sie braucht Platz im Gehäuse, Strom und Kühlung.'],
   ['Blick von unten','Die beiden Lüfter blasen Luft durch die Kühlrippen. Bei dieser Karte führt zusätzlich ein Stromkabel vom Netzteil zum Anschluss am oberen Kartenrand.'],
   ['Rückseite des PCs','Der Monitor wird direkt an die Grafikkarte angeschlossen. Hier sind ein HDMI- und drei DisplayPort-Ausgänge nebeneinander zu sehen.']],
 ]
 intro('Wo sitzt die <em>GPU?</em>','',`<div class="viewer3d computer"></div><div class="toolbar rigBar"><button id="pcDetail"></button><button id="pcIO"></button><button id="pcSpin" aria-label="Automatisch drehen">360°</button>${btn('pcReset','repeat','Ansicht zurücksetzen',false)}</div><div class="cap" id="rigCaption"></div>`,choose('system',['iGPU','dGPU']))
 let v
 const host=$('.computer'),bar=$('.rigBar'),caption=$('#rigCaption')
 choices('system',i=>{
   v?.dispose();v=null;host.replaceChildren()
   const data=scenes[i]
   $('article h2').textContent=data[0];$('article>p').textContent=data[1]
   $('#pcDetail').textContent=data[2];$('#pcIO').textContent=data[3]
   let mode=0
   function report(k,spin){
    mode=k
    info(...data[4+k])
    $('#pcDetail').setAttribute('aria-pressed',k===1)
    $('#pcIO').setAttribute('aria-pressed',k===2)
    $('#pcSpin').setAttribute('aria-pressed',spin)
    $('#pcSpin').textContent=spin?'Stopp':'360°'
    $('#pcSpin').ariaLabel=spin?'Drehung anhalten':'Automatisch drehen'
    caption.textContent=k?'Ziehen zum Drehen · Klick für die Übersicht':['Offener PC · CPU-Kühler ausgeblendet','Offener PC · Kartenlüfter zeigen nach unten'][i]
    if(i===0){
      $('#pcDetail').textContent=k===1?'Schließen':'iGPU zeigen'
      caption.textContent=['Prozessor anklicken, um die Metallkappe anzuheben.','Ziehen zum Drehen · Klicken zum Schließen',caption.textContent][k]
    }
   }
   bar.hidden=false;$('#pcSpin').hidden=false
   try{v=window.rigViewer(9+i,host,report)}
   catch(error){
     console.warn('Statische Modellansicht',error)
     $('#pcSpin').hidden=true
     const show=k=>{
       report(k,false)
       host.innerHTML=`<button class="rigStill"><img class="flat" alt="${k?data[k+1]:data[0]}" src="${still(9+i,k||-1)}"></button>`
       host.firstChild.onclick=()=>show(k?0:1)
       if(k)caption.textContent='Anklicken für die Gesamtansicht'
     }
     v={show,dispose(){}};show(0)
   }
   $('#pcSpin').onclick=()=>v?.spin()
   $('#pcDetail').onclick=()=>v?.show(mode===1?0:1)
   $('#pcIO').onclick=()=>v?.show(mode===2?0:2)
   $('#pcReset').onclick=()=>v?.show(0)
 })
 cleanup=()=>v?.dispose()
}



function interfaces18(){
 const rows=[
 ['PCI <em>Express</em>','Die Grafikkarte steckt im PCIe-x16-Steckplatz des Mainboards. Über die goldenen Kontakte erhält sie Befehle und Daten vom Prozessor. Auch ein Teil des Stroms kommt über diesen Steckplatz.','Die Karte gleitet in den Steckplatz. Blau zeigt den Datenweg.'],
 ['Strom vom <em>Netzteil</em>','Bei dieser Grafikkarte reicht die Leistung des PCIe-Steckplatzes allein nicht aus. Ein zusätzliches Kabel verbindet das Netzteil mit der Karte. Die Lüfter führen die entstehende Wärme ab.','Gelb zeigt den Stromweg vom Netzteil zur Grafikkarte.'],
 ['GPU und <em>VRAM</em>','Die GPU liest zum Beispiel Texturen aus dem Videospeicher (VRAM). Sie berechnet das Bild und schreibt die Ergebnisse zurück. Diese Daten fließen über die Speicherschnittstelle auf der Karte.','Unter dem Kühler liegen der Grafikchip und die Speicherbausteine.'],
 ['Bild zum <em>Monitor</em>','Die Grafikkarte überträgt das fertige Bild digital. Das Kabel verbindet ihren HDMI- oder DisplayPort-Ausgang mit dem passenden Eingang auf der Rückseite des Monitors.','Grün zeigt den Signalweg vom PC zum Monitor.'],
 ['Wohin gehört <em>das Kabel?</em>','','Wähle die Buchse A oder B direkt am PC.']]
 const names=['PCIe','Strom','GPU & VRAM','Bildausgabe']
 intro('Schnittstellen','',`<div class="viewer3d flowScene"></div><div class="cap" id="flowCaption"></div><div class="toolbar flowTools">${btn('again18','repeat','Schritt wiederholen',false)}<button id="pause18">Pause</button><button id="auto18">Alle abspielen</button><button id="forward18"></button></div>`,
 `<div class="stepGrid">${names.map((n,i)=>`<button data-flow="${i}"><b>${i+1}</b>${n}</button>`).join('')}</div>
 <button id="challenge18" data-flow="4">Kabeltest</button><div class="choice" id="cable18"><button>HDMI</button><button>DisplayPort</button></div><div role="status" id="reply18"></div>`)
 const section=$('section'),host=$('.flowScene'),reply=$('#reply18'),next=$('#forward18'),play=$('#auto18'),pause=$('#pause18')
 section.classList.add('interfaceLesson')
 $('#info').remove()
 const selectors=$$('[data-flow]'),cables=$$('#cable18 button')
 const rear=document.createElement('button')
 $('#cable18').append(rear)
 let view,k=0,dp=false,auto=false,paused=false,timer,done=false,fallback=false
 const standard=()=>dp?'DisplayPort':'HDMI'
 function answer(i){
   if(k!==4)return
   if(!i){
    view.wrong()
    reply.className='try18'
    reply.textContent='A gehört zum Mainboard. Hier arbeitet meist die integrierte Grafik, falls sie aktiv ist. Suche die Buchse direkt an der Grafikkarte.'
    return
   }
   show(3,true)
 }
 try{view=window.lessonRig18(host,photo,answer)}
 catch(e){
   fallback=true
   console.warn('Schnittstellen in Einzelbildern',e)
   host.innerHTML='<img class="stageStill18" alt="">' 
   const im=host.firstChild,points=[[["PCIe x16",38.83,37.33,0,34],["Kontakte",43.98,50.84,1,68]],[["Netzteil",16.4,72.63,0,85],["Strom",62.12,33.47,1,23]],[["GPU",47.02,41.78,0,25],["VRAM",61.33,51.69,1,67]],[],[[35.04,25.78],[48.47,68.79]],[],[[35.08,32.84],[64.94,68.81]],[],[]],state={active:true}
   const update=window.chart18(host,s=>points[s.key],answer)
   const obs=new ResizeObserver(()=>update(state));obs.observe(host)
   view={show(index,port){
     const key=index>=3&&port?index+2:index
     im.src=img['flow'+key];im.alt=rows[index][2]
     Object.assign(state,{key,step:index,miss:false});update(state)
   },rear(on){im.src=img['flow'+(on?(dp?8:7):state.key)]},wrong(){state.miss=true;update(state)},pause(){},dispose(){obs.disconnect()}}
 }
 function scheduling(){
   clearTimeout(timer)
   play.textContent=auto?'Stopp':'Alle abspielen'
   play.setAttribute('aria-pressed',auto)
   if(auto&&!paused)timer=setTimeout(()=>show(k+1),[6200,5300,6000,7450][k])
 }
 function show(step,success=false){
   k=step;done=success;paused=false
   if(k===4||done)auto=false
   selectors.forEach((el,i)=>el.setAttribute('aria-pressed',k===i))
   $('article h2').innerHTML=rows[k][0]
   $('article>p').textContent=k===4?'Du möchtest den Monitor direkt über die separate Grafikkarte betreiben. Welche der beiden '+standard()+'-Buchsen am PC wählst du?':rows[k][1]
   $('#cable18').hidden=k<3
   rear.hidden=k!==3;rear.textContent='Rückseite';rear.setAttribute('aria-pressed','false')
   cables.forEach((el,i)=>el.setAttribute('aria-pressed',dp===!!i))
   reply.textContent=done?'Richtig! B sitzt an der Grafikkarte. Über '+standard()+' gelangt das Bild direkt zum Monitor.':''
   reply.className=done?'pass18':''
   $('#flowCaption').textContent=k===0&&(fallback||!motion)?'Die goldenen Kontakte passen in den blau markierten Steckplatz.':rows[k][2]
   pause.hidden=k===4||fallback||!motion
   pause.textContent='Pause'
   play.hidden=k===4;next.hidden=k===4
   host.classList.toggle('quiz18',k===4)
   next.textContent=k<3?'Weiter →':done?'Noch einmal':'Zum Kabeltest →'
   view.show(k,dp);scheduling()
 }
 selectors.forEach((el,i)=>el.onclick=()=>{auto=false;show(i)})
 cables.forEach((el,i)=>el.onclick=()=>{dp=!!i;auto=false;show(k)})
 rear.onclick=()=>{
   const on=rear.getAttribute('aria-pressed')!=='true'
   auto=false;scheduling();rear.setAttribute('aria-pressed',on);rear.textContent=on?'Vorderseite':'Rückseite'
   view.rear(on)
 }
 next.onclick=()=>{auto=false;show(k+1)}
 play.onclick=()=>{auto=!auto;if(auto)show(0);else scheduling()}
 pause.onclick=()=>{paused=!paused;view.pause(paused);pause.textContent=paused?'Fortsetzen':'Pause';scheduling()}
 $('#again18').onclick=()=>show(k,done)
 cleanup=()=>{clearTimeout(timer);view.dispose()}
 show(0)
}


const models=[
 ['LCD · <em>Flüssigkristalle</em>','Ein Liquid Crystal Display filtert Licht. LEDs beleuchten die Fläche von hinten. Flüssigkristalle zwischen zwei Polfiltern regeln, wie viel Licht durch die roten, grünen und blauen Farbfilter sichtbar wird.','Folge dem Licht von der Rückwand nach vorn. Die LED-Beleuchtung liefert das Licht, die Kristalle steuern seine Helligkeit und die Farbfilter bestimmen die Farbe.',[
 ['Gehäuse','Die Rückwand trägt das Panel und schützt die Steuerelektronik. Über die Buchsen nimmt der Monitor Strom und Bildsignale auf. Lüftungsöffnungen lassen warme Luft entweichen.'],
 ['LED-Licht','Eine LED-Beleuchtung erzeugt weißes Licht. Lichtleiter und Folien verteilen es möglichst gleichmäßig über die Bildfläche. Ohne diese Lichtquelle wäre das Bild eines üblichen Büro-LCDs kaum sichtbar.'],
 ['Polfilter','Der erste Polarisationsfilter lässt eine Schwingungsrichtung des Lichts durch. Ein zweiter Filter auf der Vorderseite wandelt die veränderte Polarisation in unterschiedliche Helligkeitsstufen um.'],
 ['Flüssigkristalle','Ein Dünnschichttransistor (TFT) steuert die Spannung an einem Subpixel. Im elektrischen Feld richten sich Moleküle neu aus. Dadurch verändert sich die Polarisation des Lichts.'],
 ['Farbfilter','Ein Subpixel lässt hauptsächlich rotes, grünes oder blaues Licht durch. Das Auge fasst die drei unterschiedlich hellen Flächen zu einer Mischfarbe zusammen.'],
 ['Frontschicht','Vorne liegen der zweite Polfilter und die Schutzschicht. Eine matte Oberfläche streut Reflexionen. Das Motiv zeigt, was wir nach dem Zusammenspiel aller Schichten sehen.'],
 ['Standfuß','Der Fuß hält die Bildfläche stabil. Bei verstellbaren Modellen lassen sich Höhe und Neigung der Sitzposition anpassen. Die Öffnung in der Säule führt die Kabel nach hinten.']]],
 ['Die <em>Grafikkarte</em>','Die Grafikkarte berechnet aus Daten des PCs Bilder und gibt sie an den Monitor aus. Ihr Grafikprozessor, die GPU, verarbeitet viele Bilddaten parallel. So entstehen zum Beispiel die verschiedenen Ansichten eines gedrehten 3D-Modells.','Die Platine verbindet Prozessor, Speicher und Stromversorgung. Auf dem Grafikchip entsteht Wärme. Kühlkörper und Lüfter transportieren sie ab. Wähle eine Komponente zum Vergrößern.',[
 ['Platine','Die Leiterplatte (PCB) trägt die elektronischen Bauteile. Kupferbahnen in mehreren Schichten verbinden GPU, Speicher und Stromversorgung. An der Slotblende sitzen die Anschlüsse für die Monitore.'],
 ['VRAM','Der Videospeicher hält Texturen, Geometrie, Zwischenstände und fertige Bilder für die GPU bereit. Detaillierte 3D-Szenen und hohe Auflösungen benötigen häufig mehr Speicher.'],
 ['GPU','Die Graphics Processing Unit ist der Rechenchip auf der Karte. Viele Recheneinheiten verarbeiten Teile einer Szene gleichzeitig. Für unser Modell berechnen sie zum Beispiel, welche Oberflächen sichtbar sind und wie Licht darauf fällt.'],
 ['Kühlkörper','Die Kontaktplatte nimmt Wärme vom Chip auf. Heatpipes verteilen sie auf viele dünne Metalllamellen. Ihre große Oberfläche erleichtert die Wärmeabgabe an die vorbeiströmende Luft.'],
 ['Lüfter','Die Rotoren drücken Luft durch die Lamellen des Kühlkörpers. Bei hoher Temperatur erhöht die Steuerung meist die Drehzahl. Das verbessert die Kühlung, kann aber mehr Geräusche verursachen.'],
 ['Rückplatte','Die Rückplatte schützt die Rückseite der Leiterplatte und kann sie mechanisch versteifen. Bei manchen Modellen übertragen Wärmeleitpads zusätzlich Wärme auf die Platte.'],
 ['PCIe','Die goldenen Kontakte stecken im PCI-Express-Steckplatz des Mainboards. Über diese Verbindung erhält die Karte unter anderem Befehle und Daten sowie einen Teil ihrer elektrischen Leistung.'],
 ['Stromversorgung','Leistungsstarke Karten erhalten zusätzlich Strom direkt vom Netzteil. Spannungswandler auf der Karte stellen die niedrigen, stabilen Spannungen bereit, die GPU und Speicher benötigen.']]],
 ['CRT · <em>Die Bildröhre</em>','Ein CRT-Monitor (Cathode Ray Tube) braucht Platz für eine tiefe Glasröhre. Elektronen fliegen vom schmalen Hals zur großen Front und bringen dort Farbpunkte zum Leuchten. Daher ragt das Gehäuse weit nach hinten.','Im Röhrenhals entstehen Elektronenstrahlen. Spulen lenken sie über den Bildschirm. Eine Lochmaske ordnet die Strahlen den roten, grünen und blauen Leuchtstoffen zu.',[
 ['Gehäuse','Das tiefe Gehäuse umschließt die große Bildröhre. Das dicke Glas und der breite Standfuß machen einen CRT-Monitor schwer und beanspruchen viel Platz auf dem Schreibtisch.'],
 ['Elektronik','Die Elektronik verarbeitet das Bildsignal. Sie synchronisiert die Ablenkung mit der Helligkeit der drei Farbsignale, damit jeder Punkt zum richtigen Zeitpunkt leuchtet.'],
 ['Elektronenkanonen','Drei Elektronenkanonen erzeugen im Hals einer Farbbildröhre je einen Elektronenstrahl. Seine Stärke entscheidet darüber, wie hell der zugehörige Leuchtstoff erscheint.'],
 ['Ablenkspulen','Elektrischer Strom in den Spulen erzeugt veränderliche Magnetfelder. Diese lenken die Strahlen horizontal über eine Zeile und vertikal zur nächsten Zeile.'],
 ['Glaskolben','Im Inneren der luftleeren Glasröhre bewegen sich Elektronen fast ohne Zusammenstöße mit Luftmolekülen. Der breite Trichter schafft Platz für die Ablenkung bis in die Ecken.'],
 ['Lochmaske','Die Metallmaske sitzt dicht vor den Leuchtstoffen. Die Strahlen treffen aus leicht verschiedenen Winkeln auf die Löcher. Dadurch erreicht jeder Strahl die zu seiner Farbe gehörenden Punkte.'],
 ['Leuchtschicht','Wenn Elektronen auf einen Leuchtstoff treffen, sendet er sichtbares Licht aus. Die Mischung aus roten, grünen und blauen Punkten ergibt die Farbe, die wir sehen.']]],
 ['OLED · <em>Eigene Lichtquelle</em>','OLED steht für Organic Light Emitting Diode. Fließt Strom durch die organischen Schichten, entsteht Licht direkt im Pixel. Für Schwarz bleibt das Pixel ausgeschaltet. Eine separate Hintergrundbeleuchtung entfällt.','Zwischen den Elektroden liegt die organische Leuchtschicht. Die Elektronik steuert den Strom für die Subpixel. Das Modell zeigt eine vereinfachte RGB-OLED-Bauweise.',[
 ['Gehäuse','Die dünne Rückwand stabilisiert das Panel. Da keine LED-Hintergrundbeleuchtung nötig ist, kann der obere Bereich sehr flach bleiben. Die Elektronik braucht unten weiterhin Platz.'],
 ['TFT-Matrix','Eine Matrix aus Dünnschichttransistoren steuert den Strom in den Subpixeln. Sie legt fest, welche Stellen hell oder dunkel erscheinen.'],
 ['Leuchtschicht','Organische Materialien setzen elektrische Energie in sichtbares Licht um. Das Modell zeigt getrennte RGB-Emitter. Andere OLED-Bauarten nutzen zusätzlich Farbfilter oder Farbumwandlung.'],
 ['Elektroden','Zwischen Anode und Kathode liegen die organischen Schichten. Die Elektroden führen Ladungsträger zu. Auf der Lichtaustrittsseite muss die Elektrode Licht durchlassen.'],
 ['Schutzschicht','Die Verkapselung schützt empfindliche organische Schichten vor Feuchtigkeit und Sauerstoff. Durch die transparente Vorderseite sehen wir das fertige Motiv.']]]
]
function device(g,opened=false,initial=-1){
 const [heading,description,split,a]=models[g],gpu=g===1
 const list=a.map(([n],i)=>`<button data-part="${i}">${n}</button>`).join('')
 const line='<line stroke="#d3cfff" stroke-width=".215"/><circle fill="#fff" stroke="#886bff" stroke-width=".35" r=".72"/>'
 let v,mode=-1,delay,old=false
 const bar=`<div class="modebar"><button id="all3d">Gesamtansicht</button><button id="break">Aufbau</button><button id="action3d">${gpu?'Arbeitsprozess':'Funktionsweise'}</button></div>`
 intro(heading,description,`<div class="viewer3d"><svg viewBox="0 0 100 100" preserveAspectRatio="none" class="leaders">${line.repeat(a.length)}</svg><div class="pinlabels">${list}</div></div><div class="orbitbar">${btn('zoomout','minus','Verkleinern',false)}${btn('zoomin','plus','Vergrößern',false)}${gpu?'<button id="fanToggle">Lüfter</button>':''}<button id="spin" aria-pressed="false">360°</button>${btn('home3d','repeat','Ansicht zurücksetzen',false)}${btn('wide','full','Modell vergrößern',false)}</div><div id="how3d" class="cap"></div>`,bar+`<div class="parttitle">Einzelansicht</div><div class="parts3d">${list}</div>`)
 let section=$('section');section.classList.add('interactive3d')
 let host=$('.viewer3d'),pinsBox=$('.pinlabels'),links=$$('.leaders line'),dots=$$('.leaders circle'),tags=$$('.pinlabels button')
 function pin(marks){
 let sorted=marks.slice().sort((a,b)=>a.x-b.x)
 let off=!marks.length||sorted.at(-1).x-sorted[0].x<40||marks.some(m=>m.x<1||m.x>99||m.y<4||m.y>96)
 $('.leaders').style.display=off?'none':'';pinsBox.hidden=off
 if(off)return
 tags.forEach((v,i)=>{v.hidden=i>=marks.length;links[i].style.display=dots[i].style.display=i>=marks.length?'none':''})
 sorted.forEach(({x,y,i},k)=>{
 let up=k%2===0;if(g===0&&sorted[0].i===6)up=!up
 let a=12+k*76/(marks.length-1),b=up?5.8:94.2,el=tags[i];el.style.left=a+'%';el.style.top=b+'%'
 for(let [key,value] of Object.entries({x1:a,y1:b+(up?3:-3),x2:x,y2:y}))links[i].setAttribute(key,value)
 dots[i].setAttribute('cx',x);dots[i].setAttribute('cy',y)
 })
 }
 function change(m,spinning){
 mode=m
 if(gpu)$('#fanToggle').hidden=m>=0&&m!==4
 $('#spin').setAttribute('aria-pressed',spinning)
 $('#spin').title=$('#spin').ariaLabel=spinning?'Drehung anhalten':'Automatisch drehen'
 $('#all3d').setAttribute('aria-pressed',m===-1);$('#break').setAttribute('aria-pressed',m===-2)
 $$('.parts3d button').forEach((el,k)=>el.setAttribute('aria-pressed',k===m))
 $('article h2').innerHTML=m>=0?'<em>'+a[m][0]+'</em>':heading
 $('article>p').textContent=m>=0?a[m][1]:m===-2?split:description
 $('#how3d').textContent=old?'2D-Ansicht · WebGL 2 ist nicht verfügbar':m===-1?'Ziehen zum Drehen · Anklicken zum Zerlegen':m===-2?'Bauteil anklicken · Mausrad oder zwei Finger zum Zoomen':'Ziehen zum Drehen · Zum Aufbau zurück mit einem Klick'
 if(old)host.innerHTML=m===-2?'<div class="flatparts">'+a.map(([name],i)=>`<button data-id="${i}"><img src="${still(g,i)}">${name}</button>`).join('')+'</div>':`<button class="flatToggle"><img class="flat" src="${still(g,m)}"></button>`
 }
 pin([])
 function fallback(){old=true;v?.dispose();$('.orbitbar').hidden=true;v={show:m=>change(m,false),dispose(){},focus(){}};change(initial,false);host.onclick=e=>{let b=e.target.closest('button');if(b)v.show(b.dataset.id!=null?+b.dataset.id:-2)}}
 try{v=window.view3D(g,host,{change,pins:pin,fail:fallback})}catch(e){fallback()}
 function show(i){clearTimeout(delay);v.show(i)}
 const wide=()=>{let on=section.classList.toggle('large3d');$('#wide').innerHTML=ico(on?'exit':'full',20);$('#wide').title=on?'Verkleinern':'Vergrößern'}
 const esc=e=>{if(e.key==='Escape'&&!dlg.open&&section.classList.contains('large3d'))wide()}
 window.addEventListener('keydown',esc)
 cleanup=()=>{window.removeEventListener('keydown',esc);clearTimeout(delay);v.dispose()}
 if(gpu){const el=$('#fanToggle');function set(on){el.title=el.ariaLabel=on?'Lüfter anhalten':'Lüfter starten';el.setAttribute('aria-pressed',on)}set(motion);el.onclick=()=>set(v.fan())}
 $('#wide').onclick=wide;$('#break').onclick=()=>show(-2);$('#all3d').onclick=()=>show(-1)
 $$('[data-part]').forEach(el=>{el.onclick=()=>show(+el.dataset.part);el.onpointerenter=()=>{if(mode===-2)v.focus(+el.dataset.part)};el.onpointerleave=()=>{if(mode===-2)v.focus(-1)}})
 $('#zoomin').onclick=()=>v.zoom(1.25);$('#zoomout').onclick=()=>v.zoom(.8)
 $('#spin').onclick=v.spin;$('#home3d').onclick=()=>v.reset()
 $('#action3d').onclick=()=>inside(g)
 if(opened)delay=setTimeout(()=>show(-2),260);else if(initial!==-1)show(initial)
}
function replaceSection(fn){cleanup();cleanup=()=>{};fn();$('article .eyebrow').innerHTML=`<button class="crumb" data-index="1">${chapter(page)}</button>`;stage.scrollTop=0}
function inside(g){
 replaceSection(()=>[lightLab,workflow,gunLab,oledLab][g]())
 let controls=document.createElement('div');controls.className='modebar returns'
 controls.innerHTML='<button>Gesamtansicht</button><button>Aufbau</button><button aria-pressed="true">'+(g===1?'Arbeitsprozess':'Funktionsweise')+'</button>'
 $('article h2').after(controls)
 Array.from(controls.children).forEach((el,i)=>el.onclick=()=>i===2?inside(g):replaceSection(()=>device(g,false,i?-2:-1)))
}
function gunLab(){
 intro('Wie zeichnet der <em>Strahl?</em>','Drei Elektronenstrahlen steuern die roten, grünen und blauen Leuchtpunkte an. Die Spulen lenken sie zeilenweise ab. Die Lochmaske trennt die Treffer für die drei Farben.',`<div class="viewer3d tubeview"></div><div class="cap" id="row"></div>${player()}`,'',parts('Im transparenten Glaskolben','Drehe die Röhre, um den Weg von den Elektronenkanonen bis zur Leuchtschicht zu sehen. Die Farben markieren die Strahlen im Modell. Elektronen selbst sind unsichtbar.'))
 let v
 try{v=window.view3D(12,$('.tubeview'),{change(){},pins(){},fail(){}})}catch{
 $('.tubeview').innerHTML='<canvas width="640" height="390"></canvas>'
 let c=$('.tubeview canvas').getContext('2d')
 v={scan(t){c.clearRect(0,0,640,390);c.strokeStyle='#96aaff';c.lineWidth=3;c.stroke(new Path2D('M50 156H220L495 42H570V345H495L220 232H50Z'));c.fillStyle='#ffae74';for(let j=0;j<7;j++)c.fillRect(191+j*7,147,4,94);for(let n=0;n<28;n++){c.fillStyle=n<t?'#7ecde2':'#243555';c.fillRect(508,57+n*10,50,6)}for(let i=0;i<3;i++){c.strokeStyle=['#ff648a','#70ffbc','#799aff'][i];c.beginPath();c.moveTo(67,180+13*i);c.lineTo(220,180+13*i);c.lineTo(508+(t%1)*50,55+Math.floor(t)*10+i*3);c.stroke()}},dispose(){}}
 }
 const m=movie(t=>{let a=(t*3+1.32)%28;v.scan(a);$('#row').textContent='Zeile '+(Math.floor(a)+1)+' von 28 · Farbbildröhre in Zeitlupe'})
 cleanup=()=>{m.stop();v.dispose()}
}
function lightLab(){
 intro('Wie dosiert ein LCD <em>Licht?</em>','Beim hier gezeigten TN-Subpixel drehen die Kristalle ohne Spannung die Polarisation des Lichts. Es passiert den zweiten, gekreuzten Filter. Höhere Spannung richtet die Moleküle auf und das Subpixel wird dunkler.',`<div class="lightpath"><div class="ray"></div>${['LED','Polfilter','Kristalle','Farbfilter','Polfilter'].map((t,i)=>`<div class="optic opt${i}">${i===2?crystal(0):''}<small>${t}</small></div>`).join('')}<div class="exitGlow"></div></div><div class="cap" id="inten"></div>${player()}`,getRange('power','Spannung',0,100,24,'%')+choose('tint',['Rot','Grün','Blau']))
 let color='#ff3e59',p=24
 function update(){
 let alpha=.035+.965*(Math.cos(p*Math.PI/200)**2)
 $('.opt3').style.background=color;$('.exitGlow').style.background=color;$('.exitGlow').style.opacity=alpha
 $('.lightpath').style.setProperty('--beam',color)
 tilt($('.molecules'),0,p/100);$('.lightpath').style.setProperty('--intensity',alpha);$('#inten').textContent='TN-Beispiel · '+(p<25?'hell':p<75?'teilweise durchlässig':'dunkel')+' · Spannung relativ'
 }
 range('power',x=>{p=x;update()},'%');choices('tint',i=>{color=['#ff3e59','#35f1a0','#558eff'][i];update()})
 const m=movie(t=>$('.ray').style.backgroundPosition=(t*68)+'px 0')
 cleanup=m.stop
}
function oledLab(){
 intro('Schwarz bei <em>OLED</em>','Wo OLED-Pixel ausgeschaltet sind, senden sie kein Licht aus. Ein LCD ohne lokale Dimmung bleibt von hinten beleuchtet. Deshalb wirkt der Hintergrund dort oft etwas heller.',`<div class="blacktest">${['LCD','OLED'].map(t=>`<div><div class="night sky"><b></b><span>MENÜ</span></div>${t}</div>`).join('')}</div><div class="cap">Überzeichnete Simulation · LCD ohne lokale Dimmung</div>`,choose('burn',['Sterne','Schwarz','Burn-in']))
 choices('burn',i=>{$('.blacktest').className='blacktest scenario scene'+i;info(...[['Punktgenaues Licht','Zwischen den Sternen bleiben die OLED-Pixel aus. Das ist bei dunklen Filmszenen ein Vorteil.'],['Licht aus','Alle Bildpunkte zeigen Schwarz. Beim LCD kann ein kleiner Teil des Hintergrundlichts sichtbar bleiben.'],['Ungleichmäßige Alterung','Bleibt dasselbe Menü sehr lange sichtbar, können seine OLED-Subpixel stärker altern. Auf einer gleichmäßigen Testfläche kann sich dann ein bleibender Schatten zeigen.']][i])})
}
function workflow(){
 const path=[
 ['Auftrag über PCIe','Die CPU schickt Befehle und benötigte Daten über PCI Express zur Grafikkarte.',6],
 ['Daten im VRAM','Im lokalen Speicher liegen unter anderem Texturen und Geometriedaten für das Bild.',1],
 ['Berechnung auf der GPU','Viele Recheneinheiten berechnen sichtbare Flächen, Beleuchtung und Farben parallel.',2],
 ['Fertiges Bild','Das Ergebnis liegt als Bildpuffer im Videospeicher bereit. Die Ausgabeeinheit liest die Pixel aus.',1],
 ['Ausgabe zum Monitor','Der Bildausgang sendet das Signal über HDMI oder DisplayPort an den Monitor.',0],
 ['Wärme und Kühlung','Der Kühlkörper gibt Wärme an die Luft ab. Unter längerer Last beschleunigt die Steuerung die Lüfter. Das geschieht parallel zur Bildberechnung.',4]]
 intro('Wie entsteht <em>ein Bild?</em>','',`<div class="viewer3d pipeline"><div class="processPreview"><span>Monitor</span><div class="resultScreen">${landscape()}</div></div></div><div class="pathsteps">${['PCIe','VRAM','GPU','Bildpuffer','Ausgabe','Kühlung'].map((s,i)=>`<button>${s}</button>`).join('')}</div>${player()}`,choose('task',['Office','Gaming','3D-Rendering'])+'<div id="loadHint"></div>')
 let v=miniModel(1,$('.pipeline'),{process:true}),step=-1
 v.show?.(-2)
 choices('task',i=>{v.load([.29,1,1.66][i]);$('#loadHint').innerHTML=`<div class="use">${['Textdokument · geringe Last','Spielszene · hohe Last','3D-Szene · anhaltend hohe Last'][i]}</div><p class="cap">Beispielhafte Auslastung und Lüfterdrehzahl</p>`},1)
 function draw(t){let n=Math.max(0,Math.floor(t/3.5))%6;if(step===n)return;step=n;let [h,d,i]=path[n];$('article>p').innerHTML='<strong>'+(n+1)+' / 6 · '+h+'</strong><br>'+d;v.focus(i);$('.pipeline').dataset.phase=n;$$('.pathsteps button').forEach((b,k)=>b.setAttribute('aria-pressed',k===n))
 if(!v.show)$('.pipeline img.flat').src=still(1,i)}
 const m=movie(draw);$$('.pathsteps button').forEach((el,i)=>el.onclick=()=>{m.go(false);m.set(i*3.5)})
 cleanup=()=>{m.stop();v.dispose()}
}
