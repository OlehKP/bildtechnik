const fs = require('node:fs')
const esbuild = require('esbuild')
const read = f => fs.readFileSync(f, 'utf8').replaceAll('\r', '')
const uri = (f, mime) => 'data:' + mime + ';base64,' + fs.readFileSync(f).toString('base64')
const fonts = ['inter', 'manrope']
const fontCSS = fonts.map(name => {
  const src = uri(`node_modules/@fontsource-variable/${name}/files/${name}-latin-wght-normal.woff2`, 'font/woff2')
  return `@font-face{font-family:${name};font-weight:100 900;src:url(${src}) format("woff2")}`
}).join('\n')
const licenses = [...fonts.map(n => '@fontsource-variable/'+n), 'three'].map(n => read('node_modules/'+n+'/LICENSE')).join('\n')
const images = Object.fromEntries(fs.readdirSync('assets').filter(f => f.endsWith('.webp')).sort()
  .map(f => [f.slice(0,-5), uri('assets/'+f,'image/webp')]))
const models = esbuild.buildSync({entryPoints:['src/models.js'],bundle:true,minify:true,write:false,legalComments:'none'}).outputFiles[0].text
const content = read('src/content.js')
const app = ['navigation','lessons','workplace','start'].map(n=>read('src/'+n+'.js')).join('\n')
const code = [
  'const img='+JSON.stringify(images)+';',
  'window.lessonPhoto='+JSON.stringify(uri('assets/landscape.jpg','image/jpeg'))+';',
  models,content,app
].join('\n').replace(/<\/script/gi,'<\\/script')
const html = `<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Monitore, Displays &amp; Grafikkarten · Oleh und Illia</title>
<style>${fontCSS}
${read('src/style.css')}</style>
</head>
<body>
<main id="stage"></main>
<footer hidden></footer>
<dialog></dialog>
<script>${code}</script>
<!--
${licenses}
-->
</body>
</html>
`
const {topics,times,notes,person,sources,refs,deals,shopURLs,currency,extraCard24,variants24,amount24,sourceGroups,aiCredit,aiRole} =
  new Function(content+'\nreturn {topics,times,notes,person,sources,refs,deals,shopURLs,currency,extraCard24,variants24,amount24,sourceGroups,aiCredit,aiRole}')()
const grouped=sourceGroups.flatMap(([,ids])=>ids)
if(grouped.length!==refs.length||!refs.every((_,i)=>grouped.includes(i)))throw Error('Quellenverzeichnis prüfen')
if(topics.length!==notes.length || topics.length!==times.length || topics.length!==sources.length ||
  sources.some(list=>!list.length || list.some(i=>!refs[i]))) throw Error('Inhalte und Quellen prüfen')
let out='Monitore, Displays & Grafikkarten\nOleh und Illia · Sprechtext und Vorführhinweise\n'+aiCredit+'\n'+aiRole+'\n\nPfeiltasten zum Blättern, N für Notizen, Q für Quellen, G für Übersicht, F für Vollbild.\nZeitangaben einschließlich kurzer Vorführungen. Hinweise in Klammern nicht vorlesen.\n\nPRÄSENTATION · '+topics.length+' Folien\n'
topics.forEach((title,i)=>{
  if(i===0 || person(i)!==person(i-1)){
    const seconds=times.reduce((sum,t,j)=>sum+(person(i)===person(j)?t:0),0)
    out+='\n'+person(i).toUpperCase()+' · ca. '+Math.floor(seconds/60)+' min '+seconds%60+' s\n'
  }
  out+='\n'+(i+1)+'. '+title+' · '+times[i]+' s\n\n'+notes[i][0]+'\n'+(notes[i][1]?'('+notes[i][1]+')\n':'')
})
out+='\nKOSTENBLATT · Fallbeispiel FALKE\n10 vorhandene PCs mit passenden Kabeln. Geizhals DE, inkl. MwSt., ohne Versand und Montage. Das Budgetangebot stammt aus dem November.\n'
deals.forEach(([n,d,w,h,p,hz,date],i)=>{
  out+='\n'+variants24[i]+' · '+(i+1)+' × '+n+' · '+d+' · '+currency(p)+' pro Gerät · '+date+'\n'+shopURLs[i]
  out+=i===2?'\n+ '+extraCard24[0]+' · '+currency(extraCard24[1])+' · '+extraCard24[2]+'\n'+shopURLs[3]:'\n+ vorhandene Grafik · 0 €'
  out+='\n'+currency(amount24(i))+' pro Platz · '+currency(amount24(i)*10)+' für zehn Plätze\n'
})
out+='\nBei Luxus sind 240 Hz der Höchstwert je Monitor. Vor der Bestellung Preise, Liefermenge, Netzteil und den gleichzeitigen Betrieb der Bildausgänge prüfen.\n'
out+='\nQUELLENVERZEICHNIS\n'
for(const [group,ids] of sourceGroups){
  out+='\n'+group.toUpperCase()+'\n'
  for(const id of ids)out+='\n'+refs[id][0]+'\n'+refs[id][1]+'\n'
}
fs.writeFileSync('index.html',html)
fs.writeFileSync('Sprechtext.txt','\ufeff'+out)

