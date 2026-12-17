# Montaggio in Wix Studio tradizionale

## Prova controllata

Non utilizzare **Incorpora un sito web**: quello è l'iframe che vogliamo superare. Seleziona invece **Aggiungi elementi → Incorpora e social → Elemento personalizzato**. Scegli come origine **File Velo**, dalla cartella `public/custom-elements`, il file `cf-section.js`. Imposta il tag `cf-section`. La guida ufficiale conferma questa cartella e il metodo `setAttribute()`:

- https://dev.wix.com/docs/velo/velo-only-apis/%24w/custom-element/type
- https://support.wix.com/it/article/editor-studio-aggiungere-un-elemento-personalizzato
- https://dev.wix.com/docs/velo/velo-only-apis/%24w/custom-element/set-attribute

L'elemento si inizializza quando la pagina Velo chiama `wirePage`. Il file sorgente è lo stesso per ogni istanza. In una pagina di test nuova, incolla `migration/editor/page-code/home.js` nel codice Velo della pagina che Wix ha effettivamente creato (non aggiungere un file arbitrario in `src/pages`). Nella Home già esistente il file `Home.c1dmp.js` è stato predisposto, ma non cambia nulla se gli ID dei widget non esistono. L'anteprima dell'editor può usare un iframe interno di sicurezza: non è un embed da GitHub Pages. La resa in quell'iframe, il caricamento dei data URI e le dimensioni devono essere verificate nel vero Wix. Il bundle è circa 883 KB: se Wix impone un limite inferiore occorre suddividerlo o eliminare i fallback dopo l'upload degli asset; non è stato possibile collaudare quel limite.

### Homepage — 12 widget

Crea 12 sezioni o contenitori senza padding aggiuntivo, con un widget a larghezza 100% in ciascuno. Imposta gli ID nel pannello Proprietà ed eventi. Nella tabella: altezze iniziali misurate nel browser locale (px), non dimensioni fisse universali. Adatta il comportamento stretch / min-height e le dimensioni per breakpoint all'editor effettivo. Il Custom Element non può garantire l'auto-resize dell'host; se un testo diventa più lungo, modifica l'altezza o il contenitore. Evita clipping/scrollbar interne; verifica overflow e misure dopo ogni modifica CMS.

| ID Wix | Sezione | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---:|---:|---:|
| `#cf01` | `home-01` — hero | 684 | 500 | 520 |
| `#cf02` | `home-02` — visual wrap | 325 | 223 | 184 |
| `#cf03` | `home-03` — recognition | 142 | 142 | 117 |
| `#cf04` | `home-04` — editorial wrap | 522 | 535 | 661 |
| `#cf05` | `home-05` — editorial reverse wrap | 522 | 459 | 635 |
| `#cf06` | `home-06` — rooms | 722 | 529 | 692 |
| `#cf07` | `home-07` — press-strip | 161 | 212 | 183 |
| `#cf08` | `home-08` — editorial wrap | 522 | 459 | 635 |
| `#cf09` | `home-09` — experiences | 670 | 507 | 1142 |
| `#cf10` | `home-10` — gallery wrap | 424 | 314 | 405 |
| `#cf11` | `home-11` — roots | 221 | 221 | 221 |
| `#cf12` | `home-12` — journal wrap | 480 | 454 | 771 |

L'ID nel pannello Wix è `cf01`, senza cancelletto. Nel codice Velo diventa `#cf01`. Puoi duplicare il widget e modificare l'ID. **Il tag rimane sempre `cf-section`.** Non mettere tutti i blocchi in un unico widget.

### Header e footer

Per produzione è preferibile mantenere/ricostruire header, menu, footer e lingua come elementi nativi, così i dropdown funzionano senza problemi di clipping o z-index nell'iframe di anteprima e Wix Multilingual può gestire la lingua. La conversione include comunque un header e un footer sperimentali: aggiungi widget `cfHeader` e `cfFooter`, stesso file/tag, quindi usa `{header:true,footer:true}` nello snippet di pagina. In ogni pagina in cui li utilizzi, verificane ID, altezza e navigazione. Non sostituire l'header/footer globale pubblico senza prova.

### Pagine interne

`migration/editor/manifest.json` e `assembly.csv` elencano tutti i 27 percorsi e i 114 moduli del corpo, compresi 12 per Home. Ogni pagina deve essere creata/selezionata nell'editor Wix. Riutilizza quelle del sito originale solo se titolo, URL e intenti corrispondono. Per una pagina nuova, Wix genera il file Velo; non cambiare i suoi nomi o ID. Incolla il codice appropriato da `migration/editor/page-code/`. Assegna `cf01` ecc. come in `assembly.csv` (gli ID si riferiscono a quella pagina). I template editoriali lunghi mantengono i propri capitoli in un blocco, per preservare l'indice e la sequenza; non è una SPA globale.

Nelle raccolte `CFRoutes`, inserisci il percorso Wix reale, per esempio `/suite-e-camere` solo se quello è effettivamente l'URL; non presumere corrispondenze. Usa URL HTTPS verificati per Amenitiz e il ristorante. L'assenza di un URL produce un messaggio di configurazione, non una falsa prenotazione. Il modulo contatto del prototipo viene bloccato; sostituiscilo con Wix Forms nativo. Per le pagine legali e la 404, utilizza le funzionalità native Wix e verifica la configurazione.

## Checklist prima di pubblicare

- Verifica la Hero con immagini CMS e modifica del titolo.
- Verifica i 12 blocchi sui tre breakpoint Wix e su dispositivi reali, in particolare altezze e contenuti lunghi.
- Carica foto, logo, font approvati. Se il font Google non si carica, configuralo in Wix o ospitalo con licenza; il fallback locale non è identico all'originale tipografico.
- Imposta `CFRoutes`, verifica collegamenti, menu, lingua, gallery, filtri, CTA, form e booking.
- Verifica SEO reale (title/meta/canonical/sitemap, redirect, markup dei Custom Elements, dati strutturati). Non presumere che `seoMarkup` da solo basti.
- Verifica impostazioni privacy/cookie, licenze e informazioni dell'hotel. Conserva noindex o accesso privato per la bozza.
- Testa il sito Wix bloccando GitHub Pages, verifica caricamento e funzionalità. Solo dopo l'approvazione sostituisci la Home pubblicata.
