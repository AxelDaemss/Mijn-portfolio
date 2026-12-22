# Ontwerpverslag: mijn portfolio

Axel Daems, Digital Innovation, Thomas More Geel
UI/UX, individuele opdracht. Ik bouwde de site met HTML, CSS en JavaScript.

## 1. Voor wie is de site, en wat moet die bezoeker kunnen doen?

Ik maak deze site voor werkgevers, recruiters en stagebegeleiders in webontwikkeling. Met de site wil ik een stage of een job vinden. Zij krijgen de link via een mail of mijn cv en hebben maar enkele minuten om de site te bekijken.

In die tijd moeten ze drie dingen kunnen: zien wie ik ben en wat ik studeer, een project openen en mijn persoonlijke bijdrage onderscheiden van die van de rest van het team, en zonder zoeken contact opnemen.

Daarom staat mijn naam als titel op de site, toon ik alleen echte projecten met echte beelden en zijn de contactgegevens onderaan elke pagina en in het menu te vinden.

## 2. Welke richtingen verkende ik, en waarom koos ik deze?

### Ronde 1: vier ideeën

Mijn eerste ronde leverde niet het gewenste resultaat op. Ik liet vier ideeën uitwerken: een site die zichzelf uitlegt, een telefoon waar je doorheen tikt, een lijst die je filtert en een logboek. Omdat ik nog geen inhoud had gegeven, stond overal "invullen". Het resultaat bestond daardoor uit wireframes.

| A: een site die zichzelf uitlegt                   | B: een telefoon waar je doorheen tikt             |
| -------------------------------------------------- | ------------------------------------------------- |
| ![Idee A](verslag-beelden/ronde1-a-blauwdruk.jpg)  | ![Idee B](verslag-beelden/ronde1-b-prototype.jpg) |
| **C: een lijst die je filtert**                    | **D: een logboek**                                |
| ![Idee C](verslag-beelden/ronde1-c-inventaris.jpg) | ![Idee D](verslag-beelden/ronde1-d-logboek.jpg)   |

### Ronde 2: drie richtingen

Ik begon opnieuw, dit keer met de inhoud: mijn projecten, mijn bijdrage aan elk project en mijn eigen screenshots. Die informatie schreef ik in `content.md`. Daarin staat welke secties de site heeft, in welke volgorde en waarom. Mijn werk komt bijvoorbeeld voor Over mij, omdat een werkgever eerst wil zien wat ik kan en daarna wie ik ben.

Met die inhoud zocht ik drie richtingen met de skill ui-ux-pro-max. Ze hebben dezelfde inhoud en indeling en verschillen alleen in stijl. Daardoor kan ik ze eerlijk vergelijken.

- Richting 1 is kleurrijk en speels. Elk project heeft een eigen felle kleur, en in de hero speel je een mini-versie van MindRush.
- Richting 2 is strak en wit, met één blauwe kleur. In de hero klik je met knoppen door screenshots van mijn projecten.
- Richting 3 is donker, met één amberkleur. In de hero staat een collage van drie projectbeelden.

| Richting 1: kleurrijk en speels | Richting 2: strak en modern | Richting 3: donker |
|---|---|---|
| ![Richting 1 op desktop](verslag-beelden/richting1-desktop.jpg) | ![Richting 2 op desktop](verslag-beelden/richting2-desktop.jpg) | ![Richting 3 op desktop](verslag-beelden/richting3-desktop.jpg) |
| ![Richting 1 op gsm](verslag-beelden/richting1-gsm.jpg) | ![Richting 2 op gsm](verslag-beelden/richting2-gsm.jpg) | ![Richting 3 op gsm](verslag-beelden/richting3-gsm.jpg) |

### Waarom richting 1

Ik koos richting 1 omdat die het beste aansluit bij wat de bezoeker moet kunnen: in enkele minuten zien wat ik kan.

In richting 1 speel je een kleine versie van MindRush met vijf vragen over mij. MindRush is mijn sterkste project. De bezoeker ziet daardoor niet alleen een beeld van mijn werk, maar probeert het ook zelf. In richting 2 en 3 bekijkt de bezoeker mijn werk zonder zelf iets te doen.

In richting 1 heeft elk project ook een eigen kleur. Daardoor zijn de zeven projecten van elkaar te onderscheiden, ook bij het snel scrollen. In richting 2 en 3 hebben alle projecten dezelfde kleur.

Het risico van richting 1 is dat ze te druk wordt voor een werkgever. Daarom is alleen het begin speels: het spel en de strook met tools. De projectpagina's zijn rustig opgebouwd, met witte kaarten en veel ruimte.

## 3. Welke keuzes maakte ik zelf?

Ik liet de code schrijven door Claude Code, een AI-tool. Na elke versie beoordeelde ik de site en gaf ik aan wat weg moest of moest veranderen. Als ik iets twee keer moest aangeven, nam ik het op als regel in `AGENTS.md` om herhaling te voorkomen.

### Geen foto in de hero

De AI plaatste mijn foto in een cirkel boven mijn naam. Dat leek meer op een profiel op sociale media dan op een portfolio. Ook stond er "Ik bepaal hoe de software in elkaar zit". Dat klopt niet, omdat ik daar in een team niet alleen over beslis. Ik verwijderde de foto en herschreef de zin.

Zo zag het eruit:

![De hero met mijn foto](verslag-beelden/hero-voor.jpg)

Zo is het nu:

![De hero met mijn naam als titel](verslag-beelden/hero-na.jpg)

### Over mij

Eerst stond mijn foto rechts, met daaronder een lijst van mijn rol in elk project. Ik verwijderde die lijst omdat mijn rol al bij elk project staat. De foto past wel bij Over mij, omdat die sectie over mij als persoon gaat.

Ik voegde ook een foto toe van mezelf als kind op het tennisveld. Ik tennis al sinds ik klein ben. De foto laat dat beter zien dan een zin.

Zo zag het eruit:

![Over mij met de lijst](verslag-beelden/over-mij-voor.jpg)

Zo is het nu:

![Over mij met de tennisfoto](verslag-beelden/over-mij-na.jpg)

### Een eigen pagina per project

Aanvankelijk stond alle uitleg over een project open op de startpagina. Daarna plaatste de AI die in een popup. In beide versies stond de inhoud samengeperst in een klein vak.

Nu toont de startpagina per project alleen een titel, een zin, de tools en een knop "Bekijk meer". Elk project heeft een eigen pagina in de kleur van het project. Daar is ruimte voor foto's, een schema of een video.

Eerst stond alles open in het blok:

![Project open in het blok](verslag-beelden/project-voor-open.jpg)

Daarna in een popup:

![Project in een popup](verslag-beelden/project-voor-popup.jpg)

Nu een kort blok op de startpagina:

![Kort projectblok](verslag-beelden/project-na-blok.jpg)

Met een eigen pagina erachter:

![De projectpagina van MindRush](verslag-beelden/project-na-pagina.jpg)

### Een projectpagina begint met de opdracht

Een projectpagina begon met een uitleg van wat het project is. De bezoeker wist daardoor niet waarom het bestond en kon mijn bijdrage moeilijk beoordelen. Ernaast stond een kader met één grote zin: "Een quiz en een spel in één". Dat vulde ruimte zonder iets te tonen en gaf de pagina een typische AI-uitstraling.

Nu begint elke pagina met de opdracht: het vak, de stage of de klant. Daarna volgen het idee en mijn bijdrage. Naast de tekst staat een echte foto; bij MindRush is dat een foto van onze presentatie in de klas. Bij het deurslot staat de demovideo bovenaan.

Zo zag het eruit:

![Het idee met een kader](verslag-beelden/verhaal-voor.jpg)

Zo is het nu:

![Van opdracht tot idee, met een foto](verslag-beelden/verhaal-na.jpg)

### Rustiger

De AI plaatste een schuine gele sticker met "Staat online", schuine kaders en een gele markering achter elke titel. Ook kreeg elke kaart een andere pastelkleur en stonden screenshots in een nagemaakt browservenster. Samen leek dit op een template en leidde het de aandacht af van het werk.

Nu staat alles recht, zijn de kaarten wit en staat een screenshot gewoon in een rand. Alleen het spel en de strook met tools staan nog schuin.

Zo zag het eruit:

![De drukke versie](verslag-beelden/stijl-voor.jpg)

Zo is het nu:

![De rustige versie](verslag-beelden/stijl-na.jpg)

### Geen verzonnen tekst

Toen ik meer uitleg per project vroeg, schreef de AI zaken die ik nooit had vermeld: redenen, moeilijkheden en lessen die niet overeenkwamen met wat er was gebeurd. Ook beschreef de AI wat het programma doet alsof ik dat zelf doe, zoals in "Elke frame controleer ik of de speler iets raakt".

Ik schrapte alles wat niet klopte. Nu staat er alleen wat ik zelf aangaf of wat op de beelden te zien is. "Ik" gebruik ik alleen voor wat ik zelf bouwde. Een werkgever moet me in een gesprek naar elke zin kunnen vragen, zodat ik die kan toelichten.

Wat de AI schreef:

![De verzonnen tekst](verslag-beelden/tekst-voor.jpg)

Wat er nu staat:

![Wat ik deed, zoals het nu staat](verslag-beelden/tekst-na.jpg)

### Contact

Eerst stond er een grote titel, "Laat iets weten.", een knop "Mail me" en knoppen voor GitHub en een cv die nergens naartoe leidden. Een knop zonder bestemming is minder bruikbaar dan geen knop.

Nu staan mijn e-mailadres en LinkedIn-adres volledig vermeld, met een knop om meteen te mailen. Wie het adres wil overtypen, kan het direct zien. Ik maakte de titel in enkele stappen kleiner.

Zo zag het eruit:

![Het oude contactblok](verslag-beelden/contact-voor.jpg)

Zo is het nu:

![Het contactblok van nu](verslag-beelden/contact-na.jpg)

### Kleinere dingen

De AI maakte van de titel een slogan: "Ik bouw spellen, platformen en een deur die luistert." Nu staat mijn naam als titel, zodat direct duidelijk is van wie de site is.

De AI koos het lettertype Comic Neue omdat MindRush voor kinderen is. De site richt zich echter op recruiters. Daarom koos ik Outfit en Work Sans.

Bij elk project stonden getekende icoontjes. Omdat een tekening geen bewijs van het werk is, gebruik ik nu alleen echte foto's, screenshots, schema's en video's. Bij elk beeld staat wat het is.

## 4. Wat liep er mis, en hoe loste ik het op?

### Het e-mailadres op een kleine gsm

Op een gsm van 320 px brak mijn e-mailadres midden in het woord af en lag een groene bol over de LinkedIn-link. Het adres staat op gsm nu een maat kleiner, zodat het op één regel past. De bol is daar verwijderd.

Het "voor"-beeld heb ik nagemaakt: het is de pagina van nu, met de oplossing even uitgezet.

Met de fout:

![Contact op 320 px, met de fout](verslag-beelden/fout-contact-320-voor.jpg)

Opgelost:

![Contact op 320 px, opgelost](verslag-beelden/fout-contact-320-na.jpg)

### Twee lijsten die niet gelijk stonden

Op de pagina van The Digital Workshop staan twee lijsten naast elkaar: wat klaar is en wat ik nog moet doen. De kortere lijst stond iets lager, wat eruitzag als een fout. Nu beginnen beide lijsten bovenaan. Ook dit "voor"-beeld is nagemaakt.

Met de fout:

![De lijsten niet gelijk](verslag-beelden/fout-kolommen-voor.jpg)

Opgelost:

![De lijsten bovenaan](verslag-beelden/fout-kolommen-na.jpg)

### Te kleine links bij contact

Het e-mailadres en de LinkedIn-link waren slechts 21 px hoog. Daardoor kon je er op een gsm gemakkelijk naast tikken. Nu zijn ze minstens 44 px hoog.

### Nog een paar dingen

Op 320 px liep de tekst van MindRush buiten het blok en paste de uitleg in het spel niet. De kolommen mogen nu smaller worden dan hun inhoud. Op een zeer smalle gsm is de tekst in het spel kleiner.

De foto bij Over mij kon niet hoger staan omdat ze hoger was dan de tekst ernaast. Een negatieve bovenmarge loste dat op.

## AI-tools die ik gebruikte

Ik gebruikte Claude Code met het model Claude Opus 5.5 om de HTML, CSS en JavaScript te laten schrijven.

Binnen Claude Code gebruikte ik twee skills. Met ui-ux-pro-max zocht ik de stijl, kleuren en lettertypes voor de drie richtingen. Met ai-slop-filter controleerde ik de teksten van de site en dit verslag om zinnen te schrappen die als AI klonken.
