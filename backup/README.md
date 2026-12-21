# Backup del sito originale

Snapshot al 22 dicembre 2026, prima della pubblicazione del nuovo sito.
Commit sorgente: `48121a6c8d362d7dcd345f04ce52671411333f73` (ramo `main` prima del lancio).
Questa cartella si trova sul ramo di backup, non sul ramo pubblicato da GitHub Pages.

- `01-sito-documenti.zip`: pagine HTML originali, configurazione e file SEO, documenti, archivio contest.
- `02-audio.zip`, `03-audio.zip`, `04-audio.zip`: file audio originali, senza ricodifica.
- `SHA256SUMS.txt`: impronte dei file dopo l'estrazione.

Per ricostruire i file, estrarre tutti gli ZIP nella stessa cartella vuota, mantenendo i percorsi interni. Le immagini e le icone non sono duplicate nel backup; se servono si possono recuperare dal commit sorgente. L'anteprima `/test` non fa parte del backup del sito originale; la versione approvata rimane comunque nel commit sorgente.
