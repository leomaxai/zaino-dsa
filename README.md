# 🎒 Zaino DSA

**Una skill per Claude che aiuta i ragazzi con dislessia e discalculia a studiare.**

Dai a Claude il nome dell'argomento e le foto delle pagine del libro o del quaderno. Lui prepara:

- 🗺️ **mappe mentali illustrate**, sia come PDF da stampare (A4) sia come immagine da guardare sul computer;
- ✏️ un **quiz interattivo** con la voce che legge, l'aiutino, le spiegazioni, tre livelli (Base, Medio, Difficile) e il ripasso degli errori;
- 🎒 un **sito «zaino»** che raccoglie tutto, diviso per materia.

È nata da un genitore che l'ha costruita per il proprio figlio di seconda media, dislessico e discalculico. Ogni scelta è stata provata con lui: il font Lexend, le pause della voce, il numeratore sempre blu, una domanda alla volta.

## Che cosa c'è dentro

| | |
|---|---|
| **Mappe a 6 riquadri** | Per storia, scienze, geografia… Titolo, disegno al centro, 6 riquadri numerati, «Lo sapevi?», linea del tempo. |
| **Mappe procedura** | Per la matematica: un esempio svolto con frecce colorate e 4 passi da seguire. |
| **Geometria** | Figure calcolate con precisione: altezze, mediane, bisettrici, assi. Ci sono già 6 mappe sui triangoli. |
| **Quiz** | Una domanda alla volta, la voce con le pause, A−/A+, tema scuro, ripasso degli errori. |
| **Moduli pronti** | Palestra delle frazioni (esercizi infiniti con soluzione passo passo), i verbi italiani in tutti i modi, i triangoli. |

## Installazione

### Claude Code (terminale, app desktop)

```bash
git clone https://github.com/leomaxdj/zaino-dsa.git ~/.claude/skills/zaino-dsa
```

Poi apri Claude Code e scrivi, per esempio: *«Voglio usare lo zaino DSA per mio figlio»*.

### Claude.ai

Scarica la cartella come `.zip` e caricala in **Impostazioni → Funzionalità → Skill**.

## Come si usa

1. **Al primo avvio** Claude:
   - controlla la lingua del computer;
   - spiega che cosa mandare;
   - fa poche domande: che **classe** frequenta il ragazzo, **dove creare la cartella** dello zaino, quali difficoltà ci sono, come chiamare il sito.
2. **Per ogni argomento** mandagli la materia, l'argomento e le **foto delle pagine** (una pagina per foto, dritta e con buona luce).
3. Claude crea le mappe e il quiz e li aggiunge al sito.
4. Apri `index.html` nella cartella dello zaino: si apre nel browser.

Esempi di richieste:
- *«Scienze: la cellula. Ti ho messo le foto nella cartella SCIENZE/la cellula»*
- *«Lunedì ho la verifica sui verbi: fammi un quiz»*
- *«Crea una mappa che mi spieghi meglio le moltiplicazioni con le frazioni»*

## Requisiti

- **Claude** con le skill attive (Claude Code oppure Claude.ai).
- **Per creare PDF e immagini delle mappe:**
  - **macOS:** non serve installare niente (script già pronti con WebKit).
  - **Windows e Linux:** `pip install playwright` e poi `python -m playwright install chromium`. Lo script `scripts/render_map.py` non è ancora stato provato su Windows e Linux: se trovi un problema, apri una *issue*.
- Un browser qualsiasi per usare il sito. Per una voce più naturale, scarica una voce «Premium» del sistema (le istruzioni sono in `references/accessibilita-dsa.md`).

## Privacy

Tutto resta **sul tuo computer**, nella cartella dello zaino. La skill non chiede né salva cognomi, nomi della scuola o voti. Le foto del quaderno restano nella cartella e non vengono pubblicate. Il sito si può pubblicare (per esempio come Artifact privato di Claude, o su GitHub Pages) solo se lo decidi tu.

## Contribuire

Le idee, le correzioni e i modelli per altre materie sono i benvenuti. Ogni modifica deve rispettare le regole di `references/accessibilita-dsa.md`, perché sono pensate per chi fa fatica a leggere e a contare.

## Licenza

[MIT](LICENSE): usala, modificala e condividila liberamente.
