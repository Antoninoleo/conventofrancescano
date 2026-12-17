# Stato conversione — versione 1.0

## Consegnato

- Originale `site/`, file Wix, e deploy GitHub Pages mantenuti; non è stato pubblicato nulla.
- 27 percorsi grafici del prototipo (25 nella mappa per percorsi effettivi + 2 articoli aggiuntivi). 116 modelli di sezione, di cui 114 nel corpo delle pagine e 2 condivisi. Le tre voci senza route (privacy/cookies, booking, lingua) sono integrazioni, non pagine HTML convertite.
- Un Web Component riutilizzabile: CSS originale isolato in Shadow DOM, markup estratto dal DOM effettivamente renderizzato; 40 asset incorporati come fallback ridimensionati. Gli originali rimangono nel progetto. Google Fonts rimane una dipendenza esterna opzionale (fallback di sistema).
- 1.392 righe CMS, inclusi campi dinamici aggiuntivi; adapter Velo e registro, 27 snippet di pagina, manifesto e misure per tre breakpoint. Home Velo predisposta ma nessuna azione senza i nuovi ID.
- Navigazione via eventi e route CMS, filtri, gallery, carosello, indice editoriale, anteprima locale. Un form demo non invia dati. Il dettaglio delle esperienze mantiene un testo dimostrativo; eventuali CTA, menu e articoli stampa sono configurabili tramite link e richiedono approvazione.

## Verifiche svolte

I test sono stati eseguiti su Chromium locale, senza accesso di rete ai font Google/Wix. `migration/tests/results.json` documenta l'esito; `geometry.json` confronta le altezze originali e convertite in un ambiente identico, `home-1440.png` e `home-390.png` sono screenshot reali della conversione locale. Non sono screenshot di Wix.

- 116/116 modelli renderizzati; 785 slot di testo verificati sostituendoli con stringhe contenenti markup (trattate come testo); 142 slot immagine verificati, con decode delle immagini fallback; nessun errore JS riportato.
- Homepage: 8 larghezze testate (1920, 1440, 1280, 1024, 768, 430, 390, 360 px), nessun overflow orizzontale rilevato. A 1440 px, 14/14 altezze di blocco identiche al riferimento; a 390 px, 13/14 identiche e 1 differenza di 1 px, con fallback tipografico comune. Non è una validazione pixel-perfect di tutto il sito.
- Test locale di carosello, route event, galleria, filtro camere, menu, aggiornamento titolo e URL immagine. Il test URL CMS controlla l'attributo impostato, non verifica la disponibilità reale dell'immagine Wix.
- `node --check` passato per componente, adapter e registro. Compilazione Wix CLI, lint Wix, limiti bundle e pubblicazione non verificati (dipendenze/ambiente Wix non disponibili).

## Da eseguire nell'editor Wix

Creare/configurare i widget per pagina e relativi breakpoint; verificare se iframe di anteprima consente rendering, eventi e data URI; importare CMS, associare media approvati, inserire URL reali; collegare header/footer nativi, moduli, booking, multilingua, blog, SEO, cookie e privacy. Non trasferire i collegamenti del sito pubblico alla cieca. Le altezze iniziali non implicano auto-resize, e il layout di menu/dialog può avere limiti nell'host Wix. Non sono stati verificati direttamente accesso all'editor, configurazione CMS o integrazioni live.

Il sito HTML è una demo con immagini/copy non tutti approvati e `noindex`. Il pacchetto non è un sito pubblicabile immediatamente. Prima di attivare il redesign, completare i test reali della Hero, il collaudo visivo/funzionale delle altre pagine e il controllo SEO.

### Manutenzione

`migration/tools/extract.py` legge il DOM renderizzato dall'HTML originale; `registry.py` genera registro/outline e snippet; `augment.py` crea campi dinamici; `build.py` produce il bundle. Per rigenerare (sviluppatore, con Python + bs4 + playwright + Pillow + Chromium, opzionale cairosvg): `python migration/tools/extract.py`, `python migration/tools/registry.py`, `python migration/tools/augment.py`, `python migration/tools/build.py`. Verifica il diff dei slot key prima di reimportare il CMS: modifiche strutturali possono cambiare gli ID generati. Non reimportare sopra le modifiche editoriali di produzione. Modificare il sorgente `migration/tools/runtime.js` e rigenerare anziché modificare direttamente il bundle.
