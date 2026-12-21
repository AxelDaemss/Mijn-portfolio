# AGENTS.md · Portfolio, richting 1: Kleurrijk en speels

## Project

Portfolio om door te sturen naar werkgevers in webontwikkeling. Lezers: werkgevers en recruiters
die snel echte projecten willen zien. Het moet er professioneel uitzien: speels aan de ingang, rustig in de inhoud.

Idee: je mag meteen iets dóen. De hero is een speelbare mini-versie van MindRush,
met vijf vragen over mij. Daarna komt elk project in een eigen fel kleurblok.
Stijl: Vibrant & Block-based (uit ui-ux-pro-max). Kleur zit in de projectblokken, niet in elk kaartje.

Structuur en wat er in elke sectie komt: zie content.md. De teksten zelf staan in de HTML

## UI-principes (uit voorgaande lessen)

- Eén primaire actie per scherm
- Wat samenhoort, staat dicht bij elkaar
- Tekst links uitgelijnd op één rand
- Contrast min. 4,5 : 1, klikzones min. 44 px
- Toetsenbordfocus altijd zichtbaar, "minder beweging" respecteren

## Anti-slop (uit de slop-lijst)

- Geen verzonnen cijfers, logo's of reviews. Een getal telt iets echts
- Geen skills in procenten
- Elke pagina werkt van 320 px breed tot desktop
- Geen emoji als icoon
- Geen labels in hoofdletters boven elke titel, geen pijltjes achter knopteksten
- Een schema is geen screenshot: zet er altijd het label "Schema" bij
- Vormen alleen in de hero (de kronkel onder het spel, geen cirkel) en bij contact, nooit over tekst
- Scheef staat alleen het spel en de strook met tools op de startpagina. Beelden, kaarten en nummers staan recht
- Beweging: één laadmoment in de hero. Het spel beweegt pas na "Start de quiz"

## Regels die ik toevoegde na het werken met AI

- AI zette alle CSS in een <style>-blok met losse kleurcodes. CSS staat apart, en elke waarde is een token
- AI gebruikte Comic Neue omdat MindRush voor kinderen is. De portfolio is voor recruiters: Outfit en Work Sans
- AI maakte van de titel een slimme slogan ("Ik bouw spellen, platformen en een deur die luistert."). Klinkt als AI en je ziet niet meteen wiens site het is. De titel is mijn naam, daaronder gewoon wat ik studeer
- AI zette alle uitleg van een project meteen open. Een project toont eerst alleen titel, één zin en tech. De rest (wat ik deed, team, schema) staat op een eigen pagina achter "Bekijk meer"
- Openklappen, en daarna een popup, propten alles in een klein vak. Elk project heeft nu een eigen pagina in `project/`, in de kleur van het project, met een link naar het volgende project
- AI tekende illustraties en icoontjes bij elk project. Dat oogt als AI, niet als bewijs. Alleen echte foto's, screenshots en schema's. Elk beeld krijgt een label: Foto, Screenshot of Schema
- Op 320 px liep de tekst van MindRush buiten het blok en paste de spel-uitleg niet. Kolommen zijn nu minmax(0, 1fr), en op een heel smalle gsm staat de uitleg in het spel kleiner
- AI liet het spel vanzelf starten. Nu start het pas na een klik
- AI zette elke screenshot in een nagemaakt browservenster met drie gekleurde bolletjes en een adresbalk. Dat oogt als een template. Een screenshot staat nu gewoon in een rand
- AI zette een gele markeerstift achter elke titel, kantelde alle kaarten en gaf elk kaartje een andere pastelkleur. Te druk voor een werkgever. Titels zonder markeerstift, kaarten recht en wit, het nummer in de kleur van het project
- AI zette witte tekst op roze. Te weinig contrast: op roze staat altijd inkt
- AI begon een projectpagina met wat het project doet. De lezer wist niet waarom het bestond. Nu eerst de opdracht (vak, stage of klant), dan het idee, dan wat ik deed. Een demo staat zo hoog mogelijk
- AI zette in elke sectie een kader met één grote zin. Dat oogde als AI. Naast tekst staat een echte foto of screenshot, of de tekst staat alleen
- AI schreef "hij" voor een leerkracht, jobcoach of werkzoeker. Schrijf neutraal: "de leerkracht", "die", "ze" voor een ding
- AI schreef "Ik bouwde het deel dat…". Dat klonk alsof ik niets anders deed. Bij een groepsproject: "Eén van de belangrijkste functies die ik maakte"
- In screenshots stonden een lokaalnummer en een privé-e-mailadres. Die werk ik weg voor een beeld op de site komt
- De adressen bij contact waren maar 21 px hoog. Elke link die geen deel is van een zin, is minstens `--size-target` hoog

## Schrijfstijl

Stem: nuchter, niet droog. Eerlijk, niet bescheiden.
Toon: informeel, ik-vorm, eerder zakelijk dan enthousiast.
content.md beschrijft wat er in een sectie komt, niet de letterlijke teksten: die staan alleen in de HTML, zodat ze na een wijziging niet uit elkaar lopen. Verzin geen inhoud bij zonder toestemming.

### Schrijf zoals deze zinnen

- "Ik bouwde het spel zelf, met de Canvas API."
- "In een team neem ik meestal de code."
- "Ik studeer Digital Innovation in Geel."

### Zeg dit, niet dat

- "ik bouwde", niet "ik creëerde"
- "werkt op gsm", niet "een naadloze ervaring"
- "5 projecten", niet "talloze innovatieve oplossingen"
- "met Matteo", niet "in nauwe samenwerking met het team"

## Code

- Gewone HTML en CSS, geen framework. Alle inhoud staat in `index.html`, niet opgebouwd met JavaScript
- `index.html`: alleen inhoud en structuur. Geen `style="…"`, geen `<style>`-blok
- `css/tokens.css`: alle kleuren, letters, maten, afstanden en beweging, op één plek
- `css/style.css`: de componenten. Gebruikt alleen `var(--…)` uit tokens.css
- `css/project.css`: alleen voor de projectpagina's in `project/`
- `js/main.js`: alleen voor interactie

### Als iets misgaat

- Zonder JavaScript staat alles op de pagina. Wat JavaScript nodig heeft, krijgt de klasse `js-nodig` en verdwijnt dan.
  Waar dat een gat laat, staat een `js-melding` met een andere weg (zoals de link naar het echte spel)
- Laadt een beeld niet, dan toont main.js een `.beeld-fout` met de alt-tekst. Schrijf alt-teksten dus zo dat ze het beeld echt beschrijven
- Lange titels en woorden breken af (`overflow-wrap`, `hyphens`). Test een nieuw project met een lange titel op 320 px
- `404.html` gebruikt dezelfde tokens en componenten, en geeft twee wegen terug: naar het werk en naar de startpagina
- Controle op 320 px (gsm) en op 720 px (desktop met 200 % zoom)

## Design system

De waarden staan in `css/tokens.css`. Herhaal ze hier niet: het tokenbestand is de bron.
Een nieuwe kleur, maat of afstand komt eerst in tokens.css, met een naam die zegt waarvoor ze dient
(`--color-accent`, niet `--blauw`). Daarna pas gebruik je ze in style.css.

Controle: zoek in `style.css` en `main.js` naar `#`, `px` en `rem`. Elke treffer is een losse waarde
en moet een token worden. Twee uitzonderingen:
- Breekpunten in een media query staan in `em`, want CSS-variabelen werken daar niet
- Lijndiktes in de SVG-schema's (`stroke-width`) zijn getallen zonder eenheid

### Welke token wanneer

- `--color-text` voor tekst, randen en harde schaduwen. `--color-text-muted` alleen voor bijtekst op wit
- `--color-accent` (violet) en `--color-accent-strong` voor het spel en tekst die opvalt op licht
- `--color-highlight` (geel) voor de primaire knop. Geen stickers (schuine gele labels zoals "Staat online"). Nooit voor lopende tekst, en nooit als markeerstift achter een titel
- `--color-fresh` en `--color-pop` voor goed en fout in het spel, en als projectkleur
- `--color-project-…`: één kleur per projectblok. Een nieuw project krijgt een eigen token
- `--text-hero`, `--text-section-title`, `--text-project-title` alleen voor die drie titels
- `--space-…` voor elke marge, padding en tussenruimte. `--shadow-…` voor de harde schaduwen

### Componenten (in style.css)

- `.knop` (+ `.zon`, `.licht`, `.wit`): standaard, hover, ingedrukt, focus en uitgeschakeld. Eén `.knop.zon` per blok
- `.project` (+ kleurklasse): een projectblok. Tekst links, beeld rechts. `.omgekeerd` draait dat om
- Kleurklassen `.violet`, `.mint`, `.zon`, `.inkt`, `.roze`, `.blauw` (Digital Workshop), `.groen` (Kubernetes) op `.project`, `.detail` (body van een projectpagina) en `.volgende` zetten `--project` en `--op-project`

### Projectpagina's (in css/project.css)

- Eén pagina per project in `project/`. Zelfde opbouw: `.d-hero` (kleur van het project), `.feiten`, secties `.d-sectie`, `.volgende`, contact
- De hero van een projectpagina is alleen tekst: context, titel, lead, tools, knop, rechts één beeld (`.d-beeld`, met label en bijschrift), en `.feiten` als rij onderaan de hero. Elk beeld maar één keer per pagina (behalve 123inkt: bovenaan een uitsnede, onderaan de hele pagina)
- Beelden komen pas verderop, als grote figuur tussen de secties (`.d-beeldsectie`, `.figuur.breed/.midden/.telefoon`), met label en bijschrift
- `.kaarten` (+ `.lijst`, `.vijf`) met `.kaart` en `.nr`: regels, stappen, wat ik deed
- `.galerij`: beelden twee aan twee (op gsm onder elkaar)
- Geen `.statement` (een kader met één grote zin): dat oogde als AI. Naast tekst staat een echte foto of screenshot, of de tekst staat alleen. `.letters`: tegels per letter (TALL). `.team-lijst`: teamleden met hun rol
- `.figuur` met `.label`: elk beeld zegt wat het is: Foto, Screenshot, Schema of Video. Een video staat in `.scherm.video` (YouTube via youtube-nocookie, met een link naar YouTube in het bijschrift)
- `.portret` (in style.css): mijn foto bij "Over mij", rechts naast de tekst (op gsm eronder). De lijst met mijn rol per project staat daar niet meer: die staat al bij elk project. Niet in de hero: een foto boven of naast mijn naam oogde als een profiel op sociale media. De enige foto zonder label, want een portret spreekt voor zich. Over mij is een zigzag in twee rijen: tekst links en portret rechts, daaronder de tennisfoto links (`.naast-foto`, even breed als het portret, `--size-about-photo`, zonder bijschrift) en rechts "Naast school" (`.naast`) met een grote zin (`.groot`, net als bovenaan) en een gewone zin. Op tablet en gsm alles onder elkaar: tekst, portret, tennistekst, tennisfoto
- `.volgende`: rustige rij tussen twee lijnen, met een smal blokje in de kleur van het volgende project. Volgorde: MindRush, MPI, Lynx, deurslot, 123inkt, Digital Workshop, Kubernetes, en terug naar MindRush. Geen grote gekleurde blokken onderaan; het contactblok is op projectpagina's kleiner en zonder vormen
- `.tech`: tech-labels. `.rol`: lijst "Wat ik deed". `.context`: label boven een projecttitel
- `.scherm`: een screenshot met een rand, zonder nagemaakte browserbalk. Het webadres staat in het bijschrift. `.foto`: een foto met rand. `.telefoons`: twee gsm-schermen
- `.spel-kaart`: de mini-MindRush. Het canvas leest zijn kleuren en letter uit tokens.css via main.js.
  De lettergroottes in het canvas staan in px, want canvas tekent in pixels
