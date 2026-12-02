const INDIRIZZO_NOTIZIE =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vQSdaTMTJ-GuLv5hRVj0P4ozYi6RpATdc3JVMSaDbR38lmZi78mH0x0TUM3tTn1kmUpBmi08YfYF743/pub?gid=490853986&single=true&output=csv";

function formattaDataItaliano(valoreData) {
  if (!valoreData) return "Data non disponibile";

  const dataParsed = new Date(valoreData.trim());
  if (Number.isNaN(dataParsed.getTime())) {
    return valoreData.trim();
  }

  return dataParsed.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

async function caricaNotizie() {
  const contenitore = document.getElementById("contenitore-notizie");
  if (!contenitore) return;

  try {
    const risposta = await fetch(INDIRIZZO_NOTIZIE);
    if (!risposta.ok) {
      throw new Error("Risposta non valida dal foglio delle notizie");
    }

    const testoCsv = await risposta.text();
    const risultato = Papa.parse(testoCsv, {
      header: true,
      skipEmptyLines: true
    });

    const notizieValide = risultato.data
      .filter((riga) => riga.titolo && riga.titolo.trim() !== "" && riga.link && riga.link.trim() !== "")
      .slice(0, 5);

    if (notizieValide.length === 0) {
      contenitore.innerHTML = '<p class="news-status">Nessuna notizia disponibile al momento.</p>';
      return;
    }

    const lista = document.createElement("ul");
    lista.className = "news-list";

    notizieValide.forEach((notizia) => {
      const elemento = document.createElement("li");
      elemento.className = "news-item";

      const dataSpan = document.createElement("span");
      dataSpan.className = "news-date";
      dataSpan.textContent = formattaDataItaliano(notizia.data);

      const link = document.createElement("a");
      link.className = "news-link";
      link.href = notizia.link.trim();
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = notizia.titolo.trim();

      elemento.appendChild(dataSpan);
      elemento.appendChild(link);
      lista.appendChild(elemento);
    });

    contenitore.innerHTML = "";
    contenitore.appendChild(lista);
  } catch (errore) {
    console.error("Errore nel caricamento delle notizie:", errore);
    contenitore.innerHTML =
      '<p class="news-status">Le notizie da Torino non sono disponibili al momento. Riprova più tardi.</p>';
  }
}

caricaNotizie();