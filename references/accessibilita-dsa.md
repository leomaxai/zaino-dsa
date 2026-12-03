# Accessibilità per DSA: le scelte e i motivi

Queste scelte sono state provate con un ragazzo di seconda media con dislessia e discalculia. Applicale in ogni pagina: sito, quiz e mappe.

## Leggere (dislessia)

- **Font Lexend** (Google Fonts), con un'alternativa (Verdana o Arial). Nelle mappe da stampare usa Verdana/DejaVu Sans, perché il PDF viene creato senza internet.
- **Testo grande:** almeno 18-20 px nel sito e nei quiz, 14-15 px nelle mappe A4. Nei quiz ci sono i pulsanti **A− / A+**.
- **Righe corte**, intorno ai 70 caratteri, e frasi brevi. Meglio due frasi corte di una lunga.
- **Spaziatura generosa:** interlinea 1.5-1.6 e un po' di spazio tra le lettere.
- **Niente corsivo** e niente testo tutto in maiuscolo per frasi lunghe (vanno bene i titoli corti).
- **Parole chiave in grassetto**, mai sottolineate.
- **Una cosa alla volta:** una domanda per schermata e un passaggio per riga.

## Ascoltare

- **La voce del sistema** (Web Speech API). Scegli prima la voce predefinita del computer, poi le voci con «Premium», «Migliorata» o «Enhanced» nel nome, ed evita le voci «Compact», «Grandma» e simili. Il quiz ha un menu **Voce** e ricorda la scelta.
- **Pause alla punteggiatura:** il quiz manda alla voce una frase alla volta. La voce si ferma un attimo alle virgole e di più ai punti. Senza le pause, molte voci corrono e il testo diventa difficile da seguire.
- Le risposte si leggono come «Risposta A. …», con una pausa tra una risposta e l'altra.
- **Per avere una voce più bella** (consiglio da dare al genitore): su Mac vai in Impostazioni di Sistema → Accessibilità → Contenuto letto ad alta voce → Voce di sistema → «i» → Italiano → scarica una voce Premium (per esempio Federica o Emma). Su iPad vai in Impostazioni → Accessibilità → Contenuto letto ad alta voce → Voci. Poi riapri il browser.
- La voce della chat di Claude **non si può** usare dentro una pagina web. Se te lo chiedono, dillo con chiarezza.

## Contare (discalculia)

- **Colori fissi:** numeratore **blu** (#2456D3) e denominatore **arancio** (#C2410C) ovunque. Nelle procedure aggiungi un terzo colore fisso per il «passaggio chiave» (per esempio verde per il m.c.m. o per la semplificazione in croce).
- **Passi numerati e corti:** 1, 2, 3, 4, con un esempio svolto dove si vede ogni passaggio.
- **Numeri piccoli** nei livelli facili. I conti a mente nelle domande vanno sempre spiegati nella spiegazione (50 + 70 = 120; 180 − 120 = 60).
- **Prima il concreto:** «facciamo finta che il libro abbia 35 pagine» aiuta più della regola astratta. Poi si mostra anche il metodo del quaderno.
- **Disegni veri:** barre per le frazioni e figure di geometria calcolate in modo preciso (vedi `assets/geometria/geo.js`).

## Emozioni

- Dopo un errore scrivi «Non proprio», mostra la risposta giusta e spiega perché. Non usare mai parole come «sbagliato!» o segni rossi grandi.
- Alla fine metti le stelle e un messaggio incoraggiante, e offri **«Ripassa gli errori»**.
- I record sono personali, separati per livello. Non c'è nessuna classifica.

## Schermo

- Chiedi (o deduci) se lo studente usa il **computer** o il **tablet**. Per il computer usa pagine larghe (fino a 1100-1200 px) ma righe di testo corte. Le pagine devono comunque funzionare anche su uno schermo stretto.
- **Tema chiaro e scuro:** i colori sono variabili CSS, ridefinite in `prefers-color-scheme: dark`.
- Pulsanti grandi (almeno 44 px) e un contorno ben visibile quando il pulsante ha il focus.
