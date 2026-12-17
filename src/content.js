const topics = [
  "Monitore, Displays & Grafikkarten",
  "Gliederung",
  "Display oder Monitor?",
  "Vom Foto zum Pixel",
  "CRT, LCD und OLED",
  "CRT · Die Bildröhre",
  "LCD · Licht und Kristalle",
  "Drei LCD-Paneltypen",
  "TN · Twisted Nematic",
  "IPS · In-Plane Switching",
  "VA · Vertical Alignment",
  "OLED · Selbstleuchtende Pixel",
  "Bildqualität im Vergleich",
  "Diagonale, Auflösung und PPI",
  "Bildrate und Bildwiederholrate",
  "Vom PC zum Monitor",
  "Die Grafikkarte",
  "Schnittstellen der Grafikkarte",
  "Integrierte und separate Grafik",
  "Was braucht FALKE?",
  "Unsere Empfehlung für FALKE",
  "Kosten pro Arbeitsplatz",
  "Budget, Empfehlung und Luxus",
  "Fazit für FALKE",
  "Quellen und Preise"
]

const routes = [
  [2,"Grundlagen","Display, Monitor und RGB-Pixel"],
  [4,"Display-Technologien","CRT, LCD mit TN, IPS und VA sowie OLED"],
  [13,"Monitoreigenschaften","Auflösung, Bildrate und Bildwiederholrate"],
  [15,"Anschlüsse","Vom Grafikausgang zum Display"],
  [16,"Grafikkarten","Aufbau, Schnittstellen und Bauformen"],
  [19,"Anwendungsentwicklung","Entwicklung und Wartung bei FALKE"],
  [21,"Kostenvergleich","Drei Varianten für zehn Arbeitsplätze"],
  [23,"Fazit und Quellen","Unsere Entscheidung und die Preisquellen"]
]

const times = [
  15,
  18,
  35,
  42,
  25,
  65,
  58,
  25,
  37,
  35,
  35,
  52,
  36,
  53,
  60,
  68,
  95,
  58,
  60,
  65,
  58,
  33,
  45,
  20,
  10
]

const notes = [
  ["Wie kommt ein Foto auf den Bildschirm? Wir verfolgen ein einziges Motiv vom Pixel bis zur Grafikkarte und schauen dabei auch ins Innere der Geräte.","Mit „Präsentation starten“ die Gliederung öffnen."],
  ["Wir beginnen mit der sichtbaren Bildfläche. Dann untersuchen wir drei Techniken, vergleichen Monitore und verfolgen das Signal zurück zum Grafikprozessor. Zum Schluss planen wir die Ausstattung für zehn Arbeitsplätze bei FALKE.","Die Kapitelüberschriften führen direkt zum jeweiligen Abschnitt."],
  ["Was genau meinen wir, wenn wir auf den Bildschirm zeigen? Auf dem Display sehen wir das Foto. Zum vollständigen Monitor gehören auch die Elektronik, das Gehäuse, die Anschlüsse und gewöhnlich ein Standfuß.","Auf das Foto klicken, um das Display abzuheben. Den Standfuß anklicken und den Monitor drehen, um die Anschlüsse zu zeigen."],
  ["Aus normalem Abstand wirkt die Landschaft wie eine zusammenhängende Fläche. Beim Vergrößern erkennen wir ein Raster. Jeder Punkt bekommt eigene Farbwerte. Bei unserem RGB-Beispiel mischen sich drei Lichtanteile. Rot und Grün zusammen ergeben Gelb. Erhöhen wir jetzt Blau, nähern wir uns Weiß.","Ins Foto klicken, einen Ausschnitt vergrößern und einen Pixel wählen. Gelb und Weiß zeigen. Dann zurück zum Bildausschnitt zoomen."],
  ["Alle drei Techniken zeigen farbige Punkte. Der wichtigste Unterschied ist die Lichtquelle. Bei CRT regt ein Elektronenstrahl eine Schicht an. LCD filtert Licht von hinten. Bei OLED entsteht Licht direkt im Pixel.","Nacheinander auf die Geräte zeigen. Mit der Bildröhre beginnen."],
  ["Die Tiefe dieses alten Monitors hat einen Grund. Hinten erzeugen Elektronenkanonen drei Strahlen. Magnetfelder lenken sie zur gewünschten Stelle. Die Lochmaske sorgt dafür, dass jeder Strahl die passenden Farbpunkte trifft. Die Leuchtstoffe senden dort Licht aus. Das geschieht so schnell, dass wir ein vollständiges Bild wahrnehmen.","Seitlich drehen, den Monitor anklicken und „Funktionsweise“ starten. Den Strahl in Zeitlupe verfolgen."],
  ["LCD bedeutet Liquid Crystal Display. Eine LED-Beleuchtung liefert weißes Licht. Der erste Polfilter lässt eine Schwingungsrichtung durch. Über die Spannung verändern wir die Orientierung der Flüssigkristalle und damit die Polarisation. Ein zweiter Filter setzt das in Helligkeit um. Farbfilter wählen den roten, grünen oder blauen Anteil aus.","Die Schichten zeigen. In der Funktionsansicht die Spannung des TN-Beispiels verändern."],
  ["Alle drei Monitore zeigen dasselbe Foto. Achtet auf die Boote, den Wald und die Schatten. Die Simulation überzeichnet typische Unterschiede. Bei schrägem Blick können Farben auf TN blasser wirken. IPS hält die Farben meist stabiler. VA zeigt oft ein tieferes Schwarz. Je nach Modell und Einstellung kann das anders aussehen.","Die drei Fotos vergleichen. Einen Monitor anklicken, um den Aufbau seines Panels zu zeigen."],
  ["Bei TN bilden die Moleküle im Ausgangszustand eine verdrehte Struktur. Spannung richtet sie stärker am elektrischen Feld aus. Ein Vorteil vieler TN-Panels ist die schnelle Reaktion. Beim Blick von oben oder unten können Farben deutlich kippen.","Spannung ändern und den Blickwinkel vergrößern."],
  ["Beim IPS-Panel drehen sich Moleküle überwiegend in der Ebene des Displays. Farben wirken auch dann recht stabil, wenn jemand neben uns steht. Bei dunklen Motiven kann jedoch ein hellerer Schimmer auffallen.","Den Blickwinkel wie bei TN einstellen."],
  ["Bei VA stehen die Moleküle ohne Spannung weitgehend senkrecht. Damit lässt sich Licht im dunklen Zustand gut blockieren. Einige dunkle Übergänge dauern länger. Das kann bei schnellen Bewegungen zu sichtbaren Spuren führen.","Von niedriger zu hoher Spannung wechseln."],
  ["Bei OLED wandeln organische Schichten elektrische Energie direkt in Licht um. Schwarze Bildpunkte bleiben aus. Das sehen wir beim Sternenhimmel besonders gut. Ein dauerhaft gleiches Symbol kann einzelne Bereiche stärker altern lassen. Unsere Simulation zeigt diesen Effekt absichtlich übertrieben.","Die Schichten zerlegen, die Sterne ausblenden und das Beispiel zum Einbrennen öffnen."],
  ["Wir haben das Licht auf vier verschiedenen Wegen gesteuert. Entscheidend ist, was wir sehen möchten. Für die gemeinsame Arbeit ist der Blickwinkel wichtig. In dunklen Szenen fällt dagegen der Schwarzwert stärker auf. Welche Werte helfen uns nun beim Kauf?","Von der Seite vergleichen, dann auf die Nachtansicht schalten. Illia übernimmt."],
  ["Bei zwei gleich großen Monitoren kann die Zahl der Pixel unterschiedlich sein. QHD liefert pro Achse ein Drittel mehr Pixel als Full HD. Dadurch passen bei gleicher Skalierung mehr Inhalte auf die Fläche. Wenn wir die Diagonale bei gleicher Auflösung vergrößern, wächst jeder Pixel.","27 Zoll festhalten, Full HD und QHD vergleichen. Danach die Größe ändern."],
  ["Der PC berechnet Bilder, der Monitor aktualisiert die Anzeige. Eine Grafikkarte kann beispielsweise 30 Bilder in einer Sekunde liefern, während der Monitor 60-mal aktualisiert. Dann erscheint jedes Bild bei gleichmäßiger Ausgabe zweimal. Auf einem langsamen Projektor macht die Zeitlupe die einzelnen Schritte sichtbar.","Zeitraffer vermeiden. Die Bewegung anhalten und genau einen Schritt weiterschalten."],
  ["Welches Kabel passt? VGA überträgt analoge Signale. Bei DVI gibt es verschiedene Varianten. Heute sind HDMI und DisplayPort weit verbreitet. USB-C beschreibt zunächst den Stecker. Für unser Beispiel müssen die Geräte und das Kabel auch Video unterstützen. Woher stammen die Bilddaten, die der Monitor empfängt?","HDMI und DisplayPort drehen und die Form der Stecker vergleichen."],
  ["Die Grafikkarte nimmt Aufträge vom PC entgegen. Viele Recheneinheiten der GPU bearbeiten Daten parallel. Im VRAM liegen Texturen und die berechneten Bilder. Der Bildausgang überträgt das Ergebnis an den Monitor. Die Bauteile erzeugen Wärme. Kühler und Lüfter führen sie ab. Die Auslastung hängt vom Programm und von seinen Einstellungen ab.","Erst die Karte drehen. GPU, Speicher und Stromversorgung einzeln zeigen. Im Arbeitsprozess die Last wechseln."],
  ["Über PCI Express bekommt die Grafikkarte Befehle und Daten. Auch Strom kommt über den Steckplatz. Bei dieser Karte liefert das Netzteil zusätzlich Strom über ein eigenes Kabel. Die GPU liest Texturen aus dem VRAM und schreibt Bilddaten zurück. Über HDMI oder DisplayPort gelangt das Bild zum Monitor. Wo müssen wir das Kabel einstecken, damit das Signal direkt von unserer Grafikkarte kommt?","Die vier Schritte zeigen, dann den Kabeltest starten. Die richtige Buchse sitzt unten an der Slotblende der Grafikkarte."],
  ["Die integrierte GPU ist Teil des Prozessors und teilt sich den Arbeitsspeicher mit der CPU. Bei einer separaten Grafikkarte sitzt die GPU auf einer eigenen Platine mit Videospeicher. Hier steckt sie im PCIe-Steckplatz. Das hilft bei aufwendigen 3D-Szenen.","Die Metallkappe anheben und die iGPU zeigen. Dann zur dGPU wechseln und die Anschlüsse zeigen."],
  ["In unserem Fallbeispiel möchte FALKE zehn Arbeitsplätze für die Entwicklung und Wartung von Software ausstatten. Bei einer Fehlermeldung lesen wir das Ticket, prüfen den Code und testen die Änderung im Browser. Wie viele Fenster müssen gleichzeitig sichtbar sein? Wie scharf ist die Schrift? Kann jeder den Monitor passend einstellen? Beim zweiten Bildschirm zählen auch die Blickwinkel. Für flüssiges Scrollen ist die Bildfrequenz interessant. Außerdem müssen wir prüfen, welche Grafikleistung die Programme brauchen und welche Anschlüsse die vorhandenen PCs bieten.","Ein, zwei und drei Monitore vergleichen. „Code ändern“ zeigt die Vorschau. Optional Größe und Auflösung, Hochformat, Paneltypen, Grafik, Bildfrequenz und Anschlüsse zeigen."],
  ["Wir empfehlen zwei Monitore. Beim Debuggen sehen wir den Code links und die Anwendung rechts. Ein dritter Bildschirm würde nur gelegentlich gebraucht. 27 Zoll mit QHD ergeben rund 109 Pixel pro Zoll. IPS hält die Farben auch beim Blick zur Seite stabil. Die matte Oberfläche verringert Spiegelungen. Höhe und Neigung lassen sich einstellen, im Hochformat sehen wir mehr Zeilen. Bis zu 100 Hertz machen das Scrollen flüssiger. Für unsere Programme reicht die integrierte Grafik. Vor dem Kauf prüfen wir beide Ausgänge zusammen.","Die Punkte nacheinander auswählen. Als Beispiele passen der Dell P2725D, der HP 527pq und die bereits vorhandene Intel UHD 770. Entscheidend sind die Eigenschaften."],
  ["Was würde diese Ausstattung kosten? Wir rechnen beispielhaft mit dem Dell P2725D für 219 Euro und 91 Cent. Zwei Geräte kosten zusammen 439 Euro und 82 Cent. Die Standfüße sind dabei. Wir nutzen die vorhandenen PCs, Grafikeinheiten und Kabel weiter. Für zehn Plätze sind das 4.398 Euro und 20 Cent vor Versand und Montage.","Die Stückzahl variiert die Gesamtkosten auch auf der nächsten Folie. Für unser Beispiel wieder zehn Plätze einstellen."],
  ["Mit dem Budgetmodell sparen wir rund 362 Euro pro Person. Auf einem kleinen Bildschirm müssen wir aber ständig zwischen Code, Ticket und Vorschau wechseln. Der Standfuß lässt sich nur neigen. Am anderen Ende stehen drei große OLED-Monitore und eine zusätzliche Grafikkarte. Das kostet pro Platz rund 2.777 Euro mehr als unser Vorschlag. Das dritte Display braucht viel Platz, und von 240 Hertz oder mehr 3D-Leistung profitieren wir beim Beheben von Fehlern kaum. Deshalb wählen wir die mittlere Ausstattung.","Budget, Luxus und dann Empfehlung zeigen. Der TN-Preis ist ein älteres Vergleichsangebot. Bei Luxus sind 240 Hz ein Höchstwert je Bildschirm, keine Zusage für den gleichzeitigen Betrieb."],
  ["Unsere Wahl für FALKE sind zwei gut einstellbare QHD-Monitore pro Person. So bleiben Code und Ergebnis sichtbar. Die vorhandenen PCs können wir weiterverwenden. Bei welchen Aufgaben würde sich für euch ein dritter Monitor lohnen?","Fragen aufnehmen. Q öffnet die Quellen."],
  ["Hier findet ihr die Quellen zu den einzelnen Themen. Die Preise sind Beispiele aus Deutschland. Das Szenario bei FALKE ist ein Rechenbeispiel.","Die Quellen nach Thema zeigen. Mit Q lassen sich die Quellen der jeweiligen Folie öffnen."]
]

const aiCredit = 'KI-Co-Autor · ChatGPT (OpenAI)'
const aiRole = 'ChatGPT hat an den Erklärtexten, der Struktur und dem Code für die interaktiven 3D-Modelle mitgearbeitet.'
const refs = [
  ["EIZO · LCD und OLED","https://www.eizo.com/library/basics/oled/"],
  ["LEIFIphysik · Die Bildröhre","https://www.leifiphysik.de/elektrizitaetslehre/bewegte-ladungen-feldern/geschichte/roehrenfernseher"],
  ["HP · Paneltypen und Blickwinkel","https://www.hp.com/us-en/tech-takes/monitors/glossary/panel-types.html"],
  ["RTINGS · Langzeittest zu Einbrenneffekten","https://www.rtings.com/tv/learn/longevity-3-0"],
  ["VESA · DisplayPort über USB-C","https://www.displayport.org/displayport-over-usb-c/"],
  ["ASUS · PCIe und Grafikkarten","https://www.asus.com/de/support/faq/1047391/"],
  ["Intel · Integrierte und separate Grafik","https://www.intel.de/content/www/de/de/support/articles/000057824/graphics.html"],
  ["Geizhals DE · HANNspree HL225HPB · 22.11.2026","https://geizhals.de/hannspree-hl225hpb-a1679232.html"],
  ["Geizhals DE · Dell P2725D · 15.12.2026","https://geizhals.de/dell-pro-27-plus-qhd-monitor-p2725d-210-brdl-a3435678.html"],
  ["EIZO · Schichten eines LCDs (PDF)","https://www.eizo.com/prodeizo/media/contentassets/2022/01/28/BNeYJih_WP18-001.pdf#page=2"],
  ["ASUS · Grafikausgänge und Monitor","https://www.asus.com/de/support/faq/1015188/"],
  ["Foto · Justine Milton, Moraine Lake, Kanada (CC0 1.0)","https://commons.wikimedia.org/wiki/File:Moraine_Lake_(Unsplash_xr5whzQaers).jpg"],
  ["EIZO · Blickwinkel und Bildqualität","https://www.eizo.com/library/basics/difference_in_image_quality/"],
  ["DisplayModule · Ausrichtung der Flüssigkristalle","https://www.displaymodule.com/blogs/knowledge/liquid-crystal-display-modes"],
  ["Universal Display · OLED-Schichten","https://oled.com/oleds/"],
  ["EIZO · Pixeldichte und Skalierung","https://www.eizo.com/library/basics/pixel_density_4k/"],
  ["HP · Bildrate, Hertz und Reaktionszeit","https://www.hp.com/us-en/tech-takes/monitors/glossary/refresh-rate-response-time.html"],
  ["EIZO · Reaktionszeit und bewegte Bilder","https://www.eizo.com/library/basics/response_time_figures/"],
  ["HP · Helligkeit und Farbumfang","https://www.hp.com/us-en/tech-takes/monitors/glossary/color-hdr.html"],
  ["Dell · Anschlüsse und Kabel","https://www.dell.com/support/kbdoc/en-us/000143545/video-cables-and-their-capabilities"],
  ["Microsoft · Schritte der Bildberechnung","https://learn.microsoft.com/en-us/windows-hardware/drivers/display/rendering-pipeline"],
  ["EIZO · DVI und digitale Videoeingänge","https://www.eizo.com/library/basics/modern-video-inputs/"],
  ["ASUS · Stromversorgung und Kühlung","https://www.asus.com/microsite/2014/vga/gaming_graphics_cards/"],
  ["Geizhals DE · GIGABYTE AORUS FO32U2P · 16.12.2026","https://geizhals.de/gigabyte-aorus-fo32u2p-a3140772.html"],
  ["ArbStättV · Anhang 6.1 bis 6.3, S. 17","https://www.gesetze-im-internet.de/arbst_ttv_2004/ArbSt%C3%A4ttV.pdf#page=17"],
  ["Intel · UHD Graphics 770 im Core i5-14500","https://www.intel.de/content/www/de/de/products/sku/236784/intel-core-i5-processor-14500-24m-cache-up-to-5-00-ghz/specifications.html"],
  ["Dell · P2725D, Datenblatt und Anschlüsse","https://www.dell.com/de-de/shop/-/apd/-/p2725d_monitor/5M18J"],
  ["Geizhals DE · ASUS Dual GeForce RTX 5060 OC · 15.12.2026","https://geizhals.de/asus-dual-geforce-rtx-5060-oc-a3474748.html"],
  ["HP · Serie 5 Pro 527pq, technische Daten","https://www.hp.com/de-de/shop/products/monitors/hp-serie-5-pro-527pq-27-zoll-qhd-9d9s0ut-abb"],
  ["Three.js · Bibliothek für die 3D-Modelle","https://threejs.org/"],
  ["Fontsource · Schriftart Inter","https://fontsource.org/fonts/inter"],
  ["Fontsource · Schriftart Manrope","https://fontsource.org/fonts/manrope"]
]

const sources = [
  [0,6,29,30,31],
  [0,2,6],
  [2,11],
  [0,11],
  [1,0,2],
  [1],
  [0,9,13],
  [2,13,12],
  [2,13,11,12],
  [2,13,11,12],
  [2,13,11,12],
  [0,3,14],
  [2,3,11,12],
  [7,8,15,11],
  [16,17],
  [4,10,19,21],
  [5,6,20,22],
  [5,6,20,22,19],
  [6,5],
  [2,24,25,26],
  [8,26,28,24,25],
  [8,26],
  [7,8,23,27],
  [7,8,23,27,24,25,26,28],
  [7,8,23,27,24,25,26,28]
]

const sourceGroups = [
  ['Displays', [1,0,9,13,2,14,3]],
  ['Bildqualität', [12,15,16,17,18]],
  ['Anschlüsse', [19,21,4,10]],
  ['Grafikkarten', [6,5,20,22]],
  ['Arbeitsplatz', [24,25,26,28]],
  ['Preise', [7,8,23,27]],
  ['Foto & Technik', [11,29,30,31]]
]

const deals = [
  ["HANNspree HL225HPB","Full HD",1920,1080,7790,60,"22.11.2026"],
  ["Dell P2725D","QHD",2560,1440,21991,100,"15.12.2026"],
  ["GIGABYTE AORUS FO32U2P","4K",3840,2160,89900,240,"16.12.2026"]
]

const extraCard24 = [
  "ASUS Dual GeForce RTX 5060 OC",
  51990,
  "15.12.2026"
]

const shopURLs = [
  "https://geizhals.de/hannspree-hl225hpb-a1679232.html",
  "https://geizhals.de/dell-pro-27-plus-qhd-monitor-p2725d-210-brdl-a3435678.html",
  "https://geizhals.de/gigabyte-aorus-fo32u2p-a3140772.html",
  "https://geizhals.de/asus-dual-geforce-rtx-5060-oc-a3474748.html"
]
const variants24=['Budget','Empfehlung','Luxus'],amount24=i=>(i+1)*deals[i][4]+(i===2?extraCard24[1]:0)
const currency=c=>(c/100).toLocaleString('de-DE',{style:'currency',currency:'EUR'}),ppiVal=(n,size=27)=>Math.round(Math.hypot(deals[n][2],deals[n][3])/size)
const pad=v=>String(v).padStart(2,'0'),person=i=>i<=12?'Oleh':'Illia'
function chapter(i){
 const n=routes.findLastIndex(r=>r[0]<=i)
 if(n<0)return 'Überblick'
 const sub=['','','Begriffe','Bildaufbau','Überblick','CRT','LCD','LCD-Varianten','LCD / TN','LCD / IPS','LCD / VA','OLED','Vergleich','Schärfe','Bewegung','Bildsignal','Funktion und Aufbau','Schnittstellen','Bauformen']
 return pad(n+1)+' · '+routes[n][1]+(sub[i]?' / '+sub[i]:'')
}
