// "Hva er nytt" in demo mode (tap the version stamp). Newest first.
// Written for LFB, so Norwegian only and not part of the translation sheet.
// Add an entry and bump "version" in package.json for each demo you send.
export const CHANGELOG = [
  {
    version: '0.5.1',
    date: '14.12.2026',
    items: [
      'Engelsk: byråets andre versjon er lagt inn (13 rettelser, blant annet «for one hour», «restlessness» og «is required to» om representanten). Tre påstander og «device» venter fortsatt på svar fra byrået.',
    ],
  },
  {
    version: '0.5.0',
    date: '08.12.2026',
    items: [
      'Engelsk fra oversettelsesbyrået er lagt inn (foreløpig versjon). Engelsk kan velges i demo-modus. Vi har sendt 9 kommentarer tilbake til byrået, blant annet om tre påstander som er oversatt som spørsmål.',
    ],
  },
  {
    version: '0.4.7',
    date: '25.11.2026',
    items: [
      'LFBs endelige tekster i «Om appen» og i «Hvordan klage» (UDI). Ingen PLACEHOLDER-tekster igjen på norsk.',
    ],
  },
  {
    version: '0.4.6',
    date: '24.11.2026',
    items: [
      'LFBs nye tekst om tiltaksplanen på «Du har rett til»-skjermen i Rettighetene dine på mottaket.',
      'Alle punkter i sammendragene og på «Du har rett til»-skjermene slutter nå med punktum (26 punkter).',
    ],
  },
  {
    version: '0.4.5',
    date: '24.11.2026',
    items: [
      'Nye norske tekster fra LFB: «tiltaksplan» i stedet for «omsorgsplan» i Rettighetene dine på mottaket, og ny tekst om oppfølging i sammendraget (LFB skal skrive den om). Arabisk er ikke oppdatert for disse ennå.',
      'Påstanden «Hvis en aktivitet koster penger, kan jeg ikke være med» er tatt ut, etter LFBs ønske.',
      'Linjeskift som skrives i arket, vises nå som linjeskift i sammendragene.',
    ],
  },
  {
    version: '0.4.4',
    date: '20.11.2026',
    items: [
      'Etter tilbakemelding fra Mari (mottak): UDI bestemmer hvor mye penger du får, mottaket betaler ut. Videregående skole forutsetter fullført grunnskole, ellers annen opplæring. Fritid: mottaket skal legge til rette, men du har ikke krav på en bestemt aktivitet. «Hvordan klage»: du kan også si fra til UDI. Alt til godkjenning i arket, arabisk oppdatert.',
    ],
  },
  {
    version: '0.4.3',
    date: '19.11.2026',
    items: [
      'Facebook-siden til LFB er lagt inn i «Om appen». Lenkene godtar nå både «@navn» og hele adresser som «facebook.com/navn».',
      'Trygghet: TOLK-teksten står også i sammendraget, under Alarmtelefonen. Arabisk er oppdatert.',
    ],
  },
  {
    version: '0.4.2',
    date: '19.11.2026',
    items: [
      'LFBs nye tekster fra arket er med: «Hvem er vi?», hvem som driver mottakene (private selskaper, kommuner eller ideelle organisasjoner), asylintervjuet «når det er avtalt med UDI», hva representanten gjør, psykolog for tunge tanker, og «stress, uro og tunge tanker» i stedet for angst og depresjon. Arabisk er oppdatert.',
      'Familiekortet er tatt ut av appen, etter råd fra Vergeforeningen via LFB: i «Hvem ville du snakket med først?», «Hvem kan hjelpe meg?», historiene og øvelsen. I øvelsen er det erstattet med Ansatte på mottaket og Venner.',
      '«Om appen»: nettside, e-post, Instagram og Facebook (i stedet for TikTok) ligger nå i tekstarket, så LFB kan endre dem selv. En lenke med tomt felt vises ikke. «Takk til» er fjernet.',
      'To små språklige rettelser i arket, med kommentar (til godkjenning): psykolog-setningen i Kropp og hode, og representanten i Elias-historien.',
    ],
  },
  {
    version: '0.4.1',
    date: '10.11.2026',
    items: [
      'Introen har en ny side etter «Hvem er vi?»: «Hvem har ansvar for deg?», med tegningen fra lysark 8 (UDI, mottaket, Bufdir, barnevernet og LFB) og LFBs tekst under. Tegningen er laget med tekst, så den kan oversettes. Overskriften er et forslag (til godkjenning).',
      '«Hvis jeg klager på representanten min, kan det skade asylsaken min.» har fått «Vis til en ansatt», som de andre (ny tekst i arket, til godkjenning).',
      'LFBs svar på «Kan jeg dra fra mottaket når jeg vil?» (permisjon, meldt savnet) er med, og «institusjon eller fosterhjem» i Barnevernet. Arabisk er oppdatert.',
    ],
  },
  {
    version: '0.4.0',
    date: '09.11.2026',
    items: [
      'Opplesningen stopper når du går til en annen side.',
      '«Trenger du hjelp?»: pilene er byttet ut med knapper: «Ring 116 111», «Ring 113», «Ring 112» og «Send e-post». Numrene står fortsatt synlig. Under Alarmtelefonen står det at du kan si «TOLK» og få tolk.',
      'Tilbake-knappen på Android og i nettleseren går ett steg tilbake i appen i stedet for å lukke den.',
      'Introfilmen går ikke videre av seg selv. Den har knappene Tilbake og Neste.',
      'Prikkene øverst i hvert tema kan trykkes på for å hoppe til et steg.',
      '«Vet ikke» på «Stemmer dette for deg?» gir en egen tekst å vise til en ansatt (7 nye tekster i arket, til godkjenning).',
      'Appen glemmer språket og temaene du har gjort ferdig etter en time uten bruk, så neste person på et delt nettbrett starter på nytt. Tekstene om personvern er oppdatert (til godkjenning).',
      'Bildene lastes raskere: de store tegningene er gjort om til WebP (fra 1,1 MB til 0,2 MB).',
      'Sikkerhet: appen har nå en Content Security Policy, og en fil med sikkerhetsoverskrifter til en senere vertstjeneste.',
      'Appen kan legges på hjemskjermen med LFB-logoen, og virker uten nett etter første besøk. Nye versjoner kommer av seg selv.',
    ],
  },
  {
    version: '0.3.8',
    date: '09.11.2026',
    items: [
      'Tekstene LFB har endret i arket er med, blant annet «omsorgsplan», «Ja/Nei» på påstandene, «Lyd» i stedet for «Opplesning», gratis helsehjelp under 18 år og ettervern til 25 år i Barnevernet. Arabisk er oppdatert.',
      'To små rettelser i arket, med kommentar: «Omsorgsplanen» med stor forbokstav, og «ha det sånn» i introfilmen.',
      'Demo-innstillingene har ikke lenger egne brytere for de fem temaene som kom fra rettighetsdokumentene. De er nå en vanlig del av appen.',
    ],
  },
  {
    version: '0.3.7',
    date: '04.11.2026',
    items: [
      '«Kan jeg dra fra mottaket når jeg vil?» og «Kan jeg kreve å bli kjørt med bil dit jeg vil?» er flyttet fra Trygghet til Rettighetene dine på mottaket, rett etter «Har de ansatte lov til å holde meg fast?».',
      'Introen sier nå at appen er for deg mellom 15 og 18 år som bor på mottak (LFBs tekst). Arabisk er oppdatert.',
    ],
  },
  {
    version: '0.3.6',
    date: '30.10.2026',
    items: [
      'Følelseskortene viser også navnet som hvit tekst på et mørkt panel, nederst over det malte ordet, på alle språk.',
    ],
  },
  {
    version: '0.3.5',
    date: '30.10.2026',
    items: [
      'Aktørkortene viser navnet som hvit tekst på et mørkt panel over det malte navnet, på alle språk. Teksten er den samme som tittelen på baksiden av kortet, så den oversettes bare én gang. Dette viser hvordan kortene blir når illustratøren har laget dem uten skrift.',
    ],
  },
  {
    version: '0.3.4',
    date: '30.10.2026',
    items: [
      'Hva liker du å gjøre?: ny aktivitet «Håndarbeid og kreativitet», med egen tekst i «Veien videre» og på kortet til en ansatt. Bildet er en PLACEHOLDER til illustratøren har tegnet det.',
    ],
  },
  {
    version: '0.3.3',
    date: '29.10.2026',
    items: [
      '«Trenger du hjelp?»: «Å be om hjelp påvirker ikke asylsaken din» står nå øverst i en tydelig grønn boks. Hvert valg har et lite bilde, valgene du kan ringe eller sende e-post til har en pil, og «Hvis det haster» er rosa.',
      'Aktørkortene og følelseskortene viser navnet som tekst under bildet på andre språk enn norsk, siden navnet på kortene er malt på norsk. Navnene leses også opp. Når Ina har laget kort uten skrift, vises navnet på alle språk.',
    ],
  },
  {
    version: '0.3.2',
    date: '29.10.2026',
    items: [
      'Tekstene LFB har endret i arket er med: LFB som demokratisk medlemsorganisasjon (introen), representanten skal også passe på at du får den hjelpen du har krav på, «Du har rett til en fritidsaktivitet», og aktiviteten «Friluftsliv/ være ute».',
      'Kortet til en ansatt for friluftsliv er rettet («Jeg har lyst til å drive mer med friluftsliv»), og «Veien videre» for friluftsliv nevner ikke lenger skatepark.',
      'Arabisk er oppdatert for alle tekstene over, og «avhør» er byttet med «asylintervju» i Elias-historien.',
    ],
  },
  {
    version: '0.3.1',
    date: '29.10.2026',
    items: [
      '«Trenger du hjelp?»: nytt valg under de ansatte, «Representanten din: Ring eller send sms til representanten din».',
      'Hva liker du å gjøre?: påstanden om at aktiviteter koster penger kommer nå rett etter introen. Steget «Snakk med en ansatt» og «Du har rett til» på slutten er fjernet, så temaet slutter med «Veien videre».',
      'Kropp og hode: teksten etter «Hvem kan Hamlin/Elias snakke med?» handler nå om hovedpersonen i historien, ikke om deg.',
      'Trygghet: ny side «Kan jeg kreve å bli kjørt med bil dit jeg vil?».',
      'Barnevernet: ny side «Hvis jeg kontakter barnevernet – hva skjer da?».',
    ],
  },
  {
    version: '0.3.0',
    date: '22.10.2026',
    items: [
      'Rettighetskortene er fjernet: ingen kort etter hvert tema, ingen «Mine rettighetskort» på oversikten og ingen kort på avslutningen. Hvert tema slutter med «Du har rett til»-skjermen, og «Til oversikten» tar deg tilbake. Temaet er fortsatt merket «Ferdig».',
      '«Hvem kan hjelpe?» er nå en øvelse, ikke et spill: «Øv på: Hvem kan hjelpe?», «Avslutt øvelsen», og ingen «Bra jobbet!» eller «Spill igjen».',
      'Øvelsen slutter med «Vil du lære mer?» og en tydelig knapp, «Se alle kortene», som åpner «Hvem kan hjelpe meg?».',
    ],
  },
  {
    version: '0.2.9',
    date: '22.10.2026',
    items: [
      '«Hvem ville du snakket med først?»: trykk på et kort for å lese om personen (hvem de er, hva de kan hjelpe med og når du kan kontakte dem). I vinduet velger du med «Velg denne».',
      'Ny introtekst som forklarer at du kan trykke på kortene.',
    ],
  },
  {
    version: '0.2.8',
    date: '22.10.2026',
    items: [
      'Humørsjekken med værbilder er fjernet, både ved start og når du avslutter. Etter introen kommer du rett til oversikten, og avslutningen viser ikke lenger før- og etter-været.',
      'Ny rekkefølge på temaene: Representanten din, Rettighetene dine på mottaket, Penger og skole, Hva liker du å gjøre?, Kropp og hode, Trygghet, Barnevernet, Hvordan klage.',
    ],
  },
  {
    version: '0.2.7',
    date: '22.10.2026',
    items: [
      'Alle temaene slutter nå med en egen skjerm «Du har rett til» rett før rettighetskortet, med samme illustrasjon overalt (PLACEHOLDER til illustratøren har laget den).',
      'Der det passer står pliktene på samme skjerm: Trygghet («Dine plikter») og Rettighetene dine på mottaket («Dine plikter på mottaket»).',
      'Nye rettighetslister for Kropp og hode (blant annet gratis tannlege til 18 år og akutt hjelp), Hva liker du å gjøre?, Trygghet, Barnevernet, Penger og skole og Hvordan klage. Representanten bruker listen «Representanten skal».',
    ],
  },
  {
    version: '0.2.6',
    date: '22.10.2026',
    items: [
      'Rettighetene dine på mottaket: nytt steg om retten til å medvirke, og spørsmålet «Jeg får være med og bestemme i hverdagen min» med kort til en ansatt.',
      'Nytt steg «Du skal bli behandlet med respekt» (personlig integritet: kultur, språk og religion).',
      'Nytt steg «Har de ansatte lov til å holde meg fast?»: bare i en nødsituasjon.',
      'Kapittelet slutter med «Dine plikter på mottaket» etter rettighetene.',
    ],
  },
  {
    version: '0.2.5',
    date: '22.10.2026',
    items: [
      'Trygghet: ny påstand om at familien ikke har lov til å bestemme over venner og telefon (negativ sosial kontroll).',
      'Trygghet: nytt steg «Kroppen din er din» om at ingen har lov til å ta på deg eller presse deg til noe seksuelt, og at det aldri er din skyld.',
      '«Hvis noe skjer»: to nye punkter, politiet på 112 og anonym chat på 116111.no.',
      'Plikter: nytt steg «Kan jeg dra fra mottaket når jeg vil?» (PLACEHOLDER til LFB har skrevet svaret) og listen «Dine plikter».',
    ],
  },
  {
    version: '0.2.4',
    date: '22.10.2026',
    items: [
      'Aktiviteter: nytt valg «Vet ikke ennå» med spørsmålstegn, for deg som vil ha hjelp til å finne en aktivitet som passer.',
      'Aktiviteter: nytt steg før oppsummeringen med tekst om å snakke med en ansatt (PLACEHOLDER til Bente har skrevet teksten).',
      'Aktiviteter: oppsummeringen heter nå «Veien videre» og har en oppmuntrende setning for hver aktivitet du valgte, og en påminnelse om at ikke alle aktiviteter finnes alle steder, men at de ansatte kan hjelpe deg å finne ut hva som er mulig.',
      'Elias-historien: «avhøret» er endret til «asylintervjuet».',
    ],
  },
  {
    version: '0.2.3',
    date: '9.10.2026',
    items: [
      'Rettighetskort med en person på (representanten, legen og de ansatte på mottaket): «Snu kortet» viser baksiden med hvem de er, hva de kan hjelpe med og når du kan ta kontakt. Når du får kortet, i «Mine rettighetskort» og på avslutningen.',
    ],
  },
  {
    version: '0.2.2',
    date: '9.10.2026',
    items: [
      'Opplesning på all tekst: oversikten, «Hvem kan hjelpe meg?», rettighetskortene, avslutningen, spillet og Om appen har fått høyttalerknapp.',
      'Tilbakemeldingene som dukker opp etter at du har svart (for eksempel «Takk for at du delte»), kan også leses opp.',
      'Overskriftene over spørsmålene («Stemmer dette for deg?», «Dette har du rett på») leses opp sammen med spørsmålet.',
      'Språkskjermen: snakkebobla bytter språk også når «Reduser bevegelse» er slått på (vanlig på iPhone).',
      'Kortet «Vis til en ansatt» kan leses opp. Selve setningen til de ansatte leses bare opp når appen er på norsk.',
    ],
  },
  {
    version: '0.2.1',
    date: '9.10.2026',
    items: [
      'Spillet «Hvem kan hjelpe?»: «Avslutt spillet» øverst, og Tilbake-knapp på hver situasjon. Tilbake skjuler svaret så du kan endre valgene, eller går til forrige situasjon.',
      'Sluttskjermen i spillet har Tilbake, Spill igjen og Ferdig.',
      'Endringslogg i demoversjonen (denne).',
    ],
  },
  {
    version: '0.2.0',
    date: '9.10.2026',
    title: 'Etter LFBs tilbakemeldinger på første demo',
    items: [
      'Introfilm første gang appen åpnes: seks bilder fra storm til sol, kan hoppes over.',
      'Ingen datainnsamling: svarene lagres ikke og sendes ikke noe sted.',
      'Tydelig tilbakemelding på alle svar, også på «Visste du?»-spørsmålene.',
      '«Hvem kan hjelpe?» i kapittel 2: velg fritt og se hvordan hver person kan hjelpe.',
      'Spill: «Hvem kan hjelpe?» med seks situasjoner (fra galleriet og fra rettighetskortet i kapittel 2).',
      'Begge historiene kan leses, og figurene (søvn, kropp, sinn) vises én om gangen.',
      'Kapittel 3: Hva liker du å gjøre? Velg aktiviteter, og få et kort å vise til en ansatt.',
      'Baksidetekster på personkortene, fra LFBs kort.',
      'Arabisk som demo (utkast, ikke kontrollert), og LFBs egne tekster i historiene.',
      'Språkskjermen hilser på alle språkene, uten flagg.',
      'Ekstra kapitler som ikke er fra workshopen (trygghet, mottaket, barnevernet, penger og skole, klage). Kan slås av og på under ⚙.',
      'Opplesning med enhetens egen stemme (høyttalerknappen).',
      'Mer bevegelse og spillpreg på oversikten.',
      'Om appen-side og bunntekst «Utviklet av LFB».',
      'Alle tekster ligger i et oversettelsesark.',
    ],
  },
  {
    version: '0.1.0',
    date: '9.10.2026',
    title: 'Første prototype',
    items: [
      'Norsk, med de andre språkene som «kommer snart».',
      'Kapittel 1 (representanten) og kapittel 2 (kropp og sinn, én historie).',
      'Humørsjekk med værbilder, rettighetskort og «Trenger du hjelp?»-knappen.',
      'Tilbake-knapper, og svar kan endres.',
      'Demomodus med «Start på nytt».',
    ],
  },
]
