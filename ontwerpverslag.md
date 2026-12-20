# Ontwerpverslag · Portfolio Axel Daems

Opdracht: Start je eigen project (UI/UX, individuele opdracht)
Route: site in code, gewone HTML, CSS en JavaScript
Student: Axel Daems, Digital Innovation, Thomas More Geel

Alle beelden staan in `verslag-beelden/`. Het zijn screenshots van de echte pagina's, gemaakt in Chrome
op 1280 px (desktop), 375 px (gsm) en 320 px (kleine gsm). De beelden met "Voor" komen uit vroegere versies.
Twee beelden bij vraag 4 zijn nagebouwd: dezelfde pagina van nu, met de regel die de fout oploste even uitgezet.

---

## 1. Voor wie is de site, en wat moet die bezoeker kunnen doen?

**Voor wie.** Werkgevers, recruiters en stagebegeleiders in webontwikkeling. Ze krijgen de link
in een mail of een cv en willen in een paar minuten zien wat ik kan.

**Wat ik wil bereiken.** Een stage of job in webontwikkeling.

**Wat de bezoeker moet kunnen doen:**

1. Meteen zien wie ik ben en wat ik studeer.
2. Een project openen en lezen wat ik er zelf aan deed, los van wat het team deed.
3. Contact met me opnemen, zonder te zoeken.

Daaruit volgen de regels voor elke pagina: mijn naam is de titel, alleen echte projecten met echte beelden,
per project wat ik deed, en contact staat onderaan elke pagina en altijd in het menu.

---

## 2. Welke richtingen verkende ik, en waarom koos ik deze?

### Ronde 1: vier ideeën, zonder inhoud

Elke richting vertrok vanuit een ander idee: een site die zichzelf annoteert (A), een telefoon waar je
doorheen tikt (B), een lijst die je filtert (C) en een logboek (D).

![Ronde 1: vier ideeën naast elkaar](verslag-beelden/ronde1-vier-ideeen.jpg)

Ik had toen nog geen echte inhoud gegeven. Je ziet het: overal "invullen", "Foto invullen",
projecten zonder titel. Het leken wireframes. Ik ben opnieuw begonnen, nu met eerst alle inhoud:
mijn projecten, mijn rol per project en mijn eigen screenshots.

### Ronde 2: drie stijlen, met echte inhoud

Stijl, kleuren en lettertypes zocht ik met de skill ui-ux-pro-max. De eerste versies waren niet goed:

![Eerste versies van ronde 2](verslag-beelden/ronde2-eerste-versies.jpg)

- Richting 2, versie 1: mijn naam vulde het hele scherm. Je zag geen werk zonder te scrollen.
- Richting 2, versie 2: een vaste zijkolom, alles dicht op elkaar.
- Richting 3, versie 1: een bento-grid met een "AD"-logo, cijfertegels ("Projecten 5") en een schets in plaats van een screenshot.

Ik liet richting 2 en 3 opnieuw opbouwen met de opbouw van richting 1: ruime secties en grote projectblokken.
Zo hebben ze nu alle drie dezelfde inhoud en verschillen ze alleen in stijl. Dat maakt de vergelijking eerlijk.

### De drie richtingen naast elkaar

![De drie richtingen op desktop](verslag-beelden/drie-richtingen-desktop.jpg)

![De drie richtingen op gsm](verslag-beelden/drie-richtingen-gsm.jpg)

| | 1 · Kleurrijk en speels | 2 · Strak en modern | 3 · Donker en verfijnd |
|---|---|---|---|
| Kleur | Fel: violet, geel, mint, roze, elk project een eigen kleur | Wit, één blauw accent | Donker, één amber accent |
| Letters | Outfit en Work Sans | Geist | Manrope |
| In de hero | Een speelbare mini-MindRush met vijf vragen over mij | Een projectkijker: knoppen wisselen het beeld | Een collage van drie projectbeelden |
| Past bij | Een bedrijf dat wil zien wat je kan | Een bedrijf dat webapps bouwt | Een lezer die zelf ontwikkelaar is |

### Mijn keuze: richting 1

- **Je ziet wat ik kan, in plaats van het te lezen.** Mijn sterkste project is een spel dat ik mee bouwde
  met de Canvas API. In de hero speel je een kleine versie ervan. Richting 2 en 3 tonen er alleen een screenshot van.
- **Elk project een eigen kleur.** In de lijst en op de projectpagina's krijgt elk project zijn kleur. Zo houd je
  zeven projecten uit elkaar, ook als je snel scrolt.
- **Het risico, en hoe ik het opving.** Te druk voor een werkgever. Daarom is alleen de ingang speels:
  het spel en de strook met tools. De projectpagina's zijn rustig, met rechte witte kaarten en veel ruimte
  (zie vraag 3).

Richting 2 en 3 zijn verzorgd, maar daar kijk je naar mijn werk. In richting 1 probeer je het zelf.

---

## 3. Welke keuzes maakte ik zelf?

AI (Claude Code) schreef de code. Na elke versie bekeek ik de site en zei ik wat weg of anders moest.
Wat ik twee keer moest zeggen, kwam als regel in `AGENTS.md`, zodat het niet opnieuw gebeurt.

### Geen foto in de hero

![Voor en na: de hero](verslag-beelden/vn-hero.jpg)

**AI:** mijn foto in een rondje boven mijn naam, en in de tekst "Ik bepaal hoe de software in elkaar zit".
**Ik:** de foto weg uit de hero, de zin herschreven.
**Waarom:** een foto boven je naam oogt als een profiel op sociale media, niet als een portfolio.
En "ik bepaal" klopt niet: in een team beslis ik dat niet altijd alleen.

### Over mij: de foto naast de tekst, zonder lijst

![Voor en na: Over mij](verslag-beelden/vn-over-mij.jpg)

**AI:** de foto los rechts, met daaronder een lijst van mijn rol in elk project.
**Ik:** de lijst weg, de foto kleiner en op dezelfde hoogte als de tekst. Daaronder kwam een rij
met een foto van mij als kind op het tennisveld links, en de tekst over tennis rechts.
**Waarom:** mijn rol staat al bij elk project. Twee keer hetzelfde maakt de pagina alleen langer.
Bij Over mij hoort de foto wel: daar gaat het over mij als persoon. Tennis speel ik al sinds ik klein was,
het is mijn passie. De foto toont dat beter dan een zin.

### Een project: eerst kort, de rest op een eigen pagina

![Voor en na: een project](verslag-beelden/vn-project.jpg)

**AI:** eerst stond alle uitleg van een project open in het blok. Daarna kwam het in een popup.
**Ik:** in de lijst alleen titel, één zin, tech en "Bekijk meer". Elk project heeft een eigen pagina
in zijn eigen kleur, met een link naar het volgende project.
**Waarom:** een werkgever scant eerst. In het blok en in de popup stond alles samengeperst in een klein vak.
Op een eigen pagina is er plaats voor beelden, een schema en een video.

### Rustig in plaats van druk

![Voor en na: de stijl](verslag-beelden/vn-stijl.jpg)

**AI:** een schuine gele sticker "Staat online", schuine kaders, een gele markeerstift achter elke titel,
elk kaartje in een andere pastelkleur en screenshots in een nagemaakt browservenster.
**Ik:** alles recht, titels zonder markeerstift, kaarten wit, een screenshot in een gewone rand.
Alleen het spel en de strook met tools op de startpagina staan nog schuin.
**Waarom:** de site moet er professioneel uitzien. Al die effecten samen ogen als een template,
en ze trekken de aandacht weg van het werk.

### Waar AI tekortschoot: verzonnen tekst

![Voor en na: tekst bij MindRush](verslag-beelden/vn-tekst.jpg)

**AI:** toen ik vroeg om meer uitleg per project, schreef de AI verhalen die ik niet gaf: redenen,
moeilijkheden en lessen die nooit gebeurd zijn. En het schreef wat het programma doet alsof ik het doe:
"Elke frame controleer ik of de speler iets raakt".
**Ik:** alles wat niet klopte, is weg. Er staat alleen nog wat ik zelf aangaf of wat je op de beelden ziet.
"Ik" staat alleen bij wat ik bouwde. Wat het programma doet, heet "de code" of "het spel":
"Ik schreef de collision detection: de code die bepaalt of de speler een obstakel raakt."
**Waarom:** een werkgever kan me op een gesprek naar elke zin vragen. Dan moet ik er ook iets over kunnen vertellen.

### Contact: het adres zelf, met een knop

![Voor en na: contact](verslag-beelden/vn-contact.jpg)

**AI:** een heel grote titel "Laat iets weten.", een knop "Mail me", en knoppen voor GitHub en een cv
die nergens naartoe gingen.
**Ik:** "Contacteer mij." in een kleinere maat, het volledige e-mailadres en de LinkedIn-link zichtbaar,
en rechts van het adres de knop "Mail me". GitHub en het cv zijn weg.
**Waarom:** wie het adres wil kopiëren of overtypen, ziet het meteen. Een knop zonder inhoud is erger
dan geen knop. De titel was overdreven groot; ik heb hem in een paar stappen bijgesteld tot hij in verhouding was.

### Kleinere keuzes

| Wat AI deed | Wat ik besliste | Waarom |
|---|---|---|
| Een slogan als titel: "Ik bouw spellen, platformen en een deur die luistert." | Mijn naam is de titel | Klinkt als AI, en je ziet niet wiens site het is |
| Comic Neue, omdat MindRush voor kinderen is | Outfit en Work Sans | De lezer is een recruiter, geen kind |
| Illustraties en icoontjes bij elk project | Alleen echte foto's, screenshots, schema's en video, elk met een label | Een tekening bewijst niets |
| Het spel startte vanzelf | Het start na "Start de quiz" | Beweging die je niet vroeg, leidt af van de tekst |
| Witte tekst op roze | Op roze staat altijd donkere tekst | Te weinig contrast |
| Alle CSS in een `<style>`-blok met losse kleurcodes | Aparte CSS, elke waarde is een token in `tokens.css` | Elke nieuwe pagina past zo vanzelf bij de rest |
| De volledige teksten van de site in `content.md` | `content.md` beschrijft alleen wat er in een sectie komt | Op aanraden van mijn docent: twee kopieën van een tekst lopen na een wijziging uit elkaar |

---

## 4. Wat liep er mis, en hoe loste ik het op?

### Het e-mailadres op een kleine gsm

![Voor en na: contact op 320 px](verslag-beelden/fout-contact-320.jpg)

Op 320 px brak het e-mailadres midden in het woord af ("outlook.co" en dan "m" op een nieuwe regel),
en lag een groene bol over de LinkedIn-link.
**Oplossing:** op gsm staat het adres een maat kleiner, zodat het op één regel past, en de bol is daar weg.
De regel in `AGENTS.md` was er al: vormen nooit over tekst. Het ging pas mis toen het contactblok veranderde.

### Klaar en Nog te doen niet op één lijn

![Voor en na: de kolommen bij Digital Workshop](verslag-beelden/fout-workshop-kolommen.jpg)

Op de pagina van Digital Workshop stonden de twee lijsten verticaal gecentreerd ten opzichte van elkaar.
De kortere lijst zakte daardoor een stukje. Het zag eruit als een fout.
**Oplossing:** een variant `.d-split.boven` die beide kolommen bovenaan uitlijnt.

### Andere dingen die misliepen

- **MindRush op 320 px.** De tekst liep buiten het projectblok en de uitleg in het spel paste niet.
  Opgelost met kolommen van `minmax(0, 1fr)` en een kleinere letter in het spel op een heel smalle gsm.
- **De foto bij Over mij wou niet hoger.** `align-self: start` deed niets, want de foto was hoger dan de tekst
  ernaast. Opgelost met een negatieve marge bovenaan, als token.
- **Verzonnen tekst.** Zie vraag 3. Ik heb elke pagina nagelezen en alles geschrapt wat ik niet zelf aangaf.

### Hoe ik controleer

Na elke wijziging opent een script elke pagina in Chrome op 1280, 375 en 320 px. Het meldt als een pagina
breder is dan het scherm, of als er een JavaScript-fout is. Bij de laatste controle: geen fouten op alle negen pagina's.
Een link naar een pagina die niet bestaat, toont een 404-pagina met twee wegen terug.

![De startpagina op 320 px en de 404-pagina](verslag-beelden/controle-320-en-404.jpg)

### Test met iemand anders

<!-- invullen: deze test moet ik zelf nog doen. Niets hieronder is verzonnen: vul in wat je echt zag. -->

Ik gaf de link aan <!-- invullen: aantal --> personen, op hun eigen gsm. Ik zei niets over de site
en hielp niet. Ik keek mee en schreef op wat ik zag.

Wie: <!-- invullen: zonder naam, bv. "een medestudent", "iemand die mensen aanwerft" -->

De taken:

1. "Wie is dit en wat studeert hij?"
2. "Zoek een project dat hij alleen deed, en zeg wat hij daaraan deed."
3. "Stuur hem een bericht."

| Taak | Wat ik zag bij persoon 1 | Wat ik zag bij persoon 2 | Wat ik daarna aanpaste |
|---|---|---|---|
| 1. Wie en wat | <!-- invullen --> | <!-- invullen --> | <!-- invullen --> |
| 2. Project alleen | <!-- invullen --> | <!-- invullen --> | <!-- invullen --> |
| 3. Contact | <!-- invullen --> | <!-- invullen --> | <!-- invullen --> |

<!-- invullen: een voor- en na-screenshot van wat ik na de test aanpaste, in verslag-beelden/ -->
