const screens=[cover,agenda,basics,photoZoom,technologies,o=>device(2,o),o=>device(0,o),families,()=>panelPage(0),()=>panelPage(1),()=>panelPage(2),o=>device(3,o),comparison,resolution,frequency,connections,o=>device(1,o),interfaces18,systems,devPage,devPage,devPage,devPage,closingSlide]
function fromHash(){
  let n=parseInt(location.hash.slice(1),10)-1
  const url=new URL(location.href)
  const version=Number(url.searchParams.get('v'))
  url.searchParams.delete('mode')
  // Preserve old slide numbers shared before the deck was reorganized.
  if(version>0&&version<22){
    if(version<17&&n>=16)n--
    if(version<18&&n>=17)n++
    if(n>19)n--
    url.searchParams.set('v','22')
  }
  if(n===24||n===25)n=topics.length-1
  if(!topics[n])n=0
  url.hash=String(n+1)
  history.replaceState(null,'',url)
  if(started)go(n)
  else{
    startAt=n||1
    if(!$('#startPresentation'))go(0)
  }
}
window.onhashchange=fromHash
fromHash()
