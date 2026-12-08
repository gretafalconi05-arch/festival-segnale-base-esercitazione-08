## Sessione 1 · [25/11/2026]

- Ho chiesto aiuto per completare i dati di eventi e sedi e creare `dati/SCHEMA.md`.
- Ho usato suggerimenti per caricare i JSON in `programma.html` e mostrare il meteo in `info.html`.
- Ho verificato il caricamento, il caso senza eventi, il file sedi mancante e un `sede_id` inesistente.
- Ho verificato anche il messaggio d’errore del meteo e che galleria e mappa continuassero a funzionare.
- Ho modificato il riquadro meteo per mettere temperatura, vento e ora su righe separate e rendere cliccabile la licenza.
- Ho controllato e corretto la pagina Info e luoghi; ho provato il sito in Live Preview.

## Sessione 2 · [02/12/2026]

- Ho convertito i dati di eventi e sedi in CSV, li ho importati in un foglio Google e ho pubblicato sul web le tre schede (`eventi`, `sedi` e `notizie`) in formato CSV.
- Ho aggiornato `programma.html` e il relativo script JavaScript per leggere eventi e sedi dagli indirizzi CSV pubblicati tramite Papa Parse, gestendo gli identificativi come testo.
- Ho chiesto supporto per integrare nella Home (`index.html`, `style.css` e `notizie.js`) la sezione *Notizie da Torino* collegata al CSV della scheda `notizie` (con feed RSS ANSA Piemonte, date in italiano e citazione della fonte).
- Ho verificato in Live Preview l'aggiornamento dei dati dal foglio senza commit, il caso di `sede_id` inesistente, l'assenza di eventi e i messaggi d'errore per indirizzi CSV errati di eventi e notizie.
- Ho aggiornato `dati/SCHEMA.md` e questo resoconto prima di pubblicare le modifiche su GitHub Pages.

## Sessione 3 · [08/12/2026]

- Ho creato il progetto su Supabase e importato i CSV nelle tabelle collegate `sedi` ed `eventi`, configurando chiavi primarie (`int8`), coordinate (`float8`), la chiave esterna `sede_id` verso `sedi.id`, le regole RLS di sola lettura e i permessi `SELECT` per `anon`.
- Ho chiesto supporto per aggiornare `programma.html` e `programma.js` sostituendo Papa Parse con la libreria `supabase-js` da CDN e leggendo eventi e sedi dal database.
- Ho chiesto supporto per aggiornare `info.html` e `galleria.js` in modo da generare dinamicamente da Supabase sia la galleria fotografica (avviando Swiper dopo il caricamento dei dati) sia le schede delle sedi con gli eventi ospitati in ciascuna.
- Ho verificato in Live Preview l'aggiornamento del nome di una sede dal pannello senza commit, il rifiuto di un `sede_id` inesistente grazie alla chiave esterna, l'elenco vuoto rimuovendo temporaneamente la regola RLS e i messaggi d'errore alterando la publishable key.
- Ho aggiornato `dati/SCHEMA.md` e questo resoconto prima di pubblicare le modifiche su GitHub Pages.