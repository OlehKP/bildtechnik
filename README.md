# Monitore, Displays & Grafikkarten

Interaktive Präsentation von Oleh und Illia mit 24 Folien. Die 3D-Modelle zeigen unter anderem den Aufbau von CRT, LCD und OLED, die Komponenten einer Grafikkarte sowie den Unterschied zwischen iGPU und dGPU.

## Präsentieren

[Präsentation öffnen](https://bildweg-pixelstudio-2612.falke-4518.chatgpt.site/) und **Präsentation starten** anklicken. Die Präsentation wechselt dann, sofern der Browser es erlaubt, in den Vollbildmodus. Für die Offline-Fassung [index.html](index.html) herunterladen. Bilder, Schriftarten und 3D-Modelle sind eingebettet. Für bewegliche Modelle wird WebGL 2 benötigt. Der [Sprechtext](Sprechtext.txt) enthält die Vorführhinweise und die Beispielrechnung.

| Taste | Funktion |
| --- | --- |
| ← / → | Folie wechseln |
| Pos1 / Ende | Erste oder letzte Folie |
| G | Übersicht |
| N | Notizen |
| Q | Quellen |
| F | Vollbild ein- oder ausschalten. Alternativ die Vollbildtaste neben den Folienpfeilen verwenden. |
| Esc | Dialog schließen |

Auch ein Link mit `#19` öffnet zuerst die Titelseite. Nach dem Start erscheint die gewünschte Folie. Ohne Foliennummer beginnt der Vortrag mit der Gliederung.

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

## Automatische Veröffentlichung

Vor der Bearbeitung mit `git pull --ff-only origin main` synchronisieren. Die Quelldateien unter `src/` bearbeiten. Nur direkt in der generierten HTML-Datei vorgenommene Änderungen gehen beim nächsten Build verloren.

Nach jedem Push auf `main` baut [GitHub Actions](https://github.com/OlehKP/bildtechnik/actions/workflows/publish.yml) die Präsentation neu. Der Workflow prüft die Datei, signiert die Veröffentlichung und vergleicht die [aktive Version](https://bildweg-pixelstudio-2612.falke-4518.chatgpt.site/revision) mit dem Commit. Nach einem erfolgreichen Lauf die Website neu laden. Änderungen an anderen Branches erscheinen erst nach dem Zusammenführen mit `main`.

## Quellen

KI-Co-Autor ist OpenAI Codex (GPT-6). Die KI hat an der Struktur, den Erklärtexten und der Programmierung der interaktiven Modelle mitgearbeitet. Das Quellenverzeichnis steht auch im Sprechtext.

Die letzte Folie und die Taste Q führen zu den Quellen. Das Foto vom Moraine Lake stammt von Justine Milton (CC0). Die Lizenztexte für Three.js, Inter und Manrope sind in der erzeugten HTML-Datei enthalten.
