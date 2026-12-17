# CMS — contenuti modificabili

Usare tre nuove raccolte (nomi ID esatti), non alterare raccolte di produzione esistenti. Permessi: lettura pubblica per i contenuti pubblici, creazione/modifica/eliminazione solo amministratori e ruoli editoriali autorizzati. Niente informazioni personali o credenziali. Il ponte Velo esegue soltanto letture; nessuna chiave API richiesta. Se la bozza condivide il database live, usa questi nomi nuovi per i test e non sostituire raccolte esistenti.

## CFContent

Importa `migration/cms/CFContent.csv` in una raccolta nuova, verificando la mappatura dei field key. Il CSV contiene 1.392 righe, incluse voci di testo, immagini, link e contenuti di caroselli. Non usare l'editor HTML del CMS per i testi: il renderer inserisce testo semplice.

| Field key | Tipo Wix | Significato |
|---|---|---|
| `slotKey` | Text | ID stabile, es. `home-01:n0t0`, unico |
| `sectionKey` | Text | Gruppo della sezione, es. `home-01` |
| `kind` | Text | text, alt, image, link, dynamicText, dynamicImage |
| `label` | Text | Nome descrittivo del campo |
| `textValue` | Text | Testo semplice oppure link per le righe link |
| `assetKey` | Text | Nome asset originale, es. `hero.webp` |
| `imageValue` | Image | Campo immagine Wix da selezionare (il CSV lo lascia vuoto) |

Se l'importatore CSV non crea un tipo Image per la colonna vuota, crealo a mano con key `imageValue`, senza duplicare la colonna. Se il campo Title di default è obbligatorio, imposta `label` come campo primario se consentito o copialo in `title`. Non modificare la chiave `slotKey`. Ordina per `sectionKey` e `label`; filtra per sezione per il cliente. Evita chiavi duplicate. Le righe di alt sono indipendenti; mantenere i testi alternativi accurati. Gli stili e i ritorni a capo tra i frammenti restano nel markup. I campi dinamici del carosello (room0title ecc.) sono quelli da modificare per i 5 elementi, incluso il primo.

### Hero: prova rapida

| slotKey | campo |
|---|---|
| home-01:n0t0 | prima riga del titolo |
| home-01:n1t0 | seconda riga (corsivo) |
| home-01:n2t0 | sottotitolo |
| home-01:i4 | immagine desktop |
| home-01:i3 | immagine mobile |
| home-01:i4alt | testo alternativo |

Se vuoi cambiare un'immagine soltanto in una sezione, usa `imageValue` della riga. Se vuoi cambiarla ovunque, usa CFMedia. Alcuni contenuti ripetuti sono separati per sezione; non è una normalizzazione completa di camere/esperienze. Le foto di lightbox e caroselli usano le righe dinamiche e CFMedia. Il ritratto di famiglia può sostituire il placeholder usando la sua riga dedicata (label Authentic family portrait).

## CFMedia

Importa `migration/cms/CFMedia.csv`. Contiene 40 asset presenti nello ZIP. Carica i file approvati dalla cartella `site/hotel/assets/` in Wix Media Manager, quindi associa ciascuno alle righe tramite il campo immagine. Sostituisci le foto illustrative con materiali autentici. Puoi procedere a blocchi; per la prova sono sufficienti hero desktop e mobile.

| Field key | Tipo | Significato |
|---|---|---|
| assetKey | Text | Chiave stabile (nome file) |
| filename | Text | Nome originale |
| imageValue | Image | Asset selezionato dal Media Manager |
| httpsUrl | URL o Text | URL HTTPS static.wixstatic.com, opzionale per SVG/media non compatibili con il campo Image |
| status | Text | Approvazione/licenze |

Precedenza foto: override CFContent → CFMedia → fallback incorporato nel JS (immagine di anteprima ridimensionata). Non dipende da GitHub Pages. I fallback sono parte del file JS già copiato su Wix, non asset del Media Manager; sono solo una rete di sicurezza. Per produzione sostituirli con immagini approvate e verificare URL. Le immagini Wix sono normalizzate in URL pubblici; in caso di formato non supportato dall'adapter, usa l'HTTPS reale copiato dal Media Manager. Il campo URL non accetta risorse esterne arbitrarie. 

## CFRoutes

Importa `migration/cms/CFRoutes.csv` e compila `url`.

| Field key | Tipo |
|---|---|
| routeKey | Text (unico) |
| title | Text |
| url | Text (URL relativo o HTTPS; Text consente path relativi) |

Non rinominare i routeKey. Inserisci il vero URL del sito Wix per ogni destinazione, ad esempio `/suite-e-camere` se quello è il percorso effettivo. Inserisci link esterni verificati per `booking`, `restaurant-booking`. Le righe link in CFContent consentono di sovrascrivere singoli pulsanti. Gli URL non configurati non partono. Configurare anche le pagine legali e la lingua (per Multilingual usare il selettore nativo; non inventare un link). 

## In futuro

Se desideri un pannello cliente più semplificato, si possono creare raccolte strutturate Rooms, Experiences, Dining con riferimenti e dataset dinamici; qui è stata scelta una conversione conservativa per preservare ogni frammento di markup del prototipo. Il CMS è già editabile per slot; non è un editor visuale drag-and-drop personalizzato. Non è stato eseguito alcun import effettivo su Wix.
