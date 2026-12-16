import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
let renderer,env; const cache=[];
let scene,root,cam,pi=Math.PI
function group(p,x=0,y=0,z=0){let a=new T.Group;p.add(a);a.position.set(x,y,z);return a}
function mat(c,m=.48,r=.34){return typeof c==='object'?c:new T.MeshStandardMaterial({color:c,metalness:m,roughness:r})}
function mesh(g,geo,c,x,y,z){let a=new T.Mesh(geo,mat(c));g.add(a);a.position.set(x,y,z);return a}
function box(g,c,w,h,d,x=0,y=0,z=0,b=0){return mesh(g,b?new RoundedBoxGeometry(w,h,d,2,b):new T.BoxGeometry(w,h,d),c,x,y,z)}
function cyl(g,c,r,d,x=0,y=0,z=0){let a=mesh(g,new T.CylinderGeometry(r,r,d,80),c,x,y,z);a.rotation.x=pi/2;return a}
function tor(g,c,r,d,x,y,z){return mesh(g,new T.TorusGeometry(r,d,8,90),c,x,y,z)}
const lit=color=>new T.MeshBasicMaterial({color})
const graphite=0x202431,dark=0x090b13,steel=0x848897,silver=0xc6cbde,edge=0x383c4b
function graphic(mode){
let c=document.createElement('canvas');c.width=mode==="wave"?1500:1000;c.height=mode==="wave"?843:562;let ctx=c.getContext('2d'),w=c.width,h=c.height
ctx.scale(w/1000,h/562)
let gradient=(x,y,a,b,stops)=>{let g=ctx.createLinearGradient(x,y,a,b);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g}
ctx.fillStyle=gradient(0,0,800,550,['#040825','#161250','#25105c','#080924']);ctx.fillRect(0,0,1000,562)
if(mode=='wave'){
function glow(x,y,r,c){let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,1000,562)}
glow(870,10,510,'#c439cd');glow(40,400,530,'#4623ea')
function folds(a,b,y,A,B,C,D,colors){
for(let i=0;i<420;i++){
let t=i/420,s=Math.sin(t*pi),v=1-t
ctx.beginPath();ctx.moveTo(-20,a+t*b);ctx.bezierCurveTo(240+130*t,A+s*120,360+180*t,B+C*t,600, y+t*D);ctx.bezierCurveTo(790-140*t,y-240+130*t,900-130*t,10+320*t,1040,-10+t*290)
ctx.lineWidth=1.6;ctx.strokeStyle=gradient(0,0,1000,40,colors);ctx.globalAlpha=(.048+.34*(1-t)**3)*(.5+Math.random()*.6)
ctx.stroke()}}
ctx.globalCompositeOperation='lighter'
folds(235,300,222,60,525,-390,152,['#155dff','#3e9bff','#5342ff','#fc59ff','#ff936d'])
folds(340,320,345,120,560,-70,-85,['#009bff','#626aff','#8e22fa','#db1292','#ff8044'])
ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'
for(let j=0;j<3;j++){
let colors=[['#42eaff','#baf7ff','#858cff','#ffabf4','#ff9042'],['#0864ff','#38b5ff','#b683ff','#ff39e4','#ffb77b'],['#240a8d','#2016be','#695cff','#f965ff','#ff9481']][j]
for(let i=0;i<270;i++){let t=i/270;ctx.beginPath();ctx.moveTo(-10,210+135*j+t*230);ctx.bezierCurveTo(265,20+140*j+t*230,325,610+50*j-t*300,590,251+95*j+t*120);ctx.bezierCurveTo(745,40+78*j+t*340,800,15+110*j+t*80,1010,-8+j*99+t*80)
ctx.lineWidth=1.7;ctx.globalAlpha=(i%7===0?.85:.48)*(1-t)**3;ctx.strokeStyle=gradient(0,0,1000,0,colors);ctx.stroke()}}
}else if(mode==='rgb'){
for(let x=0;x<1000;x+=6){ctx.fillStyle=['#ff466e','#42efa3','#4280ff'][x/6%3];ctx.fillRect(x,0,4.8,562)}
ctx.fillStyle='#111627';for(let i=0;i<562;i+=19)ctx.fillRect(0,i,1000,2)
}else if(mode==='lc'){
ctx.fillStyle=gradient(0,0,960,550,['#38ecd1','#317beb','#824ac9']);ctx.fillRect(0,0,1000,562);ctx.fillStyle='#a1f9ff'
for(let x=0;x<1000;x+=34)for(let y=0;y<562;y+=34){ctx.beginPath();ctx.ellipse(x,y,4,13,x*.01+y*.006,0,7);ctx.fill()}
}else{ctx.fillStyle=gradient(0,0,930,530,['#abbdef','#373e64','#7a83b9']);ctx.fillRect(0,0,1000,562)
ctx.fillStyle='#0004';for(let i=-560;i<1050;i+=9)ctx.fillRect(i,0,3,562)}
if(mode==='wave'){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1
 let shine=ctx.createLinearGradient(0,0,700,390)
 ;[[0,'#cee7ff36'],[.47,'#ffffff08'],[.48,'#ffffff00'],[1,'#ffffff00']].forEach(([t,c])=>shine.addColorStop(t,c))
 ctx.fillStyle=shine;ctx.fillRect(0,0,1000,562)}
 let tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8;return new T.MeshBasicMaterial({map:tex})}
let wallpaper
function screen(g,part=-1){
if(part<1){
box(g,graphite,8.2,4.78,.23,0,0,-.17,.085)
box(g,edge,7.99,4.53,.39,0,.03,-.33,.18)
box(g,steel,.6,3,.42,0,-2.36,-.45,.09)
box(g,graphite,.44,2.95,.28,0,-2.36,-.37,.05)
box(g,edge,3.98,.14,2.02,0,-3.84,-.32,.062)
box(g,steel,4.01,.058,2.04,0,-3.89,-.32,.026)
box(g,dark,3.85,.06,1.94,0,-3.94,-.32,.028)
}
if(part===0)return
if(part===-1||part===5){
box(g,dark,8.14,4.73,.14,0,0,0,.05)
mesh(g,new T.PlaneGeometry(8,4.5),wallpaper,0,.043,.074)
box(g,graphite,8.1,.135,.03,0,-2.286,.073,.012)
box(g,lit(0x9fe5ff),.078,.017,.025,3.79,-2.287,.09)
return}
box(g,part===1?lit(0xe4f6ff):steel,8.04,4.54,.065,0,.043,0,.03)
if(part>1){let f=mesh(g,new T.PlaneGeometry(8,4.5),graphic(['','','pol','lc','rgb'][part]),0,.043,.035);if(part===2)f.rotation.z=pi}
}
function screw(g,x,y,z){cyl(g,steel,.058,.022,x,y,z);for(let i=0;i<2;i++)box(g,dark,.077,.014,.014,x,y,z+.012).rotation.z=i*pi/2}
function fan(g,x){
let p=group(g,x,0,.55)
cyl(p,lit(0x04060d),1.45,.21,0,0,.087);tor(p,steel,1.465,.025,0,0,.073);tor(p,edge,1.497,.033,0,0,.066)
for(let i=0;i<11;i++){
let f=group(p);f.rotation.z=2*pi*i/11
let s=new T.Shape();s.moveTo(.28,-.05);s.bezierCurveTo(.8,.02,1.14,.28,1.31,.48);s.quadraticCurveTo(1.43,.2,1.36,-.05);s.bezierCurveTo(.98,-.26,.65,-.23,.28,-.16);s.closePath()
let b=mesh(f,new T.ExtrudeGeometry(s,{depth:.045,bevelSegments:2,steps:1,bevelSize:.014,bevelThickness:.012}),mat(0x353948,.69,.27),0,0,.307);b.rotation.x=-.38
}
cyl(p,edge,.49,.21,0,0,.29);tor(p,steel,.444,.012,0,0,.4);cyl(p,graphite,.425,.04,0,0,.41)
for(let j=-1;j<2;j++)box(p,silver,.064,j===0?.41:.26,.01,j*.124,0,.435).rotation.z=-.42
}
function chip(g,x,y,z,w=1.35){
box(g,0x126258,w,w,.075,x,y,z,.04)
box(g,steel,w*.73,w*.73,.08,x,y,z+.074,.04)
box(g,0x2d1f58,w*.61,w*.61,.02,x,y,z+.119,.017)
for(let i=-4;i<=4;i++)for(let j of [-1,1])box(g,0xeed884,.063,.043,.03,x+i*w*.092,y+j*w*.42,z+.05)
}
function gpu(g,k=-1){
if(k===0||k===-1){
box(g,0x182b30,7.34,3.18,.12,0,0,-.45,.06)

for(let i=0;i<180;i++){
let x=Math.random()*7.1-3.55,y=Math.random()*2.9-1.45
box(g,0x477466,.02,.4,.012,x,y,-.382)
box(g,i%4?steel:0xcfac73,.05,.03,.025,x,y,-.37)
}
for(let j of [-1,1])for(let i=-4;i<5;i++){
box(g,graphite,.31,.234,.15,j*2.39,i*.316,-.3,.03)
box(g,steel,.31,.23,.162,j*2.8,i*.316,-.3,.03)
cyl(g,edge,.122,.16,j*3.18,i*.316,-.3);cyl(g,silver,.1,.02,j*3.18,i*.316,-.21)
}
box(g,0x362b1c,3.65,.36,.076,-1.34,-1.75,-.45)
for(let i=0;i<62;i++)if(i!==10)box(g,0xffc258,.044,.32,.01,-3.117+i*.058,-1.77,-.404)
box(g,steel,.12,3.92,1.45,-3.78,-.13,-.014,.045)
box(g,silver,.46,.085,1.46,-3.93,1.832,-.014,.036)
for(let i=0;i<4;i++){box(g,graphite,.065,.51,.245,-3.86,-1.25+i*.694,-.33,.025);for(let j=0;j<4;j++)box(g,dark,.02,.085,.65,-3.845,-1.35+i*.694+j*.13,.26)}
}
if(k===1||k===-1){for(let i of [-1,1])for(let j of [-1,1]){
for(let a of [0,1]){
let x=i*(a?1.18:.35),y=j*(a?.36:1.09)
box(g,dark,.59,.56,.14,x,y,-.3,.03);for(let m=-1;m<=1;m++)box(g,steel,.32,.01,.01,x,y+m*.056,-.225)
}
}}
if(k===2||k===-1)chip(g,0,0,-.3,1.35)
if(k===3||k===-1){
box(g,graphite,7.27,3.17,.32,0,0,.082,.08)
for(let j=0;j<100;j++)box(g,j%4?steel:silver,.029,3.28,.47,-3.55+j*.072,0,.125,.01)
for(let j of [-1,1]){for(let i=0;i<2;i++){let c=cyl(g,0xb36a43,.071,6.6,0,j*(1.18+i*.2),.386);c.rotation.set(0,0,pi/2)}}
}
if(k===4||k===-1){
box(g,edge,7.53,3.42,.18,0,0,.55,.136)
box(g,graphite,7.41,3.32,.155,0,0,.645,.075)
for(let j of [-1,1]){
fan(g,j*1.814)
for(let i of [-1,1]){
screw(g,j*3.45,i*1.36,.74)
box(g,steel,.124,.94,.06,j*.39,i*1.197,.74,.025).rotation.z=j*i*.49
box(g,edge,.16,1.37,.06,j*3.37,i*.774,.74,.022).rotation.z=-j*i*.34
}
for(let i=-3;i<4;i++)box(g,dark,.047,.62,.045,j*.112,i*.001,.74,.01).rotation.z=-.12
box(g,lit(0x9980ff),2.72,.035,.065,j*1.96,1.698,.452,.013)
box(g,steel,3.17,.018,.12,j*1.96,-1.69,.448,.008)
}
}}

const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),qrot=(x,y)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,0))
function backScrew(p,x,y,z){
 let s=group(p,x,y,z);s.rotation.y=pi;screw(s,0,0,0)
}
function stripes(p,count,x,y,z,w,h,dx,dy,color=dark){
 for(let i=0;i<count;i++)box(p,color,w,h,.025,x+i*dx,y+i*dy,z,.008)
}
function baseLCD(p,i){
 if(i===6||i===0){
 screen(p,0)
 const c=p.children.slice()
 if(i===6){
 p.remove(c[0],c[1])
 box(p,edge,1.3,1.32,.19,0,-.18,-.64,.075)
 cyl(p,steel,.46,.165,0,-.18,-.756)
 cyl(p,graphite,.35,.17,0,-.18,-.766)
 box(p,edge,.61,2.4,.28,0,-1.62,-.69,.06)
 for(let s of [-1,1])for(let t of [-1,1])backScrew(p,s*.52,t*.51-.18,-.74)
 return
 }
 p.remove(...c.slice(2));for(let s of [-1,1]){box(p,graphite,8.2,.09,.43,0,s*2.35,.143,.025);box(p,graphite,.09,4.68,.43,s*4.055,0,.143,.025)}
 box(p,graphite,6.45,3.54,.085,0,.03,-.527,.038)
 for(let s of [-1,1]){
 stripes(p,28,s*1.89-1.08,1.26,-.577,.04,.5,.08,0)
 stripes(p,22,s*1.96-.82,-1.43,-.577,.04,.285,.08,0)
 for(let t of [-1,1])backScrew(p,s*3.58,t*1.77,-.534)
 }
 box(p,dark,2.11,.58,.047,1.86,-.77,-.588,.02)
 for(let k=0;k<3;k++){
 let x=1.25+k*.625
 box(p,steel,.46,.23,.05,x,-.78,-.61,.02)
 box(p,dark,.392,.16,.054,x,-.78,-.62,.02)
 stripes(p,10,x-.15,-.79,-.652,.016,.047,.033,0,0xd4a45e)
 }
 cyl(p,steel,.18,.04,-2.62,-.75,-.58);cyl(p,dark,.136,.045,-2.62,-.75,-.59)
 for(let j of [-1,1])for(let k of [-1,1])backScrew(p,j*.53,k*.53-.18,-.579)
 return
 }
 screen(p,i)
 if(i===1){
 box(p,steel,8.05,4.55,.03,0,.043,-.043,.012)
 for(let j=-5;j<=5;j++)stripes(p,18,-3.69,j*.396,-.068,.17,.105,.434,0,lit(0xe4f6ff))
 }else if(i<5){
 let face=p.children[1]
 let back=mesh(p,face.geometry,face.material,0,.043,-.035);back.rotation.y=pi
 }else{
 box(p,edge,8,4.53,.022,0,.043,-.077)
 stripes(p,3,-.17,-2.16,-.095,.075,.29,.17,0,0xbf8733)
 }
}
function baseGPU(p,i){
 if(i===5){
 box(p,edge,7.3,3.2,.09,0,0,-.55,.04)
 box(p,graphite,7.17,3.07,.05,0,0,-.608,.024)
 for(let s of [-1,1]){
 for(let t of [-1,1]){backScrew(p,s*3.43,t*1.35,-.641);backScrew(p,s*.72,t*.72,-.644)}
 for(let j=0;j<14;j++)box(p,dark,.084,1.51,.021,s*(1.4+j*.125),0,-.638,.01).rotation.z=-.34
 }
 box(p,steel,1.18,1.16,.024,0,0,-.647,.011)
 box(p,dark,.91,.89,.036,0,0,-.658,.014)
 for(let i=-1;i<=1;i++)box(p,0xb7b2f3,.085,.47,.03,i*.17,0,-.689).rotation.z=.42
 return
 }
 gpu(p,i)
 if(i===0){
 for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++)box(p,steel,.05,.04,.016,j*.101,k*.101,-.519)
 for(let j of [-1,1])for(let k of [-1,1])backScrew(p,j*.72,k*.72,-.522)
 for(let i=0;i<62;i++)if(i!==10)box(p,0xffc258,.044,.32,.01,-3.117+i*.058,-1.77,-.494)
 box(p,graphite,.94,.33,.51,2.88,1.45,-.08,.04)
 for(let j=0;j<4;j++)for(let k=0;k<2;k++)box(p,dark,.151,.02,.15,2.56+j*.21,1.625,-.2+k*.224)
 }
 if(i===1){
 let chips=p.children.slice()
 for(let x of chips){if(x.position.z!==-.3)continue
 for(let j=-2;j<=2;j++)stripes(p,5,x.position.x-.18,x.position.y+j*.09,-.376,.045,.045,.09,0,0xcca364)}
 }
 if(i===2){for(let j=-7;j<=7;j++)stripes(p,15,-.57,j*.081,-.345,.041,.041,.081,0,0xd6ac60)}
 if(i===3){box(p,0xd18a53,1.46,1.45,.055,0,0,-.112,.022)
 for(let j of [-1,1]){for(let k=0;k<3;k++){let tube=cyl(p,0xc17b4e,.06,6.85,0,j*(.88+.2*k),-.101);tube.rotation.set(0,0,pi/2)}}}
 if(i===4){for(let j of [-1,1]){
 cyl(p,dark,1.39,.025,j*1.815,0,.443)
 for(let k=0;k<8;k++){let a=group(p,j*1.815,0,.415);a.rotation.z=k*pi/4;box(a,edge,.08,1.23,.045,0,.79,0,.02)}
 cyl(p,steel,.424,.075,j*1.815,0,.39);cyl(p,dark,.35,.064,j*1.815,0,.347)
 }}
}

// Fine-grained finishes and component markings
const metals={},textures={}
function surface(name,color,metal,rough,brush=false){
 if(metals[name])return metals[name]
 let m=mat(color,metal,rough)
 if(brush){
 let t=paint(512,512,(c,w,h)=>{
 c.fillStyle='#eee';c.fillRect(0,0,w,h)
 for(let y=0;y<h;y++){c.fillStyle='rgba(0,0,0,'+Math.random()*.12+')';c.fillRect(0,y,w,1)}
 for(let j=0;j<8000;j++){c.fillStyle=Math.random()>.5?'#ffffff30':'#00000018';c.fillRect(Math.random()*w,Math.random()*h,Math.random()*35,1)}
 })
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1,2)
 m.map=t
 }
 return metals[name]=m
}
function paint(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h
 draw(c.getContext('2d'),w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=6;return t
}
const satin=surface('satin',0x90949e,.84,.30,true),alloy=surface('alloy',0x535765,.78,.28,true),plastic=surface('poly',0x151721,.13,.46),black=surface('black',0x06080c,.18,.55),gun=surface('gun',0x373a42,.76,.32,true),chrome=surface('ch',0xc6cad6,.9,.20),cu=surface('cu',0xd27c4b,.85,.25),gold=surface('au',0xe8b04a,.73,.32)
const violet=lit(0xc8beff),ice=lit(0x99dbff)
function decal(g,w,h,x,y,z,draw,rotate=0,light=false){
 let t=paint(1024,Math.max(32,Math.round(1024*h/w)),draw)
 let m=light?new T.MeshBasicMaterial({map:t}):new T.MeshStandardMaterial({map:t,metalness:.18,roughness:.48})
 m.alphaTest=.32
 let a=mesh(g,new T.PlaneGeometry(w,h),m,x,y,z);a.rotation.y=rotate;return a
}
function label(g,text,w,h,x,y,z,color='#c4c6ce',angle=0){
 return decal(g,w,h,x,y,z,(c,W,H)=>{c.fillStyle=color;c.font='600 '+Math.floor(H*.78)+'px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(text,W/2,H*.54,W*.99)},angle)
}
function emblem(g,x,y,z,scale,c){
 for(let j=-1;j<2;j++)box(g,c,.18*scale,(j?.70:1)*scale,.012,x+j*.295*scale,y,z,.005).rotation.z=-.37
}
function profile(p,shape,d,z,c,b=.01){
 return mesh(p,new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:44}),c,0,0,z)
}
function poly(pts){let s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s}
function oct(w,h,a){return poly([[-w/2+a,h/2],[w/2-a,h/2],[w/2,h/2-a],[w/2,-h/2+a],[w/2-a,-h/2],[-w/2+a,-h/2],[-w/2,-h/2+a],[-w/2,h/2-a]])}
function roundhole(s,x,y,r){let h=new T.Path();h.absarc(x,y,r,0,pi*2,false);s.holes.push(h)}
function slot(s,x,y,w,h,r){
 let q=new T.Path(),l=x-w/2,t=y+h/2,b=y-h/2,rt=x+w/2
 q.moveTo(l+r,b);q.lineTo(rt-r,b);q.quadraticCurveTo(rt,b,rt,b+r);q.lineTo(rt,t-r);q.quadraticCurveTo(rt,t,rt-r,t);q.lineTo(l+r,t);q.quadraticCurveTo(l,t,l,t-r);q.lineTo(l,b+r);q.quadraticCurveTo(l,b,l+r,b);q.closePath();s.holes.push(q)
}
function socket(p,x,y,z,sz=1){
 const q=group(p,x,y,z);q.scale.setScalar(sz)
 cyl(q,black,.091,.011);tor(q,gun,.075,.011,0,0,.006)
 cyl(q,alloy,.056,.021,0,0,.012);let a=mesh(q,new T.CylinderGeometry(.032,.032,.006,6),black,0,0,.024);a.rotation.x=pi/2
}
function pipe(g,points,r,c){
 let path=new T.CatmullRomCurve3(points.map(v=>vec(...v)))
 return mesh(g,new T.TubeGeometry(path,Math.max(18,points.length*5),r,10,false),c,0,0,0)
}
function grill(p,x,y,z,cols,rows,step,r,c=black){
 let peg=new T.CylinderGeometry(r,r,.012,6)
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
 let a=mesh(p,peg,c,x+(j-cols/2+(i%2?.72:.22))*step,y+(i-(rows-1)/2)*step*.87,z);a.rotation.x=pi/2
 }
}
function connector(p,x,y,z,type,scale=1){
 let g=group(p,x,y,z);g.scale.setScalar(scale)
 let hd=type==='HDMI',us=type==='USB'
 let shape=hd?poly([[-.31,.119],[.31,.119],[.31,-.034],[.237,-.12],[-.237,-.12],[-.31,-.034]]):us?oct(.55,.23,.025):poly([[-.32,.14],[.32,.14],[.32,-.042],[.225,-.139],[-.32,-.139]])
 profile(g,shape,.028,0,satin,.008)
 const core=profile(g,shape,.02,.025,black,.006);core.scale.set(.91,.8,1)
 box(g,us?0x215acf:graphite,.447,.038,.023,0,.006,.052,.007)
 for(let j=0;j<14;j++)box(g,gold,.013,.024,.015,-.195+j*.03,.016,.067)
}
// Nine swept airfoils on a common spindle. Every rotor has its own moving local frame.
function airfoil(){
 let pts=[],uv=[],idx=[],rows=20,cols=9
 for(let side=0;side<2;side++)for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
 let t=i/rows,v=j/cols,w=v-.5
 let radius=.35+t*(1.025-.032*w*w)
 let angle=-.04+.48*t*t-.11*t+w*(.70-.22*t+.15*Math.sin(pi*t))
 let height=.098*Math.sin(pi*v)+w*(.217-.056*t)+.014*Math.sin(t*pi)+side*.012
 pts.push(radius*Math.cos(angle),radius*Math.sin(angle),height)
 uv.push(t,v)
 if(i&&j){let n=pts.length/3-1,a=n-cols-2,b=n-cols-1
 if(side)idx.push(a,b,n,a,n,n-1);else idx.push(a,n,b,a,n-1,n)}
 }
 let block=(rows+1)*(cols+1)
 function close(a,b){idx.push(a,b,b+block,a,b+block,a+block)}
 for(let i=0;i<rows;i++){let k=i*(cols+1);close(k,k+cols+1);close(k+cols*2+1,k+cols)}
 for(let j=0;j<cols;j++){let k=rows*(cols+1)+j;close(j+1,j);close(k,k+1)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();return geo
}
function rotor(){
 let p=new T.Group(),blade=airfoil(),bakelite=mat(0x282c34,.44,.32)
 bakelite.side=T.DoubleSide
 for(let j=0;j<9;j++){
 let b=group(p);b.rotation.z=j*pi*2/9
 mesh(b,blade,bakelite,0,0,0)
 }
 cyl(p,plastic,.444,.222,0,0,.034);tor(p,gun,.427,.019,0,0,.131)
 cyl(p,gun,.392,.023,0,0,.146);tor(p,chrome,.372,.006,0,0,.159)
 cyl(p,black,.347,.015,0,0,.163)
 for(let i=0;i<5;i++)tor(p,gun,.279+i*.012,.003,0,0,.173)
 emblem(p,0,0,.179,.345,silver)
 return merged(p)
}
function coolerCover(p){
 let face=oct(7.46,3.33,.263)
 for(let s of [-1,1])roundhole(face,1.817*s,0,1.474)
 profile(p,face,.184,.491,plastic,.031)
 const outer=oct(7.43,3.26,.227)
 for(let s of [-1,1])roundhole(outer,s*1.817,0,1.53)
 profile(p,outer,.047,.705,gun,.012)
 for(let side of [-1,1]){
 let x=1.817*side
 tor(p,black,1.484,.053,x,0,.706);tor(p,satin,1.526,.012,x,0,.754)
 tor(p,black,1.46,.032,x,0,.492)
 for(let i=0;i<5;i++){
 let arm=group(p,x,0,.442);arm.rotation.z=2*pi*i/5
 box(arm,plastic,.101,1.27,.063,.072,.907,0,.014).rotation.z=.104
 }
 cyl(p,black,.458,.105,x,0,.412);cyl(p,alloy,.374,.019,x,0,.352)
 cyl(p,plastic,.34,.018,x,0,.339)
 label(p,'DC 12V',.41,.108,x,0,.323,'#a8aabd',pi)
 for(let ysign of [-1,1]){
 let q=group(p);q.scale.set(side,ysign,1)
 const wing=poly([[.025,1.635],[1.51,1.635],[1.02,1.415],[.63,1.128],[.398,.788],[.248,.402],[.063,.525]])
 profile(q,wing,.043,.762,alloy,.012)
 const flank=poly([[3.71,.292],[3.707,1.366],[3.45,1.623],[2.368,1.623],[2.865,1.334],[3.225,.94],[3.39,.602]])
 profile(q,flank,.051,.761,alloy,.014)
 profile(q,poly([[3.716,.421],[3.716,1.367],[3.46,1.63],[3.027,1.63],[3.375,1.41]]),.04,.824,satin,.007)
 profile(q,poly([[.018,1.636],[.754,1.636],[.18,.862]]),.04,.814,satin,.007)
 box(q,black,.12,1.06,.032,.524,1.2,.815,.014).rotation.z=-.59
 box(q,violet,.043,.98,.016,.524,1.2,.84,.007).rotation.z=-.59
 for(let z=0;z<5;z++)box(q,black,.047,.185,.021,3.59-z*.059,.646+z*.138,.82,.009).rotation.z=-.51
 socket(q,3.235,1.339,.826,.92)
 socket(q,.928,1.51,.817,.68)
 }
 const lip=group(p);lip.position.set(0,side*1.679,.51);lip.rotation.x=-side*pi/2
 box(lip,plastic,6.97,.45,.06,0,0,0,.027)
 box(lip,gun,6.73,.34,.035,0,.015,.045,.017)
 for(let k=0;k<11;k++)box(lip,black,.072,.264,.017,2.1+k*.11,0,.066,.007).rotation.z=-.33
 box(lip,lit(0x9c93ff),2.02,.04,.019,-1.92,.025,.075,.008)
 label(lip,'B I L D T E C H N I K',2.45,.24,.455,0,.07,'#e3e3ed')
 }
 for(let i=0;i<7;i++)box(p,black,.225,.064,.024,0,(i-3)*.116,.77,.011).rotation.z=-.2
}
function heatSink(p){
 const fins=mat(0x818592,.84,.42)
 for(let i=0;i<112;i++){
 let x=-3.535+i*.0637
 if(Math.abs(x)<.14)continue
 box(p,fins,.022,3.16,.502,x,0,.084)
 box(p,satin,.027,3.16,.026,x,0,.33)
 for(let s of [-1,1])box(p,alloy,.044,.036,.49,x,s*1.574,.081)
 }
 box(p,0x90472c,1.77,1.66,.088,0,0,-.157,.034)
 box(p,cu,1.56,1.47,.025,0,0,-.21,.012)
 for(let j=0;j<3;j++)for(let s of [-1,1]){
 const y=s*(.87+j*.26),d=3.63-j*.044
 pipe(p,[[-.27,s*(.19+j*.18),-.15],[s*1.2,y,-.132],[s*2.7,y,-.133],[s*d,y,.009],[s*3.47,y,.2],[0,y,.19],[-s*3.5,y,.195]],.075,cu)
 }
 for(let s of [-1,1]){
 box(p,gun,.073,3.14,.36,s*.075,0,.074,.025)
 box(p,satin,7.18,.06,.13,0,s*1.475,-.155,.017)
 for(let t of [-1,1]){cyl(p,chrome,.088,.097,s*.97,t*.861,-.186);backScrew(p,s*.97,t*.861,-.242)}
 }
}

function circuits(c,w,h){
 c.fillStyle='#112427';c.fillRect(0,0,w,h)
 for(let j=0;j<390;j++){
 let x=Math.random()*w,y=Math.random()*h
 c.strokeStyle=['#264039','#233932','#254340','#0c1518'][j%4];c.lineWidth=1.3
 c.beginPath();c.moveTo(x,y)
 for(let n=0;n<3;n++){let l=15+Math.random()*79;let a=Math.floor(Math.random()*8)*pi/4;x+=Math.cos(a)*l;y+=Math.sin(a)*l;c.lineTo(x,y)}c.stroke()
 c.fillStyle='#83734b';c.beginPath();c.arc(x,y,2,0,2*pi);c.fill()
 }
 c.lineWidth=.84;c.strokeStyle='#d5dad3';c.font='7px monospace'
 for(let i=0;i<220;i++){
 let x=Math.random()*w,y=Math.random()*h;c.strokeRect(x,y,18,8);c.fillStyle='#cccbc0'
 if(i%3===0)c.fillText('R'+i,x,y-3)
 c.fillStyle='#a1a7ad';c.fillRect(x+1,y+1,4,6);c.fillRect(x+13,y+1,4,6)
 c.fillStyle='#322d22';c.fillRect(x+5,y+1,8,6)
 }
}
function board(p){
 box(p,0x1b2b26,7.34,3.18,.103,0,0,-.45,.048)
 for(let s of [-1,1]){
 decal(p,7.28,3.13,0,0,-.45+s*.057,circuits,s===-1?pi:0)
 for(let t of [-1,1]){
 let x=1.73*s,y=1.393*t
 tor(p,gold,.091,.012,x,y,-.378);cyl(p,black,.072,.014,x,y,-.381)
 }
 }
 const copper=mat(0xb8893c,.58,.47)
 for(let j=-10;j<=10;j++)for(let k=-10;k<=10;k++)box(p,copper,.035,.035,.017,j*.058,k*.058,-.388)
 for(let j=-8;j<=8;j++)for(let k of [-1,1]){
 box(p,alloy,.049,.097,.038,j*.083,k*.73,-.373)
 box(p,black,.187,.055,.033,k*1.83,j*.151,-.37)
 }
 for(let s of [-1,1])for(let i=-4;i<=4;i++){
 let y=i*.317
 box(p,black,.267,.24,.064,s*2.15,y,-.344,.017)
 box(p,gun,.335,.268,.127,s*2.58,y,-.316,.019)
 box(p,alloy,.302,.23,.012,s*2.58,y,-.25)
 for(let n=0;n<5;n++)box(p,steel,.033,.016,.028,s*2.15-.104+n*.05,y+.127,-.343)
 cyl(p,plastic,.13,.171,s*3.052,y,-.309);cyl(p,chrome,.115,.028,s*3.052,y,-.219)
 box(p,0x49555d,.14,.012,.014,s*3.052,y,-.2)
 box(p,0x49555d,.012,.14,.014,s*3.052,y,-.2)
 }
 for(let i of [-1,1])for(let j of [-1,1]){
 cyl(p,gold,.093,.017,i*.816,j*.815,-.38)
 cyl(p,dark,.061,.018,i*.816,j*.815,-.368)
 backScrew(p,i*.816,j*.815,-.523)
 }
 box(p,0x433623,3.88,.49,.088,-1.23,-1.796,-.45)
 for(let i=0;i<73;i++)if(i!==10)for(let s of [-1,1])box(p,gold,.043,.411,.009,-3.143+i*.053,-1.813,-.45+s*.047)
 box(p,gun,.096,4.01,1.56,-3.795,-.155,.011,.035)
 box(p,satin,.407,.072,1.56,-3.947,1.875,.011,.027)
 box(p,satin,.055,3.75,1.45,-3.846,-.077,.018,.025)
 let plate=group(p,-3.88,0,.026);plate.rotation.y=-pi/2
 for(let j=0;j<4;j++){
 let y=1.194-j*.775,kind=j===2?'HDMI':'DP'
 let port=group(plate,-.363,y,0);port.rotation.z=pi/2
 connector(port,0,0,.003,kind,.97)
 box(p,steel,.532,.599,.275,-3.47,y,-.255,.033)
 }
 grill(plate,.217,.024,.016,7,30,.113,.048)
 socket(plate,-.36,1.63,.02,.78);socket(plate,-.36,-1.55,.02,.78)
 box(p,plastic,.943,.408,.49,2.822,1.457,-.077,.035)
 for(let k=0;k<4;k++)for(let j=0;j<2;j++){
 let x=2.52+k*.202,z=-.183+j*.205
 box(p,black,.163,.025,.165,x,1.66,z,.01)
 box(p,gold,.046,.017,.041,x,1.673,z)
 }
 box(p,plastic,.44,.121,.074,2.82,1.575,-.342,.015)
}
function gpuPart(p,i){
 if(i===4)return coolerCover(p)
 if(i===3)return heatSink(p)
 if(i===0)return board(p)
 if(i===5){
 let s=oct(7.36,3.14,.186)
 for(let i=0;i<13;i++)slot(s,2.006+i*.112,0,.067,2.14,.03)
 profile(p,s,.075,-.589,gun,.013)
 let q=group(p,0,0,-.601);q.rotation.y=pi
 for(let j of [-1,1]){
 for(let k of [-1,1]){socket(q,j*3.389,k*1.33,0,.86);socket(q,j*.788,k*.798,0,.82)}
 for(let i=0;i<5;i++)box(q,black,.032,1.23,.019,1.5+i*.135,j*.676,.008).rotation.z=-.42
 }
 box(q,black,1.285,1.285,.028,0,0,0,.026)
 box(q,alloy,1.042,1.042,.029,0,0,.024,.014)
 box(q,plastic,.964,.964,.025,0,0,.044,.014)
 emblem(q,0,0,.066,.532,satin)
 box(q,satin,2.27,.026,.014,2.01,-1.131,.013)
 label(q,'B I L D T E C H N I K',2.08,.242,2.28,.769,.023,'#f3f5ff')
 label(q,'GRAPHICS  /  DUAL FAN',1.72,.126,2.426,.474,.022,'#b3bcca')
 return
 }
 baseGPU(p,i)
 if(i===1){
 for(let x of p.children.slice()){
 if(x.position.z!==-.3)continue
 let {x:xx,y:yy}=x.position
 box(p,plastic,.565,.53,.024,xx,yy,-.209,.011)
 label(p,'GDDR',.396,.11,xx,yy+.063,-.194)
 label(p,'MEMORY',.353,.079,xx,yy-.069,-.194)
 cyl(p,gun,.022,.006,xx-.212,yy-.193,-.19)
 }
 }
 if(i===2){
 let t=paint(768,768,(c,w,h)=>{
 let grad=c.createLinearGradient(46,102,624,731)
 ;['#1b2832','#536a7c','#6a71a2','#162739','#433b5f'].forEach((col,i)=>grad.addColorStop(i/4,col))
 c.fillStyle=grad;c.fillRect(0,0,w,h)
 for(let j=0;j<20;j++)for(let i=0;i<18;i++){
 c.strokeStyle='rgba(200,218,250,.13)';c.lineWidth=2;c.strokeRect(i*43,j*39,41,37)
 c.fillStyle=i%4===0?'#abccff18':'#01030a18';c.fillRect(i*43,j*39,40,36)
 }
 })
 let die=mat(0xffffff,.67,.135);die.map=t;box(p,die,.812,.812,.024,0,0,-.157,.01)
 label(p,'GPU',.42,.18,0,.012,-.141,'#e0e5ef')
 for(let j of [-1,1])for(let n=-4;n<=4;n++)box(p,gold,.039,.079,.04,j*.58,n*.115,-.248)
 }
}
function lcdPart(p,i){
 if(i===6){
 // Articulated arm with a real cable pass-through and a two-piece foot
 let stand=oct(.84,3.37,.078);slot(stand,0,-.826,.451,.728,.196)
 profile(p,stand,.36,-1.054,alloy,.029).position.y=-2.102
 let trim=oct(.745,3.27,.068);slot(trim,0,-.827,.457,.742,.211)
 profile(p,trim,.026,-1.092,satin,.016).position.y=-2.102
 box(p,gun,.655,2.168,.363,0,-1.015,-.884,.098)
 box(p,graphite,1.44,1.402,.225,0,-.159,-.687,.105)
 box(p,gun,1.34,1.302,.086,0,-.159,-.836,.039)
 for(let s of [-1,1])for(let k of [-1,1])backScrew(p,s*.51,k*.513-.159,-.889)
 let pivot=group(p,0,-.206,-.923);pivot.rotation.y=pi/2
 cyl(pivot,plastic,.267,1.153);for(let t of [-1,1]){cyl(pivot,satin,.24,.041,0,0,t*.573);cyl(pivot,gun,.184,.042,0,0,t*.596)}
 for(let j of [-1,1])box(p,black,.027,1.35,.03,j*.286,-1.251,-1.068)
 let base=group(p,0,-3.854,-.321);base.rotation.x=-pi/2
 profile(base,oct(3.88,2.478,.26),.086,-.041,satin,.041)
 profile(base,oct(3.835,2.43,.245),.048,.058,alloy,.018)
 profile(base,oct(3.79,2.382,.238),.041,-.117,black,.018)
 box(base,gun,1.022,.613,.075,0,.57,.13,.033)
 for(let s of [-1,1])for(let k of [-1,1]){box(base,plastic,.424,.183,.034,s*1.427,k*.939,-.154,.017);backScrew(base,s*.78,k*.545,-.155)}
 return
 }
 if(i===0){
 box(p,plastic,8.205,4.775,.18,0,0,-.173,.073)
 box(p,gun,8.153,4.706,.084,0,0,-.296,.036)
 box(p,graphite,7.884,4.483,.267,0,.011,-.399,.13)
 box(p,plastic,7.44,4.116,.122,0,.014,-.51,.06)
 for(let s of [-1,1]){
 box(p,gun,8.185,.064,.658,0,s*2.361,.076,.027)
 box(p,gun,.063,4.68,.658,s*4.075,0,.076,.028)
 for(let t of [-1,1]){
 let rear=group(p,s*3.454,t*1.799,-.584);rear.rotation.y=pi;socket(rear,0,0,0,.81)
 }
 }
 let rear=group(p,0,0,-.579);rear.rotation.y=pi
 for(let j=0;j<87;j++)box(rear,black,.039,.141,.024,-3.177+j*.074,1.811,.006,.009)
 for(let s of [-1,1]){
 for(let j=0;j<36;j++)box(rear,black,.035,.183,.021,s*(1.135+j*.059),-1.752,.003,.008)
 for(let t of [-1,1])socket(rear,s*.516,t*.516-.16,.009,.815)
 }
 label(rear,'B I L D T E C H N I K',2.38,.239,0,1.248,.021,'#a8acb3')
 box(rear,gun,3.07,.72,.041,-1.973,-.859,.012,.02)
 box(rear,black,2.99,.62,.045,-1.973,-.859,.026,.018)
 ;['HDMI','DP','USB'].forEach((n,j)=>{
 let x=-2.83+j*.85;connector(rear,x,-.928,.062,n,.943)
 label(rear,n==='DP'?'DisplayPort':n,.726,.123,x,-.647,.067,'#e2e4e9')
 })
 cyl(rear,gun,.173,.06,2.782,-.99,.044);cyl(rear,black,.13,.034,2.782,-.99,.089)
 cyl(rear,satin,.039,.023,2.782,-.99,.115);label(rear,'DC IN',.53,.145,2.782,-.666,.041)
 decal(rear,1.427,.58,1.575,-.919,.021,(c,w,h)=>{
 c.fillStyle='#25262a';c.fillRect(0,0,w,h);c.fillStyle='#d1d1d2';c.font='bold 62px Arial';c.fillText('LCD MONITOR',42,82)
 c.font='36px monospace';c.fillText('27”   |   IPS   |   QHD',42,149);c.fillText('B I L D T E C H N I K',42,339)
 for(let j=0;j<146;j++)c.fillRect(44+j*6,186,1+Math.random()*4,82)
 })
 cyl(rear,gun,.115,.083,3.393,-1.31,.059);cyl(rear,plastic,.091,.057,3.393,-1.31,.123)
 for(let s of [-1,1])for(let k of [-1,1]){cyl(p,gun,.101,.092,s*3.725,k*2.012,-.038);screw(p,s*3.725,k*2.012,.011)}
 return
 }
 baseLCD(p,i)
 if(i===5){
 box(p,plastic,8.132,.172,.028,0,-2.293,.096,.011)
 box(p,alloy,8.112,.014,.028,0,-2.368,.116)
 label(p,'B I L D T E C H N I K',1.15,.093,0,-2.296,.116,'#e9edf4')
 box(p,ice,.079,.021,.017,3.83,-2.299,.12,.007)
 for(let k=0;k<4;k++)box(p,graphite,.099,.063,.133,3.033+k*.17,-2.399,-.036,.02)
 for(let k=0;k<7;k++){
 let x=k*.672-2.016
 box(p,0xb87c35,.415,.205,.016,x,-2.126,-.107,.007)
 for(let n=0;n<12;n++)box(p,gold,.011,.191,.005,x-.167+n*.03,-2.126,-.119)
 }
 }
 if(i>1&&i<5)for(let j=0;j<10;j++)box(p,gun,.184,.074,.038,-3.555+j*.798,-2.227,.034,.009)
}


function merged(p){
 p.updateMatrixWorld(true)
 const mats=new Map(),res=new T.Group()
 p.traverse(o=>{
 if(!o.isMesh)return
 let m=o.material,key=[m.type,m.color.getHex(),m.metalness,m.roughness,m.map?.uuid].join('/')
 if(!mats.has(key))mats.set(key,{m,items:[]})
 let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
 g.applyMatrix4(o.matrixWorld)
 if(o.matrixWorld.determinant()<0){
 for(let attr of Object.values(g.attributes)){
 let a=attr.array,n=attr.itemSize
 for(let j=0;j<a.length;j+=3*n)for(let k=0;k<n;k++){
 let t=a[j+k];a[j+k]=a[j+n+k];a[j+n+k]=t
 }}}
 mats.get(key).items.push(g)
 })
 for(const {m,items} of mats.values()){let geo=mergeGeometries(items);res.add(new T.Mesh(geo,m));items.forEach(t=>t.dispose())}
 return res
}
function build(g){
 let rotors=[],parts=[],node=new T.Group(),scene=new T.Scene()
 scene.environment=env;scene.environmentIntensity=.72
 scene.add(node);scene.add(new T.HemisphereLight(0xe4eaff,0x434964,.21))
 for(let [c,n,x,y,z] of [[0xf2f6ff,2.33,-3,6,4],[0xaa95ff,3.17,3,1,-2],[0x8dbdff,1.72,-4,-1,0]]){
 let l=new T.DirectionalLight(c,n);l.position.set(x,y,z);scene.add(l)}
 for(let i=0;i<([7,8,7,5][g]||1);i++){
 const object=createUnit(g,i)
 if(g===1&&i===4){
 let first=rotor()
 for(let dir of [-1,1]){
 let moving=dir===-1?first:first.clone()
 moving.position.set(dir*1.817,0,.678)
 moving.rotation.z=dir*.13
 object.add(moving);rotors.push(moving)
 }
 }
 const bounds=new T.Box3().setFromObject(object),center=bounds.getCenter(vec())
 let z=g>3?0:g===3?[0,-.17,-.08,.015,0][i]:g===2?0:g?[0,0,0,.05,.12,-.07,0,0][i]:[0,.021,.096,.171,.246,.36,0][i]
 let depth=g>3?0:g===3?[-6,-3,0,3,6][i]:g===2?[-11,-6.8,-1.62,0,2.1,5.1,8.35][i]:g?[-5.35,-2.18,.66,3.64,6.45,-8.34,-5.35,-5.35][i]:[-7,-4.2,-1.4,1.4,4.2,7,-9.6][i]
 z=seatLayer(g,i,z);object.userData.part=i;node.add(object)
 parts.push({object,bounds,center,z,depth})
 }
 return {node,parts,scene,rotors}
}
function prepare(g){
 if(!renderer){
 let c=document.createElement('canvas'),gl=c.getContext('webgl2',{alpha:true,antialias:true})
 if(!gl)throw Error('Kein WebGL 2')
 renderer=new T.WebGLRenderer({canvas:c,context:gl,alpha:true,antialias:true})
 let pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
 env=pm.fromScene(room,.04).texture;room.dispose();pm.dispose()
 }
 if(!wallpaper)wallpaper=graphic('wave')
 return cache[g]??=build(g)
}
window.view3D=function(g,host,{change,pins,fail,process=false}){
 const {node,parts,scene,rotors}=prepare(g),c=renderer.domElement,cam=new T.OrthographicCamera(-1,1,1,-1,.1,140)
 cam.position.z=60;cam.updateMatrixWorld()
 c.className='orbit';c.tabIndex=0;c.setAttribute('aria-label','3D-Modell. Mit der Maus oder den Pfeiltasten drehen, mit Plus und Minus zoomen.')
 host.prepend(c)
 const ray=new T.Raycaster(),pointers=new Map(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let factor=1;let powered=!reduce,rotorTime=0;let mode=-1,spread=0,zoom=1,spin=false,offsetX=0,offsetY=0,last=0,anim=null,request=0,drag=null,stopped=false,width=0,height=0
 const baseAngles=m=>g===12?qrot(.228,1.016):g>=9?qrot(.3,-.17):g>=4?qrot(.35,.68):g===2?(m===-1?qrot(.172,.696):m===-2?qrot(.25,1.08):qrot(.28,.65)):g===3&&m===-1?qrot(.23,-.52):m===-2?qrot(.25,1.04):m===-1?qrot(g?.16:.155,g?.46:-.368):qrot(.24,m===5&&g?pi+.39:m===0&&!g?pi+.31:.42)
 node.quaternion.copy(baseAngles(-1))
 function refresh(){if(!request&&!stopped)request=requestAnimationFrame(draw)}
 function rotate(x,y){node.quaternion.premultiply(qrot(y,x)).normalize();refresh()}
 function speed(z){zoom=T.MathUtils.clamp(z,.62,4.5);if(zoom<=1){offsetX=0;offsetY=0}refresh()}
 function turn(on){spin=on;change(mode,spin);refresh()}
 function stopMotion(){if(spin)turn(false);if(anim)anim.manual=true}
 function show(m,reset=false){
 if(m>=parts.length||m< -2)return;focus(-1)
 let was=mode;mode=m;spin=false;zoom=1;offsetX=offsetY=0
 anim={start:performance.now(),from:spread,to:m===-2?1:0,rot:node.quaternion.clone(),target:baseAngles(m),duration:reduce?0:(m<0&&was<0&&!reset?820:460)}
 if(m>=0||was>=0){spread=anim.to;anim.from=spread;node.quaternion.copy(anim.target);anim=null}
 parts.forEach(({object},i)=>object.visible=m<0||m===i)
 change(mode,spin);refresh()
 }
 function fit(){
 const union=new T.Box3(),view=new T.Box3(),rect=new T.Box3(),turn=new T.Matrix4().makeRotationFromQuaternion(node.quaternion)
 for(let item of parts){
 let {object,z,depth,bounds}=item
 if(!object.visible)continue
 object.position.z=T.MathUtils.lerp(z,depth,spread)
 rect.copy(bounds).translate(object.position)
 union.union(rect);view.union(rect.applyMatrix4(turn))
 }
 node.position.copy(view.getCenter(vec())).negate()
 let span=view.getSize(vec()),u=union.getSize(vec()),ratio=width/height
 let base=Math.max(u.x/ratio,u.y,u.z/ratio)
 let h=Math.max(span.x/ratio,span.y,base*.93)*(1.13+spread*.035)
 let half=h/(2*zoom)
 node.position.x+=offsetX*2*half*ratio;node.position.y-=offsetY*2*half
 cam.left=-half*ratio;cam.right=half*ratio;cam.top=half;cam.bottom=-half;cam.updateProjectionMatrix()
 }
 function draw(now){
 request=0
 if(stopped||!width||!height)return
 const running=g===1&&powered&&parts[4].object.visible
 if(running&&!anim&&!spin&&!drag&&now-last<27){refresh();return}
 if(running){turnFans(rotors,factor*Math.min(58,now-rotorTime));rotorTime=now}
 if(anim){
 let f=anim.duration?Math.min(1,Math.max(0,(now-anim.start)/anim.duration)):1
 let t=f*f*(3-2*f);spread=anim.from+(anim.to-anim.from)*t
 if(!anim.manual)node.quaternion.slerpQuaternions(anim.rot,anim.target,t)
 if(f>=1)anim=null
 }
 if(spin)rotate(Math.min(now-last,50)*.00057,0)
 last=now;fit()
 renderer.render(scene,cam)
 if(mode===-2&&spread>.96&&zoom<=1.17&&!spin){
 const marks=parts.map(({object,center},i)=>{
 let pt=center.clone();if(g===2&&i===1)pt.y=-2.185;if(g===3&&i<4)pt.x=-1.05
 if(!g&&i===6)pt.y=-3.48;else if(!g&&i<5)pt.x=-1.24
 if(g===1&&i===1){pt.x=.35;pt.y=1.1}
 if(g===1&&i===0)pt.x=-1.52
 let v=object.localToWorld(pt).project(cam)
 return {i,x:(v.x+1)*50,y:(1-v.y)*50}
 })
 pins(g===1?marks.slice(0,6):marks)
 }else pins([])
 if(anim||spin||running)refresh()
 }
 function size(){
 width=host.clientWidth;height=host.clientHeight
 if(!width||!height)return
 let scale=Math.min(1.75,devicePixelRatio,1550/width)
 renderer.setSize(Math.round(width*scale),Math.round(height*scale),false);refresh()
 }
 function hit(e){if(process)return;
 let r=c.getBoundingClientRect()
 ray.setFromCamera(new T.Vector2((e.clientX-r.left)*2/r.width-1,1-(e.clientY-r.top)*2/r.height),cam)
 let item=ray.intersectObjects(parts.map(p=>p.object).filter(o=>o.visible),true)[0]?.object
 if(g>3)return; if(item&&mode===-2){while(item&&item.userData.part==null)item=item.parent;if(item)show(item.userData.part)}
 else if(item&&mode===-1)show(-2)
 else if(item&&mode>=0)show(-2)
 }
 const distance=()=>{let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 function down(e){
 e.preventDefault();stopMotion();c.setPointerCapture(e.pointerId);c.classList.add('grabbing')
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
 if(pointers.size===1)drag={x:e.clientX,y:e.clientY,move:false,pan:e.button===2||e.shiftKey}
 else drag.move=true
 }
 function move(e){
 const p=pointers.get(e.pointerId);if(!p||!drag)return
 let dx=e.clientX-p.x,dy=e.clientY-p.y,d=pointers.size===2?distance():0
 p.x=e.clientX;p.y=e.clientY
 if(Math.hypot(p.x-drag.x,p.y-drag.y)>4)drag.move=true
 if(!drag.move)return
 if(d>0){speed(zoom*distance()/d);return}
 if(drag.pan){offsetX=T.MathUtils.clamp(offsetX+dx/width,-1,1);offsetY=T.MathUtils.clamp(offsetY+dy/height,-1,1);refresh()}
 else{let k=5.8/Math.min(width,height*1.55);rotate(dx*k,dy*k)}
 }
 function up(e){
 if(!pointers.has(e.pointerId))return
 pointers.delete(e.pointerId)
 if(!pointers.size){
 c.classList.remove('grabbing')
 if(drag&&!drag.move&&!drag.pan&&e.type==='pointerup')hit(e)
 drag=null
 }
 }
 function key(e){
 const k=e.key
 if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','+','-','='].includes(k))return
 e.preventDefault();e.stopPropagation();stopMotion()
 if(k==='Home')show(mode,true)
 else if(k==='+'||k==='='||k==='-')speed(zoom*(k==='-'?.8:1.25))
 else rotate(k==='ArrowLeft'?-.21:k==='ArrowRight'?.21:0,k==='ArrowUp'?-.21:k==='ArrowDown'?.21:0)
 }
 function wheel(e){e.preventDefault();speed(zoom*Math.exp(-T.MathUtils.clamp(e.deltaY*(e.deltaMode===1?18:1),-180,180)*.0019))}
 const abort=new AbortController()
 for(let [name,fn] of Object.entries({pointerdown:down,pointermove:move,pointerup:up,pointercancel:up,lostpointercapture:up,keydown:key,wheel,contextmenu:e=>e.preventDefault(),webglcontextlost:fail}))
 c.addEventListener(name,fn,{signal:abort.signal,passive:false})
 const ro=new ResizeObserver(size);ro.observe(host);size();show(-1,true)
 function focus(id){
 parts.forEach(({object},i)=>object.traverse(m=>{
 if(!m.material||g>3)return
 if(!m.userData.private){m.material=m.material.clone();m.userData.private=true;m.userData.old=m.material.color.clone()}
 m.material.color.copy(m.userData.old)
 if(id>=0){if(id===i)m.material.color.lerp(new T.Color(0xbea2ff),.38);else m.material.color.multiplyScalar(.32)}
 }))
 refresh()
 }
 return {show,focus,scan(t){parts[0].object.userData.scan(t);refresh()},load(n){factor=n;refresh()},fan(){powered=!powered;rotorTime=performance.now();refresh();return powered},reset:()=>show(mode,true),zoom:z=>speed(zoom*z),spin:()=>turn(!spin),dispose(){focus(-1);stopped=true;abort.abort();ro.disconnect();cancelAnimationFrame(request);c.remove();c.classList.remove('grabbing')}}
}



function turnFans(rotors,delta){
 rotors.forEach((v,i)=>{v.rotation.z=(v.rotation.z-delta*(i?.00335:.00352))%(2*pi)})
}
function preview(g,width,height){
 const {node,parts,scene,rotors}=prepare(g)
 node.quaternion.copy(qrot(g?.164:.155,g?.49:-.402))
 let cam=new T.OrthographicCamera(-4.5,4.5,4.5*height/width,-4.5*height/width,.1,120)
 cam.position.z=60;cam.updateMatrixWorld()
 node.position.set(g?.145:0,g?.121:.65,0)
 parts.forEach(({object,z},i)=>{object.visible=!g||![1,2].includes(i);object.position.z=z})
 renderer.setSize(width,height,false)
 return delta=>{turnFans(rotors,delta);renderer.render(scene,cam);return renderer.domElement}
}
window.presentGPU=function(where,cover){
 let ro,request,disposed=false,c,last=0,paint
 function fit(){
 let b=where.getBoundingClientRect()
 let w=Math.max(50,Math.round(cover?b.width:where.clientWidth*.73))
 let px=Math.round(w*Math.min(devicePixelRatio*1.35,2))
 paint=preview(1,px,Math.round(px*5.8/9))
 }
 function draw(now){
 if(disposed)return
 if(now-last>30){
 c=paint(Math.min(58,now-last)*(cover?0.16:1));last=now
 if(c.parentNode!==where){c.className='runningCard';where.appendChild(c);where.classList.add('powered')}
 }
 request=requestAnimationFrame(draw)
 }
 function done(){
 disposed=true;ro?.disconnect();cancelAnimationFrame(request)
 if(c?.parentNode===where){c.remove();c.className=''}
 where.classList.remove('powered')
 }
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return done
 request=requestAnimationFrame(()=>{
 if(disposed)return
 try{fit();ro=new ResizeObserver(fit);ro.observe(where);draw(performance.now())}catch(e){console.warn(e);done()}
 })
 return done
}
window.exportRender=(g)=>preview(g,1680,g?1083:1624)(0).toDataURL('image/webp',.965)



// A colour tube, a mask and three phosphors, shown as a teaching cutaway.
const ivory=mat(0xc8c3af,.13,.54),lipGray=mat(0x696963,.24,.46)
function tubeShell(p,material){
 let lathe=new T.LatheGeometry([[.20,-3.04],[.33,-2.98],[.34,-1.15],[.43,-.86],[.71,-.55],[1.83,.56],[2.46,1.48],[2.52,1.91],[2.46,2.1],[0,2.1]].map(([r,z])=>new T.Vector2(r,z)),56)
 let s=mesh(p,lathe,material,0,0,0);s.rotation.x=pi/2;s.scale.x=1.18
}
function crtPart(p,i){
 if(i===0){
 box(p,ivory,6.91,5.51,1.72,0,0,1.65,.21)
 box(p,ivory,6.65,5.32,1.79,0,0,.203,.25)
 box(p,ivory,5.56,4.52,3.54,0,-.17,-2.135,.48)
 let bezel=oct(6.76,5.41,.185);slot(bezel,0,.2,5.883,4.376,.288)
 profile(p,bezel,.19,2.54,ivory,.049)
 for(let s of [-1,1]){
 let vent=group(p,s*2.783,0,-2.17);vent.rotation.y=s*pi/2
 for(let j=0;j<20;j++){box(vent,lipGray,.064,1.289,.022,-1.125+j*.118,.985,0,.011);box(vent,lipGray,.064,.42,.022,-1.125+j*.118,-1.39,0,.011)}
 for(let j=0;j<22;j++)box(p,lipGray,.061,.02,1.93,s*(.42+.088*j),2.1,-2.202,.009)
 }
 let back=group(p,0,-.1,-3.92);back.rotation.y=pi
 for(let j=0;j<36;j++)box(back,lipGray,.062,.64,.029,-2.018+j*.115,.997,0,.011)
 label(back,'COLOR MONITOR',2.037,.214,0,.164,.014,'#343536')
 box(back,plastic,1.671,.65,.053,0,-.84,.031,.042);connector(back,.38,-.84,.066,'DP')
 for(let j=0;j<5;j++)cyl(p,lipGray,.082,.084,1.057+j*.237,-2.353,2.805)
 cyl(p,lipGray,.191,.099,2.735,-2.35,2.803);cyl(p,lit(0x7ae879),.044,.05,2.371,-2.35,2.803)
 label(p,'B I L D T E C H N I K',1.814,.183,-1.95,-2.33,2.805,'#414544')
 for(let [r,d,y,c] of [[1.63,.37,-2.85,lipGray],[2.28,.327,-3.166,ivory],[2.24,.104,-3.372,lipGray]])cyl(p,c,r,d,0,y,.031).rotation.x=0
 }
 if(i===1){
 box(p,0x236447,4.71,.13,4.74,0,-2.185,-.58,.04)
 let board=group(p,0,-2.11,-.59);board.rotation.x=-pi/2
 decal(board,4.63,4.65,0,0,.018,circuits)
 for(let j=0;j<12;j++){let x=-1.98+j*.35;cyl(board,plastic,.123,.45,x,-1.89,.25);cyl(board,steel,.117,.037,x,-1.89,.49)}
 for(let x of [-1.84,1.84])for(let n=0;n<6;n++)box(board,graphite,.447,.272,.24,x,-1.33+n*.511,.12,.019)
 }
 if(i===2){
 for(let k=-1;k<=1;k++){let x=k*.186;cyl(p,steel,.083,1.32,x,0,-2.36)
 for(let j=0;j<6;j++)tor(p,cu,.086,.016,x,0,-2.835+j*.163)
 cyl(p,lit([0xff3355,0x32ff87,0x476dff][k+1]),.082,.071,x,0,-1.673)}
 cyl(p,plastic,.354,.24,0,0,-3.08)
 }
 if(i===3){
 for(let j=0;j<14;j++)tor(p,j%4?cu:gun,.414+j*.033,.045,0,0,-1.438+j*.063)
 for(let s of [-1,1])box(p,graphite,.145,.372,.824,s*.666,0,-.97,.071)
 }
 if(i===4){tubeShell(p,mat(0x586371,.47,.21));for(let j of [-2.98,-1.42])tor(p,steel,.346,.044,0,0,j)}
 if(i===5){
 box(p,gun,5.52,4.08,.044,0,.12,2.277,.022)
 decal(p,5.47,4.04,0,.12,2.302,(c,w,h)=>{c.fillStyle='#111723';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=12)for(let x=0;x<w;x+=9){c.fillStyle='#757e90';c.fillRect(x,y,5,8)}})
 }
 if(i===6){
 box(p,dark,6.044,4.53,.237,0,.19,2.57,.108)
 const glass=new T.PlaneGeometry(5.85,4.32,56,40),pos=glass.attributes.position
 for(let j=0;j<pos.count;j++)pos.setZ(j,.17*(1-(pos.getX(j)/2.925)**2)*(1-(pos.getY(j)/2.16)**2))
 glass.computeVertexNormals()
 let face=mesh(p,glass,wallpaper,0,.193,2.693)
 for(let j=0;j<49;j++)box(p,0x26293c,5.649,.009,.006,0,-1.86+.086*j,2.699)
 }
}
function panelDepth(g){return g===0?.44:.36}
function seatLayer(g,i,z){
 if(g===0&&i===6)return .579*(1-panelDepth(0))-.012
 if(g===0||g===3)return z*panelDepth(g)
 return z
}
function oledPart(p,i){
 if(i===0){
 // One continuous rim around the layers. Its front lip meets the cover glass.
 const skin=group(p)
 skin.scale.z=panelDepth(3)
 box(skin,gun,8.19,4.68,.084,0,0,-.25,.04)
 const rim=oct(8.186,4.676,.04)
 slot(rim,0,0,8.068,4.568,.025)
 profile(skin,rim,.394,-.264,gun,.01)
 const lip=oct(8.188,4.678,.04)
 slot(lip,0,0,8.095,4.576,.025)
 profile(skin,lip,.021,.12,alloy,.006)
 // The controller housing sits low on the rear, separate from the thin panel.
 const back=-.292*panelDepth(3)
 box(p,graphite,4.96,1.743,.185,0,-1.346,back-.089,.068)
 box(p,alloy,.415,2.46,.325,0,-2.514,back-.244,.054)
 for(let s of [-1,1]){let foot=box(p,gun,3.07,.116,.274,1.41*s,-3.744,back+.20,.054);foot.rotation.y=-s*.324}
 for(let i=0;i<38;i++)box(p,black,.046,.262,.015,-1.96+i*.106,-1.803,back-.183)
 }else if(i===4){box(p,black,8.16,4.64,.077,0,0,.116,.038);mesh(p,new T.PlaneGeometry(8,4.5),wallpaper,0,0,.16)}
 else{
 box(p,[0,alloy,0x224056,0x426781][i],8,4.5,.035,0,0,0,.014)
 let tex=paint(1200,675,(c,w,h)=>{
 c.fillStyle=['','#132e2b','#090f1d','#417d95'][i];c.fillRect(0,0,w,h)
 if(i===2){for(let y=0;y<h;y+=26)for(let x=0;x<w;x+=8){c.fillStyle=['#ff4765','#35f99b','#418dff'][x/8%3];c.fillRect(x,y,6,23)}}
 else{c.strokeStyle=i===1?'#83c2a9':'#8adaa5';for(let j=0;j<w;j+=24){c.strokeRect(j,0,1,h);c.strokeRect(0,j,w,1)}}
 })
 for(let t of [0,pi])mesh(p,new T.PlaneGeometry(7.997,4.497),new T.MeshBasicMaterial({map:tex}),0,0,t?-.02:.02).rotation.y=t
 }
}
// Coordinates in the tower: +X points to the intake, +Z to the open side.
let graphicsAssembly
function graphics15(){
 if(!graphicsAssembly){
   const parts=new T.Group()
   board(parts)
   for(let index of [3,4,5]){
     const p=group(parts,0,0,({3:.05,4:.12,5:-.07})[index])
     gpuPart(p,index)
   }
   graphicsAssembly=merged(parts)
 }
 return graphicsAssembly.clone()
}
function systemPart(base,n,lesson=false){
 const root=new T.Group(),blades=[],mint=lit(0x71ead9),purple=lit(0xb19aff),body=mat(0x242632,.58,.41),rubber=mat(0x10111a,.09,.6)
 const spindle=rotor()
 function fan(parent,x,y,z,k,angle=0){
   const frame=group(parent,x,y,z);frame.rotation.y=angle;frame.scale.setScalar(k)
   const part=spindle.clone();frame.add(part);blades.push(part)
   return frame
 }
 function air(g,x,y,z,k,angle){
   const rim=group(g,x,y,z);rim.rotation.y=angle;rim.scale.setScalar(k)
   const plate=oct(3.21,3.21,.24);roundhole(plate,0,0,1.49)
   profile(rim,plate,.309,-.181,plastic,.025)
   tor(rim,alloy,1.5,.049,0,0,.117)
   tor(rim,ice,1.525,.011,0,0,.152)
   for(let i of [-1,1])for(let j of [-1,1])socket(rim,i*1.345,j*1.345,.147,.84)
   fan(g===base?root:g,x,y,z,k,angle)
 }
 function card(x,y,z,k,angle){
   const module=group(root,x,y,z);module.scale.setScalar(k);module.rotation.x=angle
   module.add(graphics15())
   for(let a of [-1,1])fan(module,1.817*a,0,.798,1)
 }
 function feet(w,y,d,x=0,z=0){
   for(let i of [-1,1])for(let j of [-1,1]){
    box(base,rubber,.77,.186,.755,x+i*(w/2-.667),y-.087,z+j*(d/2-.579),.062)
    box(base,gun,.81,.065,.779,x+i*(w/2-.667),y-.021,z+j*(d/2-.579),.028)
   }
 }
 function power(g,x,y,z){
   box(g,gun,1.19,.689,.048,x,y,z,.035)
   profile(g,oct(.918,.561,.107),.075,z+.016,black,.012).position.set(x,y,z+.016)
   for(let j of [-1,0,1])box(g,steel,.052,.188,.052,x+j*.255,y+(j?-.054:.065),z+.098,.008)
   box(g,black,.45,.627,.091,x+.935,y,z+.032,.031)
   label(g,'I',.14,.28,x+.935,y+.143,z+.085);label(g,'O',.15,.22,x+.935,y-.119,z+.085)
 }
 if(n!==2){
   // Cutaway mid tower. No side cover and an opening in the rear for the GPU bracket.
   for(let sign of [-1,1]){
    box(base,body,10.48,.214,5.75,0,sign*4.932,0,.073)
    box(base,gun,10.34,.104,.137,0,sign*4.797,2.781,.035)
    box(base,body,.195,9.79,.188,sign*5.106,0,2.748,.046)
    for(let j of [-1,1])socket(base,sign*5.103,j*4.68,2.849)
   }
   feet(10.49,-5.016,5.75)
   box(base,body,10.37,9.8,.162,0,0,-2.729,.052)
   box(base,graphite,9.76,9.25,.236,-.038,0,-2.526,.055)
   for(let i=0;i<34;i++)box(base,black,.095,.023,3.85,-3.93+i*.204,5.042,.05,.009)
   // Front grille with louvres and intake fans
   box(base,body,.354,9.78,5.685,5.031,0,-.003,.094)
   let face=group(base,5.21,0,0);face.rotation.y=pi/2
   box(face,plastic,5.05,9.23,.08,0,0,.007,.048)
   for(let j=0;j<35;j++)box(face,gun,.045,8.52,.083,-2.28+j*.134,-.16,.042,.022)
   for(let j=0;j<2;j++)connector(face,-1.69+j*.76,4.354,.064,'USB',.8)
   cyl(face,alloy,.197,.09,1.83,4.342,.052);tor(face,mint,.138,.016,1.83,4.342,.106)
   box(base,gun,.47,9.61,.12,4.846,0,2.829,.044)
   box(base,purple,.028,8.22,.03,4.733,.119,2.898,.01)
   for(let j=0;j<3;j++)air(base,4.59,3.128-j*3.114,0,.921,-pi/2)
   // Back panel, mainboard I/O, exhaust and expansion slots.
   const rear=group(base,-5.111,0,0);rear.rotation.y=-pi/2
   box(rear,body,5.458,4.77,.16,0,2.45,0,.03)
   box(rear,body,5.458,3.01,.16,0,-3.428,0,.032)
   for(let j of [-1,1])box(rear,gun,.519,2.106,.156,j*2.444,-.925,0,.021)
   box(rear,gun,1.275,4.08,.068,-1.601,2.469,.091,.028)
   for(let i=0;i<4;i++)connector(rear,-1.59,4.04-i*.396,.139,'USB',1.22)
   connector(rear,-1.594,2.296,.145,'HDMI',1.218);connector(rear,-1.59,1.825,.145,'DP',1.199)
   box(rear,dark,.651,.536,.06,-1.59,1.235,.146,.058)
   for(let j of [-1,0,1]){cyl(rear,alloy,.138,.065,-1.58+.39*j,.71,.154);cyl(rear,dark,.083,.086,-1.58+.39*j,.158)}
   grill(rear,.827,2.582,.087,19,19,.178,.073)
   air(base,-4.71,2.526,.818,1.033,pi/2)
   for(let j=0;j<(n?2:5);j++){
     const y=-2.934+j*.67
     box(rear,gun,4.467,.633,.124,0,y,.034,.027)
     for(let i=0;i<19;i++)box(rear,black,.101,.368,.028,-1.93+i*.211,y,.102,.018)
   }
   if(n)box(rear,plastic,4.57,2.019,.05,0,-.956,-.106)
   power(rear,-1.458,-4.104,.103)
   grill(rear,1.031,-4.147,.091,16,7,.166,.067)
   // PSU shroud, cable grommets and the mainboard.
   const cover=lesson?group(root):base
   if(lesson){
    cover.name='lowerCover'
    const ps=group(base,-3.023,-4.097,.04)
    box(ps,gun,3.966,1.359,4.629,0,0,0,.068)
    box(ps,black,3.82,1.243,.046,0,0,2.32,.028)
    box(ps,body,3.68,1.097,.041,0,0,2.35,.034)
    for(let i of [-1,1])for(let j of [-1,1])socket(ps,i*1.78,j*.51,2.38,.69)
    for(let j=0;j<7;j++)box(ps,black,.063,.825,.033,-1.513+j*.103,0,2.38,.008)
    box(ps,lit(0xffcd65),.043,.842,.027,-.692,0,2.385)
    label(ps,'650 W',1.73,.63,.459,.067,2.403,'#fff2c6')
    label(ps,'P C I E    /    + 1 2 V',1.537,.182,.459,-.31,2.403,'#c7c7d4')
    const ports=group(ps,1.996,0,0);ports.rotation.y=pi/2
    for(let i=0;i<4;i++){
     box(ports,black,.896,.487,.187,-1.725+i*1.107,0,.066,.028)
     for(let j=0;j<4;j++)for(let r of [-1,1])box(ports,alloy,.124,.125,.043,-2.047+i*1.107+j*.217,r*.11,.17)
    }
    box(ports,plastic,.954,.532,.477,-1.725,0,.249,.042)
    const vent=group(ps,0,.682,0);vent.rotation.x=-pi/2
    cyl(vent,black,1.65,.022,0,0,0)
    for(let i=0;i<10;i++)tor(vent,alloy,.323+i*.14,.021,0,0,.028)
    for(let i of [-1,1])box(vent,gun,3.41,.054,.047,0,0,.064).rotation.z=i*.78
   }
   box(cover,plastic,9.68,1.522,5.052,-.217,-4.103,.073,.064)
   const shroud=group(cover,-.217,-3.338,.073);shroud.rotation.x=-pi/2
   decal(shroud,9.57,4.943,0,0,.011,(ctx,w,h)=>{
     let shade=ctx.createLinearGradient(0,0,0,h)
     shade.addColorStop(0,'#10111a');shade.addColorStop(.14,'#252531')
     shade.addColorStop(.88,n?'#303041':'#434351');shade.addColorStop(1,'#4e4c5a')
     ctx.fillStyle=shade;ctx.fillRect(0,0,w,h)
     ctx.fillStyle='#0c0c14'
     for(let i=0;i<36;i++)for(let j=0;j<20;j++)ctx.fillRect(50+17*i,46+21*j,10,9)
     for(let i=0;i<2;i++){ctx.beginPath();ctx.roundRect(685,134+i*214,224,79,22);ctx.fill()}
   })
   box(cover,gun,9.583,1.389,.072,-.221,-4.096,2.609,.035)
   for(let i=0;i<33;i++)box(cover,black,.068,.88,.018,-4.582+i*.122,-4.098,2.652,.008)
   if(!lesson)label(cover,'P O W E R',1.965,.357,2.98,-4.125,2.661)
   for(let j of [-1,1])box(base,black,.811,2.477,.123,3.359,j*1.644+.82,-2.38,.059)
   const mb=group(base,-1.163,.63,-2.168)
   box(mb,0x18202b,7.597,7.438,.106,0,0,0,.044)
   decal(mb,7.55,7.395,0,0,.064,circuits)
   for(let x of [-3.554,1.01,3.552])for(let y of [-3.477,-.136,3.475])socket(mb,x,y,.095)
   for(let j=0;j<5;j++)box(mb,alloy,.75,.686,1.26,-3.429,.043+j*.742,.691,.035)
   for(let i=0;i<12;i++){
     let x=-2.517+i*.276
     box(mb,gun,.245,.37,.474,x,3.073,.32,.024)
     box(mb,alloy,.129,.312,.18,x,3.093,.611,.014)
     if(i<9){box(mb,gun,.335,.241,.461,-2.73,.226+.298*i,.324,.023);cyl(mb,satin,.093,.37,-2.416,.222+.298*i,.241)}
   }
   for(let j=0;j<4;j++){
     let x=1.049+.436*j
     box(mb,black,.288,3.299,.377,x,1.51,.255,.027)
     for(let s of [-1,1])box(mb,steel,.24,.21,.478,x,1.509+s*1.658,.332,.024)
     if(j%2){
      box(mb,0x124140,.105,3.238,.923,x,1.51,.766,.017)
      box(mb,gun,.233,3.268,.53,x,1.51,1.034,.046)
      box(mb,mint,.11,3.083,.055,x,1.51,1.311,.024)
      for(let i=0;i<8;i++)box(mb,black,.154,.288,.29,x,.154+i*.386,.612,.015)
     }
   }
   box(mb,gun,2.282,2.269,.224,-.882,1.507,.224,.051)
   box(mb,satin,2.059,2.069,.192,-.882,1.507,.422,.026)
   for(let i of [-1,1])for(let j of [-1,1])socket(mb,-.882+i,1.507+j,.518,.77)
   if(!n||lesson){
      const chip=group(mb,-.882,1.507,.534)
      // Socket, organic substrate and an unmarked nickel-plated heat spreader.
      box(chip,black,1.965,1.965,.083,0,0,.013,.041)
      box(chip,mat(0x176545,.16,.51),1.816,1.816,.072,0,0,.077,.022)
      profile(chip,poly([[-.87,.87],[-.87,.714],[-.714,.87]]),.004,.115,gold,.001)
      const rim=oct(2.033,2.035,.112)
      slot(rim,0,0,1.81,1.81,.045)
      profile(chip,rim,.058,.103,alloy,.013)
      const lid=[],nickel=mat(0xe4e1d9,.74,.375)
      nickel.map=paint(512,512,(ctx,w,h)=>{
        const sheen=ctx.createLinearGradient(0,0,w,h*.48)
        for(const [x,c] of [[0,'#a4a4a4'],[.36,'#ececec'],[.55,'#fff'],[1,'#adadad']])sheen.addColorStop(x,c)
        ctx.fillStyle=sheen;ctx.fillRect(0,0,w,h)
        for(let j=0;j<h;j++){ctx.fillStyle='rgba(65,62,60,'+(.037+.034*Math.sin(j*3.791))+')';ctx.fillRect(0,j,w,1)}
      })
      const cap=mat(0x544335,.3,.44)
      for(let q=0;q<4;q++){
        const face=group(chip);face.rotation.z=q*pi/2
        for(let [x,y] of [[-.625,.666],[-.521,.666],[-.521,.802],[-.335,.802],[-.335,.666],[.335,.666],[.335,.802],[.521,.802],[.521,.666],[.625,.666]]){
          const point=vec(x,y,0).applyQuaternion(face.quaternion)
          lid.push([point.x,point.y])
        }
        for(let j=-2;j<=2;j++){
          box(face,satin,.077,.11,.028,j*.112,.781,.132,.007)
          box(face,cap,.079,.062,.032,j*.112,.781,.134,.004)
        }
        for(let j of [-1,1])box(face,chrome,.127,.148,.066,j*.428,.912,.167,.012)
      }
      const cover=n?chip:group(root,-2.045,2.137,-1.634)
      profile(cover,poly(lid),.087,.129,satin,.014)
      box(cover,nickel,1.316,1.316,.064,0,0,.223,.029)
      if(!n)root.userData.package=integrated21(cover,root)
      for(let j of [-1,1]){
        cyl(chip,chrome,.055,.48,j*.54,1.008,.183).rotation.y=pi/2
        box(chip,gun,.159,.18,.114,j*.539,1.003,.126,.023)
      }
      pipe(chip,[[.72,1.012,.18],[.99,1.01,.18],[1.074,.89,.181],[1.077,.29,.202],[1.074,-.746,.164],[1,-.971,.158],[.87,-1.035,.168],[.692,-1.033,.257]],.032,chrome)
      box(chip,alloy,.21,.17,.123,1.044,-.68,.183,.022)
   }
   if(n){
     let sink=mb,frame=base
     if(lesson){
      frame=group(root);frame.name='cpuFan'
      sink=group(frame,-1.163,.63,-2.168);sink.name='cpuFins'
     }
     for(let j=0;j<36;j++)box(sink,steel,3.232,.057,1.493,-.882,.006+j*.085,1.176)
     for(let i=0;i<4;i++)cyl(sink,cu,.115,1.665,-1.734+i*.559,2.711,1.184)
     air(frame,-2.045,2.137,.059,1.015,0)
   }
   for(let j=0;j<2;j++){
    const slot=group(base,-2.158,-.447-1.855*j,-1.927)
    box(slot,j?gun:alloy,4.795,.36,.404,0,0,0,.034)
    box(slot,black,4.568,.163,.018,0,0,.204,.008)
    for(let k=0;k<52;k++)box(slot,gold,.027,.039,.017,-2.186+k*.085,.054,.217)
    box(slot,gun,.285,.381,.46,2.433,0,.014,.032)
   }
   box(mb,graphite,2.16,1.748,.31,2.19,-2.489,.254,.067)
   for(let i=0;i<13;i++)box(mb,alloy,.067,1.484,.158,1.365+i*.131,-2.489,.453,.019)
   cyl(mb,satin,.331,.143,-1.957,-2.077,.181)
   box(mb,gun,3.39,.509,.268,-.75,-.478,.217,.022)
   for(let i=0;i<7;i++)box(mb,steel,3.122,.016,.043,-.748,-.659+i*.061,.361)
   box(mb,black,.546,1.97,.539,3.257,1.366,.318,.041)
   for(let i=0;i<10;i++){
    let y=1.178+.175*i
    pipe(base,[[2.097,y,-1.691],[2.127,y,-1.142],[2.487,y,-.985],[3.191,y,-1.269],[3.367,y-.06,-2.381]],.073,i%4?rubber:gun)
   }
   if(n){
    // Local -Y is the card edge. A +90° X turn inserts it towards -Z.
    if(!lesson)card(-.767,-.96,.233,1.14,pi/2)
    const lead=lesson?group(root):base;if(lesson)lead.name="powerLead"
    box(lead,black,1.028,.544,.508,2.447,-.879,2.344,.045)
    for(let j=0;j<7;j++){
     const x=2.052+j*.127
     const tail=lesson?[[1.59,-4.048,1.297+j*.11],[.377,-4.202,1.368+j*.123],[-.613,-4.097,1.411+j*.117]]:[]
     pipe(lead,[[x,-.889,2.533],[x+.014,-.942,2.73],[x+.128,-1.396,2.752],[x+.035,-2.39,2.293],[x-.047,-3.386,1.238],...tail],.059,j===4?0x554f79:rubber)
    }
   }
 }
 root.add(merged(base));root.userData.blades=blades
 return root
}


function rigPose(g,k){
 const presets={
  9:[[.165,-.29,0,0,0,12.25,13.7],[.13,-.354,-2.546,2.1,-.74,2.96,4.84],[.045,.16,-1.52,-.527,-1.77,4.35,8.85]],
  10:[[.175,-.365,0,0,0,12.35,14],[-.355,.23,-.522,-.932,1.04,5.85,12.96],[.034,1.532,-5.19,-.678,0,5.15,8.34]],
 }
 return presets[g][k]
}
function rigFrame(g,yaw,pitch,x,y,z,height,width,ratio,zoom){
 const {node,scene}=prepare(g)
 const half=Math.max(height,width/ratio)/(2*zoom)
 const cam=new T.OrthographicCamera(-half*ratio,half*ratio,half,-half,.1,160)
 cam.position.z=75;cam.updateMatrixWorld()
 node.rotation.set(pitch,yaw,0,'XYZ')
 node.position.copy(vec(x,y,z).applyQuaternion(node.quaternion)).negate()
 renderer.render(scene,cam)
 return cam
}
function rigStill(g,k=0){
 const pkg=prepare(g).parts[0].object.userData.package
 if(pkg)pkg.reveal(k===1?1:0)
 const [p,y,...v]=rigPose(g,k)
 renderer.setSize(1280,864,false)
 rigFrame(g,y,p,...v,1280/864,1)
 return renderer.domElement.toDataURL('image/webp',.94)
}
window.rigViewer=function(g,host,report){
 const {node,scene,parts}=prepare(g),c=renderer.domElement,ctrl=new AbortController()
 const blades=parts[0].object.userData.blades,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 const pkg=parts[0].object.userData.package
 let lifted=0,camera
 const views={
  9:[[['Prozessor',-2.55,2.19,-1.38,0,30],['PCIe',-.124,-.447,-1.72,1,69]],[['CPU-Kerne',-2.442,2.46,-1.444,0,12],['iGPU',-1.699,2.272,-1.444,1,60]],[['PCIe x16',-1.6,-.447,-1.72,0,68]]],
  10:[[['CPU-Kühler',-2.04,2.15,.264,0,20],['dGPU',.51,-.85,2.24,1,69]],[['Lüfter',-2.84,-1.929,.232,0,86],['Strom',2.45,-.915,2.63,1,22]],[['HDMI',-5.246,-.57,-.16,0,22],['DisplayPort',-5.246,-.57,1.59,1,74]]],
 }
 const prior=[c.className,c.style.cssText,c.getAttribute('aria-label'),c.getAttribute('tabindex')]
 c.style.cssText='';c.className='orbit';c.tabIndex=0;c.setAttribute('aria-label','3D-Modell. Mit der Maus oder den Pfeiltasten drehen, mit Plus und Minus zoomen, mit Pos1 zurücksetzen.')
 host.replaceChildren(c)
 const legend=document.createElement('div')
 legend.className='rigHints'
 legend.innerHTML='<svg width="100%" height="100%">'+[0,1].map(()=>'<path/><circle r="3.6"/>').join('')+'</svg><span></span><span></span>'
 host.append(legend)
 if(pkg){
   legend.classList.add('chipLegend')
   c.setAttribute('aria-label','Prozessor anklicken oder Eingabetaste drücken, um die iGPU zu sehen. Ziehen zum Drehen, Mausrad zum Zoomen.')
 }
 const tags=Array.from(legend.querySelectorAll('span')),lines=legend.querySelectorAll('path'),dots=legend.querySelectorAll('circle')
 let pose=rigPose(g,0).slice(),mode=0,spin=false,zoom=1,drag,anim,disposed=false,handle=0,last=0,labels=true,w=0,h=0
 function mark(cam){
   const on=labels&&!anim&&!spin
   if(legend.hidden===on)legend.hidden=!on
   if(!on)return
   if(pkg)legend.classList.toggle('insideChip',mode===1)
   const anchors=views[g][mode]
   for(let j=0;j<2;j++){
    const tag=tags[j],line=lines[j],dot=dots[j],data=anchors[j]
    if(!data){tag.hidden=true;line.style.display=dot.style.display='none';continue}
    tag.hidden=false;line.style.display=dot.style.display=''
    const [label,x,y,z,right,percent]=data
    const pt=node.localToWorld(vec(x,y,z)).project(cam)
    const tx=(1+pt.x)*w/2,ty=(1-pt.y)*h/2
    tag.textContent=label;tag.style.top=percent+'%';tag.style.left=right?'auto':'1%';tag.style.right=right?'1%':'auto'
    const a=right?w*.99-tag.offsetWidth:w*.01+tag.offsetWidth
    const b=h*percent/100
    line.setAttribute('d','M'+a+' '+b+' H'+(a*.71+tx*.29)+' L'+tx+' '+ty)
    dot.setAttribute('cx',tx);dot.setAttribute('cy',ty)
   }
 }
 let dirty=true
 function wake(){if(!handle&&!disposed)handle=requestAnimationFrame(draw)}
 function draw(t){
   handle=0;if(!w||!h||disposed)return
   if(!dirty&&!anim&&!spin&&!drag&&t-last<37){wake();return}
   const dt=Math.min(65,t-last);last=t
   if(anim){
    const u=Math.min(1,Math.max(0,(t-anim.time)/(anim.lid?1590:820)))
    const opening=mode===1
    const q=smooth18(!anim.lid?u:opening?u/.72:(u-.28)/.72)
    if(pkg)lifted=anim.start+((opening?1:0)-anim.start)*smooth18(opening?(u-.36)/.64:u/.64)
    pose=anim.from.map((v,i)=>v+(anim.to[i]-v)*q);zoom=anim.zoom*(1-q)+q
    if(u>=1){anim=null;dirty=true}
   }
   if(spin&&!anim)pose[1]+=dt*.00048
   if(!reduce)turnFans(blades,dt*.142)
   const [pitch,yaw,...rest]=pose
   if(mode===0&&!anim&&(spin||!labels)){
     const [a,b,x,y,z,height,width]=rigPose(g,0)
     const projectedDepth=Math.abs(Math.sin(yaw))*10.45+Math.abs(Math.cos(yaw))*5.74
     const fit=10.32*Math.abs(Math.cos(pitch))+projectedDepth*Math.abs(Math.sin(pitch))
     rest[3]=Math.max(height,fit*1.042)
   }
   if(pkg)pkg.reveal(lifted)
   const cam=camera=rigFrame(g,yaw,pitch,...rest,w/h,zoom)
   if(dirty||anim)mark(cam)
   dirty=false
   if(anim||spin||!reduce)wake()
 }
 function manual(){
   if(pkg&&anim)lifted=mode===1?1:0
   anim=null;spin=false;labels=false;dirty=true;report(mode,spin);wake()
 }
 function show(k){
   mode=k;spin=false;labels=true;dirty=true
   const to=rigPose(g,k).slice()
   pose[1]-=Math.round((pose[1]-to[1])/(pi*2))*2*pi
   if(reduce){pose=to;anim=null;zoom=1;lifted=k===1?1:0}
   else anim={from:pose.slice(),to,time:performance.now(),zoom,start:lifted,lid:pkg&&(k===1||lifted>0)}
   report(mode,spin);wake()
 }
 const clamp=T.MathUtils.clamp
 function rotate(x,y){manual();pose[0]=clamp(pose[0]+y,-1.48,1.48);pose[1]+=x}
 function scale(f){manual();zoom=clamp(zoom*f,.67,3.8)}
 function on(name,fn){c.addEventListener(name,fn,{signal:ctrl.signal,passive:false})}
 const touches=new Map()
 const distance=()=>{const [a,b]=touches.values();return Math.hypot(a.x-b.x,a.y-b.y)}
 function hitsCPU(e){
   if(!camera||!pkg||mode)return false
   const a=c.getBoundingClientRect()
   const p=node.localToWorld(vec(-2.045,2.137,-1.41)).project(camera)
   const size=Math.max(22,a.width*1.03/(camera.right-camera.left))
   return Math.abs(e.clientX-a.left-(1+p.x)*a.width/2)<=size&&Math.abs(e.clientY-a.top-(1-p.y)*a.height/2)<=size
 }
 on('pointerdown',e=>{
   if(e.button!==0)return
   e.preventDefault();c.setPointerCapture(e.pointerId)
   touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
   drag={x:e.clientX,y:e.clientY,moved:touches.size>1}
   c.classList.add('grabbing')
 })
 on('pointermove',e=>{
   const point=touches.get(e.pointerId)
   if(!point||!drag){
     if(pkg&&e.pointerType==='mouse')c.style.cursor=hitsCPU(e)?'pointer':''
     return
   }
   const dx=e.clientX-point.x,dy=e.clientY-point.y,dist=touches.size===2?distance():0
   point.x=e.clientX;point.y=e.clientY
   if(!drag.moved&&Math.hypot(drag.x-point.x,drag.y-point.y)<4)return
   drag.moved=true
   if(dist>1){scale(distance()/dist);return}
   rotate(dx*5.7/w,dy*3.1/h)
 })
 function end(e){
   if(!touches.delete(e.pointerId)||touches.size)return
   const tap=e.type==='pointerup'&&drag&&!drag.moved
   drag=null;c.classList.remove('grabbing')
   if(tap&&(!pkg||mode||hitsCPU(e)))show(mode?0:1)
 }
 for(let name of ['pointerup','lostpointercapture','pointercancel'])on(name,end)
 on('wheel',e=>{e.preventDefault();scale(Math.exp(clamp(-e.deltaY*.0019,-.35,.35)))})
 on('keydown',e=>{
   let k=e.key
   if(k==='Home')show(0)
   else if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(k))rotate(k==='ArrowLeft'?-.21:k==='ArrowRight'?.21:0,k==='ArrowUp'?-.16:k==='ArrowDown'?.16:0)
   else if(['+','=','-'].includes(k))scale(k==='-'?.8:1.25)
   else if(k==='Enter')show(mode?0:1)
   else return
   e.stopPropagation();e.preventDefault()
 })
 function resize(){
   w=host.clientWidth;h=host.clientHeight
   const px=Math.min(1.8,Math.max(1.4,devicePixelRatio),1680/w)
   if(w&&h)renderer.setSize(Math.ceil(w*px),Math.ceil(h*px),false)
   dirty=true;wake()
 }
 const obs=new ResizeObserver(resize);obs.observe(host);resize();report(0,false)
 return {show,spin(){
   if(spin){manual();return}
   if(mode!==0||zoom!==1)show(0)
   spin=true;labels=false;dirty=true;report(mode,true);wake()
 },dispose(){
   disposed=true;ctrl.abort();obs.disconnect();cancelAnimationFrame(handle);legend.remove();c.remove()
   c.className=prior[0];c.style.cssText=prior[1]
   ;['aria-label','tabindex'].forEach((a,i)=>prior[i+2]===null?c.removeAttribute(a):c.setAttribute(a,prior[i+2]))
 }}
}


window.modelStill=(g,id=-1,side=false)=>{
 if(g>=9&&g<=10)return rigStill(g,Math.max(0,id));let {parts,node,scene}=prepare(g)
 node.quaternion.copy(side?qrot(.085,1.494):qrot(.169,g===2?.699:g>=4?.74:.39));node.position.set(0,0,0)
 parts.forEach(({object,z},i)=>{object.position.z=z;object.visible=id===-1||i===id})
 const b=new T.Box3()
 node.updateMatrixWorld(true)
 parts.filter(p=>p.object.visible).forEach(({object})=>b.expandByObject(object))
 const size=b.getSize(vec()),w=side?10.3:Math.max(size.x,size.y*1.4)*1.066
 node.position.copy(b.getCenter(vec())).negate()
 let cam=new T.OrthographicCamera(-w/2,w/2,w/2.8,-w/2.8,.01,200);cam.position.z=65
 renderer.setSize(896,640,false);renderer.render(scene,cam)
 return renderer.domElement.toDataURL('image/webp',.88)
}

function beamSetup(p){
 tubeShell(p,new T.MeshBasicMaterial({wireframe:true,color:0x9ca8ff,transparent:true,opacity:.10,depthWrite:false}))
 for(let i of [2,3])crtPart(p,i)
 let mask=box(p,new T.MeshBasicMaterial({color:0x92beff,wireframe:true,transparent:true,opacity:.45}),5.54,4.14,.026,0,0,2.13)
 const screen=paint(512,384,(c,w,h)=>{c.fillStyle='#06132b';c.fillRect(0,0,w,h)})
 let surface=mesh(p,new T.PlaneGeometry(5.56,4.17),new T.MeshBasicMaterial({map:screen,side:T.DoubleSide}),0,0,2.48)
 const segments=[0xff5877,0x55ffb9,0x749fff].map((col,i)=>{
 let stem=mesh(p,new T.CylinderGeometry(.026,.026,1,7),lit(col),0,0,0)
 let beam=mesh(p,new T.CylinderGeometry(.015,.015,1,7),lit(col),0,0,0)
 let glow=mesh(p,new T.SphereGeometry(.081,12,8),lit(col),0,0,0)
 return {stem,beam,glow}
 })
 const line=(m,a,b)=>{m.position.copy(a).lerp(b,.5);m.quaternion.setFromUnitVectors(vec(0,1,0),b.clone().sub(a).normalize());m.scale.y=a.distanceTo(b)}
 let ctx=screen.image.getContext('2d'),src=new Image();src.src=window.lessonPhoto
 p.userData.scan=t=>{
 let r=t%28,v=Math.floor(r),x=r-v
 ctx.fillStyle='#06132b';ctx.fillRect(0,0,512,384)
 ctx.save();ctx.beginPath();ctx.rect(0,0,512,v*384/28);ctx.rect(0,v*384/28,x*512,384/28);ctx.clip()
 if(src.naturalWidth)ctx.drawImage(src,0,0,512,384)
 ctx.restore();ctx.fillStyle='#09153555';for(let j=0;j<28;j++)ctx.fillRect(0,j*384/28,512,1)
 ctx.fillStyle='#fff';ctx.fillRect(x*506,(v+.5)*384/28-3,6,6);screen.needsUpdate=true
 segments.forEach(({stem,beam,glow},i)=>{
 let d=(i-1)*.067,y=2.04-4.08*(v+.5)/28
 let end=vec(x*5.42-2.71+d,y,2.455),bend=vec(2*d,0,-.643)
 line(stem,vec(2*d,0,-1.7),bend);line(beam,bend,end);glow.position.copy(end)
 })
 }
 p.userData.scan(11.45)
}
function boardPart(p,i){
 board(p)
 for(let m of p.children.slice()){
 let {x,y,z}=m.position
 let pc=y< -1.7&&z<-.38, vr=!pc&&((Math.abs(x)>1.978&&Math.abs(x)<3.25&&Math.abs(y)<1.405&&z>-.391)||(y>1.41&&x>2))
 if((i===0&&(pc||vr))||(i===6&&!pc)||(i===7&&!vr))p.remove(m)
 }
}
function createUnit(g,i){
 let p=new T.Group()
 if(g===0)lcdPart(p,i)
 if(g===1){if(i===0||i>5)boardPart(p,i);else gpuPart(p,i)}
 if(g===2)crtPart(p,i)
 if(g===3)oledPart(p,i)
 // Scale the panel stack only. The hinge and feet retain their full depth.
 if(g===0&&i!==6 || g===3&&i!==0)p.scale.z=panelDepth(g)
 if(g>=4&&g<=8)return makePlug(g-4)
 if(g>=9&&g<=10)return systemPart(p,g-9)
 if(g===12){beamSetup(p);return p}
 return merged(p)
}



// Schematic monolithic die. The metal lid and the silicon have independent transforms.
function integrated21(cover,root){
 const die=group(root,-2.045,2.137,-1.634)
 const copper=mat(0xc49668,.68,.35)
 box(die,black,1.224,1.091,.028,0,0,.129,.014)
 box(die,copper,1.194,1.067,.037,0,0,.149,.01)
 box(die,0x151b38,1.171,1.048,.025,0,0,.173,.006)
 const pattern=paint(1200,1080,(ctx,w,h)=>{
   // Repeated compute blocks with smaller cache banks and routing tracks.
   let seed=873
   const rand=()=>((seed=seed*16807%2147483647)/2147483647)
   function rect(x,y,a,b,c){ctx.fillStyle=c;ctx.fillRect(x,y,a,b)}
   rect(0,0,w,h,'#10182b')
   function blocks(x,y,a,b,n,m,colors){
     for(let i=0;i<n;i++)for(let j=0;j<m;j++){
       const left=x+i*a/n,top=y+j*b/m,bw=a/n-6,bh=b/m-6
       rect(left,top,bw,bh,colors[0])
       for(let f=0;f<18;f++){
         const v=left+2+rand()*bw*.71,t=top+2+rand()*bh*.75
         rect(v,t,bw*(.04+rand()*.21),bh*(.015+rand()*.17),colors[1+Math.floor(rand()*3)])
       }
       for(let f=3;f<bh;f+=6)rect(left,top+f,bw,1,'#ffffff2e')
       rect(left,top,2,bh,colors[2])
     }
   }
   const core=['#42468d','#24274f','#939cf3','#6c66bc'],cache=['#734b4b','#372638','#d6ae77','#906345']
   for(let i=0;i<4;i++){
     let x=25+(i%2)*360,y=25+Math.floor(i/2)*310
     rect(x,y,344,297,'#9490d6')
     rect(x+3,y+3,338,291,'#1c1e39')
     blocks(x+12,y+12,227,280,3,4,core)
     blocks(x+242,y+12,99,280,1,7,cache)
   }
   blocks(26,655,709,135,9,2,cache)
   blocks(26,805,712,250,10,3,['#24375a','#673568','#b893e6','#4679a2'])
   blocks(770,826,408,230,5,4,cache)
   rect(760,24,414,775,'#83ffda')
   rect(772,36,390,751,'#0d363f')
   blocks(784,49,370,632,4,7,['#187a76','#085156','#78efc4','#49b79c'])
   blocks(784,689,370,91,6,2,['#247a6f','#09514d','#85efd6','#5cb6a4'])
   const gloss=ctx.createLinearGradient(0,0,w,h)
   gloss.addColorStop(0,'#ffffff28');gloss.addColorStop(.35,'#ffffff02');gloss.addColorStop(.79,'#5772dc19');gloss.addColorStop(1,'#ffffff28')
   rect(0,0,w,h,gloss)
 })
 mesh(die,new T.PlaneGeometry(1.163,1.04),new T.MeshBasicMaterial({map:pattern}),0,0,.187)
 const edge=oct(.424,.773,.016);slot(edge,0,0,.398,.747,.012)
 profile(die,edge,.003,.189,lit(0x74ffd4),.001).position.set(.353,.123,.189)
 const base=cover.position.clone()
 function reveal(amount){
   const rise=smooth18(amount/.46),left=smooth18((amount-.27)/.73)
   die.visible=amount>.05
   cover.position.copy(base)
   cover.position.z+=1.38*rise
   cover.position.x-=1.423*left
   cover.position.y+=.125*left
   cover.rotation.set(-.19*left,-.37*left,.085*left)
 }
 reveal(0)
 return {reveal,cover,die}
}

// A single orthographic scene. A pose stores pitch, yaw, target, framing and
// the displacements of the card, cooler, power connector and monitor.
let kit18
function buildFlow18(){
 if(kit18)return kit18
 prepare(1)
 const scene=new T.Scene(),world=group(scene),pc=systemPart(new T.Group(),1,true)
 scene.environment=env;scene.environmentIntensity=.79
 scene.add(new T.HemisphereLight(0xdee6ff,0x444371,.38))
 for(let [color,intensity,x,y,z] of [[0xf2f6ff,2.4,-3,6,4],[0xaa95ff,3.04,3,1,-2],[0x89b6ff,1.48,-4,-1,0]]){
   const lamp=new T.DirectionalLight(color,intensity);lamp.position.set(x,y,z);scene.add(lamp)
 }
 world.add(pc)
 // These materials are local so the fans in the other views stay opaque.
 function reveal(name){
   const faces=[]
   pc.getObjectByName(name).traverse(m=>{
     if(!m.isMesh)return
     m.material=m.material.clone()
     const alpha=m.parent.name==='cpuFins'?.004:name==='lowerCover'?.065:m.geometry.type==='TorusGeometry'?.29:m.parent.parent?.parent?.name==='cpuFan'?.028:.095
     faces.push([m.material,alpha])
   })
   let last=-1
   return amount=>{
     if(amount===last)return
     last=amount
     for(const [mat,min] of faces){
       const fade=amount>.001
       if(mat.transparent!==fade){mat.transparent=fade;mat.depthWrite=!fade;mat.needsUpdate=true}
       mat.opacity=1-(1-min)*amount
       mat.alphaTest=fade?0:mat.map?.32:0
     }
   }
 }
 const cpuWindow=reveal('cpuFan'),psuWindow=reveal('lowerCover')
 const lead=pc.getObjectByName('powerLead'),card=group(world),cool=group(card),fans=[]
 card.scale.setScalar(1.14)
 for(let i=0;i<8;i++){
   const ob=createUnit(1,i);ob.position.z=[0,0,0,.05,.12,-.07,0,0][i]
   ;(i===3||i===4?cool:card).add(ob)
 }
 for(let x of [-1.817,1.817]){
   let blade=rotor();blade.position.set(x,0,.798);cool.add(blade);fans.push(blade)
 }
 const shade=new T.MeshBasicMaterial({color:0x0e0d23,transparent:true,opacity:0,depthWrite:false})
 const plane=mesh(world,new T.PlaneGeometry(50,40),shade,0,0,3.98)
 plane.renderOrder=1
 const mon=group(world,-.3,.085,12.41);mon.rotation.y=-1.145;mon.scale.setScalar(1.32)
 const caseParts=group(mon)
 lcdPart(caseParts,0)
 const foot=group(mon);lcdPart(foot,6);foot.position.z=.312
 caseParts.scale.z=panelDepth(0)
 box(mon,black,8.134,4.728,.077,0,0,.154,.034)
 box(mon,gun,8.125,.159,.053,0,-2.283,.182,.014)
 label(mon,'B I L D T E C H N I K',1.25,.102,0,-2.286,.215)
 const pilot=lit(0x777785)
 cyl(mon,pilot,.023,.02,3.774,-2.285,.215)
 const picture=new T.MeshBasicMaterial({color:0x03050a})
 mesh(mon,new T.PlaneGeometry(7.997,4.477),picture,0,.041,.203)
 // Match the rear panel in lcdPart, whose local +X points left.
 const input=dp=>vec(dp?1.98:2.83,-.928,-(.579+.062+.067*.943)*panelDepth(0))
 const link=group(world)
 function plug(){
   const p=group(link)
   box(p,plastic,.884,.425,1.048,0,0,.578,.085)
   box(p,gun,.88,.431,.484,0,0,.623,.059)
   box(p,satin,.599,.234,.33,0,0,-.071,.021)
   box(p,lit(0x83ffca),.846,.371,.061,0,0,.264,.021)
   cyl(p,black,.192,.517,0,0,1.173)
   for(let j=0;j<5;j++)tor(p,gun,.193,.018,0,0,1.067+j*.076)
   return p
 }
 const from=plug(),to=plug()
 from.rotation.y=-pi/2
 const output=dp=>dp?vec(-5.256,-.575,1.594):vec(-5.256,-.575,-.163)
 const main=dp=>dp?vec(-5.344,1.825,-1.59):vec(-5.344,2.296,-1.594)
 const cable=mesh(link,new T.BufferGeometry(),mat(0x282f40,.24,.46),0,0,0)
 let prev='',route
 function wire(dp,pull){
   const key=dp+' '+pull.toFixed(3)+' '+mon.rotation.y.toFixed(5)+' '+mon.position.z.toFixed(3)
   if(key===prev)return
   prev=key
   from.position.copy(output(dp)).x-=pull*1.35
   const axis=vec(0,0,-1).applyQuaternion(mon.quaternion)
   to.rotation.y=mon.rotation.y+pi
   to.position.copy(input(dp)).multiplyScalar(mon.scale.x).applyQuaternion(mon.quaternion).add(mon.position).addScaledVector(axis,pull*1.05)
   const a=from.position.clone(),b=to.position.clone()
   const bend=b.clone().addScaledVector(axis,2.14)
   route=new T.CatmullRomCurve3([a,a.clone().add(vec(-1.3,0,0)),a.clone().add(vec(-1.943,-.285,.088)),vec(-8.5,-2.817,2.345),vec(-7.329,-4.486,4.24),vec(-4.68,-4.66,5.291),vec(-2.374,-4.46,6.1),bend.clone().setY(-4.28),bend.clone().setY(-2.23),b.clone().addScaledVector(axis,1.27),b])
   cable.geometry.dispose();cable.geometry=new T.TubeGeometry(route,78,.127,10,false)
 }
 const effects=[]
 function path(parent,pts,color,radius=.037,n=3){
   const g=group(parent),curve=new T.CatmullRomCurve3(pts.map(a=>vec(...a)))
   const paint=new T.MeshBasicMaterial({color,transparent:true,opacity:.81,depthTest:false,depthWrite:false})
   const tube=mesh(g,new T.TubeGeometry(curve,48,radius,7,false),paint,0,0,0)
   tube.renderOrder=4
   const dots=[]
   for(let i=0;i<n;i++){
     let dot=group(g)
     for(const [k,col,op] of [[4.8,color,.27],[2.46,color,1],[1.35,0xffffff,1]]){
       const ball=mesh(dot,new T.SphereGeometry(k*radius,12,9),new T.MeshBasicMaterial({color:col,opacity:op,transparent:true,depthTest:false,depthWrite:false}),0,0,0)
       ball.renderOrder=k>4?5:k>2?6:7
     }
     dots.push(dot)
   }
   const line={g,tube,curve,dots,move(t){
     dots.forEach((v,j)=>v.position.copy(line.curve.getPointAt((t+j/n)%1)))
   }}
   effects.push(line)
   return line
 }
 const blue=0x5bceff,yellow=0xffce52,mint=0x60ffc1,lavender=0xc99aff
 const bus=path(world,[[-2.045,1.476,-1.39],[-2.045,.68,-1.695],[-2.045,-.36,-1.699],[-1.87,-.432,-.918],[-1.504,-.388,.314]],blue,.043,3)
 const power=path(world,[[-1.04,-4.097,1.765],[.377,-4.202,1.737],[1.59,-4.048,1.627],[2.386,-3.386,1.238],[2.468,-2.39,2.293],[2.561,-1.396,2.752],[2.447,-.942,2.73],[2.433,-.889,2.207]],yellow,.044,4)
 const links=[]
 for(let a of [-1,1])for(let b of [-1,1]){
   const pts=[[a*.42,b*.22,-.125],[a*.753,b*.242,-.139],[a*1.018,b*.36,-.148],[a*1.179,b*.36,-.155]]
   const pts2=[[a*.28,b*.426,-.12],[a*.313,b*.702,-.13],[a*.345,b*.833,-.147],[a*.35,b*1.09,-.158]]
   links.push(path(card,pts,lavender,.016,1),path(card,pts2.reverse(),mint,.016,1))
 }
 const signal=path(link,[[0,0,0],[1,1,1]],mint,.066,4)
 signal.g.traverse(m=>{if(m.isMesh)m.material.depthTest=true})
 signal.tube.material.opacity=.31
 signal.dots.forEach(dot=>dot.children[2].scale.setScalar(1.7))
 let lastRoute
 function bracket(g,x,y,z,w,h,color,angle=0){
   const pivot=group(g,x,y,z);pivot.rotation.y=angle
   const material=new T.MeshBasicMaterial({color,depthTest:false,depthWrite:false,transparent:true})
   for(let s of [-1,1])for(let j of [0,1]){
     const m=box(pivot,material,j?w:.036,j?.036:h,.031,j?0:s*w/2,j?s*h/2:0,0)
     m.renderOrder=3
   }
   return pivot
 }
 const slot=bracket(world,-2.158,-.447,-1.704,4.855,.424,blue)
 const edgeGlow=bracket(card,-1.23,-1.794,-.406,3.966,.52,0xffd26c)
 const boardGlow=bracket(card,0,0,-.112,1.364,1.37,lavender)
 const powerGlow=bracket(world,2.438,-.879,2.647,1.144,.624,yellow)
 const videoGlow=bracket(world,-5.27,-.575,-.163,.856,.42,mint,-pi/2)
 const cam=new T.OrthographicCamera(-1,1,1,-1,.1,180)
 cam.position.z=75;cam.updateMatrixWorld()
 function render(s,ratio,dt){
   const [pitch,yaw,x,y,z,height,width,lift,flip,split,unplug,display]=s.pose
   const k=s.step,t=s.elapsed,dp=s.dp,live=s.active
   cpuWindow(s.pose[12]);psuWindow(s.pose[13])
   mon.rotation.y=-1.145+2.797*s.pose[14]
   world.rotation.set(pitch,yaw,0,'XYZ')
   world.position.copy(vec(x,y,z).applyQuaternion(world.quaternion)).negate()
   const half=Math.max(height,width/ratio)/(2*s.zoom)
   cam.left=-half*ratio;cam.right=half*ratio;cam.top=half;cam.bottom=-half;cam.updateProjectionMatrix()
   card.position.set(-.767,-.96+flip*1.246,.233+lift);card.rotation.x=pi/2-flip*1.554
   cool.position.set(.08*split,-6.74*split,1.51*split)
   shade.opacity=.864*flip;plane.visible=flip>.01
   lead.visible=unplug<.97;lead.position.z=.827*unplug
   if(!s.reduce&&k>0&&k!==4){
     turnFans(fans,dt*.175)
     turnFans(pc.userData.blades,dt*.155)
   }
   mon.visible=display>.015
   mon.position.z=12.41+(1-display)*9
   slot.visible=k===0&&live&&lift>.15;edgeGlow.visible=slot.visible&&lift>.35
   bus.g.visible=k===0&&live&&lift<=.15
   power.g.visible=powerGlow.visible=k===1&&live&&unplug<.025
   boardGlow.visible=k===2&&split>.85
   links.forEach((v,i)=>{v.g.visible=boardGlow.visible;v.move(t*.88+(i%2)*.24)})
   bus.move(t*.54);power.move(t*.72)
   videoGlow.visible=k===3&&display>.86
   videoGlow.position.z=output(dp).z
   link.visible=k===3&&live&&display>.995
   if(link.visible){
     wire(dp,1-smooth18((t-1.08)/1.21))
     signal.g.visible=t>2.26
     if(signal.g.visible){
       if(lastRoute!==route){
         lastRoute=route;signal.curve=route;signal.tube.geometry.dispose()
         signal.tube.geometry=new T.TubeGeometry(route,78,.135,10,false)
       }
       signal.move((t-2.26)*.65)
       signal.dots.forEach((dot,i)=>dot.visible=t>2.26+(i?1-i/4:0)*1.54)
     }
   }
   const level=link.visible?smooth18((t-3.78)/.48):0
   picture.color.setRGB(.001+level,.002+level,.004+level)
   pilot.color.setHex(level>.2?mint:0x777785)
   renderer.render(scene,cam)
 }
 function project(where,object=world){
   let a=object.localToWorld(where).project(cam)
   return [(1+a.x)*50,(1-a.y)*50]
 }
 function markers(s){
   if(s.step===0)return s.pose[7]>.35?[['PCIe x16',...project(vec(-3.017,-.439,-1.704)),0,34],['Kontakte',...project(vec(-.788,-1.845,-.45),card),1,68]]:[['CPU',...project(vec(-2.717,2.27,-1.395)),0,21],['Grafikkarte',...project(vec(1.129,-.85,2.16)),1,66]]
   if(s.step===1)return [['Netzteil',...project(vec(-4.25,-4.1,2.417)),0,85],['Strom',...project(vec(2.45,-.908,2.653)),1,23]]
   if(s.step===2)return [['GPU',...project(vec(-.36,.282,-.141),card),0,25],['VRAM',...project(vec(1.18,-.36,-.198),card),1,67]]
   if(s.step===4)return [project(main(s.dp)),project(output(s.dp))]
   return []
 }
 return kit18={render,markers,picture}
}
function smooth18(t){let x=T.MathUtils.clamp(t,0,1);return x*x*(3-2*x)}

const flowShots=[
 [.365,-.161,-.794,-.45,1.34,9.55,14.18,3.588,0,0,1,0,1,0,0],
 [-.118,-.279,.316,-2.14,1.34,7.535,13.946,0,0,0,0,0,0,1,0],
 [.079,-.204,-.767,.008,7.507,6.927,12.117,7.23,1,1,1,0,0,0,0],
 [.137,1.151,-.15,-.34,6.51,13.473,22.94,0,0,0,0,1,0,0,0],
 [.031,1.556,-5.24,.678,0,6.666,10.48,0,0,0,0,0,0,0,0]
]
const initial18=[.126,-.395,0,0,0,12.31,13.87,0,0,0,1,0,0,0,0]
function chart18(host,marks,pick){
 const hints=document.createElement('div')
 hints.className='rigHints h18'
 hints.innerHTML='<svg width="100%" height="100%"><path/><circle r="3.5"/><path/><circle r="3.5"/></svg><span></span><span></span>'
 host.appendChild(hints)
 const labels=Array.from(hints.querySelectorAll('span')),lines=hints.querySelectorAll('path'),tips=hints.querySelectorAll('circle')
 let targets=[0,1].map(i=>{
   const b=document.createElement('button');b.className='port18'
   b.ariaLabel='Buchse '+(i?'B':'A');b.hidden=true
   b.innerHTML='<b>'+(i?'B':'A')+'</b>'
   b.onclick=()=>pick(i);host.append(b);return b
 })
 function update(s){
   const menu=s.step===4,visible=s.active&&!s.manual
   hints.hidden=menu||!visible||s.step===3
   const points=visible?marks(s):[]
   for(let j=0;j<2;j++){
     let el=targets[j]
     el.hidden=!menu||!visible
     if(!el.hidden){
       const [x,y]=points[j]
       el.style.left=x+'%';el.style.top=y+'%'
       el.classList.toggle('miss',s.miss&&j===0)
     }
     if(hints.hidden)continue
     const [txt,x,y,side,level]=points[j],tag=labels[j],w=host.clientWidth,h=host.clientHeight
     if(tag.textContent!==txt)tag.textContent=txt
     tag.style.left=side?'auto':'1%';tag.style.right=side?'1%':'auto';tag.style.top=level+'%'
     const x1=side?w*.99-tag.offsetWidth:w*.01+tag.offsetWidth,y1=h*level/100,tx=w*x/100,ty=h*y/100
     lines[j].setAttribute('d','M'+x1+' '+y1+' H'+(x1*.77+tx*.23)+' L'+tx+' '+ty)
     tips[j].setAttribute('cx',tx);tips[j].setAttribute('cy',ty)
   }
 }
 return update
}
window.chart18=chart18
window.lessonRig18=function(host,url,answer){
 const kit=buildFlow18(),c=renderer.domElement,ctrl=new AbortController(),reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let s={pose:initial18.slice(),zoom:1,step:0,reduce,dp:false,active:false,elapsed:0,manual:false}
 const prev=[c.style.cssText,c.className,c.getAttribute('aria-label'),c.getAttribute('tabindex')]
 c.style.cssText='';c.className='orbit';c.tabIndex=0;c.setAttribute('aria-label','3D-Modell. Ziehen zum Drehen, Mausrad zum Zoomen. Pos1 zum Wiederholen.')
 host.append(c)
 const markers=chart18(host,kit.markers,answer)
 let start=0,last=0,frame=0,w=0,h=0,dead=false,src=initial18.slice(),mag=1,hold=false,drag=null,st=0,dirty=true,back=null
 function wake(){if(!dead&&!frame)frame=requestAnimationFrame(run)}
 if(!kit.picture.map){
  kit.picture.map=new T.TextureLoader().load(url,wake)
  kit.picture.map.colorSpace=T.SRGBColorSpace
  kit.picture.needsUpdate=true
 }
 function run(now){
   frame=0;if(!w||!h||dead)return
   if(!dirty&&now-last<31){wake();return}
   const dt=Math.max(0,Math.min(72,now-last));last=now
   const t=s.elapsed=reduce?[1.98,2,2,5,2][s.step]:hold?st:Math.max(0,(now-start)/1000)
   if(!s.manual){
     const u=reduce?1:smooth18(t/1.065),target=flowShots[s.step]
     s.pose=src.map((v,i)=>{
       let a=u
       if(!reduce&&i===9)a=s.step===2?smooth18((t-.615)/.678):smooth18(t/.34)
       if(!reduce&&i===10)a=target[10]?smooth18(t/.246):smooth18((t-.73)/.337)
       return v+(target[i]-v)*a
     })
     if(s.step===0&&!reduce){
       const plug=smooth18((t-2.85)/1.01)
       s.pose[7]*=1-plug;s.pose[3]+=.668*plug;s.pose[4]-=1.61*plug
       s.pose[0]-=.181*plug;s.pose[5]-=1.23*plug
     }
     s.zoom=mag+(1-mag)*u
     s.active=reduce||t>=1.062
   }
   if(s.step===3){
     s.pose[14]=back?back.from+(back.target-back.from)*(reduce?1:smooth18((now-back.time)/965)):reduce?0:1-smooth18((t-3.98)/1.33)
   }
   kit.render(s,w/h,hold?0:dt)
   if(dirty||t<4.2||!s.active)markers(s)
   dirty=false
   if(!reduce&&(!hold||back&&now-back.time<975)&&(s.step!==4||!s.active))wake()
 }
 function resize(){
   w=host.clientWidth;h=host.clientHeight;if(!w||!h)return
   let scale=Math.min(1.82,Math.max(1.28,devicePixelRatio),1550/w)
   renderer.setSize(Math.ceil(w*scale),Math.ceil(h*scale),false);dirty=true;wake()
 }
 function show(step,dp){
   src=s.pose.slice();mag=s.zoom;src[1]-=Math.round((src[1]-flowShots[step][1])/(pi*2))*pi*2
   s.step=step;s.dp=dp;s.miss=false;s.active=false;s.manual=false;back=null
   start=performance.now();s.elapsed=0;hold=false;dirty=true;wake()
 }
 function on(name,f){c.addEventListener(name,f,{signal:ctrl.signal,passive:false})}
 function change(x,y,scale){
   if(s.step===4||!s.active||s.step===2&&s.elapsed<1.3)return
   s.manual=true;dirty=true;s.zoom=T.MathUtils.clamp(s.zoom*scale,.72,2.4)
   s.pose[1]+=x;s.pose[0]=T.MathUtils.clamp(s.pose[0]+y,-1.37,1.37);wake()
 }
 on('pointerdown',e=>{if(s.step===4)return;c.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY]})
 on('pointermove',e=>{if(drag){change(4*(e.clientX-drag[0])/w,3*(e.clientY-drag[1])/h,1);drag=[e.clientX,e.clientY]}})
 on('lostpointercapture',()=>drag=null)
 on('wheel',e=>{if(s.step!==4){e.preventDefault();change(0,0,Math.exp(T.MathUtils.clamp(-e.deltaY*.0019,-.35,.35)))}})
 on('keydown',e=>{
   const k=e.key
   if(k==='Home')show(s.step,s.dp)
   else if(k.startsWith('Arrow'))change(k==='ArrowLeft'?-.18:k==='ArrowRight'?.18:0,k==='ArrowUp'?-.16:k==='ArrowDown'?.16:0,1)
   else if(['+','=','-'].includes(k))change(0,0,k==='-'?.8:1.25)
   else return
   e.stopPropagation();e.preventDefault()
 })
 const obs=new ResizeObserver(resize);obs.observe(host);resize()
 return {show,rear(on){back={from:s.pose[14],target:+on,time:performance.now()};dirty=true;wake()},wrong(){s.miss=true;dirty=true;wake()},pause(on){
    if(on===hold)return
    if(on)st=s.elapsed;else start=performance.now()-st*1000
    hold=on;dirty=true;wake()
 },dispose(){
   dead=true;cancelAnimationFrame(frame);obs.disconnect();ctrl.abort();c.remove()
   c.style.cssText=prev[0];c.className=prev[1]
   ;['aria-label','tabindex'].forEach((a,i)=>prev[i+2]===null?c.removeAttribute(a):c.setAttribute(a,prev[i+2]))
 }}
}

// Male video connectors. Local +Z points toward the mating face, −Z follows the cable.
// Dimensions are illustrative. Part coordinates stay in the local frame for 360° inspection.
function makePlug(index){
 const p=new T.Group(), P=Math.PI
 const isVGA=index===0, isDVI=index===1, isHDMI=index===2, isDP=index===3, isC=index===4
 const nick=mat(0xc9cdd5,.78,.28), lip=mat(0xe4e7ef,.86,.2)
 const pin=mat(0xf6c169,.82,.22), deep=mat(0x040608,.12,.43), darkGrip=mat(0x151720,.12,.38)
 const shell=mat([0x2165c3,0xb6b8b2,0x1d2128,0x23252d,0xbcc0c6][index],.14,.42)
 const ribs=mat([0x174988,0x949692,0x10131a,0x161922,0x999fa5][index],.16,.54)
 const grip=mat([0x3577d6,0xc8cbc6,0x30343e,0x393e4b,0xb7bcc7][index],.13,.46)
 const names=['VGA','DVI-D','HDMI','DP','USB-C']
 p.name=names[index]
 function rect(w,h,r){
   const b=new T.Shape(),x=w*.5,y=h*.5
   b.moveTo(x-r,y);b.lineTo(-x+r,y);b.absarc(-x+r,y-r,r,P/2,P,false)
   b.lineTo(-x,-y+r);b.absarc(-x+r,-y+r,r,P,1.5*P,false)
   b.lineTo(x-r,-y);b.absarc(x-r,-y+r,r,P*1.5,P*2,false)
   b.lineTo(x,y-r);b.absarc(x-r,y-r,r,0,P*.5,false)
   b.closePath();return b
 }
 function shape(points){
   if(points.isShape||points instanceof T.Shape)return points
   return poly(points)
 }
 function wall(out,inside,from,to,material,bevel=.045){
   const contour=shape(out),cut=shape(inside)
   const path=new T.Path();path.curves=cut.curves;contour.holes.push(path)
   return profile(p,contour,to-from,from,material,bevel)
 }
 function rod(r,d,x,y,z,c=nick,n=20,r0=r){
   let a=mesh(p,new T.CylinderGeometry(r,r0,d,n),c,x,y,z)
   a.rotation.x=P/2;return a
 }
 function ring(r,t,x,y,z,c){
   return mesh(p,new T.TorusGeometry(r,t,6,36),c,x,y,z)
 }
 function imprint(text,w,h,y,z,col='#d8dce2'){
   let a=label(p,text,w,h,0,y,z,col);a.rotation.x=-P/2
 }
 function tail(start,r,far,gripColor=shell){
   const boot=r*2.85
   rod(r*.83,far,0,0,start-far*.5,gripColor===shell?ribs:darkGrip,40)
   rod(r*1.26,r*.75,0,0,start-r*.31,gripColor,42,r*1.2)
   ring(r*1.23,r*.06,0,0,start-r*.23,gripColor)
   for(let i=0;i<5;i++){
     let radius=r*(1.16-.05*i),z=start-r*.71-(i+.5)*(boot-r*.71)/5
     rod(radius,r*.335,0,0,z,gripColor,38,radius-.026*r)
     ring(radius-r*.038,r*.045,0,0,z+r*.134,gripColor)
   }
   rod(r*.955,r*.25,0,0,start-boot-r*.095,gripColor,32,r*.9)
   rod(r*.65,.05,0,0,start-far-.01,ribs)
 }
 function thread(x,handleR,front,rear){
   rod(1.11,front+.7,x,0,front*.5-.35,nick,24)
   rod(1.89,.38,x,0,.24,nick,36)
   ring(1.55,.137,x,0,.478,lip)
   for(let j=0;j<7;j++)ring(1.11,.151,x,0,front-.25-j*.48,lip)
   rod(.88,.31,x,0,front+.115,lip,24,1.13)
   rod(1.34,-rear+.6,x,0,rear*.5-.11,alloy)
   const length=11.6
   rod(handleR,length,x,0,rear-length/2,ribs,32)
   for(let j=0;j<18;j++){
     let a=j*2*P/18
     rod(.238,length-.72,x+handleR*Math.cos(a),handleR*Math.sin(a),rear-length/2,grip,8)
   }
   for(let j of [rear-.4,rear-length+.34])ring(handleR-.059,.23,x,0,j,shell)
   rod(handleR-.21,.19,x,0,rear-length-.055,shell,28)
   box(p,ribs,handleR*1.35,.49,.032,x,0,rear-length-.16)
 }
 if(isVGA||isDVI){
   const w=isVGA?30.9:39.7,W=isVGA?23.1:30.7,H=isVGA?13.5:14.8,L=isVGA?22.6:23.1
   const dShape=(W,H,delta,r)=>{
     const x=W/2,y=H/2,k=x-delta
     const f=new T.Shape()
     f.moveTo(-x+r,y);f.lineTo(x-r,y);f.quadraticCurveTo(x,y,x-.06,y-r)
     f.lineTo(k+.15,-y+r);f.quadraticCurveTo(k,-y,k-r,-y);f.lineTo(-k+r,-y)
     f.quadraticCurveTo(-k,-y,-k-.15,-y+r);f.lineTo(-x+.06,y-r)
     f.quadraticCurveTo(-x,y,-x+r,y);f.closePath();return f
   }
   box(p,shell,W,H,L,0,0,-L/2,2.1)
   box(p,shell,w,H,7,0,0,-3.56,1.05)
   box(p,ribs,w-.22,H-.32,.38,0,0,-1.47,.16)
   box(p,nick,w-.4,H-.58,.54,0,0,.085, .234)
   const screwX=isVGA?12.49:16.5
   for(let k of [-1,1])thread(k*screwX,isVGA?2.54:2.9,5.08,-7.72)
   for(let side of [-1,1]){
     box(p,ribs,W-6.1,.4,10.57,0,side*(H/2-.07),-15.31,.16)
     for(let j=0;j<7;j++)box(p,grip,W-6.76,.58,.68,0,side*(H/2+.116),-10.87-j*1.48,.21)
   }
   imprint(names[index],W*.51,3.8,H/2+.027,-5.27,isVGA?'#dcefff':'#4a4b50')
   tail(-L+.32,isVGA?3.29:3.64,isVGA?15.6:17.2)
   const fw=isVGA?16.8:25.85,fh=isVGA?8.89:9.18,cut=isVGA?1.39:1.04
   const outline=(n=0)=>dShape(fw-n,fh-n,cut,1.24-n*.18)
   wall(outline(),outline(.82),.26,6.53,nick)
   wall(outline(-.05),outline(.72),6.48,6.78,lip,.076)
   profile(p,outline(.92),1.24,.34,isVGA?mat(0x0d2f66,.13,.5):mat(0x31343c,.19,.56),.04)
   if(isVGA){
     for(let row=0;row<3;row++)for(let col=0;col<5;col++){
       let x=(col-2)*2.29+(row===1?.59:-.51),y=(1-row)*2.02
       rod(.49,.33,x,y,1.756,deep,14)
       rod(.338,4.38,x,y,3.95,pin,18)
       rod(.188,.31,x,y,6.28,pin,18,.338)
     }
   }else{
     for(let row=-1;row<=1;row++)for(let col=0;col<8;col++){
       let x=-5.66+col*2.035,y=row*2.39
       box(p,deep,1.16,1.06,.4,x,y,1.79)
       box(p,pin,.84,.62,4.85,x,y,3.97,.108)
     }
     box(p,deep,4.5,1.16,.36,-9.075,0,1.73,.095)
     box(p,pin,3.26,.53,5.18,-9.075,0,4,.105)
   }
 }else if(isHDMI||isDP){
   const w=isDP?20.5:19.1,h=isDP?11.27:10.1,l=isDP?22.38:19.8
   box(p,shell,w,h,l,0,0,-l/2,1.31)
   box(p,darkGrip,w-.89,h-.86,.87,0,0,.017,.26)
   profile(p,rect(w+.04,h+.04,1.31),.198,-1.96,gun,.024)
   for(let s of [-1,1]){
     for(let i=0;i<7;i++)box(p,grip,.41,h*.61,.53,s*(w/2-.068),0,-5.15-i*1.75,.194)
     box(p,ribs,w-.81,.62,1.046,0,s*(h/2-.246),-l+2.55,.24)
   }
   if(isDP){
     box(p,deep,11.06,.631,13.4,0,h/2-.047,-10.65,.3)
     box(p,grip,10.52,.774,12.76,0,h/2+.275,-10.65,.374)
     for(let j=0;j<4;j++)box(p,alloy,7.14,.33,.462,0,h/2+.706,-11.286-j*1.25,.148)
     imprint('DP',5.38,4.82,h/2+.68,-7.636)
   }else{
     profile(p,rect(w+.09,h+.09,1.31),.72,-l+3.08,gun,.045)
     profile(p,rect(w+.25,h+.26,1.31),.234,-l+3.31,mat(0x9681fb,.33,.28),.026)
     imprint('HDMI',12.46,4.76,h/2+.036,-9.27)
   }
   tail(-l+.362,3.67,16.9)
   const cut=(s)=>isHDMI?
     [[-6.93+s,2.218-s],[6.93-s,2.218-s],[6.93-s,-.855+s*.37],[5.50-s*.41,-2.218+s],[-5.50+s*.41,-2.218+s],[-6.93+s,-.855+s*.37]]:
     [[-7.99+s,2.316-s],[7.99-s,2.316-s],[7.99-s,-2.316+s],[-6.39+s*.39,-2.316+s],[-7.99+s,-.715+s*.41]]
   const end=isHDMI?10.83:11.52,surface=isDP?nick:mat(0xe7b564,.78,.23)
   wall(cut(0),cut(.293),.38,end,surface)
   wall(cut(-.027),cut(.273),end-.161,end+.061,isHDMI?pin:lip,.055)
   profile(p,poly(cut(.298)),end-3.1,.46,deep,.042)
   const ins=mat(0x17181c,.04,.47)
   for(let k of [-1,1]){
     const count=isHDMI&&k<0?9:10
     const pitch=isHDMI?1.018:1.139
     box(p,ins,isHDMI?10.82:12.06,.947,2.633,0,k*1.362,end-1.566,.074)
     for(let i=0;i<count;i++){
       let x=(i-(count-1)/2+(isDP?k*.223:0))*pitch
       box(p,deep,.616,.53,2.63,x,k*1.115,end-1.455,.049)
       box(p,pin,.391,.181,2.413,x,k*.876,end-1.489,.055)
       box(p,pin,.38,.483,.121,x,k*1.019,end-.108,.048)
     }
     if(isHDMI){
       for(let s of [-1,1]){
         box(p,alloy,1.758,.069,1.94,s*4.299,k*2.255,5.37,.029)
         box(p,deep,1.434,.059,1.65,s*4.299,k*2.288,5.37,.027)
       }
     }
   }
   if(isDP){
     for(let s of [-1,1]){
       box(p,deep,1.24,.104,4.92,s*5.5,2.367,6.76,.042)
       box(p,nick,.841,.235,4.44,s*5.5,2.456,6.68,.083)
       box(p,lip,.844,.42,.626,s*5.5,2.6,8.48,.146)
     }
   }
 }else if(isC){
   const w=12.1,h=6.49,L=15.82
   profile(p,rect(w-.56,h-.56,2.53),L-.35,-L+.169,shell,.26)
   wall(rect(w-.4,h-.4,2.64),rect(w-1.12,h-1.12,2.16),-L+.496,-L+.91,grip,.043)
   profile(p,rect(10.73,5.354,2.59),.34,.04,ribs,.082)
   imprint('USB-C',6.26,1.968,h/2+.015,-7.53,'#646875')
   const oval=n=>rect(8.239-n,2.437-n,1.205-n/2)
   wall(oval(0),oval(.36),.19,7.068,nick,.033)
   wall(oval(-.016),oval(.335),7.017,7.183,lip,.029)
   wall(oval(.401),rect(6.732,1.273,.619),.5,7.031,darkGrip,.027)
   profile(p,oval(.43),4.268,.372,deep,.03)
   for(let s of [-1,1])for(let i=0;i<12;i++){
     if(s<0&&(i===5||i===6))continue
     const x=(i-5.5)*.505
     box(p,pin,.239,.146,1.86,x,.567*s,5.422,.038)
     box(p,pin,.229,.149,.46,x,.605*s,6.446,.057).rotation.x=-s*.164
   }
   for(let j of [-1,1])box(p,alloy,.84,.061,.428,j*2.534,1.243,2.41,.016)
   tail(-L+.291,2.199,11.5)
 }
 const object=merged(p);object.name=names[index];return object
}


// The desk and the close-up share this chassis. Its local +Z axis points out of the side panel.
function chassis8(tower,world){
 const shell=group(tower,0,0,0);shell.rotation.y=-pi/2
 const lid=group(shell,0,1.48,.665),rim=mat(0x35384a,.65,.36),body=mat(0x161b29,.48,.42)
 for(let y of [.088,2.875])box(shell,body,1.99,.15,1.33,0,y,0,.048)
 for(let x of [-.944,.944])box(shell,body,.112,2.84,1.33,x,1.48,0,.038)
 box(shell,graphite,1.87,2.77,.055,0,1.48,-.63,.02)
 for(let x of [-.885,.885])box(shell,rim,.062,2.67,.065,x,1.48,.58,.016)
 for(let y of [.177,2.79])box(shell,rim,1.83,.065,.066,0,y,.58,.012)
 box(lid,body,1.955,2.81,.086,0,0,0,.04)
 box(lid,mat(0x262b3a,.35,.55),1.81,2.64,.018,0,0,.042,.035)
 for(let x of [-.915,.915])for(let y of [-1.34,1.34])cyl(lid,steel,.016,.008,x,y,.048)
 // I/O shield and ventilation on the rear.
 let back=group(shell,-1.005,1.5,-.002);back.rotation.y=-pi/2
 box(back,edge,.43,1.21,.04,-.31,.57,.003,.012)
 for(let k=0;k<4;k++){box(back,silver,.298,.137,.03,-.31,.14+k*.256,.026);box(back,dark,.24,.086,.02,-.31,.14+k*.256,.05)}
 for(let i=0;i<7;i++)box(back,rim,.99,.05,.024,0,-.7+i*.105,0,.011)
 let face,chip,card,partScene,partCam,cpuBig,cardBig,blade=[],dial,fanTime=0,detailRot=[0,0],maps=[],powered=true
 const ramp=(x,lo,hi)=>{let p=Math.max(0,Math.min(1,(x-lo)/(hi-lo)));return p*p*(3-2*p)}
 function buildParts(){
 const teal=lit(0x5bffd7),purple=lit(0xc29dff),alloy8=mat(0xb9c2d6,.69,.32)
 let a=new T.Group()
 box(a,0x0f2530,1.71,2.23,.055,-.015,1.623,-.539,.025)
 decal(a,1.69,2.204,-.015,1.62,-.507,circuits)
 for(let x of [-.795,.767])for(let y of [.602,1.46,2.65]){cyl(a,silver,.037,.024,x,y,-.492);cyl(a,dark,.014,.026,x,y,-.487)}
 // Power stages, chipset, memory and the empty PCIe x16 socket.
 for(let k=0;k<6;k++){
 let x=-.635+k*.125
 box(a,gun,.113,.144,.115,x,2.476,-.435,.012)
 box(a,steel,.105,.109,.063,x,2.585,-.455,.01)
 for(let t=0;t<3;t++)box(a,rim,.022,.114,.014,x-.038+.038*t,2.47,-.372)
 box(a,edge,.143,.092,.084,-.602,1.66+k*.132,-.445,.013)
 cyl(a,alloy8,.037,.083,-.478,1.675+k*.124,-.443)
 }
 for(let y of [2.28,1.87,1.57]){
 box(a,0x45495a,.192,.228,.319,-.754,y,-.344,.02)
 box(a,edge,.16,.03,.325,-.755,y+.017,-.341)
 }
 for(let n=0;n<4;n++){
 let x=.269+n*.126
 box(a,rim,.092,1.091,.119,x,2.05,-.434,.013)
 for(let y of [1.525,2.569])box(a,silver,.093,.069,.17,x,y,-.426,.009)
 if(n%2){
 box(a,0x194643,.045,.995,.246,x,2.04,-.316,.012)
 box(a,0x344657,.083,.977,.117,x,2.04,-.169,.016)
 box(a,lit(0x83aacc),.03,.86,.021,x,2.04,-.108,.008)
 for(let j=0;j<7;j++)box(a,dark,.056,.099,.098,x,1.65+j*.127,-.289,.006)
 }}
 for(let y of [.734,1.293]){
 box(a,gun,1.03,.118,.121,-.211,y,-.44,.016)
 box(a,y>1?alloy8:steel,.991,.077,.029,-.213,y,-.375,.007)
 box(a,dark,.93,.028,.015,-.217,y,-.352)
 box(a,edge,.088,.112,.12,.324,y,-.402,.01)
 }
 for(let n=0;n<14;n++)box(a,steel,.017,.278,.113,.44+n*.024,.852,-.443)
 for(let n=0;n<3;n++)box(a,black,.175,.064,.123,.656,1.122+n*.105,-.43,.012)
 cyl(a,alloy8,.114,.062,-.48,.992,-.45);cyl(a,0x66768a,.095,.03,-.48,.992,-.41)
 box(a,body,1.805,.378,1.162,0,.34,-.014,.029)
 box(a,edge,1.68,.288,.042,0,.348,.563,.014)
 for(let i=0;i<22;i++)box(a,dark,.019,.182,.014,-.74+.04*i,.346,.59,.006)
 for(let i=0;i<3;i++)box(a,rim,.71,.036,.035,.456,.305+.06*i,.599,.008)
 for(let i=0;i<4;i++){
 let curve=new T.CatmullRomCurve3([vec(.72,1.71+i*.085,-.405),vec(.769,1.632+i*.079,-.112),vec(.76,1.283+i*.07,.069),vec(.733-i*.04,.524,.096)])
 mesh(a,new T.TubeGeometry(curve,28,.022,6),i===2?0x686184:0x303141,0,0,0)
 }
 // Socket and retention frame, with the CPU cooler omitted for this cutaway.
 box(a,gun,.692,.756,.103,-.113,2.013,-.452,.025)
 box(a,alloy8,.624,.679,.094,-.113,2.013,-.378,.031)
 for(let x of [-.405,.177])for(let y of [1.709,2.319])cyl(a,dark,.021,.015,x,y,-.31)
 face=merged(a);shell.add(face)
 let proc=new T.Group()
 box(proc,0x12514a,4.27,4.5,.22,0,0,0,.12)
 box(proc,0x203b39,4.12,4.34,.1,0,0,.098,.09)
 box(proc,alloy8,3.8,3.94,.138,0,0,.166,.092)
 box(proc,0x142439,3.59,3.75,.149,0,0,.218,.088)
 for(let sign of [-1,1])for(let t=0;t<19;t++){
 let n=(t-9)*.202
 box(proc,gold,.105,.084,.037,sign*1.994,n,.164,.009)
 box(proc,gold,.072,.118,.037,n,sign*2.081,.164,.009)
 }
 for(let x=0;x<4;x++)for(let y=0;y<2;y++){
 let u=-1.24+x*.823,v=.484+y*.743
 box(proc,0x525a94,.756,.659,.086,u,v,.312,.045)
 box(proc,0x393e71,.661,.571,.024,u,v,.362,.024)
 for(let n=0;n<6;n++)box(proc,0x7882be,.505,.027,.014,u,v-.182+n*.071,.38)
 }
 box(proc,0x282e58,1.34,.557,.092,0,.875,.421,.047)
 label(proc,'CPU',1.18,.531,0,.86,.484,'#ffffff')
 box(proc,teal,3.237,1.216,.1,0,-.92,.337,.036)
 box(proc,0x133f47,3.136,1.11,.083,0,-.92,.4,.035)
 for(let x of [-1.36,-1.13,1.13,1.36])for(let j=0;j<4;j++)box(proc,0x2a9582,.135,.137,.04,x,-1.225+j*.205,.455,.015)
 label(proc,'iGPU',1.84,.77,0,-.906,.47,'#70ffdc')
 for(let x=-1.83;x<=1.84;x+=.19)for(let y=-1.94;y<=1.94;y+=.19)box(proc,gold,.088,.088,.019,x,y,-.115)
 cpuBig=merged(proc)
 chip=cpuBig.clone();chip.position.set(-.113,2.01,-.279);chip.scale.setScalar(.125);shell.add(chip)
 let gg=new T.Group()
 for(let n of [0,3,4,5,6,7]){let ob=createUnit(1,n);ob.position.z=[0,0,0,.05,.12,-.07,0,0][n];gg.add(ob)}
 cardBig=merged(gg)
 let rotor8=rotor()
 for(let dir of [-1,1]){let f=rotor8.clone();f.position.set(dir*1.817,0,.798);cardBig.add(f);blade.push(f)}
 card=cardBig.clone();card.scale.setScalar(.211);card.rotation.x=pi/2;card.position.set(-.016,1.18,.063);shell.add(card)
 blade.push(...card.children.slice(-2))
 // Teal and violet marks on the two relevant sockets.
 let port=group(shell,-.113,2.01,-.278)
 for(let sign of [-1,1]){
 box(port,teal,.63,.023,.022,0,sign*.339,0)
 box(port,teal,.023,.687,.022,sign*.305,0,0)
 }
 let lightbar=group(shell,0,1.042,.432)
 box(lightbar,purple,1.511,.029,.03,0,0,0,.009)
 dial={port,lightbar}
 partScene=new T.Scene();partScene.environment=env;partScene.environmentIntensity=1
 partCam=new T.OrthographicCamera(-9,9,5,-5,.1,80);partCam.position.z=30
 partScene.add(cpuBig,cardBig,new T.HemisphereLight(0xefedff,0xa9aacb,.64))
 for(let [x,y,z,p,color] of [[4,7,6,2.25,0xffffff],[-4,-3,3,1.9,0xc0adff]]){
 let l=new T.DirectionalLight(color,p);l.position.set(x,y,z);partScene.add(l)
 }
 }
 function update(progress,gpu){
 let open=ramp(progress,.31,.76)
 lid.visible=open<.998;lid.position.set(-open*1.81,1.48+.85*open,.665+.915*open);lid.rotation.y=-open*.86
 lid.scale.setScalar(1-ramp(open,.65,1))
 if(progress<=0&&!face)return
 if(!face)buildParts()
 const show=progress>.25
 face.visible=chip.visible=show
 let insert=ramp(progress,.625,.97)*gpu
 card.visible=insert>.005;card.position.z=.063+1.29*(1-insert)
 card.scale.setScalar(.211*ramp(insert,0,.43))
 dial.port.visible=show&&gpu<.48
 dial.lightbar.visible=insert>.96
 }
 function render(host,camera,progress,gpu,r,t,motion){
 if(!face||progress<=.48)return false
 const active=gpu>=.5,amount=ramp(progress,.67,1)*(.04+.96*Math.abs(gpu*2-1))
 const time=Math.min(60,t-fanTime)
 if(active&&motion)turnFans(blade,time)
 fanTime=t
 const detail=active?cardBig:cpuBig
 cpuBig.visible=!active;cardBig.visible=active
 partCam.left=-5*r;partCam.right=5*r;partCam.updateProjectionMatrix()
 detail.position.set(2.55*r,.29,0)
 detail.scale.setScalar((active?Math.min(.5*r,1.31):Math.min(.81*r,1.28))*amount)
 detail.rotation.set((active?.31:-.16)+detailRot[0],(active?-.35:-.25)+detailRot[1],active?.038:.015,'YXZ')
 if(amount>.01){renderer.autoClear=false;renderer.clearDepth();renderer.render(partScene,partCam);renderer.autoClear=true}
 const overlay=host.querySelector('.guide8')
 if(overlay){
 const anchor=shell.localToWorld(vec(active?.49:-.107,active?1.115:1.886,active?.435:-.194)).project(camera)
 let u=(anchor.x+1)*500,v=(1-anchor.y)*250
 overlay.style.opacity=amount
 const svg=overlay.querySelector('svg')
 svg.style.opacity=u>10&&u<525&&v>5&&v<495&&Math.cos(camera.rotation.y)>0?1:0
 svg.querySelector('path').setAttribute('d','M'+u+' '+v+' H'+Math.max(u+9,448)+' L536 236 H567')
 svg.querySelector('circle').setAttribute('cx',u);svg.querySelector('circle').setAttribute('cy',v)
 }
 return active&&motion
 }
 return {update,render,rotate(a,b){detailRot=[a,b]},get rot(){return detailRot},dispose(){
 if(partScene)partScene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
 face?.traverse(o=>o.material?.map?.dispose())
 }}
}

window.makeStation=function(host,draw){
 prepare(0)
 const s=new T.Scene(),camera=new T.PerspectiveCamera(33,1,.1,95),c=renderer.domElement,ctrl=new AbortController()
 const b={g:0},width=11.26,span=17.36,textures=[]
 let art=new T.Group(),desk=art,computer=group(s),workspace=group(s),outside=group(computer),parts8,duration8=780
 const tabletop=group(workspace,.64,0,0),planter=group(workspace),legs=[]
 const wood=mat(0x875338,.01,.59),white=mat(0xdce1f2,.1),lav=mat(0x9570e9,.22)
 s.environment=env;s.environmentIntensity=.82
 const light=new T.DirectionalLight(0xffeddf,1.73);light.position.set(-4,7,5);s.add(light,new T.HemisphereLight(0xdee6ff,0xa88bce,.92))
 function post(o,col,r,len,x,y,z){let a=cyl(o,col,r,len,x,y,z);a.rotation.x=0;return a}
 function wire(o,col,pts,r=.024){
 let g=new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)))
 return mesh(o,new T.TubeGeometry(g,32,r,8),col,0,0,0)}
 function plate(o,x,z,w,d){
 let v=new T.MeshBasicMaterial({map:shadow,transparent:true,opacity:.72,depthWrite:false})
 let p=mesh(o,new T.PlaneGeometry(w,d),v,x,-.018,z);p.rotation.x=-pi/2}
 let sm=document.createElement('canvas');sm.width=sm.height=128
 let ctx=sm.getContext('2d'),gradient=ctx.createRadialGradient(64,64,5,64,64,64)
 gradient.addColorStop(0,'#1c1022cf');gradient.addColorStop(.5,'#29172987');gradient.addColorStop(1,'#29172900');ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128)
 let shadow=new T.CanvasTexture(sm)
 function fixed(item,parent=s){let mod=merged(item);parent.add(mod);return mod}
 function buildDesk(){

 box(tabletop,wood,span,.25,4.6,0,-.15,.42,.09)
 for(let sign of [-1,1]){
 let x=.64+sign*(span/2-.55)
 const leg=group(workspace,x,0,0);legs.push(leg)
 box(leg,graphite,.27,2.8,.35,0,-1.62,.24,.05)
 box(leg,graphite,.4,.18,3.8,0,-3,.24,.065)
 }
 box(desk,0x2d3149,4.55,.043,1.69,.06,.02,1.57,.02)
 box(desk,edge,2.99,.084,1.11,-.39,.08,1.52,.04)
 for(let j=0;j<5;j++)for(let i=0;i<15;i++){
 if(j===4&&i>3&&i<10)continue
 box(desk,i===0&&j===0?0xb79bff:j>0&&i!==14?white:steel,j===4&&i===3?1.32:.17,.07,.175,-1.71+i*.19+(j===4&&i===3?.566:0),.16,1.13+j*.2,.018)}
 mesh(desk,new T.SphereGeometry(.22,20,20),steel,1.68,.084,1.5).scale.set(1,.7,1.58)
 box(desk,dark,.034,.07,.129,1.68,.225,1.39,.017)
 for(let i=0;i<3;i++){let p=group(desk,-3.04,i*.017+.018,1.59);p.rotation.y=i*.123;box(p,white,1.26,.012,1.67);for(let r=0;r<8;r++)box(p,r?steel:edge,r?.97:.39,.01,.037,r?0:-.29,.009,-.61+r*.143)}
 const tower=group(computer,width/2+1.12,0,.03);tower.rotation.y=.53
 parts8=chassis8(tower,s)
 for(let i=0;i<2;i++){
 cyl(tower,edge,.509,.09,0,.86+i*1.21,1)
 tor(tower,lit(b.g===2?0x62dcdc:0xb39bff),.47,.019,0,.86+i*1.21,1.05)
 cyl(tower,graphite,.16,.09,0,.86+i*1.21,1.025)
 }
 for(let i=0;i<13;i++)box(tower,graphite,.017,2.39,.025,-.55+i*.092,1.469,1.069)
 box(tower,lit(0xd2c7ff),.17,.04,.019,.38,2.81,1)
 
 let pot=group(planter,-7.24,0,.24);pot.scale.setScalar(.87)
 cyl(pot,white,.323,.59,0,.3,0).rotation.x=0
 for(let i=0;i<13;i++){let f=group(pot,0,.54,0);f.rotation.y=i*2.39;f.rotation.x=.21+.072*i;mesh(f,new T.SphereGeometry(.12,12,10),i%2?0x368a74:0x70bd86,0,.39,0).scale.set(1,3.6,.37)}
 // Tasse, Kopfhörer und Kabelführung
 post(desk,white,.32,.61,3.06,.31,1.56)
 post(desk,0x391d17,.278,.011,3.06,.621,1.56)
 tor(desk,white,.19,.048,3.39,.33,1.56)
 for(let i=0;i<2;i++){
 let ear=group(desk,-5.15+(i?-.48:.48),.17,1.89)
 post(ear,dark,.31,.23,0,0,0);post(ear,graphite,.27,.11,0,.15,0);post(ear,lav,.135,.014,0,.217,0)
 }
 wire(desk,graphite,[[-5.65,.16,1.79],[-5.79,.16,1.13],[-5.18,.16,.71],[-4.55,.16,1.11],[-4.67,.16,1.79]],.083)
 wire(desk,edge,[[-.6,.1,1.18],[-.65,.06,.65],[-1.3,.03,-.52],[-1.22,.005,-1.22],[-1.22,-.38,-1.22]])
 post(desk,graphite,.132,.029,-1.22,-.015,-1.22)
 wire(outside,dark,[[6.27,.46,-.76],[6.06,.22,-1.12],[6.15,.016,-1.46],[6.19,-.08,-1.96],[6.16,-.38,-1.97],[5.87,-.57,-1.91]])
 box(desk,dark,9.3,.32,.52,1.04,-.48,-1.74,.07)
 
 }
 buildDesk();fixed(desk,workspace)
 plate(outside,6.67,.18,3.6,3.72)
 plate(planter,-7.24,.24,1.35,1.35)
 for(let [x,z,w,d] of [[3,1.51,1.2,1.05],[-5.1,1.58,2,2],[0,1.42,8,2.8],[-3,1.56,2.9,2.6]])plate(workspace,x,z,w,d)
 const labels6=[],displays=[0,1,2].map((j)=>{
 let foot=group(workspace),joint=group(foot),pivot=group(joint),panel=group(pivot)
 wire(foot,dark,[[0,1.37,-.42],[.07,.23,-.56],[.19,.1,-.8],[.27,-.004,-.99],[.29,-.19,-1.04]])
 plate(foot,0,-.1,4,1.75)
 box(foot,steel,1.52,.092,1.04,0,.04,-.16,.045)
 box(foot,graphite,.355,2.28,.25,0,1.17,-.41,.054)
 box(foot,edge,.22,1.89,.29,0,1.06,-.41,.034)
 box(joint,steel,.28,1.5,.19,0,-.605,-.4,.046)
 box(joint,edge,.85,.85,.34,0,0,-.21,.06)
 box(panel,dark,5.45,3.13,.185,0,0,0,.044)
 box(panel,graphite,5.12,2.8,.145,0,0,-.101,.07)
 box(panel,edge,5.41,.085,.022,0,-1.52,.095,.01)
 box(panel,lit(0x82ffd3),.05,.013,.012,2.56,-1.52,.112)
 for(let k=0;k<34;k++)box(panel,dark,.05,.19,.017,(k-16.5)*.136,.99,-.181)
 for(let k=0;k<2;k++){
 let x=.83+k*.85
 box(panel,steel,.47,.165,.04,x,-1.02,-.188,.02)
 box(panel,dark,.4,.113,.04,x,-1.02,-.208,.015)
 box(panel,0xf5c777,.29,.023,.04,x,-1,-.221)
 let tag=document.createElement('canvas');tag.width=256;tag.height=90
 let t=tag.getContext('2d');t.font='600 62px Arial';t.fillStyle='white';t.textAlign='center';t.fillText(k?'HDMI':'DP',128,69)
 let map=new T.CanvasTexture(tag);labels6.push(map)
 mesh(panel,new T.PlaneGeometry(.72,.25),new T.MeshBasicMaterial({map,transparent:true}),x,-.73,-.188).rotation.y=pi
 }
 wire(panel,graphite,[[.83,-1.02,-.23],[.83,-1.02,-.54],[.46,-1.27,-.63],[.08,-1.4,-.54],[0,-1.34,-.4]],.048)
 box(panel,0x423e59,.29,.14,.26,.83,-1.02,-.315,.026)
 let canvas=document.createElement('canvas'),tx=new T.CanvasTexture(canvas);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;textures.push(tx)
 let screen=mesh(panel,new T.PlaneGeometry(5.33,2.998),new T.MeshBasicMaterial({map:tx}),0,.043,.1)
 return {foot,joint,pivot,panel,screen}
 })
 let next8=0,settings,drag,now={},dest={},from={},start=0,raf=0,disposed=false,lastW,lastH,first=true
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
 function defaults(v){
 const pair=+(v.n>=2),triple=+(v.n===3),port=Number(v.pivot&&pair),factor=v.size/27
 let base={inside:+!!v.inspect,pair,triple,port,factor,oblique:v.panels?(v.side?-.494:.206):0,level:v.level,tilt:v.tilt*pi/180,turn:v.turn*pi/180,card:+v.gpu,az:v.angle,el:v.el,zoom:v.zoom,tx:v.x,ty:v.y}
 return base
 }
 function move(v,instant=false){
 from={...now};dest=v;start=performance.now();duration8=Math.abs((now.inside||0)-v.inside)>.2?1680:780;parts8.rotate(0,0)
 if(first||instant||!settings.motion){now={...v};start=0;first=false}
 wake()
 }
 function animate(t){
 if(!start)return
 const x=clamp((t-start)/duration8,0,1),k=x*x*(3-2*x)
 for(let key in dest)now[key]=from[key]+(dest[key]-from[key])*k
 if(x===1)start=0
 }
 function expose(){
 let {pair,triple,port,factor,level,tilt,turn,oblique}=now
 tabletop.scale.x=1+(.283+factor-1)*triple
 legs.forEach((leg,j)=>leg.position.x=.64+(j?1:-1)*(span/2*tabletop.scale.x-.55))
 planter.position.x=-(1.76+8*(factor-1))*triple
 displays.forEach(({foot,joint,pivot,panel,screen},i)=>{
 const visible=[1,pair,triple][i]
 foot.visible=visible>.005
 foot.scale.setScalar(Math.max(.001,visible))
 let vertical=i===1?port:0,arc=Math.sin(vertical*pi)
 const dx=2.82*factor
 const x=[-pair*dx-2.65*factor*triple,(dx-vertical*vertical*.87+.55*arc)*(1-triple),2*dx-.17*factor*triple][i]
 const z=[-.56+.97*factor*triple,-.47-.14*triple,.41+.97*(factor-1)][i]
 foot.position.set(x,(1-visible)*.72,z)
 foot.rotation.y=[pair*.035+.319*triple+oblique,-turn*(1-triple)-oblique,-.354][i]
 joint.position.y=1.6*factor+.69+level+vertical*1.14*factor+.59*arc
 pivot.rotation.x=-tilt;pivot.rotation.z=vertical*pi/2
 panel.scale.set(factor,factor,1)
 let m=screen.material.map
 // Keep portrait text upright as the panel turns.
 m.center.set(.5,.5);m.rotation=0
 })
 computer.position.x=Math.max(0,now.factor-1)*6.5+.82*Math.sin(now.port*pi)+(2.82+3*(factor-1))*triple
 let progress=now.inside
 const drop=Math.min(progress/.39,1)
 workspace.visible=outside.visible=drop<1
 workspace.position.y=outside.position.y=-drop*6.6
 parts8.update(progress,now.card)
 }
 function drawFrame(t){
 raf=0;if(disposed)return
 if(!start&&now.inside===1&&now.card===1&&settings.motion&&t<next8){wake();return}
 next8=t+31;animate(t);expose();if(actualPivot!==(now.port>=.5)){actualPivot=now.port>=.5;paint()}
 let w=host.clientWidth,h=host.clientHeight
 if(!w||!h)return
 let r=w/h,dist=Math.max(16.45/r,6.9+1.54*now.inside)*1.76/now.zoom
 let {az,el,tx,ty}=now
 camera.aspect=r;camera.updateProjectionMatrix();camera.projectionMatrix.elements[8]=.48*now.inside;camera.position.set(tx+dist*Math.cos(el)*Math.sin(az),ty+dist*Math.sin(el),dist*Math.cos(el)*Math.cos(az));camera.lookAt(tx,ty,0)
 if(lastW!==w||lastH!==h){let px=Math.min(2,Math.max(1.48,devicePixelRatio),1920/w);renderer.setSize(Math.ceil(w*px),Math.ceil(h*px),false);lastW=w;lastH=h}
 renderer.render(s,camera)
 const turning=parts8.render(host,camera,now.inside,now.card,r,t,settings.motion)
 let pins=host.querySelectorAll('.spot6')
 if(pins.length){
 const positions=[[0,1.58,.22],[-2.8,2.63,-.2],[4.63,2.06,0],[2.75,.39,0],[6.14,1.79,.43],[-1.28,.25,-.68]]
 pins.forEach((pin,i)=>{let pt=new T.Vector3(...positions[i]).project(camera);pin.style.left=(pt.x+1)*50+'%';pin.style.top=(1-pt.y)*50+'%';pin.hidden=Math.abs(pt.x)>.95||Math.abs(pt.y)>.9})
 }
 if(start||turning)wake()
 }
 function wake(){if(!disposed&&!raf)raf=requestAnimationFrame(drawFrame)}
 let actualPivot=false
 function paint(){
 textures.forEach((tx,i)=>{if(i===2&&settings.n!==3)return
 let cv=tx.image,vert=i===1&&actualPivot&&settings.n===2
 cv.width=1280;cv.height=720
 if(vert){
 const tmp=document.createElement('canvas');tmp.width=720;tmp.height=1280;draw(tmp,{...settings,pivot:true},i)
 let p=cv.getContext('2d');p.translate(1280,0);p.rotate(pi/2);p.drawImage(tmp,0,0)
 }else draw(cv,{...settings,pivot:false},i)
 tx.needsUpdate=true});wake()
 }
 const on=(k,f)=>c.addEventListener(k,f,{signal:ctrl.signal})
 on('pointerdown',e=>{drag=[e.clientX,e.clientY,dest.az,dest.el,settings.inspect&&e.clientX>c.getBoundingClientRect().left+c.clientWidth*.524,...parts8.rot];c.setPointerCapture(e.pointerId)})
 on('pointermove',e=>{if(drag?.[4]){parts8.rotate(drag[5]+(e.clientY-drag[1])*.012,drag[6]+(e.clientX-drag[0])*.012);wake();return}if(drag)move({...dest,az:drag[2]-(e.clientX-drag[0])*.009,el:clamp(drag[3]+(e.clientY-drag[1])*.009,-.61,1.44)},true)})
 on('pointerup',e=>{
 if(!settings.ergonomic||!drag||Math.hypot(e.clientX-drag[0],e.clientY-drag[1])>5)return
 const bounds=c.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2((e.clientX-bounds.left)/bounds.width*2-1,1-(e.clientY-bounds.top)/bounds.height*2),camera)
 if(ray.intersectObject(displays[1].screen).length)settings.flip?.()
 })
 on('lostpointercapture',()=>drag=null)
 on('wheel',e=>{e.preventDefault();move({...dest,zoom:clamp(dest.zoom*Math.exp(-e.deltaY*.0012),.62,4)},true)})
 on('keydown',e=>{let k=e.key;if(k==='Home')move(defaults(settings));else if(k.startsWith('Arrow'))move({...dest,az:dest.az+(k==='ArrowLeft'?-.21:k==='ArrowRight'?.21:0),el:clamp(dest.el+(k==='ArrowUp'?.15:k==='ArrowDown'?-.15:0),-.6,1.4)},true);else return;e.preventDefault();e.stopPropagation()})
 const ro=new ResizeObserver(wake),prev=[c.style.cssText,c.className,c.getAttribute('aria-label'),c.getAttribute('tabindex')]
 c.style.cssText='width:100%;height:100%;touch-action:none;display:block;cursor:grab';c.className='orbit';c.tabIndex=0;c.setAttribute('aria-label','3D-Arbeitsplatz. Ziehen oder Pfeiltasten zum Drehen, Mausrad zum Zoomen, Pos1 zum Zurücksetzen.')
 return {mount(h){ro.disconnect();host=h;host.prepend(c);ro.observe(host)},set(v,keep=false){settings=v;paint();if(!keep)move(defaults(v))},reset(){move(defaults(settings))},dispose(){disposed=true;parts8.dispose();cancelAnimationFrame(raf);ctrl.abort();ro.disconnect();c.remove();c.style.cssText=prev[0];c.className=prev[1];['aria-label','tabindex'].forEach((a,i)=>{if(prev[2+i]==null)c.removeAttribute(a);else c.setAttribute(a,prev[2+i])});s.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});textures.forEach(t=>t.dispose());shadow.dispose();labels6.forEach(t=>t.dispose())}}
}




// Separate the picture surface from the chassis on the terminology slide.
window.exploreMonitor=function(host,url,describe,side){
 prepare(0)
 const canvas=renderer.domElement,world=new T.Scene(),eye=new T.OrthographicCamera(-1,1,1,-1,.1,90)
 world.environment=env
 eye.position.z=25
 eye.updateMatrixWorld()
 const pivot=group(world),trim=mat(0x474959,.68,.39),shell=mat(0x252633,.36,.48),nickel=mat(0x92939f,.77,.32)
 const chassis=new T.Group(),panel=group(pivot),rear=group(chassis,0,0,-.17)
 rear.rotation.y=pi
 // Bezel, lip, recessed seat and rear shell
 box(chassis,shell,8.35,4.92,.34,0,0,0,.085)
 box(chassis,trim,8.34,4.91,.083,0,0,.148,.038)
 box(chassis,dark,8.18,4.68,.04,0,.063,.193,.019)
 box(chassis,graphite,8.04,4.54,.02,0,.063,.218)
 label(chassis,'B I L D T E C H N I K',1.22,.117,0,-2.36,.196)
 cyl(chassis,lit(0x7affec),.026,.018,3.83,-2.36,.193)
 for(const i of [-1,1]){
   for(let j=0;j<4;j++)box(chassis,steel,.025,.13,.021,i*3.98,j*1.35-1.955,.229)
   for(const j of [-1,1])screw(chassis,i*3.74,j*2.03,.222)
 }
 box(rear,graphite,7.78,4.15,.18,0,0,.069,.087)
 box(rear,shell,7.64,4,.17,0,0,.124,.084)
 for(let i=0;i<69;i++)box(rear,dark,.046,.33,.016,(i-34)*.102,1.58,.211)
 for(let s of [-1,1]){
   for(let j of [-1,1])screw(rear,s*3.87,j*2.13,.004)
   for(let i=0;i<19;i++)box(rear,dark,.064,.156,.013,s*(1.12+i*.129),-1.73,.213)
 }
 for(let i=0;i<4;i++)box(rear,trim,.23,.065,.09,2.77+.3*i,-2.436,-.088,.03)
 label(rear,'B I L D T E C H N I K',2.45,.225,0,1.017,.222)
 // Hinge, height-adjustable upright, weighted base
 box(rear,dark,1.59,1.6,.15,0,-.22,.25,.07)
 box(rear,trim,1.48,1.49,.15,0,-.22,.29,.07)
 for(let i of [-1,1])for(let j of [-1,1])screw(rear,i*.61,j*.6-.22,.38)
 cyl(rear,graphite,.52,.25,0,-.22,.442)
 cyl(rear,nickel,.44,.28,0,-.22,.463)
 box(rear,trim,.73,3.67,.32,0,-1.92,.672,.096)
 box(rear,nickel,.79,1.59,.396,0,-3.04,.675,.075)
 box(rear,graphite,.83,.09,.414,0,-2.26,.675,.04)
 box(rear,trim,.38,.674,.02,0,-3.01,.875,.01)
 box(rear,dark,.299,.57,.02,0,-3.01,.888,.01)
 box(chassis,graphite,3.67,.105,2.04,0,-3.915,-.23,.048)
 box(chassis,nickel,3.79,.139,2.16,0,-3.819,-.23,.065)
 box(chassis,trim,1.035,.058,.695,0,-3.743,-.85,.024)
 // Rear connector bays, viewed in local coordinates facing the observer
 for(let s of [-1,1]){
   box(rear,trim,2.69,1.08,.068,s*2.24,-.762,.232,.033)
   box(rear,dark,2.61,1.003,.064,s*2.24,-.762,.246,.03)
 }
 const gold=lit(0xe4b267),socket=lit(0x050511)
 function port(title,x,w){
   const g=group(rear,x,-.936,.287)
   decal(g,w,.294,0,.416,.012,(ctx,W,H)=>{
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#efeefe';ctx.font='600 '+Math.round(H*.86)+'px Arial';ctx.fillText(title,W/2,H*.54,W*.99)
   },0,true)
   if(title==='DC IN'){
     cyl(g,steel,.209,.05,0,0,.01);cyl(g,socket,.164,.06,0,0,.013);cyl(g,gold,.045,.086,0,0,.02)
     return
   }
   if(title==='USB-C'){
     function pill(r,color,z){
      box(g,color,.44,r*2,.035,0,0,z)
      for(let s of [-1,1])cyl(g,color,r,.035,.22*s,0,z)
     }
     pill(.154,silver,.007);pill(.115,socket,.026);pill(.033,steel,.046)
     return
   }
   let hd=title==='HDMI',outline=poly(hd?[[-.4,.15],[.4,.15],[.4,-.035],[.28,-.156],[-.28,-.156],[-.4,-.035]]:[[-.419,.152],[.419,.152],[.419,-.152],[-.305,-.152],[-.419,-.039]])
   profile(g,outline,.028,.002,silver,.009)
   profile(g,outline,.018,.036,socket,0).scale.set(.91,.79,1)
   box(g,trim,.58,.066,.016,0,.013,.059)
   for(let n=0;n<13;n++)box(g,gold,.018,.043,.01,(n-6)*.04,-.017,.072)
 }
 port('HDMI',-2.964,1.058);port('DisplayPort',-1.68,1.33);port('USB-C',1.623,1.076);port('DC IN',2.857,.99)
 const fixed=merged(chassis)
 pivot.add(fixed)
 box(panel,steel,8.061,4.57,.087,0,.064,0,.035)
 box(panel,graphite,8.054,4.565,.056,0,.064,.041,.023)
 const outline=box(panel,lit(0x83eee4),8.046,4.546,.014,0,.064,.07)
 const surface=mesh(panel,new T.PlaneGeometry(8,4.5),lit(0xffffff),0,.064,.079)
 let disposed=false,frame=0
 const picture=new T.TextureLoader().load(url,t=>{
   if(disposed)return
   const aspect=t.image.width/t.image.height/(16/9)
   t.repeat.set(Math.min(1,1/aspect),Math.min(1,aspect))
   t.offset.set((1-t.repeat.x)/2,(1-t.repeat.y)/2)
   wake()
 })
 picture.colorSpace=T.SRGBColorSpace
 picture.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy())
 surface.material.map=picture
 pivot.position.y=.745
 const ctrl=new AbortController(),ray=new T.Raycaster(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let yaw=-.235,pitch=.105,open=0,target=yaw,tilt=pitch,out=0,last=0,behind=false,drag=null,whole=false
 const clamp=T.MathUtils.clamp
 function wake(){if(!frame&&!disposed)frame=requestAnimationFrame(draw)}
 function explain(value){
   if(whole!==value){whole=value;describe(whole)}
   outline.visible=!value
   surface.material.color.setHex(value?0xccccdb:0xffffff)
 }
 function draw(now){
   frame=0
   let f=reduced||drag?.moved?1:1-Math.exp(-Math.min(70,now-last)/108)
   last=now
   const ease=(a,b)=>Math.abs(a-b)<.001?b:a+(b-a)*f
   yaw=ease(yaw,target);pitch=ease(pitch,tilt);open=ease(open,out)
   pivot.rotation.set(pitch,yaw,0,'XYZ')
   panel.position.z=.278+open*1.21
   pivot.position.x=-Math.sin(yaw)*(.12+open*.62)
   // Orthographic bounds of panel, housing and foot, including the tilt.
   const sy=Math.abs(Math.sin(yaw)),cy=Math.abs(Math.cos(yaw)),sp=Math.abs(Math.sin(pitch)),cp=Math.cos(pitch)
   const top=.745+2.46*cp+sp*(4.18*sy+.4*cy)
   const glass=.745+2.35*cp+sp*(4.04*sy+(panel.position.z+.08)*cy)
   const bottom=3.97*cp-.745+sp*(1.9*sy+1.32*cy)
   eye.zoom=Math.min(1,eye.top/(Math.max(top,glass,bottom)+.15),eye.right/(4.18*cy+sy*(.75+open*.62)+.12))
   eye.updateProjectionMatrix()
   const back=Math.cos(yaw)<0
   if(behind!==back){side(back);behind=back;if(back&&Math.cos(target)<0)explain(true)}
   if(yaw!==target||pitch!==tilt||open!==out)wake()
   renderer.render(world,eye)
 }
 function resize(){
   const w=host.clientWidth,h=host.clientHeight
   if(!w||!h)return
   const scale=Math.min(2,Math.max(1.48,devicePixelRatio),1920/w)
   renderer.setSize(Math.ceil(w*scale),Math.ceil(h*scale),false)
   const half=Math.max(3.64,4.54*h/w)
   eye.top=half;eye.bottom=-half;eye.right=half*w/h;eye.left=-eye.right
   eye.updateProjectionMatrix();wake()
 }
 function nearest(angle){return angle+2*pi*Math.round((yaw-angle)/(2*pi))}
 function flip(){
   let toBack=Math.cos(target)>=0
   target=nearest(toBack?pi:-.235);tilt=toBack?.04:.105
   out=0;explain(toBack);wake()
 }
 function choose(display){
   explain(!display)
   out=display?1:0
   if(display){target=nearest(Math.sin(yaw)>.05?.68:-.68);tilt=.156}
   else if(open>.001&&Math.cos(yaw)>.25){target=nearest(-.235);tilt=.105}
   wake()
 }
 function hit(e){
   const r=canvas.getBoundingClientRect()
   ray.setFromCamera({x:2*(e.clientX-r.left)/r.width-1,y:1-2*(e.clientY-r.top)/r.height},eye)
   return ray.intersectObject(pivot,true)[0]?.object
 }
 function bind(name,fn){canvas.addEventListener(name,fn,{signal:ctrl.signal})}
 canvas.style.cssText='';canvas.className='orbit'
 canvas.tabIndex=0
 canvas.setAttribute('aria-label','Monitor in 3D. Ziehen oder Pfeiltasten zum Drehen. Foto oder Eingabetaste zum Abheben des Displays. Standfuß oder Leertaste für den Monitor. Pos1 für die Vorderseite.')
 host.append(canvas)
 bind('pointerdown',e=>{
   if(e.button!==0||drag)return
   drag={x:e.clientX,y:e.clientY,id:e.pointerId,yaw,pitch,moved:false}
   canvas.setPointerCapture(e.pointerId)
   canvas.classList.add('grabbing')
 })
 bind('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return
   let dx=e.clientX-drag.x,dy=e.clientY-drag.y
   if(!drag.moved&&Math.hypot(dx,dy)<5)return
   drag.moved=true
   target=drag.yaw+dx*2*pi/host.clientWidth
   tilt=clamp(drag.pitch+dy*2/host.clientHeight,-.48,.57)
   wake()
 })
 function end(e){
   if(!drag||drag.id!==e.pointerId)return
   let tap=!drag.moved&&e.type==='pointerup'
   drag=null;canvas.classList.remove('grabbing')
   if(tap){const picked=hit(e);if(picked)choose(picked===surface)}
 }
 for(let name of ['pointerup','pointercancel','lostpointercapture'])bind(name,end)
 bind('keydown',e=>{
   if(e.key==='Home'){target=nearest(-.235);tilt=.105;out=0;explain(false)}
   else if(e.key==='Enter')choose(true)
   else if(e.key===' ')choose(false)
   else if(e.key==='ArrowRight'||e.key==='ArrowLeft')target+=(e.key==='ArrowRight'?1:-1)*pi/8
   else if(e.key==='ArrowUp'||e.key==='ArrowDown')tilt=clamp(tilt+(e.key==='ArrowUp'?-.13:.13),-.48,.57)
   else return
   e.stopPropagation();e.preventDefault();wake()
 })
 const obs=new ResizeObserver(resize);obs.observe(host);resize()
 return {flip,dispose(){
   disposed=true;ctrl.abort();obs.disconnect();cancelAnimationFrame(frame);canvas.remove()
   world.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose()}})
 }}
}
