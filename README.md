# Portfolio

En responsiv portfoliosida byggd med ren HTML och CSS utifrån Figma-designen *portfolio → Startpage → Startsida_vs2*.

- Öppna `index.html` i webbläsaren.
- Planen och arbetsstegen finns i [PLAN.md](PLAN.md).

## Struktur

```
index.html
css/        stilmallar
fonts/      typsnittsfiler
images/     bilder exporterade från Figma
```

## Videor och GIF:ar (spelas vid hover)

Lägg filerna i `images/media/` med exakt dessa namn. Saknas en fil visas stillbilden.

| Fil | Bild i galleriet |
|---|---|
| `klader-skelett.mp4` | Kläderna på skyltdockor (All projects, Digital design) |
| `svinnbra-recept.mp4` | Svinnbra Recept (All projects, Digital design) |
| `goteborg-stad.mp4` | Stadssiluetten, Familjehem Göteborg Stad (All projects, Digital design) |
| `hand-tyg.mp4` | Handen på det vita tyget (All projects, Textile) |
| `tusenmoder.mp4` (från GIF) | Tusenmoder-etiketten (All projects, Printed matter) |
| `balans-uppslag.mp4` (från GIF) | Uppslaget Balans (Printed matter) |
| `skynda-langsamt-hafte.mp4` (från GIF) | Häftet Skynda långsamt (Printed matter) |
| `fropasar-ivl.gif` | Hover-bilden för Fröpåsar, IVL i projektlistan |

Originalfilerna ligger i `images/media/original/` (ignoreras av git). Webbversionerna är gjorda med ffmpeg:

```
ffmpeg -i original/fil.mov -an -c:v libx264 -preset medium -pix_fmt yuv420p -movflags +faststart -vf "scale=768:-2" -crf 27 fil.mp4
```

Stora GIF:ar görs om till MP4 på samma sätt (med `fps=10`), eftersom det blir många gånger mindre filer.

GIF:ar som visas med ett annat utsnitt i Figma renderas med `tools/render-gif.py`. Skriptet lägger GIF:en på Figmas grå (#EBEBEB) med samma beskärning som i Figma (Crop-transformen eller Fill), i rutans exakta storlek. Videon börjar på den bildruta som matchar startbilden:

```
python3 tools/render-gif.py images/media/original/tusenmoder.gif images/gallery/tusenmoder.jpg images/media/tusenmoder.mp4 "crop:1.2929,-0.1464,1,0"
python3 tools/render-gif.py images/media/original/balans-uppslag.gif images/gallery/balans-uppslag.jpg images/media/balans-uppslag.mp4 fill
```

## Cache

CSS- och JS-filerna länkas med ett versionsnummer i `index.html`, till exempel `css/layout.css?v=20261130`. Ändra numret (dagens datum) när CSS eller JS ändras, så hämtar besökarnas webbläsare de nya filerna direkt i stället för gamla sparade kopior.
