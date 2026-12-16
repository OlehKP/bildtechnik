# Monitore, Displays & Grafikkarten

Interaktive Präsentation von Oleh und Illia mit 25 Folien. Die 3D-Modelle zeigen unter anderem den Aufbau von CRT, LCD und OLED, die Komponenten einer Grafikkarte sowie den Unterschied zwischen iGPU und dGPU.

## Präsentieren

Die Datei [index.html](index.html) herunterladen und in einem aktuellen Browser öffnen. Bilder, Schriftarten und 3D-Modelle sind eingebettet. Für bewegliche Modelle wird WebGL 2 benötigt. Der [Sprechtext](Sprechtext.txt) enthält die Vorführhinweise und die Beispielrechnung.

| Taste | Funktion |
| --- | --- |
| ← / → | Folie wechseln |
| Pos1 / Ende | Erste oder letzte Folie |
| G | Übersicht |
| N | Notizen |
| Q | Quellen |
| F | Vollbild |
| Esc | Dialog schließen |

Ein Link mit `#19` springt direkt zur Grafik im PC. Die Foliennummern sind in der Online- und Offline-Fassung identisch.

## Bearbeiten

Node.js 22 oder neuer und npm verwenden. Im Projektordner ausführen

```sh
npm ci
npm run build
```

Die Ausgabe besteht aus `index.html` und `Sprechtext.txt`. Beide Dateien nach Änderungen neu erzeugen und mit den Quelldateien einchecken.

- `src/content.js` enthält Gliederung, Notizen, Zeitangaben, Quellen und Preise in Cent.
- `src/navigation.js` enthält die Steuerung, Titelseite und Gliederung.
- `src/lessons.js` enthält die interaktiven Lektionen zu Monitoren und Grafikkarten.
- `src/workplace.js` enthält das Fallbeispiel FALKE und den Kostenvergleich.
- `src/models.js` enthält die 3D-Geometrie und die Animationen mit Three.js.
- `src/start.js` legt die Reihenfolge der Folien und die Sprungziele fest.
- `src/style.css` und `assets/` enthalten Gestaltung, Foto und Ersatzansichten.

Die Veröffentlichung der Datei `index.html` auf der [Präsentationswebsite](https://bildweg-pixelstudio-2612.falke-4518.chatgpt.site/) erfolgt separat. Ein Push zu GitHub aktualisiert diese Website nicht automatisch.

## Quellen

Die letzte Folie und die Taste Q führen zu den Quellen. Das Foto vom Moraine Lake stammt von Justine Milton (CC0). Die Lizenztexte für Three.js, Inter und Manrope sind in der erzeugten HTML-Datei enthalten.
