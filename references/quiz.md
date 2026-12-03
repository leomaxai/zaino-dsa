# I quiz

Tutti i quiz usano lo stesso motore: `assets/quiz/modello-quiz.html`. È un solo file HTML, senza librerie (serve solo il font Lexend da Google Fonts).

## Che cosa ha già il motore

- Una domanda alla volta, con 2 o 3 risposte mescolate.
- Pulsante **🔊 Ascolta**, modalità **«Leggi da solo»** e menu **Voce** (sceglie la voce migliore e ricorda la scelta).
- **💡 Aiutino** e **spiegazione** dopo ogni risposta, anche quando la risposta è giusta.
- **Livelli:** Base (2 risposte + aiutino), Medio (3 risposte + aiutino), Difficile (3 risposte, niente aiutino, le risposte compaiono solo dopo «Mostra le risposte»: prima si pensa, poi si sceglie).
- **A− / A+** per la grandezza del testo; tema chiaro e scuro.
- **Ripassa gli errori** alla fine; record separati per argomento e livello.
- Il link «← Tutte le materie» per tornare al sito.

## Come si crea un quiz

1. Copia il modello in `<MATERIA>/Ripasso di <materia>.html`. Usa **un file per materia**: gli argomenti nuovi della stessa materia si aggiungono allo stesso file come nuovi gruppi.
2. Sostituisci `{{TITOLO_QUIZ}}` (per esempio «Ripasso di storia») e `{{ARGOMENTI}}`.
3. Riscrivi `TOPICS`, `GRUPPI` e `Q`. Il motore non va toccato.

```js
const TOPICS = [
 {id:"colombo", g:"esplorazioni", name:"Colombo attraversa l'Atlantico", sub:"Mappa 1", emo:"⛵", c:"#E0A400"},
 {id:"tutto", name:"Tutto mischiato", sub:"12 domande a sorpresa", emo:"🎲", c:"#2A7F9E"}   // lascialo sempre per ultimo
];
// [domanda, risposta giusta, sbagliata, sbagliata, aiutino, spiegazione]
const Q = {
 colombo:[
  ["Da quale porto partì Colombo il 3 agosto 1492?","Palos","Lisbona","Genova","È un porto della Spagna.","Colombo salpò da Palos, in Spagna."]
 ]
};
const GRUPPI = { esplorazioni:"Le grandi esplorazioni" };
```

- **`g` (gruppo)** = l'argomento come compare nel sito. Il sito apre `Ripasso di storia.html#esplorazioni` e il quiz mostra solo gli argomenti di quel gruppo, anche in «Tutto mischiato». Senza i gruppi, ogni pulsante del sito aprirebbe tutto il quiz della materia.
- Un `TOPIC` per **mappa** (oppure per parte della mappa), con `sub:"Mappa 2"`. Così, quando sbaglia, lo studente sa dove ripassare.

## Come scrivere buone domande

- **Le informazioni vengono solo dal materiale** (libro, quaderno, mappe). La verifica sarà su quello.
- La **domanda è corta**, una frase. Le **risposte sono corte** e simili per lunghezza: quella giusta non deve essere riconoscibile perché è la più lunga.
- Le **risposte sbagliate** sono plausibili: errori tipici, date vicine, termini che si confondono. Mai risposte assurde o che prendono in giro.
- L'**aiutino** guida senza dare la risposta. Per esempio: «È il paese della città di Lisbona», «Guarda il riquadro 3 della mappa».
- La **spiegazione** ripete la risposta giusta in una frase completa, da ricordare. Se c'è un conto, mostra tutti i passaggi.
- Le domande non devono avere due risposte giuste. Controlla che le due sbagliate siano **davvero** sbagliate.
- Usa la classe per regolare il numero e la difficoltà delle domande (`anni-scolastici.md`).

## Quiz generati (quando le domande sono «infinite»)

Per regole meccaniche, come coniugare i verbi, i calcoli con le frazioni o le tabelline, conviene **generare** le domande da tabelle o da numeri casuali, invece di scriverle a mano. Ci sono due esempi pronti:

- `assets/quiz/ripasso-dei-verbi.html`: tabelle `VERBI` e `TEMPI` (anche i tempi composti, fatti con ausiliare + participio), `SIMILI` (i tempi che si confondono, usati come risposte sbagliate «furbe»), un filtro «Quale modo?» e 12 domande a caso per giro. Funziona con qualsiasi verbo: basta aggiungere le sue tabelle.
- `assets/matematica/palestra-delle-frazioni.html`: esercizi generati con soluzione passo passo, numeratore blu e denominatore arancio, tre livelli.

Questi moduli si copiano nello zaino così come sono, quando arriva l'argomento. Se la classe usa verbi modello diversi (per esempio *parlare, credere, dormire*), cambia le tabelle in `VERBI`.

## Controllo finale (sempre)

1. **Sintassi:** estrai lo script e controllalo (per esempio con `node --check`, o con `new Function(script)` in JavaScriptCore su Mac).
2. **Dati:** ogni domanda ha 6 elementi, nessuno vuoto, e le 3 risposte sono diverse tra loro.
3. Se puoi, apri il quiz e prova un argomento a ogni livello.
