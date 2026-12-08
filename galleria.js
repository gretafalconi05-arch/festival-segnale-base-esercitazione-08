const SUPABASE_URL = "https://tcppvngqgrointlvjsgs.supabase.co";
const SUPABASE_KEY = "sb_publishable_OKW7LfgieVypIEA1lCZZOA_D59W1WDQ";

const database = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const statoGalleria = document.querySelector("#galleria-stato");
const contenitoreGalleria = document.querySelector("#venue-gallery");
const wrapperGalleria = document.querySelector("#galleria-wrapper");

const statoSedi = document.querySelector("#sedi-stato");
const contenitoreSedi = document.querySelector("#venue-addresses");

function aggiungiTesto(genitore, tag, testo, classe) {
  const elemento = document.createElement(tag);
  elemento.textContent = testo;

  if (classe) {
    elemento.className = classe;
  }

  genitore.append(elemento);
  return elemento;
}

function creaSlide(sede) {
  const slide = document.createElement("div");
  slide.className = "swiper-slide";

  const figure = document.createElement("figure");
  figure.className = "venue-slide";

  const immagine = document.createElement("img");
  immagine.src = sede.immagine;
  immagine.alt = sede.immagine_alt;
  immagine.width = 1200;
  immagine.height = 675;
  figure.append(immagine);

  const didascalia = document.createElement("figcaption");
  aggiungiTesto(didascalia, "h3", sede.luogo);
  aggiungiTesto(
    didascalia,
    "p",
    `${sede.indirizzo} · ${sede.nome} nel festival immaginario.`
  );

  figure.append(didascalia);
  slide.append(figure);
  return slide;
}

function avviaSwiper() {
  new Swiper(".venue-swiper", {
    slidesPerView: 1,
    spaceBetween: 24,
    rewind: true,
    autoplay: false,
    navigation: {
      prevEl: ".gallery-prev",
      nextEl: ".gallery-next"
    },
    pagination: {
      el: ".gallery-count",
      type: "fraction"
    },
    a11y: {
      prevSlideMessage: "Fotografia precedente",
      nextSlideMessage: "Fotografia successiva"
    }
  });
}

function creaSchedaSede(sede, eventi) {
  const scheda = document.createElement("article");
  scheda.className = "venue-address";

  aggiungiTesto(scheda, "h3", sede.luogo);
  aggiungiTesto(scheda, "p", `${sede.nome} nel progetto`, "event-meta");
  aggiungiTesto(scheda, "p", sede.indirizzo);

  const linkP = document.createElement("p");
  const link = document.createElement("a");
  link.href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(sede.indirizzo)}`;
  link.textContent = `Indicazioni per ${sede.luogo}`;
  linkP.append(link);
  scheda.append(linkP);

  const eventiSede = eventi.filter((evento) => evento.sede_id === sede.id);

  if (eventiSede.length === 0) {
    aggiungiTesto(scheda, "p", "Nessun evento in programma in questa sede.");
  } else {
    aggiungiTesto(scheda, "p", "Eventi in questa sede:", "event-meta");
    const lista = document.createElement("ul");

    eventiSede.forEach((evento) => {
      const voce = document.createElement("li");
      voce.textContent = `${evento.titolo} (${evento.data}, ${evento.orario})`;
      lista.append(voce);
    });

    scheda.append(lista);
  }

  return scheda;
}

async function caricaInfoLuoghi() {
  try {
    const [rispostaSedi, rispostaEventi] = await Promise.all([
      database.from("sedi").select("*").order("id"),
      database.from("eventi").select("*").order("id")
    ]);

    if (rispostaSedi.error) {
      throw rispostaSedi.error;
    }

    if (rispostaEventi.error) {
      throw rispostaEventi.error;
    }

    const sedi = rispostaSedi.data;
    const eventi = rispostaEventi.data;

    if (sedi.length === 0) {
      statoGalleria.textContent = "Nessuna sede disponibile.";
      statoSedi.textContent = "Nessuna sede disponibile.";
      return;
    }

    sedi.forEach((sede) => {
      wrapperGalleria.append(creaSlide(sede));
      contenitoreSedi.append(creaSchedaSede(sede, eventi));
    });

    statoGalleria.textContent = "";
    statoSedi.textContent = "";
    contenitoreGalleria.hidden = false;

    // Avviamo Swiper solo dopo aver inserito tutte le fotografie nel DOM.
    avviaSwiper();
  } catch (errore) {
    statoGalleria.textContent =
      "La galleria delle sedi non è disponibile al momento.";
    statoSedi.textContent =
      "L'elenco delle sedi non è disponibile al momento.";
  }
}

caricaInfoLuoghi();