# Ontwerpverslag: mijn portfolio

Axel Daems, Digital Innovation, Thomas More Geel
UI/UX, individuele opdracht. Ik bouwde de site in code: gewone HTML, CSS en JavaScript.

## 1. Voor wie is de site, en wat moet die bezoeker kunnen doen?

Ik maak deze site voor werkgevers, recruiters en stagebegeleiders in webontwikkeling. Ik wil er een stage of een job mee vinden. Ze krijgen de link in een mail of op mijn cv, en ze hebben maar een paar minuten.

In die paar minuten moeten ze drie dingen kunnen. Zien wie ik ben en wat ik studeer. Een project openen en lezen wat ik daar zelf aan deed, los van de rest van het team. En contact opnemen zonder te zoeken.

Daarom is mijn naam de titel van de site, staan er alleen echte projecten met echte beelden, en staat contact onderaan elke pagina en altijd in het menu.

## 2. Welke richtingen verkende ik, en waarom koos ik deze?

### Ronde 1: vier ideeën

Mijn eerste ronde ging mis. Ik liet vier ideeën uitwerken: een site die zichzelf uitlegt, een telefoon waar je doorheen tikt, een lijst die je filtert en een logboek. Maar ik had nog geen inhoud gegeven, dus overal stond "invullen". Het waren eigenlijk wireframes.

| A: een site die zichzelf uitlegt                   | B: een telefoon waar je doorheen tikt             |
| -------------------------------------------------- | ------------------------------------------------- |
| ![Idee A](verslag-beelden/ronde1-a-blauwdruk.jpg)  | ![Idee B](verslag-beelden/ronde1-b-prototype.jpg) |
| **C: een lijst die je filtert**                    | **D: een logboek**                                |
| ![Idee C](verslag-beelden/ronde1-c-inventaris.jpg) | ![Idee D](verslag-beelden/ronde1-d-logboek.jpg)   |

### Ronde 2: drie richtingen

Ik ben opnieuw begonnen, en deze keer eerst met de inhoud: mijn projecten, wat ik in elk project deed, en mijn eigen screenshots. Dat schreef ik in `content.md`. Daarin staat welke secties de site heeft, in welke volgorde, en waarom. Het werk komt bijvoorbeeld voor Over mij, omdat een werkgever eerst wil zien wat ik kan en pas daarna wie ik ben.

Met die inhoud zocht ik drie richtingen met de skill ui-ux-pro-max. Ze hebben alle drie dezelfde inhoud en dezelfde indeling, en verschillen alleen in stijl. Zo kan ik ze eerlijk vergelijken.

- Richting 1 is kleurrijk en speels. Elk project heeft een eigen felle kleur, en in de hero speel je een mini-versie van MindRush.
- Richting 2 is strak en wit, met één blauwe kleur. In de hero klik je met knoppen door screenshots van mijn projecten.
- Richting 3 is donker, met één amberkleur. In de hero staat een collage van drie projectbeelden.

| Richting 1: kleurrijk en speels | Richting 2: strak en modern | Richting 3: donker |
|---|---|---|
| ![Richting 1 op desktop](verslag-beelden/richting1-desktop.jpg) | ![Richting 2 op desktop](verslag-beelden/richting2-desktop.jpg) | ![Richting 3 op desktop](verslag-beelden/richting3-desktop.jpg) |
| ![Richting 1 op gsm](verslag-beelden/richting1-gsm.jpg) | ![Richting 2 op gsm](verslag-beelden/richting2-gsm.jpg) | ![Richting 3 op gsm](verslag-beelden/richting3-gsm.jpg) |

### Waarom richting 1

Ik koos richting 1, omdat ze het beste past bij wat mijn bezoeker moet kunnen: in een paar minuten zien wat ik kan.

In richting 1 speel je een kleine versie van MindRush, met vijf vragen over mij. MindRush is mijn sterkste project. Je ziet dus niet alleen een beeld van mijn werk, je probeert het zelf. In richting 2 en 3 kijk je naar mijn werk, maar je doet niets.

Richting 1 geeft ook elk project een eigen kleur. Zo houd je zeven projecten uit elkaar, ook als je snel scrolt. In richting 2 en 3 hebben alle projecten dezelfde kleur.

Het risico van richting 1 is dat ze te druk wordt voor een werkgever. Daarom is alleen het begin speels: het spel en de strook met tools. De projectpagina's zijn rustig, met witte kaarten en veel ruimte.

## 3. Welke keuzes maakte ik zelf?

De code liet ik schrijven door Claude Code, een AI. Na elke versie bekeek ik de site en zei ik wat weg of anders moest. Als ik iets twee keer moest zeggen, zette ik het als regel in `AGENTS.md`, zodat het niet opnieuw gebeurt.

### Geen foto in de hero

De AI zette mijn foto in een rondje boven mijn naam. Dat ziet eruit als een profiel op sociale media, niet als een portfolio. Er stond ook "Ik bepaal hoe de software in elkaar zit", maar dat klopt niet: in een team beslis ik dat niet alleen. De foto ging weg en de zin heb ik herschreven.

Zo zag het eruit:

![De hero met mijn foto](verslag-beelden/hero-voor.jpg)

Zo is het nu:

![De hero met mijn naam als titel](verslag-beelden/hero-na.jpg)

### Over mij

Eerst stond mijn foto los rechts, met daaronder een lijst van mijn rol in elk project. Die lijst heb ik weggehaald, want mijn rol staat al bij elk project. Bij Over mij hoort mijn foto wel, daar gaat het over mij als persoon.

Ik heb er ook een foto bij gezet van mij als kind op het tennisveld. Ik tennis al sinds ik klein ben, en een foto toont dat beter dan een zin.

Zo zag het eruit:

![Over mij met de lijst](verslag-beelden/over-mij-voor.jpg)

Zo is het nu:

![Over mij met de tennisfoto](verslag-beelden/over-mij-na.jpg)

### Een eigen pagina per project

Eerst stond alle uitleg van een project open op de startpagina. Daarna zette de AI het in een popup. In allebei stond alles samengeperst in een klein vak.

Nu toont de startpagina per project alleen een titel, een zin, de tools en een knop "Bekijk meer". Elk project heeft een eigen pagina in zijn eigen kleur. Daar is plaats voor foto's, een schema of een video.

Eerst stond alles open in het blok:

![Project open in het blok](verslag-beelden/project-voor-open.jpg)

Daarna in een popup:

![Project in een popup](verslag-beelden/project-voor-popup.jpg)

Nu een kort blok op de startpagina:

![Kort projectblok](verslag-beelden/project-na-blok.jpg)

Met een eigen pagina erachter:

![De projectpagina van MindRush](verslag-beelden/project-na-pagina.jpg)

### Een projectpagina begint met de opdracht

Een projectpagina begon met wat het project is. Je wist niet waarom het bestond, en dus ook niet wat ik er goed aan deed. Ernaast stond een kader met één grote zin, "Een quiz en een spel in één". Dat vulde ruimte zonder iets te tonen, en het zag er echt uit als AI.

Nu begint elke pagina met de opdracht: welk vak, welke stage of welke klant. Daarna het idee, en dan wat ik deed. Naast de tekst staat een echte foto, bij MindRush van onze presentatie in de klas. Bij het deurslot staat de demovideo nu meteen bovenaan.

Zo zag het eruit:

![Het idee met een kader](verslag-beelden/verhaal-voor.jpg)

Zo is het nu:

![Van opdracht tot idee, met een foto](verslag-beelden/verhaal-na.jpg)

### Rustiger

De AI zette een schuine gele sticker "Staat online" op de pagina, schuine kaders, een gele markeerstift achter elke titel, elk kaartje in een andere pastelkleur, en screenshots in een nagemaakt browservenster. Alles samen leek op een template en trok de aandacht weg van het werk.

Nu staat alles recht, zijn de kaarten wit en staat een screenshot gewoon in een rand. Alleen het spel en de strook met tools staan nog schuin.

Zo zag het eruit:

![De drukke versie](verslag-beelden/stijl-voor.jpg)

Zo is het nu:

![De rustige versie](verslag-beelden/stijl-na.jpg)

### Geen verzonnen tekst

Toen ik meer uitleg per project vroeg, schreef de AI dingen die ik nooit gezegd had: redenen, moeilijkheden en lessen die niet gebeurd zijn. Het schreef ook wat het programma doet alsof ik het doe, zoals "Elke frame controleer ik of de speler iets raakt".

Ik heb alles geschrapt wat niet klopte. Nu staat er alleen wat ik zelf aangaf of wat je op de beelden ziet. "Ik" staat alleen bij wat ik bouwde. Een werkgever kan me in een gesprek naar elke zin vragen, en dan moet ik er iets over kunnen vertellen.

Wat de AI schreef:

![De verzonnen tekst](verslag-beelden/tekst-voor.jpg)

Wat er nu staat:

![Wat ik deed, zoals het nu staat](verslag-beelden/tekst-na.jpg)

### Contact

Eerst stond er een heel grote titel "Laat iets weten.", een knop "Mail me", en knoppen voor GitHub en een cv die nergens naartoe gingen. Een knop die nergens naartoe gaat, is erger dan geen knop.

Nu staan mijn e-mailadres en LinkedIn er volledig, met een knop om meteen te mailen. Wie het adres wil overtypen, ziet het meteen. De titel heb ik in een paar stappen kleiner gemaakt.

Zo zag het eruit:

![Het oude contactblok](verslag-beelden/contact-voor.jpg)

Zo is het nu:

![Het contactblok van nu](verslag-beelden/contact-na.jpg)

### Kleinere dingen

De AI maakte van de titel een slogan: "Ik bouw spellen, platformen en een deur die luistert." Nu is mijn naam de titel, zodat je meteen ziet wiens site het is.

Het koos het lettertype Comic Neue, omdat MindRush voor kinderen is. Maar wie mijn site leest, is een recruiter. Ik koos Outfit en Work Sans.

Bij elk project stonden getekende icoontjes. Een tekening bewijst niets, dus er staan nu alleen echte foto's, screenshots, schema's en video's, en bij elk beeld staat wat het is.

## 4. Wat liep er mis, en hoe loste ik het op?

### Het e-mailadres op een kleine gsm

Op een gsm van 320 px brak mijn e-mailadres midden in het woord af, en lag er een groene bol over de LinkedIn-link. Nu staat het adres op gsm een maat kleiner, zodat het op één regel past, en de bol is daar weg.

Het "voor"-beeld heb ik nagemaakt: het is de pagina van nu, met de oplossing even uitgezet.

Met de fout:

![Contact op 320 px, met de fout](verslag-beelden/fout-contact-320-voor.jpg)

Opgelost:

![Contact op 320 px, opgelost](verslag-beelden/fout-contact-320-na.jpg)

### Twee lijsten die niet gelijk stonden

Op de pagina van The Digital Workshop staan twee lijsten naast elkaar: wat klaar is en wat ik nog moet doen. De kortere lijst zakte een stukje naar beneden, en dat zag eruit als een fout. Nu staan ze allebei bovenaan. Ook dit "voor"-beeld is nagemaakt.

Met de fout:

![De lijsten niet gelijk](verslag-beelden/fout-kolommen-voor.jpg)

Opgelost:

![De lijsten bovenaan](verslag-beelden/fout-kolommen-na.jpg)

### Te kleine links bij contact

Het e-mailadres en de LinkedIn-link waren maar 21 px hoog. Op een gsm tik je er makkelijk naast. Nu zijn ze minstens 44 px hoog.

### Nog een paar dingen

Op 320 px liep de tekst van MindRush buiten het blok, en de uitleg in het spel paste niet. De kolommen mogen nu smaller worden dan hun inhoud, en op een heel smalle gsm is de letter in het spel kleiner.

De foto bij Over mij wou niet hoger, omdat ze hoger was dan de tekst ernaast. Een negatieve marge bovenaan loste dat op.

## AI-tools die ik gebruikte

Claude Code, met het model Claude Opus 5.5. Daarmee liet ik de HTML, CSS en JavaScript schrijven.

Binnen Claude Code gebruikte ik twee skills. Met ui-ux-pro-max zocht ik de stijl, de kleuren en de lettertypes van de drie richtingen. Met ai-slop-filter las ik de teksten van de site en van dit verslag na, om zinnen te schrappen die als AI klonken.
