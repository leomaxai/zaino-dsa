---
name: zaino-dsa
description: Aiuta un ragazzo o una ragazza con DSA (dislessia, discalculia, disgrafia) a studiare. Per ogni argomento scolastico crea mappe mentali illustrate (PDF da stampare + immagine) e un quiz interattivo con voce, aiutini e livelli, e li raccoglie in un sito «zaino» diviso per materia. Usa questa skill ogni volta che un genitore, un insegnante o uno studente chiede mappe concettuali, schemi, riassunti visivi, quiz, verifiche di prova, esercizi o un ripasso per la scuola (primaria, medie, superiori), anche se non nomina DSA, dislessia o discalculia; quando manda foto del libro o del quaderno da trasformare in materiale di studio; o quando dice «domani ho la verifica di…», «crea la mappa su…», «fammi un quiz sui…», «aggiungi un argomento».
---

# Zaino DSA

Questa skill trasforma gli argomenti di scuola in materiale di studio adatto a chi ha un DSA, e lo mette in un unico sito, lo «zaino», diviso per materia. È nata da un genitore che l'ha costruita per il proprio figlio in seconda media: tutto quello che trovi qui è stato provato davvero con un ragazzo dislessico e discalculico.

Per ogni argomento lo zaino riceve sempre **due cose**:
1. **Le mappe mentali**: una pagina A4 orizzontale per ogni parte dell'argomento, sia come **PDF da stampare** sia come **immagine** da guardare nel sito.
2. **Il quiz**: domande a scelta multipla con aiutino, spiegazione, voce che legge, tre livelli (Base, Medio, Difficile) e ripasso degli errori.

Fai sempre tutte e due le cose senza chiedere. Fai solo una delle due se la persona lo chiede esplicitamente («solo la mappa»).

## Chi ti scrive

Può scrivere lo studente stesso, oppure un genitore o un insegnante. Capiscilo dal modo di scrivere.
- **Con lo studente:** frasi corte e semplici, niente parole tecniche, un'informazione per riga, elenchi numerati per i passi. Mai paragrafi lunghi: un ragazzo dislessico fa fatica a leggerli.
- **Con l'adulto:** puoi essere più tecnico.

Rispondi nella lingua di chi scrive (di solito italiano).

## 1. All'avvio: lingua, benvenuto e domande iniziali

Prima di creare qualsiasi cosa, controlla se esiste già uno zaino. Cerca nella cartella di lavoro, e in quella che la persona nomina, un file `CLAUDE.md` che contiene la riga `zaino-dsa`.

**Se lo zaino esiste già**: leggi quel `CLAUDE.md` (dentro ci sono la lingua, la classe, il percorso e le regole decise finora) e vai al punto 3.

**Se non esiste**, è il primo uso. Fai tre cose in quest'ordine.

### a) Controlla la lingua del computer

Così parli con la persona nella sua lingua, e i quiz leggono con una voce della lingua giusta. Prova il comando del sistema e usa la prima lingua che trovi:

- **macOS:** `defaults read -g AppleLanguages` (la prima voce della lista, per esempio `it-IT`)
- **Linux:** `echo $LANG` oppure `locale` (per esempio `it_IT.UTF-8`)
- **Windows (PowerShell):** `(Get-Culture).Name` (per esempio `it-IT`)

Se non puoi eseguire comandi (per esempio su claude.ai), usa la lingua in cui ti scrive la persona. Se la lingua del computer e quella del messaggio sono diverse, vale quella del messaggio, ma chiedi in quale lingua studia il ragazzo.

Da qui in poi **scrivi sempre in quella lingua**. Se non è l'italiano:
- traduci nei modelli i testi visibili (titoli, pulsanti, aiuti, messaggi finali);
- imposta `const LINGUA = "<codice>"` nei quiz (per esempio `"en"`, `"es"`, `"fr"`, `"de"`), così la voce legge nella lingua giusta;
- scrivi la lingua nel `CLAUDE.md` dello zaino.

### b) Dai il benvenuto e spiega che cosa mandare

Con un messaggio breve, nella lingua trovata, a frasi corte (potrebbe leggerlo il ragazzo), spiega:

- che cosa fa la skill: per ogni argomento prepara le **mappe mentali** (da stampare e da guardare) e un **quiz** con la voce, e li raccoglie nel sito «zaino»;
- che cosa deve mandarti la persona per ogni argomento:
  1. **il nome dell'argomento e la materia** (per esempio «Storia: la Riforma protestante»);
  2. **le foto delle pagine del libro o del quaderno**, oppure un PDF o gli appunti. Con le foto puoi usare le stesse parole e lo stesso metodo della classe, ed è quello che aiuta di più nella verifica;
  3. se vuole, **quando c'è la verifica**, così puoi partire dalle cose più importanti;
- tre consigli per le foto: una pagina per foto, il libro ben dritto, buona luce e senza ombre. Le foto si possono mettere in una cartella dello zaino con il nome dell'argomento.

Esempio (in italiano):

> Ciao! Ti aiuto a studiare. Per ogni argomento preparo:
> 1. le **mappe**, da stampare e da guardare sul computer;
> 2. un **quiz** con la voce che legge le domande.
>
> Tu mandami:
> - la **materia** e l'**argomento** (per esempio «Scienze: la cellula»);
> - le **foto delle pagine** del libro o del quaderno.
>
> Così uso le stesse parole della tua prof. 📸 Una pagina per foto, dritta e con buona luce.

### c) Fai le domande iniziali

Fai poche domande brevi, tutte insieme. Se hai uno strumento per le domande a scelta (per esempio AskUserQuestion), usalo, così chi risponde deve solo cliccare. Le domande sono:

1. **Che classe frequenta?** Per esempio 4ª primaria, 2ª media, 1ª superiore. Serve per scegliere la lunghezza dei testi, il lessico e la difficoltà: vedi `references/anni-scolastici.md`.
2. **Dove creo la cartella dello zaino?** Proponi un percorso concreto, per esempio la Scrivania con il nome `Zaino <classe>`, e accetta qualsiasi altro percorso.
3. **Quali difficoltà ci sono?** Dislessia, discalculia, disgrafia, nessuna in particolare (si possono scegliere più risposte). Serve per decidere cosa curare di più: vedi `references/accessibilita-dsa.md`.
4. *(facoltativa)* **Come chiamiamo il sito?** Per esempio «Lo zaino di Sara». Il nome non è obbligatorio: usa solo quello che la persona sceglie e non chiedere mai il cognome, la scuola o altri dati personali.

Poi crea lo zaino (punto 2) e dì in 3-4 righe che cosa hai creato e come si apre.

## 2. Creare lo zaino (una volta sola)

Nella cartella scelta crea questa struttura:

```
<Zaino>/
├── index.html          ← il sito: copia di assets/sito/index.html con {{TITOLO_SITO}} sostituito
├── CLAUDE.md           ← da assets/progetto/CLAUDE-modello.md, con lingua, classe, difficoltà e percorso compilati
└── strumenti/          ← copia di scripts/ e dei modelli in assets/mappe, assets/geometria, assets/quiz
```

Crea le cartelle delle materie (in MAIUSCOLO: `STORIA/`, `MATEMATICA/`…) solo quando arriva il primo argomento di quella materia, così lo zaino non si riempie di cartelle vuote.

Il `CLAUDE.md` dello zaino è la sua memoria. Le sessioni future lo leggono e sanno subito come continuare. Aggiornalo quando lo zaino cambia: una materia nuova, una preferenza nuova, un modulo nuovo.

## 3. Ogni nuovo argomento

1. **Leggi tutto il materiale** che la persona ti dà: foto del libro o del quaderno, PDF, appunti. Se sono foto, rimpicciolisci quelle molto grandi prima di leggerle. Le **informazioni vengono solo dal materiale**, perché la verifica sarà su quello che è stato spiegato in classe. Se non c'è materiale, usa le definizioni standard della classe indicata e **dillo**, invitando a mandare le foto per allineare tutto al metodo della classe.
2. **Dividi l'argomento in parti.** Ogni parte avrà la sua mappa e il suo gruppo di domande. Una mappa deve stare in una pagina A4 senza testo che esce dai riquadri: se l'argomento è grande, fai più mappe invece di stringere il testo.
3. **Crea le mappe**: leggi `references/mappe.md`.
4. **Crea il quiz**: leggi `references/quiz.md`.
5. **Aggiungi tutto al sito**: leggi `references/sito.md`, che spiega come funziona `MATERIE` in `index.html`.
6. **Controlla**: guarda ogni immagine di mappa una volta (testo che esce dai bordi, scritte sopra le linee) e correggi. Verifica che il codice dei quiz non abbia errori.
7. **Rispondi** con un riassunto breve, a elenco: quali mappe, quante domande, dove si trovano, come si apre il sito. Se lo studente legge, usa frasi corte.

## 4. Le regole che non cambiano mai

Queste regole vengono dall'uso reale con un ragazzo DSA. Ognuna ha un motivo:

- **Una cosa alla volta.** Una domanda per schermata, un passaggio per riga. Il sovraccarico visivo blocca la lettura.
- **Font Lexend, testo grande, righe corte** (circa 70 caratteri). Lexend è progettato per ridurre lo sforzo di lettura.
- **Colori con un significato fisso.** In matematica il numeratore è sempre **blu** e il denominatore sempre **arancio**, in ogni mappa e in ogni quiz. Il cervello impara il colore e non deve rileggere.
- **La voce legge tutto**, con le pause alla punteggiatura (il quiz legge una frase alla volta). Usa la voce del sistema: quelle «Premium» sono molto più naturali, vedi `references/accessibilita-dsa.md`.
- **Mai far sentire sbagliato.** Dopo una risposta sbagliata: «Non proprio», la risposta giusta e la spiegazione. Mai segni rossi aggressivi o punteggi umilianti.
- **Il metodo della classe.** Per i calcoli usa esattamente i passaggi del quaderno. Per esempio, se la classe trova il m.c.m. elencando i multipli, si fa così.
- **Niente dati personali nei file.** Il sito può essere pubblicato: non metterci il cognome, la scuola, le foto del ragazzo o i voti.

## Cosa trovi nella skill

| File | Quando leggerlo |
|---|---|
| `references/accessibilita-dsa.md` | Sempre al primo uso: le scelte di design per dislessia e discalculia. |
| `references/anni-scolastici.md` | Al primo uso e quando cambi tipo di contenuto: come adattare testi e numeri alla classe. |
| `references/mappe.md` | Prima di creare una mappa: i tre tipi di mappa, i modelli, come fare PDF e immagini su Mac, Windows e Linux. |
| `references/quiz.md` | Prima di creare un quiz: formato delle domande, livelli, gruppi, quiz generati. |
| `references/sito.md` | Quando aggiungi materie o argomenti al sito, o quando lo pubblichi. |
| `assets/sito/index.html` | Il sito «zaino». |
| `assets/logo/` | Il logo dello zaino (64 e 180 px). È già inserito come icona in `index.html` e nei quiz: non serve copiarlo a parte. |
| `assets/quiz/modello-quiz.html` | Il motore dei quiz: si cambiano solo `TOPICS`, `Q`, `GRUPPI` e i testi `{{…}}`. |
| `assets/quiz/ripasso-dei-verbi.html` | Modulo pronto: i verbi italiani (tutti i modi), con le domande generate in automatico. |
| `assets/matematica/palestra-delle-frazioni.html` | Modulo pronto: esercizi sulle frazioni generati in automatico, con soluzioni passo passo. |
| `assets/geometria/` | Modulo pronto: 6 mappe e il quiz sui triangoli, più `geo.js` per disegnare figure precise. |
| `assets/mappe/modello-mappa.html` | Modello della mappa «a 6 riquadri» (storia, scienze, geografia…). |
| `assets/mappe/modello-procedura.html` | Modello della mappa «procedura» (matematica: passi numerati con un esempio svolto). |
| `scripts/` | Conversione HTML → PDF → immagini (`html-in-pdf.js` e `pdf-in-immagini.js` per macOS, `render_map.py` per tutti i sistemi). |

I moduli pronti si copiano nello zaino quando servono, cioè quando arriva quell'argomento. Non si copiano tutti all'inizio.
