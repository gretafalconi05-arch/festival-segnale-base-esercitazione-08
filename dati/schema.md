# Schema dei dati — Segnale

## Entità e campi

### Evento

Un evento è un appuntamento del programma (tabella `eventi` su Supabase).

| Campo | Tipo (su Supabase) | Esempio |
|---|---|---|
| `id` | intero (`int8`, chiave primaria) | `1` |
| `titolo` | testo (`text`) | `"Lettere in movimento"` |
| `data` | testo (`text`), formato `YYYY-MM-DD` | `"2026-06-12"` |
| `orario` | testo (`text`), formato `HH:MM` | `"10:00"` |
| `categoria` | testo (`text`) | `"Incontro"` |
| `descrizione` | testo (`text`) | `"Un incontro su tipografia, ritmo e comunicazione visiva."` |
| `immagine` | testo (`text`), percorso del file | `"assets/lettere-in-movimento.svg"` |
| `immagine_alt` | testo (`text`) | `"Lettere geometriche disposte su una griglia"` |
| `sede_id` | intero (`int8`, chiave esterna verso `sedi.id`) | `1` |

### Sede

Una sede è un luogo in cui si svolgono gli eventi (tabella `sedi` su Supabase).

| Campo | Tipo (su Supabase) | Esempio |
|---|---|---|
| `id` | intero (`int8`, chiave primaria) | `1` |
| `nome` | testo (`text`) | `"Officina Nord — Sede centrale"` |
| `luogo` | testo (`text`) | `"Politecnico, sede centrale"` |
| `indirizzo` | testo (`text`) | `"Corso Duca degli Abruzzi 24, Torino"` |
| `immagine` | testo (`text`), percorso del file | `"assets/luoghi/sede-centrale.jpg"` |
| `immagine_alt` | testo (`text`) | `"Facciata della sede centrale del Politecnico..."` |
| `latitudine` | decimale (`float8`) | `45.0623` |
| `longitudine` | decimale (`float8`) | `7.6625` |

### Notizia

Una notizia proviene dal feed RSS di ANSA Piemonte tramite la funzione `IMPORTFEED` nella scheda `notizie` del foglio Google.

| Campo | Tipo (nel CSV) | Esempio |
|---|---|---|
| `titolo` | testo | `"Torino, al via la rassegna dedicata al design"` |
| `link` | testo (URL) | `"https://www.ansa.it/piemonte/..."` |
| `data` | testo (data di pubblicazione) | `"2026-12-02 10:30:00"` |

## Chiavi, relazione e sicurezza

- **Chiavi primarie:** `eventi.id` e `sedi.id` sono chiavi primarie (`int8`), univoche nella rispettiva tabella e stabili.
- **Chiave esterna:** `eventi.sede_id` è un vincolo di chiave esterna (`foreign key`) che fa riferimento a `sedi.id`. Il database rifiuta automaticamente qualsiasi inserimento o modifica con un `sede_id` che non corrisponde a una sede esistente. Una sede ospita zero o più eventi (nel codice rimane comunque gestito il fallback «Sede da definire»).
- **Regole di accesso (RLS) e permessi:** su entrambe le tabelle `sedi` ed `eventi` è attiva la *Row Level Security* con una policy di sola lettura per tutti (`SELECT`, condizione `true`) e il permesso `GRANT SELECT ... TO anon`. Nessuna regola consente inserimenti, modifiche o cancellazioni pubbliche.

## Fonte dati e aggiornamento

I dati di **eventi** e **sedi** risiedono in un database **PostgreSQL su Supabase** (tabelle `sedi` ed `eventi`). I file `dati/eventi.csv` e `dati/sedi.csv` nella repository restano come riferimento iniziale per l'importazione. Le notizie facoltative restano pubblicate in CSV dal foglio Google.

Chi cura il sito aggiorna eventi e sedi direttamente dal pannello **Table Editor** di Supabase: le modifiche diventano immediatamente visibili sul sito pubblico senza bisogno di modificare il codice né di effettuare commit.

## Che cosa mostrano le pagine

- **Home (`index.html`):** legge il CSV pubblicato della scheda `notizie` tramite Papa Parse e mostra nel riquadro *Notizie da Torino* fino a cinque notizie con data in italiano, titolo collegato all'articolo originale e citazione della fonte ANSA Piemonte.
- **Programma (`programma.html`):** interroga le tabelle `eventi` e `sedi` su Supabase tramite `supabase-js` e mostra per ogni evento titolo, data, orario, categoria, descrizione, immagine e nome della sede collegata.
- **Info e luoghi (`info.html`):** interroga le tabelle `sedi` ed `eventi` su Supabase tramite `supabase-js` per generare dinamicamente la galleria fotografica Swiper (avviata dopo il caricamento dei dati) e le schede delle sedi con indirizzo, indicazioni e l'elenco degli eventi ospitati in ciascuna sede.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        int8 id PK
        text nome
        text luogo
        text indirizzo
        text immagine
        text immagine_alt
        float8 latitudine
        float8 longitudine
    }

    EVENTO {
        int8 id PK
        text titolo
        text data
        text orario
        text categoria
        text descrizione
        text immagine
        text immagine_alt
        int8 sede_id FK
    }