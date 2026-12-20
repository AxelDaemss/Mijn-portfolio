# content.md · Richting 1: Kleurrijk en speels

Dit bestand beschrijft de structuur en wat er in elke sectie komt, niet de teksten zelf.
De teksten staan in de HTML. Zo kan ik ze aanpassen zonder dat dit bestand niet meer klopt.

Volgorde = belangrijkheid voor de bezoeker

```
index.html
├── 1. Hero: wie ik ben + een speelbare mini-versie van MindRush
├── 2. Strook met tools
├── 3. Mijn werk: een gekleurd blok per project, met "Bekijk meer" naar een eigen pagina in project/
├── 4. Over mij
└── 5. Contact
```

## Waarom deze volgorde

Een werkgever opent mijn site vanuit een mail of een cv, en heeft een paar minuten.

- Hero eerst: wie ik ben en wat ik studeer. Zonder dat weet je niet waarom je verder zou lezen
- Het spel staat in de hero: je doet meteen iets in plaats van te lezen, en het is een stukje van mijn eigen werk
- Tools meteen erna: veel werkgevers kijken eerst naar technologie
- Mijn werk is het grootste deel: daar beslist een werkgever. Eerst kort, details op een eigen pagina
- Over mij na het werk: wie ik ben, telt pas als je ziet wat ik maak
- Contact als laatste, maar ook altijd bovenaan in het menu

## 1. Hero

Doel: in een paar seconden weten wie ik ben, en meteen iets kunnen doen
Inhoud: mijn naam als titel, mijn studie, één korte zin over wat me interesseert
Interactie: de mini-MindRush met vragen over mij, te spelen met muis, vinger of toetsenbord
Acties: naar mijn werk (primair), mailen (secundair)

## 2. Strook met tools

Doel: in één regel zien waarmee ik werkte
Inhoud: alleen tools die echt in een project staan, geen percentages

## 3. Mijn werk

Doel: tonen wat ik kan
Op de startpagina per project: label, titel, één of twee zinnen, tools, één beeld, knop "Bekijk meer"

Een projectpagina heeft altijd dezelfde opbouw:
- hero in de kleur van het project: titel, korte uitleg, tools, één beeld, feiten (wat, wanneer, team, rol)
- wat het project is en hoe het werkt
- wat ik zelf deed
- beelden verderop, elk met een label: Foto, Screenshot, Schema of Video
- onderaan een link naar het volgende project, en contact

Wat op een projectpagina mag:
- wat ik zelf aanleverde
- wat je op een screenshot, foto of in een video ziet
- bij een project in ontwikkeling: wat al klaar is en wat ik nog plan, duidelijk als plan

Wat niet mag: verzonnen redenen, moeilijkheden, lessen of cijfers.
"Ik" voor wat ik bouwde, "de code" of "het spel" voor wat het programma doet.

### De projecten, in volgorde

| # | Project | Pagina | Soort | Status |
|---|---|---|---|---|
| 1 | MindRush | mindrush.html | groepsproject, webspel | online |
| 2 | MPI Messaging App | mpi.html | groepsproject voor een klant, webapp | opgeleverd |
| 3 | Urenapp voor Lynx Automation | urenapp.html | stage, Android-app, alleen | klaar |
| 4 | Slim deurslot | deurslot.html | groepsproject, IoT | prototype + demovideo |
| 5 | Een eenvoudiger 123inkt.be | 123inkt.html | groepsproject, UI/UX-ontwerp | klaar |
| 6 | The Digital Workshop | workshop.html | webapp, alleen | in ontwikkeling |
| 7 | Een webstack op Kubernetes | kubernetes.html | vak uit Cloud & Cybersecurity | in ontwikkeling |

Waarom deze volgorde: eerst wat online staat en je kan proberen, dan wat opgeleverd is aan een klant,
dan wat ik alleen bouwde, dan IoT en ontwerp. Wat nog in ontwikkeling is, sluit af.

Per project hoort op de pagina:
- wat het is en voor wie
- de context: vak, stage of klant, en wanneer
- het team, en wat mijn deel was
- de tools
- de beelden, uit img/ (naam begint met het project)

Bewust niet op de site: namen van klanten of contactpersonen die niet openbaar zijn, lokaalnummers.

## 4. Over mij

Doel: weten wie ik ben
Inhoud: wat ik studeer, welke rol ik meestal neem in een team, wat ik naast school doe (met een foto), een portretfoto

## 5. Contact

Doel: makkelijk contact opnemen
Inhoud: per kanaal het volledige adres, met een knop om meteen te mailen. E-mail en LinkedIn, geen GitHub en geen cv

## Ontbreekt nog

- MindRush: achternamen van de teamleden (nodig?)
- MPI: wie er in het team zat
- Over mij: in welk jaar ik zit, bij welke club ik tennis
- Kubernetes: screenshots zodra de stack draait
- Digital Workshop: nieuwe screenshots naarmate de app groeit
