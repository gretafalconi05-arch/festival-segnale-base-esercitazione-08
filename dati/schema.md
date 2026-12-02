# Schema dei dati — Segnale

## Entità e campi

### Evento

Un evento è un appuntamento del programma (scheda `eventi` del foglio Google).

| Campo | Tipo (nel CSV) | Esempio |
|---|---|---|
| `id` | testo (identificativo numerico) | `"1"` |
| `titolo` | testo | `"Lettere in movimento"` |
| `data` | testo, formato `YYYY-MM-DD` | `"2026-06-12"` |
| `orario` | testo, formato `HH:MM` | `"10:00"` |
| `categoria` | testo | `"Incontro"` |
| `descrizione` | testo | `"Un incontro su tipografia, ritmo e comunicazione visiva."` |
| `immagine` | testo, percorso del file | `"assets/lettere-in-movimento.svg"` |
| `immagine_alt` | testo | `"Lettere geometriche disposte su una griglia"` |
| `sede_id` | testo (identificativo numerico) | `"1"` |

### Sede

Una sede è un luogo in cui si svolgono gli eventi (scheda `sedi` del foglio Google).

| Campo | Tipo (nel CSV) | Esempio |
|---|---|---|
| `id` | testo (identificativo numerico) | `"1"` |
| `nome` | testo | `"Officina Nord — Sede centrale"` |
| `indirizzo` | testo | `"Corso Duca degli Abruzzi 24, Torino"` |

### Notizia

Una notizia proviene dal feed RSS di ANSA Piemonte tramite la funzione `IMPORTFEED` nella scheda `notizie` del foglio Google.

| Campo | Tipo (nel CSV) | Esempio |
|---|---|---|
| `titolo` | testo | `"Torino, al via la rassegna dedicata al design"` |
| `link` | testo (URL) | `"https://www.ansa.it/piemonte/..."` |
| `data` | testo (data di pubblicazione) | `"2026-12-02 10:30:00"` |

## Chiavi e relazione

`Evento.id` e `Sede.id` sono chiavi primarie: sono univoche nella rispettiva entità e stabili. Poiché i dati vengono letti da file CSV pubblicati sul web, tutti i valori arrivano come testo.

`Evento.sede_id` è una chiave esterna che fa riferimento a `Sede.id`. Una sede può ospitare più eventi; ogni evento si svolge in una sede (se `sede_id` non corrisponde ad alcuna sede, viene mostrato «Sede da definire»).

## Fonte dati e aggiornamento

I dati risiedono in un **foglio di calcolo Google** suddiviso nelle schede `eventi` (6 righe), `sedi` (3 righe) e `notizie` (fino a 5 righe aggiornate dal feed RSS), ciascuna pubblicata sul web in formato **CSV**. I file `dati/eventi.json`, `dati/sedi.json`, `dati/eventi.csv` e `dati/sedi.csv` nella repository restano come copia locale, ma non vengono più letti dal sito.

Chi cura il sito aggiorna i dati direttamente nelle celle del foglio Google: le modifiche diventano visibili sul sito pubblico senza bisogno di modificare il codice né di effettuare commit.

## Che cosa mostrano le pagine

- **Home (`index.html`):** legge il CSV pubblicato della scheda `notizie` tramite Papa Parse e mostra nel riquadro *Notizie da Torino* fino a cinque notizie con data in italiano, titolo collegato all'articolo originale e citazione della fonte ANSA Piemonte.
- **Programma (`programma.html`):** legge i CSV pubblicati delle schede `eventi` e `sedi` tramite Papa Parse e mostra per ogni evento titolo, data, orario, categoria, descrizione, immagine e nome della sede collegata.
- **Info e luoghi (`info.html`):** presenta le sedi, la mappa e le informazioni per raggiungerle.

## Schema Evento–Sede

```mermaid
erDiagram
    SEDE ||--o{ EVENTO : ospita

    SEDE {
        string id PK
        string nome
        string indirizzo
    }

    EVENTO {
        string id PK
        string titolo
        string data
        string orario
        string categoria
        string descrizione
        string immagine
        string immagine_alt
        string sede_id FK
    }