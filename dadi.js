// dadi.js - Gestisce la modale di selezione, tiro dei dadi e monitoraggio in tempo reale via Firebase

import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const TIPI_DADI = [4, 6, 8, 10, 12, 20, 100];

let unsubscribeLanci = null;
let statoConnessione = {
    database: null,
    stanzaId: "",
    mioNome: ""
};
let ultimiPartecipanti = {};
let ultimiLanci = {};

function estraiIdStanzaFallback() {
    const daUrl = new URLSearchParams(window.location.search).get("stanza");
    if (daUrl) return String(daUrl).trim();
    return String(
        localStorage.getItem("idStanzaPredefinita") ||
        localStorage.getItem("stanzaIdAttuale") ||
        localStorage.getItem("ultimaStanzaDnd") ||
        ""
    ).trim();
}

function normalizzaConnessione(arg1, arg2, arg3) {
    if (arg1 && typeof arg1 === "object" && typeof arg1.ref === "undefined") {
        return {
            database: arg1,
            stanzaId: String(arg2 || "").trim() || estraiIdStanzaFallback(),
            mioNome: String(arg3 || "").trim() || String(localStorage.getItem("mioNomeDnd") || "").trim()
        };
    }

    if (typeof arg1 === "string" && !arg2) {
        return {
            database: getDatabase(),
            stanzaId: estraiIdStanzaFallback(),
            mioNome: arg1.trim() || String(localStorage.getItem("mioNomeDnd") || "").trim()
        };
    }

    return {
        database: arg1 || getDatabase(),
        stanzaId: String(arg2 || "").trim() || estraiIdStanzaFallback(),
        mioNome: String(arg3 || "").trim() || String(localStorage.getItem("mioNomeDnd") || "").trim()
    };
}

function formattaDettaglioLancio(datiLancio) {
    if (!datiLancio || typeof datiLancio !== "object") {
        return {
            haLanciato: false,
            dadiTesto: "Nessun dado tirato",
            risultatiHtml: `<span style="color: #777; font-size: 12px;">In attesa di un lancio...</span>`,
            somma: null,
            oraTesto: ""
        };
    }

    const righe = Array.isArray(datiLancio.dettagli) ? datiLancio.dettagli : [];
    const dadiTesto = righe.length > 0
        ? righe.map(r => `${r.qta}d${r.facce}`).join(", ")
        : (datiLancio.dadiTesto || "Lancio");

    const risultatiHtml = righe.length > 0
        ? righe.map(r => {
            const lista = Array.isArray(r.tiri) ? r.tiri.join(", ") : "";
            return `<div style="font-size: 12px; color: #ddd; margin-top: 2px;"><b>${r.qta}d${r.facce}:</b> [${lista}] <span style="color: #ffcc00;">(${r.somma})</span></div>`;
        }).join("")
        : `<div style="font-size: 12px; color: #ddd;">${datiLancio.risultatiTesto || ""}</div>`;

    const somma = typeof datiLancio.totale === "number" ? datiLancio.totale : null;
    const oraTesto = datiLancio.timestamp
        ? new Date(datiLancio.timestamp).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
        : "";

    return {
        haLanciato: true,
        dadiTesto,
        risultatiHtml,
        somma,
        oraTesto
    };
}

function renderizzaPannelloLivePartecipanti() {
    const listaEl = document.getElementById("lista-lanci-live");
    if (!listaEl) return;

    const partecipantiMap = new Map();

    // Aggiunge tutti i giocatori e il Master registrati nella stanza
    if (ultimiPartecipanti && typeof ultimiPartecipanti === "object") {
        Object.entries(ultimiPartecipanti).forEach(([nome, ruolo]) => {
            if (!nome) return;
            partecipantiMap.set(nome, {
                nome,
                isMaster: nome === "Master" || ruolo === "Master"
            });
        });
    }

    // Include eventuali utenti presenti in lanciDadi anche se non elencati in giocatori
    if (ultimiLanci && typeof ultimiLanci === "object") {
        Object.keys(ultimiLanci).forEach(nome => {
            if (!nome) return;
            if (!partecipantiMap.has(nome)) {
                partecipantiMap.set(nome, {
                    nome,
                    isMaster: nome === "Master"
                });
            }
        });
    }

    // Assicura che l'utente corrente compaia sempre se ha un nome
    if (statoConnessione.mioNome && !partecipantiMap.has(statoConnessione.mioNome)) {
        partecipantiMap.set(statoConnessione.mioNome, {
            nome: statoConnessione.mioNome,
            isMaster: statoConnessione.mioNome === "Master"
        });
    }

    const elenco = Array.from(partecipantiMap.values()).sort((a, b) => {
        if (a.isMaster && !b.isMaster) return -1;
        if (!a.isMaster && b.isMaster) return 1;
        return a.nome.localeCompare(b.nome, "it");
    });

    if (elenco.length === 0) {
        listaEl.innerHTML = `<div style="color: #999; font-size: 13px;">Nessun partecipante rilevato in tempo reale.</div>`;
        return;
    }

    listaEl.innerHTML = elenco.map(partecipante => {
        const datiLancio = (ultimiLanci && ultimiLanci[partecipante.nome]) || null;
        const info = formattaDettaglioLancio(datiLancio);
        const isTu = statoConnessione.mioNome && partecipante.nome === statoConnessione.mioNome;
        const badgeRuolo = partecipante.isMaster
            ? `<span style="background: #5a3e00; color: #ffcc00; border: 1px solid #ffcc00; font-size: 10px; font-weight: bold; padding: 1px 6px; border-radius: 4px;">MASTER</span>`
            : `<span style="background: #1b2f3d; color: #66ccff; border: 1px solid #66ccff; font-size: 10px; font-weight: bold; padding: 1px 6px; border-radius: 4px;">GIOCATORE</span>`;

        return `
            <div style="background: #272727; border: 1px solid ${isTu ? "#ffcc00" : "#444"}; border-radius: 8px; padding: 11px 13px; display: flex; flex-direction: column; gap: 6px;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                        <span style="font-weight: bold; font-size: 15px; color: #fff;">${partecipante.nome}</span>
                        ${badgeRuolo}
                        ${isTu ? `<span style="font-size: 11px; color: #7bed9f;">(Tu)</span>` : ""}
                    </div>
                    ${info.oraTesto ? `<span style="font-size: 11px; color: #999;">${info.oraTesto}</span>` : ""}
                </div>

                <div style="font-size: 12px; color: #ff9900;">
                    <b>Dadi:</b> <span style="color: #eee; font-weight: normal;">${info.dadiTesto}</span>
                </div>

                <div>${info.risultatiHtml}</div>

                <div style="margin-top: 2px; padding-top: 6px; border-top: 1px dashed #3f3f3f; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 12px; color: #aaa;">Somma totale</span>
                    <span style="font-size: 15px; font-weight: bold; color: ${info.somma !== null ? "#7bed9f" : "#666"};">
                        ${info.somma !== null ? info.somma : "-"}
                    </span>
                </div>
            </div>
        `;
    }).join("");
}

function avviaAscoltoTempoReale() {
    if (typeof unsubscribeLanci === "function") {
        unsubscribeLanci();
        unsubscribeLanci = null;
    }

    const statoLiveEl = document.getElementById("stato-connessione-dadi-live");
    const { database, stanzaId } = statoConnessione;

    if (!database || !stanzaId) {
        if (statoLiveEl) {
            statoLiveEl.style.color = "#ff7675";
            statoLiveEl.textContent = "Stanza non rilevata: impossibile sincronizzare i lanci in tempo reale.";
        }
        renderizzaPannelloLivePartecipanti();
        return;
    }

    if (statoLiveEl) {
        statoLiveEl.style.color = "#7bed9f";
        statoLiveEl.textContent = `Live attivo • Stanza ${stanzaId}`;
    }

    const stanzaRef = ref(database, `stanze/${stanzaId}`);
    unsubscribeLanci = onValue(stanzaRef, (snapshot) => {
        const datiStanza = snapshot.val() || {};
        ultimiPartecipanti = (datiStanza.giocatori && typeof datiStanza.giocatori === "object")
            ? datiStanza.giocatori
            : {};
        ultimiLanci = (datiStanza.lanciDadi && typeof datiStanza.lanciDadi === "object")
            ? datiStanza.lanciDadi
            : {};

        renderizzaPannelloLivePartecipanti();
    }, (error) => {
        console.error("Errore ascolto lanci dadi in tempo reale:", error);
        if (statoLiveEl) {
            statoLiveEl.style.color = "#ff7675";
            statoLiveEl.textContent = "Errore di connessione live con Firebase.";
        }
    });
}

async function salvaLancioSuFirebase(dettagli, totale) {
    const { database, stanzaId, mioNome } = statoConnessione;
    if (!database || !stanzaId || !mioNome) return;

    const payload = {
        autore: mioNome,
        dadiTesto: dettagli.map(r => `${r.qta}d${r.facce}`).join(", "),
        dettagli,
        totale,
        timestamp: Date.now()
    };

    try {
        await set(ref(database, `stanze/${stanzaId}/lanciDadi/${mioNome}`), payload);
    } catch (error) {
        console.error("Errore salvataggio lancio dadi su Firebase:", error);
    }
}

export function apriSchermataDadi(arg1, arg2, arg3) {
    statoConnessione = normalizzaConnessione(arg1, arg2, arg3);

    let modalDadi = document.getElementById('modal-lancio-dadi');

    if (!modalDadi) {
        modalDadi = document.createElement('div');
        modalDadi.id = 'modal-lancio-dadi';
        modalDadi.style.cssText = `
            position: fixed; top: 6%; left: 6%; width: 88%; max-width: 1040px; height: 88vh;
            background: #222; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #4c4c4c; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 2000; font-family: sans-serif; box-sizing: border-box;
            display: flex; flex-direction: column;
        `;

        modalDadi.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 10px; gap: 12px;">
                <div>
                    <h2 style="margin: 0; font-size: 20px; color: #ffcc00;">Lancio Dadi</h2>
                    <div id="stato-connessione-dadi-live" style="font-size: 11px; color: #7bed9f; margin-top: 2px;">In attesa di connessione...</div>
                </div>
                <button id="chiudi-dadi" type="button" style="background: #d9534f; color: white; border: none; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>

            <div style="flex: 1; overflow-y: auto; margin-top: 14px; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; align-items: start;">
                <!-- Colonna Sinistra: Selezione e Tiro -->
                <div style="background: #262626; border: 1px solid #3f3f3f; border-radius: 8px; padding: 14px;">
                    <p style="font-size: 13px; color: #bbb; margin: 0 0 12px 0;">Seleziona la quantità per ogni tipo di dado che desideri tirare:</p>

                    <div id="lista-selettori-dadi" style="display: flex; flex-direction: column; gap: 8px;"></div>

                    <button id="btn-esegui-lancio" type="button" style="width: 100%; margin-top: 16px; background: #f0ad4e; color: #222; border: none; padding: 11px; font-weight: bold; font-size: 15px; border-radius: 5px; cursor: pointer;">Tira i Dadi!</button>

                    <div id="risultato-dadi-container" style="margin-top: 16px; border-top: 1px solid #444; padding-top: 12px; display: none;">
                        <h3 style="margin: 0 0 8px 0; font-size: 15px; color: #ff9900;">Ultimo Tuo Lancio:</h3>
                        <div id="box-risultati" style="background: #141414; padding: 10px; border-radius: 5px; font-size: 14px; min-height: 36px; word-break: break-word;"></div>
                    </div>
                </div>

                <!-- Colonna Destra: Monitoraggio in tempo reale Master e Giocatori -->
                <div style="background: #1b1b1b; border: 1.5px solid #555; border-radius: 8px; padding: 14px; display: flex; flex-direction: column; gap: 10px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #383838; padding-bottom: 8px;">
                        <h3 style="margin: 0; font-size: 16px; color: #ffcc00;">Lanci in Tempo Reale</h3>
                        <span style="font-size: 11px; color: #aaa;">Master &amp; Giocatori</span>
                    </div>

                    <div id="lista-lanci-live" style="display: flex; flex-direction: column; gap: 10px;">
                        <div style="color: #aaa; font-size: 13px;">Caricamento partecipanti e lanci...</div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modalDadi);

        document.getElementById('chiudi-dadi').addEventListener('click', () => {
            modalDadi.style.display = 'none';
            if (typeof unsubscribeLanci === "function") {
                unsubscribeLanci();
                unsubscribeLanci = null;
            }
        });

        const containerSelettori = document.getElementById('lista-selettori-dadi');
        TIPI_DADI.forEach(facce => {
            const riga = document.createElement('div');
            riga.style.cssText = `
                display: flex; justify-content: space-between; align-items: center;
                background: #2e2e2e; padding: 7px 12px; border-radius: 6px; border: 1px solid #444;
            `;
            riga.innerHTML = `
                <span style="font-weight: bold; font-size: 15px; color: #ffcc00;">d${facce}</span>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button type="button" class="btn-meno" data-facce="${facce}" style="background: #444; color: #fff; border: none; width: 28px; height: 28px; border-radius: 4px; font-weight: bold; cursor: pointer;">-</button>
                    <span id="qta-d${facce}" style="width: 24px; text-align: center; font-weight: bold; font-size: 15px;">0</span>
                    <button type="button" class="btn-piu" data-facce="${facce}" style="background: #444; color: #fff; border: none; width: 28px; height: 28px; border-radius: 4px; font-weight: bold; cursor: pointer;">+</button>
                </div>
            `;
            containerSelettori.appendChild(riga);
        });

        modalDadi.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-piu') || e.target.classList.contains('btn-meno')) {
                const facce = e.target.getAttribute('data-facce');
                const spanQta = document.getElementById(`qta-d${facce}`);
                let qta = parseInt(spanQta.textContent, 10) || 0;

                if (e.target.classList.contains('btn-piu')) {
                    qta++;
                } else if (e.target.classList.contains('btn-meno') && qta > 0) {
                    qta--;
                }
                spanQta.textContent = qta;
            }
        });

        document.getElementById('btn-esegui-lancio').addEventListener('click', () => {
            const boxRisultati = document.getElementById('box-risultati');
            const containerRisultati = document.getElementById('risultato-dadi-container');

            let htmlRisultati = "";
            let totaleGenerale = 0;
            const dettagliLancio = [];

            TIPI_DADI.forEach(facce => {
                const qta = parseInt(document.getElementById(`qta-d${facce}`).textContent, 10) || 0;
                if (qta > 0) {
                    const singoliTiri = [];
                    let sommaParziale = 0;

                    for (let i = 0; i < qta; i++) {
                        const tiro = Math.floor(Math.random() * facce) + 1;
                        singoliTiri.push(tiro);
                        sommaParziale += tiro;
                    }

                    totaleGenerale += sommaParziale;
                    dettagliLancio.push({
                        facce,
                        qta,
                        tiri: singoliTiri,
                        somma: sommaParziale
                    });

                    htmlRisultati += `<div style="margin-bottom: 6px;"><b>${qta}d${facce}:</b> [${singoliTiri.join(', ')}] <span style="color: #ffcc00;">(Somma: ${sommaParziale})</span></div>`;
                }
            });

            if (dettagliLancio.length === 0) {
                alert("Seleziona almeno un dado da tirare!");
                return;
            }

            htmlRisultati += `<div style="margin-top: 10px; border-top: 1px dashed #555; padding-top: 6px; font-size: 16px; color: #5bc0de;"><b>Totale Complessivo: ${totaleGenerale}</b></div>`;

            boxRisultati.innerHTML = htmlRisultati;
            containerRisultati.style.display = 'block';

            // Aggiorna subito il riquadro locale e sincronizza su Firebase per tutti gli altri
            if (statoConnessione.mioNome) {
                ultimiLanci = {
                    ...ultimiLanci,
                    [statoConnessione.mioNome]: {
                        autore: statoConnessione.mioNome,
                        dadiTesto: dettagliLancio.map(r => `${r.qta}d${r.facce}`).join(", "),
                        dettagli: dettagliLancio,
                        totale: totaleGenerale,
                        timestamp: Date.now()
                    }
                };
                renderizzaPannelloLivePartecipanti();
            }

            salvaLancioSuFirebase(dettagliLancio, totaleGenerale);
        });
    }

    modalDadi.style.display = 'flex';
    avviaAscoltoTempoReale();
}
