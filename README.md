# Sito ASF – Associazion Sportive Furlane

Sito statico: nessun programma da installare, basta GitHub Pages.

| File | A cosa serve |
|---|---|
| `dati.js` | Appuntamenti, giocatori, staff, partite, gallerie, premiati. Di solito si modifica solo questo. |
| `index.html` | Testi e grafica di tutte le pagine (friulano, italiano, inglese) |
| `mape.js` | Confini dei Comuni e percorso FURL-RUN 2026 |
| `foto/` | Immagini |
| `font/` | Caratteri |

## Aggiungere la foto di un giocatore
1. Caricare il file in `foto/zuiadors/`, per esempio `lizzi-simone.webp`
2. In `dati.js` aggiungere il percorso alla sua riga:
   `[4,'Simone','Lizzi','foto/zuiadors/lizzi-simone.webp']`

## Pubblicazione
Il sito esce da solo su https://associazionsportivefurlane.github.io/ a ogni modifica del ramo `main`.
Le partite senza risultato in `dati.js` (`r:null`) non vengono mostrate.
