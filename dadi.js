// dadi.js - Gestisce la modale di selezione, tiro dei dadi e monitoraggio in tempo reale via Firebase

import { getDatabase, ref, set, get, onValue } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";

const TIPI_DADI = [4, 6, 8, 10, 12, 20, 100];
const TTL_PARTECIPANTI_MS = 10 * 60 * 1000; // 10 minuti di cache localStorage per i giocatori

let unsubscribeLanci = null;
let statoConnessione = {
    database: null,
    stanzaId: "",
    mioNome: ""
};
let ultimiPartecipanti = {};
let ultimiLanci = {};

function escapeHTML(testo) {
    return String(testo ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function storageDisponibile() {
    try {
        const k = "__test_dadi_ls__";
        window.localStorage.setItem(k, "1");
        window.localStorage.removeItem(k);
        return true;
    } catch {
        return false;
    }
}

const HAS_LS = typeof window !== "undefined" && storageDisponibile();

function leggiJSON(key, fallback) {
    if (!HAS_LS) return fallback;
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function scriviJSON(key, value) {
    if (!HAS_LS) return;
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Quota piena o modalità privata: ignora senza bloccare il gioco
    }
}

function chiavePartecipantiLS(stanzaId) {
    return `rpg_dadi_partecipanti_${stanzaId || "default"}_v1`;
}

function chiaveLanciLS(stanzaId) {
    return `rpg_dadi_lanci_${stanzaId || "default"}_v1`;
}

function caricaPartecipantiCache(stanzaId) {
    const entry = leggiJSON(chiavePartecipantiLS(stanzaId), null);
    if (!entry || typeof entry !== "object") return { dati: {}, fresco: false };
    const dati = (entry.dati && typeof entry.dati === "object") ? entry.dati : {};
    const ts = Number(entry.ts) || 0;
    return { dati, fresco: (Date.now() - ts) < TTL_PARTECIPANTI_MS };
}

function salvaPartecipantiCache(stanzaId, dati) {
    scriviJSON(chiavePartecipantiLS(stanzaId), {
        dati: (dati && typeof dati === "object") ? dati : {},
        ts: Date.now()
    });
}

function caricaLanciCache(stanzaId) {
    const dati = leggiJSON(chiaveLanciLS(stanzaId), null);
    return (dati && typeof dati === "object") ? dati : {};
}

function salvaLanciCache(stanzaId, dati) {
    scriviJSON(chiaveLanciLS(stanzaId), (dati && typeof dati === "object") ? dati : {});
}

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
            const lista = Array.isArray(r.tiri) ? r.tiri.map(t => escapeHTML(t)).join(", ") : "";
            return `<div style="font-size: 12px; color: #ddd; margin-top: 2px;"><b>${escapeHTML(r.qta)}d${escapeHTML(r.facce)}:</b> [${lista}] <span style="color: #ffcc00;">(${escapeHTML(r.somma)})</span></div>`;
        }).join("")
        : `<div style="font-size: 12px; color: #ddd;">${escapeHTML(datiLancio.risultatiTesto || "")}</div>`;

    const somma = typeof datiLancio.totale === "number" ? datiLancio.totale : null;
    const oraTesto = datiLancio.timestamp
        ? new Date(datiLancio.timestamp).toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit", second: "2-digit" })
        : "";

    return {
        haLanciato: true,
        dadiTesto: escapeHTML(dadiTesto),
        risultatiHtml,
        somma,
        oraTesto: escapeHTML(oraTesto)
    };
}

function renderizzaPannelloLivePartecipanti() {
    const listaEl = document.getElementById("lista-lanci-live");
    if (!listaEl) return;

    const partecipantiMap = new Map();

    // Aggiunge tutti i giocatori e il Master dalla cache locale / DB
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
            <div style="background: #252525; border: 1px solid ${isTu ? "#ffcc00" : "#444"}; border-radius: 8px; padding: 11px 13px; display: flex; flex-direction: column; gap: 6px; box-sizing: border-box;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap;">
                    <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                        <span style="font-weight: bold; font-size: 15px; color: #fff;">${escapeHTML(partecipante.nome)}</span>
                        ${badgeRuolo}
                        ${isTu ? `<span style="font-size: 11px; color: #7bed9f;">(Tu)</span>` : ""}
                    </div>
                    ${info.oraTesto ? `<span style="font-size: 11px; color: #999;">${info.oraTesto}</span>` : ""}
                </div>

                <div style="font-size: 12px; color: #ffcc00;">
                    <b>Dadi:</b> <span style="color: #eee; font-weight: normal;">${info.dadiTesto}</span>
                </div>

                <div>${info.risultatiHtml}</div>

                <div style="margin-top: 2px; padding-top: 6px; border-top: 1px dashed #3f3f3f; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 12px; color: #aaa;">Somma totale</span>
                    <span style="font-size: 15px; font-weight: bold; color: ${info.somma !== null ? "#7bed9f" : "#666"};">
                        ${info.somma !== null ? escapeHTML(info.somma) : "-"}
                    </span>
                </div>
            </div>
        `;
    }).join("");
}

async function sincronizzaPartecipantiSeNecessario(forza = false) {
    const { database, stanzaId } = statoConnessione;
    if (!database || !stanzaId) return;

    const cache = caricaPartecipantiCache(stanzaId);
    ultimiPartecipanti = cache.dati;

    if (!forza && cache.fresco && Object.keys(cache.dati).length > 0) {
        renderizzaPannelloLivePartecipanti();
        return;
    }

    try {
        const snap = await get(ref(database, `stanze/${stanzaId}/giocatori`));
        const datiDB = (snap.exists() && typeof snap.val() === "object") ? snap.val() : {};
        ultimiPartecipanti = datiDB;
        salvaPartecipantiCache(stanzaId, datiDB);
        renderizzaPannelloLivePartecipanti();
    } catch (error) {
        console.error("Errore caricamento partecipanti da Firebase:", error);
        renderizzaPannelloLivePartecipanti();
    }
}

function avviaAscoltoTempoReale() {
    if (typeof unsubscribeLanci === "function") {
        unsubscribeLanci();
        unsubscribeLanci = null;
    }

    const statoLiveEl = document.getElementById("stato-connessione-dadi-live");
    const { database, stanzaId } = statoConnessione;

    // Mostra subito la cache locale (partecipanti + ultimi lanci) senza attendere Firebase
    const cachePartecipanti = caricaPartecipantiCache(stanzaId);
    ultimiPartecipanti = cachePartecipanti.dati;
    ultimiLanci = caricaLanciCache(stanzaId);
    renderizzaPannelloLivePartecipanti();

    if (!database || !stanzaId) {
        if (statoLiveEl) {
            statoLiveEl.style.color = "#ff7675";
            statoLiveEl.textContent = "Stanza non rilevata: uso solo cache locale.";
        }
        return;
    }

    if (statoLiveEl) {
        statoLiveEl.style.color = "#7bed9f";
        statoLiveEl.textContent = `Live lanci attivo • Stanza ${stanzaId} (partecipanti in localStorage)`;
    }

    // Carica giocatori solo se manca la cache o è scaduta
    sincronizzaPartecipantiSeNecessario(false);

    // Ascolta SOLO i lanci in tempo reale, non l'intera stanza
    const lanciRef = ref(database, `stanze/${stanzaId}/lanciDadi`);
    unsubscribeLanci = onValue(lanciRef, (snapshot) => {
        const datiLanci = (snapshot.exists() && typeof snapshot.val() === "object")
            ? snapshot.val()
            : {};

        // Unisce eventuali lanci locali solo se il DB non ha ancora una voce presente in cache
        ultimiLanci = {
            ...caricaLanciCache(stanzaId),
            ...datiLanci
        };
        salvaLanciCache(stanzaId, ultimiLanci);
        renderizzaPannelloLivePartecipanti();
    }, (error) => {
        console.error("Errore ascolto lanci dadi in tempo reale:", error);
        if (statoLiveEl) {
            statoLiveEl.style.color = "#ff7675";
            statoLiveEl.textContent = "Errore di connessione live: mostro cache localStorage.";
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
            position: fixed; top: 6%; left: 8%; width: 84%; max-width: 1080px; height: 88%;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #555; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 1200; font-family: sans-serif; box-sizing: border-box;
            display: flex; flex-direction: column;
        `;

        modalDadi.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 12px; margin-bottom: 14px; gap: 12px;">
                <div>
                    <h2 style="margin: 0; font-size: 20px; color: #ffcc00;">Lancio Dadi</h2>
                    <div id="stato-connessione-dadi-live" style="font-size: 12px; color: #7bed9f; margin-top: 3px;">In attesa di connessione...</div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button id="aggiorna-partecipanti-dadi" type="button" style="background: #3a3a3a; color: #fff; border: 1px solid #666; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-weight: bold;">Aggiorna giocatori</button>
                    <button id="chiudi-dadi" type="button" style="background: #d9534f; color: #fff; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
                </div>
            </div>

            <div style="flex: 1; overflow-y: auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 16px; align-items: start; min-height: 0;">
                <!-- Colonna Sinistra: Selezione e Tiro -->
                <div style="background: #252525; border: 1px solid #444; border-radius: 8px; padding: 14px; box-sizing: border-box;">
                    <p style="font-size: 13px; color: #bbb; margin: 0 0 12px 0;">Seleziona la quantità per ogni tipo di dado che desideri tirare:</p>

                    <div id="lista-selettori-dadi" style="display: flex; flex-direction: column; gap: 8px;"></div>

                    <button id="btn-esegui-lancio" type="button" style="width: 100%; margin-top: 14px; background: #ffcc00; color: #1e1e1e; border: none; padding: 11px; font-weight: bold; font-size: 15px; border-radius: 5px; cursor: pointer;">Tira i Dadi!</button>

                    <div id="risultato-dadi-container" style="margin-top: 14px; border-top: 1px solid #444; padding-top: 12px; display: none;">
                        <h3 style="margin: 0 0 8px 0; font-size: 14px; color: #ffcc00;">Ultimo Tuo Lancio:</h3>
                        <div id="box-risultati" style="background: #181818; border: 1px solid #444; padding: 10px; border-radius: 6px; font-size: 14px; min-height: 36px; word-break: break-word;"></div>
                    </div>
                </div>

                <!-- Colonna Destra: Monitoraggio in tempo reale Master e Giocatori -->
                <div style="background: #1a1a1a; border: 1px solid #555; border-radius: 8px; padding: 14px; display: flex; flex-direction: column; gap: 10px; box-sizing: border-box;">
                    <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 8px;">
                        <h3 style="margin: 0; font-size: 15px; color: #ffcc00;">Lanci in Tempo Reale</h3>
                        <span style="font-size: 11px; color: #aaa;">Master &amp; Giocatori</span>
                    </div>

                    <div id="lista-lanci-live" style="display: flex; flex-direction: column; gap: 10px;">
                        <div style="color: #aaa; font-size: 13px;">Caricamento partecipanti e lanci...</div>
                    </div>
                </div>
            </div>
        `;

        document.body.appendChild(modalDadi);

        document.getElementById('aggiorna-partecipanti-dadi').addEventListener('click', () => {
            sincronizzaPartecipantiSeNecessario(true);
        });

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
                background: #1e1e1e; padding: 7px 12px; border-radius: 6px; border: 1px solid #444;
                box-sizing: border-box;
            `;
            riga.innerHTML = `
                <span style="font-weight: bold; font-size: 15px; color: #ffcc00;">d${facce}</span>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <button type="button" class="btn-meno" data-facce="${facce}" style="background: #3a3a3a; color: #fff; border: 1px solid #555; width: 28px; height: 28px; border-radius: 4px; font-weight: bold; cursor: pointer;">-</button>
                    <span id="qta-d${facce}" style="width: 24px; text-align: center; font-weight: bold; font-size: 15px;">0</span>
                    <button type="button" class="btn-piu" data-facce="${facce}" style="background: #3a3a3a; color: #fff; border: 1px solid #555; width: 28px; height: 28px; border-radius: 4px; font-weight: bold; cursor: pointer;">+</button>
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

            htmlRisultati += `<div style="margin-top: 10px; border-top: 1px dashed #555; padding-top: 6px; font-size: 16px; color: #7bed9f;"><b>Totale Complessivo: ${totaleGenerale}</b></div>`;

            boxRisultati.innerHTML = htmlRisultati;
            containerRisultati.style.display = 'block';

            // Aggiorna subito localStorage, UI locale e sincronizza su Firebase senza ritardi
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
                if (statoConnessione.stanzaId) {
                    salvaLanciCache(statoConnessione.stanzaId, ultimiLanci);
                }
                renderizzaPannelloLivePartecipanti();
            }

            salvaLancioSuFirebase(dettagliLancio, totaleGenerale);
        });
    }

    modalDadi.style.display = 'flex';
    avviaAscoltoTempoReale();
}
