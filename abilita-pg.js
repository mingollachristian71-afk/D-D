// abilita-pg.js - Gestisce le abilità di classi e razze in locale (zero letture Firebase all'apertura)

const STORAGE_KEY_SCHEDA_PG = "cache_scheda_pg_corrente";

// Popolabile liberamente con le abilità di classi e razze (incluse quelle dell'Artefice)
export const databaseAbilita = [
    // --- ABILITÀ DEL BARBARO ---
    { nome: "Furia", tipo: "Barbaro", categoria: "classe", descrizione: "Entra in una furia feroce: ottieni resistenza ai danni taglienti, contundenti e penetranti, vantaggio alle prove di Forza e bonus ai danni in mischia." },
    { nome: "Difesa Senza Armatura", tipo: "Barbaro", categoria: "classe", descrizione: "Quando non indossi armature, la tua CA è 10 + modificatore di Destrezza + modificatore di Costituzione (puoi usare uno scudo)." },
    { nome: "Attacco Irruento", tipo: "Barbaro", categoria: "classe", descrizione: "Ottieni vantaggio ai tiri per colpire in mischia basati su Forza nel tuo turno, ma i tiri contro di te hanno vantaggio." },
    { nome: "Pericolo Scampato", tipo: "Barbaro", categoria: "classe", descrizione: "Ottieni vantaggio ai tiri salvezza di Destrezza contro effetti che puoi vedere (se non sei accecato, stordito o assordato)." },
    { nome: "Cammino Primitivo", tipo: "Barbaro", categoria: "classe", descrizione: "Scegli una sottoclasse (es. Berserker o Totem Guerriero) che plasma la natura della tua furia." },
    { nome: "Incremento Caratteristica (Barbaro)", tipo: "Barbaro", categoria: "classe", descrizione: "Aumenta i punteggi di caratteristica o ottieni un talento (ai livelli 4, 8, 12, 16 e 19)." },
    { nome: "Attacco Extra", tipo: "Barbaro", categoria: "classe", descrizione: "Puoi attaccare due volte, anziché una, quando effettui l'azione di Attacco nel tuo turno." },
    { nome: "Movimento Veloce", tipo: "Barbaro", categoria: "classe", descrizione: "La tua velocità di movimento aumenta di 3 metri quando non indossi un'armatura pesante." },
    { nome: "Istinto Ferale", tipo: "Barbaro", categoria: "classe", descrizione: "Ottieni vantaggio ai tiri di Iniziativa e puoi agire nel primo turno anche se sorpreso, purché entri in furia." },
    { nome: "Critico Brutale", tipo: "Barbaro", categoria: "classe", descrizione: "Aggiungi dadi extra per i danni dell'arma quando metti a segno un colpo critico in mischia (da 1 a 3 dadi in base al livello)." },
    { nome: "Irremovibile", tipo: "Barbaro", categoria: "classe", descrizione: "Se scendi a 0 PF in furia puoi superare un TS di Costituzione per scendere a 1 PF anziché cadere privo di sensi." },
    { nome: "Furia Persistente", tipo: "Barbaro", categoria: "classe", descrizione: "La tua furia termina solo se cadi privo di sensi o se decidi tu stesso di interromperla." },
    { nome: "Potenza Vigorosa", tipo: "Barbaro", categoria: "classe", descrizione: "Se il totale di una tua prova di Forza è inferiore al tuo punteggio di Forza, puoi usare quel punteggio." },
    { nome: "Campione Primordiale", tipo: "Barbaro", categoria: "classe", descrizione: "I tuoi punteggi di Forza e Costituzione aumentano di 4 e il loro limite massimo passa da 20 a 24." },

    // --- ALTRE CLASSI E RAZZE ---
    { nome: "Ispirazione Bardica", tipo: "Bardo", categoria: "classe", descrizione: "Ispira un alleato permettendogli di aggiungere un d6 a un tiro a sua scelta." },
    { nome: "Imposizione delle Mani", tipo: "Paladino", categoria: "classe", descrizione: "Riserva di potere curativo che guarisce ferite o rimuove malattie." },
    { nome: "Attacco Furtivo", tipo: "Ladro", categoria: "classe", descrizione: "Infliggi danni extra quando colpisci un nemico distratto o hai vantaggio." },
    { nome: "Palla di Fuoco", tipo: "Mago", categoria: "classe", descrizione: "Lancia una sfera infuocata che esplode nell'area bersaglio." },
    { nome: "Scurovisione", tipo: "Elfo", categoria: "razza", descrizione: "Puoi vedere nell'oscurità fioca come se fosse luce viva." },
    { nome: "Resistenza Nanica", tipo: "Nano", categoria: "razza", descrizione: "Vantaggio ai tiri salvezza contro il veleno e resistenza ai danni da veleno." },
    { nome: "Soffio di Ghiaccio", tipo: "Dragonide Bianco", categoria: "razza", descrizione: "Emetti un soffio congelante in un cono che infligge danni da freddo." }
];

let profiloPGCache = {
    classe: "",
    razza: "",
    varianteRazza: ""
};

export function impostaProfiloPGAbilita(datiScheda) {
    if (!datiScheda || typeof datiScheda !== "object") return;
    profiloPGCache = {
        classe: String(datiScheda.classe || "").trim(),
        razza: String(datiScheda.razza || "").trim(),
        varianteRazza: String(datiScheda.varianteRazza || "").trim()
    };
    try {
        localStorage.setItem(STORAGE_KEY_SCHEDA_PG, JSON.stringify(profiloPGCache));
    } catch (_) {}
}

function leggiProfiloPGDaMemoriaOLocale(opzioni = {}) {
    if (opzioni && (opzioni.classe || opzioni.razza || opzioni.varianteRazza)) {
        return {
            classe: String(opzioni.classe || profiloPGCache.classe || "").trim(),
            razza: String(opzioni.razza || profiloPGCache.razza || "").trim(),
            varianteRazza: String(opzioni.varianteRazza || profiloPGCache.varianteRazza || "").trim()
        };
    }

    if (profiloPGCache.classe || profiloPGCache.razza || profiloPGCache.varianteRazza) {
        return { ...profiloPGCache };
    }

    try {
        const raw = localStorage.getItem(STORAGE_KEY_SCHEDA_PG);
        if (raw) {
            const parsed = JSON.parse(raw);
            profiloPGCache = {
                classe: String(parsed.classe || "").trim(),
                razza: String(parsed.razza || "").trim(),
                varianteRazza: String(parsed.varianteRazza || "").trim()
            };
            return { ...profiloPGCache };
        }
    } catch (_) {}

    // Fallback su eventuali variabili globali già presenti in pagina
    const globalePG = window.datiPersonaggioCorrente || window.schedaPGCorrente || window.pgAttuale || {};
    return {
        classe: String(globalePG.classe || "").trim(),
        razza: String(globalePG.razza || "").trim(),
        varianteRazza: String(globalePG.varianteRazza || "").trim()
    };
}

function corrispondeProfiloPG(item, profilo) {
    const tipo = String(item.tipo || "").toLowerCase().trim();
    const categoria = String(item.categoria || "").toLowerCase().trim();

    const classePG = profilo.classe.toLowerCase().trim();
    const razzaPG = profilo.razza.toLowerCase().trim();
    const variantePG = profilo.varianteRazza.toLowerCase().trim();

    const matchClasse = classePG !== "" && tipo === classePG;
    const matchRazza =
        (razzaPG !== "" && tipo === razzaPG) ||
        (variantePG !== "" && tipo === variantePG);

    // Se la categoria è esplicita, rispetta la corrispondenza col proprio profilo
    if (categoria === "classe") return matchClasse;
    if (categoria === "razza") return matchRazza;
    return matchClasse || matchRazza;
}

export function apriSchermataAbilita(isMaster = false, opzioni = {}) {
    const masterMode = Boolean(isMaster);
    const profiloPG = leggiProfiloPGDaMemoriaOLocale(opzioni);

    let modalAbilita = document.getElementById("modal-abilita");

    if (!modalAbilita) {
        modalAbilita = document.createElement("div");
        modalAbilita.id = "modal-abilita";
        modalAbilita.style.cssText = `
            position: fixed; top: 10%; left: 10%; width: 80%; height: 80%;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            box-shadow: 0 0 20px rgba(0,0,0,0.8); z-index: 1000; overflow-y: auto;
            font-family: sans-serif;
        `;
        document.body.appendChild(modalAbilita);
    }

    const baseDisponibili = masterMode
        ? databaseAbilita
        : databaseAbilita.filter(item => corrispondeProfiloPG(item, profiloPG));

    const badgeProfiloHtml = !masterMode
        ? `<div style="margin-bottom: 12px; font-size: 13px; color: #ccc; background: #2a2a2a; padding: 8px 12px; border-radius: 6px; border: 1px solid #444;">
               <b>Il tuo profilo:</b>
               <span style="color: #ffcc00;">Classe: ${profiloPG.classe || "Non impostata"}</span> •
               <span style="color: #66ccff;">Razza: ${profiloPG.razza || "Non impostata"}${profiloPG.varianteRazza ? ` (${profiloPG.varianteRazza})` : ""}</span>
           </div>`
        : "";

    const contenutoHTML = `
        ${badgeProfiloHtml}
        <div style="display: flex; gap: 16px; margin-bottom: 16px; flex-wrap: wrap;">
            <div style="flex: 1; min-width: 180px;">
                <label for="ricerca-classe" style="display: block; margin-bottom: 5px; color: #4da6ff; font-weight: bold;">Cerca Classe / Tag:</label>
                <input type="text" id="ricerca-classe" placeholder="${masterMode ? "Es. Barbaro, Artefice..." : (profiloPG.classe || "Es. Barbaro...")}" style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
            <div style="flex: 1; min-width: 180px;">
                <label for="ricerca-razza" style="display: block; margin-bottom: 5px; color: #4da6ff; font-weight: bold;">Cerca Razza / Tag:</label>
                <input type="text" id="ricerca-razza" placeholder="${masterMode ? "Es. Elfo, Nano, Dragonide Bianco..." : (profiloPG.razza || "Es. Elfo...")}" style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
            <div style="flex: 1.2; min-width: 200px;">
                <label for="ricerca-testo-abilita" style="display: block; margin-bottom: 5px; color: #ffcc00; font-weight: bold;">Cerca Nome o Descrizione:</label>
                <input type="text" id="ricerca-testo-abilita" placeholder="Es. Furia, Scurovisione, Infusioni..." style="width: 100%; padding: 8px; font-size: 14px; border-radius: 5px; border: 1px solid #555; background: #333; color: white; box-sizing: border-box;">
            </div>
        </div>

        <div id="risultati-ricerca-libera"></div>
    `;

    modalAbilita.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px;">
            <h2 style="margin: 0;">${masterMode ? "Database Globale Abilità (Master)" : "Le Tue Abilità (Classe e Razza)"}</h2>
            <button id="chiudi-abilita" style="background: #d9534f; color: white; border: none; padding: 5px 10px; cursor: pointer; border-radius: 4px;">Chiudi</button>
        </div>
        <div style="margin-top: 15px;">
            ${contenutoHTML}
        </div>
    `;

    modalAbilita.style.display = "block";

    document.getElementById("chiudi-abilita").addEventListener("click", () => {
        modalAbilita.style.display = "none";
    });

    const contenitoreRisultati = document.getElementById("risultati-ricerca-libera");
    const inputClasse = document.getElementById("ricerca-classe");
    const inputRazza = document.getElementById("ricerca-razza");
    const inputTesto = document.getElementById("ricerca-testo-abilita");

    function renderizzaLista() {
        const testoClasse = (inputClasse?.value || "").toLowerCase().trim();
        const testoRazza = (inputRazza?.value || "").toLowerCase().trim();
        const testoLibero = (inputTesto?.value || "").toLowerCase().trim();

        const filtrati = baseDisponibili.filter(item => {
            const tipoItem = String(item.tipo || "").toLowerCase();
            const catItem = String(item.categoria || "").toLowerCase();
            const nomeItem = String(item.nome || "").toLowerCase();
            const descItem = String(item.descrizione || "").toLowerCase();

            let okClasseORazza = true;
            if (testoClasse !== "" || testoRazza !== "") {
                const matchC = testoClasse !== "" && tipoItem.includes(testoClasse);
                const matchR = testoRazza !== "" && tipoItem.includes(testoRazza);
                if (testoClasse !== "" && testoRazza !== "") {
                    okClasseORazza = matchC || matchR;
                } else if (testoClasse !== "") {
                    okClasseORazza = matchC;
                } else {
                    okClasseORazza = matchR;
                }
            }

            const okLibero =
                testoLibero === "" ||
                nomeItem.includes(testoLibero) ||
                descItem.includes(testoLibero) ||
                tipoItem.includes(testoLibero) ||
                catItem.includes(testoLibero);

            return okClasseORazza && okLibero;
        });

        if (filtrati.length === 0) {
            contenitoreRisultati.innerHTML = `
                <p style="color: #aaa; font-size: 14px;">
                    ${!masterMode && (!profiloPG.classe && !profiloPG.razza)
                        ? "Apri prima la tua Scheda Personaggio così il browser salva la tua Classe e Razza, oppure aggiungi abilità in abilita-pg.js."
                        : "Nessuna abilità trovata con i filtri attuali."}
                </p>
            `;
            return;
        }

        contenitoreRisultati.innerHTML = filtrati.map(item => {
            const badgeCategoria = item.categoria
                ? `<span style="font-size: 11px; color: #ffcc00; background: #333; border: 1px solid #555; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.categoria}</span>`
                : "";
            return `
                <div class="abilita-filtro-item" data-tipo="${String(item.tipo || "").toLowerCase()}" style="margin-bottom: 15px; background: #2a2a2a; padding: 12px; border-radius: 5px; border-left: 4px solid #4da6ff;">
                    <h3 style="margin: 0 0 5px 0;">
                        ${item.nome}
                        <span style="font-size: 12px; color: #fff; background: #444; padding: 2px 6px; border-radius: 4px; margin-left: 6px;">${item.tipo}</span>
                        ${badgeCategoria}
                    </h3>
                    <p style="margin: 0;">${item.descrizione}</p>
                </div>
            `;
        }).join("");
    }

    inputClasse?.addEventListener("input", renderizzaLista);
    inputRazza?.addEventListener("input", renderizzaLista);
    inputTesto?.addEventListener("input", renderizzaLista);

    renderizzaLista();
}
