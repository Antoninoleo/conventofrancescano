# Aggiornamento conversione 1.0

La vecchia procedura iframe riportata sotto rimane solo come storico. Per la versione a Custom Elements + CMS, segui [START_HERE.md](../../START_HERE.md) e [EDITOR_SETUP.md](EDITOR_SETUP.md).

---

# Convento Francescano — consegna per Wix Studio

La base è l’HTML del pacchetto Mobile Master v1.3. La versione mobile segue le schermate consegnate; per la versione desktop si usano gli stili e la fotografia orizzontale presenti nell’archivio, che non include il Desktop Master v1.6 separato. La lingua dei contenuti rimane l’inglese del riferimento.

## Esportazione

Eseguire `pnpm export:wix` dalla cartella del progetto. La cartella `dist/wix/` contiene `index.html`, `hotel/` (CSS, JavaScript, WebP e SVG) e `handoff/` (questa guida, mappa delle pagine e token). Si può aprire direttamente `index.html` dopo aver copiato o estratto l’intera cartella. I webfont di riferimento richiedono una connessione; in alternativa vengono usati i font di sistema.

## Due modalità di passaggio a Wix

- **Anteprima incorporata:** pubblicare i file statici su un hosting HTTPS e usare **Incorpora un sito** in Wix. L’embed rimane un iframe: le pagine interne non diventano pagine Wix modificabili e l’altezza del riquadro va configurata. Le route `#/…` restano interne all’anteprima.
- **Sito nativo:** ricreare le pagine in Wix Studio seguendo `page-map.json`, usare i valori di `design-tokens.json` come base degli stili, caricare le immagini e i loghi approvati nel Media Manager e sostituire le route `#/…` con URL Wix. Per pubblicazione, indicizzazione e gestione editoriale è l’opzione consigliata. L’HTML non si importa automaticamente come sito Wix modificabile.

## Da completare prima della pubblicazione

1. Collegare la CTA del soggiorno al motore di prenotazione dell’hotel indicato nell’handoff (Amenitiz), dopo la verifica del link ufficiale. In anteprima le date e gli ospiti restano nella pagina; non vengono verificate disponibilità e non partono prenotazioni.
2. Collegare il modulo a Wix Forms e configurare destinatari, consenso, informazioni di contatto e link di prenotazione per REGOLA/ORTO. Il modulo attuale non invia né salva dati.
3. Confermare immagini autentiche, ritratto della famiglia, servizi delle camere, menu, riconoscimenti e relative licenze/link. Le immagini fornite sono illustrative e le testate sono segnaposto tipografici.
4. Sostituire gli articoli provvisori con i contenuti approvati in Wix Blog, aggiungere la traduzione italiana con Wix Multilingual e inserire informative privacy e cookie. L’anteprima resta `noindex`.
