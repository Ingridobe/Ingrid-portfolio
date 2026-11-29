# Plan – portfolio (HTML + CSS)

Källa: Figma-filen **portfolio**, sidan *Startpage*
- Desktop: `Startsida_vs2` (node 183:2935), 1440 px bred
- Mobil: `Startsida_vs2` (node 183:4665), 375 px bred

## Beslut

| Fråga | Beslut |
|---|---|
| Omfattning | Bara Startsida_vs2 som one-pager. About, Contact och CV i menyn är ankarlänkar. |
| Innehåll | Text och bilder exporteras från Figma som de är nu (lorem ipsum och exempelbilder). |
| Teknik | Bara HTML och CSS, utan JavaScript. |
| Repo | Git-repo i mappen "min portfolio". Commit efter planen och efter varje steg. |
| Responsivitet | Mobile first. Brytpunkt mot desktop-layouten, och mellanstorlekar skalar flytande. |

## Designtokens (från Figma-variablerna)

| Variabel | Värde | CSS |
|---|---|---|
| background/primary | #ffffff | `--color-bg` |
| border/primary | #1d1c1a | `--color-border` |
| grid/columns | 12 | `--grid-columns` |
| grid/margin | 32 | `--grid-margin` |
| grid/gap | 32 | `--grid-gap` |
| grid/gap md | 80 | `--grid-gap-md` |
| grid/design-size | 1440 | `--design-size` |
| text/body | 20 | `--text-body` (lh 1.3) |
| text/link | 20 | `--text-link` (lh 1) |
| text/subheading | 32 | `--text-subheading` (lh 1.3) |
| text/link-lg | 64 | `--text-link-lg` (lh 1) |
| List_text | IBM Plex Sans 12 | `--text-list` (lh 1) |

Typsnitt: **PP Neue Machina Inktrap Regular** för rubriker, brödtext och länkar, och **IBM Plex Sans Regular** för projektlistan.
Mobilvärden (375): grid/margin 16, grid/gap 16, text/body 16, text/link 16, text/subheading 24, text/link-lg 40.
Tokens skalar linjärt med `clamp()` mellan 375 och 1440, så de stämmer exakt vid båda designbredderna.
PP Neue Machina ligger självhostad som woff i `fonts/`. IBM Plex Sans laddas tills vidare från Google Fonts.

## Sidans struktur

**Desktop (1440):** två kolumner.
- Vänster, 576 px: logga, meny (About, Contact, CV), introtext och projektlista (år, titel, kategori), med en lodrät linje till höger.
- Höger, 864 px: bildgalleri i två kolumner med varierande bildformat, sedan CV (rubrik, text, bild, Tools, Clients, Education, Hobbies) och sist Contact.

**Mobil (375):** allt i en kolumn.
- Logga och introtext bredvid varandra, sedan menyn mellan två linjer.
- Galleri i två kolumner, sedan CV med bild och fyra listor i 2×2, och sist Contact.

## Steg

Varje steg avslutas med en commit och en avstämning med dig.

1. **Grund och tokens** – klart
   - Filstruktur, CSS-reset och designtokens som custom properties.
   - `@font-face` för typsnitten och typografiklasser.
   - Hämta mobilvärden för typografi och spacing från Figma.
2. **Assets**
   - Exportera alla galleri- och CV-bilder samt loggan från Figma till `images/`, i rätt format och med `srcset` för 1x och 2x.
   - Lägga in typsnittsfilerna i `fonts/`.
3. **HTML-struktur**
   - Semantisk markup för alla sektioner: `header`, `nav`, projektlista som `ol`/`table`, galleri, CV och kontakt.
   - Ingen layout ännu, så att innehåll och ordning kan granskas först.
4. **Mobillayout (375)**
   - Exakt efter mobilframen: header, meny, galleri, CV och kontakt.
5. **Desktoplayout (1440)**
   - Tvåkolumnsgrid 576/864 och lodrät avdelare.
   - Galleriets två kolumner, CV-blocket och kontakt.
6. **Mellanstorlekar**
   - Flytande skalning mellan 375 och 1440, och beteende över 1440.
   - Kontroll på 768 och 1024.
7. **Detaljer och tillgänglighet**
   - Hover- och fokuslägen, smooth scroll till ankare och alt-texter.
   - Kontrast, `prefers-reduced-motion` och HTML-validering.
8. **Verifiering mot Figma**
   - Skärmdumpar av sajten vid 375 och 1440 jämförs sida vid sida med Figma-renderingen.
   - Alla avvikelser rättas.

## Öppna frågor (tas upp i respektive steg)

1. **Typsnitt:** PP Neue Machina är ett kommersiellt typsnitt från Pangram Pangram. Har du licens och typsnittsfilerna (woff2/otf)? IBM Plex Sans är fritt och kan självhostas.
2. **Mobil Contact:** rubriken i mobilframens kontaktsektion är "CV". Ska det stå "Contact"?
3. **Mobilgalleriet** visar samma bild två och två, och i en annan ordning än på desktop. Är det avsiktligt, eller ska galleriet ha samma bilder och ordning som desktop?
4. **Vänsterkolumnen på desktop:** ska den vara sticky, dvs. ligga kvar när man scrollar galleriet, eller scrolla med sidan?
5. **Projektlistan:** ska raderna vara länkar (till framtida case-sidor) eller bara text i den här versionen?
6. **Loggan** är en grå platshållare. Ska den vara kvar tills vidare?
