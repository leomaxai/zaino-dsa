# Il sito «zaino»

`index.html` nella cartella dello zaino è la pagina di partenza:
- in alto ci sono le **materie**, grandi pulsanti con icona e colore;
- sotto ci sono gli **argomenti** della materia scelta, ognuno con «Fai il quiz» e un pulsante per ogni mappa;
- le mappe si aprono **dentro il sito**, come immagini, con i pulsanti per ingrandire (+/−) e «← Torna alle materie».

Si apre con un doppio clic sul file. Non serve internet, tranne che per il font.

## Aggiungere materie e argomenti

Tutto quello che il sito mostra viene dall'elenco `MATERIE`, all'inizio dello script di `index.html`:

```js
const MATERIE = [
  { id:"storia", nome:"Storia", colore:"--sto", icona:"sto",
    argomenti:[
      { nome:"Le grandi esplorazioni", cosa:"Colombo, Maya Aztechi e Inca, Magellano",
        quiz:{ nome:"Ripasso di storia", file:"STORIA/Ripasso di storia.html", gruppo:"esplorazioni" },
        mappe:[ { nome:"Colombo", file:"STORIA/mappa-colombo.pdf", pagine:1 } ] }
    ]}
];
```

- **`file`** è il percorso vero del file nella cartella dello zaino, con gli spazi e le maiuscole.
- **Le mappe** indicano il **PDF**: il sito ricava da solo il nome delle immagini (`<MATERIA>/immagini-mappe/<nome-pdf-minuscolo-con-trattini>-<pagina>.jpg`). Per questo `pagine:` dev'essere giusto.
- **`gruppo`** del quiz = la chiave in `GRUPPI` dentro il file del quiz (vedi `quiz.md`).
- `quiz:null` se il quiz non c'è ancora (compare «Quiz non ancora pronto»).

**Colori e icone delle materie già pronti:** `--mat`/`mat` matematica, `--geo`/`geo` geometria, `--ita`/`ita` italiano, `--sto`/`sto` storia, `--gpa`/`gpa` geografia, `--sci`/`sci` scienze, `--ing`/`ing` inglese e lingue, `--tec`/`tec` tecnologia, `--art`/`art` arte, `--mus`/`mus` musica, `--gen`/`gen` per qualsiasi altra materia. Ogni colore ha anche la versione per il tema scuro.

Dopo una modifica, controlla che lo script non abbia errori di sintassi.

## Pubblicare il sito (facoltativo)

Il sito funziona già in locale. Se la persona vuole aprirlo da un altro dispositivo:

- **Artifact di Claude** (se in questa sessione c'è uno strumento per pubblicare pagine): pubblica `index.html` insieme a ogni quiz e a ogni immagine delle mappe. **Nei file pubblicati i percorsi sono in minuscolo e con i trattini al posto degli spazi** (`STORIA/Ripasso di storia.html` diventa `storia/ripasso-di-storia.html`): il sito sceglie da solo i percorsi locali o quelli pubblicati (funzioni `link()` e `webPath()`). Un artifact parte **privato**, cioè lo vede solo chi lo ha creato. Scrivi lo slug dell'artifact nel `CLAUDE.md` dello zaino, così le volte dopo lo aggiorni invece di crearne uno nuovo. Nelle pagine pubblicate il link «Apri in nuova scheda» e i PDF sono bloccati: per questo le mappe sono immagini.
- **GitHub Pages, Netlify o simili:** basta caricare la cartella. In questo caso i percorsi restano quelli locali.

**Prima di pubblicare:** non devono esserci dati personali (cognome, scuola, foto, voti). Le foto del quaderno restano nella cartella e non si pubblicano: si pubblicano solo il sito, i quiz e le immagini delle mappe.
