# CLAUDE.md — {{TITOLO_SITO}}

zaino-dsa: questa cartella è uno «zaino» creato con la skill **zaino-dsa**. Le sessioni future di Claude leggono questo file per sapere come continuare.

## Lo studente

- **Lingua:** {{LINGUA}} (lingua del computer e dei materiali; nei quiz `const LINGUA = "{{CODICE_LINGUA}}"`)
- **Classe:** {{CLASSE}}
- **Difficoltà:** {{DIFFICOLTA}}
- **Usa soprattutto:** {{DISPOSITIVO}}

Con lo studente scrivi frasi corte e semplici, senza parole tecniche. Applica le regole di `references/accessibilita-dsa.md` della skill.

## Com'è fatta la cartella

- `index.html`: il sito. Le materie e gli argomenti stanno nell'elenco `MATERIE`.
- `<MATERIA>/`: una cartella per materia, in MAIUSCOLO. Dentro ci sono:
  - le foto e gli appunti di ogni argomento, in una sottocartella con il nome dell'argomento;
  - `mappe-sorgenti/` (HTML delle mappe), `mappa-*.pdf` (da stampare), `immagini-mappe/` (per il sito);
  - `Ripasso di <materia>.html` (il quiz della materia, un gruppo per argomento).
- `strumenti/`: script per creare PDF e immagini, e i modelli.

## Regola di base (decisa all'inizio)

Per ogni argomento nuovo **leggi tutto il materiale**. Poi crea **sempre** le mappe (una per ogni parte dell'argomento) **e** il quiz, aggiungili a `MATERIE` e controlla il risultato. Fai una cosa sola solo se viene chiesta esplicitamente. Le informazioni vengono solo dal materiale della classe; se non c'è materiale, usa le definizioni standard e dillo.

## Preferenze e decisioni prese nel tempo

<!-- Aggiungi qui ogni preferenza nuova (con la data), per esempio:
- 2026-12-03: i quiz di storia hanno 3 livelli; la voce preferita è «Emma (Premium)».
-->

## Pubblicazione

{{PUBBLICAZIONE}}
<!-- Se il sito viene pubblicato come Artifact, scrivi qui lo slug, così le volte dopo lo aggiorni invece di crearne uno nuovo. -->
