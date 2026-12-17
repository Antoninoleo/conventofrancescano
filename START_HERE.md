# Convento Francescano — pacchetto Wix Studio 1.0

Conversione ibrida del prototipo HTML già presente in questa repository. Il sito `site/` originale, la configurazione Wix, il lockfile e il workflow GitHub Pages sono stati conservati. **Non è un importatore automatico di layout nativi Wix.** È una libreria di Custom Elements ospitabili su Wix, collegabile al CMS mediante Velo. Il cliente modifica testi/fotografie nel CMS; il singolo testo dentro un Custom Element non è selezionabile nel canvas.

## Inizia da qui (prima di pubblicare)

1. Apri `migration/preview.html` in un browser sul Mac: anteprima locale della conversione, senza Wix e senza GitHub Pages. Se il browser blocca i file locali, dal Terminale nella cartella del progetto: `python3 -m http.server 8899`, poi apri `http://localhost:8899/migration/preview.html`. Non è il sito pubblico.
2. Nella repository locale collegata a Wix, copia i nuovi file `src/public/cf-content.js`, `src/public/cf-registry.js`, `src/public/custom-elements/cf-section.js` e le cartelle `migration/` e `docs/wix/` aggiornate. Il nuovo `src/pages/Home.c1dmp.js` è il collegamento opzionale per la homepage: non sovrascrivere codice aggiunto nel frattempo; confronta il diff. **Se crei una pagina di test distinta, non serve sostituire Home:** copia lo snippet `migration/editor/page-code/home.js` nel codice della pagina di test reale.
3. Mantieni i `wix.config.json`, `wix.lock`, `package-lock.json` attuali della repository collegata se Wix li ha aggiornati dopo l'export. Non creare un secondo collegamento Git e non cancellare la repo. Commit su branch di lavoro; prima di sincronizzare il branch predefinito, verifica che sia quello collegato all'ambiente corretto. La sincronizzazione non è una pubblicazione autorizzata.
4. Apri Wix Studio nel sito di destinazione. Crea una nuova pagina di prova non pubblicata, per esempio `CF Redesign TEST`. **Non rimuovere l'iframe o i contenuti del sito live finché non hai verificato il nuovo layout.** Incolla lo snippet indicato al punto 2. Usa la pagina solo in anteprima.
5. Aggiungi un **Elemento personalizzato** alla sezione, scegli **File Velo** e seleziona `public/custom-elements/cf-section.js`. Tag `cf-section`, ID `cf01` (senza # nel pannello). Imposta larghezza 100%, padding/margini del contenitore a zero. Altezza suggerita: desktop 684 px a 1440, tablet 500 px a 768, mobile 520 px a 390. Apri l'anteprima: la hero deve apparire. Senza CMS vedrai le immagini illustrative incorporate e il testo originale. Il canvas può mostrare un placeholder fino all'esecuzione di Velo.
6. Importa le raccolte CMS come descritto in `docs/wix/CMS_SCHEMA.md`. Modifica `home-01:n0t0` (prima riga titolo), `home-01:n1t0` (seconda riga), `home-01:n2t0` (sottotitolo), `home-01:i4` (foto desktop), `home-01:i3` (foto mobile). In anteprima ricarica e verifica che cambino. Le immagini di fallback non sostituiscono le foto approvate.
7. Solo dopo il test su Wix, duplica il widget nella pagina, spostandolo nella sezione successiva e cambiando ID da `cf02` fino a `cf12`. Il codice assegna automaticamente il modello corretto. Segui `docs/wix/EDITOR_SETUP.md` e `migration/editor/assembly.csv`.
8. Per le altre pagine usa gli snippet generati e il registro delle sezioni. Compila `CFRoutes` con URL effettivi. Prenotazioni, form, SEO, traduzioni e consensi richiedono collegamenti reali e collaudo; non pubblicare l'anteprima come produzione.

## File principali

- `src/public/custom-elements/cf-section.js`: Web Component generato, un solo file sorgente per tutte le sezioni, con CSS isolato e fallback immagine.
- `src/public/cf-content.js`: adapter Velo per CMS, navigazione ed outline SEO.
- `src/public/cf-registry.js`: registro pagina/sezione e outline SEO.
- `migration/cms/`: CSV di 3 raccolte, 1.392 campi/righe di contenuto; immagini originali in `site/hotel/assets/`.
- `migration/editor/`: ID, altezze iniziali, snippet per 27 percorsi.
- `migration/tests/`: prove del rendering e risultati, eseguite in Chromium locale.
- `migration/tools/`: generatori e sorgente runtime, per manutenzione.
- `docs/wix/MIGRATION_STATUS.md`: cosa è pronto, cosa è stato testato e cosa rimane da completare.

Non serve eseguire il generatore per caricare il progetto. I file Velo generati sono già presenti. L'accesso a Wix e la configurazione reale dell'editor non erano disponibili durante la conversione: nessuna pubblicazione o modifica del CMS è stata eseguita.
