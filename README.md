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
| `tusenmoder.mp4` (från GIF) | Tusenmoder-etiketten (All projects, Publications) |
| `balans-uppslag.mp4` (från GIF) | Uppslaget Balans (Publications) |
| `skynda-langsamt-hafte.mp4` (från GIF) | Häftet Skynda långsamt (Publications) |
| `fropasar-ivl.gif` | Hover-bilden för Fröpåsar, IVL i projektlistan |

Originalfilerna ligger i `images/media/original/` (ignoreras av git). Webbversionerna är gjorda med ffmpeg:

```
ffmpeg -i original/fil.mov -an -c:v libx264 -preset medium -pix_fmt yuv420p -movflags +faststart -vf "scale=768:-2" -crf 27 fil.mp4
```

Stora GIF:ar görs om till MP4 på samma sätt (med `fps=10`), eftersom det blir många gånger mindre filer.
