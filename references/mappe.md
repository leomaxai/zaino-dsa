# Le mappe

Ogni mappa è una pagina HTML grande 1190 × 842 px (A4 orizzontale). Diventa:
- `<MATERIA>/mappa-<argomento>.pdf`: il PDF **da stampare**;
- `<MATERIA>/immagini-mappe/mappa-<argomento>-<pagina>.jpg`: l'immagine **per il sito**. Il sito non apre i PDF, perché nelle pagine pubblicate un PDF in una nuova scheda viene bloccato.

Il file HTML sorgente va in `<MATERIA>/mappe-sorgenti/`, così la mappa si può correggere in seguito.

## Quale modello usare

| Tipo di argomento | Modello | Com'è fatta |
|---|---|---|
| Contenuti da ricordare (storia, scienze, geografia, letteratura) | `assets/mappe/modello-mappa.html` | Striscia colorata con la materia in alto, **6 riquadri numerati** (1-2-3 a sinistra, 4-5-6 a destra) con icona rotonda e fili curvi verso un **cerchio centrale con un disegno**, titolo grande, foglietto giallo «LO SAPEVI?», **linea del tempo o ciclo** in basso, riga «Fonte». |
| Procedure di calcolo (matematica) | `assets/mappe/modello-procedura.html` | Esempio svolto grande con frecce colorate, foglietto giallo «LA REGOLA», **4 passi numerati** in basso. Numeratore blu, denominatore arancio. |
| Figure (geometria) | `assets/geometria/*.html` + `geo.js` + `geo.css` | Disegno grande calcolato in modo preciso, definizioni a destra, a volte 3 disegni piccoli («dove si trova»). |

### Modello a 6 riquadri

1. Copia `modello-mappa.html` in `<MATERIA>/mappe-sorgenti/mappa-<argomento>.html`.
2. Cambia **solo** l'oggetto `MAPPA`: materia, argomento, titolo, sottotitolo, illustrazione, i 6 `riquadri` (titolo, icona, 3 punti con le parole chiave tra `**…**`), `sapevi`, `linea` (4-6 tappe) e `fonte`.
3. **Illustrazione centrale:** disegna un SVG semplice e allegro (viewBox 0 0 200 200, con lo sfondo pieno) e passalo come stringa in `illustrazione`. Per esempio una nave per Colombo, una rana per gli animali, una porta con un foglio per la Riforma.
4. **Icone:** usa quelle in `ICONE` (bussola, nave, isola, ritorno, bilancia, globo, corona, chiesa, catena, libro, lampadina, foglia, goccia, fulmine, sole, onde, spada, piramide, calendario, persone, stella, osso, moneta). Se ne serve una nuova, aggiungila (viewBox 0 0 24 24, `currentColor`).
5. **Se il testo esce dai riquadri**, accorcia le frasi: ogni punto deve stare in 1-2 righe. Se gli argomenti sono più di 6, fai **due mappe** (`mappa-x-1.html`, `mappa-x-2.html`) e uniscile in un solo PDF (vedi sotto).

### Mappa procedura

Copia `modello-procedura.html` e riscrivi il contenuto. Mantieni la struttura: titolo, legenda dei colori, esempio svolto con frecce, «LA REGOLA», 4 passi. Una procedura per mappa: per esempio «sommare le frazioni», «dal periodico alla frazione», «moltiplicare e dividere».

### Geometria

`geo.js` calcola i punti in modo preciso: `G.foot` (piede dell'altezza), `G.mid` (punto medio), `G.centroid`, `G.circum`, `G.ortho`, `G.incenter`, `G.bisFoot`. Disegna i pezzi con `G.tri`, `G.seg`, `G.ticks` (trattini dei lati uguali), `G.arc` (archetti degli angoli uguali), `G.right` (quadratino dell'angolo retto), `G.circle`, `G.labels`, e usa `G.fit` per il viewBox. Le 6 mappe sui triangoli sono esempi completi da copiare. **Etichette:** metti le lettere (H, G, O…) nello spazio libero tra le linee, non sopra le linee.

## Da HTML a PDF e immagini

### macOS (script JXA già pronti, nessuna installazione)

```bash
osascript -l JavaScript strumenti/html-in-pdf.js "$PWD/STORIA/mappe-sorgenti/mappa-x.html" "$PWD/STORIA/mappa-x.pdf" 1
osascript -l JavaScript strumenti/pdf-in-immagini.js "$PWD/STORIA/mappa-x.pdf" "$PWD/STORIA/immagini-mappe" mappa-x
```

I percorsi devono essere **assoluti**. `html-in-pdf.js` usa WebKit, il motore di Safari. Su alcuni Mac Chrome e Brave in modalità «headless» si bloccano, mentre WebKit funziona sempre.

**Unire due pagine** in un solo PDF:

```bash
osascript -l JavaScript -e 'ObjC.import("PDFKit"); function run(a){ const o=$.PDFDocument.alloc.init; a.slice(1).forEach(f=>{const d=$.PDFDocument.alloc.initWithURL($.NSURL.fileURLWithPath(f)); o.insertPageAtIndex(d.pageAtIndex(0), o.pageCount);}); o.writeToFile(a[0]); return o.pageCount; }' "$PWD/X/mappa-x.pdf" "$PWD/X/mappa-x-1.pdf" "$PWD/X/mappa-x-2.pdf"
```

Poi cancella i PDF di una pagina sola e fai le immagini dal PDF unito (`pagine:2` nel sito).

### Windows, Linux (e anche macOS)

`scripts/render_map.py` usa Playwright (Chromium). La prima volta serve installarlo:

```bash
pip install playwright
python -m playwright install chromium
python strumenti/render_map.py STORIA/mappe-sorgenti/mappa-x.html STORIA/mappa-x.pdf STORIA/immagini-mappe/mappa-x-1.jpg
```

Se non si può installare niente, apri la mappa nel browser e stampa in PDF (A4 orizzontale, margini «nessuno», con la grafica di sfondo). Per l'immagine fai una cattura dello schermo.

## Controllo finale (sempre)

Guarda l'immagine `.jpg` una volta e controlla:
- che nessun testo esca da un riquadro;
- che nessuna scritta sia sopra una linea;
- che nessuna lettera sia tagliata ai bordi.

Correggi e rigenera. Di solito basta accorciare una frase o spostare un'etichetta.
