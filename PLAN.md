# Plan – portfolio (HTML + CSS)

Källa: Figma-filen **portfolio**, sidan *Startpage*
- Desktop: `Startsida_vs2` (node 183:2935), 1440 px bred
- Mobil: `Startsida_vs2` (node 183:4665), 375 px bred

## Beslut

| Fråga | Beslut |
|---|---|
| Omfattning | Bara Startsida_vs2 som one-pager. About, Contact och CV i menyn är ankarlänkar. |
| Innehåll | Text och bilder exporteras från Figma som de är nu. Desktop har riktiga bilder, texterna är fortfarande lorem ipsum. |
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

Typsnitt: **IBM Plex Sans Regular** för allt. Figma använder PP Neue Machina Inktrap Regular för rubriker, brödtext och länkar, men det är bytt eftersom licensen inte tillåter publicering på webben utan webblicens.
Mobilvärden (375): grid/margin 16, grid/gap 16, text/body 16, text/link 16, text/subheading 24, text/link-lg 40.
Tokens skalar linjärt med `clamp()` mellan 375 och 1440, så de stämmer exakt vid båda designbredderna.
IBM Plex Sans laddas från Google Fonts. PP Neue Machina ligger kvar lokalt i `fonts/` men är inte med i git.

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
2. **Assets** – klart (1x)
   - Exportera alla galleri- och CV-bilder samt loggan från Figma till `images/`, i rätt format och med `srcset` för 1x och 2x.
   - Lägga in typsnittsfilerna i `fonts/`.
   - Gjort: 17 galleribilder (`gallery-01`–`09` vänster kolumn, `10`–`17` höger), `cv-portrait`, `cv-wide` och `contact-illustration`.
     De är utskurna ur Figmas rendering i exakt slotstorlek, i 1x (384 px breda i galleriet). 2x-versioner läggs till när figma.com är nåbart eller när originalfilerna finns.
3. **HTML-struktur** – klart
   - Semantisk markup för alla sektioner: `header`, `nav`, projektlista som `ol`/`table`, galleri, CV och kontakt.
   - Ingen layout ännu, så att innehåll och ordning kan granskas först.
4. **Mobillayout (375)** – klart
   - Exakt efter mobilframen: header, meny, galleri, CV och kontakt.
5. **Desktoplayout (1440)** – klart
   - Tvåkolumnsgrid 576/864 och lodrät avdelare.
   - Galleriets två kolumner, CV-blocket och kontakt.
6. **Mellanstorlekar** – klart
   - Flytande skalning mellan 375 och 1440, och beteende över 1440.
   - Kontroll på 768 och 1024.
   - Gjort: testat 320–2560 px utan horisontell scroll. Brytpunkt till desktop vid 1024 px (64em).
     Över 1440 px centreras layouten i 1440 px. Headern på mobil är inte sticky på låga skärmar (under 500 px höjd).
7. **Detaljer och tillgänglighet** – klart
   - Hover- och fokuslägen, smooth scroll till ankare och alt-texter.
   - Kontrast, `prefers-reduced-motion` och HTML-validering.
8. **Verifiering mot Figma** – klart
   - Skärmdumpar av sajten vid 375 och 1440 jämförs sida vid sida med Figma-renderingen.
   - Alla avvikelser rättas.

## Öppna frågor (tas upp i respektive steg)

1. **Typsnitt:** PP Neue Machina är utbytt mot IBM Plex Sans i väntan på svar från Pangram Pangram om webbanvändning. Typsnittsfilen finns kvar i git-historiken (steg 1–6) och behöver rensas innan repot publiceras.
2. **Mobil Contact:** rubriken i mobilframens kontaktsektion är "CV". Ska det stå "Contact"?
3. **Mobilgalleriet** har fortfarande exempelbilderna. Antagande: mobil visar samma bilder och ordning som desktop, i två kolumner.
4. **Vänsterkolumnen på desktop:** ska den vara sticky, dvs. ligga kvar när man scrollar galleriet, eller scrolla med sidan?
5. **Projektlistan:** ska raderna vara länkar (till framtida case-sidor) eller bara text i den här versionen?
6. **Loggan** är en grå platshållare. Ska den vara kvar tills vidare?
7. **Bilder som inte fyller sin ram i Figma:** gallery-02 (kläderna), gallery-08 (vinylen) och gallery-10 (Svinnbra recept) har vita kanter inom sin ram. Är det avsiktligt?
8. **Contact-texten på desktop:** textrutan i Figma är 78 px hög men texten är 130 px. På webben tar texten sin riktiga höjd, så illustrationen hamnar 52 px längre ner än i Figma. Sätt textrutan till "Hug" i Figma så stämmer de överens.
9. **Vänsterkolumnens höjd:** i Figma är den 972 px. På webben följer den fönsterhöjden (100svh) så att den lodräta linjen alltid når ner till fönsterkanten.

## Uppdatering: ny design med Case-filter

- Menyn är nu CV, Contact och Case. Case öppnar en filterrad (All projects, Digital design, Textile, Printed matter) som byter galleri. Byggt utan JavaScript med checkbox, radioknappar och `:has()`.
- Fyra gallerier enligt Figma-komponenten image_gallery (Desktop, Digital Design, Textile, Publications – på sajten heter den Printed matter). 25 unika bilder i `images/gallery/`, 672 px breda.
- Projektlistan har 15 riktiga projekt. Ny CV-text, Education, Tools, Experience och Hobbies, och Contact med e-post och Instagram.
- Mobilens CV i Figma har fortfarande gamla platshållare. Innehållet följer desktop: Education och Experience i full bredd, Tools och Hobbies bredvid varandra.

## Status 1 december

- Steg 1–8 klara. Sajten är publicerad på https://ingridobe.github.io/Ingrid-portfolio/
- Tillgänglighet: engelska alt-texter, lang="en", fokusramar, skip-länk, tangentbordsnavigering testad, reducerad rörelse respekteras (videor, mjuk scroll).
- Kontrast: filterlänkarnas grå #989898 har 2,9:1 mot vitt (krav 4,5:1). Förslag: #767676 (4,5:1). Väntar på beslut.
- Sidtitel, beskrivning, delningsbild (Open Graph) och favicon tillagda.
- Mobil jämförd med Figma: stämmer. Den tomma Tools_container i mobil-About i Figma är inte inbyggd.
- Kvar/idéer: typsnitt (IBM Plex Sans i stället för PP Neue Machina), riktig logga, projektvyer för fler projekt, engelska projekttexter.
