// diagnostica.js - Pannello Diagnostica esclusivo per il Master
import { esportaAppuntiPersonaliSnapshot, importaAppuntiPersonaliSnapshot } from "./appunti.js";
import { ottieniCatalogoPersonalizzatoMaster, importaCatalogoPersonalizzatoMaster } from "./oggetti-master.js";
import { ref, onValue, update, get, set } from "https://www.gstatic.com/firebasejs/12.16.0/firebase-database.js";
import {
    getSogliaXPPerLivello,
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

// Oggetto in memoria locale specchiato su localStorage per mantenere gli appunti di ogni PG
const appuntiPGLocali = {};

function storageDisponibile() {
    try {
        const k = "__test_diag_ls__";
        window.localStorage.setItem(k, "1");
        window.localStorage.removeItem(k);
        return true;
    } catch {
        return false;
    }
}

const HAS_LS = typeof window !== "undefined" && storageDisponibile();

function chiavePersonaggiLS(stanzaId) {
    return `rpg_diag_personaggi_${stanzaId || "default"}_v1`;
}

function chiaveAppuntiPGLS(stanzaId) {
    return `rpg_diag_appunti_pg_${stanzaId || "default"}_v1`;
}

function leggiJSONLS(key, fallback) {
    if (!HAS_LS) return fallback;
    try {
        const raw = window.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch {
        return fallback;
    }
}

function scriviJSONLS(key, value) {
    if (!HAS_LS) return;
    try {
        window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Quota piena o modalità privata: resta in memoria
    }
}

function caricaPersonaggiCacheLS(stanzaId) {
    if (!stanzaId) return {};
    const dati = leggiJSONLS(chiavePersonaggiLS(stanzaId), {});
    return (dati && typeof dati === "object") ? dati : {};
}

function salvaPersonaggiCacheLS(stanzaId, dati) {
    if (!stanzaId) return;
    scriviJSONLS(chiavePersonaggiLS(stanzaId), (dati && typeof dati === "object") ? dati : {});
}

function caricaAppuntiPGLS(stanzaId) {
    if (!stanzaId) return {};
    const dati = leggiJSONLS(chiaveAppuntiPGLS(stanzaId), {});
    return (dati && typeof dati === "object") ? dati : {};
}

function salvaAppuntiPGLS(stanzaId, dati) {
    if (!stanzaId) return;
    scriviJSONLS(chiaveAppuntiPGLS(stanzaId), (dati && typeof dati === "object") ? dati : {});
}

function sincronizzaAppuntiPGInMemoria(stanzaId, sorgente = null) {
    Object.keys(appuntiPGLocali).forEach(k => delete appuntiPGLocali[k]);
    const dati = sorgente && typeof sorgente === "object" ? sorgente : caricaAppuntiPGLS(stanzaId);
    Object.entries(dati).forEach(([k, v]) => {
        if (typeof v === "string") appuntiPGLocali[k] = v;
    });
}

function escapeHTML(testo) {
    return String(testo ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function getPFAttualiNormalizzati(dati, pfMaxCalcolati) {
    if (dati && dati.pfAttuali !== undefined && dati.pfAttuali !== null && dati.pfAttuali !== "") {
        const parsed = parseInt(dati.pfAttuali, 10);
        if (!isNaN(parsed)) {
            return Math.min(pfMaxCalcolati, Math.max(0, parsed));
        }
    }
    return pfMaxCalcolati;
}

function calcolaAvanzamentoXP(livelloAttuale, xpAttuali, xpAggiunti) {
    let livello = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(livelloAttuale, 10) || 1));
    let xp = livello >= LIVELLO_MASSIMO ? 0 : Math.max(0, parseInt(xpAttuali, 10) || 0);
    const deltaXP = Math.max(0, parseInt(xpAggiunti, 10) || 0);

    if (livello >= LIVELLO_MASSIMO || deltaXP <= 0) {
        return {
            nuovoLivello: livello,
            nuoviXP: livello >= LIVELLO_MASSIMO ? 0 : xp,
            livelliSaliti: 0,
            raggiuntoMax: livello >= LIVELLO_MASSIMO
        };
    }

    const livelloPartenza = livello;
    xp += deltaXP;

    while (livello < LIVELLO_MASSIMO) {
        const soglia = getSogliaXPPerLivello(livello);
        if (!soglia || xp < soglia) break;
        xp -= soglia;
        livello += 1;
    }

    if (livello >= LIVELLO_MASSIMO) {
        return {
            nuovoLivello: LIVELLO_MASSIMO,
            nuoviXP: 0,
            livelliSaliti: LIVELLO_MASSIMO - livelloPartenza,
            raggiuntoMax: true
        };
    }

    return {
        nuovoLivello: livello,
        nuoviXP: xp,
        livelliSaliti: livello - livelloPartenza,
        raggiuntoMax: false
    };
}

function renderizzaCardPersonaggio(chiaveGiocatore, datiPG) {
    const dati = datiPG || {};
    const nomePG = dati.nomePG || chiaveGiocatore;
    const classe = dati.classe || "Non specificata";
    const razza = dati.razza || "Non specificata";
    const varianteRazza = dati.varianteRazza ? ` - ${dati.varianteRazza}` : "";
    const descrizione = dati.descrizione || "Nessuna descrizione.";
    const obiettivo = dati.obiettivo || "Nessun obiettivo.";
    const backstory = dati.backstory || "Nessuna backstory.";
    const stats = dati.statistiche || {};

    const livelloAttuale = Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(dati.livello, 10) || 1));
    const isLivelloMax = livelloAttuale >= LIVELLO_MASSIMO;
    const xpAttuali = isLivelloMax ? 0 : Math.max(0, parseInt(dati.xp, 10) || 0);
    const sogliaAttuale = getSogliaXPPerLivello(livelloAttuale);
    const percentualeXP = isLivelloMax || sogliaAttuale <= 0
        ? 100
        : Math.min(100, Math.max(0, Math.round((xpAttuali / sogliaAttuale) * 100)));

    const infoPF = calcolaPFMassimi(dati, livelloAttuale);
    const pfMaxCalcolati = infoPF.pfMax;
    const pfAttuali = getPFAttualiNormalizzati(dati, pfMaxCalcolati);
    const appuntiPG = appuntiPGLocali[chiaveGiocatore] || "";

    const infoCA = calcolaClasseArmatura(dati);

    const righeCaratteristiche = LISTA_CARATTERISTICHE.map(car => {
        const raw = stats[car];
        if (raw === undefined || raw === "") {
            return `
                <div style="display: flex; justify-content: space-between; align-items: center; background: #181818; border: 1px solid #3c3c3c; border-radius: 5px; padding: 6px 10px; font-size: 13px; color: #888; box-sizing: border-box;">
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
            <div style="display: flex; justify-content: space-between; align-items: center; background: #181818; border: 1px solid #444; border-radius: 5px; padding: 6px 10px; font-size: 13px; box-sizing: border-box;">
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
    const colorePF = pfAttuali === 0 ? "#ff7675" : (pfAttuali <= pfMaxCalcolati / 2 ? "#ffcc00" : "#7bed9f");

    return `
        <div class="card-diagnostica-pg" data-pg-key="${chiaveCodificata}" style="flex: 1 1 320px; max-width: 440px; background: #252525; border: 1px solid #555; border-radius: 8px; padding: 16px; display: flex; flex-direction: column; gap: 14px; box-shadow: 0 4px 14px rgba(0,0,0,0.45); box-sizing: border-box;">
            <div style="border-bottom: 1px solid #444; padding-bottom: 8px;">
                <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 0.6px; color: #aaa;">Nome PG (${escapeHTML(chiaveGiocatore)})</div>
                <div style="font-size: 20px; font-weight: bold; color: #ffcc00; margin-top: 2px;">${escapeHTML(nomePG)}</div>
                <div style="font-size: 12px; color: #bbb; margin-top: 2px;">${escapeHTML(razza)}${escapeHTML(varianteRazza)} &bull; ${escapeHTML(classe)}</div>
            </div>

            <div style="background: #1e1e1e; border: 1px solid #444; border-radius: 6px; padding: 9px 12px; font-size: 12px; color: #e2e5ec; box-sizing: border-box; display: flex; flex-direction: column; gap: 4px;">
                <div><b style="color: #ffcc00;">Descrizione:</b> ${escapeHTML(descrizione)}</div>
                <div><b style="color: #ffcc00;">Obiettivo:</b> ${escapeHTML(obiettivo)}</div>
                <div><b style="color: #ffcc00;">Backstory:</b> ${escapeHTML(backstory)}</div>
            </div>

            <div style="display: grid; grid-template-columns: 1.45fr 1fr; gap: 10px;">
                <div style="background: #1e1e1e; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; box-sizing: border-box;">
                    <div style="font-size: 12px; color: #ffcc00; font-weight: bold; margin-bottom: 4px;">Punti Vita:</div>
                    <div class="valore-pf-pg" style="font-size: 19px; font-weight: bold; color: ${colorePF};">
                        ${pfAttuali} / ${pfMaxCalcolati} PF
                    </div>
                    <div style="font-size: 11px; color: #bbb; margin-top: 4px;">
                        1° liv: ${infoPF.base1} (${modCosLabel} Cos) &bull; Liv. 2+: ${infoPF.perLivello} (${modCosLabel} Cos)/liv
                    </div>

                    <div style="display: flex; align-items: center; gap: 6px; margin-top: 8px;">
                        <input type="number" class="input-hp-delta" min="1" step="1" placeholder="Val." aria-label="Modifica PF per ${escapeHTML(nomePG)}" style="width: 68px; background: #181818; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 5px 7px; font-size: 12px; box-sizing: border-box; outline: none;">
                        <button type="button" class="btn-hp-sub" title="Sottrai PF (danni)" style="background: #d9534f; color: #fff; border: none; border-radius: 4px; padding: 5px 10px; font-size: 13px; font-weight: bold; cursor: pointer;">&minus;</button>
                        <button type="button" class="btn-hp-add" title="Aumenta PF (cura)" style="background: #2ecc71; color: #111; border: none; border-radius: 4px; padding: 5px 10px; font-size: 13px; font-weight: bold; cursor: pointer;">+</button>
                    </div>
                    <div class="esito-hp-pg" style="font-size: 11px; color: #ccc; margin-top: 5px; min-height: 14px;"></div>
                </div>

                <div style="background: #1e1e1e; border: 1px solid #ffcc00; border-radius: 6px; padding: 10px 12px; box-sizing: border-box;">
                    <div style="font-size: 12px; color: #ffcc00; font-weight: bold; margin-bottom: 4px;">Classe Armatura:</div>
                    <div style="font-size: 20px; font-weight: bold; color: #fff;">
                        CA ${infoCA.ca}
                    </div>
                    <div style="font-size: 11px; color: #bbb; margin-top: 4px;">
                        ${escapeHTML(infoCA.dettaglioTesto)}
                    </div>
                </div>
            </div>

            <div style="background: #1e1e1e; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; box-sizing: border-box;">
                <div style="font-size: 12px; color: #ffcc00; font-weight: bold; margin-bottom: 8px;">Caratteristiche e Modificatori:</div>
                <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px;">
                    ${righeCaratteristiche}
                </div>
            </div>

            <div style="background: #1e1e1e; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; box-sizing: border-box;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; margin-bottom: 6px;">
                    <span><b>Livello:</b> <span style="color: #ffcc00; font-weight: bold;">${livelloAttuale}</span>/${LIVELLO_MASSIMO}</span>
                    <span style="color: #66ccff; font-weight: bold;">
                        ${isLivelloMax ? "MAX (0 XP)" : `${xpAttuali} / ${sogliaAttuale.toLocaleString("it-IT")} XP`}
                    </span>
                </div>
                <div style="width: 100%; background: #141414; border: 1px solid #555; border-radius: 6px; height: 13px; overflow: hidden; margin-bottom: 10px; box-sizing: border-box;">
                    <div style="width: ${percentualeXP}%; height: 100%; background: ${isLivelloMax ? "#7bed9f" : "#ffcc00"}; transition: width 0.2s ease;"></div>
                </div>

                ${isLivelloMax ? `
                    <div style="font-size: 12px; color: #7bed9f; font-weight: bold;">
                        Livello massimo (${LIVELLO_MASSIMO}) raggiunto.
                    </div>
                ` : `
                    <div style="display: flex; flex-wrap: wrap; gap: 6px; align-items: center;">
                        <input type="number" class="input-xp-pg" min="1" step="1" placeholder="XP" aria-label="XP da assegnare a ${escapeHTML(nomePG)}" style="width: 76px; background: #181818; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 5px 7px; font-size: 12px; box-sizing: border-box; outline: none;">
                        <button type="button" class="btn-assegna-xp-pg" style="background: #ffcc00; color: #1e1e1e; border: none; border-radius: 4px; padding: 5px 10px; font-size: 12px; font-weight: bold; cursor: pointer;">Assegna XP</button>
                        <button type="button" class="btn-quick-xp-pg" data-xp="25" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 5px 7px; font-size: 11px; cursor: pointer;">+25</button>
                        <button type="button" class="btn-quick-xp-pg" data-xp="50" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 5px 7px; font-size: 11px; cursor: pointer;">+50</button>
                        <button type="button" class="btn-quick-xp-pg" data-xp="100" style="background: #333; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 5px 7px; font-size: 11px; cursor: pointer;">+100</button>
                    </div>
                `}
                <div class="esito-xp-pg" style="font-size: 11px; color: #ccc; margin-top: 6px; min-height: 14px;"></div>
            </div>

            <div style="background: #1e1e1e; border: 1px solid #444; border-radius: 6px; padding: 10px 12px; margin-top: auto; box-sizing: border-box;">
                <label style="display: block; font-size: 12px; color: #ffcc00; font-weight: bold; margin-bottom: 6px;">Appunti su ${escapeHTML(nomePG)}:</label>
                <textarea class="textarea-appunti-pg" rows="3" placeholder="Scrivi qui..." style="width: 100%; box-sizing: border-box; resize: none; background: #181818; color: #fff; border: 1px solid #555; border-radius: 4px; padding: 8px; font-size: 12px; font-family: inherit; outline: none;">${escapeHTML(appuntiPG)}</textarea>
            </div>
        </div>
    `;
}

async function modificaPFPersonaggio(chiaveGiocatore, delta, direzione, cardEl) {
    const esitoEl = cardEl ? cardEl.querySelector(".esito-hp-pg") : null;
    const quantita = parseInt(delta, 10);

    if (isNaN(quantita) || quantita <= 0) {
        if (esitoEl) {
            esitoEl.style.color = "#ff7675";
            esitoEl.textContent = "Inserisci un numero > 0.";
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
    const infoPF = calcolaPFMassimi(datiAttuali, livelloAttuale);
    const pfMax = infoPF.pfMax;
    const pfAttualiBase = getPFAttualiNormalizzati(datiAttuali, pfMax);

    let nuoviPF = pfAttualiBase;
    if (direzione === "add") {
        nuoviPF = Math.min(pfMax, pfAttualiBase + quantita);
    } else if (direzione === "sub") {
        nuoviPF = Math.max(0, pfAttualiBase - quantita);
    }

    const aggiornamenti = {
        pfAttuali: nuoviPF,
        pfMax: pfMax
    };

    ultimiPersonaggiCache[chiaveGiocatore] = {
        ...datiAttuali,
        ...aggiornamenti
    };
    salvaPersonaggiCacheLS(stanzaIdAttiva, ultimiPersonaggiCache);

    if (esitoEl) {
        if (direzione === "add") {
            esitoEl.style.color = "#7bed9f";
            esitoEl.textContent = pfAttualiBase + quantita > pfMax
                ? `+${quantita} PF (bloccato al max ${pfMax} PF)`
                : `+${quantita} PF -> ${nuoviPF}/${pfMax} PF`;
        } else {
            esitoEl.style.color = nuoviPF === 0 ? "#ff7675" : "#ffcc00";
            esitoEl.textContent = pfAttualiBase - quantita < 0
                ? `-${quantita} PF (bloccato a 0 PF)`
                : `-${quantita} PF -> ${nuoviPF}/${pfMax} PF`;
        }
    }

    try {
        await update(ref(databaseAttivo, `stanze/${stanzaIdAttiva}/personaggi/${chiaveGiocatore}`), aggiornamenti);
    } catch (error) {
        console.error("Errore aggiornamento PF:", error);
        if (esitoEl) {
            esitoEl.style.color = "#ff7675";
            esitoEl.textContent = "Errore salvataggio PF.";
        }
    }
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
    const nuovaSoglia = getSogliaXPPerLivello(avanzamento.nuovoLivello);

    const vecchiPF = calcolaPFMassimi(datiAttuali, livelloAttuale);
    const nuoviPF = calcolaPFMassimi(datiAttuali, avanzamento.nuovoLivello);
    const pfAttualiBase = getPFAttualiNormalizzati(datiAttuali, vecchiPF.pfMax);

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
    salvaPersonaggiCacheLS(stanzaIdAttiva, ultimiPersonaggiCache);

    if (esitoEl) {
        esitoEl.style.color = "#ffcc00";
        esitoEl.textContent = avanzamento.livelliSaliti > 0
            ? `+${xpDaAggiungere} XP -> Level Up! Ora Liv. ${avanzamento.nuovoLivello} (${avanzamento.nuoviXP}/${nuovaSoglia || 0} XP)`
            : `+${xpDaAggiungere} XP assegnati (${avanzamento.nuoviXP}/${nuovaSoglia} XP).`;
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

function collegaEventiCard(contenutoEl) {
    contenutoEl.querySelectorAll(".card-diagnostica-pg").forEach(cardEl => {
        const chiaveCodificata = cardEl.getAttribute("data-pg-key") || "";
        const chiaveGiocatore = decodeURIComponent(chiaveCodificata);

        const inputHP = cardEl.querySelector(".input-hp-delta");
        const btnHPAdd = cardEl.querySelector(".btn-hp-add");
        const btnHPSub = cardEl.querySelector(".btn-hp-sub");

        if (inputHP) {
            inputHP.addEventListener("focus", () => { inputHP.style.borderColor = "#ffcc00"; });
            inputHP.addEventListener("blur", () => { inputHP.style.borderColor = "#555"; });
            inputHP.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    modificaPFPersonaggio(chiaveGiocatore, inputHP.value, "add", cardEl);
                    inputHP.value = "";
                }
            });
        }

        if (btnHPAdd && inputHP) {
            btnHPAdd.addEventListener("click", () => {
                modificaPFPersonaggio(chiaveGiocatore, inputHP.value, "add", cardEl);
                inputHP.value = "";
            });
        }

        if (btnHPSub && inputHP) {
            btnHPSub.addEventListener("click", () => {
                modificaPFPersonaggio(chiaveGiocatore, inputHP.value, "sub", cardEl);
                inputHP.value = "";
            });
        }

        const inputEl = cardEl.querySelector(".input-xp-pg");
        const btnAssegna = cardEl.querySelector(".btn-assegna-xp-pg");

        if (inputEl) {
            inputEl.addEventListener("focus", () => { inputEl.style.borderColor = "#ffcc00"; });
            inputEl.addEventListener("blur", () => { inputEl.style.borderColor = "#555"; });
            inputEl.addEventListener("keydown", (e) => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    assegnaXPAPersonaggio(chiaveGiocatore, inputEl.value, cardEl);
                    inputEl.value = "";
                }
            });
        }

        if (btnAssegna && inputEl) {
            btnAssegna.addEventListener("click", () => {
                assegnaXPAPersonaggio(chiaveGiocatore, inputEl.value, cardEl);
                inputEl.value = "";
            });
        }

        cardEl.querySelectorAll(".btn-quick-xp-pg").forEach(btnQuick => {
            btnQuick.addEventListener("click", () => {
                const quickXP = parseInt(btnQuick.getAttribute("data-xp"), 10) || 0;
                assegnaXPAPersonaggio(chiaveGiocatore, quickXP, cardEl);
            });
        });

        const textareaAppunti = cardEl.querySelector(".textarea-appunti-pg");
        if (textareaAppunti) {
            textareaAppunti.value = appuntiPGLocali[chiaveGiocatore] || "";
            textareaAppunti.addEventListener("focus", () => { textareaAppunti.style.borderColor = "#ffcc00"; });
            textareaAppunti.addEventListener("blur", () => { textareaAppunti.style.borderColor = "#555"; });
            textareaAppunti.addEventListener("input", (e) => {
                appuntiPGLocali[chiaveGiocatore] = e.target.value;
                salvaAppuntiPGLS(stanzaIdAttiva, appuntiPGLocali);
            });
        }
    });
}

function aggiornaCardEsistenti(contenuto, vociPG) {
    const cardEsistenti = Array.from(contenuto.querySelectorAll(".card-diagnostica-pg"));
    const chiaviEsistenti = cardEsistenti.map(el => decodeURIComponent(el.getAttribute("data-pg-key") || ""));

    const stessaListaOrdinata =
        chiaviEsistenti.length === vociPG.length &&
        vociPG.every(([k], idx) => chiaviEsistenti[idx] === k);

    if (!stessaListaOrdinata) {
        contenuto.innerHTML = vociPG
            .map(([chiaveGiocatore, datiPG]) => renderizzaCardPersonaggio(chiaveGiocatore, datiPG))
            .join("");
        collegaEventiCard(contenuto);
        return;
    }

    vociPG.forEach(([chiaveGiocatore, datiPG]) => {
        const cardEl = contenuto.querySelector(`.card-diagnostica-pg[data-pg-key="${encodeURIComponent(chiaveGiocatore)}"]`);
        if (!cardEl) return;

        const attivaTextarea = document.activeElement && cardEl.contains(document.activeElement) && document.activeElement.classList.contains("textarea-appunti-pg");
        const valoreAppuntiAttuale = attivaTextarea
            ? document.activeElement.value
            : (appuntiPGLocali[chiaveGiocatore] || "");

        appuntiPGLocali[chiaveGiocatore] = valoreAppuntiAttuale;
        salvaAppuntiPGLS(stanzaIdAttiva, appuntiPGLocali);

        const tmp = document.createElement("div");
        tmp.innerHTML = renderizzaCardPersonaggio(chiaveGiocatore, datiPG);
        const nuovaCard = tmp.firstElementChild;

        if (nuovaCard) {
            const nuovaTextarea = nuovaCard.querySelector(".textarea-appunti-pg");
            if (nuovaTextarea) nuovaTextarea.value = valoreAppuntiAttuale;
            cardEl.replaceWith(nuovaCard);
        }
    });

    collegaEventiCard(contenuto);
}

export function apriSchermataDiagnostica(database, stanzaId) {
    databaseAttivo = database || null;
    stanzaIdAttiva = stanzaId || "";

    let modalDiagnostica = document.getElementById("modal-diagnostica-master");

    if (!modalDiagnostica) {
        modalDiagnostica = document.createElement("div");
        modalDiagnostica.id = "modal-diagnostica-master";
        modalDiagnostica.style.cssText = `
            position: fixed; top: 6%; left: 8%; width: 84%; height: 88%;
            background: #1e1e1e; color: #fff; padding: 20px; border-radius: 10px;
            border: 1px solid #555; box-shadow: 0 0 28px rgba(0,0,0,0.85);
            z-index: 1200; overflow-y: auto; font-family: sans-serif;
            display: flex; flex-direction: column; box-sizing: border-box;
        `;

        modalDiagnostica.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #444; padding-bottom: 12px; margin-bottom: 14px; gap: 12px;">
                <div>
                    <h2 style="margin: 0; color: #ffcc00;">Diagnostica Personaggi (Master)</h2>
                    <div id="sottotitolo-diagnostica" style="font-size: 12px; color: #aaa; margin-top: 3px;">Monitoraggio in tempo reale &bull; Soglie XP per livello (Lv.1: ${getSogliaXPPerLivello(1)} XP) &bull; Max Liv. ${LIVELLO_MASSIMO}</div>
                </div>
                <div style="display: flex; align-items: center; gap: 8px;">
                    <button id="salva-campagna-diagnostica-master" type="button" style="background: #ffcc00; color: #1e1e1e; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold;">Salva Campagna</button>
                    <button id="chiudi-diagnostica-master" type="button" style="background: #d9534f; color: #fff; border: none; padding: 6px 14px; cursor: pointer; border-radius: 4px; font-weight: bold;">Chiudi</button>
                </div>
            </div>
            <div id="contenuto-diagnostica-master" style="flex: 1; overflow-y: auto; display: flex; flex-wrap: wrap; gap: 16px; align-items: stretch; min-height: 0;">
                <p style="color: #ccc;">Caricamento dati diagnostici...</p>
            </div>
        `;

        document.body.appendChild(modalDiagnostica);

        document.getElementById("salva-campagna-diagnostica-master").addEventListener("click", (e) => {
            esportaCampagnaJSON(databaseAttivo, stanzaIdAttiva, e.currentTarget);
        });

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
        sottotitolo.textContent = `Stanza: ${stanzaIdAttiva} • Soglie XP per livello (Lv.1: ${getSogliaXPPerLivello(1)} XP) • Max Liv. ${LIVELLO_MASSIMO}`;
    }

    // Ripristina subito cache personaggi e appunti PG da localStorage
    sincronizzaAppuntiPGInMemoria(stanzaIdAttiva);
    const cacheLS = caricaPersonaggiCacheLS(stanzaIdAttiva);
    const vociCache = Object.entries(cacheLS).filter(([, dati]) => dati && typeof dati === "object");
    if (vociCache.length > 0) {
        ultimiPersonaggiCache = Object.fromEntries(vociCache);
        aggiornaCardEsistenti(contenuto, vociCache);
    } else {
        contenuto.innerHTML = `<p style="color: #ccc;">Caricamento personaggi dalla stanza...</p>`;
    }

    if (typeof unsubscribeDiagnostica === "function") {
        unsubscribeDiagnostica();
        unsubscribeDiagnostica = null;
    }

    const personaggiRef = ref(databaseAttivo, `stanze/${stanzaIdAttiva}/personaggi`);
    unsubscribeDiagnostica = onValue(personaggiRef, (snapshot) => {
        const personaggi = snapshot.val();
        if (!personaggi || typeof personaggi !== "object") {
            ultimiPersonaggiCache = {};
            salvaPersonaggiCacheLS(stanzaIdAttiva, {});
            contenuto.innerHTML = `<p style="color: #aaa;">Nessun personaggio presente al momento in questa stanza.</p>`;
            return;
        }

        const vociPG = Object.entries(personaggi).filter(([, dati]) => dati && typeof dati === "object");
        if (vociPG.length === 0) {
            ultimiPersonaggiCache = {};
            salvaPersonaggiCacheLS(stanzaIdAttiva, {});
            contenuto.innerHTML = `<p style="color: #aaa;">Nessun personaggio valido trovato in questa stanza.</p>`;
            return;
        }

        ultimiPersonaggiCache = Object.fromEntries(vociPG);
        salvaPersonaggiCacheLS(stanzaIdAttiva, ultimiPersonaggiCache);
        aggiornaCardEsistenti(contenuto, vociPG);
    }, (error) => {
        console.error("Errore ascolto diagnostica personaggi:", error);
        if (Object.keys(ultimiPersonaggiCache).length === 0) {
            contenuto.innerHTML = `<p style="color: #ff7675;">Errore durante il recupero dei dati dei personaggi.</p>`;
        }
    });
}

function normalizzaDatiCampagna(datiStanza) {
    const base = datiStanza && typeof datiStanza === "object" ? datiStanza : {};
    const personaggiRaw = base.personaggi && typeof base.personaggi === "object" ? base.personaggi : {};
    const personaggiNormalizzati = {};

    for (const [chiave, pg] of Object.entries(personaggiRaw)) {
        if (!pg || typeof pg !== "object") continue;
        personaggiNormalizzati[chiave] = {
            ...pg,
            livello: Math.min(LIVELLO_MASSIMO, Math.max(1, parseInt(pg.livello, 10) || 1)),
            xp: Math.max(0, parseInt(pg.xp, 10) || 0),
            bonusASI: pg.bonusASI && typeof pg.bonusASI === "object" ? pg.bonusASI : {},
            scelteLivelloASI: pg.scelteLivelloASI && typeof pg.scelteLivelloASI === "object" ? pg.scelteLivelloASI : {},
            talenti: Array.isArray(pg.talenti) ? pg.talenti : []
        };
    }

    return {
        ...base,
        personaggi: personaggiNormalizzati
    };
}

export async function esportaCampagnaJSON(database, stanzaId, btnEl) {
    const db = database || databaseAttivo;
    const stanza = stanzaId || stanzaIdAttiva;

    if (!db || !stanza) {
        alert("Database o stanza non disponibili per il salvataggio.");
        return;
    }

    const testoOriginale = btnEl ? btnEl.textContent : "";
    if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = "Salvataggio...";
    }

    try {
        const snapshot = await get(ref(db, `stanze/${stanza}`));
        const datiStanza = snapshot.exists() ? snapshot.val() : {};

        let appuntiPersonali = { master: "", eroi: {} };
        try {
            const snap = esportaAppuntiPersonaliSnapshot();
            if (snap && typeof snap === "object") {
                appuntiPersonali = {
                    master: typeof snap.master === "string" ? snap.master : "",
                    eroi: snap.eroi && typeof snap.eroi === "object" ? { ...snap.eroi } : {}
                };
            }
        } catch (errAppunti) {
            console.warn("Impossibile esportare gli appunti personali:", errAppunti);
        }

        if (!appuntiPersonali.master && typeof datiStanza.appuntiMaster === "string") {
            appuntiPersonali.master = datiStanza.appuntiMaster;
        }

        let catalogoOggettiCustom = [];
        try {
            const customLocale = ottieniCatalogoPersonalizzatoMaster();
            if (Array.isArray(customLocale) && customLocale.length > 0) {
                catalogoOggettiCustom = customLocale;
            } else if (Array.isArray(datiStanza.catalogoOggettiCustom)) {
                catalogoOggettiCustom = datiStanza.catalogoOggettiCustom;
            }
        } catch (errOggetti) {
            console.warn("Impossibile esportare gli oggetti custom del Master:", errOggetti);
        }

        const datiCampagnaNormalizzati = normalizzaDatiCampagna(datiStanza);
        if (catalogoOggettiCustom.length > 0) {
            datiCampagnaNormalizzati.catalogoOggettiCustom = catalogoOggettiCustom;
        }

        const appuntiPGDaEsportare = {
            ...caricaAppuntiPGLS(stanza),
            ...appuntiPGLocali
        };

        const payload = {
            versioneExport: 3,
            esportatoIl: new Date().toISOString(),
            stanzaId: stanza,
            datiCampagna: datiCampagnaNormalizzati,
            catalogoOggettiCustom,
            appuntiMasterLocali: appuntiPGDaEsportare,
            appuntiPersonaliLocali: appuntiPersonali
        };

        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const dataFile = new Date().toISOString().slice(0, 10);

        const link = document.createElement("a");
        link.href = url;
        link.download = `campagna-${stanza}-${dataFile}.json`;
        document.body.appendChild(link);
        link.click();
        link.remove();

        setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (error) {
        console.error("Errore durante l'esportazione della campagna:", error);
        alert("Errore durante il download del file della campagna.");
    } finally {
        if (btnEl) {
            btnEl.disabled = false;
            btnEl.textContent = testoOriginale || "Salva Campagna";
        }
    }
}

export async function importaCampagnaJSON(database, file, onCaricata) {
    if (!database) {
        alert("Database non disponibile per il caricamento.");
        return;
    }
    if (!file) {
        alert("Seleziona prima un file .json della campagna.");
        return;
    }

    try {
        const testo = await file.text();
        const parsed = JSON.parse(testo);

        const rawStanza = parsed && typeof parsed === "object" && parsed.datiCampagna
            ? parsed.datiCampagna
            : parsed;

        if (!rawStanza || typeof rawStanza !== "object") {
            alert("File JSON non valido.");
            return;
        }

        const stanzaId = (parsed.stanzaId || rawStanza.idStanza || rawStanza.nome || `campagna-${Date.now()}`)
            .toString()
            .trim()
            .replace(/[.#$/[\]]/g, "_");

        const datiNormalizzati = normalizzaDatiCampagna(rawStanza);
        datiNormalizzati.importataIl = new Date().toISOString();

        const listaOggettiCustom = Array.isArray(parsed.catalogoOggettiCustom)
            ? parsed.catalogoOggettiCustom
            : (Array.isArray(parsed.oggettiCustomMaster)
                ? parsed.oggettiCustomMaster
                : (Array.isArray(datiNormalizzati.catalogoOggettiCustom) ? datiNormalizzati.catalogoOggettiCustom : []));

        datiNormalizzati.catalogoOggettiCustom = listaOggettiCustom;

        await set(ref(database, `stanze/${stanzaId}`), datiNormalizzati);
        salvaPersonaggiCacheLS(stanzaId, datiNormalizzati.personaggi || {});

        try {
            importaCatalogoPersonalizzatoMaster(listaOggettiCustom, { sostituisci: true });
        } catch (errOggetti) {
            console.warn("Impossibile ripristinare gli oggetti custom del Master:", errOggetti);
        }

        if (parsed.appuntiMasterLocali && typeof parsed.appuntiMasterLocali === "object") {
            sincronizzaAppuntiPGInMemoria(stanzaId, parsed.appuntiMasterLocali);
            salvaAppuntiPGLS(stanzaId, appuntiPGLocali);
            ultimiPersonaggiCache = {};
        } else {
            sincronizzaAppuntiPGInMemoria(stanzaId, {});
            salvaAppuntiPGLS(stanzaId, {});
        }

        const snapshotPersonali = parsed.appuntiPersonaliLocali || {
            master: datiNormalizzati.appuntiMaster,
            eroi: Object.fromEntries(
                Object.entries(datiNormalizzati.personaggi || {})
                    .filter(([, pg]) => pg && typeof pg.appuntiPersonali === "string")
                    .map(([k, pg]) => [k, pg.appuntiPersonali])
            )
        };

        try {
            importaAppuntiPersonaliSnapshot(snapshotPersonali);
        } catch (errAppunti) {
            console.warn("Impossibile ripristinare gli appunti personali:", errAppunti);
        }

        if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent("dnd:campagna-caricata", {
                detail: {
                    stanzaId,
                    stanza: datiNormalizzati,
                    catalogoOggettiCustom: listaOggettiCustom
                }
            }));
        }

        if (typeof onCaricata === "function") {
            onCaricata(stanzaId, datiNormalizzati);
        }
    } catch (error) {
        console.error("Errore durante l'importazione della campagna:", error);
        alert("Impossibile leggere o importare il file JSON.");
    }
}

