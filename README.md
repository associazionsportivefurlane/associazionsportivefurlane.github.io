# Sito ASF – Associazion Sportive Furlane

Sito statico: nessun programma da installare, basta GitHub Pages.

| File | A cosa serve |
|---|---|
| `dati.js` | Giocatori, partite, gallerie, premiati, data della FURL-RUN. Di solito si modifica solo questo. |
| `index.html` | Testi e grafica di tutte le pagine (friulano, italiano, inglese) |
| `mape.js` | Confini dei Comuni e percorso FURL-RUN 2026 |
| `foto/` | Immagini |
| `font/` | Caratteri |

## Aggiungere la foto di un giocatore
1. Caricare il file in `foto/zuiadors/`, per esempio `lizzi-simone.jpg`
2. In `dati.js` aggiungere il percorso alla sua riga:
   `[6,'Simone','Lizzi','foto/zuiadors/lizzi-simone.jpg']`

## Prima di andare online
Togliere da `index.html` la riga `<meta name="robots" content="noindex">`, che tiene la bozza fuori da Google.
