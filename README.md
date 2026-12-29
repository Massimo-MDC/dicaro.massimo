# Portfolio di Massimo Di Caro

Il sito personale: home, due pagine progetto con oggetti 3D e pagina 404. È fatto con React, Vite e three.js.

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
| Testi e contenuti di ogni pagina | `src/pages/` |
| Mail, partita IVA, GitHub e LinkedIn | `src/links.js` |
| Colori e stili comuni | `src/styles/base.css` |
| Disegni e lettere tagliate a mano | `src/art/` |
| Foglia e trattore in 3D | `src/scenes/` |
| Animazioni e passaggi tra le pagine | `src/motion/` |
| Titolo, descrizione e anteprima dei link | i file `.html` nella cartella principale |

## Come funziona

Ogni indirizzo è una pagina vera: `/`, `/classificatore`, `/gestionale`, `/privacy`. Vercel mostra `404.html` da solo per gli indirizzi che non esistono.

`npm run build` scrive il contenuto delle pagine direttamente nell'HTML (`scripts/prerender.mjs`): si vede subito e lo leggono i motori di ricerca.

Le animazioni si fermano per chi ha chiesto meno movimento nelle impostazioni del dispositivo. Senza 3D resta il disegno piatto.

## Rilascio

Si lavora su `dev`, che ha un suo link di prova su Vercel. Quando va bene si unisce a `main`, che aggiorna il sito online.

© 2026 Massimo Di Caro. Tutti i diritti riservati.
