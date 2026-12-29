# Portfolio di Massimo Di Caro

Il sito personale: home, due pagine progetto con oggetti 3D, privacy e pagina 404, in italiano e in inglese. È fatto con React, Vite e three.js.

Online: https://dicaro-massimo.vercel.app

## Comandi

```bash
npm install
npm run dev      # sviluppo, http://localhost:5173
npm run build    # crea il sito in dist/
npm run preview  # prova il sito creato
npm run lint
```

## Dove si trovano le cose

| Cosa | Dove |
|---|---|
| Testi in italiano | `src/text/it/` |
| Testi in inglese | `src/text/en/` |
| Struttura di ogni pagina | `src/pages/` |
| Parole comuni e indirizzi nelle due lingue | `src/lang.js` |
| Mail, partita IVA, GitHub e LinkedIn | `src/links.js` |
| Colori e stili comuni | `src/styles/base.css` |
| Disegni e lettere tagliate a mano | `src/art/` (le scritte in inglese in `src/art/en/`) |
| Foglia e trattore in 3D | `src/scenes/` |
| Animazioni e passaggi tra le pagine | `src/motion/` |
| Titolo, descrizione e anteprima dei link | i file `.html` nella cartella principale e in `en/` |

## Come funziona

Ogni indirizzo è una pagina vera: `/`, `/classificatore`, `/gestionale`, `/privacy` in italiano, `/en`, `/en/classifier`, `/en/farm-app`, `/en/privacy` in inglese. I pulsanti IT ed EN portano alla stessa pagina nell'altra lingua. Quando cambi un testo in una lingua, cambialo anche nell'altra. Vercel mostra `404.html` da solo per gli indirizzi che non esistono.

`npm run build` scrive il contenuto delle pagine direttamente nell'HTML (`scripts/prerender.mjs`): si vede subito e lo leggono i motori di ricerca.

Le animazioni si fermano per chi ha chiesto meno movimento nelle impostazioni del dispositivo. Senza 3D resta il disegno piatto.

## Visite

Le conta Vercel Web Analytics, senza cookie: i dati sono nella scheda Analytics del progetto su Vercel. Se lo togli o lo cambi, aggiorna anche `privacy.js` in `src/text/it/` e `src/text/en/`.

## Rilascio

Si lavora su `dev`, che ha un suo link di prova su Vercel. Quando va bene si unisce a `main`, che aggiorna il sito online.

© 2026 Massimo Di Caro. Tutti i diritti riservati.
