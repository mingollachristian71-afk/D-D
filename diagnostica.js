// diagnostica.js - Pannello Diagnostica esclusivo per il Master

import { ref, onValue, update } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";
import {
    SOGLIA_XP_LEVEL_UP,
    LIVELLO_MASSIMO,
    LISTA_CARATTERISTICHE,
    calcolaModificatoreNumero,
    formattaModificatore,
    getBonusRazzaCaratteristica,
    getBonusASICaratteristica,
    calcolaPFMassimi
} from "./scheda-eroe.js";
import { calcolaClasseArmatura } from "./ca-classi.js";

let unsubscribeDiagnostica = null;
let databaseAttivo = null;
let stanzaIdAttiva = "";
let ultimiPersonaggiCache = {};

function calcolaAvanzamentoXP(livelloAttuale, xpAttuali, xpAggiunti) {
    const livIniziale = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(livelloAttuale, 10) || 1));
    const xpIniziali = livIniziale >= LIVELLO_MASSIMO ? 0 : Math.max(0, parseInt(xpAttuali, 10) || 0);
    const deltaXP = Math.max(0, parseInt(xpAggiunti, 10) || 0);

    if (livIniziale >= LIVELLO_MASSIMO || deltaXP <= 0) {
        return {
            nuovoLivello: livIniziale,
            nuoviXP: livIniziale >= LIVELLO_MASSIMO ? 0 : xpIniziali,
            livelliSaliti: 0,
            raggiuntoMax: livIniziale >= LIVELLO_MASSIMO
        };
    }

    const totaleXP = xpIniziali + deltaXP;
    const livelliPotenziali = Math.floor(totaleXP / SOGLIA_XP_LEVEL_UP);
    const livelliDisponibiliFinoAlMax = LIVELLO_MASSIMO - livIniziale;

    if (livelliPotenziali >= livelliDisponibiliFinoAlMax) {
        return {
            nuovoLivello: LIVELLO_MASSIMO,
            nuoviXP: 0,
            livelliSaliti: Math.max(0, livelliDisponibiliFinoAlMax),
            raggiuntoMax: true
        };
    }

    return {
        nuovoLivello: livIniziale + livelliPotenziali,
        nuoviXP: totaleXP % SOGLIA_XP_LEVEL_UP,
        livelliSaliti: livelliPotenziali,
        raggiuntoMax: false
    };
}

function renderizzaCardPersonaggio(chiaveGiocatore, datiPG) {
    const dati = datiPG || {};
    const nomePG = dati.nomePG || chiaveGiocatore;
    const classe = dati.classe || "Non specificata";
    const razza = dati.razza || "Non specificata";
    const varianteRazza = dati.varianteRazza ? ` - ${dati.varianteRazza}` : "";
    const stats = dati.statistiche || {};

    const livelloAttuale = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1));
    const isLivelloMax = livelloAttuale >= LIVELLO_MASSIMO;
    const xpAttuali = isLivelloMax ? 0 : Math.max(0, parseInt(dati.xp, 10) || 0);
    const percentualeXP = isLivelloMax ? 100 : Math.min(100, Math.max(0, Math.round((xpAttuali / SOGLIA_XP_LEVEL_UP) * 100)));

    const infoPF = calcolaPFMassimi(dati, livelloAttuale);
    const pfMaxCalcolati = infoPF.pfMax;
    const pfAttuali = (dati.pfAttuali !== undefined && dati.pfAttuali !== null && dati.pfAttuali !== "")
        ? Math.min(pfMaxCalcolati, Math.max(0, parseInt(dati.pfAttuali, 10) || 0))
        : pfMaxCalcolati;

    const infoCA = calcolaClasseArmatura(dati);

    const righeCaratteristiche = LISTA_CARATTERISTICHE.map(car => {
        const raw = stats[car];
        if (raw === undefined || raw === "") {
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; background: #1c1c1c; border: 1px solid #3d3d3d; border-radius: 5px; padding: 6px 10px; font-size: 13px; color: #888;">
                    <span><b>${car.toUpperCase()}:</b> -</span>
                    <span>(-)</span>
                </div>
            `;
        }

        const baseNum = parseInt(raw, 10) || 10;
        const bonusRazza = getBonusRazzaCaratteristica(dati, car);
        const bonusASI = getBonusASICaratteristica(dati, car);
        const totale = baseNum + bonusRazza + bonusASI;
        const mod = formattaModificatore(totale);
        const modNum = calcolaModificatoreNumero(totale);

        const tagRazza = bonusRazza !== 0
            ? ` <span style="color: #66ccff; font-weight: bold;">${bonusRazza > 0 ? "+" + bonusRazza : bonusRazza}r</span>`
            : "";
        const tagASI = bonusASI !== 0
            ? ` <span style="color: #7bed9f; font-weight: bold;">${bonusASI > 0 ? "+" + bonusASI : bonusASI}asi</span>`
            : "";

        return `
            <div style="display: flex; justify-content: space-between; align-items: center; background: #1c1c1c; border: 1px solid #484848; border-radius: 5px; padding: 6px 10px; font-size: 13px;">
                <div>
                    <b>${car.toUpperCase()}:</b> ${baseNum}${tagRazza}${tagASI}
                    <span style="color: #aaa; font-size: 11px;">(tot ${totale})</span>
                </div>
                <span style="color: ${modNum >= 0 ? "#ffcc00" : "#ff7675"}; font-weight: bold;">(${mod})</span>
            </div>
        `;
    }).join("");

    const chiaveCodificata = encodeURIComponent(chiaveGiocatore);
    const modCosLabel = infoPF.modCos >= 0 ? `+${infoPF.modCos}` : `${infoPF.modCos}`;

    return `
        <div class="card-diagnostica-pg" data-pg-key="${chiaveCodificata}" style="flex: 1 1 300px; max-width: 420px; background: #2b2b2b; border: 1px solid #555; border-radius: 8px; padding: 16px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 4px 12px rgba(0,0,0,0.35);">
            <div style="border-bottom: 1px solid #444; padding-bottom: 8px;">
                <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.6px; color: #aaa;">Nome PG (${chiaveGiocatore})</div>
                <div style="font-size: 20px; font-weight: bold; color: #ffcc00; margin-top: 2px;">${nomePG}</div>
                <div style="font-size: 12px; color: #bbb; margin-top: 2px;">${razza}${varianteRazza} &bull; ${classe}</div>
            </div>

            <div style="display: grid; grid-template-columns: 1.35fr 1fr; gap: 10px;">
                <div style="background: #222; border: 1px solid #444; border-radius: 6px; padding: 10px 12px;">
                    <div style="font-size: 12px; color: #ff9900; font-weight: bold; margin-bottom: 4px;">Punti Vita:</div>
                    <div style="font-size: 19px; font-weight: bold; color: #7bed9f;">
                        ${pfAttuali} / ${pfMaxCalcolati} PF
                    </div>
                    <div style="font-size: 11px; color: #bbb; margin-top: 4px;">
                        1° liv: ${infoPF.base1} (${modCosLabel} Cos) &bull; Liv. 2+: ${infoPF.perLivello} (${modCosLabel} Cos)/liv
                    </div>
                </div>

                <div style="background: #222; border: 1px solid #ffcc00; border-radius: 6px; padding: 10px 12px;">
                    <div style="font-size: 12px; color: #ffcc00; font-weight: bold; margin-bottom: 4px;">Classe Armatura:</div>
                    <div style="font-size: 20px; font-weight: bold; color: #fff;">
                        CA ${infoCA.ca}
                    </div>
                    <div style="font-size: 11px; color: #bbb; margin-top: 4px;">
                        ${infoCA.dettaglioTesto}
                    </div>
                </div>
            </div>

            <div style="background: #222; border: 1px solid #444; border-radius: 6px; padding: 10px 12px;">
                <div style="font-size: 12px; color: #ff9900; font-weight: bold; margin-bottom: 8px;">Caratteristiche e Modificatori:</div>
                <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px;">
                    ${righeCaratteristiche}
                </div>
            </div>

            <div style="background: #222; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-top: auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; margin-bottom: 6px;">
                    <span><b>Livello:</b> <span style="color: #ffcc00; font-weight: bold;">${livelloAttuale}</span>/${LIVELLO_MASSIMO}</span>
                    <span style="color: #66ccff; font-weight: bold;">
                        ${isLivelloMax ? "0 / 100 XP (MAX)" : `${xpAttuali} / ${SOGLIA_XP_LEVEL_UP} XP`}
                    </span>
                </div>
                <div style="width: 100%; background: #151515; border: 1px solid #555; border-radius: 6px; height: 13px; overflow: hidden; margin-bottom: 10px;">
                    <div style="width: ${percentualeXP}%; height: 100%; background: ${isLivelloMax ? "#7bed9f" : "#ffcc00"}; transition: width 0.2s ease;"></div>
                </div>

                ${isLivelloMax ? `
                    <div style="font-size: 12px; color: #7bed9f; font-weight: bold;">
                        Livello massimo (${LIVELLO_MASSIMO}) raggiunto.
                    </div>
                ` : `
                    <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
                        <input type="number" class="input-xp-pg" min="1" step="1" placeholder="XP" aria-label="XP da assegnare a ${nomePG}" style="width: 76px; background: #151515; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 5px 7px; font-size: 12px;">
                        <button type="button" class="btn-assegna-xp-pg" style="background: #ffcc00; color: #111; border: none; border-radius: 4px; padding: 5px 10px; font-size: 12px; font-weight: bold; cursor: pointer;">Assegna XP</button>
                        <button type="button" class="btn-quick-xp-pg" data-xp="25" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 5px 7px; font-size: 11px; cursor: pointer;">+25</button>
                        <button type="button" class="btn-quick-xp-pg" data-xp="50" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 5px 7px; font-size: 11px; cursor: pointer;">+50</button>
                        <button type="button" class="btn-quick-xp-pg" data-xp="100" style="background: #333; color: #fff; border: 1px solid #666; border-radius: 4px; padding: 5px 7px; font-size: 11px; cursor: pointer;">+100</button>
                    </div>
                `}
                <div class="esito-xp-pg" style="font-size: 11px; color: #ccc; margin-top: 6px; min-height: 14px;"></div>
            </div>
        </div>
    `;
}

async function assegnaXPAPersonaggio(chiaveGiocatore, quantitaXP, cardEl) {
    const esitoEl = cardEl ? cardEl.querySelector(".esito-xp-pg") : null;
    const xpDaAggiungere = parseInt(quantitaXP, 10);

    if (isNaN(xpDaAggiungere) || xpDaAggiungere <= 0) {
        if (esitoEl) {
            esitoEl.style.color = "#ff7675";
            esitoEl.textContent = "Inserisci un valore di XP maggiore di 0.";
        }
        return;
    }

    if (!databaseAttivo || !stanzaIdAttiva) {
        if (esitoEl) {
            esitoEl.style.color = "#ff7675";
            esitoEl.textContent = "Database o stanza non disponibili.";
        }
        return;
    }

    const datiAttuali = ultimiPersonaggiCache[chiaveGiocatore] || {};
    const livelloAttuale = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(datiAttuali.livello, 10) || 1));

    if (livelloAttuale >= LIVELLO_MASSIMO) {
        if (esitoEl) {
            esitoEl.style.color = "#7bed9f";
            esitoEl.textContent = `Il personaggio è già al livello massimo (${LIVELLO_MASSIMO}).`;
        }
        return;
    }

    const xpAttuali = Math.max(0, parseInt(datiAttuali.xp, 10) || 0);
    const avanzamento = calcolaAvanzamentoXP(livelloAttuale, xpAttuali, xpDaAggiungere);

    const vecchiPF = calcolaPFMassimi(datiAttuali, livelloAttuale);
    const nuoviPF = calcolaPFMassimi(datiAttuali, avanzamento.nuovoLivello);
    const pfAttualiBase = (datiAttuali.pfAttuali !== undefined && datiAttuali.pfAttuali !== null && datiAttuali.pfAttuali !== "")
        ? Math.min(vecchiPF.pfMax, Math.max(0, parseInt(datiAttuali.pfAttuali, 10) || 0))
        : vecchiPF.pfMax;

    const guadagnoPF = Math.max(0, nuoviPF.pfMax - vecchiPF.pfMax);
    const nuoviPFAttuali = Math.min(nuoviPF.pfMax, pfAttualiBase + guadagnoPF);

    const aggiornamenti = {
        livello: avanzamento.nuovoLivello,
        xp: avanzamento.nuoviXP,
        pfMax: nuoviPF.pfMax,
        pfAttuali: nuoviPFAttuali
    };

    ultimiPersonaggiCache[chiaveGiocatore] = {
        ...datiAttuali,
        ...aggiornamenti
    };

    if (esitoEl) {
        esitoEl.style.color = "#ffcc00";
        esitoEl.textContent = avanzamento.livelliSaliti > 0
            ? `+${xpDaAggiungere} XP -> Level Up! Ora Liv. ${avanzamento.nuovoLivello} (${avanzamento.nuoviXP}/${SOGLIA_XP_LEVEL_UP} XP)`
            : `+${xpDaAggiungere} XP assegnati (${avanzamento.nuoviXP}/${SOGLIA_XP_LEVEL_UP} XP).`;
    }

    try {
        await update(ref(databaseAttivo, `stanze/${stanzaIdAttiva}/personaggi/${chiaveGiocatore}`), aggiornamenti);
    } catch (error) {
        console.error("Errore aggiornamento XP/Livello:", error);
        if (esitoEl) {
            esitoEl.style.color = "#ff7675";
            esitoEl.textContent = "Errore durante il salvataggio degli XP su Firebase.";
        }
    }
}

function collegaEventiXP(contenutoEl) {
    contenutoEl.querySelectorAll(".card-diagnostica-pg").forEach(cardEl => {
        const chiaveCodificata = cardEl.getAttribute("data-pg-key") || "";
        const chiaveGiocatore = decodeURIComponent(chiaveCodificata);
        const inputEl = cardEl.querySelector(".input-xp-pg");
        const btnAssegna = cardEl.querySelector(".btn-assegna-xp-pg");

        if (btnAssegna && inputEl) {
            btnAssegna.addEventListener("click", () => {
                assegnaXPAPersonaggio(chiaveGiocatore, inputEl.value, cardEl);
                inputEl.value = "";
            });

            inputEl.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    assegnaXPAPersonaggio(chiaveGiocatore, inputEl.value, cardEl);
                    inputEl.value = "";
                }
            });
        }

        cardEl.querySelectorAll(".btn-quick-xp-pg").forEach(btnQuick => {
            btnQuick.addEventListener("click", () => {
                const quickXP = parseInt(btnQuick.getAttribute("data-xp"), 10) || 0;
                assegnaXPAPersonaggio(chiaveGiocatore, quickXP, cardEl);
            });
        });
    });
}

export function apriSchermataDiagnostica(database, stanzaId) {
    databaseAttivo = database || null;
    stanzaIdAttiva = stanzaId || "";

    let modalDiagnostica = document.getElementById("modal-diagnostica-master");

    if (!modalDiagnostica) {
        modalDiagnostica = document.createElement("div");
        modalDiagnostica.id = "modal-diagnostica-master";
        modalDiagnostica.style.cssText = `
            position: fixed; top: 6%; left: 6%; width: 88%; height: 88%;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #555; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 1200; overflow-y: auto; font-family: sans-serif;
            display: flex; flex-direction: column;
        `;

        modalDiagnostica.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 12px; gap: 12px;">
                <div>
                    <h2 style="margin: 0; color: #ffcc00;">Diagnostica Personaggi (Master)</h2>
                    <div id="sottotitolo-diagnostica" style="font-size: 12px; color: #aaa; margin-top: 2px;">Monitoraggio in tempo reale &bull; Soglia Level-Up: ${SOGLIA_XP_LEVEL_UP} XP &bull; Max Liv. ${LIVELLO_MASSIMO}</div>
                </div>
                <button id="chiudi-diagnostica-master" type="button" style="background: #d9534f; color: #fff; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
            </div>
            <div id="contenuto-diagnostica-master" style="margin-top: 16px; display: flex; flex-wrap: wrap; gap: 16px; align-items: stretch;">
                <p style="color: #ccc;">Caricamento dati diagnostici...</p>
            </div>
        `;

        document.body.appendChild(modalDiagnostica);

        document.getElementById("chiudi-diagnostica-master").addEventListener("click", () => {
            modalDiagnostica.style.display = "none";
            if (typeof unsubscribeDiagnostica === "function") {
                unsubscribeDiagnostica();
                unsubscribeDiagnostica = null;
            }
        });
    }

    modalDiagnostica.style.display = "flex";
    const contenuto = document.getElementById("contenuto-diagnostica-master");
    const sottotitolo = document.getElementById("sottotitolo-diagnostica");

    if (!databaseAttivo || !stanzaIdAttiva) {
        if (sottotitolo) sottotitolo.textContent = "Stanza non rilevata";
        contenuto.innerHTML = `<p style="color: #ff7675;">Impossibile trovare l'ID della stanza attiva per caricare la diagnostica.</p>`;
        return;
    }

    if (sottotitolo) {
        sottotitolo.textContent = `Stanza: ${stanzaIdAttiva} • Soglia Level-Up: ${SOGLIA_XP_LEVEL_UP} XP • Max Liv. ${LIVELLO_MASSIMO}`;
    }
    contenuto.innerHTML = `<p style="color: #ccc;">Caricamento personaggi dalla stanza...</p>`;

    if (typeof unsubscribeDiagnostica === "function") {
        unsubscribeDiagnostica();
        unsubscribeDiagnostica = null;
    }

    const personaggiRef = ref(databaseAttivo, `stanze/${stanzaIdAttiva}/personaggi`);
    unsubscribeDiagnostica = onValue(personaggiRef, (snapshot) => {
        const personaggi = snapshot.val();
        if (!personaggi || typeof personaggi !== "object") {
            ultimiPersonaggiCache = {};
            contenuto.innerHTML = `<p style="color: #aaa;">Nessun personaggio presente al momento in questa stanza.</p>`;
            return;
        }

        const vociPG = Object.entries(personaggi).filter(([, dati]) => dati && typeof dati === "object");
        if (vociPG.length === 0) {
            ultimiPersonaggiCache = {};
            contenuto.innerHTML = `<p style="color: #aaa;">Nessun personaggio valido trovato in questa stanza.</p>`;
            return;
        }

        ultimiPersonaggiCache = Object.fromEntries(vociPG);
        contenuto.innerHTML = vociPG
            .map(([chiaveGiocatore, datiPG]) => renderizzaCardPersonaggio(chiaveGiocatore, datiPG))
            .join("");

        collegaEventiXP(contenuto);
    }, (error) => {
        console.error("Errore ascolto diagnostica personaggi:", error);
        contenuto.innerHTML = `<p style="color: #ff7675;">Errore durante il recupero dei dati dei personaggi.</p>`;
    });
}
